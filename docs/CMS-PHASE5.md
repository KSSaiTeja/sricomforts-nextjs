# CMS Phase 5 — Production readiness (Render cutover prep)

Nav, footer, offices and site settings were already editable since Phase 1 (**Site settings** group: Site settings, Navigation, Footer incl. offices and social links). This phase makes the app safe to run on Render with Postgres and R2. The cutover itself needs the client's accounts (see the checklist at the end).

## No Resend

Resend is **not used** anywhere (no package, no code, no env var). Removed from all docs.

- Admin password changes: another admin edits the user in **Account → Admin Users**. The "forgot password" email only prints to the server log because no email provider is configured.
- Contact form: still shows the thank-you message and **does not email anyone yet**. Decide later: connect a mailbox (any SMTP) or keep it as is.

## What changed

### 1. Database migrations (Postgres)
- `src/migrations/*initial*` creates the whole schema (115 tables) and is committed.
- On start, the production server applies pending migrations (`prodMigrations` in `src/payload.config.ts`). `src/migrations/runOnce.ts` adds a database lock so two processes starting together cannot collide.
- Local development keeps using SQLite (auto-synced); nothing changes for editors or developers.

### 2. Build never reads the database
`next build` ignores the CMS database (`src/cms/mode.ts`). Reason: hosts like Render do not give the build step private-network access to the database. Pages are built from the built-in content; on start the server (`src/instrumentation.ts`) applies migrations, then calls `POST /api/cms/refresh` on itself so pages switch to CMS content right away. If that call ever fails, pages still update within 5 minutes (`revalidate = 300`).

### 3. Save → live on the first visit
Saving in `/admin` now expires the cached pages immediately (`{ expire: 0 }`). Before, the first visitor after a save still saw the old page once.

### 4. Hardening
- Login cookie only accepted from the site's own address(es) in production (`csrf`: `NEXT_PUBLIC_SERVER_URL`, its `www` twin, and Render's `RENDER_EXTERNAL_URL`).
- Uploads limited to images up to 15 MB. Failed logins lock the account for 10 minutes after 5 tries (already in place). `/admin` is `noindex`.
- Admin sidebar order: Media → Blog → Services → Solutions → Careers → About → Shared sections → Account, then Site settings / Contact / Home pages.

### 5. CI/CD
- `ci.yml` now builds twice: static mode and production CMS mode (no database needed). Deploy stays on Render (`autoDeployTrigger: checksPass`).
- `render.yaml` and `docs/CI-CD.md` describe the flow.

## Creating a migration (when you add/change a field)

Production does not auto-sync the schema, so every schema change needs a committed migration:

```bash
brew install postgresql@16        # once; start any local Postgres and create a database
DATABASE_URL=postgres://postgres@localhost:5432/sricomforts npm run dev
npm run migrate:create -- add_something   # "Nothing to do" if the schema did not change
git add src/migrations
```

(The Payload CLI `payload migrate:create` crashes on some Node/tsx versions here, so this script calls the same function through the dev server. Dev-only; it returns 404 in production.)

## What was tested locally (Postgres 16)

| Check | Result |
|---|---|
| Build in CMS mode with an empty database | Passes; database untouched |
| First start on an empty database | Migration applied once, pages refreshed from CMS |
| `npm run seed:cms` on Postgres | Everything seeded (18 team, 14 posts, 6 jobs, 5 testimonials, 10 awards…) |
| Edit in admin API → first page visit | Shows the change |
| Re-running the build / start | No duplicate migrations |

## Client-side setup still needed (not code)

1. Render: create from the Blueprint (`render.yaml`); set `NEXT_PUBLIC_SERVER_URL` (real URL), `GROQ_API_KEY`.
2. Cloudflare R2: bucket + S3 API token → `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_ENDPOINT` (production has no persistent disk, so without these uploads would be lost).
3. GitHub: branch protection on `main` requiring the **CI** check.
4. After first deploy: open `/admin/create-first-user`, then load content once: `NEXT_PUBLIC_SERVER_URL=https://<site> SEED_SECRET=<PAYLOAD_SECRET from Render> npm run seed:cms`.
5. Point DNS at Render; remove Vercel only after that works.
6. Not tested here (needs the client's credentials): R2 uploads and the live Render environment.
