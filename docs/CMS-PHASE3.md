# CMS Phase 3 — Services ×3 + Solutions ×6

## Done

| Area | In `/admin` | Site pages |
|---|---|---|
| Services | **Service pages** (group "Services"): `service-request`, `amc`, `how-we-work` | `/services/[slug]` |
| Solutions | **Solution pages** (group "Solutions"): `commercial`, `healthcare`, `hospitality-retail`, `industrial-pharma`, `it-services`, `residential` | `/solutions/[slug]` |

These are **fixed pages**: editors can edit them but cannot create or delete them (the URL list stays in code).

### Service page tabs
Intro (SEO meta, hero, dark intro) · Feature grid · Process carousel · Value cards.

### Solution page tabs
Intro · Problem · Solution · Features (items + metrics) · Use cases · Case study (stats, button, logo).

Every image is an `{image, alt}` pair backed by the Media library.

## What stays in code

Layout and behaviour flags (`fullscreen`, background-path flags, section variants, slide colours) come from `src/data/services.ts` and `src/data/solutions.ts`. The CMS only supplies content; any field left empty falls back to the static value for that field.

## How it works

- Loaders: `src/cms/content/services.ts`, `solutions.ts` (with accessors in `docs.ts`). They map CMS docs to the existing `ServicePageData` / `SolutionPageData` shapes, so `ServicesPage` / `SolutionsPage` components are unchanged.
- `CMS_MODE=static` never touches the DB. `shadow`/`cms` fall back to static data if the CMS is empty or unreachable (errors are logged and never cached).
- Saves call `revalidateServices` / `revalidateSolutions` (tag + layout path). Pages also have `revalidate = 300`.
- `generateStaticParams` still uses the static slug lists.

## Seeding

```bash
npm run dev
npm run seed:cms            # now also seeds services + solutions
npm run seed:cms -- --force # overwrite pages that already have content
```

Re-running is safe: pages are only created when missing; `--force` overwrites existing pages' content (never deletes). Images are uploaded from `public/` into Media with unique, path-based filenames (`src/cms/seedMedia.ts`).

## Notes

- If the dev server returns "`revalidateX is not a function`" right after adding helpers, restart `npm run dev` (stale module graph).
- Dev SQLite may log a one-off `CREATE INDEX ... already exists` after a schema push; it clears on restart and is dev-only. Postgres uses migrations (Phase 5).
