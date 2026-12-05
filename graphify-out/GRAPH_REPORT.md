# Graph Report - sricomforts-nextjs  (2026-12-05)

## Corpus Check
- 351 files · ~430,960 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 16, .woff2 2, .example 1)

## Summary
- 2016 nodes · 4392 edges · 159 communities (147 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 85 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `24537859`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Handoff — Sri Comforts (read this first in a new chat)
- SectionsGridSvg.tsx
- home.ts
- homepage.ts
- react
- cardClipPath.ts
- devDependencies
- data/blog.ts
- ChatWidget.tsx
- BrandText
- content/about.ts
- getPayloadClient
- compilerOptions
- createVideoSequence.ts
- useMediaQuery.ts
- dependencies
- Project Context — sricomforts-nextjs
- seedContent.ts
- Sri Comforts — Final CMS Plan (ready for go-ahead)
- Sri Comforts — Contact, Locations & Escalation
- Sri Comforts — Notable Projects (public showcase)
- react
- Sri Comforts — Company Overview
- Sri Comforts — Frequently Asked Questions
- Sri Comforts — Solutions by Sector
- HomePage.tsx
- Sri Comforts — Products, Systems & Website Tools
- Why Daikin — Sri Comforts recommendation framing
- CMS Phase 3 — Services ×3 + Solutions ×6
- content/contact.ts
- Chatbase upload guide — Sri Comforts
- Sri Comforts — Services
- Year-1 knowledge base update workflow
- quality
- README.md
- video-sequence.worker.ts
- TextReveal.tsx
- client.ts
- AGENTS.md
- GOLDEN-QUESTIONS.md
- seedPages.ts
- seedContent.ts
- postcss.config.mjs
- solutions/[slug]/page.tsx
- react
- Sri Comforts Daikin RA split — model specifications
- PRD — Sri Comforts AI Knowledge Base Chatbot (Custom / Groq)
- Sri Comforts Hero — Precise Storyboard Prompts (v3.1)
- LogoWordmark.tsx
- Sri Comforts — Hero Final: The Line
- Sri Comforts — Hero Hybrid Video (Higgsfield)
- Sri Comforts — Hero Scroll Video (Omni Prompts)
- team.ts
- Omni prompts (paste-ready)
- registerGsap
- Post-production pipeline
- Supabase asset CDN
- mapSiteChrome.ts
- Style stills (approve before video)
- Sri Comforts — Hero v2: Solutions Story
- Master video (after still approval)
- Sri Comforts Daikin RA — features, filters, and gaps
- Sri Comforts residential split ACs — Daikin OEM range
- [[...segments]]/not-found.tsx
- content/about.ts
- services
- data/services.ts
- Sri Comforts editor documentation style guide
- Train website editors
- CMS Phase 5 — Production readiness (Render cutover prep)
- SiteHeader
- @payloadcms/db-postgres
- scripts
- CareerApplyDialog.tsx
- data/solutions.ts
- CD (Render)
- Hand over the Sri Comforts website
- CMS Phase 2 — Blog + Careers + Contact copy
- payload
- shared.ts
- CMS — Home page sections
- HANDOFF.md
- Tasks
- importMap.js
- on
- CMS Phase 0 — Spike notes
- getBlogContent
- Move from Vercel to Render
- ProjectsCarousel.tsx
- StatsBento.tsx
- BrandText.tsx
- Delete a product
- Edit a product
- Edit a Services page
- Edit a team member
- Edit a testimonial
- roundedPath.ts
- Show or hide a home page section
- concurrency
- AppPreloaderProps
- revalidate.ts
- ProductCatalog.tsx
- AwardsAchievements.tsx
- SolutionPages.ts
- @payloadcms/next
- Sri Comforts website editor guide
- FormReference.tsx
- NotFoundPage.tsx
- 20261205_143000_award_regions.ts
- Website admin FAQ
- TeamHierarchy.tsx
- Upload an image
- seed-cms.ts
- Add a job opening
- Write and publish a blog article
- Delete a blog category
- How saving works
- What you can and can't edit
- FeaturesSteps.tsx
- Add a blog category
- Add an admin user
- Change your password
- Check a change that doesn't show
- Close a job opening
- Edit a blog category
- Edit a job opening
- AboutHero.tsx
- Sri Comforts — Asset & Launch Checklist
- Edit a shared section
- Edit a Solutions page
- Add a product
- Edit an award
- Edit page titles and search text
- Edit site settings
- TestimonialsSection.tsx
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
- BlogCategories.ts
- Footer.ts
- NavDropdownPanelProps
- seo.ts
- payload.config.ts
- CMS Phase 1 — Foundation
- Deploy on Vercel with Neon and Blob
- CMS phase 6 handover
- Edit the About page

## God Nodes (most connected - your core abstractions)
1. `react` - 80 edges
2. `next` - 68 edges
3. `registerGsap()` - 60 edges
4. `BrandText()` - 54 edges
5. `Sri Comforts website editor guide` - 43 edges
6. `getPayloadClient()` - 40 edges
7. `payload` - 35 edges
8. `useAnimatedStrong()` - 32 edges
9. `SiteFooter()` - 31 edges
10. `gsap` - 31 edges

## Surprising Connections (you probably didn't know these)
- `7. Articles` --references--> `seedBlog()`  [INFERRED]
  todo.md → src/cms/seedContent.ts
- `9. Wire + QA / CMS` --references--> `seedAbout()`  [INFERRED]
  todo.md → src/cms/seedAbout.ts
- `After the awards region migration` --references--> `seedShared()`  [INFERRED]
  docs/DEPLOY-VERCEL.md → src/cms/seedAbout.ts
- `File locations (after export)` --references--> `getHeroFrameUrls()`  [INFERRED]
  docs/hero-video-omni-prompts.md → src/data/homepage.ts
- `2. Media & CDN` --references--> `getHeroFrameUrls()`  [INFERRED]
  docs/sricomforts-asset-checklist.md → src/data/homepage.ts

## Import Cycles
- None detected.

## Communities (159 total, 12 thin omitted)

### Community 0 - "Handoff — Sri Comforts (read this first in a new chat)"
Cohesion: 0.12
Nodes (17): 1. What this project is, 2. Getting running on the MacBook, 2b. Branches on GitHub, 2c. Project map, 3. Where things stand, 4. Decisions already made (do not re-litigate), 5. What to do next, 6. Gotchas (+9 more)

### Community 1 - "SectionsGridSvg.tsx"
Cohesion: 0.12
Nodes (25): AnimatedCardBorderProps, AnimatedPathLine(), AnimatedPathLineProps, registerPathLineRef(), PathLineFollower(), PathLineFollowerProps, buildFourItemPaths(), buildStackedPaths() (+17 more)

### Community 2 - "home.ts"
Cohesion: 0.16
Nodes (17): allSectionsVisible(), CATEGORY_IDS, HOME_SECTION_FIELDS, HOME_SECTION_KEYS, HomeSectionKey, loadCachedHome, mapVisibility(), PRODUCT_EXPLORE_LABEL (+9 more)

### Community 3 - "homepage.ts"
Cohesion: 0.10
Nodes (21): LogoImage(), LogoWallProps, MarqueeRow(), repeatToFill(), brandDifferenceSection, featuresSteps, fullscreenFeatures, getHeroFramePrefix() (+13 more)

### Community 4 - "react"
Cohesion: 0.10
Nodes (38): AboutFeaturesGrid(), AboutFeaturesGridProps, buildFeatureNotches(), formatFeatureIndex(), FullLogo(), FullscreenFeatures(), NotchEdge, NotchSectionProps (+30 more)

### Community 5 - "cardClipPath.ts"
Cohesion: 0.09
Nodes (35): generateMetadata(), Page(), revalidate, getContactContent(), ContactContent, useCmsSite(), ContactArrowIcon(), ContactMap() (+27 more)

### Community 6 - "devDependencies"
Cohesion: 0.10
Nodes (20): eslintConfig, devDependencies, eslint@^9, eslint-config-next@^16.4.6, tailwindcss@^4, @tailwindcss/postcss@^4, tsx@^4.23.15, @types/node@^20 (+12 more)

### Community 7 - "data/blog.ts"
Cohesion: 0.19
Nodes (11): BlogCard(), BlogCardProps, BlogListing(), BlogListingProps, BlogPageProps, BLOG_PAGE_SIZE, blogCategories, BlogCategory (+3 more)

### Community 8 - "ChatWidget.tsx"
Cohesion: 0.05
Nodes (54): lastUserText(), maxDuration, POST(), validateMessages(), metadata, RootLayout(), suisseIntl, formatBrandCopy() (+46 more)

### Community 9 - "BrandText"
Cohesion: 0.12
Nodes (28): 10. Conventions, AboutStoryValues(), AboutStoryValuesProps, BrandText(), lerp(), NotchSection(), QuoteSection(), ContactCta() (+20 more)

### Community 10 - "content/about.ts"
Cohesion: 0.33
Nodes (8): leadersTitleMarkup(), loadCachedAbout, MemberWithDivision, MarkupPart, parseMarkup(), parseMarkupLines(), toMarkup(), toMarkupLines()

### Community 11 - "getPayloadClient"
Cohesion: 0.20
Nodes (21): POST(), leadersIntroLines(), bridgeTitleMarkup(), productsTitleMarkup(), staticHomeContent(), getPayloadClient(), exists(), image() (+13 more)

### Community 12 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 13 - "createVideoSequence.ts"
Cohesion: 0.07
Nodes (21): attachScrollListeners(), countDecoded(), createVideoSequence(), onUpdate(), resize(), CreateVideoSequenceOptions, FitPosition, getHeroFrameLoadRatio() (+13 more)

### Community 14 - "useMediaQuery.ts"
Cohesion: 0.14
Nodes (21): AboutLeaders(), AboutLeadersProps, LeaderCard(), LeaderDecorators(), AboutLogoGrid(), AboutLogoGridProps, buildLogoSlots(), LogoCellDecorators() (+13 more)

### Community 15 - "dependencies"
Cohesion: 0.08
Nodes (35): dependencies, ai@^7.0.28, @ai-sdk/groq@^4.0.11, @ai-sdk/react@^4.0.30, cross-env@^10.1.0, graphql@^16.11.0, gsap@^3.15.0, @gsap/react@^2.1.2 (+27 more)

### Community 16 - "Project Context — sricomforts-nextjs"
Cohesion: 0.13
Nodes (14): 11. Quick Hand-off (new chats), 1. Project Summary, 2. Route Map, 3. Architecture, 5. Design System (`src/styles/tokens.css`), 6. Animation Patterns, 7. Configuration, 8. Placeholders (Phase 2) (+6 more)

### Community 17 - "seedContent.ts"
Cohesion: 0.13
Nodes (25): buildCulture(), CareersPageDoc, fetchCareersFromCms(), JobDoc, loadCachedCareers, staticCareersContent(), paragraphsToLexical(), cleanList() (+17 more)

### Community 18 - "Sri Comforts — Final CMS Plan (ready for go-ahead)"
Cohesion: 0.14
Nodes (14): 1. What we’re building, 2. Final stack (locked), 3. Careers + Contact (locked), 4. Admin UX (neat & clean), 5. Content coverage (all pages, phased), 6. Security (simple but proper), 7. Client handover checklist, 8. Success = done when (+6 more)

### Community 19 - "Sri Comforts — Contact, Locations & Escalation"
Cohesion: 0.20
Nodes (9): Escalation rules for the chatbot, Office timing — ALWAYS answer when asked hours / timings / open times, Offices (Hyderabad) — ALWAYS answer when asked location / address / where we are, Primary phone, Service coverage notes, Social, Sri Comforts — Contact, Locations & Escalation, Website contact paths (+1 more)

### Community 20 - "Sri Comforts — Notable Projects (public showcase)"
Cohesion: 0.18
Nodes (10): Government & Judiciary, Healthcare, Hospitality, Dining & Entertainment, How the chatbot should talk about projects, Industrial & Manufacturing, Infrastructure & Transport, IT, Tech & Data Centers, Residential & High-End Villas (+2 more)

### Community 21 - "react"
Cohesion: 0.12
Nodes (20): gsap, next, react, LinkArrowIcon(), NavDropdownPanel(), NavDropdownTrigger(), NavDropdownTriggerProps, TabArrowIcon() (+12 more)

### Community 22 - "Sri Comforts — Company Overview"
Cohesion: 0.22
Nodes (8): Brand partnerships, Careers, How we work (summary), Leadership (public site), Sri Comforts — Company Overview, Values, What we deliver, Who we are

### Community 23 - "Sri Comforts — Frequently Asked Questions"
Cohesion: 0.22
Nodes (8): General, Getting help / contacting, Pricing & quotes, Process & quality, Services & AMC, Solutions & systems, Sri Comforts — Frequently Asked Questions, Website tools & resources

### Community 24 - "Sri Comforts — Solutions by Sector"
Cohesion: 0.25
Nodes (7): Commercial HVAC (/solutions/commercial), Healthcare HVAC (/solutions/healthcare), Hospitality & Retail (/solutions/hospitality-retail), Industrial & Pharma (/solutions/industrial-pharma), IT Services HVAC (/solutions/it-services), Residential (/solutions/residential), Sri Comforts — Solutions by Sector

### Community 25 - "HomePage.tsx"
Cohesion: 0.21
Nodes (10): HomeContent, HomePage(), HomePageProps, LogoWall(), renderTitle(), SectionIntroduction(), SectionIntroductionProps, SeparatorNotch() (+2 more)

### Community 26 - "Sri Comforts — Products, Systems & Website Tools"
Cohesion: 0.29
Nodes (6): Cooling systems commonly discussed, Design & delivery capabilities, Free tool: AC Tonnage Calculator, Other resources on the website, Sri Comforts — Products, Systems & Website Tools, What the chatbot should recommend by intent

### Community 27 - "Why Daikin — Sri Comforts recommendation framing"
Cohesion: 0.29
Nodes (6): Daikin India snapshot (from same materials), How Sri Comforts talks about other portfolio brands, Sri Comforts + Daikin, What not to invent, Why Daikin — Sri Comforts recommendation framing, Why Sri Comforts specifies Daikin (from Daikin Solutions 360 materials)

### Community 28 - "CMS Phase 3 — Services ×3 + Solutions ×6"
Cohesion: 0.25
Nodes (7): CMS Phase 3 — Services ×3 + Solutions ×6, Done, Notes, Seeding, Service page tabs, Solution page tabs, What stays in code

### Community 29 - "content/contact.ts"
Cohesion: 0.18
Nodes (15): CardRow, ContactPageDoc, fetchContactFromCms(), iconFor(), loadCachedContact, mapCard(), staticContactContent(), TextRow (+7 more)

### Community 30 - "Chatbase upload guide — Sri Comforts"
Cohesion: 0.33
Nodes (5): After uploading, Chatbase upload guide — Sri Comforts, Important before go-live, System prompt (paste into Chatbase “Instructions” / “Base prompt”), Upload order (recommended)

### Community 31 - "Sri Comforts — Services"
Cohesion: 0.40
Nodes (4): 1) How We Work (/services/how-we-work), 2) AMC Plans (/services/amc), 3) Service Request (/services/service-request), Sri Comforts — Services

### Community 32 - "Year-1 knowledge base update workflow"
Cohesion: 0.40
Nodes (4): Environment, Files to edit, How the client requests a change, Year-1 knowledge base update workflow

### Community 33 - "quality"
Cohesion: 0.11
Nodes (19): CMS_MODE, DATABASE_URL, NEXT_TELEMETRY_DISABLED, NODE_VERSION, PAYLOAD_SECRET, jobs, quality, env (+11 more)

### Community 34 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 35 - "video-sequence.worker.ts"
Cohesion: 0.50
Nodes (3): BitmapsMessage, FramesMessage, queue

### Community 37 - "client.ts"
Cohesion: 0.40
Nodes (3): @supabase/supabase-js@^2.49.1, @supabase/supabase-js, supabaseConfigured

### Community 40 - "seedPages.ts"
Cohesion: 0.13
Nodes (22): How it works, generateMetadata(), Page(), PageProps, revalidate, getServicePageContent(), loadCachedServicePage, gridDoc() (+14 more)

### Community 41 - "seedContent.ts"
Cohesion: 0.23
Nodes (10): POST(), repairLegacyCover(), seedBlog(), ensureMedia(), findByName(), inFlight, MediaId, MIME (+2 more)

### Community 45 - "solutions/[slug]/page.tsx"
Cohesion: 0.28
Nodes (7): generateMetadata(), Page(), PageProps, revalidate, getSolutionPageContent(), loadCachedSolutionPage, solutionSlugs

### Community 46 - "react"
Cohesion: 0.19
Nodes (12): AnimatedLogo, AnimatedLogoHandle, PRELOADER_LOGO, PRELOADER_LOGO_SRC, AppPreloader(), getNotchOffset(), HeroPreloadStarter(), PathBackground() (+4 more)

### Community 47 - "Sri Comforts Daikin RA split — model specifications"
Cohesion: 0.09
Nodes (22): ATKL — Premium Series (3-Star Inverter), ATKM — Premium Series (5-Star Inverter), FTHT — Hot & Cold Series (3-Star Inverter Heat Pump), FTKC — Standard Series (3-Star Inverter), FTKF — Highest ISEER Series (Premium Inverter), FTKL — Premium Series (3-Star Inverter), FTKM — Premium Series (5-Star Inverter), FTKN — Wi-Fi Series (3-Star Inverter) (+14 more)

### Community 48 - "PRD — Sri Comforts AI Knowledge Base Chatbot (Custom / Groq)"
Cohesion: 0.04
Nodes (48): 1. Summary, 2. Contacts, 3. Background, 4. Objective, 5. Market Segment(s), 6. Value Proposition(s), 7.1 UX / user flows, 7.2 Key features (+40 more)

### Community 49 - "Sri Comforts Hero — Precise Storyboard Prompts (v3.1)"
Cohesion: 0.06
Nodes (33): Continuity, FRAME 1 — Every space (home + office solutions), FRAME 2 — Design → install → service, FRAME 3 — Authorized partner · South India (VRV plant), FRAME 4 — Trusted 25+ years (same home, lived-in calm), Quick QA before you approve, Sri Comforts Hero — Precise Storyboard Prompts (v3.1), Style lock (prepend every Gemini prompt) (+25 more)

### Community 50 - "LogoWordmark.tsx"
Cohesion: 0.23
Nodes (8): LOGO_DISPLAY, LOGO_LOCKUP, LOGO_WORDMARK, LogoWordmark, WordmarkPaths(), WORDMARK_SLICES, WORDMARK_VIEWBOX, WordmarkSlice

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

### Community 56 - "registerGsap"
Cohesion: 0.12
Nodes (27): applyHeroProgress(), HeroScrollContent(), HeroScrollContentProps, setInactive(), setTitleLayer(), showFirstLineWhite(), ScrollIndicatorDesktop(), ScrollIndicatorMobile() (+19 more)

### Community 57 - "Post-production pipeline"
Cohesion: 0.29
Nodes (7): 1. Stitch, 2. Export master, 3. Extract WebP frames, 4. Verify frame count, 5. Mobile, 6. Deploy, Post-production pipeline

### Community 58 - "Supabase asset CDN"
Cohesion: 0.18
Nodes (9): Bucket layout, Code, Payload CMS (later), Setup, Supabase asset CDN, Upload assets, assetUrl(), getSupabasePublicUrl() (+1 more)

### Community 59 - "mapSiteChrome.ts"
Cohesion: 0.10
Nodes (32): fetchSiteChromeFromCms(), getCachedCmsChrome, asLinks(), mapFooterDoc(), mapNavigationDoc(), mapSiteSettingsDoc(), staticSiteChrome(), FooterLink (+24 more)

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

### Community 66 - "[[...segments]]/not-found.tsx"
Cohesion: 0.14
Nodes (4): importMap, Args, Args, Args

### Community 67 - "content/about.ts"
Cohesion: 0.09
Nodes (24): AboutSectionIntro(), AboutSectionIntroProps, renderParagraphPart(), renderParagraphParts(), renderTitle(), renderTitlePart(), aboutAdvisors, aboutAdvisoryIntro (+16 more)

### Community 68 - "services"
Cohesion: 0.12
Nodes (16): generateValue, key, sync, value, services, autoDeployTrigger, branch, buildCommand (+8 more)

### Community 69 - "data/services.ts"
Cohesion: 0.18
Nodes (19): serviceCarouselImage(), serviceDarkBackground, serviceFeatureImage(), buildAmc(), buildHowWeWork(), buildServiceRequest(), carouselSurfaces(), mesh() (+11 more)

### Community 70 - "Sri Comforts editor documentation style guide"
Cohesion: 0.13
Nodes (14): Concept article, Format headings, lists, tables, and callouts, Name things consistently, One-page quick start, Reference or FAQ article, Reusable templates, Review checklist, Sources (+6 more)

### Community 71 - "Train website editors"
Cohesion: 0.13
Nodes (15): Agenda, Before you begin, Check your understanding, Close a test job opening, Publish a test blog article, Restore the home page headline, Sign-off checklist, Steps (+7 more)

### Community 72 - "CMS Phase 5 — Production readiness (Render cutover prep)"
Cohesion: 0.18
Nodes (11): 1. Database migrations (Postgres), 2. Build never reads the database, 3. Save → live on the first visit, 4. Hardening, 5. CI/CD, Client-side setup still needed (not code), CMS Phase 5 — Production readiness (Render cutover prep), Creating a migration (when you add/change a field) (+3 more)

### Community 73 - "SiteHeader"
Cohesion: 0.19
Nodes (15): metadata, Page(), BlogArticlePage(), BlogArticlePageProps, TonnageCalculatorPage(), CareerApplyDialog(), CareerPage(), FilterChip() (+7 more)

### Community 75 - "scripts"
Cohesion: 0.15
Nodes (13): scripts, build, ci, dev, generate:importmap, generate:types, lint, migrate:create (+5 more)

### Community 76 - "CareerApplyDialog.tsx"
Cohesion: 0.22
Nodes (8): ApplyDialogInner(), handleSubmit(), CareerApplyDialogProps, ApplicationFields, buildApplicationMailto(), encode(), href(), buildBody()

### Community 77 - "data/solutions.ts"
Cohesion: 0.15
Nodes (14): featureImage(), solutionFeatureImages, buildCommercial(), clientLogo(), commercial, mesh(), SolutionCaseStudyData, SolutionFeatureCard (+6 more)

### Community 78 - "CD (Render)"
Cohesion: 0.29
Nodes (7): CD (Render), CI / CD — Sri Comforts, CI (GitHub Actions), Dashboard secrets (not in git), Database and deploy flow (important), First production cutover, Local scripts

### Community 79 - "Hand over the Sri Comforts website"
Cohesion: 0.14
Nodes (14): Back up content and images, Before you begin, Create a migration for a schema change, Create the first admin and load content, Deploy for the first time, Environment variables, Hand over the Sri Comforts website, How the website works (+6 more)

### Community 80 - "CMS Phase 2 — Blog + Careers + Contact copy"
Cohesion: 0.25
Nodes (7): Careers → Apply, CMS Phase 2 — Blog + Careers + Contact copy, Contact form, Done, How it works, Notes, Seeding

### Community 81 - "payload"
Cohesion: 0.24
Nodes (6): payload, anyone(), isAuthenticated(), Products, ContactPage, PageSeo

### Community 82 - "shared.ts"
Cohesion: 0.24
Nodes (29): buildTiers(), fetchAboutFromCms(), mapMember(), mapTier(), asArray(), asDoc(), asImage(), asString() (+21 more)

### Community 83 - "CMS — Home page sections"
Cohesion: 0.14
Nodes (12): Checks run, CMS — Home page sections, Done, How it works, Migration, Seeding, CMS Phase 4 — About + Home sections, Done (+4 more)

### Community 85 - "Tasks"
Cohesion: 0.13
Nodes (14): 0. Tracker, 1. Awards — remove BNI, 2. Awards — categories & display order, 3–4. Awards studio images (Codex), 5. AMC images, 6. How We Work + AMC dedupe, 7. Articles, 8. Prompt pack (+6 more)

### Community 87 - "importMap.js"
Cohesion: 0.20
Nodes (9): @payloadcms/richtext-lexical@^3.94.0, @payloadcms/storage-vercel-blob@3.94.0, @payloadcms/richtext-lexical, @payloadcms/storage-vercel-blob, AdminIcon(), AdminLogo(), ForceLightTheme(), eyeSvg() (+1 more)

### Community 88 - "on"
Cohesion: 0.40
Nodes (5): on, pull_request, push, branches, branches

### Community 89 - "CMS Phase 0 — Spike notes"
Cohesion: 0.33
Nodes (5): CMS Phase 0 — Spike notes, Done, Env, How to run, Next (Phase 1)

### Community 90 - "getBlogContent"
Cohesion: 0.11
Nodes (25): generateMetadata(), generateStaticParams(), Page(), PageProps, revalidate, generateMetadata(), Page(), revalidate (+17 more)

### Community 91 - "Move from Vercel to Render"
Cohesion: 0.29
Nodes (7): Cloudflare R2 (free), Move from Vercel to Render, Order of work, Render environment variables, Rolling back, Target setup, What the app already does

### Community 92 - "ProjectsCarousel.tsx"
Cohesion: 0.22
Nodes (10): ChevronIcon(), ProjectCard(), ProjectsCarousel(), renderControls(), ProjectsCarouselProps, projectShowcase, ProjectShowcaseItem, nearestIndex() (+2 more)

### Community 93 - "StatsBento.tsx"
Cohesion: 0.21
Nodes (9): AboutContent, SharedContent, AboutPageProps, getGatherOffset(), StatCard(), StatsBento(), StatsBentoProps, statsBento (+1 more)

### Community 94 - "BrandText.tsx"
Cohesion: 0.19
Nodes (13): BRAND_LOGO_SRC, FullLogoProps, TextRevealChar(), TextRevealCharProps, BRAND_NAME, keepBrandTogether(), lockBrandNameInElement(), SKIP_LOCK_TAGS (+5 more)

### Community 95 - "Delete a product"
Cohesion: 0.67
Nodes (3): Delete a product, Related, Steps

### Community 96 - "Edit a product"
Cohesion: 0.67
Nodes (3): Edit a product, Related, Steps

### Community 97 - "Edit a Services page"
Cohesion: 0.67
Nodes (3): Edit a Services page, Related, Steps

### Community 98 - "Edit a team member"
Cohesion: 0.67
Nodes (3): Edit a team member, Related, Steps

### Community 99 - "Edit a testimonial"
Cohesion: 0.67
Nodes (3): Edit a testimonial, Related, Steps

### Community 100 - "roundedPath.ts"
Cohesion: 0.18
Nodes (17): buildMaskPath(), buildNotchPoints(), Dimensions, notchOffset(), sortedNotches(), add(), appendCorner(), CornerCurve (+9 more)

### Community 101 - "Show or hide a home page section"
Cohesion: 0.67
Nodes (3): Related, Show or hide a home page section, Steps

### Community 102 - "concurrency"
Cohesion: 0.67
Nodes (3): concurrency, cancel-in-progress, group

### Community 104 - "revalidate.ts"
Cohesion: 0.27
Nodes (16): How it works, POST(), revalidateAbout(), revalidateBlog(), revalidateCareers(), revalidateCmsTags(), revalidateContact(), revalidateEverything() (+8 more)

### Community 105 - "ProductCatalog.tsx"
Cohesion: 0.17
Nodes (13): ProductsSectionContent, categoryLabel(), formatIndex(), ProductCatalog(), ProductCatalogProps, renderTitle(), ProductImageZoom(), ProductImageZoomProps (+5 more)

### Community 106 - "AwardsAchievements.tsx"
Cohesion: 0.19
Nodes (13): AwardCard(), AwardsAchievements(), AwardsAchievementsProps, ChevronIcon(), LaurelBadge(), AchievementStat, AWARD_CATEGORIES, AwardCategory (+5 more)

### Community 107 - "SolutionPages.ts"
Cohesion: 0.24
Nodes (9): fixedSlugField, imageField(), metaFields, pageNameField, textListField(), featureFields, ServicePages, gridItemFields (+1 more)

### Community 108 - "@payloadcms/next"
Cohesion: 0.14
Nodes (11): @payloadcms/next@^3.94.0, @payloadcms/next, GET, OPTIONS, POST, DELETE, GET, OPTIONS (+3 more)

### Community 109 - "Sri Comforts website editor guide"
Cohesion: 0.22
Nodes (9): Checklist for a website update, Edit a published blog article, Edit the Careers page, On this page, Related, Related, Sri Comforts website editor guide, Steps (+1 more)

### Community 110 - "FormReference.tsx"
Cohesion: 0.22
Nodes (8): ContactFormContent, buildFields(), defaultContent, FieldConfig, FormReference(), FormReferenceProps, RequiredMark(), formSection

### Community 111 - "NotFoundPage.tsx"
Cohesion: 0.24
Nodes (11): metadata, NotFound(), CornerCrosses(), NotFoundPage(), BackgroundCanvas(), BackgroundCanvasProps, clamp(), lerp() (+3 more)

### Community 112 - "20261205_143000_award_regions.ts"
Cohesion: 0.23
Nodes (13): applyStaticCategories(), AWARD_CATEGORY_BY_KEY, down(), downRemap(), enumList(), lit(), NEW_VALUES, OLD_VALUES (+5 more)

### Community 113 - "Website admin FAQ"
Cohesion: 0.33
Nodes (6): Do forms send email?, Related, Website admin FAQ, What if you forget your password?, What if your account is locked?, When does your login expire?

### Community 114 - "TeamHierarchy.tsx"
Cohesion: 0.31
Nodes (7): LeaderDecorators(), TeamHierarchy(), TeamHierarchyProps, TeamMemberCard(), HierarchicalMember, HierarchyTier, hierarchyTiers

### Community 115 - "Upload an image"
Cohesion: 0.40
Nodes (5): Before you begin, Related, Steps, Troubleshooting, Upload an image

### Community 116 - "seed-cms.ts"
Cohesion: 0.22
Nodes (5): dotenv@^18.0.10, dotenv, direct, force, seedDirect()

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

### Community 122 - "FeaturesSteps.tsx"
Cohesion: 0.22
Nodes (16): HowItWorksStep, buildNotches(), clamp(), easePow2Out(), FeaturesSteps(), FeaturesStepsProps, getSnapPoints(), interpolateProgress() (+8 more)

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

### Community 130 - "AboutHero.tsx"
Cohesion: 0.32
Nodes (6): AboutHero(), AboutHeroProps, FrameMetrics, HeroRings(), readMetrics(), AboutHeroData

### Community 131 - "Sri Comforts — Asset & Launch Checklist"
Cohesion: 0.07
Nodes (31): 4. Key Assets, 1. Branding & identity, 2. Media & CDN, 3. Homepage, 4. About page, 5. Contact page, 6. Solutions & services, 7. Package & repo (+23 more)

### Community 132 - "Edit a shared section"
Cohesion: 0.67
Nodes (3): Edit a shared section, Related, Steps

### Community 133 - "Edit a Solutions page"
Cohesion: 0.67
Nodes (3): Edit a Solutions page, Related, Steps

### Community 134 - "Add a product"
Cohesion: 0.40
Nodes (5): Add a product, Before you begin, Related, Steps, Troubleshooting

### Community 135 - "Edit an award"
Cohesion: 0.67
Nodes (3): Edit an award, Related, Steps

### Community 136 - "Edit page titles and search text"
Cohesion: 0.67
Nodes (3): Edit page titles and search text, Related, Steps

### Community 137 - "Edit site settings"
Cohesion: 0.67
Nodes (3): Edit site settings, Related, Steps

### Community 138 - "TestimonialsSection.tsx"
Cohesion: 0.26
Nodes (10): ChevronLeftIcon(), ChevronRightIcon(), StarIcon(), TestimonialCard(), TestimonialsSection(), TestimonialsSectionProps, Testimonial, testimonials (+2 more)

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

### Community 150 - "BlogCategories.ts"
Cohesion: 0.43
Nodes (4): slugField(), slugify(), BlogCategories, BlogPosts

### Community 151 - "Footer.ts"
Cohesion: 0.47
Nodes (3): linkFields, Footer, Navigation

### Community 154 - "seo.ts"
Cohesion: 0.10
Nodes (30): generateMetadata(), Page(), revalidate, generateMetadata(), Page(), revalidate, generateMetadata(), Page() (+22 more)

### Community 156 - "payload.config.ts"
Cohesion: 0.08
Nodes (20): dirname, __filename, nextConfig, Awards, Jobs, Media, SolutionPages, TeamMembers (+12 more)

### Community 157 - "CMS Phase 1 — Foundation"
Cohesion: 0.40
Nodes (5): CMS Phase 1 — Foundation, Done, Env (see `.env.example`), Local verify, Next (Phase 2)

### Community 159 - "Deploy on Vercel with Neon and Blob"
Cohesion: 0.25
Nodes (8): After the awards region migration, Deploy on Vercel with Neon and Blob, Everyday changes, First launch, How it fits together, Other notes, Production environment variables, Rollback

### Community 164 - "CMS phase 6 handover"
Cohesion: 0.50
Nodes (4): Acceptance checklist, CMS phase 6 handover, Documents, Page titles and search text

### Community 166 - "Edit the About page"
Cohesion: 0.67
Nodes (3): Edit the About page, Related, Steps

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `react` to `home.ts`, `react`, `cardClipPath.ts`, `data/blog.ts`, `ChatWidget.tsx`, `BrandText`, `content/about.ts`, `getPayloadClient`, `useMediaQuery.ts`, `dependencies`, `seedContent.ts`, `HomePage.tsx`, `seo.ts`, `payload.config.ts`, `content/contact.ts`, `seedPages.ts`, `seedContent.ts`, `solutions/[slug]/page.tsx`, `react`, `registerGsap`, `mapSiteChrome.ts`, `[[...segments]]/not-found.tsx`, `content/about.ts`, `SiteHeader`, `shared.ts`, `getBlogContent`, `ProjectsCarousel.tsx`, `BrandText.tsx`, `revalidate.ts`, `ProductCatalog.tsx`, `AwardsAchievements.tsx`, `NotFoundPage.tsx`, `TeamHierarchy.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `Handoff — Sri Comforts (read this first in a new chat)` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SectionsGridSvg.tsx`, `AboutHero.tsx`, `homepage.ts`, `react`, `cardClipPath.ts`, `data/blog.ts`, `ChatWidget.tsx`, `BrandText`, `TestimonialsSection.tsx`, `useMediaQuery.ts`, `dependencies`, `TextReveal.tsx`, `react`, `LogoWordmark.tsx`, `registerGsap`, `mapSiteChrome.ts`, `[[...segments]]/not-found.tsx`, `SiteHeader`, `CareerApplyDialog.tsx`, `importMap.js`, `ProjectsCarousel.tsx`, `StatsBento.tsx`, `BrandText.tsx`, `ProductCatalog.tsx`, `AwardsAchievements.tsx`, `FormReference.tsx`, `NotFoundPage.tsx`, `TeamHierarchy.tsx`, `FeaturesSteps.tsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `SectionsGridSvg.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Sri Comforts website editor guide` connect `Sri Comforts website editor guide` to `Edit a blog category`, `Edit a job opening`, `Edit a shared section`, `Edit a Solutions page`, `Add a product`, `Edit an award`, `Edit page titles and search text`, `Edit site settings`, `Edit the Contact page`, `Edit the footer`, `Edit the home page`, `Edit the navigation menu`, `Emphasise words in a headline`, `Log in to the website admin`, `Log out of the website admin`, `Update another admin user's details`, `Set a new password for another admin user`, `Replace an image on a page`, `Undo a change using version history`, `Edit the About page`, `HANDOFF.md`, `Delete a product`, `Edit a product`, `Edit a Services page`, `Edit a team member`, `Edit a testimonial`, `Show or hide a home page section`, `Website admin FAQ`, `Upload an image`, `Add a job opening`, `Write and publish a blog article`, `Delete a blog category`, `How saving works`, `What you can and can't edit`, `Add a blog category`, `Add an admin user`, `Change your password`, `Check a change that doesn't show`, `Close a job opening`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `homepage.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10144927536231885 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.0996078431372549 - nodes in this community are weakly interconnected._