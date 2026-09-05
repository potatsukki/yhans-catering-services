# The celebration table

## Direction and scope

Redesign on `codex/celebration-table-redesign`, preserving React 19, TypeScript 7, Vite 8, Tailwind 4, four public routes, menu data and direct contact channels. Starting working tree was clean. Skills read: `C:/Users/Sean John Camara/.codex/skills/build-awwwards-quality-sites/SKILL.md`, `editorial-service-booking/SKILL.md`, and `playwright/SKILL.md` under the same skills directory.

Visual thesis: a Filipino celebration told as a welcoming hospitality editorial. The original yellow logo sits on uncluttered ivory. Cormorant Garamond supplies expressive display type; Inter supplies readable operational content. Burgundy actions, cocoa text, quiet gold rules, intentional rectangular photography, and a 1320px content grid form the shared system. Home progresses from a strong photograph and clear inquiry action to service distinctions, food, genuine event evidence, inquiry guidance, customer stories, and a closing invitation.

Use existing supplied media; no competitor or newly generated replacements. Older asset documentation predates later image replacements, so separately record unresolved provenance. Native scrolling takes precedence over the skill's smooth-scroll suggestion, per the explicit brief. The final build uses brief CSS control/panel transitions with reduced-motion support. The tested optional GSAP introduction was removed to avoid extra script work and image repainting. No WebGL, cursor effects, pinned sections, or recurring decorative animation.

## Implementation plan

1. Capture baseline production screenshots and a mobile performance baseline; inspect the live site and three relevant competitors.
2. Rebuild shared brand presentation and all page openings, improve home composition and secondary-page layouts.
3. Unify inquiry context, allow tentative details, stop storing personal information, correct the conflicting inquiry email, and fix keyboard/mobile behavior.
4. Run three visual/usability/polish passes, required widths, production build, existing automated checks and new inquiry regression checks.
5. Measure three Lighthouse runs for each route/device, report medians and ranges, and leave a reviewable local build without deploying.

## Content conflicts found during discovery

- `MenuDraft.tsx` addresses email to `camara.sean13@gmail.com`; approved source and visible business contacts use `marianne03natanawan@gmail.com`. Redesign uses the approved business address.
- Older README and asset inventory describe placeholder-only photos and outdated pricing. Current source-of-truth explicitly confirms ₱600 regular / ₱1,000 combined catering + grazing per guest, waiters/waitresses, and owner-approved testimonials. Keep current approved facts; do not infer further policies.
- No submission endpoint exists. The form prepares a copyable summary and opens the customer's email or Facebook app. Neither action claims delivery or booking confirmation.

## Research and baseline

Inspected the rendered public home at [yhanscatering.online](https://yhanscatering.online) and the original local production build. The old experience had a loading screen, more repeated framed modules, decorative display treatment competing with the business logo, a long menu inquiry implementation, and personal inquiry details retained in local storage. A single exploratory local mobile Lighthouse baseline measured Performance 66, Accessibility 100, Best Practices 100, SEO 100, LCP approximately 16 seconds and CLS 0.178. This is one baseline run, not a statistically matched before/after performance comparison.

Bounded desktop and narrow-viewport reference review on 5 September 2026:

| Reference | Observed presentation and useful principle | Limits and opportunity for Yhan's |
| --- | --- | --- |
| [Verleo Food Trays](https://www.verleofoodtrays.com/menu), comparable food-tray segment | Category headings, actual dish names, tray sizes, guest ranges, and adjacent peso prices make comparisons practical. Food occupies generous rectangular areas. | The captured narrow viewport clipped navigation and some text. Images were blurred during the captured loading state. No formal performance or accessibility audit was run. Use clear sizes/prices, responsive reflow, search, and an inquiry summary. |
| [Hizon's Catering](https://www.hizonscatering.com), event/premium benchmark | Large food/event presentation, emphatic type, service navigation, and explicit venue/experience statements make its offer recognizable. A contact announcement provides another inquiry entrance. | Its venue and experience claims belong to that business. The captured narrow viewport clipped portions of the opening; this is a capture observation, not a claim about every real device. Keep Yhan's first screen shorter, with its own verified facts and an early inquiry action. |
| [Josiah's Catering](https://josiahcatering.com/), hospitality benchmark | Restrained navigation, a large brand-led opening, and a simple “Learn more” action demonstrate the value of visual restraint. A menu icon appeared in the narrow capture. | The captured hero was a muted/dark media state, so food detail and load completion could not be judged conclusively. Make Yhan's service/location and food immediately visible without waiting for media. |

Research was qualitative. Competitor keyboard/screen-reader conformance, mobile hardware behavior, performance scores, and complete inquiry funnels were not measured. No competitor assets, code, reviews, or claims were reused. The concrete opportunities were clearer menu decisions, visible direct contact, genuine food/event evidence, and fewer required inquiry details. Research screenshots are under `output/playwright/research-{verleo,hizons,josiahs}-{desktop,mobile}.png`.

Consulted [Google's LocalBusiness structured-data documentation](https://developers.google.com/search/docs/appearance/structured-data/local-business). Preserved factual business markup, corrected the verified Facebook URL, and removed the extra home-page JSON-LD instance. No ratings, new opening hours, or invented locations were added.

## Implemented

- A shared ivory, cocoa, burgundy, and restrained gold system around the original logo. Four redesigned page openings, intentional responsive crops, a new home narrative, service distinctions, real event imagery, approved testimonials, practical inquiry guidance, and consistent closing/contact areas.
- All existing menu categories and options remain: 30 catering dishes, 39 food-tray dishes, 17 packed-meal choices, and 22 grazing inclusions. Search/category choices survive service and route changes within the visit; active filters have a clear reset and recoverable empty result.
- One reusable inquiry form in both the menu dialog and contact page. Menu preferences and quantities survive navigation. Name and one contact channel are required; date, guest count, city/venue, and other event details can remain tentative. Validation retains values, explains errors, focuses the first invalid field, and handles dates using Asia/Manila.
- Copyable event summary, a draft addressed to the approved email, and a separate verified Facebook link. Success describes copying only. Clipboard failure offers manual selection/copying. No submission endpoint, checkout, booking confirmation, or real lead was created.
- Personal details remain in memory and clear on refresh. Legacy personal-data storage is removed. Only menu preferences and meal quantities are persisted; inaccessible or malformed local storage does not break browsing.
- Keyboard containment, Escape handling, and focus restoration in mobile navigation, the menu dialog, and the image lightbox. Map content loads only after the visitor chooses it. Failed media has a neutral fallback.
- Build-time prerendering through the existing React Router/Vite architecture, with hydration and route-correct HTML on direct visits. Removed the full-screen loading experience. Four local font files, responsive eager hero images, lazy lower-page photos, and a 6.3 KB favicon made from the existing artwork. The original brand asset remains unchanged.

## Files and content maintenance

The shared visual rules live in `src/styles/index.css`; layout/navigation primitives are in `src/components/layout/` and `src/components/ui/`. Home sections are in `src/components/sections/home/`; the contact inquiry section is in `src/components/sections/about/InquirySection.tsx`. `src/features/inquiry/` owns state, validation, summaries, and the shared form. `MenuDraft.tsx` composes the menu controls/dialog around that shared implementation. `src/app/routes.tsx`, `src/entry-server.tsx`, `scripts/prerender.mjs`, `src/main.tsx`, and `vite.config.ts` own prerendering and hydration.

Change business details in `src/data/business.ts`, rates/inclusions/catalogs in `src/data/packages.ts`, service and event details in `src/data/services.ts` and `src/data/events.ts`, approved quotes in `src/data/testimonials.ts`, and booking wording in `src/data/booking.ts`. Keep `docs/CONTENT_SOURCE_OF_TRUTH.md` aligned with owner approvals. Image URLs, dimensions, crops, and alt text belong in the existing image registries (`gallery.ts` / `eventPhotos.ts`). Review the existing static JSON-LD in `index.html` and its typed counterpart when business facts change. No dependency versions or lockfile were changed.

## Three completed review passes

1. **Composition and brand:** reviewed the rendered desktop/mobile openings and page sequences; replaced the old hero treatment with editorial type and one clear food image, established the logo's breathing room, differentiated home sections, and brought the secondary openings into the same system.
2. **Customer usability:** exercised category/search controls, menu selections, tentative details, validation, clipboard recovery, contact destinations, mobile menu and lightbox. Unified inquiry state, corrected the recipient email, added reusable contact-page inquiry, and fixed labels/focus and storage behavior.
3. **Production polish:** checked all four routes at 320, 360, 390, 430, 768, 1024, and 1440 px, captured loaded lower-page images, corrected direct-route hydration, added static content, optimized the oversized favicon, removed the introductory image motion, and retained menu filters across navigation.

## Verification

| Actual command/check | Result |
| --- | --- |
| `npm run build` | Passed TypeScript check, Vite production bundling, and prerendering of all four routes. |
| `npm run test -- --maxWorkers=2` | 78 tests passed across 21 files. An earlier concurrent full-unit/browser/audit run hit test timeouts under load; the isolated run passed without increasing timeouts. |
| `npm run test:coverage -- --maxWorkers=2` | Passed all existing coverage thresholds: 83.81% statements, 79.02% branches, 86.48% functions, 85.53% lines. |
| `$env:PLAYWRIGHT_BASE_URL='http://127.0.0.1:4173'; npm run test:e2e` | 52 Chromium browser tests passed against the production build. |
| `node scripts/audit-redesign.mjs` | 28 route/width combinations fit the viewport; one main H1 per route; no recorded page exceptions, failed local requests, or broken loaded images. Eight Axe scans at 390/1440 px returned zero violations for the WCAG 2 A/AA, 2.1 AA, and 2.2 AA tags. |
| JavaScript-disabled visits | Each of the four routes exposes its actual initial heading/content and actionable contact links. Interactive filters, gallery expansion, and the inquiry builder still require JavaScript. |
| `node scripts/audit-reflow.mjs` | Eight checks passed: all four routes at 720 × 450 / DPR 2 and 360 × 225 / DPR 4, equivalent to a 1440 × 900 screen at 200%/400% zoom. No document overflow or running animations with reduced motion enabled; menu keyboard wrapping, Escape/focus restoration, and contact-field visibility worked. This is viewport emulation, not a test of native browser zoom controls. |
| `npm audit --omit=dev --json` | Zero reported production dependency advisories at the time of this check. |
| Lint | No lint script is configured; TypeScript and the actual test scripts were used. |

Browser journeys cover the home → menu → inquiry path, retained choices and entered values, uncertain date/venue, invalid quantities/contacts, copy failure/recovery, keyboard navigation and Escape/focus return, mobile controls, direct links, refresh, active routes, history, tab deep links, map opt-in, image expansion, and client not-found recovery. No real messages were sent. Zero automated violations does not establish full accessibility conformance.

Evidence: `output/playwright/build-final.log`, `unit-final-isolated.log`, `coverage-final.log`, `e2e-final.log`, `audit-final.log`, `redesign-audit.json`, `reflow-audit.json`, and `dependency-audit.json`.

## Screenshots

Full-page captures include decoded lazy images. Narrow views use 390 px and desktop views 1440 px. These artifacts are retained locally under `output/playwright/` and excluded from source control.

| Route | Before desktop / mobile | After desktop / mobile |
| --- | --- | --- |
| Home | [Desktop](../output/playwright/before-home-1440.png) · [Mobile](../output/playwright/before-home-390.png) | [Desktop](../output/playwright/after-home-1440.png) · [Mobile](../output/playwright/after-home-390.png) |
| Menu | [Desktop](../output/playwright/before-packages-1440.png) · [Mobile](../output/playwright/before-packages-390.png) | [Desktop](../output/playwright/after-packages-1440.png) · [Mobile](../output/playwright/after-packages-390.png) |
| Events | [Desktop](../output/playwright/before-events-1440.png) · [Mobile](../output/playwright/before-events-390.png) | [Desktop](../output/playwright/after-events-1440.png) · [Mobile](../output/playwright/after-events-390.png) |
| About/contact | [Desktop](../output/playwright/before-about-contact-1440.png) · [Mobile](../output/playwright/before-about-contact-390.png) | [Desktop](../output/playwright/after-about-contact-1440.png) · [Mobile](../output/playwright/after-about-contact-390.png) |

The early baseline screenshots may show unloaded below-fold media; do not interpret those blanks as missing original assets. Matching final first-screen captures are also saved with the `-viewport.png` suffix.

## Measured Lighthouse results

24 sequential runs: three per route/device against the local production preview, Lighthouse 13.4.1, Chrome 152 on Windows, 5 September 2026. Default simulated mobile throttling (412 × 823, DPR 1.75, 150 ms RTT, 1.6 Mbps, 4× CPU slowdown); desktop preset (1350 × 940, DPR 1). No tests or other audits ran concurrently. These are lab results on localhost, not deployed or field measurements. Source formatting was subsequently verified with another build and browser suite.

Numbers are **median (minimum–maximum)** across three runs.

| Route | Device | Performance | Accessibility | Best Practices | SEO | LCP, seconds | CLS | TBT, ms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | mobile | 81 (81–83) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 4.74 (4.36–4.74) | 0.0010 (0.0008–0.0010) | 0 (0–0) |
| /packages | mobile | 82 (82–83) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 4.44 (4.29–4.44) | 0.0169 (0.0169–0.0169) | 19 (1–32) |
| /events | mobile | 88 (86–91) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 3.76 (3.46–3.91) | 0.0185 (0.0185–0.0185) | 6 (4–10) |
| /about-contact | mobile | 92 (90–92) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 3.08 (3.08–3.23) | 0.0175 (0.0175–0.0175) | 11 (7–18) |
| / | desktop | 99 (99–99) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 0.84 (0.84–0.86) | 0.0045 (0.0017–0.0045) | 0 (0–0) |
| /packages | desktop | 100 (99–100) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 0.82 (0.66–0.88) | 0.0012 (0.0012–0.0012) | 0 (0–0) |
| /events | desktop | 100 (100–100) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 0.80 (0.78–0.82) | 0.0007 (0.0007–0.0007) | 0 (0–0) |
| /about-contact | desktop | 100 (100–100) | 100 (100–100) | 100 (100–100) | 100 (100–100) | 0.65 (0.65–0.66) | 0.0090 (0.0090–0.0090) | 0 (0–0) |

**Targets:** Accessibility, Best Practices, and SEO scored 100 in all 24 runs. Desktop Performance medians were 99–100; mobile medians were 81–92. Mobile LCP did not meet 2.5 seconds. Every measured CLS was below 0.1, and all lab TBT values were below 33 ms; INP was not measured.

Mobile initial script transfer was approximately 133–142 KiB across the four routes. The measured mobile page payload was approximately 388–1160 KiB, depending on the route and browser lazy-load threshold. Home’s mobile hero was approximately 175 KB, with explicit dimensions, responsive sources, and high-priority eager loading. The default favicon fell from 1.63 MB to 6.3 KB without replacing the logo artwork. Desktop menu payload was approximately 1430 KiB because more catalog photos were near the viewport.

Raw reports: `output/playwright/lighthouse/{home,packages,events,about-contact}-{mobile,desktop}-{1,2,3}.json`. Per-run values are in `measurements.json`; this table is also saved in `summary.md`.


## Remaining limits and release checks

- The 100 Performance target is not achieved. See the actual medians and LCP values above. Mobile image delivery/paint and the shared React/router/client bundle remain improvement areas; smaller AVIF art-directed derivatives and narrower shared bundles are reasonable next experiments. Avoid sacrificing the real photographs or hiding content for an audit score.
- Field Core Web Vitals, including 75th-percentile INP, have not been measured. Lighthouse TBT is a lab diagnostic, not INP. Conversion changes and search rankings have not been measured.
- No physical iOS/Safari or Android-device testing and no NVDA/VoiceOver reading session were available in this run. Before release, verify headings/landmarks, name/contact field errors and live feedback, tab/lightbox controls, touch keyboard/safe areas, browser zoom, and focus return with those tools.
- Existing catalog-photo provenance needs owner confirmation because the older asset inventory and later replacements disagree. The redesign added no synthetic portfolio images. No unapproved business rates, response-time promises, dietary claims, or reviews were introduced.
- Browser automation verified contact destinations and summary preparation, without sending. Actual email-client handling and a real Facebook inquiry should be reviewed by the owner from their intended device.
- Existing Vercel fallback rewrites remain. The client not-found page and `noindex` behavior work; an unknown URL can still receive HTTP 200 through the host's SPA fallback. A real host-level 404 and deployed caching/security headers require a separately authorized preview/release check. Production settings, DNS, and remote integrations were not changed.
- No maintained download was added or removed. No production deployment, push, purchase, or customer communication was performed.

To reproduce production checks, run `npm run build`, then `npm run preview -- --host 127.0.0.1 --port 4173`; in a second terminal run the test/audit commands above. On Windows, `./scripts/measure-lighthouse.ps1` measures all routes three times on each device preset sequentially. It uses the external Lighthouse CLI and writes the raw reports plus `measurements.json` to `output/playwright/lighthouse/`.
