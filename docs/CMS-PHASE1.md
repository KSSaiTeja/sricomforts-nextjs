# CMS Phase 1 — Foundation

## Done

- Globals in `/admin` → **Site settings**: Site settings, Navigation, Footer
- Media: authenticated writes, image sizes, alt required
- Users: first-user bootstrap + authenticated admin access
- `CMS_MODE=static|shadow|cms` (default **static** — site unchanged)
- Frontend header/footer read via `CmsSiteProvider` + `getSiteChrome()`
- Save → `revalidateTag(…, "max")` + layout revalidate
- Optional Cloudflare **R2** via `@payloadcms/storage-s3` when `R2_*` env is set
- Seed: `npm run seed:cms` from `src/data/*`
- `render.yaml` blueprint (Postgres + web service, auto-deploy `main`)
- CI/CD lane doc: [`docs/CI-CD.md`](./CI-CD.md) + GitHub Actions [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)

## Local verify

```bash
npm run dev
# with the app up:
npm run seed:cms
# ensure .env has CMS_MODE=cms, then restart dev
# edit Navigation or Footer in /admin → Save → hard-refresh the site
```

`CMS_MODE=static` never hits the DB (safe rollback). After seed, use `cms`.

## Env (see `.env.example`)

| Var | Purpose |
|---|---|
| `CMS_MODE` | `static` (default) / `shadow` / `cms` |
| `DATABASE_URL` | SQLite file or `postgres://…` |
| `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_ENDPOINT` | Enable R2 media |

## Next (Phase 2)

Blog + Careers (jobs + apply→mailto) + Contact copy collections.
