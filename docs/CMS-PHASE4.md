# CMS Phase 4 — About + Home sections

## Done

| Area | In `/admin` | Site pages |
|---|---|---|
| About | **About page** (hero, "our work" blocks, story & values, team headline/intro, division headings) + **Team members** (18 people: photo, role, bio, division, order) | `/about` |
| Home | **Home page** (headline after the numbers, projects headline, client-logos headline, **project showcase** cards) | `/` |
| Shared (home + About) | **Shared sections** (key-number cards, testimonials heading, experience block, awards heading) + **Testimonials** (5) + **Awards** (10) | `/` and `/about` |

### Headline markup
Where a headline has emphasised words, type them between double asterisks, e.g. `Imagine your space with a **proven partner** …`. The site renders those words as animated bold text. In the team headline each line is its own row.

## What stays in code (on purpose)

- The animated hero frames / hero titles and the preloader.
- The About hero **video** (only its poster image + text are editable).
- Product catalog, the "process steps" scroller, and the client-logo wall (100 logos) — complex/animated, a later pass if the client wants them.
- Home contact form copy still uses the built-in text (the same wording is editable on **Contact page**).

## How it works

- Loaders: `src/cms/content/{about,home,shared}.ts`. Pages `/` and `/about` are server components that load content and pass it to the existing client components as props (`content`, `shared`). Components default to the static data when a prop is missing.
- `CMS_MODE=static` never touches the DB; `shadow`/`cms` fall back to static data per section when the CMS is empty or unreachable (errors logged, never cached).
- Team: members are grouped by **division**; the order/headings of divisions come from **About page → Team section → Divisions**. Members without a photo are skipped (photo is required in the admin).
- Saves call `revalidateAbout` / `revalidateHome` / `revalidateShared` (tag + path). Pages also have `revalidate = 300`.
- The team data and types moved from the component into `src/data/teamHierarchy.ts`.

## Seeding

```bash
npm run dev
npm run seed:cms            # now also seeds about, home, shared sections, team, testimonials, awards
npm run seed:cms -- --force # overwrite the About/Home/Shared pages (lists are never overwritten or deleted)
```

## Notes

- If the dev server shows `revalidateX is not a function` when seeding, another older `next dev` is still holding port 3000 — stop it (`lsof -iTCP:3000 -sTCP:LISTEN`) and start one fresh server.
- Dev SQLite may log a one-off `CREATE INDEX payload_locked_documents_rels_order_idx already exists` after new collections are added; it is a dev-only schema-push message and does not affect pages. Postgres uses migrations (Phase 5).
