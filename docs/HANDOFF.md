# Handoff — Sri Comforts (read this first in a new chat)

> Written 2026-11-28 on the Mac mini, to continue on a MacBook Pro from the same SSD.
> A fresh agent should read this file, then `AGENTS.md`, then `docs/CMS-IMPLEMENTATION-PLAN.md`.

## 1. What this project is

Marketing site for **Sri Comforts** (Daikin HVAC, Hyderabad) built with **Next.js 16.4.6 + React 19 + GSAP/Lenis**, with a **Payload 3.94 CMS embedded at `/admin`** so the client can edit copy/images without deploys.

- Repo: `github.com/KSSaiTeja/sricomforts-nextjs` (`origin`)
- Work branch for this handoff: `wip/cms-phase1-handoff` (everything below is committed there; **not pushed**)
- Host target: client **Render** (web service + Postgres) · media: **Cloudflare R2** · mail: **Resend** (later)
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
- `npm run typecheck` ✅ · `npm run lint` ✅ (0 errors, 27 warnings)
- `npm run build` ✅ (run with `CMS_MODE=static`, a throwaway `PAYLOAD_SECRET`, SQLite DB — same as CI)

## 4. Decisions already made (do not re-litigate)

- English only · `/admin` · 2–3 editors, email + password
- Production DB = **Render Postgres**. Free Supabase/Neon only for local experiments
- Save = live (versions on, drafts off)
- No page-builder; GSAP/Motion/hero scroll frames/calculator math stay in code, not CMS
- **Careers → Apply:** on-page form (name, email, phone, role, experience, notice period, portfolio/LinkedIn, message) → opens `mailto:` with subject + body prefilled. No CV vault.
- **Contact:** normal form → email notification via Resend; CMS edits copy only in v1
- Rollout is `static` → `shadow` → `cms`

Full reasoning: `docs/CMS-IMPLEMENTATION-PLAN.md`.

## 5. What to do next

**Phase 2 — Blog + Careers + Contact copy** (not started; no collections exist beyond `users`/`media`)
1. Blog posts + categories collections, matching the existing `/blog`, `/blog/[slug]`, `/blog/category/[slug]` pages and `src/data` content
2. Careers: jobs collection + apply form → `mailto:`
3. Contact: copy collection/global; wire the form to Resend later
4. Extend `seedSiteChrome` (or add siblings) so each new collection can be seeded from `src/data`
5. Keep every page working under `CMS_MODE=static`

Then, per the plan: **Phase 3** Services ×3 + Solutions ×6 · **Phase 4** About + simple homepage sections · **Phase 5** nav/footer/offices polish + Render cutover · **Phase 6** handover doc + editor walkthrough.

**Client-side setup still needed (not code):** Render Postgres + web service, Cloudflare R2 bucket, Resend domain, GitHub branch protection on `main` requiring the CI check.

## 6. Gotchas

- 27 ESLint **warnings** are intentional for now: `react-hooks/set-state-in-effect`, `refs`, `immutability` were downgraded from errors in `eslint.config.mjs` because GSAP/Lenis/carousel code syncs state in effects. Tidy later, per file.
- `graphify` CLI was **not installed** on the Mac mini, so `graphify-out/` was not refreshed after the CMS work and may be stale. The repo rule says run `graphify update .` after code edits; install it first if you want that.
- `src/app/(frontend)/*` is the old `src/app/*` moved; git shows it as deleted + added.
- Payload admin import map is committed at `src/app/(payload)/admin/importMap.js`; regenerate with `npm run generate:importmap` if admin components change.
- The `next dev` process rewrites the managed block in `AGENTS.md`; that edit is committed on purpose.
- Mobbin MCP was not available in the T3 session earlier; admin UX references are still wanted before heavy admin UI work.

## 7. Prompt to paste into the new chat

> Read `docs/HANDOFF.md`, `AGENTS.md`, and `docs/CMS-IMPLEMENTATION-PLAN.md`. We're on branch `wip/cms-phase1-handoff`. Get the project running with `npm ci` / `npm run dev`, confirm `typecheck`, `lint`, and `build` pass, then start **CMS Phase 2** (Blog + Careers + Contact copy). Don't touch CI/CD yet.
