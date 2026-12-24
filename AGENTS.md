# Repository Guide for Codex CLI

## Project overview

This is a Next.js 15 App Router site with React 18, TypeScript (strict), Tailwind CSS, and shadcn/ui. Routes live in `src/app`, and view components are in `src/views`. Global styles load from `src/app/globals.css`. Every public route lives in the `src/app/(site)` group and its `layout.tsx`. Dynamic route `params` are promises and must be awaited in pages and metadata functions.

## Key directories and source of truth

- `src/app`: route-level pages, layouts, and metadata.
- `src/views`: route-level view components consumed by app routes.
- `src/components`: reusable UI and layout; `src/components/ui` is the shadcn/ui layer (only components actually in use are kept — add new shadcn components only when something imports them).
- `src/lib`: utilities, analytics, SEO helpers, structured data, date utilities, constants.
- `src/data`: static content (blog posts, events, canonical reviews, FAQs).
- `public`: static assets, redirects, and `lovable-uploads` image folder.

## Local commands

- `npm run dev`: Next.js dev server.
- `npm run build`: production build.
- `npm run start`: serve production build locally.
- `npm run lint`: ESLint on the full repo.
- `npm run typecheck`: `tsc --noEmit`, including test files (also runs in CI).
- `npm run test`: Vitest suite (`*.test.ts` colocated with source). It runs in UTC, like Vercel and CI.
- `npm run images:check`: validates oriented image ratios and shared framing policies.
- `npm run rss:check`: tests the real blog RSS builder (`src/lib/rss.test.ts`).

## Routing and layout

- Routes live in `src/app/(site)`, whose layout mounts `SkipToContent`, `Navbar`, and `Footer` for every page, `/drnjo` included. Do not add a one-off header or a second route group.
- Skip-to-content lives in `src/components/layout/SkipToContent.tsx`. Keep it a sibling of the sticky header (not inside it) so `backdrop-filter` cannot trap the fixed link, and keep it at `z-[90]` above the header and cookie banner.
- All redirects live in `vercel.json`. Legacy paths come first, list both the plain and trailing-slash source, and point at absolute apex URLs so `www` requests also resolve in one hop. The www→apex host rule is last. `src/app/redirects.test.ts` enforces this.
- Google Search Console HTML verification is served through `src/app/api/google-site-verification/` plus a rewrite in `next.config.mjs`, but only for the tokens listed in `src/lib/googleSiteVerification.ts`. Never echo arbitrary `google*.html` names: that lets anyone verify ownership. When a new owner verifies by HTML file, add their token there. There is no middleware.
- Add new routes to `src/lib/routeBreadcrumbs.ts` for breadcrumb data, to `STATIC_ROUTES` in `src/app/sitemap.ts`, and to `public/llms.txt`, then bump the static-route count assertion in `src/app/sitemap.test.ts`.

## Content management

- Blog posts: `src/data/blogPosts.ts` (Markdown-in-strings, optional embedded HTML).
  - Required fields: `id`, `title`, `excerpt`, `category`, `date` (YYYY-MM-DD), `readTime`, `slug`, `author`.
  - Optional fields: `dateModified`, `featuredImage`, `featuredImageAlt`, `featuredImageFit`, `series`, `cta`.
  - Dev-only internal link validation runs via `src/lib/linkValidation.ts`; `/blog/...` links must match slugs.
  - Search titles and descriptions are never truncated in code. If `title` would exceed 60 characters, or `excerpt` would exceed 160, set a hand-written `metaTitle` / `metaDescription`. `src/app/metadata.test.ts` checks every post and every static route for length and stray ellipses.
  - Event CTAs (`cta.eventName`) must set `cta.validThrough` (YYYY-MM-DD, Pacific). Post pages re-render daily and drop expired CTAs. Once an event has happened, also rewrite the body so it no longer sells the event.
  - Raw `<img>` tags in post bodies need `width`/`height` equal to the file's pixel size (tested). The sanitizer adds `loading="lazy"`.
  - IMPORTANT: never import `blogPosts`, `communityImpactPosts`, or `reviews` at runtime from a client component — the full bodies would ship in the JS bundle (`src/lib/clientBoundary.test.ts` enforces this). Map to trimmed props in a server component: `toBlogPostSummary` for listings, `toSeriesPostLink` for series navigation. Review display labels live in `src/data/reviewLabels.ts`.
- Recent photo/video community posts: `src/data/communityImpactPosts.ts` (merged ahead of `blogPosts` in the blog listing, post route, and sitemap). Photo stories need a real `featuredImage` — a gradient-only hero looks like a missing photograph.
- Gallery storytelling set: `src/data/drNjoGallery.ts` plus dimensions in `src/data/galleryImages.ts` (`DRNJO_DIMENSIONS` must have an entry for every gallery id). Files live in `public/lovable-uploads/drnjo-2026/`. Several historical thumbs (`mayflower-trio`, `conference-room-meeting`, `dinner-duo`, `publication-spread`, `blue-print-for-success-flyer`, `black-tie-medal-portrait`) are native ~240–320px; keep `fit: "contain"` so they are not cover-cropped and upscaled. Do not invent higher-resolution replacements unless a true original is supplied. `dugoniGroupPhoto`, `dugoniCollaboration`, `gprResidencyPresentation`, and `uopBoardDinner` point at the same Cloudinary originals the michaelnjodds.com site uses.
  - `drNjoSpeakingAuthorshipImages` and `drNjoLeadershipCommunityImages` render in list order through `PhotoWall` / `PhotoRow` (`src/components/PhotoWall.tsx`): masonry columns or one justified row of complete photos. Tile shape comes from `DRNJO_DIMENSIONS`, so keep those numbers equal to the file. Photos under 400px wide are shown at native size.
  - Photo captions and name bars are not shown on images. Some labels have not matched the photos, so the image stands on its own. Keep accurate `alt` text. Do not reintroduce visible captions, figcaptions, or `PhotoNameOverlay` name bars. `caption` on gallery records and `featuredImageCaption` on blog/community posts are unused inventory — `BlogPostView` and `Gallery` must not render them. ImageGallery JSON-LD must not emit `caption`. `npm run images:check` fails if those UI surfaces show caption text.
  - Both sites (PTI and michaelnjodds.com) carry the same photo set and the same testimonials; when adding a photo or review to one, mirror it to the other.
- Events: `src/data/practiceTransitionSeminar.ts` is the single source of truth for seminar dates and prices; `src/data/events.ts` derives the event-hub records from it. Date utilities are strict and injectable for tests, expired seminars are archived automatically, and `/events` plus the seminar route render on every request.
  - All "today", past/upcoming, and early-bird decisions use Pacific time (`BUSINESS_TIME_ZONE` in `src/lib/dateUtils.ts`), never the server or browser zone. Event JSON-LD emits local wall time with the zone offset (`formatEventDateTime`). Give a `RawEvent` a `timeZone` when the venue is outside Pacific time.
  - `/events` builds its listing on the server (`buildEventListing`); only `EventsListing` (the past-events toggle) is a client component. The seminar page is a server view; `SeminarRegistration` owns the visible `SeminarPricing` and callback form in shared state. It refreshes after hydration, focus/visibility, selection changes, and Pacific midnight (`src/lib/seminarClock.ts`). A stale submit updates the visible quote and requires another reviewed submission. Payloads record `quoted_price`, `quoted_guest_price`, and `early_bird_applied`; form logic lives in `src/lib/seminarRegistration.ts`.
  - The seminar header action is **Reserve** and links to `#register`; other routes retain **Book** / **Book Consultation**. Reservations request a PTI callback; seats are confirmed after payment, and the website does not collect payment. See `docs/registration-preview.md` for terms and remaining follow-ups.
  - Seminar Event JSON-LD comes from `buildSeminarStructuredEvent` only on its unique city/date detail route. `/events` and the seminar hub emit ItemList links, not duplicate Events. Public seminar locations are city-only, including serialized client props; do not restore firm names or street addresses without new client direction.
- Testimonials: canonical reviews dataset in `src/data/reviews.ts` (see `docs/reviews-runbook.md`). Detail pages are `noindex,follow` and not in the sitemap (`REVIEW_DETAIL_PAGES_INDEXED`). No Review/AggregateRating JSON-LD is emitted.
- Amazon reviews: `src/data/amazonReviews.ts`.
- Lead magnet: `/resources/practice-sale-readiness-checklist` (`src/views/PracticeSaleChecklist.tsx`, form in `src/components/resources/`).
- Resources hub: `/resources` (`src/views/Resources.tsx`) links the calculator, checklist, DSO guide, and blog.
- Valuation pillar + calculator: `/resources/how-much-is-my-dental-practice-worth` (`src/views/PracticeWorth.tsx`) embeds the client-side `src/components/resources/PracticeValueCalculator.tsx` (percent-of-collections + earnings-multiple estimate; emits the `calculate_practice_value` analytics event).
- Location / service-area pages: content lives in `src/data/locations.ts` (one entry per state with distinct, sourced market context — never templated doorway copy). The shared renderer is `src/views/locations/LocationView.tsx`; the `/locations` hub is `src/views/Locations.tsx`. These pages describe service areas, not verified PTI offices, so they must not emit `LocalBusiness` office schema. To add a state: add a `LOCATIONS` entry, create `src/app/(site)/locations/<slug>/page.tsx`, and register it in `routeBreadcrumbs.ts` + `sitemap.ts` (+ test count).
- Business contact info: `src/lib/constants.ts` and `SITE_CONTACT_EMAIL` in `src/lib/siteMetadata.ts` — always use these constants, never hardcode emails or phone numbers.

## Blog system behavior

- Listing page: `src/views/Blog.tsx` (client component receiving summaries as props). The route is statically generated; `?search=` deep links are applied after hydration from `window.location.search`.
- Post page: `src/views/BlogPost.tsx` renders Markdown through the allowlist sanitizer in `src/lib/markdown.ts` before `dangerouslySetInnerHTML`.
  - Content is split on blank lines, so avoid extra blank lines inside HTML blocks.
  - Raw HTML is allowlisted; iframes are limited to Instagram embeds. Do not broaden the allowlist without tests and a concrete publishing need.
  - Editorial QA tests reject internal drafting language, body H1s, unsafe HTML, and overlong search metadata.
- Series navigation uses `post.series` and `getSeriesPosts`.
- Related posts are filtered by category and sorted most-recent first.
- Use `formatLocalDate` for display to avoid timezone shifts.

## SEO and structured data

- `src/lib/seo.ts` builds metadata; `src/components/StructuredData.tsx` renders JSON-LD (with `<` escaped).
- `buildTitleTag` appends " | Practice Transitions Institute" or " | PTI" only when the result fits in 65 characters, and never cuts a title.
- The business node is `ProfessionalService` on every page; the Campus Drive address is mailing-only, so do not infer office hours, geo, map, or price range. Declare a page's own type with `pageType` (`ContactPage`, `ImageGallery`, `ProfilePage`, `AboutPage`, `CollectionPage`) instead of emitting a second node for the same URL.
- `noindex` pages still `follow` in production. Sitemap `lastModified` is the date of the last significant content change; bump it in the same commit as the edit.
- `src/lib/structuredData.ts` includes schemas for blog posts, events, contact, and FAQs (`buildFAQSchema`). The `ProfessionalService` schema carries the labeled mailing address and `sameAs`, without guessed office fields.
- Canonical host is controlled by `NEXT_PUBLIC_CANONICAL_SITE_URL` in `src/lib/siteMetadata.ts`.
- `sameAs` profiles come from `NEXT_PUBLIC_SOCIAL_PROFILES` (comma-separated URLs); when unset it defaults to the founder's official site. Set it in Vercel to add the Google Business Profile, LinkedIn, etc. without a code change.
- FAQ pages/sections export a plain `{ question, answer }[]` array from the view and pass `buildFAQSchema(...)` into `buildPageJsonLd({ structuredData })` (see `/services/selling`, `/resources/how-much-is-my-dental-practice-worth`).
- No `SearchAction` is emitted (Google retired the sitelinks search box).

## Analytics

- `AnalyticsProviders` is mounted once from the root layout. Google Analytics loads unless declined, with Consent Mode v2 denying analytics storage by default in the EEA/UK/CH and granting it elsewhere. Advertising consent stays denied. Hotjar and Vercel Analytics require explicit acceptance. All providers remain limited to the canonical production host. (`isCanonicalProductionHost`); privacy choices can be reset from the footer.
- Form honeypots use neutral ids/labels ("Leave this field blank"), never "company", "url", or similar autofill targets. A filled honeypot is sent to Formspree as `_gotcha` (Formspree files it as spam) and is not tracked as a lead.
- Custom events in `src/lib/analytics.ts` (lead generation, blog views, CTAs, series navigation).

## Styling and UI conventions

- Tailwind is primary; extend tokens in `tailwind.config.ts` (primary is `#06437A`).
- Global styles and utilities live in `src/app/globals.css` under Tailwind layers.
- Common layout helpers: `Section`, `SectionTitle`, `SectionSubtitle`.
- Fonts are loaded via `next/font` (Inter and Montserrat) in `src/app/layout.tsx`.
- Primary controls (buttons, inputs, checkboxes, footer links, lightbox controls, breadcrumbs) stay at least 44px tall. Long labels wrap on extra-small screens instead of overflowing.
- `Navbar` and `Footer` are `print:hidden`; keep printable pages (e.g., the checklist) working when adding chrome.
- `Navbar` desktop submenus and the mobile drawer must remain keyboard-operable, Escape-dismissable, and absent from the accessibility tree while closed (`hidden` + `inert`, not an off-screen `translate` that forces `overflow-x: clip` and clips the Services menu).
- Desktop primary links wait until `xl` (1280px). Below that, use the hamburger. Keep **Book** in the header on the smallest phones (`Book` label under `sm`, `Book Consultation` from `sm` up). Show the header phone number from `xl`. Drop the wordmark only on the tight `xl`–`2xl` row so links, phone, and Book fit.
- The sticky header is `z-[80]` so the open mobile drawer covers the cookie banner (`z-[70]`). Measure the live header into `--pti-header-height` (`src/components/layout/nav.ts`) and size the drawer with that variable. Do not put `overflow-x: clip` on the header.
- Cookie consent (`src/lib/consent.ts`) must not steal focus on first visit. Page padding tracks `--cookie-banner-space` so the banner cannot cover footer CTAs.
- `ScrollReveal` is progressive enhancement: content must remain visible if observer or animation support fails, and reduced-motion users should not receive reveal motion.
- Use the `@` alias for `src` imports.

## Assets

- Use `/lovable-uploads/...` for local assets in `public/lovable-uploads`.
- Panel of Experts dinner photos: `public/lovable-uploads/drnjo-2026/panel-dinner-group.webp`, `IMG_4923.webp`, `panel-dinner-table.webp` (1600×2133 WebP from the original iPhone JPEGs).
- September 2026 photo set (converted with ffmpeg/libwebp at quality 82, long edge ≤1600px, EXIF orientation applied): `sf-seminar-jul-2026-*` (July 2026 San Francisco seminar), `dugoni-symposium-2023-*`, `dugoni-business-club-*`, `dugoni-alumni-gala-table`, `backstage-retreat-2026-book-signing`, `backstage-disney-world-2026`, `backstage-launch-pod-dallas-2026`, `found-book-launch-anissa-broussard`, `handbook-second-edition-cover` (the second-edition launch graphic; the "Coming Soon" ribbon was removed after the Nov 17, 2026 release), and `dental-lifestyles-summer-2026-*` (magazine cover + pages 25–26 of the Dr. Glenn Vo feature).
- Second edition of the handbook: `/resources/second-book` (`src/views/SecondBook.tsx`) describes the expanded second edition (same title/subtitle, foreword by Dr. Glenn Vo, new advisor material and appendices). Kindle: published November 17, 2026 (ASIN B0HRL1C1LZ, 273 pages, edited by Catrise Austin; verified on Amazon November 20, 2026). Paperback: ASIN 0998174432, ISBN-13 9780998174433, published November 10, 2026, 279 pages, publisher Celebrity Branding LLC (verified on Amazon December 10, 2026). It reached #1 Best Seller in Dentistry on Amazon on November 18. Say it "reached" #1, not that it "is" #1. URLs and dates live in `src/lib/constants.ts`; both editions' Book JSON-LD lives in `src/lib/handbookSchema.ts` with stable @ids, and the second edition emits `workExample` nodes for EBook and Paperback. Never reuse the first-edition destination (ISBN 1627878718) as a Second Edition purchase link, and do not emit Offer/price in schema. `/resources` shows the second-edition announcement graphic above the tools grid (no final cover file has been supplied yet). `/books` shows both covers and first-edition info.
- Dr. Njo's headshot has one source, `src/data/drNjoHeadshot.ts` (December 2026 photo). Do not reuse the earlier headshot files.
- Handbook videos: `/books` and `/resources/second-book` lead with Dr. Njo's personal Second Edition video (`HANDBOOK_PERSONAL_VIDEO`, poster `?v=2`, the only `VideoObject`), followed by the recut 31s trailer (`SECOND_EDITION_TRAILER`), whose opening keeps the book cover on screen. Do not restore the original cut (`dental-practice-transitions-handbook-trailer*`) or its posters. The homepage `#handbook` section also features the Second Edition with the badge. Second Edition cover art carries `BestSellerBadge` ("Reached #1 in Dentistry" on covers; "#1 Best Seller in Dentistry" as the linked hero/title badge to the Kindle listing). Cover pills sit in flow directly ABOVE the art, never overlaid (the cover title band is only ~5% tall); never put a badge on the first edition. `src/data/bestSellerBadge.test.ts` pins every host.
- Industry-leaders reel stays an Instagram embed; the blog hero uses a saved poster at `public/lovable-uploads/drnjo-2026/industry-leaders-reel-poster.webp`. Do not hotlink Instagram CDN URLs (they expire).
- Remote images must be on PTI's Cloudinary account (`res.cloudinary.com/dhqpqfw6w/**` in `next.config.mjs`); include meaningful `alt` text.
- `featuredImageFit` supports `"cover"` or `"contain"` for blog posts.
- Frame featured images from the file, not from a generic crop. `src/lib/featuredImage.ts` classifies `portrait`, `square`, or `landscape` from `featuredImageAspect` and pixel size (including a known-size map for the Dugoni flyer and the Attitude graphic). Portrait and square heroes use intrinsic width/height. Untagged images fail safe to full-frame rendering; a landscape may use `cover` only when its crop is explicitly declared and reviewed.
- Portrait community graphics set `featuredImageAspect: "portrait"` plus the file's `featuredImageWidth` / `featuredImageHeight` so listing cards, the homepage Latest Update, and post heroes use that intrinsic frame. Vertical recaps that need this include the Board of Regents graphic, Roseville collage, Bill/Mikki porch, Beyond the Chair flyer, Panel of Experts dinner photos, and the Dugoni Lunch & Learn flyer.
- Dr. Njo storytelling photos in `src/data/drNjoGallery.ts` must use an `aspect` that matches the file (`landscape` 4:3, `tall` 3:4, `story` 148:320 for the medal portrait). `PhotoWall` and `PhotoRow` size tiles from the real pixel dimensions, so a wrong entry shows as distortion.
- Editorial and featured images default to full-frame rendering. Use `cover` only for a reviewed avatar, decorative background, or asset whose declared frame matches the displayed source ratio.
- `next.config.mjs` caches optimized images for 31 days per URL. When an image's pixels change, give the file a new name.
- Page order: `TransitionStories` and `TransitionReadingPaths` come before the closing CTA, so the CTA is the last thing above the footer. Pass `showAllLink={false}` on `/case-studies`.
- Post category labels go through `topicLabel` (`src/lib/blogTopics.ts`) so badges match the blog filters.
- `npm run images:check` verifies oriented gallery ratios and prevents responsive or interaction-driven recropping.
- Always render post dates with `formatLocalDate`. Never print the raw `YYYY-MM-DD` string in UI.

## Build and deployment notes

- The build defines `NEXT_PUBLIC_BUILD_TIMESTAMP` in `next.config.mjs`.
- Sitemap and robots are generated by `src/app/sitemap.ts` and `src/app/robots.ts`.
- Security headers are defined in `next.config.mjs`; the `www` → apex redirect and legacy redirects are defined only in `vercel.json`.
- The linked Vercel project is `pti` on GitHub `enzo-prism/pti`; the canonical production host is `https://practicetransitionsinstitute.com`.

## Coding style and naming

- TypeScript only; 2-space indentation; functional components.
- PascalCase component filenames; hooks start with `use`.
- Prefer `cn` for class merging and shadcn patterns for variants.

## Testing and verification

- Vitest suite lives next to source files (`*.test.ts`); run with `npm run test`.
- Image-framing guard: `npm run images:check`.
- Navbar helpers and active-path matching live in `src/components/layout/nav.ts` with tests in `src/components/layout/Navbar.test.ts`.
- The sitemap test asserts the static-route count — update it when adding routes. `public/llms.txt` must link every indexed static route (tested).
- For UI changes, manually verify key routes: `/`, `/blog`, `/blog/:slug`, `/gallery`, `/drnjo`, `/events`, `/contact`. Confirm photos have no caption or name-bar text under the image.
- For header changes, check 390px (Book + hamburger), 1024px (hamburger, no clipped links), 1280px (full nav + phone + Services hover/keyboard), and `/drnjo` (same Navbar). Confirm the open drawer sits above the cookie banner and that skip-to-content appears over the iPhone safe area.

## Commit and PR guidelines

- Commit messages: short, imperative (e.g., "Fix blog post runtime error").
- PRs should describe user-facing changes and list verification steps.

## Current service architecture

- `/services/buying` owns acquisition-advisory intent; keep it distinct from associate buy-ins.
- Core service pages use `EngagementDetails` to explain deliverables, typical timing, roles, fees, representation/conflicts, and attorney/CPA coordination.
- PTI owns detailed transition-service and transaction-proof search intent. Dr. Njo's personal site owns his full biography, education/speaking authority, and non-transactional Dental Strategies guidance.

SEO/AEO release details and verification: [`docs/seo-aeo-release-2026-11-06.md`](docs/seo-aeo-release-2026-11-06.md).
