# CI / CD — Sri Comforts

Two clear lanes. **CI checks code. CD ships code.** They do not share a job.

```
Developer → PR → GitHub Actions (CI) → merge to main → Render (CD) → live site + /admin
```

| Lane | Where | Trigger | What it does |
|---|---|---|---|
| **CI** | GitHub Actions [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) | Every PR + every push to `main` | `lint` → `typecheck` → `build` |
| **CD** | Render Blueprint [`render.yaml`](../render.yaml) | Auto-deploy on `main` when CI checks pass | `npm ci && npm run build` → `npm run start` |

CI never deploys. Render deploys only after GitHub CI is green (`autoDeployTrigger: checksPass`).

---

## CI (GitHub Actions)

- Node **22.14.0** (same pin as Render)
- Env for build only: `CMS_MODE=static`, throwaway `PAYLOAD_SECRET`, SQLite file DB
- Local equivalent: `npm run ci`
- Lint: React Compiler effect/ref rules are **warnings** for GSAP/carousel code (see `eslint.config.mjs`); real errors still fail the job

Failing CI should block merge (enable branch protection on `main`: require the **CI** check).

---

## CD (Render)

| Piece | Value |
|---|---|
| Service | `sricomforts-web` (Node) |
| Database | `sricomforts-postgres` (Postgres 16) |
| Branch | `main` |
| Auto-deploy | when GitHub CI checks pass |
| Region | Singapore |

### Dashboard secrets (not in git)

Set these on the web service after the Blueprint creates it:

| Var | Notes |
|---|---|
| `NEXT_PUBLIC_SERVER_URL` | Full public URL, e.g. `https://www.sricomforts.com` |
| `R2_BUCKET` / `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` / `R2_ENDPOINT` | Cloudflare R2 for CMS media |
| `GROQ_API_KEY` | Chat |

Blueprint already wires: `DATABASE_URL` (from Postgres), `PAYLOAD_SECRET` (generated), `CMS_MODE=cms`, `R2_REGION`, `GROQ_MODEL`, `NODE_VERSION`.

### First production cutover

1. Blueprint / connect repo in **client** Render  
2. Fill secrets above  
3. Deploy from `main`  
4. Open `/admin/create-first-user`  
5. Seed chrome (optional): with prod URL + secret, `npm run seed:cms`  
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
| `npm run seed:cms` | Seed nav/footer/settings into Payload |

See also [`.env.example`](../.env.example) and [`CMS-IMPLEMENTATION-PLAN.md`](./CMS-IMPLEMENTATION-PLAN.md).
