# Handoff — Sri Comforts (read this first in a new chat)

> Written 2026-11-28 on the Mac mini, to continue on a MacBook Pro from the same SSD.
> A fresh agent should read this file, then `AGENTS.md`, then `docs/CMS-IMPLEMENTATION-PLAN.md`.

## 1. What this project is

Marketing site for **Sri Comforts** (Daikin HVAC, Hyderabad) built with **Next.js 16.4.6 + React 19 + GSAP/Lenis**, with a **Payload 3.94 CMS embedded at `/admin`** so the client can edit copy/images without deploys.

- Repo: `github.com/KSSaiTeja/sricomforts-nextjs` (`origin`)
- Work branch for this handoff: `wip/cms-phase1-handoff` (everything below is committed there and **pushed to `origin`**)
- Host target: client **Render** (web service + Postgres) · media: **Cloudflare R2** · mail: none for now (no Resend)
- Today the live site is still on Vercel; Render cutover is Phase 5

`AGENTS.md` warns: **this is not the Next.js you know** — read `node_modules/next/dist/docs/` before writing Next code.

## 2. Getting running on the MacBook

The SSD is mounted at a different path on the MacBook (`/Volumes/<SSD name>/Freelance Projects/sricomforts-nextjs`), so open that folder as a **new project** in T3 Code / Cursor. Old chat threads belong to the Mac mini and will not follow.

```bash
cd "/Volumes/<SSD name>/Freelance Projects/sricomforts-nextjs"
git switch wip/cms-phase1-handoff
rm -rf node_modules .next          # built on the Mac mini; rebuild natively
node -v                            # use Node 22.14.x (Render + CI pin); Mac mini ran v26
npm ci
npm run dev                        # http://localhost:3000  ·  CMS at /admin
```

Things that live on the SSD but are **not in git** (they travel with the drive):

| Item | Notes |
|---|---|
| `.env` | Only these names are set locally: `GROQ_API_KEY`, `GROQ_MODEL`, `PAYLOAD_SECRET`, `DATABASE_URL`, `CMS_MODE`. Template: `.env.example`. **Never commit it.** |
| `payload.db` | Local SQLite CMS data (`DATABASE_URL=file:./payload.db`). Gitignored. |
| `/media` | Local uploads when R2 is not configured. Gitignored. |
| `scripts/*` except `seed-cms.ts` | Python generators (`generate_hvac_cad_plan.py`, `generate_india_map.py`) are intentionally gitignored. |

Not on the SSD (Mac mini internal disk): Cursor/T3 chat history and `~/.cursor/projects/...` transcripts. That is why this file exists.

### If the SSD is not available (recover from GitHub)

```bash
git clone https://github.com/KSSaiTeja/sricomforts-nextjs.git
cd sricomforts-nextjs
git switch wip/cms-phase1-handoff
cp .env.example .env     # then fill the values below
npm ci && npm run dev
```

`.env` values (names only here — real values are on the SSD's `.env`, never in git):

| Var | Needed for | Where it comes from |
|---|---|---|
| `PAYLOAD_SECRET` | Payload auth/session signing | Any long random string locally; Render generates one in prod |
| `DATABASE_URL` | CMS DB | `file:./payload.db` locally; Render Postgres connection string in prod |
| `CMS_MODE` | `static` / `shadow` / `cms` | `static` locally unless testing the CMS; `cms` on Render |
| `GROQ_API_KEY`, `GROQ_MODEL` | AI chat widget (`/api/chat`) | Groq console; model default `openai/gpt-oss-20b` |
| `NEXT_PUBLIC_SERVER_URL` | Seed script + absolute URLs | `http://localhost:3000` locally; real domain in prod |
| `SEED_SECRET` | Optional, guards `/api/cms/seed` in prod | Defaults to `PAYLOAD_SECRET` |
| `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_ENDPOINT`, `R2_REGION` | CMS media on Cloudflare R2 | Client Cloudflare account; leave empty locally (uploads go to `/media`) |

Optional legacy: `NEXT_PUBLIC_SUPABASE_ASSETS` and Supabase keys, see `docs/supabase-assets.md` (hero frames are served from `public/static/frames`, not Supabase).

If the SQLite `payload.db` is lost, just run `npm run dev` then `npm run seed:cms` and create the first admin at `/admin/create-first-user`.

## 2b. Branches on GitHub

| Branch | Status |
|---|---|
| `main` | Production line, unchanged by this handoff |
| **`wip/cms-phase1-handoff`** | **Active. Start here.** `main` + 4 commits: catalog/logo, graphify, handoff doc, CMS + CI/CD |
| `pr/portfolio-real-projects` | Already merged into `main` |
| `pr/brand-white-assets`, `pr/catalog-showroom-products`, `pr/chatbot-hours-location-daikin`, `pr/featured-video-mobile-lenis`, `pr/ui-eyebrows-cta-tonnage` | Older topic branches, **not** merged into `main` by git ancestry. Whether `main` already contains equivalent changes was not verified. Kept only as a backup, do not merge blindly |
| `wip/split-site-updates` | Old WIP snapshot (`d9aba83`), pre-CMS, superseded. Backup only |

## 2c. Project map

```
src/app/(frontend)/     marketing pages (/, about, blog, career, contact, services, solutions, resources, api/chat, api/cms/seed)
src/app/(payload)/      Payload admin + REST/GraphQL routes
src/payload.config.ts   Payload config (Postgres or SQLite, optional R2, lexical editor)
src/collections/        users, media
src/globals/            site-settings, navigation, footer
src/cms/                mode, getSiteChrome, mapSiteChrome, seed, revalidate, access
src/components/cms/     admin branding + CmsSiteProvider
src/data/*              static source-of-truth content (what the CMS is seeded from)
src/components/*        site UI by section; GSAP/Lenis/canvas code in motion/, preloader/, home/
src/lib/chat, docs/chatbase-kb   AI chatbot prompt + knowledge base
docs/                   plans, PRDs, CMS phases, CI-CD, HANDOFF
```

Other useful docs: `docs/PRD-sri-comforts-ai-chatbot.md`, `docs/chatbase-kb/KB-UPDATE-WORKFLOW.md`, `docs/CMS-PHASE0.md`, `docs/CMS-PHASE1.md`.

## 3. Where things stand

### Done — CMS Phase 0 + 1 (foundation)
- Payload at `/admin`; app routes under `src/app/(frontend)/`, Payload under `src/app/(payload)/`
- Collections: `users` (first-user bootstrap, 5 login attempts, 8h token), `media` (alt required)
- Globals: **Site settings**, **Navigation**, **Footer** (`versions.max = 25`)
- `CMS_MODE=static|shadow|cms` in `src/cms/mode.ts` — default **static** (never touches the DB; rollback = set `static`)
- Header/footer read via `CmsSiteProvider` + `getSiteChrome()`; saves call `revalidateSiteChrome()`
- Seed from `src/data/*`: run `npm run dev`, then `npm run seed:cms` (POSTs `/api/cms/seed`; in production needs `x-seed-secret`)
- Optional R2 via `@payloadcms/storage-s3` when `R2_*` env is set
- Admin UX: brand logo, forced light theme, password show/hide (`PasswordRevealProvider`)

### Done — CI/CD (written, deliberately parked)
- `.github/workflows/ci.yml`: PR + push to `main` → lint → typecheck → build (Node 22.14, `CMS_MODE=static`)
- `render.yaml`: web + Postgres 16, Singapore, `autoDeployTrigger: checksPass`
- Runbook: `docs/CI-CD.md`; `npm run ci` runs the same three steps locally
- The user said **not to pursue CI/CD further until they raise it again**. Do not push/enable it unprompted.

### Done — small non-CMS site work (own commit)
- Product catalog: Split inverter gets a **Shop Now** button (`shopHref` → `shop.sricomforts.com`), VRV capacity now `6–80 HP`
- Preloader now uses `public/logo/full-logo-color.png` instead of the animated SVG wordmark

### Verified on 2026-11-28
- Verified in a **pristine clone** of the pushed branch: `npm ci` ✅ · `typecheck` ✅ · `lint` ✅ (0 errors, 27 warnings) · `build` ✅
- `npm run build` ✅ (run with `CMS_MODE=static`, a throwaway `PAYLOAD_SECRET`, SQLite DB — same as CI)

### How to verify a clean checkout

```bash
npm ci
npm run typecheck && npm run lint
CMS_MODE=static PAYLOAD_SECRET=ci-only-payload-secret-min-32-chars DATABASE_URL=file:./payload-ci.db npm run build
rm -f payload-ci.db*
```

## 4. Decisions already made (do not re-litigate)

- English only · `/admin` · 2–3 editors, email + password
- Production DB = **Render Postgres**. Free Supabase/Neon only for local experiments
- Save = live (versions on, drafts off)
- No page-builder; GSAP/Motion/hero scroll frames/calculator math stay in code, not CMS
- **Careers → Apply:** on-page form (name, email, phone, role, experience, notice period, portfolio/LinkedIn, message) → opens `mailto:` with subject + body prefilled. No CV vault.
- **Contact:** normal form; CMS edits copy only in v1. No email provider is wired (Resend is not used) — a mailbox/SMTP can be added later
- Rollout is `static` → `shadow` → `cms`

Full reasoning: `docs/CMS-IMPLEMENTATION-PLAN.md`.

## 5. What to do next

> **Phases 2–5 are done in code (2026-11-28)** — see `docs/CMS-PHASE2.md` … `docs/CMS-PHASE5.md` (production database migrations, hardening, deploy flow). Next up is **Phase 6** (handover doc + editor walkthrough); the Render/R2 cutover itself needs the client's accounts.

**Phase 2 — Blog + Careers + Contact copy** (done)
1. Blog posts + categories collections, matching the existing `/blog`, `/blog/[slug]`, `/blog/category/[slug]` pages and `src/data` content
2. Careers: jobs collection + apply form → `mailto:`
3. Contact: copy collection/global (form email delivery not wired; no Resend)
4. Extend `seedSiteChrome` (or add siblings) so each new collection can be seeded from `src/data`
5. Keep every page working under `CMS_MODE=static`

Then, per the plan: **Phase 3** Services ×3 + Solutions ×6 · **Phase 4** About + simple homepage sections · **Phase 5** nav/footer/offices polish + Render cutover · **Phase 6** handover doc + editor walkthrough.

**Client-side setup still needed (not code):** Render Postgres + web service, Cloudflare R2 bucket, GitHub branch protection on `main` requiring the CI check.

## 6. Gotchas

- **React is pinned to 19.2.9** (not 19.2.4): Payload 3.94 peers require `>=19.2.9`; with 19.2.4 `npm ci` fails with ERESOLVE (this broke a fresh clone and would have broken CI/Render). Don't downgrade; never use `--legacy-peer-deps` to paper over it.
- 27 ESLint **warnings** are intentional for now: `react-hooks/set-state-in-effect`, `refs`, `immutability` were downgraded from errors in `eslint.config.mjs` because GSAP/Lenis/carousel code syncs state in effects. Tidy later, per file.
- `graphify` CLI was **not installed** on the Mac mini, so `graphify-out/` was not refreshed after the CMS work and may be stale. The repo rule says run `graphify update .` after code edits; install it first if you want that.
- `src/app/(frontend)/*` is the old `src/app/*` moved; git shows it as deleted + added.
- Payload admin import map is committed at `src/app/(payload)/admin/importMap.js`. **Regenerate it whenever you add a rich-text field or a custom admin component**, otherwise the admin logs `getFromImportMap: PayloadComponent not found`. `npm run generate:importmap` (and `generate:types`) crash on this machine (tsx/undici clash, Node 22 and 26). Workaround: add a temporary route that calls `generateImportMap(await config, { force: true })` from `payload`, hit it once with `next dev` running, then delete the route.
- The `next dev` process rewrites the managed block in `AGENTS.md`; that edit is committed on purpose.
- Mobbin MCP was not available in the T3 session earlier; admin UX references are still wanted before heavy admin UI work.

## 7. Prompt to paste into the new chat

> Read `docs/HANDOFF.md`, `AGENTS.md`, and `docs/CMS-IMPLEMENTATION-PLAN.md`. We're on branch `wip/cms-phase1-handoff`. Get the project running with `npm ci` / `npm run dev`, confirm `typecheck`, `lint`, and `build` pass, then start **CMS Phase 2** (Blog + Careers + Contact copy). Don't touch CI/CD yet.
