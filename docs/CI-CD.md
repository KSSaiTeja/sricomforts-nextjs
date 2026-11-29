# CI / CD — Sri Comforts

> **The live site deploys on Vercel today** (see [Deploy on Vercel](./DEPLOY-VERCEL.md)). The CD lane below describes Render, the planned new host. The move is described in [Move from Vercel to Render](./DEPLOY-RENDER.md). Render uses the existing Neon database and Cloudflare R2 for media, so the Render database mentioned below is no longer used.

Two clear lanes. **CI checks code. CD ships code.** They do not share a job.

```
Developer → PR → GitHub Actions (CI) → merge to main → Render (CD) → live site + /admin
```

| Lane | Where | Trigger | What it does |
|---|---|---|---|
| **CI** | GitHub Actions [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) | Every PR + every push to `main` | `lint` → `typecheck` → `build` (static mode) → `build` (CMS mode) |
| **CD** | Render Blueprint [`render.yaml`](../render.yaml) | Auto-deploy on `main` when CI checks pass | `npm ci && npm run build` → `npm run start` |

CI never deploys. Render deploys only after GitHub CI is green (`autoDeployTrigger: checksPass`).

---

## CI (GitHub Actions)

- Node **22.14.0** (same pin as Render)
- Env for build only: `CMS_MODE=static`, throwaway `PAYLOAD_SECRET`, SQLite file DB. A second build runs with `CMS_MODE=cms` (what Render runs); the build never reads the CMS database, so it needs no services
- Local equivalent: `npm run ci`
- Lint: React Compiler effect/ref rules are **warnings** for GSAP/carousel code (see `eslint.config.mjs`); real errors still fail the job

Failing CI should block merge (enable branch protection on `main`: require the **CI** check).

---

## CD (Render)

| Piece | Value |
|---|---|
| Service | `sricomforts-web` (Node) |
| Database | Neon Postgres (existing; set `DATABASE_URL` in the dashboard) |
| Branch | `main` |
| Auto-deploy | when GitHub CI checks pass |
| Region | Singapore |

### Dashboard secrets (not in git)

Set these on the web service after the Blueprint creates it:

| Var | Notes |
|---|---|
| `NEXT_PUBLIC_SERVER_URL` | Full public URL, e.g. `https://sricomforts.com` |
| `R2_BUCKET` / `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` / `R2_ENDPOINT` | Cloudflare R2 for CMS media |
| `GROQ_API_KEY` | Chat |

Blueprint already wires: `PAYLOAD_SECRET` (generated), `CMS_MODE=cms`, `R2_REGION`, `GROQ_MODEL`, `NODE_VERSION`. Also set `DATABASE_URL` (Neon pooled string) in the dashboard.

### Database and deploy flow (important)

1. **Build** (`npm ci && npm run build`) never talks to the database, so it works even though Render's build step has no private-network access. Pages are built from the built-in content.
2. **Start** (`npm run start`): before accepting traffic the app applies any pending **database migrations** (`src/migrations`), then refreshes every page from the CMS (`src/instrumentation.ts` → `POST /api/cms/refresh`). If a migration fails the new deploy fails its health check and Render keeps the previous version live.
3. **Schema changes** (a new field/collection) need a committed migration — see [`CMS-PHASE5.md`](./CMS-PHASE5.md). Without it production would not have the new column.

### First production cutover

1. Blueprint / connect repo in **client** Render  
2. Fill secrets above  
3. Deploy from `main`  
4. Open `/admin/create-first-user` (the first user is created here; there is no public sign-up)  
5. Load the current site content into the CMS once: set `NEXT_PUBLIC_SERVER_URL` to the live URL and run `npm run seed:cms` (uses `PAYLOAD_SECRET` / `SEED_SECRET`)  
6. Point DNS → Render; only then drop Vercel  

Rollback CMS content without redeploy: set `CMS_MODE=static` on Render and restart.

---

## Local scripts

| Script | Purpose |
|---|---|
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | Production Next + Payload build |
| `npm run ci` | lint + typecheck + build (same as Actions) |
| `npm run seed:cms` | Load all current site content into the CMS (safe to re-run) |
| `npm run migrate:create -- name` | Create a database migration after changing collections (dev server on local Postgres) |

See also [`.env.example`](../.env.example) and [`CMS-IMPLEMENTATION-PLAN.md`](./CMS-IMPLEMENTATION-PLAN.md).
