# Graph Report - sricomforts-nextjs  (2026-11-28)

## Corpus Check
- 276 files · ~3,450,115 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1801 nodes · 3568 edges · 154 communities (133 shown, 21 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `19d070a9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- payload.config.ts
- SolutionsSectionsGrid.tsx
- localPaths.ts
- homepage.ts
- SiteFooter.tsx
- ContactPage.tsx
- devDependencies
- content/blog.ts
- ChatWidget.tsx
- AppPreloader.tsx
- ProductCatalog.tsx
- getPayloadClient
- compilerOptions
- createVideoSequence.ts
- TeamHierarchy.tsx
- dependencies
- Project Context — sricomforts-nextjs
- seedContent.ts
- Sri Comforts — Final CMS Plan (ready for go-ahead)
- Sri Comforts — Contact, Locations & Escalation
- Sri Comforts — Notable Projects (public showcase)
- data/services.ts
- Sri Comforts — Company Overview
- Sri Comforts — Frequently Asked Questions
- Sri Comforts — Solutions by Sector
- useHorizontalDragScroll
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
- data/solutions.ts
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
- revalidate.ts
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
- HeroScrollContent.tsx
- Handoff — Sri Comforts (read this first in a new chat)
- Sri Comforts editor documentation style guide
- Train website editors
- CMS Phase 5 — Production readiness (Render cutover prep)
- AboutPage.tsx
- SolutionPages.ts
- scripts
- CareerApplyDialog.tsx
- registerGsap
- CD (Render)
- Hand over the Sri Comforts website
- CMS Phase 2 — Blog + Careers + Contact copy
- seedPages.ts
- content/about.ts
- CMS Phase 4 — About + Home sections
- HANDOFF.md
- CMS Phase 0 — Spike notes
- CMS Phase 1 — Foundation
- package.json
- @payloadcms/next
- cross-env
- wordmarkSlices.ts
- motion
- next
- dotenv
- payload
- @payloadcms/db-postgres
- FeaturesSteps.tsx
- @payloadcms/richtext-lexical
- react
- @supabase/supabase-js
- TestimonialsSection.tsx
- index.ts
- ensureMedia
- HomePage.tsx
- [...slug]/route.ts
- Sri Comforts website editor guide
- FormReference.tsx
- BlogCategories.ts
- StatsBento.tsx
- Website admin FAQ
- Footer.ts
- Upload an image
- seed-cms.ts
- Add a job opening
- Write and publish a blog article
- Delete a blog category
- How saving works
- What you can and can't edit
- PaddedCounter.tsx
- Add a blog category
- Add an admin user
- Change your password
- Check a change that doesn't show
- Close a job opening
- Edit a blog category
- Edit a job opening
- Edit a published blog article
- Edit a Services page
- Edit a shared section
- Edit a Solutions page
- Edit a testimonial
- Edit an award
- Edit page titles and search text
- Edit site settings
- Edit the Careers page
- Edit the Contact page
- Edit the footer
- Edit the home page
- Edit the navigation menu
- Emphasise words in a headline
- Log in to the website admin
- Log out of the website admin
- Update another admin user's details
- Set a new password for another admin user
- Replace an image on a page
- Undo a change using version history
- graphql/route.ts
- runOnce.ts
- @ai-sdk/react
- graphql-playground/route.ts

## God Nodes (most connected - your core abstractions)
1. `registerGsap()` - 60 edges
2. `getPayloadClient()` - 40 edges
3. `Sri Comforts website editor guide` - 39 edges
4. `useAnimatedStrong()` - 30 edges
5. `useIsLargeViewport()` - 30 edges
6. `BrandText()` - 25 edges
7. `asString()` - 24 edges
8. `useSvh()` - 23 edges
9. `resolveContent()` - 22 edges
10. `Sri Comforts Daikin RA split — model specifications` - 22 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `getPageMetadata()`  [EXTRACTED]
  src/app/(frontend)/blog/page.tsx → src/cms/content/seo.ts
- `AboutLeaders()` --calls--> `useIsLargeViewport()`  [EXTRACTED]
  src/components/about/AboutLeaders.tsx → src/hooks/useMediaQuery.ts
- `ExpandableCard()` --calls--> `registerGsap()`  [EXTRACTED]
  src/components/services/ServicesFeaturesCarouselExpandable.tsx → src/lib/gsap/register.ts
- `GridHeader()` --calls--> `useAnimatedStrong()`  [EXTRACTED]
  src/components/solutions/SolutionsSectionsGrid.tsx → src/hooks/useAnimatedStrong.ts
- `generateMetadata()` --calls--> `getPageMetadata()`  [EXTRACTED]
  src/app/(frontend)/about/page.tsx → src/cms/content/seo.ts

## Import Cycles
- None detected.

## Communities (154 total, 21 thin omitted)

### Community 0 - "payload.config.ts"
Cohesion: 0.14
Nodes (17): anyone(), isAuthenticated(), Awards, Jobs, Media, TeamMembers, Testimonials, Users (+9 more)

### Community 1 - "SolutionsSectionsGrid.tsx"
Cohesion: 0.06
Nodes (49): AnimatedCardBorder(), AnimatedCardBorderProps, AnimatedPathLine(), AnimatedPathLineProps, registerPathLineRef(), PathLineFollower(), PathLineFollowerProps, buildFourItemPaths() (+41 more)

### Community 2 - "localPaths.ts"
Cohesion: 0.13
Nodes (16): solutionFeatureImages, ABOUT_WORK_IMAGES, aboutWorkImage(), CONTACT_PRODUCT_OVERVIEW_PDF, CONTACT_PROMO_OVERVIEW, FEATURES_STEP_VIDEOS, HOME_FULLSCREEN_IMAGES, homeFullscreenImage() (+8 more)

### Community 3 - "homepage.ts"
Cohesion: 0.11
Nodes (19): renderTitle(), SectionIntroduction(), SectionIntroductionProps, brandDifferenceSection, featuresSteps, footerSection, fullscreenFeatures, HERO_DESKTOP_FRAMES (+11 more)

### Community 4 - "SiteFooter.tsx"
Cohesion: 0.13
Nodes (29): AboutFeaturesGrid(), AboutFeaturesGridProps, buildFeatureNotches(), formatFeatureIndex(), FullscreenFeatures(), NotchEdge, NotchSectionProps, FooterPathBackground() (+21 more)

### Community 5 - "ContactPage.tsx"
Cohesion: 0.11
Nodes (28): ContactContent, useCmsSite(), ContactArrowIcon(), ContactMap(), ContactMapProps, ContactWaysCardAction(), ContactWaysCardActionProps, ContactWaysCardBase() (+20 more)

### Community 6 - "devDependencies"
Cohesion: 0.11
Nodes (19): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/postcss, tsx (+11 more)

### Community 7 - "content/blog.ts"
Cohesion: 0.07
Nodes (37): generateMetadata(), generateStaticParams(), Page(), PageProps, revalidate, generateMetadata(), Page(), revalidate (+29 more)

### Community 8 - "ChatWidget.tsx"
Cohesion: 0.07
Nodes (41): lastUserText(), maxDuration, POST(), validateMessages(), formatBrandCopy(), LogoIcon, ChatWidget(), LINKABLE_PATH_PATTERN (+33 more)

### Community 9 - "AppPreloader.tsx"
Cohesion: 0.11
Nodes (24): BRAND_LOGO_SRC, FullLogo(), FullLogoProps, getSectionItems(), SiteMotion(), AnimatedLogo, AnimatedLogoHandle, PRELOADER_LOGO (+16 more)

### Community 10 - "ProductCatalog.tsx"
Cohesion: 0.15
Nodes (19): categoryLabel(), formatIndex(), ProductCatalog(), renderTitle(), ProductImageZoom(), ProductImageZoomProps, filterProductCatalogItems(), PRODUCT_BENTO_IMAGE (+11 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.15
Nodes (25): POST(), POST(), leadersIntroLines(), leadersTitleMarkup(), bridgeTitleMarkup(), staticSeo, getPayloadClient(), exists() (+17 more)

### Community 12 - "compilerOptions"
Cohesion: 0.06
Nodes (30): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+22 more)

### Community 13 - "createVideoSequence.ts"
Cohesion: 0.13
Nodes (22): VideoSequence(), VideoSequenceProps, useVideoSequence(), UseVideoSequenceOptions, attachScrollListeners(), countDecoded(), createVideoSequence(), CreateVideoSequenceOptions (+14 more)

### Community 14 - "TeamHierarchy.tsx"
Cohesion: 0.08
Nodes (20): AboutLeaders(), AboutLeadersProps, AboutLogoGrid(), AboutLogoGridProps, buildLogoSlots(), TeamHierarchy(), TeamHierarchyProps, CrossFlicker() (+12 more)

### Community 15 - "dependencies"
Cohesion: 0.09
Nodes (23): ai, @ai-sdk/groq, graphql, gsap, @gsap/react, lenis, dependencies, ai (+15 more)

### Community 16 - "Project Context — sricomforts-nextjs"
Cohesion: 0.12
Nodes (16): 10. Conventions, 11. Quick Hand-off (new chats), 1. Project Summary, 2. Route Map, 3. Architecture, 4. Key Assets, 5. Design System (`src/styles/tokens.css`), 6. Animation Patterns (+8 more)

### Community 17 - "seedContent.ts"
Cohesion: 0.17
Nodes (18): CareersPageDoc, JobDoc, loadCachedCareers, staticCareersContent(), hasLexicalContent(), paragraphsToLexical(), CareersContent, ICON_KEYS (+10 more)

### Community 18 - "Sri Comforts — Final CMS Plan (ready for go-ahead)"
Cohesion: 0.14
Nodes (14): 1. What we’re building, 2. Final stack (locked), 3. Careers + Contact (locked), 4. Admin UX (neat & clean), 5. Content coverage (all pages, phased), 6. Security (simple but proper), 7. Client handover checklist, 8. Success = done when (+6 more)

### Community 19 - "Sri Comforts — Contact, Locations & Escalation"
Cohesion: 0.20
Nodes (9): Escalation rules for the chatbot, Office timing — ALWAYS answer when asked hours / timings / open times, Offices (Hyderabad) — ALWAYS answer when asked location / address / where we are, Primary phone, Service coverage notes, Social, Sri Comforts — Contact, Locations & Escalation, Website contact paths (+1 more)

### Community 20 - "Sri Comforts — Notable Projects (public showcase)"
Cohesion: 0.18
Nodes (10): Government & Judiciary, Healthcare, Hospitality, Dining & Entertainment, How the chatbot should talk about projects, Industrial & Manufacturing, Infrastructure & Transport, IT, Tech & Data Centers, Residential & High-End Villas (+2 more)

### Community 21 - "data/services.ts"
Cohesion: 0.11
Nodes (27): generateMetadata(), Page(), PageProps, revalidate, getServicePageContent(), loadCachedServicePage, serviceCarouselImage(), serviceDarkBackground (+19 more)

### Community 22 - "Sri Comforts — Company Overview"
Cohesion: 0.22
Nodes (8): Brand partnerships, Careers, How we work (summary), Leadership (public site), Sri Comforts — Company Overview, Values, What we deliver, Who we are

### Community 23 - "Sri Comforts — Frequently Asked Questions"
Cohesion: 0.22
Nodes (8): General, Getting help / contacting, Pricing & quotes, Process & quality, Services & AMC, Solutions & systems, Sri Comforts — Frequently Asked Questions, Website tools & resources

### Community 24 - "Sri Comforts — Solutions by Sector"
Cohesion: 0.25
Nodes (7): Commercial HVAC (/solutions/commercial), Healthcare HVAC (/solutions/healthcare), Hospitality & Retail (/solutions/hospitality-retail), Industrial & Pharma (/solutions/industrial-pharma), IT Services HVAC (/solutions/it-services), Residential (/solutions/residential), Sri Comforts — Solutions by Sector

### Community 25 - "useHorizontalDragScroll"
Cohesion: 0.21
Nodes (8): ProjectsCarousel(), ProjectsCarouselProps, AwardsAchievements(), projectShowcase, ProjectShowcaseItem, nearestIndex(), useHorizontalDragScroll(), UseHorizontalDragScrollOptions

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
Cohesion: 0.14
Nodes (20): fetchBlogFromCms(), buildCulture(), fetchCareersFromCms(), CardRow, ContactPageDoc, fetchContactFromCms(), iconFor(), loadCachedContact (+12 more)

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

### Community 45 - "data/solutions.ts"
Cohesion: 0.09
Nodes (23): generateMetadata(), Page(), PageProps, revalidate, getSolutionPageContent(), loadCachedSolutionPage, SolutionsFeaturesCarouselProps, featureImage() (+15 more)

### Community 46 - "useAnimatedStrong"
Cohesion: 0.09
Nodes (29): metadata, AboutStoryValues(), AboutStoryValuesProps, BrandText(), NotFoundPage(), PathBackground(), usePreloader(), ExpandableCard() (+21 more)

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

### Community 56 - "revalidate.ts"
Cohesion: 0.28
Nodes (15): POST(), revalidateAbout(), revalidateBlog(), revalidateCareers(), revalidateCmsTags(), revalidateContact(), revalidateEverything(), revalidateHome() (+7 more)

### Community 57 - "Post-production pipeline"
Cohesion: 0.29
Nodes (7): 1. Stitch, 2. Export master, 3. Extract WebP frames, 4. Verify frame count, 5. Mobile, 6. Deploy, Post-production pipeline

### Community 58 - "Supabase asset CDN"
Cohesion: 0.29
Nodes (6): Bucket layout, Code, Payload CMS (later), Setup, Supabase asset CDN, Upload assets

### Community 59 - "mapSiteChrome.ts"
Cohesion: 0.05
Nodes (49): metadata, RootLayout(), suisseIntl, fetchSiteChromeFromCms(), getCachedCmsChrome, getSiteChrome(), asLinks(), mapFooterDoc() (+41 more)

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
Cohesion: 0.12
Nodes (14): aboutAdvisors, aboutAdvisoryIntro, aboutBrandLogos, aboutBrandPartners, aboutExecutiveLeaders, AboutFeatureItem, AboutFeaturesGridData, AboutParagraphPart (+6 more)

### Community 68 - "HeroScrollContent.tsx"
Cohesion: 0.26
Nodes (14): applyHeroProgress(), HeroScrollContent(), HeroScrollContentProps, setInactive(), setTitleLayer(), showFirstLineWhite(), ButtonTilt(), ButtonTiltProps (+6 more)

### Community 69 - "Handoff — Sri Comforts (read this first in a new chat)"
Cohesion: 0.12
Nodes (17): 1. What this project is, 2. Getting running on the MacBook, 2b. Branches on GitHub, 2c. Project map, 3. Where things stand, 4. Decisions already made (do not re-litigate), 5. What to do next, 6. Gotchas (+9 more)

### Community 70 - "Sri Comforts editor documentation style guide"
Cohesion: 0.13
Nodes (14): Concept article, Format headings, lists, tables, and callouts, Name things consistently, One-page quick start, Reference or FAQ article, Reusable templates, Review checklist, Sources (+6 more)

### Community 71 - "Train website editors"
Cohesion: 0.13
Nodes (15): Agenda, Before you begin, Check your understanding, Close a test job opening, Publish a test blog article, Restore the home page headline, Sign-off checklist, Steps (+7 more)

### Community 72 - "CMS Phase 5 — Production readiness (Render cutover prep)"
Cohesion: 0.18
Nodes (11): 1. Database migrations (Postgres), 2. Build never reads the database, 3. Save → live on the first visit, 4. Hardening, 5. CI/CD, Client-side setup still needed (not code), CMS Phase 5 — Production readiness (Render cutover prep), Creating a migration (when you add/change a field) (+3 more)

### Community 73 - "AboutPage.tsx"
Cohesion: 0.10
Nodes (24): metadata, AboutPage(), AboutPageProps, AboutSectionIntro(), AboutSectionIntroProps, renderParagraphPart(), renderParagraphParts(), renderTitle() (+16 more)

### Community 74 - "SolutionPages.ts"
Cohesion: 0.25
Nodes (10): fixedSlugField, imageField(), metaFields, pageNameField, textListField(), featureFields, ServicePages, gridItemFields (+2 more)

### Community 75 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, ci, dev, generate:importmap, generate:types, lint, migrate:create (+5 more)

### Community 76 - "CareerApplyDialog.tsx"
Cohesion: 0.39
Nodes (6): ApplyDialogInner(), CareerApplyDialog(), CareerApplyDialogProps, ApplicationFields, buildApplicationMailto(), buildBody()

### Community 77 - "registerGsap"
Cohesion: 0.12
Nodes (20): AboutHero(), AboutHeroProps, FrameMetrics, readMetrics(), QuoteSection(), ScrollIndicatorDesktop(), ScrollIndicatorMobile(), VideoCarousel() (+12 more)

### Community 78 - "CD (Render)"
Cohesion: 0.29
Nodes (7): CD (Render), CI / CD — Sri Comforts, CI (GitHub Actions), Dashboard secrets (not in git), Database and deploy flow (important), First production cutover, Local scripts

### Community 79 - "Hand over the Sri Comforts website"
Cohesion: 0.14
Nodes (14): Back up content and images, Before you begin, Create a migration for a schema change, Create the first admin and load content, Deploy for the first time, Environment variables, Hand over the Sri Comforts website, How the website works (+6 more)

### Community 80 - "CMS Phase 2 — Blog + Careers + Contact copy"
Cohesion: 0.25
Nodes (7): Careers → Apply, CMS Phase 2 — Blog + Careers + Contact copy, Contact form, Done, How it works, Notes, Seeding

### Community 81 - "seedPages.ts"
Cohesion: 0.31
Nodes (12): gridDoc(), image(), Img, PageSeedOptions, rows(), seedServices(), seedSolutions(), serviceDoc() (+4 more)

### Community 82 - "content/about.ts"
Cohesion: 0.07
Nodes (73): generateMetadata(), Page(), revalidate, generateMetadata(), Page(), revalidate, generateMetadata(), Page() (+65 more)

### Community 83 - "CMS Phase 4 — About + Home sections"
Cohesion: 0.25
Nodes (7): CMS Phase 4 — About + Home sections, Done, Headline markup, How it works, Notes, Seeding, What stays in code (on purpose)

### Community 84 - "HANDOFF.md"
Cohesion: 0.28
Nodes (4): Acceptance checklist, CMS phase 6 handover, Documents, Page titles and search text

### Community 89 - "CMS Phase 0 — Spike notes"
Cohesion: 0.33
Nodes (5): CMS Phase 0 — Spike notes, Done, Env, How to run, Next (Phase 1)

### Community 90 - "CMS Phase 1 — Foundation"
Cohesion: 0.40
Nodes (5): CMS Phase 1 — Foundation, Done, Env (see `.env.example`), Local verify, Next (Phase 2)

### Community 91 - "package.json"
Cohesion: 0.50
Nodes (3): name, private, version

### Community 94 - "wordmarkSlices.ts"
Cohesion: 0.21
Nodes (8): LOGO_DISPLAY, LOGO_LOCKUP, LOGO_WORDMARK, LogoWordmark, WordmarkPaths(), WORDMARK_SLICES, WORDMARK_VIEWBOX, WordmarkSlice

### Community 100 - "FeaturesSteps.tsx"
Cohesion: 0.36
Nodes (11): buildNotches(), clamp(), easePow2Out(), FeaturesSteps(), getSnapPoints(), interpolateProgress(), ItemPosition, lerp() (+3 more)

### Community 104 - "TestimonialsSection.tsx"
Cohesion: 0.25
Nodes (5): TestimonialsSectionProps, Testimonial, testimonials, testimonialsSection, TestimonialsSectionData

### Community 106 - "ensureMedia"
Cohesion: 0.29
Nodes (9): repairLegacyCover(), rows(), seedBlog(), seedContact(), seedPhase2Content(), ensureMedia(), MediaId, MIME (+1 more)

### Community 107 - "HomePage.tsx"
Cohesion: 0.15
Nodes (12): HomeContent, SharedContent, HomePage(), HomePageProps, LogoWall(), LogoWallProps, MarqueeRow(), repeatToFill() (+4 more)

### Community 108 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 109 - "Sri Comforts website editor guide"
Cohesion: 0.22
Nodes (9): Checklist for a website update, Edit a team member, Edit the About page, On this page, Related, Related, Sri Comforts website editor guide, Steps (+1 more)

### Community 110 - "FormReference.tsx"
Cohesion: 0.25
Nodes (7): ContactFormContent, buildFields(), defaultContent, FieldConfig, FormReference(), FormReferenceProps, formSection

### Community 111 - "BlogCategories.ts"
Cohesion: 0.43
Nodes (4): slugField(), slugify(), BlogCategories, BlogPosts

### Community 112 - "StatsBento.tsx"
Cohesion: 0.33
Nodes (5): getGatherOffset(), StatsBento(), StatsBentoProps, statsBento, StatsBentoItem

### Community 113 - "Website admin FAQ"
Cohesion: 0.33
Nodes (6): Do forms send email?, Related, Website admin FAQ, What if you forget your password?, What if your account is locked?, When does your login expire?

### Community 114 - "Footer.ts"
Cohesion: 0.47
Nodes (3): linkFields, Footer, Navigation

### Community 115 - "Upload an image"
Cohesion: 0.40
Nodes (5): Before you begin, Related, Steps, Troubleshooting, Upload an image

### Community 116 - "seed-cms.ts"
Cohesion: 0.40
Nodes (3): direct, force, seedDirect()

### Community 117 - "Add a job opening"
Cohesion: 0.50
Nodes (4): Add a job opening, Before you begin, Related, Steps

### Community 118 - "Write and publish a blog article"
Cohesion: 0.50
Nodes (4): Before you begin, Related, Steps, Write and publish a blog article

### Community 119 - "Delete a blog category"
Cohesion: 0.50
Nodes (4): Before you begin, Delete a blog category, Related, Steps

### Community 120 - "How saving works"
Cohesion: 0.50
Nodes (4): How saving works, Related, What you can restore, Where it applies

### Community 121 - "What you can and can't edit"
Cohesion: 0.50
Nodes (4): Related, What the developer changes, What you can and can't edit, What you can change

### Community 122 - "PaddedCounter.tsx"
Cohesion: 0.67
Nodes (3): getDigits(), PaddedCounter(), PaddedCounterProps

### Community 123 - "Add a blog category"
Cohesion: 0.67
Nodes (3): Add a blog category, Related, Steps

### Community 124 - "Add an admin user"
Cohesion: 0.67
Nodes (3): Add an admin user, Related, Steps

### Community 125 - "Change your password"
Cohesion: 0.67
Nodes (3): Change your password, Related, Steps

### Community 126 - "Check a change that doesn't show"
Cohesion: 0.67
Nodes (3): Check a change that doesn't show, Related, Steps

### Community 127 - "Close a job opening"
Cohesion: 0.67
Nodes (3): Close a job opening, Related, Steps

### Community 128 - "Edit a blog category"
Cohesion: 0.67
Nodes (3): Edit a blog category, Related, Steps

### Community 129 - "Edit a job opening"
Cohesion: 0.67
Nodes (3): Edit a job opening, Related, Steps

### Community 130 - "Edit a published blog article"
Cohesion: 0.67
Nodes (3): Edit a published blog article, Related, Steps

### Community 131 - "Edit a Services page"
Cohesion: 0.67
Nodes (3): Edit a Services page, Related, Steps

### Community 132 - "Edit a shared section"
Cohesion: 0.67
Nodes (3): Edit a shared section, Related, Steps

### Community 133 - "Edit a Solutions page"
Cohesion: 0.67
Nodes (3): Edit a Solutions page, Related, Steps

### Community 134 - "Edit a testimonial"
Cohesion: 0.67
Nodes (3): Edit a testimonial, Related, Steps

### Community 135 - "Edit an award"
Cohesion: 0.67
Nodes (3): Edit an award, Related, Steps

### Community 136 - "Edit page titles and search text"
Cohesion: 0.67
Nodes (3): Edit page titles and search text, Related, Steps

### Community 137 - "Edit site settings"
Cohesion: 0.67
Nodes (3): Edit site settings, Related, Steps

### Community 138 - "Edit the Careers page"
Cohesion: 0.67
Nodes (3): Edit the Careers page, Related, Steps

### Community 139 - "Edit the Contact page"
Cohesion: 0.67
Nodes (3): Edit the Contact page, Related, Steps

### Community 140 - "Edit the footer"
Cohesion: 0.67
Nodes (3): Edit the footer, Related, Steps

### Community 141 - "Edit the home page"
Cohesion: 0.67
Nodes (3): Edit the home page, Related, Steps

### Community 142 - "Edit the navigation menu"
Cohesion: 0.67
Nodes (3): Edit the navigation menu, Related, Steps

### Community 143 - "Emphasise words in a headline"
Cohesion: 0.67
Nodes (3): Emphasise words in a headline, Related, Steps

### Community 144 - "Log in to the website admin"
Cohesion: 0.67
Nodes (3): Log in to the website admin, Related, Steps

### Community 145 - "Log out of the website admin"
Cohesion: 0.67
Nodes (3): Log out of the website admin, Related, Steps

### Community 146 - "Update another admin user's details"
Cohesion: 0.67
Nodes (3): Related, Steps, Update another admin user's details

### Community 147 - "Set a new password for another admin user"
Cohesion: 0.67
Nodes (3): Related, Set a new password for another admin user, Steps

### Community 148 - "Replace an image on a page"
Cohesion: 0.67
Nodes (3): Related, Replace an image on a page, Steps

### Community 149 - "Undo a change using version history"
Cohesion: 0.67
Nodes (3): Related, Steps, Undo a change using version history

## Knowledge Gaps
- **714 isolated node(s):** `eslintConfig`, `__filename`, `dirname`, `nextConfig`, `name` (+709 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Sri Comforts website editor guide` connect `Sri Comforts website editor guide` to `Edit a blog category`, `Edit a job opening`, `Edit a published blog article`, `Edit a Services page`, `Edit a shared section`, `Edit a Solutions page`, `Edit a testimonial`, `Edit an award`, `Edit page titles and search text`, `Edit site settings`, `Edit the Careers page`, `Edit the Contact page`, `Edit the footer`, `Edit the home page`, `Edit the navigation menu`, `Emphasise words in a headline`, `Log in to the website admin`, `Log out of the website admin`, `Update another admin user's details`, `Set a new password for another admin user`, `Replace an image on a page`, `Undo a change using version history`, `HANDOFF.md`, `Website admin FAQ`, `Upload an image`, `Add a job opening`, `Write and publish a blog article`, `Delete a blog category`, `How saving works`, `What you can and can't edit`, `Add a blog category`, `Add an admin user`, `Change your password`, `Check a change that doesn't show`, `Close a job opening`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Why does `registerGsap()` connect `registerGsap` to `SolutionsSectionsGrid.tsx`, `FeaturesSteps.tsx`, `SiteFooter.tsx`, `HeroScrollContent.tsx`, `AboutPage.tsx`, `AppPreloader.tsx`, `createVideoSequence.ts`, `TeamHierarchy.tsx`, `useAnimatedStrong`, `StatsBento.tsx`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Why does `getPayloadClient()` connect `getPayloadClient` to `content/blog.ts`, `ensureMedia`, `seedContent.ts`, `content/about.ts`, `seedPages.ts`, `mapSiteChrome.ts`, `content/contact.ts`?**
  _High betweenness centrality (0.013) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `__filename`, `dirname` to the rest of the system?**
  _714 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payload.config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1408199643493761 - nodes in this community are weakly interconnected._
- **Should `SolutionsSectionsGrid.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06284153005464481 - nodes in this community are weakly interconnected._
- **Should `localPaths.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13071895424836602 - nodes in this community are weakly interconnected._