# Sri Comforts — Awards & Images Workstream

Tracker for the current content/image cleanup.

## Decisions

- **No rembg.** Award studio cutouts and scene images use **Codex image-gen models only**.
- Pilot approved, then full batch.
- Scene images (How We Work, AMC, Articles): Indian / South-India HVAC look via Codex CLI.
- Live CMS sync: migration + seed upsert / force photo refresh.

## Tasks

### 0. Tracker
- [x] Create `todo.md`

### 1. Awards — remove BNI
- [x] Remove from `src/data/awards.ts`
- [x] Delete `public/images/awards/bni-referral-quality-2025.webp`
- [x] Seed deletes BNI rows; migration also deletes them

### 2. Awards — categories & display order
- [x] `AWARD_CATEGORIES`: National → All India → South → Hyderabad → Rest
- [x] Remap + reorder 27 awards in `src/data/awards.ts`
- [x] Payload options follow `AWARD_CATEGORIES`
- [x] Editor guide updated

### 3–4. Awards studio images (Codex)
- [x] Pilot `daikin-turnover-2024` approved + promoted
- [x] All **27** awards studio-processed and live under `public/images/awards/`
- [x] Originals in `public/images/awards/_originals/`; studio copies in `_studio/`

### 5. AMC images
- [x] Preventive Maintenance `amc/feat-01.webp` regenerated (Indian PM context)
- [x] Full AMC feat-01..07 + carousel-01..04 unique

### 6. How We Work + AMC dedupe
- [x] Per-slug maps in `src/lib/assets/localPaths.ts`
- [x] How We Work feat-01..07 + carousel-01..04 unique Indian scenes

### 7. Articles
- [x] 14 unique covers in `public/images/blog/<slug>.webp`
- [x] `src/data/blog.ts` wired to those paths
- [x] `seedBlog` refreshes CMS cover when filename changes

### 8. Prompt pack
- [x] `scripts/image-prompt-pack.md`

### 9. Wire + QA / CMS
- [x] Migration `20261205_143000_award_regions`
- [x] `seedAbout` upserts awards (category/order/copy); `force` refreshes photos
- [x] Deploy notes in `docs/DEPLOY-VERCEL.md`
- [ ] Production: deploy (auto-migrate) + `npm run seed:cms` (force seed to refresh award + blog media)
- [x] `graphify update .` after code settle

## Production sync checklist

1. Merge / deploy `main` (Vercel applies migrations including award regions).
2. Locally with prod `DATABASE_URL` + Blob token: run seed (`npm run seed:cms` or `POST /api/cms/seed?force=1`).
3. In `/admin` → Awards: confirm categories/order, no BNI, studio photos.
4. Spot-check `/`, `/about`, `/services/how-we-work`, `/services/amc`, `/blog`.

## Status log

| Date | Note |
| --- | --- |
| 2026-12-05 | Tracker + BNI remove + category remap. |
| 2026-12-05 | Codex pilot OK; CMS migration + seed upsert; per-slug service paths. |
| 2026-12-05 | 27/27 award studios live; AMC + How We Work scenes done; 14/14 blog covers wired. |
