# Practice Transitions Institute Website

PTI's marketing site is a Next.js App Router application that showcases services, success stories, events, and long-form resources for dentists preparing for major career transitions. The project is typed end-to-end with TypeScript, styled with Tailwind CSS and shadcn/ui primitives, and rendered server-first for SEO.

## Device UX

The public site is built to stay usable on phone, tablet, and desktop without clipped chrome or covered CTAs.

- Cookie banner does not steal focus or jump first-time visitors to the bottom of the page. Page padding tracks `--cookie-banner-space` from the live banner height so it cannot cover CTAs or footer links.
- Sticky header respects iPhone safe areas (`env(safe-area-inset-top)`). Full desktop nav waits until 1280px (`xl`) so 1024–1279 layouts get a hamburger instead of clipped links. The primary action stays in the header on the smallest phones: **Reserve** on the seminar registration route, **Book** elsewhere. The header phone number appears from 1280px. The wordmark hides on the tight `xl` row so links, phone, and the action fit, then returns at `2xl`.
- The Services menu opens on hover and keyboard, closes on Escape or pointer-down outside, and is not clipped by the header. The mobile drawer is `hidden` while closed, sized with `--pti-header-height`, traps Tab (including the close control), and sits above the cookie banner (`header z-[80]`, banner `z-[70]`).
- `/drnjo` uses the same `Navbar` as the rest of the site. Skip-to-content is a layout sibling of the header (`src/components/layout/SkipToContent.tsx`) so it is not trapped by the header’s backdrop blur.
- Buttons, inputs, checkboxes, footer links, gallery lightbox controls, and breadcrumbs meet a 44px tap target. Long labels wrap on small screens instead of overflowing.
- Interior pages no longer keep leftover `pt-24`/`pt-32` spacing from an older fixed header, so content starts closer to the nav on phones.
- The homepage hero is content-sized on mobile instead of a full-screen band that hid CTAs under the cookie banner.
- Event call and email actions use real `tel:` / `mailto:` links instead of `window.open`, which fails on many phones.
- Gallery lightbox controls stay 44px and sit outside the photo so arrows no longer cover faces.

## Tech Stack

- Next.js 15 App Router with React 18
- TypeScript with strict configuration
- Tailwind CSS design system (tokens in `tailwind.config.ts`) and custom globals in `src/app/globals.css`
- shadcn/ui component primitives backed by Radix UI

## Getting Started

1. Install Node.js 24.x (use `nvm` or a similar version manager). This matches the linked Vercel project runtime.
2. Install dependencies: `npm install`
3. Launch the dev server: `npm run dev`

Common scripts:

| Command                | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Start Next.js in development mode                           |
| `npm run build`        | Create production build in `.next/`                         |
| `npm run start`        | Serve the production build locally                          |
| `npm run lint`         | Run ESLint using the repo's TypeScript-aware config         |
| `npm run typecheck`    | Run `tsc --noEmit` over the app and tests                   |
| `npm run test`         | Run the Vitest suite (`*.test.ts` colocated with source)    |
| `npm run images:check` | Verify source ratios and prevent unmanaged responsive crops |
| `npm run rss:check`    | Test the real blog RSS builder                              |

## Project Structure

```
src/
  app/              # Next.js routes, layouts, metadata, sitemap/robots
  components/       # Reusable UI (shadcn wrappers, layout building blocks)
  data/             # Structured content for blogs, events, canonical reviews, updates
  lib/              # Utilities, constants, SEO helpers, analytics
  views/            # Route-level view components consumed by app routes
public/             # Static assets served as-is
```

Routes live in `src/app/(site)`, whose layout mounts `SkipToContent`, `Navbar`, and `Footer` for every page. SEO metadata and JSON-LD are set per route using `src/lib/seo.ts` and `src/components/StructuredData.tsx`.

## Managing Site Content

- **Canonical reviews dataset**: Managed in `src/data/reviews.ts` and consumed by `/testimonials`, `/testimonials/[slug]`, and homepage/service/event entry points. Detail pages are `noindex,follow` and stay out of the sitemap because their quotes already appear in full on `/testimonials` and on michaelnjodds.com. No review JSON-LD is emitted: Google does not show stars for self-serving or republished reviews.
  - Keep `id` and `slug` stable once published.
  - Keep `quote` source-exact.
  - Use `displayAuthorName` for UI presentation and `sourceAuthorName` for metadata fidelity.
  - Use `featuredSlots` for cards on home/services/events.
- **Testimonials route**:
  - Directory: `src/app/(site)/testimonials/page.tsx` + `src/views/Testimonials.tsx`
  - Detail pages: `src/app/(site)/testimonials/[slug]/page.tsx`
  - The UI intentionally does not render review-time labels.
- **Amazon source records**: Raw Amazon review data remains in `src/data/amazonReviews.ts` for recommendation surfaces that still use `BookReviewCard`.
- **Events hub**: `src/data/events.ts` contains non-seminar event records and derives seminar entries from the canonical schedule.
- **Seminar schedule**: Update `src/data/practiceTransitionSeminar.ts`; it is the single source of truth used by the events hub, seminar detail/registration form, pricing state, and Event JSON-LD. Expired dates are removed from current registration automatically. Dates, the early-bird deadline, and Event times are evaluated in Pacific time regardless of where the server or visitor is.
- **Seminar registration**: The compact callback form and direct-call actions use the existing Formspree workflow. `SeminarRegistration` shares the visible quote with `SeminarPricing`, refreshes at Pacific midnight and on focus/selection, and blocks a stale quote until the visitor reviews the update. The 2027 rates are $247 through December 31, 2026 Pacific, $397 from January 1, and $197 per additional attendee. The website requests a callback; PTI confirms seats after payment. Both event routes render on request. See `docs/registration-preview.md` for scope, verification, and follow-ups.
- **Blog posts**: Authored as Markdown-in-strings inside `src/data/blogPosts.ts`. Each post includes metadata for slugs, gradients, and series links, plus an optional `dateModified` for substantive updates. The homepage displays the most recent blog post automatically. Long titles or excerpts need a hand-written `metaTitle` (≤60) / `metaDescription` (≤160); nothing is truncated in code. Event CTAs set `cta.validThrough` so they expire the day after the event.
- **Community impact posts**: Recent photo/video updates live in `src/data/communityImpactPosts.ts` and are merged ahead of `blogPosts`. Photo posts should include a `featuredImage` so the hero is not a CSS gradient. Vertical graphics set `featuredImageAspect: "portrait"` (or `"square"`) and the real pixel size so the homepage Latest Update, blog cards, and post heroes do not letterbox them inside a landscape crop. `src/lib/featuredImage.ts` also maps known files such as `/lovable-uploads/flyer-photo.webp`. Dates render through `formatLocalDate` — never the raw ISO string.
  - Client components must never import `blogPosts` directly (the full markdown bodies would ship in the JS bundle). Listing surfaces receive `BlogPostSummary[]` props mapped via `toBlogPostSummary` in a server page — see `src/app/(site)/blog/page.tsx`.
- **Lead magnet**: `/resources/practice-sale-readiness-checklist` (`src/views/PracticeSaleChecklist.tsx`) is a printable checklist with a Formspree email-capture form (`src/components/resources/ChecklistSignupForm.tsx`).
- **Buying a practice**: `/services/buying` is the dedicated acquisition-advisory route. Associate buy-ins remain under `/services/associateships`.
- **Services page media**: `/services` is rendered by `src/views/Services.tsx`. Its overview uses the authentic 1800×1200 workshop photo at `/lovable-uploads/drnjo-2026/san-mateo-symposium-workshop.jpg`; its “Our Process” section uses the 1672×941 illustrative planning photo at `/lovable-uploads/services-transition-planning-hd.webp`.
  - Each frame matches its source ratio and uses full-frame rendering, so faces, hands, and planning materials stay visible at every responsive width.
- **Image framing policy**: editorial photos and untagged featured images preserve the complete source by default. `cover` is reserved for reviewed avatars, decorative backgrounds, and exact-ratio focal crops. Homepage gallery tiles render at intrinsic ratios, and hover effects must not zoom-crop faces.
  - Alt text must describe the visible activity accurately. The process image is illustrative and must not identify its subjects as PTI clients or team members.
- **Dr. Njo photo gallery**: `src/data/drNjoGallery.ts` is the curated storytelling set (Speaking & Authorship, Leadership & Community, Relationships) used by `/drnjo`, `/about`, `/events`, and the homepage; `src/data/galleryImages.ts` adds team/education photos and intrinsic dimensions for `/gallery`. Photos stand alone: do not render captions, figcaptions, or name bars. `caption` / `featuredImageCaption` fields in data files are unused inventory. Keep accurate `alt` text. `npm run images:check` fails if captions return to the UI. The same photos and the same testimonials are published on michaelnjodds.com — mirror additions to both sites.
- **Second edition of the handbook**: `/resources/second-book` (`src/views/SecondBook.tsx`) presents the forthcoming expanded second edition of *Dental Practice Transitions Handbook* (foreword by Dr. Glenn Vo). The Coming Soon pictorial also appears above the tools grid on `/resources`. No release date is published.
- **Resources hub & valuation calculator**: `/resources` (`src/views/Resources.tsx`) indexes the free tools. `/resources/how-much-is-my-dental-practice-worth` (`src/views/PracticeWorth.tsx`) is the valuation pillar page and embeds the interactive `PracticeValueCalculator` (`src/components/resources/`).
- **Location pages**: State service-area content is data-driven in `src/data/locations.ts`, rendered by `src/views/locations/LocationView.tsx`, with a `/locations` hub (`src/views/Locations.tsx`). Keep each state's copy genuinely distinct — these are not templated doorway pages. Adding a state requires a `LOCATIONS` entry, a route under `src/app/(site)/locations/`, and registration in `routeBreadcrumbs.ts` + `sitemap.ts` (and the sitemap test count).
- **Global contact info**: Shared constants like phone numbers live in `src/lib/constants.ts`; the business email is `SITE_CONTACT_EMAIL` in `src/lib/siteMetadata.ts`. Update here to propagate across components.

When editing long-form strings (blog posts, testimonials), preserve existing formatting such as Markdown headers and paragraph breaks to keep rendering consistent.

## UI Conventions

- Tailwind utility classes are preferred; extend design tokens in `tailwind.config.ts` when adding new colors or spacing.
- shadcn/ui components are exported from `src/components/ui`; co-locate any custom variants or wrappers alongside them.
- Animations rely on utility classes defined under `@layer components` in `src/app/globals.css`.
- Site chrome: `Navbar` (`src/components/layout/Navbar.tsx`) plus helpers in `nav.ts`. Do not add `overflow-x: clip` on the sticky header — it clips the Services dropdown. Desktop nav starts at `xl`; keep Book visible on phones.

## SEO and Analytics

- Per-page metadata is generated with `buildPageMetadata` in `src/lib/seo.ts`. Titles get a brand suffix only when it fits and are never cut; `src/app/metadata.test.ts` checks every route and post.
- JSON-LD is rendered with `StructuredData` from `src/components/StructuredData.tsx`.
- The business node is `ProfessionalService` on every page. Routes declare their own page type (`ContactPage`, `ImageGallery`, `ProfilePage`, …) through `buildPageJsonLd({ pageType })`.
- Google Analytics 4 helpers live in `src/lib/analytics.ts`. Configure `NEXT_PUBLIC_GA_MEASUREMENT_ID` for the GA4 stream (legacy fallback ID remains during migration), and `NEXT_PUBLIC_HOTJAR_ID` optionally for Hotjar.
- Google Analytics loads unless declined, with Consent Mode v2 denying analytics storage by default in the EEA/UK/CH and granting it elsewhere. Advertising consent stays denied. Hotjar and Vercel Analytics require explicit acceptance. All providers remain limited to the canonical production host. The single root `AnalyticsProviders` mount coordinates providers. Visitors can reset the saved choice from the footer.
- Lead-focused key events emitted by the app include `generate_lead`, `book_consultation_click`, and `phone_call_click`.
- Sitemap and robots are generated at runtime by `src/app/sitemap.ts` and `src/app/robots.ts`.
- Social profiles (schema `sameAs`): set `NEXT_PUBLIC_SOCIAL_PROFILES` to a comma-separated list of profile URLs (Google Business Profile, LinkedIn, Facebook, YouTube). When unset, it defaults to the founder's official site so at least one verified identity link is emitted.
- FAQ rich results: pages/sections expose a `{ question, answer }[]` array and pass `buildFAQSchema(...)` through `buildPageJsonLd`. Business structured data labels the postal address as a mailing address and does not infer a customer-facing office, coordinates, opening hours, map, or price range.

## Deployment

The canonical production source is GitHub [`enzo-prism/pti`](https://github.com/enzo-prism/pti). A push to `main` deploys the linked Vercel project `pti` to `https://practicetransitionsinstitute.com`.

- **Build command**: `npm run build`
- **Output directory**: `.next/`
- **Redirects**: All redirects are defined in `vercel.json`. Legacy paths come first and point at absolute apex URLs (both plain and trailing-slash sources), followed by separate www rules for the homepage and all other paths. Each redirect takes one hop.
- **Security**: HSTS, content-type, framing, referrer, permissions, and opener policies are defined in `next.config.mjs`.
- **Search Console**: HTML verification files are rewritten in `next.config.mjs` to `src/app/api/google-site-verification/`, which answers only for the tokens listed in `src/lib/googleSiteVerification.ts`. Do not drop that rewrite during chrome or UX work, and add a new owner's token there rather than loosening the match.
- **Production host**: `https://practicetransitionsinstitute.com` (`www` permanently redirects to apex).
- **IndexNow**: after a production deploy that changes content, run `npm run indexnow` (all sitemap URLs) or `npm run indexnow -- /path …` to notify Bing and other IndexNow engines (Bing results also feed Copilot and ChatGPT search). The key file `public/0699c286c5a8c9e46da789abc5f9b200.txt` must stay deployed; the script refuses to submit until it is live.

Before production, run:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run rss:check
```

See `docs/deployment-runbook.md` for release and live-smoke procedures.

## Dev / client preview workflow

A long-lived public preview lives at [https://dev.practicetransitionsinstitute.com](https://dev.practicetransitionsinstitute.com). It is a **separate Vercel project** that deploys the `dev` branch with `NEXT_PUBLIC_SITE_ENV=dev`. The production project (`pti` on `main`) must leave that variable unset or set to `production` so live behavior stays unchanged.

Do not point `NEXT_PUBLIC_CANONICAL_SITE_URL` at the preview host. Canonical URLs, `metadataBase`, and Open Graph URLs always stay on `https://practicetransitionsinstitute.com`.

When `NEXT_PUBLIC_SITE_ENV=dev`:

- Every response sends `X-Robots-Tag: noindex, nofollow`. Pages emit matching robots metadata. `robots.txt` is `Disallow: /` with no sitemap reference.
- GA4 (`gtag`), Hotjar, and Vercel Analytics do not load. There is no GTM container or Meta Pixel in this codebase; the same preview gate covers `AnalyticsProviders` so new providers cannot load on the preview host by default.
- Contact, checklist, and seminar Formspree submissions short-circuit to a success state with “Preview site: this form isn't sent.” Native form actions omit Formspree. There are no lead-sending API routes today; `submitLeadForm` is the shared choke point and refuses to POST on preview.
- A fixed “Preview site, not live” pill links to the production site.
- Responses include `x-vercel-skip-toolbar: 1`. Also turn the Vercel toolbar off in that project’s settings if it still appears.

**How work moves:**

1. Open feature PRs against `dev`, or merge approved work into `dev`.
2. Clients review at [https://dev.practicetransitionsinstitute.com](https://dev.practicetransitionsinstitute.com).
3. To promote, open a PR from `dev` to `main` (or merge the already-approved feature PR to `main`). Production deploys from `main` as today.

## Coding Standards

- TypeScript is required for production code, with 2-space indentation enforced by ESLint and the repo configuration.
- Run `npm run lint` before opening a PR to catch style or typing issues.
- Favor functional React components and descriptive, PascalCase file names for exported components (e.g., `HeroSection.tsx`).

## Additional Runbooks

- `docs/ga4-runbook.md`: GA4 implementation and validation.
- `docs/reviews-runbook.md`: canonical reviews dataset, routing, metadata, and QA workflow.
- `docs/implementation-map.md`: current routing, events, analytics, editorial, service, and cross-site architecture.
- `docs/deployment-runbook.md`: main-branch release, Vercel production deployment, and live verification.
- `docs/registration-preview.md`: October 2026 seminar registration changes, canonical pricing, callback flow, and open follow-ups.

SEO/AEO release details and verification: [`docs/seo-aeo-release-2026-11-06.md`](docs/seo-aeo-release-2026-11-06.md).
