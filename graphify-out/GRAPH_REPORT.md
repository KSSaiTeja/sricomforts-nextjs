# Graph Report - sricomforts-nextjs  (2026-11-28)

## Corpus Check
- 264 files · ~3,361,647 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1605 nodes · 3310 edges · 103 communities (86 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 50 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b7c8c75`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- payload.config.ts
- SolutionsSectionsGrid.tsx
- data/solutions.ts
- homepage.ts
- AppPreloader.tsx
- ContactPage.tsx
- devDependencies
- getBlogContent
- ChatWidget.tsx
- PreloaderProvider.tsx
- ProductCatalog.tsx
- getPayloadClient
- compilerOptions
- createVideoSequence.ts
- useIsLargeViewport
- dependencies
- Project Context — sricomforts-nextjs
- seedContent.ts
- Sri Comforts — Final CMS Plan (ready for go-ahead)
- Sri Comforts — Contact, Locations & Escalation
- Sri Comforts — Notable Projects (public showcase)
- AboutSectionIntro.tsx
- Sri Comforts — Company Overview
- Sri Comforts — Frequently Asked Questions
- Sri Comforts — Solutions by Sector
- TestimonialsSection.tsx
- Sri Comforts — Products, Systems & Website Tools
- Why Daikin — Sri Comforts recommendation framing
- CMS Phase 3 — Services ×3 + Solutions ×6
- content/contact.ts
- Chatbase upload guide — Sri Comforts
- Sri Comforts — Services
- Year-1 knowledge base update workflow
- assets.ts
- README.md
- video-sequence.worker.ts
- TextReveal.tsx
- client.ts
- AGENTS.md
- GOLDEN-QUESTIONS.md
- eslint.config.mjs
- next.config.ts
- postcss.config.mjs
- useHorizontalDragScroll
- useAnimatedStrong
- Sri Comforts Daikin RA split — model specifications
- PRD — Sri Comforts AI Knowledge Base Chatbot (Custom / Groq)
- Sri Comforts Hero — Precise Storyboard Prompts (v3.1)
- Sri Comforts — Asset & Launch Checklist
- Sri Comforts — Hero Final: The Line
- Sri Comforts — Hero Hybrid Video (Higgsfield)
- Sri Comforts — Hero Scroll Video (Omni Prompts)
- team.ts
- Omni prompts (paste-ready)
- FormReference.tsx
- Post-production pipeline
- Supabase asset CDN
- mapSiteChrome.ts
- Style stills (approve before video)
- Sri Comforts — Hero v2: Solutions Story
- Master video (after still approval)
- Sri Comforts Daikin RA — features, filters, and gaps
- Sri Comforts residential split ACs — Daikin OEM range
- importMap.js
- data/about.ts
- BackgroundCanvas.tsx
- Handoff — Sri Comforts (read this first in a new chat)
- registerGsap
- ensureMedia
- CMS Phase 5 — Production readiness (Render cutover prep)
- AboutPage.tsx
- content/blog.ts
- scripts
- CareerApplyDialog.tsx
- FeaturesSteps.tsx
- CD (Render)
- HomePage.tsx
- CMS Phase 2 — Blog + Careers + Contact copy
- StatsBento.tsx
- content/about.ts
- CMS Phase 4 — About + Home sections
- CMS Phase 0 — Spike notes
- CMS Phase 1 — Foundation
- package.json
- @payloadcms/next
- cross-env
- sharp
- motion
- next
- dotenv
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- react
- @supabase/supabase-js

## God Nodes (most connected - your core abstractions)
1. `registerGsap()` - 60 edges
2. `getPayloadClient()` - 36 edges
3. `useAnimatedStrong()` - 30 edges
4. `useIsLargeViewport()` - 30 edges
5. `BrandText()` - 25 edges
6. `useSvh()` - 23 edges
7. `asString()` - 22 edges
8. `Sri Comforts Daikin RA split — model specifications` - 22 edges
9. `resolveContent()` - 20 edges
10. `isAuthenticated()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `RootLayout()` --calls--> `getSiteChrome()`  [EXTRACTED]
  src/app/(frontend)/layout.tsx → src/cms/getSiteChrome.ts
- `ExpandableCard()` --calls--> `registerGsap()`  [EXTRACTED]
  src/components/services/ServicesFeaturesCarouselExpandable.tsx → src/lib/gsap/register.ts
- `GridHeader()` --calls--> `useAnimatedStrong()`  [EXTRACTED]
  src/components/solutions/SolutionsSectionsGrid.tsx → src/hooks/useAnimatedStrong.ts
- `POST()` --calls--> `getPayloadClient()`  [EXTRACTED]
  src/app/(frontend)/api/cms/migration/route.ts → src/cms/getPayloadClient.ts
- `POST()` --calls--> `seedAll()`  [EXTRACTED]
  src/app/(frontend)/api/cms/seed/route.ts → src/cms/seedAll.ts

## Import Cycles
- None detected.

## Communities (103 total, 17 thin omitted)

### Community 0 - "payload.config.ts"
Cohesion: 0.05
Nodes (62): direct, force, seedDirect(), POST(), GET, OPTIONS, POST, DELETE (+54 more)

### Community 1 - "SolutionsSectionsGrid.tsx"
Cohesion: 0.07
Nodes (44): FooterPathBackground(), FooterPathBackgroundProps, getFooterPaths(), AnimatedCardBorder(), AnimatedCardBorderProps, AnimatedPathLine(), AnimatedPathLineProps, registerPathLineRef() (+36 more)

### Community 2 - "data/solutions.ts"
Cohesion: 0.05
Nodes (58): BlogCard(), BlogCardProps, BlogListing(), BlogListingProps, BlogPageProps, BLOG_PAGE_SIZE, BlogCategory, BlogCategorySlug (+50 more)

### Community 3 - "homepage.ts"
Cohesion: 0.12
Nodes (17): LogoWall(), LogoWallProps, MarqueeRow(), repeatToFill(), brandDifferenceSection, HERO_DESKTOP_FRAMES, HERO_DURATION_SEC, HERO_FPS (+9 more)

### Community 4 - "AppPreloader.tsx"
Cohesion: 0.11
Nodes (31): AboutFeaturesGrid(), AboutFeaturesGridProps, buildFeatureNotches(), formatFeatureIndex(), FullscreenFeatures(), lerp(), NotchEdge, NotchSectionProps (+23 more)

### Community 5 - "ContactPage.tsx"
Cohesion: 0.09
Nodes (33): metadata, Page(), revalidate, getContactContent(), ContactContent, useCmsSite(), ContactArrowIcon(), ContactMap() (+25 more)

### Community 6 - "devDependencies"
Cohesion: 0.11
Nodes (19): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tsx (+11 more)

### Community 7 - "getBlogContent"
Cohesion: 0.15
Nodes (17): generateMetadata(), generateStaticParams(), Page(), PageProps, revalidate, metadata, Page(), revalidate (+9 more)

### Community 8 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (41): lastUserText(), maxDuration, POST(), validateMessages(), formatBrandCopy(), LogoIcon, ChatWidget(), LINKABLE_PATH_PATTERN (+33 more)

### Community 9 - "PreloaderProvider.tsx"
Cohesion: 0.06
Nodes (41): metadata, RootLayout(), suisseIntl, BRAND_LOGO_SRC, FullLogoProps, LOGO_DISPLAY, LOGO_LOCKUP, LOGO_WORDMARK (+33 more)

### Community 10 - "ProductCatalog.tsx"
Cohesion: 0.15
Nodes (19): categoryLabel(), formatIndex(), ProductCatalog(), renderTitle(), ProductImageZoom(), ProductImageZoomProps, filterProductCatalogItems(), PRODUCT_BENTO_IMAGE (+11 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.20
Nodes (18): POST(), POST(), getPayloadClient(), seedAll(), SeedOptions, gridDoc(), image(), Img (+10 more)

### Community 12 - "compilerOptions"
Cohesion: 0.06
Nodes (30): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+22 more)

### Community 13 - "createVideoSequence.ts"
Cohesion: 0.12
Nodes (26): VideoSequence(), VideoSequenceProps, HeroPreloadStarter(), getHeroFramePrefix(), getHeroFrameUrls(), useVideoSequence(), UseVideoSequenceOptions, attachScrollListeners() (+18 more)

### Community 14 - "useIsLargeViewport"
Cohesion: 0.07
Nodes (27): AboutLeaders(), AboutLeadersProps, AboutLogoGrid(), AboutLogoGridProps, buildLogoSlots(), TeamHierarchy(), TeamHierarchyProps, CareerPage() (+19 more)

### Community 15 - "dependencies"
Cohesion: 0.09
Nodes (23): ai, @ai-sdk/groq, @ai-sdk/react, graphql, gsap, @gsap/react, lenis, dependencies (+15 more)

### Community 16 - "Project Context — sricomforts-nextjs"
Cohesion: 0.12
Nodes (16): 10. Conventions, 11. Quick Hand-off (new chats), 1. Project Summary, 2. Route Map, 3. Architecture, 4. Key Assets, 5. Design System (`src/styles/tokens.css`), 6. Animation Patterns (+8 more)

### Community 17 - "seedContent.ts"
Cohesion: 0.13
Nodes (25): metadata, Page(), revalidate, buildCulture(), CareersPageDoc, fetchCareersFromCms(), getCareersContent(), JobDoc (+17 more)

### Community 18 - "Sri Comforts — Final CMS Plan (ready for go-ahead)"
Cohesion: 0.14
Nodes (14): 1. What we’re building, 2. Final stack (locked), 3. Careers + Contact (locked), 4. Admin UX (neat & clean), 5. Content coverage (all pages, phased), 6. Security (simple but proper), 7. Client handover checklist, 8. Success = done when (+6 more)

### Community 19 - "Sri Comforts — Contact, Locations & Escalation"
Cohesion: 0.20
Nodes (9): Escalation rules for the chatbot, Office timing — ALWAYS answer when asked hours / timings / open times, Offices (Hyderabad) — ALWAYS answer when asked location / address / where we are, Primary phone, Service coverage notes, Social, Sri Comforts — Contact, Locations & Escalation, Website contact paths (+1 more)

### Community 20 - "Sri Comforts — Notable Projects (public showcase)"
Cohesion: 0.18
Nodes (10): Government & Judiciary, Healthcare, Hospitality, Dining & Entertainment, How the chatbot should talk about projects, Industrial & Manufacturing, Infrastructure & Transport, IT, Tech & Data Centers, Residential & High-End Villas (+2 more)

### Community 21 - "AboutSectionIntro.tsx"
Cohesion: 0.48
Nodes (6): AboutSectionIntro(), AboutSectionIntroProps, renderParagraphPart(), renderParagraphParts(), renderTitle(), renderTitlePart()

### Community 22 - "Sri Comforts — Company Overview"
Cohesion: 0.22
Nodes (8): Brand partnerships, Careers, How we work (summary), Leadership (public site), Sri Comforts — Company Overview, Values, What we deliver, Who we are

### Community 23 - "Sri Comforts — Frequently Asked Questions"
Cohesion: 0.22
Nodes (8): General, Getting help / contacting, Pricing & quotes, Process & quality, Services & AMC, Solutions & systems, Sri Comforts — Frequently Asked Questions, Website tools & resources

### Community 24 - "Sri Comforts — Solutions by Sector"
Cohesion: 0.25
Nodes (7): Commercial HVAC (/solutions/commercial), Healthcare HVAC (/solutions/healthcare), Hospitality & Retail (/solutions/hospitality-retail), Industrial & Pharma (/solutions/industrial-pharma), IT Services HVAC (/solutions/it-services), Residential (/solutions/residential), Sri Comforts — Solutions by Sector

### Community 25 - "TestimonialsSection.tsx"
Cohesion: 0.25
Nodes (5): TestimonialsSectionProps, Testimonial, testimonials, testimonialsSection, TestimonialsSectionData

### Community 26 - "Sri Comforts — Products, Systems & Website Tools"
Cohesion: 0.29
Nodes (6): Cooling systems commonly discussed, Design & delivery capabilities, Free tool: AC Tonnage Calculator, Other resources on the website, Sri Comforts — Products, Systems & Website Tools, What the chatbot should recommend by intent

### Community 27 - "Why Daikin — Sri Comforts recommendation framing"
Cohesion: 0.29
Nodes (6): Daikin India snapshot (from same materials), How Sri Comforts talks about other portfolio brands, Sri Comforts + Daikin, What not to invent, Why Daikin — Sri Comforts recommendation framing, Why Sri Comforts specifies Daikin (from Daikin Solutions 360 materials)

### Community 28 - "CMS Phase 3 — Services ×3 + Solutions ×6"
Cohesion: 0.22
Nodes (8): CMS Phase 3 — Services ×3 + Solutions ×6, Done, How it works, Notes, Seeding, Service page tabs, Solution page tabs, What stays in code

### Community 29 - "content/contact.ts"
Cohesion: 0.19
Nodes (14): CardRow, ContactPageDoc, fetchContactFromCms(), iconFor(), loadCachedContact, mapCard(), staticContactContent(), TextRow (+6 more)

### Community 30 - "Chatbase upload guide — Sri Comforts"
Cohesion: 0.33
Nodes (5): After uploading, Chatbase upload guide — Sri Comforts, Important before go-live, System prompt (paste into Chatbase “Instructions” / “Base prompt”), Upload order (recommended)

### Community 31 - "Sri Comforts — Services"
Cohesion: 0.40
Nodes (4): 1) How We Work (/services/how-we-work), 2) AMC Plans (/services/amc), 3) Service Request (/services/service-request), Sri Comforts — Services

### Community 32 - "Year-1 knowledge base update workflow"
Cohesion: 0.40
Nodes (4): Environment, Files to edit, How the client requests a change, Year-1 knowledge base update workflow

### Community 33 - "assets.ts"
Cohesion: 0.50
Nodes (3): assetUrl(), getSupabasePublicUrl(), supabaseAssetsEnabled

### Community 34 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 35 - "video-sequence.worker.ts"
Cohesion: 0.50
Nodes (3): BitmapsMessage, FramesMessage, queue

### Community 41 - "next.config.ts"
Cohesion: 0.50
Nodes (3): dirname, __filename, nextConfig

### Community 45 - "useHorizontalDragScroll"
Cohesion: 0.21
Nodes (8): ProjectsCarousel(), ProjectsCarouselProps, AwardsAchievements(), projectShowcase, ProjectShowcaseItem, nearestIndex(), useHorizontalDragScroll(), UseHorizontalDragScrollOptions

### Community 46 - "useAnimatedStrong"
Cohesion: 0.10
Nodes (22): AboutStoryValues(), AboutStoryValuesProps, BrandText(), PathBackground(), ExpandableCard(), ExpandableCardProps, ServicesFeaturesCarouselExpandable(), ServicesFeaturesCarouselExpandableProps (+14 more)

### Community 47 - "Sri Comforts Daikin RA split — model specifications"
Cohesion: 0.09
Nodes (22): ATKL — Premium Series (3-Star Inverter), ATKM — Premium Series (5-Star Inverter), FTHT — Hot & Cold Series (3-Star Inverter Heat Pump), FTKC — Standard Series (3-Star Inverter), FTKF — Highest ISEER Series (Premium Inverter), FTKL — Premium Series (3-Star Inverter), FTKM — Premium Series (5-Star Inverter), FTKN — Wi-Fi Series (3-Star Inverter) (+14 more)

### Community 48 - "PRD — Sri Comforts AI Knowledge Base Chatbot (Custom / Groq)"
Cohesion: 0.04
Nodes (48): 1. Summary, 2. Contacts, 3. Background, 4. Objective, 5. Market Segment(s), 6. Value Proposition(s), 7.1 UX / user flows, 7.2 Key features (+40 more)

### Community 49 - "Sri Comforts Hero — Precise Storyboard Prompts (v3.1)"
Cohesion: 0.06
Nodes (33): Continuity, FRAME 1 — Every space (home + office solutions), FRAME 2 — Design → install → service, FRAME 3 — Authorized partner · South India (VRV plant), FRAME 4 — Trusted 25+ years (same home, lived-in calm), Quick QA before you approve, Sri Comforts Hero — Precise Storyboard Prompts (v3.1), Style lock (prepend every Gemini prompt) (+25 more)

### Community 50 - "Sri Comforts — Asset & Launch Checklist"
Cohesion: 0.15
Nodes (12): 1. Branding & identity, 2. Media & CDN, 3. Homepage, 4. About page, 5. Contact page, 6. Solutions & services, 7. Package & repo, Asset map (+4 more)

### Community 51 - "Sri Comforts — Hero Final: The Line"
Cohesion: 0.17
Nodes (12): CLI, Copy sync, END — Beat 4 (quiet room), Keyframe prompts, Locked concept, Master video prompt (Seedance), Negatives, Production (quality path) (+4 more)

### Community 52 - "Sri Comforts — Hero Hybrid Video (Higgsfield)"
Cohesion: 0.18
Nodes (8): Copy sync (`heroTitles`), Credit budget (approx, Pro workspace), Extract + wire checklist, Global negatives, Global style lock (prepend to every prompt), Locked direction, Master length, Sri Comforts — Hero Hybrid Video (Higgsfield)

### Community 53 - "Sri Comforts — Hero Scroll Video (Omni Prompts)"
Cohesion: 0.18
Nodes (11): Clip breakdown (8 Omni clips), Color palette, File locations (after export), Final video length, Hero copy (must stay in sync), If Omni only allows 4 generations, Quick checklist, Sri Comforts — Hero Scroll Video (Omni Prompts) (+3 more)

### Community 54 - "team.ts"
Cohesion: 0.33
Nodes (5): allTeamMembers, DepartmentId, DepartmentInfo, departments, TeamMember

### Community 55 - "Omni prompts (paste-ready)"
Cohesion: 0.22
Nodes (9): CLIP 1 — Beat 1 opens · “Every space” begins, CLIP 2 — Beat 1 peaks · “Every space” variety, CLIP 3 — Beat 2 opens · “Design” — scan begins on buildings, CLIP 4 — Beat 2 peaks · “Install and service” — scan deepens, CLIP 5 — Beat 3 opens · “Authorized partner” — precision at scale, CLIP 6 — Beat 3 peaks · “South India” — multi-building digital twin, CLIP 7 — Beat 4 opens · “25+ years” — timeless calm begins, CLIP 8 — Beat 4 ends · “Year after year” — blueprint fade (+1 more)

### Community 56 - "FormReference.tsx"
Cohesion: 0.25
Nodes (7): ContactFormContent, buildFields(), defaultContent, FieldConfig, FormReference(), FormReferenceProps, formSection

### Community 57 - "Post-production pipeline"
Cohesion: 0.29
Nodes (7): 1. Stitch, 2. Export master, 3. Extract WebP frames, 4. Verify frame count, 5. Mobile, 6. Deploy, Post-production pipeline

### Community 58 - "Supabase asset CDN"
Cohesion: 0.29
Nodes (6): Bucket layout, Code, Payload CMS (later), Setup, Supabase asset CDN, Upload assets

### Community 59 - "mapSiteChrome.ts"
Cohesion: 0.07
Nodes (36): fetchSiteChromeFromCms(), getCachedCmsChrome, asLinks(), mapFooterDoc(), mapNavigationDoc(), mapSiteSettingsDoc(), staticSiteChrome(), FooterLink (+28 more)

### Community 60 - "Style stills (approve before video)"
Cohesion: 0.33
Nodes (6): Beat 1 — Every space (cool daylight), Beat 2 — Design → install → service, Beat 3 — Authorized partner, South India, Beat 4 — 25+ years trust, CLI — stills, Style stills (approve before video)

### Community 61 - "Sri Comforts — Hero v2: Solutions Story"
Cohesion: 0.40
Nodes (4): Production, Site, Sri Comforts — Hero v2: Solutions Story, Story ↔ copy

### Community 62 - "Master video (after still approval)"
Cohesion: 0.50
Nodes (4): CLI — desktop master, Continuous master prompt (single clip), Master video (after still approval), Mobile (9:16)

### Community 64 - "Sri Comforts Daikin RA — features, filters, and gaps"
Cohesion: 0.33
Nodes (5): Feature glossary — airflow, comfort, and cleanliness, Feature glossary — efficiency, control, and durability, Special filters glossary, Sri Comforts Daikin RA — features, filters, and gaps, What is not in this catalogue

### Community 65 - "Sri Comforts residential split ACs — Daikin OEM range"
Cohesion: 0.40
Nodes (4): Daikin RA series Sri Comforts supplies, How Sri Comforts talks about AC products, Sri Comforts picks by visitor need, Sri Comforts residential split ACs — Daikin OEM range

### Community 66 - "importMap.js"
Cohesion: 0.12
Nodes (9): importMap, Args, Args, Args, AdminIcon(), AdminLogo(), ForceLightTheme(), eyeSvg() (+1 more)

### Community 67 - "data/about.ts"
Cohesion: 0.09
Nodes (29): leadersIntroLines(), leadersTitleMarkup(), bridgeTitleMarkup(), exists(), image(), Img, rows(), seedAbout() (+21 more)

### Community 68 - "BackgroundCanvas.tsx"
Cohesion: 0.39
Nodes (7): BackgroundCanvas(), BackgroundCanvasProps, clamp(), lerp(), mod(), THEMES, waveMask()

### Community 69 - "Handoff — Sri Comforts (read this first in a new chat)"
Cohesion: 0.12
Nodes (16): 1. What this project is, 2. Getting running on the MacBook, 2b. Branches on GitHub, 2c. Project map, 3. Where things stand, 4. Decisions already made (do not re-litigate), 5. What to do next, 6. Gotchas (+8 more)

### Community 70 - "registerGsap"
Cohesion: 0.10
Nodes (24): AboutHero(), AboutHeroProps, FrameMetrics, readMetrics(), QuoteSection(), ScrollIndicatorDesktop(), ScrollIndicatorMobile(), VideoCarousel() (+16 more)

### Community 71 - "ensureMedia"
Cohesion: 0.22
Nodes (12): paragraphsToLexical(), labelRows(), repairLegacyCover(), rows(), seedBlog(), seedCareers(), seedContact(), seedPhase2Content() (+4 more)

### Community 72 - "CMS Phase 5 — Production readiness (Render cutover prep)"
Cohesion: 0.18
Nodes (11): 1. Database migrations (Postgres), 2. Build never reads the database, 3. Save → live on the first visit, 4. Hardening, 5. CI/CD, Client-side setup still needed (not code), CMS Phase 5 — Production readiness (Render cutover prep), Creating a migration (when you add/change a field) (+3 more)

### Community 73 - "AboutPage.tsx"
Cohesion: 0.10
Nodes (26): metadata, metadata, AboutPage(), AboutPageProps, BlogArticlePage(), BlogArticlePageProps, FullLogo(), TonnageCalculatorPage() (+18 more)

### Community 74 - "content/blog.ts"
Cohesion: 0.24
Nodes (9): CategoryDoc, FALLBACK_IMAGE, fetchBlogFromCms(), loadCachedBlog, PostDoc, hasLexicalContent(), mediaToImage(), blogCategories (+1 more)

### Community 75 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, ci, dev, generate:importmap, generate:types, lint, migrate:create (+5 more)

### Community 76 - "CareerApplyDialog.tsx"
Cohesion: 0.39
Nodes (6): ApplyDialogInner(), CareerApplyDialog(), CareerApplyDialogProps, ApplicationFields, buildApplicationMailto(), buildBody()

### Community 77 - "FeaturesSteps.tsx"
Cohesion: 0.23
Nodes (15): buildNotches(), clamp(), easePow2Out(), FeaturesSteps(), getSnapPoints(), interpolateProgress(), ItemPosition, lerp() (+7 more)

### Community 78 - "CD (Render)"
Cohesion: 0.29
Nodes (7): CD (Render), CI / CD — Sri Comforts, CI (GitHub Actions), Dashboard secrets (not in git), Database and deploy flow (important), First production cutover, Local scripts

### Community 79 - "HomePage.tsx"
Cohesion: 0.19
Nodes (10): HomeContent, SharedContent, HomePage(), HomePageProps, renderTitle(), SectionIntroduction(), SectionIntroductionProps, SeparatorNotch() (+2 more)

### Community 80 - "CMS Phase 2 — Blog + Careers + Contact copy"
Cohesion: 0.29
Nodes (7): Careers → Apply, CMS Phase 2 — Blog + Careers + Contact copy, Contact form, Done, How it works, Notes, Seeding

### Community 81 - "StatsBento.tsx"
Cohesion: 0.33
Nodes (5): getGatherOffset(), StatsBento(), StatsBentoProps, statsBento, StatsBentoItem

### Community 82 - "content/about.ts"
Cohesion: 0.06
Nodes (78): metadata, Page(), revalidate, Page(), revalidate, generateMetadata(), Page(), PageProps (+70 more)

### Community 83 - "CMS Phase 4 — About + Home sections"
Cohesion: 0.25
Nodes (7): CMS Phase 4 — About + Home sections, Done, Headline markup, How it works, Notes, Seeding, What stays in code (on purpose)

### Community 89 - "CMS Phase 0 — Spike notes"
Cohesion: 0.40
Nodes (5): CMS Phase 0 — Spike notes, Done, Env, How to run, Next (Phase 1)

### Community 90 - "CMS Phase 1 — Foundation"
Cohesion: 0.40
Nodes (5): CMS Phase 1 — Foundation, Done, Env (see `.env.example`), Local verify, Next (Phase 2)

### Community 91 - "package.json"
Cohesion: 0.50
Nodes (3): name, private, version

## Knowledge Gaps
- **593 isolated node(s):** `eslintConfig`, `__filename`, `dirname`, `nextConfig`, `name` (+588 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `registerGsap()` connect `registerGsap` to `SolutionsSectionsGrid.tsx`, `AppPreloader.tsx`, `BackgroundCanvas.tsx`, `AboutPage.tsx`, `PreloaderProvider.tsx`, `FeaturesSteps.tsx`, `useIsLargeViewport`, `useAnimatedStrong`, `createVideoSequence.ts`, `StatsBento.tsx`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Why does `getPayloadClient()` connect `getPayloadClient` to `data/about.ts`, `ensureMedia`, `content/blog.ts`, `seedContent.ts`, `content/about.ts`, `mapSiteChrome.ts`, `content/contact.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Why does `useSvh()` connect `AboutPage.tsx` to `data/solutions.ts`, `AppPreloader.tsx`, `ContactPage.tsx`, `getBlogContent`, `useIsLargeViewport`, `HomePage.tsx`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `__filename`, `dirname` to the rest of the system?**
  _593 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payload.config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05089108910891089 - nodes in this community are weakly interconnected._
- **Should `SolutionsSectionsGrid.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06948051948051948 - nodes in this community are weakly interconnected._
- **Should `data/solutions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0505175983436853 - nodes in this community are weakly interconnected._