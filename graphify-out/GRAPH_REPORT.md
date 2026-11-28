# Graph Report - sricomforts-nextjs  (2026-11-28)

## Corpus Check
- 243 files · ~3,318,236 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1495 nodes · 2922 edges · 82 communities (76 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `38ce010d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- payload.config.ts
- SolutionsSectionsGrid.tsx
- data/solutions.ts
- homepage.ts
- SiteFooter.tsx
- ContactPage.tsx
- scripts
- content/blog.ts
- ChatWidget.tsx
- AwardsAchievements.tsx
- ProductCatalog.tsx
- brand.ts
- compilerOptions
- createVideoSequence.ts
- about.ts
- dependencies
- Project Context — sricomforts-nextjs
- content/careers.ts
- Sri Comforts — Final CMS Plan (ready for go-ahead)
- Sri Comforts — Contact, Locations & Escalation
- Sri Comforts — Notable Projects (public showcase)
- NotchSection.tsx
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
- registerGsap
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
- seedContent.ts
- NotFoundPage.tsx
- Handoff — Sri Comforts (read this first in a new chat)
- seedPages.ts
- career/page.tsx
- HomePage.tsx
- CareerApplyDialog.tsx
- FeaturesSteps.tsx
- AboutPage.tsx
- content/solutions.ts
- PaddedCounter.tsx

## God Nodes (most connected - your core abstractions)
1. `registerGsap()` - 60 edges
2. `useAnimatedStrong()` - 30 edges
3. `useIsLargeViewport()` - 30 edges
4. `BrandText()` - 25 edges
5. `getPayloadClient()` - 24 edges
6. `useSvh()` - 23 edges
7. `Sri Comforts Daikin RA split — model specifications` - 22 edges
8. `usePreloader()` - 19 edges
9. `createNotch()` - 17 edges
10. `FeaturesSteps()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `AboutLeaders()` --calls--> `useIsLargeViewport()`  [EXTRACTED]
  src/components/about/AboutLeaders.tsx → src/hooks/useMediaQuery.ts
- `ScrollIndicatorDesktop()` --calls--> `registerGsap()`  [EXTRACTED]
  src/components/home/VideoCarousel.tsx → src/lib/gsap/register.ts
- `GridHeader()` --calls--> `useAnimatedStrong()`  [EXTRACTED]
  src/components/solutions/SolutionsSectionsGrid.tsx → src/hooks/useAnimatedStrong.ts
- `POST()` --calls--> `seedAll()`  [EXTRACTED]
  src/app/(frontend)/api/cms/seed/route.ts → src/cms/seedAll.ts
- `generateStaticParams()` --calls--> `getBlogContent()`  [EXTRACTED]
  src/app/(frontend)/blog/[slug]/page.tsx → src/cms/content/blog.ts

## Import Cycles
- None detected.

## Communities (82 total, 6 thin omitted)

### Community 0 - "payload.config.ts"
Cohesion: 0.06
Nodes (49): direct, force, seedDirect(), GET, OPTIONS, POST, DELETE, GET (+41 more)

### Community 1 - "SolutionsSectionsGrid.tsx"
Cohesion: 0.06
Nodes (48): AnimatedCardBorder(), AnimatedCardBorderProps, AnimatedPathLine(), AnimatedPathLineProps, registerPathLineRef(), PathLineFollower(), PathLineFollowerProps, buildFourItemPaths() (+40 more)

### Community 2 - "data/solutions.ts"
Cohesion: 0.06
Nodes (46): SolutionsFeaturesCarouselProps, serviceCarouselImage(), serviceDarkBackground, serviceFeatureImage(), buildAmc(), buildHowWeWork(), buildServiceRequest(), carouselSurfaces() (+38 more)

### Community 3 - "homepage.ts"
Cohesion: 0.09
Nodes (23): LogoWall(), MarqueeRow(), repeatToFill(), brandDifferenceSection, featuresSteps, fullscreenFeatures, HERO_DESKTOP_FRAMES, HERO_DURATION_SEC (+15 more)

### Community 4 - "SiteFooter.tsx"
Cohesion: 0.13
Nodes (28): AboutFeaturesGrid(), AboutFeaturesGridProps, buildFeatureNotches(), formatFeatureIndex(), BrandText(), FullscreenFeatures(), FooterPathBackground(), FooterPathBackgroundProps (+20 more)

### Community 5 - "ContactPage.tsx"
Cohesion: 0.11
Nodes (27): ContactContent, useCmsSite(), ContactArrowIcon(), ContactMap(), ContactMapProps, ContactWaysCardAction(), ContactWaysCardActionProps, ContactWaysCardBase() (+19 more)

### Community 6 - "scripts"
Cohesion: 0.06
Nodes (34): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tsx (+26 more)

### Community 7 - "content/blog.ts"
Cohesion: 0.07
Nodes (41): generateMetadata(), generateStaticParams(), Page(), PageProps, revalidate, metadata, Page(), revalidate (+33 more)

### Community 8 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (41): lastUserText(), maxDuration, POST(), validateMessages(), formatBrandCopy(), LogoIcon, ChatWidget(), LINKABLE_PATH_PATTERN (+33 more)

### Community 9 - "AwardsAchievements.tsx"
Cohesion: 0.27
Nodes (5): AwardsAchievementsProps, AchievementStat, AwardItem, awardsSection, experienceSection

### Community 10 - "ProductCatalog.tsx"
Cohesion: 0.15
Nodes (19): categoryLabel(), formatIndex(), ProductCatalog(), renderTitle(), ProductImageZoom(), ProductImageZoomProps, filterProductCatalogItems(), PRODUCT_BENTO_IMAGE (+11 more)

### Community 11 - "brand.ts"
Cohesion: 0.07
Nodes (35): BRAND_LOGO_SRC, FullLogoProps, LOGO_DISPLAY, LOGO_LOCKUP, LOGO_WORDMARK, LogoWordmark, WordmarkPaths(), WORDMARK_SLICES (+27 more)

### Community 12 - "compilerOptions"
Cohesion: 0.06
Nodes (30): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+22 more)

### Community 13 - "createVideoSequence.ts"
Cohesion: 0.10
Nodes (30): VideoSequence(), VideoSequenceProps, AppPreloader(), getNotchOffset(), HeroPreloadStarter(), PreloaderContext, PreloaderContextValue, getHeroFramePrefix() (+22 more)

### Community 14 - "about.ts"
Cohesion: 0.05
Nodes (36): AboutLeaders(), AboutLeadersProps, AboutLogoGrid(), AboutLogoGridProps, buildLogoSlots(), HierarchicalMember, HierarchyTier, hierarchyTiers (+28 more)

### Community 15 - "dependencies"
Cohesion: 0.04
Nodes (45): ai, @ai-sdk/groq, @ai-sdk/react, cross-env, graphql, gsap, @gsap/react, lenis (+37 more)

### Community 16 - "Project Context — sricomforts-nextjs"
Cohesion: 0.12
Nodes (16): 10. Conventions, 11. Quick Hand-off (new chats), 1. Project Summary, 2. Route Map, 3. Architecture, 4. Key Assets, 5. Design System (`src/styles/tokens.css`), 6. Animation Patterns (+8 more)

### Community 17 - "content/careers.ts"
Cohesion: 0.20
Nodes (16): buildCulture(), CareersPageDoc, fetchCareersFromCms(), JobDoc, loadCachedCareers, cleanList(), CareersContent, AboutSectionIntroData (+8 more)

### Community 18 - "Sri Comforts — Final CMS Plan (ready for go-ahead)"
Cohesion: 0.05
Nodes (37): CD (Render), CI / CD — Sri Comforts, CI (GitHub Actions), Dashboard secrets (not in git), First production cutover, Local scripts, 1. What we’re building, 2. Final stack (locked) (+29 more)

### Community 19 - "Sri Comforts — Contact, Locations & Escalation"
Cohesion: 0.20
Nodes (9): Escalation rules for the chatbot, Office timing — ALWAYS answer when asked hours / timings / open times, Offices (Hyderabad) — ALWAYS answer when asked location / address / where we are, Primary phone, Service coverage notes, Social, Sri Comforts — Contact, Locations & Escalation, Website contact paths (+1 more)

### Community 20 - "Sri Comforts — Notable Projects (public showcase)"
Cohesion: 0.18
Nodes (10): Government & Judiciary, Healthcare, Hospitality, Dining & Entertainment, How the chatbot should talk about projects, Industrial & Manufacturing, Infrastructure & Transport, IT, Tech & Data Centers, Residential & High-End Villas (+2 more)

### Community 21 - "NotchSection.tsx"
Cohesion: 0.19
Nodes (13): AboutSectionIntro(), AboutSectionIntroProps, renderParagraphPart(), renderParagraphParts(), renderTitle(), renderTitlePart(), lerp(), NotchEdge (+5 more)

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
Cohesion: 0.27
Nodes (4): TestimonialsSectionProps, Testimonial, testimonials, testimonialsSection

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
Cohesion: 0.10
Nodes (25): metadata, Page(), revalidate, CardRow, ContactPageDoc, fetchContactFromCms(), getContactContent(), iconFor() (+17 more)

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
Cohesion: 0.27
Nodes (6): ProjectsCarousel(), projectShowcase, ProjectShowcaseItem, nearestIndex(), useHorizontalDragScroll(), UseHorizontalDragScrollOptions

### Community 46 - "registerGsap"
Cohesion: 0.14
Nodes (19): QuoteSection(), NotFoundPage(), AnimatedLogo, ExpandableCard(), ExpandableCardProps, ServicesFeaturesCarouselExpandable(), ServicesFeaturesCarouselExpandableProps, ServicesPageProps (+11 more)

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
Cohesion: 0.06
Nodes (48): metadata, RootLayout(), suisseIntl, MediaLike, resolveContent(), fetchSiteChromeFromCms(), getCachedCmsChrome, getSiteChrome() (+40 more)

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

### Community 67 - "seedContent.ts"
Cohesion: 0.21
Nodes (17): staticCareersContent(), paragraphsToLexical(), ICON_KEYS, Id, isGlobalEmpty(), labelRows(), repairLegacyCover(), rows() (+9 more)

### Community 68 - "NotFoundPage.tsx"
Cohesion: 0.16
Nodes (12): metadata, PathBackground(), BackgroundCanvas(), BackgroundCanvasProps, clamp(), lerp(), mod(), THEMES (+4 more)

### Community 69 - "Handoff — Sri Comforts (read this first in a new chat)"
Cohesion: 0.12
Nodes (16): 1. What this project is, 2. Getting running on the MacBook, 2b. Branches on GitHub, 2c. Project map, 3. Where things stand, 4. Decisions already made (do not re-litigate), 5. What to do next, 6. Gotchas (+8 more)

### Community 70 - "seedPages.ts"
Cohesion: 0.23
Nodes (16): POST(), getPayloadClient(), seedAll(), gridDoc(), image(), Img, PageSeedOptions, rows() (+8 more)

### Community 71 - "career/page.tsx"
Cohesion: 0.50
Nodes (4): metadata, Page(), revalidate, getCareersContent()

### Community 73 - "HomePage.tsx"
Cohesion: 0.10
Nodes (18): metadata, BlogArticlePage(), BlogArticlePageProps, FullLogo(), TonnageCalculatorPage(), CareerPage(), HomePage(), SeparatorNotch() (+10 more)

### Community 75 - "CareerApplyDialog.tsx"
Cohesion: 0.39
Nodes (6): ApplyDialogInner(), CareerApplyDialog(), CareerApplyDialogProps, ApplicationFields, buildApplicationMailto(), buildBody()

### Community 77 - "FeaturesSteps.tsx"
Cohesion: 0.14
Nodes (24): buildNotches(), clamp(), easePow2Out(), FeaturesSteps(), getSnapPoints(), interpolateProgress(), ItemPosition, lerp() (+16 more)

### Community 79 - "AboutPage.tsx"
Cohesion: 0.13
Nodes (13): metadata, AboutHero(), AboutHeroProps, FrameMetrics, readMetrics(), AboutPage(), AboutStoryValues(), AboutStoryValuesProps (+5 more)

### Community 82 - "content/solutions.ts"
Cohesion: 0.15
Nodes (30): generateMetadata(), Page(), PageProps, revalidate, generateMetadata(), Page(), PageProps, revalidate (+22 more)

### Community 84 - "PaddedCounter.tsx"
Cohesion: 0.67
Nodes (3): getDigits(), PaddedCounter(), PaddedCounterProps

## Knowledge Gaps
- **565 isolated node(s):** `eslintConfig`, `__filename`, `dirname`, `nextConfig`, `name` (+560 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `registerGsap()` connect `registerGsap` to `SolutionsSectionsGrid.tsx`, `SiteFooter.tsx`, `NotFoundPage.tsx`, `HomePage.tsx`, `brand.ts`, `FeaturesSteps.tsx`, `about.ts`, `AboutPage.tsx`, `createVideoSequence.ts`, `NotchSection.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Why does `getPayloadClient()` connect `seedPages.ts` to `seedContent.ts`, `content/blog.ts`, `content/careers.ts`, `content/solutions.ts`, `mapSiteChrome.ts`, `content/contact.ts`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `useSvh()` connect `HomePage.tsx` to `NotFoundPage.tsx`, `ContactPage.tsx`, `SiteFooter.tsx`, `content/blog.ts`, `createVideoSequence.ts`, `registerGsap`, `AboutPage.tsx`, `content/contact.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `__filename`, `dirname` to the rest of the system?**
  _565 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payload.config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06210526315789474 - nodes in this community are weakly interconnected._
- **Should `SolutionsSectionsGrid.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06440677966101695 - nodes in this community are weakly interconnected._
- **Should `data/solutions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06127946127946128 - nodes in this community are weakly interconnected._