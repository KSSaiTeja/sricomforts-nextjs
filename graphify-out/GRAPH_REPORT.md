# Graph Report - sricomforts-nextjs  (2026-11-28)

## Corpus Check
- 234 files · ~3,314,020 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1431 nodes · 2707 edges · 89 communities (83 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ea68563`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- payload.config.ts
- SolutionsSectionsGrid.tsx
- localPaths.ts
- homepage.ts
- NotchSection.tsx
- content/types.ts
- scripts
- content/blog.ts
- ChatWidget.tsx
- AboutLogoGrid.tsx
- ProductCatalog.tsx
- PreloaderProvider.tsx
- compilerOptions
- createVideoSequence.ts
- about.ts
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
- TeamHierarchy.tsx
- Sri Comforts — Products, Systems & Website Tools
- Why Daikin — Sri Comforts recommendation framing
- AboutHero.tsx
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
- HomePage.tsx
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
- SectionIntroduction.tsx
- Post-production pipeline
- Supabase asset CDN
- mapSiteChrome.ts
- Style stills (approve before video)
- Sri Comforts — Hero v2: Solutions Story
- Master video (after still approval)
- Sri Comforts Daikin RA — features, filters, and gaps
- Sri Comforts residential split ACs — Daikin OEM range
- importMap.js
- getPayloadClient
- NotFoundPage.tsx
- Handoff — Sri Comforts (read this first in a new chat)
- services.ts
- getSiteChrome.ts
- SiteFooter.tsx
- SolutionsPage.tsx
- solutions.ts
- CareerPage.tsx
- TonnageCalculator.tsx
- FeaturesSteps.tsx
- VideoCarousel.tsx
- AboutPage.tsx
- register.ts
- services/[slug]/page.tsx
- solutions/[slug]/page.tsx
- StatsBento.tsx
- PaddedCounter.tsx

## God Nodes (most connected - your core abstractions)
1. `registerGsap()` - 60 edges
2. `useAnimatedStrong()` - 30 edges
3. `useIsLargeViewport()` - 30 edges
4. `BrandText()` - 25 edges
5. `useSvh()` - 23 edges
6. `Sri Comforts Daikin RA split — model specifications` - 22 edges
7. `usePreloader()` - 19 edges
8. `getPayloadClient()` - 17 edges
9. `createNotch()` - 17 edges
10. `FeaturesSteps()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `RootLayout()` --calls--> `getSiteChrome()`  [EXTRACTED]
  src/app/(frontend)/layout.tsx → src/cms/getSiteChrome.ts
- `AboutLeaders()` --calls--> `useIsLargeViewport()`  [EXTRACTED]
  src/components/about/AboutLeaders.tsx → src/hooks/useMediaQuery.ts
- `ScrollIndicatorDesktop()` --calls--> `registerGsap()`  [EXTRACTED]
  src/components/home/VideoCarousel.tsx → src/lib/gsap/register.ts
- `GridHeader()` --calls--> `useAnimatedStrong()`  [EXTRACTED]
  src/components/solutions/SolutionsSectionsGrid.tsx → src/hooks/useAnimatedStrong.ts
- `WhiteVariant2Grid()` --calls--> `useAnimatedPathLines()`  [EXTRACTED]
  src/components/solutions/SolutionsSectionsGrid.tsx → src/hooks/useAnimatedPathLines.ts

## Import Cycles
- None detected.

## Communities (89 total, 6 thin omitted)

### Community 0 - "payload.config.ts"
Cohesion: 0.07
Nodes (38): direct, force, seedDirect(), GET, OPTIONS, POST, DELETE, GET (+30 more)

### Community 1 - "SolutionsSectionsGrid.tsx"
Cohesion: 0.06
Nodes (46): AnimatedCardBorder(), AnimatedCardBorderProps, AnimatedPathLine(), AnimatedPathLineProps, registerPathLineRef(), PathLineFollower(), PathLineFollowerProps, buildFourItemPaths() (+38 more)

### Community 2 - "localPaths.ts"
Cohesion: 0.14
Nodes (16): serviceDarkBackground, solutionFeatureImages, ABOUT_WORK_IMAGES, CONTACT_PRODUCT_OVERVIEW_PDF, CONTACT_PROMO_OVERVIEW, FEATURES_STEP_VIDEOS, HOME_FULLSCREEN_IMAGES, pad2() (+8 more)

### Community 3 - "homepage.ts"
Cohesion: 0.15
Nodes (14): LogoWall(), MarqueeRow(), repeatToFill(), brandDifferenceSection, fullscreenFeatures, HERO_DESKTOP_FRAMES, HERO_DURATION_SEC, HERO_FPS (+6 more)

### Community 4 - "NotchSection.tsx"
Cohesion: 0.18
Nodes (20): AboutFeaturesGrid(), AboutFeaturesGridProps, buildFeatureNotches(), formatFeatureIndex(), FullscreenFeatures(), lerp(), NotchEdge, NotchSection() (+12 more)

### Community 5 - "content/types.ts"
Cohesion: 0.09
Nodes (34): ContactContent, ContactFormContent, useCmsSite(), ContactArrowIcon(), ContactMap(), ContactMapProps, ContactWaysCardAction(), ContactWaysCardActionProps (+26 more)

### Community 6 - "scripts"
Cohesion: 0.06
Nodes (34): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tsx (+26 more)

### Community 7 - "content/blog.ts"
Cohesion: 0.07
Nodes (39): generateMetadata(), generateStaticParams(), Page(), PageProps, revalidate, metadata, Page(), revalidate (+31 more)

### Community 8 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (41): lastUserText(), maxDuration, POST(), validateMessages(), formatBrandCopy(), LogoIcon, ChatWidget(), LINKABLE_PATH_PATTERN (+33 more)

### Community 9 - "AboutLogoGrid.tsx"
Cohesion: 0.29
Nodes (5): AboutLogoGrid(), AboutLogoGridProps, buildLogoSlots(), AboutLogoGridData, AboutLogoItem

### Community 10 - "ProductCatalog.tsx"
Cohesion: 0.06
Nodes (37): categoryLabel(), formatIndex(), ProductCatalog(), renderTitle(), ProductImageZoom(), ProductImageZoomProps, AwardsAchievements(), AwardsAchievementsProps (+29 more)

### Community 11 - "PreloaderProvider.tsx"
Cohesion: 0.06
Nodes (42): metadata, RootLayout(), suisseIntl, BRAND_LOGO_SRC, FullLogo(), FullLogoProps, LOGO_DISPLAY, LOGO_LOCKUP (+34 more)

### Community 12 - "compilerOptions"
Cohesion: 0.06
Nodes (30): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+22 more)

### Community 13 - "createVideoSequence.ts"
Cohesion: 0.11
Nodes (28): VideoSequence(), VideoSequenceProps, AppPreloader(), getNotchOffset(), HeroPreloadStarter(), getHeroFramePrefix(), getHeroFrameUrls(), useVideoSequence() (+20 more)

### Community 14 - "about.ts"
Cohesion: 0.10
Nodes (16): AboutLeaders(), AboutLeadersProps, aboutAdvisors, aboutAdvisoryIntro, aboutBrandLogos, aboutBrandPartners, aboutExecutiveLeaders, AboutFeatureItem (+8 more)

### Community 15 - "dependencies"
Cohesion: 0.04
Nodes (45): ai, @ai-sdk/groq, @ai-sdk/react, cross-env, graphql, gsap, @gsap/react, lenis (+37 more)

### Community 16 - "Project Context — sricomforts-nextjs"
Cohesion: 0.12
Nodes (16): 10. Conventions, 11. Quick Hand-off (new chats), 1. Project Summary, 2. Route Map, 3. Architecture, 4. Key Assets, 5. Design System (`src/styles/tokens.css`), 6. Animation Patterns (+8 more)

### Community 17 - "seedContent.ts"
Cohesion: 0.16
Nodes (20): metadata, Page(), revalidate, CareersPageDoc, getCareersContent(), JobDoc, loadCachedCareers, staticCareersContent() (+12 more)

### Community 18 - "Sri Comforts — Final CMS Plan (ready for go-ahead)"
Cohesion: 0.05
Nodes (37): CD (Render), CI / CD — Sri Comforts, CI (GitHub Actions), Dashboard secrets (not in git), First production cutover, Local scripts, 1. What we’re building, 2. Final stack (locked) (+29 more)

### Community 19 - "Sri Comforts — Contact, Locations & Escalation"
Cohesion: 0.20
Nodes (9): Escalation rules for the chatbot, Office timing — ALWAYS answer when asked hours / timings / open times, Offices (Hyderabad) — ALWAYS answer when asked location / address / where we are, Primary phone, Service coverage notes, Social, Sri Comforts — Contact, Locations & Escalation, Website contact paths (+1 more)

### Community 20 - "Sri Comforts — Notable Projects (public showcase)"
Cohesion: 0.18
Nodes (10): Government & Judiciary, Healthcare, Hospitality, Dining & Entertainment, How the chatbot should talk about projects, Industrial & Manufacturing, Infrastructure & Transport, IT, Tech & Data Centers, Residential & High-End Villas (+2 more)

### Community 21 - "AboutSectionIntro.tsx"
Cohesion: 0.33
Nodes (8): AboutSectionIntro(), AboutSectionIntroProps, renderParagraphPart(), renderParagraphParts(), renderTitle(), renderTitlePart(), AboutParagraphPart, AboutTitlePart

### Community 22 - "Sri Comforts — Company Overview"
Cohesion: 0.22
Nodes (8): Brand partnerships, Careers, How we work (summary), Leadership (public site), Sri Comforts — Company Overview, Values, What we deliver, Who we are

### Community 23 - "Sri Comforts — Frequently Asked Questions"
Cohesion: 0.22
Nodes (8): General, Getting help / contacting, Pricing & quotes, Process & quality, Services & AMC, Solutions & systems, Sri Comforts — Frequently Asked Questions, Website tools & resources

### Community 24 - "Sri Comforts — Solutions by Sector"
Cohesion: 0.25
Nodes (7): Commercial HVAC (/solutions/commercial), Healthcare HVAC (/solutions/healthcare), Hospitality & Retail (/solutions/hospitality-retail), Industrial & Pharma (/solutions/industrial-pharma), IT Services HVAC (/solutions/it-services), Residential (/solutions/residential), Sri Comforts — Solutions by Sector

### Community 25 - "TeamHierarchy.tsx"
Cohesion: 0.14
Nodes (10): HierarchicalMember, HierarchyTier, hierarchyTiers, TeamHierarchy(), CrossFlicker(), LogoBorderCell(), LogoBorderCellProps, buildLogoSlots() (+2 more)

### Community 26 - "Sri Comforts — Products, Systems & Website Tools"
Cohesion: 0.29
Nodes (6): Cooling systems commonly discussed, Design & delivery capabilities, Free tool: AC Tonnage Calculator, Other resources on the website, Sri Comforts — Products, Systems & Website Tools, What the chatbot should recommend by intent

### Community 27 - "Why Daikin — Sri Comforts recommendation framing"
Cohesion: 0.29
Nodes (6): Daikin India snapshot (from same materials), How Sri Comforts talks about other portfolio brands, Sri Comforts + Daikin, What not to invent, Why Daikin — Sri Comforts recommendation framing, Why Sri Comforts specifies Daikin (from Daikin Solutions 360 materials)

### Community 28 - "AboutHero.tsx"
Cohesion: 0.33
Nodes (5): AboutHero(), AboutHeroProps, FrameMetrics, readMetrics(), AboutHeroData

### Community 29 - "content/contact.ts"
Cohesion: 0.11
Nodes (25): metadata, Page(), revalidate, buildCulture(), fetchCareersFromCms(), CardRow, ContactPageDoc, fetchContactFromCms() (+17 more)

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

### Community 45 - "HomePage.tsx"
Cohesion: 0.19
Nodes (6): HomePage(), ProjectsCarousel(), SeparatorNotch(), projectShowcase, ProjectShowcaseItem, sectionIntros

### Community 46 - "registerGsap"
Cohesion: 0.12
Nodes (25): AboutStoryValuesProps, BrandText(), QuoteSection(), NotFoundPage(), usePreloader(), ExpandableCard(), ExpandableCardProps, ServicesFeaturesCarouselExpandable() (+17 more)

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

### Community 56 - "SectionIntroduction.tsx"
Cohesion: 0.40
Nodes (5): renderTitle(), SectionIntroduction(), SectionIntroductionProps, SectionIntroductionData, TitlePart

### Community 57 - "Post-production pipeline"
Cohesion: 0.29
Nodes (7): 1. Stitch, 2. Export master, 3. Extract WebP frames, 4. Verify frame count, 5. Mobile, 6. Deploy, Post-production pipeline

### Community 58 - "Supabase asset CDN"
Cohesion: 0.29
Nodes (6): Bucket layout, Code, Payload CMS (later), Setup, Supabase asset CDN, Upload assets

### Community 59 - "mapSiteChrome.ts"
Cohesion: 0.13
Nodes (18): staticSiteChrome(), FooterLink, FooterNetwork, FooterSectionData, SiteChromeData, SiteContactData, CmsSiteContext, NavDropdownPanel() (+10 more)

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

### Community 67 - "getPayloadClient"
Cohesion: 0.19
Nodes (16): POST(), fetchBlogFromCms(), hasLexicalContent(), paragraphsToLexical(), getPayloadClient(), seedAll(), ensureMedia(), isGlobalEmpty() (+8 more)

### Community 68 - "NotFoundPage.tsx"
Cohesion: 0.16
Nodes (12): metadata, PathBackground(), BackgroundCanvas(), BackgroundCanvasProps, clamp(), lerp(), mod(), THEMES (+4 more)

### Community 69 - "Handoff — Sri Comforts (read this first in a new chat)"
Cohesion: 0.12
Nodes (16): 1. What this project is, 2. Getting running on the MacBook, 2b. Branches on GitHub, 2c. Project map, 3. Where things stand, 4. Decisions already made (do not re-litigate), 5. What to do next, 6. Gotchas (+8 more)

### Community 70 - "services.ts"
Cohesion: 0.23
Nodes (16): serviceCarouselImage(), serviceFeatureImage(), buildAmc(), buildHowWeWork(), buildServiceRequest(), carouselSurfaces(), mesh(), ServiceCarouselData (+8 more)

### Community 71 - "getSiteChrome.ts"
Cohesion: 0.28
Nodes (13): MediaLike, resolveContent(), fetchSiteChromeFromCms(), getCachedCmsChrome, getSiteChrome(), asLinks(), mapFooterDoc(), mapNavigationDoc() (+5 more)

### Community 72 - "SiteFooter.tsx"
Cohesion: 0.22
Nodes (11): FooterPathBackground(), FooterPathBackgroundProps, getFooterPaths(), SiteFooterProps, SocialIcon(), SocialIconProps, SocialNetwork, SolutionsCaseStudy() (+3 more)

### Community 73 - "SolutionsPage.tsx"
Cohesion: 0.23
Nodes (9): metadata, BlogArticlePage(), BlogArticlePageProps, TonnageCalculatorPage(), lerp(), SiteFooter(), SiteHeader(), SolutionsPageProps (+1 more)

### Community 74 - "solutions.ts"
Cohesion: 0.17
Nodes (13): featureImage(), buildCommercial(), clientLogo(), commercial, mesh(), SolutionCaseStudyData, SolutionFeatureCard, SolutionGridItem (+5 more)

### Community 75 - "CareerPage.tsx"
Cohesion: 0.20
Nodes (7): CareersContent, ApplyDialogInner(), CareerApplyDialog(), CareerApplyDialogProps, ApplicationFields, buildApplicationMailto(), buildBody()

### Community 76 - "TonnageCalculator.tsx"
Cohesion: 0.22
Nodes (10): FieldProps, TonnageCalculator(), siteContact, AvailableCapacity, calculateTonnage(), defaultTonnageInputs, MAX_CALCULATOR_AREA, parseNumericInput() (+2 more)

### Community 77 - "FeaturesSteps.tsx"
Cohesion: 0.32
Nodes (12): buildNotches(), clamp(), easePow2Out(), FeaturesSteps(), getSnapPoints(), interpolateProgress(), ItemPosition, lerp() (+4 more)

### Community 78 - "VideoCarousel.tsx"
Cohesion: 0.21
Nodes (11): ScrollIndicatorDesktop(), ScrollIndicatorMobile(), VideoCarousel(), HERO_FRAMES_VERSION, heroTitles, shouldUseLenis(), SmoothScrollContext, SmoothScrollContextValue (+3 more)

### Community 79 - "AboutPage.tsx"
Cohesion: 0.21
Nodes (8): metadata, AboutPage(), AboutStoryValues(), aboutFeaturesGrid, aboutHero, aboutLeadersIntro, aboutStoryValues, useHashScroll()

### Community 80 - "register.ts"
Cohesion: 0.23
Nodes (8): AnimatedLogo, AnimatedLogoHandle, PRELOADER_LOGO, PRELOADER_LOGO_SRC, AppPreloaderProps, useTextReveal(), UseTextRevealOptions, BRAND_NAME

### Community 81 - "services/[slug]/page.tsx"
Cohesion: 0.32
Nodes (6): generateMetadata(), Page(), PageProps, ServicesPage(), getServicePage(), serviceSlugs

### Community 82 - "solutions/[slug]/page.tsx"
Cohesion: 0.32
Nodes (6): generateMetadata(), Page(), PageProps, SolutionsPage(), getSolutionPage(), solutionSlugs

### Community 83 - "StatsBento.tsx"
Cohesion: 0.40
Nodes (4): getGatherOffset(), StatsBento(), statsBento, StatsBentoItem

### Community 84 - "PaddedCounter.tsx"
Cohesion: 0.67
Nodes (3): getDigits(), PaddedCounter(), PaddedCounterProps

## Knowledge Gaps
- **552 isolated node(s):** `eslintConfig`, `__filename`, `dirname`, `nextConfig`, `name` (+547 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `registerGsap()` connect `registerGsap` to `NotchSection.tsx`, `NotFoundPage.tsx`, `SiteFooter.tsx`, `AboutLogoGrid.tsx`, `SolutionsPage.tsx`, `PreloaderProvider.tsx`, `FeaturesSteps.tsx`, `VideoCarousel.tsx`, `createVideoSequence.ts`, `register.ts`, `StatsBento.tsx`, `TeamHierarchy.tsx`, `AboutHero.tsx`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Why does `useSvh()` connect `SolutionsPage.tsx` to `NotFoundPage.tsx`, `content/types.ts`, `content/blog.ts`, `CareerPage.tsx`, `HomePage.tsx`, `registerGsap`, `AboutPage.tsx`, `register.ts`, `seedContent.ts`, `createVideoSequence.ts`, `services/[slug]/page.tsx`, `solutions/[slug]/page.tsx`, `content/contact.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **Why does `BrandText()` connect `registerGsap` to `SolutionsSectionsGrid.tsx`, `NotchSection.tsx`, `content/types.ts`, `NotFoundPage.tsx`, `ChatWidget.tsx`, `SiteFooter.tsx`, `ProductCatalog.tsx`, `about.ts`, `AboutSectionIntro.tsx`, `TeamHierarchy.tsx`, `mapSiteChrome.ts`, `AboutHero.tsx`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `__filename`, `dirname` to the rest of the system?**
  _552 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payload.config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07377049180327869 - nodes in this community are weakly interconnected._
- **Should `SolutionsSectionsGrid.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06265664160401002 - nodes in this community are weakly interconnected._
- **Should `localPaths.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._