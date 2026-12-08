# SEO implementation and test report

## Original condition and scope

The December 9 audit found four public pages, prerendered content, valid canonicals, an existing submitted sitemap, approved photography and a working no-backend inquiry flow. It also found the Search Console soft 404 for the menu, a broad rewrite that returned 200 with homepage content for unknown URLs, three services hidden behind initially inactive tabs, and a shared mislabeled preview image. The prior GSC baseline and competitor observations are in [SEO_AUDIT.md](SEO_AUDIT.md). This report covers a local production build. The live site and external accounts were audited without changing them.

## Changes and demonstrated results

| Area | Implementation and test |
|---|---|
| Information architecture | Kept the existing four paths, menu hashes, search and filters, saved dishes, booking flow, and inquiry handoff. Added four substantial service pages based on approved facts, with photos, scoped answers, and links to the corresponding menu tab and inquiry. Confirmed all four links land in the right tab. Disabled save buttons until saved preferences are ready to close a first-load interaction race. |
| Metadata and rendering | One route registry creates server-delivered HTML, descriptive metadata, canonical URLs, Open Graph and X tags, language/locale, and the sitemap. Client navigation uses the same data. All eight pages rendered with JavaScript disabled at 390px and 1440px without horizontal overflow. |
| HTTP and indexing | Removed the broad Vercel homepage rewrite and generated a branded noindex error document. The production-preview endpoint returned 404 for a missing URL, 200 for each indexable route and sitemap/image assets. Exact Vercel file routing, redirects and CDN headers are release checks. Eight HTTPS canonicals in sitemap. Robots retained the original wildcard policy. |
| Structured data | JSON-LD graph includes LocalBusiness, WebSite, and WebPage, with Service and BreadcrumbList on service paths. The local checks validate JSON parsing, reference IDs, expected canonical URLs, graph shape and absence of ratings and prices. Compared all 43 class/property names against the published Schema.org vocabulary across eight generated graphs. No unknown terms. This is a local validation and does not establish Google rich-result eligibility. [Schema.org vocabulary](https://schema.org/version/latest/schemaorg-current-https.jsonld) |
| Social identity | Eight 1200 × 630 JPEG share cards use the official logo and existing photographs. Confirmed actual JPEG encoding, dimensions, alt metadata, unique images and their initial HTML tags. Generated square PNG favicon and 180 × 180 touch icon. Re-encoded the legacy WebP URL with actual WebP bytes. No social app cache or live share was updated. |
| Measurements | Optional GA4 initializes only with a measurement ID and visitor opt-in. Unit-tested duplicate prevention, route validation, PII exclusion, opt-out and referrer classification. Conversion events are intent signals, not sent inquiries or bookings. No account tag was provisioned. |
| Price privacy | Scanned emitted HTML and client JavaScript for monetary figures, rates and price metadata. Preserved private quotations and verified prepared-message and menu regression tests. Third-party cached copies may still need recrawl. |

## Performance comparison

Lighthouse 13.7.0, mobile default simulation, one paired run per existing route against loopback production preview. The baseline was built before edits from commit 8dfe76e. The post-change run used the SEO build with AVIF hero variants, WebP fallback and the equivalent CSS entrance. Figures from a single run are diagnostic. LCP, FCP, TBT and TTFB are in milliseconds. Transfer is decimal KB. TTFB is the observed local document response phase in the Lighthouse breakdown. Accessibility, Best Practices and SEO scored 100 for each run below.

| Route | State | Performance | FCP | LCP | TBT | CLS | Transfer | TTFB |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Home | Before | 89 | 780 | 3,855 | 0 | 0.000 | 1,244 | 18 |
| Home | After | 95 | 767 | 2,946 | 2 | 0.000 | 1,148 | 6 |
| Menu | Before | 95 | 776 | 2,876 | 12 | 0.001 | 1,265 | 7 |
| Menu | After | 97 | 773 | 2,504 | 24.5 | 0.001 | 1,198 | 7 |
| Events | Before | 97 | 777 | 2,502 | 8.5 | 0.019 | 1,246 | 11 |
| Events | After | 98 | 803 | 2,392 | 14 | 0.019 | 1,223 | 29 |
| About | Before | 98 | 760 | 2,354 | 9 | 0.019 | 428 | 7 |
| About | After | 99 | 759 | 2,261 | 5 | 0.019 | 405 | 6 |
| Food trays | New | 97 | 761 | 2,564 | 0 | 0.016 | 450 | 6 |

The home hero request was about 153 KB WebP in the baseline and 80 KB AVIF after. The menu hero fell from about 103 KB to 59 KB. Lighthouse confirmed that both hero requests were discoverable in the initial HTML, eager and high priority. The initial app script transfer fell by about 26 KB when the home entrance moved off the GSAP import. Some runs had higher blocking time despite better LCP, so treat the timing changes as lab observations. Home still exceeds the 2.5 s LCP target in this lab run. The menu is at the threshold, and the new trays page is slightly over it. Field INP, LCP and CLS remain unverified. Search Console had no field report and the public PageSpeed Insights API returned HTTP 429. [Web Vitals methodology](https://web.dev/articles/vitals)

## Regression checks

- npm run typecheck now checks the actual app and node TypeScript projects instead of the empty solution file. Production build passed.
- 67 Vitest tests and 52 Playwright tests passed. Coverage exceeded the configured thresholds at 81.79% statements, 75.81% branches, 87.33% functions and 84.21% lines. Browser tests ran against local production preview and included desktop/mobile navigation, keyboard and reduced motion, Axe, layout, event gallery, tabs, saved menu, input validation and clipboard fallback.
- npm run test:seo passed against static output and local HTTP preview. Added it to CI. It verifies all indexed page metadata, social images, build-time JSON-LD and no public price tokens.
- No linter is configured in this repository. git diff --check and strict TypeScript checks were used alongside behavioral tests.
- The Search Console status, social previews in external apps, Vercel CDN headers, verified crawler IP access, field metrics, real analytics events and direct business outcomes need a release or owner access. No external contact messages were sent or assumed delivered.

## Files and handoff

- SEO and rendering: src/seo, src/entry-server.tsx, src/hooks/useDocumentMeta.ts, index.html, vite.config.ts, scripts/prerender.mjs, vercel.json.
- Services and conversion: src/data/servicePages.ts, src/pages/ServicePage.tsx, src/app/routes.tsx, Home service links, Packages links and controls, inquiry preference restoration, Footer and src/features/analytics.
- Assets: public/social, public/brand-logo.png, public/apple-touch-icon.png, public/tab-logo.png, legacy OG files, and optimized AVIF variants. Generation scripts live under scripts.
- Checks: scripts/check-seo.mjs, metadata and privacy unit tests, regression E2E files, package scripts, TypeScript configs and CI.
- Next steps: [SEO maintenance and release checklist](SEO_MAINTENANCE.md), [local listings and reputation](LOCAL_SEO_CHECKLIST.md), [intent map](KEYWORD_STRATEGY.md), [AI visibility benchmark](AI_SEO_STRATEGY.md), [six-month content roadmap](CONTENT_ROADMAP.md), [traffic scenarios](TRAFFIC_GROWTH_PLAN.md).
