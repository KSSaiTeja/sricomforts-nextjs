# Deploy on Vercel with Neon and Blob

The live site runs on Vercel. The CMS database is Neon Postgres and uploaded media is stored in Vercel Blob. This page is the current deployment runbook. [`render.yaml`](../render.yaml) is kept as an alternative host, but the live site doesn't use it.

## How it fits together

| Piece | Service | Notes |
| --- | --- | --- |
| App and `/admin` | Vercel project `sri-comforts` | Deploys from `main` on every merge. |
| Database | Neon Postgres, project "Sri Comforts" (AWS Singapore) | Use the **pooled** connection string. |
| Media | Vercel Blob | Browser uploads go straight to Blob, so large files work. |

Payload applies pending database migrations while the Vercel build runs. A normal merge to `main` therefore updates the database and the site together.

## Production environment variables

Set these on the Vercel project, for the **Production** environment only. Preview deployments then stay in `static` mode and never touch the live database.

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | Neon **pooled** connection string. |
| `PAYLOAD_SECRET` | Long random string. Changing it signs everyone out. |
| `CMS_MODE` | `cms` |
| `NEXT_PUBLIC_SERVER_URL` | `https://sricomforts.com` |
| `BLOB_READ_WRITE_TOKEN` | Added automatically when the Blob store is connected to the project. |
| `GROQ_API_KEY`, `GROQ_MODEL` | Chatbot settings, unchanged. |

If both Blob and R2 settings exist, R2 wins. Leave the `R2_*` variables unset on Vercel.

## First launch

1. Merge to `main`. The build creates the tables in Neon.
2. Seed the content once from a local checkout. Seeding reads images from `public/`, so it cannot run on Vercel itself.
   1. Move the local `media/` folder out of the repo first. Payload checks that folder for name clashes and renames seeded files if it holds old uploads.
   2. Start the app locally with the production `DATABASE_URL` and `BLOB_READ_WRITE_TOKEN`, and `CMS_MODE=cms`.
   3. Run `POST /api/cms/seed` with the `x-seed-secret` header set to `SEED_SECRET` (or `PAYLOAD_SECRET`). The first run takes a few minutes. The seed is safe to run again. Existing edits are kept unless you add `?force=1`.
3. Open `/admin/create-first-user` and create the first administrator.

## After the awards region migration

Merge includes `20261205_143000_award_regions` (new award categories, BNI removed, rows remapped). The Vercel build applies it automatically.

Then from a local checkout with production `DATABASE_URL` + Blob token:

```bash
npm run seed:cms
# or with photo refresh after studio image updates:
# POST /api/cms/seed?force=1  (with x-seed-secret)
```

`seedShared` updates existing awards’ category/order/copy, deletes BNI rows, and with `force` refreshes award photos from `public/images/awards`.

## Everyday changes

- Content edits happen in `/admin` and show up on the site straight away.
- A release that adds editable content (for example the home page sections in [CMS-HOME-SECTIONS.md](./CMS-HOME-SECTIONS.md)) needs one seed run after the deploy. The seed only fills in what is missing and never overwrites edits, so it is safe to run on the live database.
- Code changes go through a pull request. CI must pass before you merge.
- A schema change needs a committed migration. Run `npm run migrate:create -- <name>` against a local Postgres. The header of [`scripts/migrate-create.ts`](../scripts/migrate-create.ts) lists the exact steps. The dev server needs a correctly shaped dummy `BLOB_READ_WRITE_TOKEN`, otherwise the generated migration drops the media `_objectKey` column.

- Payload's import map (`src/app/(payload)/admin/importMap.js`) must contain `@payloadcms/storage-vercel-blob/client#VercelBlobClientUploadHandler`. The Blob plugin only runs when `BLOB_READ_WRITE_TOKEN` is set, so the map is easy to generate without it. If the entry is missing, `/admin` renders a blank page on Vercel. Check the map after upgrading Payload or changing storage settings.

## Rollback

- **Content only:** set `CMS_MODE=static` in Vercel and redeploy. The site then serves the built-in content and ignores the database.
- **Code:** promote the previous deployment in the Vercel dashboard.

## Other notes

- Neon's free plan has limited backup history. Move to a paid plan before relying on it for the only copy of client content.
- The second Vercel project `sricomforts-nextjs` also builds from `main`. It has no environment variables, so it runs in `static` mode.
- Vercel functions have no persistent disk, so the server never writes uploads locally.
