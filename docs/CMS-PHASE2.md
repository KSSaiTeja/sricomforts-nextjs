# CMS Phase 2 — Blog + Careers + Contact copy

## Done

| Area | In `/admin` | Site pages |
|---|---|---|
| Blog | **Blog categories**, **Blog articles** (title, slug, category, date, excerpt, cover image, rich-text body, optional SEO description) | `/blog`, `/blog/[slug]`, `/blog/category/[slug]` |
| Careers | **Job openings** (title, department, type, location, description, show/hide, order) + **Careers page** (hero image, culture copy, board heading, filter lists, apply email + intro) | `/career` |
| Contact | **Contact page** (form copy + help options, map section, download banner, "other ways" cards) | `/contact` |

Phone number, offices and social links are **not** duplicated: the Contact page reuses **Site settings** (phone) and **Footer** (offices).

### Careers → Apply
Apply opens an on-page dialog (name, email, phone, role, experience, notice period, portfolio/LinkedIn, message). Submit opens the applicant's email app via `mailto:` with subject + body pre-filled. No CV is stored. The recipient is **Careers page → Send applications to** (seeded with `careers@sricomforts.com`, **please confirm the real address**). Logic: `src/lib/careers/applicationMailto.ts`.

### Contact form
Unchanged behaviour (the form still only shows the thank-you state). Email notification via Resend is a later step, once the client's Resend domain exists. CMS edits copy only.

## How it works

- `src/cms/content/{blog,careers,contact}.ts` load content and fall back to `src/data/*`.
- `CMS_MODE=static` never touches the DB. `shadow`/`cms` read the CMS, and fall back to static data if the CMS is empty, not seeded, or unreachable (errors are logged and never cached).
- Saves call `revalidateBlog/Careers/Contact` (tag + path). Pages also have `revalidate = 300` as a safety net.
- Blog body is Lexical rich text (headings, lists, links, bold, quotes) rendered with `@payloadcms/richtext-lexical/react`. Static data stays plain paragraphs.
- `generateStaticParams` reads slugs from the CMS; new articles/categories also render on demand.

## Seeding

```bash
npm run dev
npm run seed:cms            # site chrome + blog + careers + contact
npm run seed:cms -- --force # overwrite pages/globals that already have content
```

Re-running is safe: collection entries (articles, categories, jobs) are only created when missing, and globals are only filled while empty. `--force` never deletes anything. Seeding uploads the existing images from `public/` into the Media library.

## Notes

- Payload's type generator (`npm run generate:types`) currently crashes on Node 26 (undici/tsx); CMS documents are typed with small local shapes instead. Retry on Node 22.
- Production Postgres will need Payload migrations before the Render cutover (schema auto-push is dev-only). Planned for Phase 5.
- The home-page form (`FormReference`) keeps static copy until Phase 4.
