# Yhan's Catering Services

This repository contains the official website for **Yhan's Catering Services**, a catering business serving Quezon City and nearby areas. The website gives the business a professional identity on the internet and provides customers with one reliable place to learn about its food, services, packages, and contact information.

It is designed for both potential customers and the Yhan's Catering Services team. Visitors can explore the available catering options before sending an inquiry, while the business can direct people to one organized source instead of repeatedly explaining the same details through messages.

## Why this website exists

Before having a dedicated website, important information can become scattered across social-media posts, photos, and private conversations. Customers may need to ask several basic questions before they can decide whether a catering service is suitable for their event.

This website solves that problem by:

- Giving Yhan's Catering Services a professional and trustworthy online presence.
- Keeping its main services, menu choices, package details, inclusions, and business information in one place.
- Helping customers understand their options before contacting the business.
- Answering common preliminary questions through the information already available on the website.
- Reducing repetitive messages about available food, guest minimums, package inclusions, service areas, and ways to get in touch.
- Making it easier for customers to move from browsing to discussing their event through direct Facebook contact buttons.
- Presenting the business consistently on desktop computers, tablets, and mobile phones.

The website does not replace personal customer service. Final prices, availability, menu changes, quantities, and event arrangements are still discussed directly with Yhan's Catering Services.

## What visitors can find

The website brings together the information customers usually need before making an inquiry:

- Customizable catering-menu choices for a 50-guest package.
- Grazing-table minimum guest count, setup details, and inclusions.
- Breakfast, lunch, and dinner packed-meal choices.
- A categorized food-tray catalog for parties, offices, meetings, seminars, and group events.
- Additional event services and customization guidance.
- The business story, service areas, booking process, contact details, location, business hours, and payment information.

## Website scope

This is an informational marketing website with four main pages and four supporting service pages. The main pages are Home (`/`), Menu (`/packages`), Events (`/events`), and About & Contact (`/about-contact`). The service pages live under `/services/` and link into the original menu. Visitors can save menu preferences and prepare an event inquiry, copy it, or open an email draft or Facebook. These actions do not send a message or confirm a booking. Only menu preferences are stored locally; personal details remain in memory and clear on refresh. The site has no checkout, payment processing, or submission backend.

See [the celebration table redesign handoff](docs/CELEBRATION_TABLE_REDESIGN.md) for the current design, validation evidence, and remaining checks.

The remaining sections below are intended for developers and future maintainers of the website.

## Technology stack

- React 19 with React Router DOM 7
- TypeScript 7 in strict mode
- Vite 8 and Tailwind CSS 4
- Vitest 4, jsdom, and React Testing Library
- Playwright Chromium and `@axe-core/playwright`
- Locally served Inter (400/600) and Cormorant Garamond (600 normal/italic) via Fontsource

Node and npm versions are pinned by `.nvmrc` and `package.json` (`22.19.0` and Node `>=22.12.0`).

## Prerequisites and installation

Install Node.js 22.19.0 (or a compatible Node 22 release) and npm. Then install the locked dependencies:

```powershell
npm ci
npx playwright install chromium
```

The Playwright browser installation is needed for local E2E runs. Review dependency audit findings before applying updates; do not run `npm audit fix --force`.

## Development and production commands

Start the Vite development server:

```powershell
npm run dev
```

Create a production build and preview it locally:

```powershell
npm run build
npm run preview
```

The build uses the existing React Router routes to prerender all eight indexable pages and the 404 into static HTML, then hydrates them in the browser. `src/entry-server.tsx` and `scripts/prerender.mjs` own this step. Vite preview and the existing Vercel rewrites serve each route's HTML for direct visits. JavaScript remains necessary for interactive filtering, lightboxes, and the inquiry builder; contact links and the initial page content remain available without it.

Run the TypeScript check:

```powershell
npm run typecheck
```

## Tests and coverage

Run all Vitest unit/component tests:

```powershell
npm run test
```

Run a focused test file or directory by passing Vitest arguments:

```powershell
npm run test -- src/data/content.test.ts
npm run test -- src/components
```

Run the V8 coverage report. The configured minimums are 75% statements, 65% branches, 75% functions, and 75% lines:

```powershell
npm run test:coverage
```

Install Chromium and run every Playwright test:

```powershell
npx playwright install chromium
npm run test:e2e
```

Useful focused browser runs:

```powershell
npm run test:e2e -- e2e/navigation.spec.ts
npm run test:e2e -- e2e/mobile.spec.ts e2e/accessibility.spec.ts
npm run test:e2e:ui
```

The E2E suite covers direct routes, SPA navigation and history, active navigation, not-found behavior, CTA destinations, mobile behavior, image loading, overflow, browser errors, and serious/critical Axe violations.

## Project structure

```text
docs/                         Source of truth, decisions, progress, and execution plan
reference/                    Supplied logo, mockups, and screenshots
public/                       Favicon and static public files
src/
  app/                        Router and application shell
  assets/                     Official logo and temporary local imagery
  components/layout/           Skip link, header, mobile nav, footer, and layout
  components/sections/         Home, Packages, and About/Contact sections
  components/ui/               Shared buttons, cards, images, icons, and primitives
  data/                        Typed centralized business and page content
  features/                   Event inquiry and saved menu
  hooks/                      Metadata and reduced-motion hooks
  pages/                      Route-level page compositions
  seo/                        Route metadata, JSON-LD, robots, and sitemap helpers
  utils/                      Currency and link utilities
  test/                       Vitest setup and render helpers
e2e/                          Playwright navigation, page, mobile, and accessibility tests
.github/workflows/ci.yml       GitHub Actions validation workflow
```

## Updating centralized content

`docs/CONTENT_SOURCE_OF_TRUTH.md` is the factual authority. Keep page and section components presentational and update the typed data modules instead:

- Business identity, contacts, hours, areas, and payments: `src/data/business.ts`.
- Navigation and approved CTA destinations: `src/data/navigation.ts`.
- Regular packages, grazing packages, inclusions, packed meals, and food trays: `src/data/packages.ts`.
- Event types and service offerings: `src/data/events.ts` and `src/data/services.ts`.
- Booking steps, policy wording, and helpful information: `src/data/booking.ts`.
- Image references and alt text: `src/data/gallery.ts` and `src/data/eventPhotos.ts`.
- Approved customer stories: `src/data/testimonials.ts`.
- Inquiry validation and summary rules: `src/features/inquiry/inquiry.ts`.

After a confirmed business-detail change, update the source-of-truth documentation, the relevant typed module, and its focused tests. Never publish prices. Verify staff inclusions, testimonials, ratings, customer identities, policies, or event claims.

### Updating packages

Edit `src/data/packages.ts` only after the corresponding fact is approved in `docs/CONTENT_SOURCE_OF_TRUTH.md`. Preserve exact menu spelling, package constraints, confirmed inclusions, and the rule that all prices remain unpublished. Update `src/data/content.test.ts` and the relevant page tests when approved content changes.

### Updating photography

Keep the original logo unchanged. Use approved local photographs, produce responsive WebP sizes, and keep image dimensions, descriptions, and alt text in the image registries. The new home features use the supplied event-photo collection. Older asset documentation predates subsequent replacements; confirm provenance before making broader claims about existing catalog photography. Failed images use a neutral unavailable state. Do not import mockups or competitor imagery into production.

## `VITE_SITE_URL`

Development can use the built-in localhost fallback. For production outside Vercel, set an absolute HTTPS origin:

```powershell
$env:VITE_SITE_URL = 'https://www.example.com'
npm run build
```

In local work, place the value in `.env.local` (which is ignored by Git). The build defaults to `https://yhanscatering.online`. Set `VITE_SITE_URL` only to use a different approved HTTPS canonical origin. The build rejects a relative or non-HTTPS origin. The resolved value supplies canonical URLs, Open Graph URLs, JSON-LD, `robots.txt`, and `sitemap.xml`.

## Search and analytics

Run `npm run test:seo` after building. See the [SEO audit](docs/SEO_AUDIT.md), [implementation plan](docs/SEO_IMPLEMENTATION_PLAN.md), and [maintenance guide](docs/SEO_MAINTENANCE.md). The optional GA4 integration stays off until a measurement ID is configured and a visitor opts in.

## Vercel deployment

1. Import the repository into Vercel as a Vite project.
2. Use Node 22.19.0 (or the `.nvmrc` value) and keep the install command `npm ci`.
3. Set the production environment variable `VITE_SITE_URL` to the final HTTPS domain.
4. Use `npm run build` as the build command and `dist` as the output directory.
5. With release authorization, deploy a preview, verify direct refreshes for all four routes, then promote only after the production-origin SEO output and final QA checks pass.

## Existing deployment configuration

- Repository: [`potatsukki/yhans-catering-services`](https://github.com/potatsukki/yhans-catering-services)
- Production branch: `main`
- Vercel project: `potatsukki-7878s-projects / yhans-catering-services`
- Current public site inspected for the redesign: [yhanscatering.online](https://yhanscatering.online).
- Earlier Vercel address recorded by the repository: [yhans-catering-services-eight.vercel.app](https://yhans-catering-services-eight.vercel.app). Current remote environment settings were not reconfigured or independently audited during the redesign.
- Deployment configuration: `npm ci`, `npm run build`, output directory `dist`.

Pushes to `main` deploy through the connected Vercel project. The earlier project under the separate `seans-projects-4f512072` team was retained and is not the production target.

## Pending owner confirmations

Use the source of truth for staffing inclusions, menu lists, supplied photographs, and testimonials. Route quotation requests directly to Yhan’s and use approved wording for business policies. Remaining catalog-photo provenance and device/release checks are listed in the redesign handoff.

## Dependency and lint checks

On 5 September 2026, `npm audit --omit=dev --json` reported zero production dependency advisories for the installed lockfile. Historical findings in `docs/DECISIONS.md` are not the current audit result. Recheck before release; this does not establish server security.

No lint step is configured because a compatible TypeScript 7 linting setup has not been approved.
