# CMS Phase 0 — Spike notes

## Done

- Next.js bumped to **16.4.6** (Payload-compatible)
- Payload **3.94.0** embedded at `/admin`
- App routes moved to `src/app/(frontend)/`; Payload under `src/app/(payload)/`
- Collections: `users` (auth), `media`
- Local DB: **SQLite** `payload.db` (dev spike). Set `DATABASE_URL=postgres://…` for Render Postgres
- Brand CSS on admin + **password show/hide eye** via `PasswordRevealProvider`
- Site still serves at `/` (200)

## How to run

```bash
npm run dev
# open http://localhost:3000/admin/create-first-user
```

Create the first admin email/password there.

## Env

See `.env.example`. Local `.env` includes `PAYLOAD_SECRET` + `DATABASE_URL=file:./payload.db`.

## Next (Phase 1)

See [`docs/CMS-PHASE1.md`](./CMS-PHASE1.md) — foundation shipped (globals, seed, R2 env, render.yaml).
