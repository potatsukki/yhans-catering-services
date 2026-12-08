# SEO audit

Audit date: December 9, 2026, Asia/Manila. The baseline covers the four production routes and the connected Search Console property. See the test report for lab performance and the implementation plan for proposed changes.

## Executive summary

The current React site already prerenders its public pages with page-specific titles, canonicals, descriptive image alt text, and working menu and inquiry features. The largest immediate opportunity is to recover consistent indexing for the menu and give each meaningfully different service a crawlable URL. The production site returned an actual menu with HTTP 200 during the audit, while the Search Console indexing snapshot still classified that URL as a soft 404. The report does not establish the cause.

### Search Console baseline

September 7–December 6, 2026, Web search, domain property. Totals are property-level. Page-level impressions can overlap. Displayed queries omit anonymized and low-volume data.

| URL | Web clicks | Web impressions | Generative AI clicks | Generative AI impressions |
|---|---:|---:|---:|---:|
| Property total | 41 | 585 | 7 | 76 |
| / | 28 | 288 | 4 | 52 |
| /packages | 8 | 217 | 1 | 28 |
| /about-contact | 4 | 156 | 1 | 13 |
| /events | 1 | 78 | 1 | 3 |

Web CTR was 7% and average position was 9.3. The generative AI report showed 9.2% CTR for the same period. These are separate report views and must not be added together. The leading disclosed nonbrand query was “catering services fairview quezon city” with 2 clicks and 66 impressions. “fairview catering” had 4 impressions and “food trays quezon city” had 3, both with zero clicks. Fifteen query rows were reported. Search Console showed no Core Web Vitals field data. Search clicks are not unique visitors, leads, or bookings. [Web report](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Ayhanscatering.online) · [Generative AI report](https://search.google.com/search-console/performance/search-analytics/ai?resource_id=sc-domain%3Ayhanscatering.online)

| Priority | Finding and evidence | Response and expected impact |
|---|---|---|
| P1 | Search Console showed 3 indexed and 4 excluded URLs. Three exclusions were redirects and one was a soft 404 for /packages, last crawled December 2. /packages returned 200 with its title, canonical, H1 and 30 catering dishes in initial HTML during the audit. The sitemap is submitted successfully, with 4 discovered URLs and November 30 as its last read. Report and HTTP results describe different observations. | Make menu purpose and service links clearer on initial load. Fix genuine 404s separately. After release, inspect /packages both as indexed and live, then monitor the report. |
| P1 | The Vercel wildcard rewrite served the homepage body, canonical, and indexable metadata with 200 for /missing-seo-audit-dec09. Direct requests for absent favicon and touch icon paths also received HTML with 200. | Limit rewrites to actual pages and add static 404 output. Expected benefit is cleaner crawl signals and useful error recovery. |
| P1 | /packages serves default catering dishes in HTML. Food trays, grazing and packed meals require tab activation and only have URL fragments. The homepage links into these tabs, but the page can own only one canonical. | Give the four distinct services separate URLs for their inclusions, audience, planning questions, and direct inquiries. Keep the original menu and draft interactions. |
| P1 | All four pages use the same preview image. /og.webp and /og.jpg returned identical 599,075-byte payloads. Both local files identify as 1024 × 768 JPEG, even though /og.webp returns image/webp. No image dimensions, locale, image alt metadata, or Apple touch icon. | Use real branded JPEG cards, complete initial social tags, correctly typed assets and a branded touch icon. External platform crop and cache still vary. |
| P1 | A public search result fetched for the audit displayed old pricing in its cached extraction. Current origin HTML checked during the audit used direct quotation wording. | Verify generated HTML and scripts stay price-free. After release request recrawl through the owner’s Search Console. Third-party copies can persist until refreshed. |
| P2 | Vite build, React metadata effect and static index repeat metadata. All pages use the same LocalBusiness script and an opaque Facebook share link. The share URL resolves to the public /yhanscateringserviceofficial profile. | Share one metadata source between build and client. Give the business a stable ID, describe verified services, and use the confirmed profile URL. |
| P2 | The photographed first viewport and catalog can be heavy on phones. GSAP is in the initial app import chain and all routes get font preloads. No GA4 or Clarity code was found. | Defer entrance animation library until after render for motion-enabled users. Validate lab changes on matched builds and gate optional analytics. |
| P2 | Maps link is labeled Natanawan Residence. The website asks people to contact the team before visiting. Google Business Profile ownership, storefront eligibility, categories and hours were not verified. | Owner should check whether a service-area profile with a hidden address is appropriate. Do not infer walk-in access or change external listings. |
| P3 | Domain-wide robots permits crawling. Requests labeled Googlebot, Bingbot and OAI-SearchBot returned the same /packages 200 response, and a Facebook-style request returned root HTML. A user-agent test does not prove access from authentic crawler IPs. | Preserve crawler policy. Check actual crawl reports and platform caches after release. Document search-versus-training controls separately. |

### Route observations

- Home owns local discovery and links to the four services. The source has an authentic food hero and visible service and process information. About and menu should link back without repeating the same local copy.
- Menu owns dish browsing. Its generic H1 provided little context beyond the title and first tab. Exactly one tab is presented on server render. No backend receives the inquiry.
- Events owns proof. Initial HTML includes the first gallery selection and photos. Filters and further gallery photos are available after interaction. Event-specific facts need owner confirmation before standalone case studies.
- About & Contact owns identity and conversion. Public booking steps, service areas and contact details render in initial HTML. The form produces a clipboard or email draft and hands off to a separate app.
- All four canonical URLs returned 200 with unique titles and a single H1. Existing trailing-slash variants redirected to the corresponding clean route, and a /packages query variant canonicalized to /packages. The HTML scan found no missing img alt attribute on the four routes. Cached same-origin HTML responses used revalidation. A single GET per canonical returned response-header times of 172–375 ms from this workstation, with no field or uptime inference.

### Competitor sample

Public pages and search results were sampled on December 9. HTTP times and HTML bytes below are from one workstation GET and are neither comparable field Core Web Vitals nor evidence of ranking. The sites appearing in search demonstrate discoverability for the observed results only.

| Competitor | Observed content, conversion and technical footprint | Opportunity for Yhan’s |
|---|---|---|
| Hizon’s, Project 6 | Service hub separates wedding, corporate, debut and private event intent, with venue and food-tasting links. The sampled page returned about 1.17 MB HTML, 172 ms to response headers, with canonical and no inline JSON-LD found. [Service hub](https://www.hizonscatering.com/catering-services) | Publish exact confirmed inclusions and near-term planning questions with concise pages. |
| Juan Carlo, Quezon City | Indexed city and occasion pages connect to tastings, menus and venues. The QC page returned 162 KB HTML, 219 ms, and one JSON-LD block. Two distinct QC title URLs surfaced in research. [Quezon City page](https://juancarlo.ph/catering-services-in-quezon-city/) | Own a single Fairview/QC discovery page with links to real service differences. |
| Josiah’s, Marikina | Search surfaced wedding and corporate positioning and a tasting CTA. The home response was 134 KB, 328 ms with no static H1 or JSON-LD found in the sampled HTML. [Home](https://josiahcatering.com/) | Show actual service and booking information on first response. |
| Verleo, Metro Manila | Menu-request, tasting, contact, and Facebook paths. Home returned 17.7 KB HTML, 5,265 ms in this sample, with no inline JSON-LD and three H1 elements detected. [Home](https://verleo.com/) · [Contact](https://verleo.com/contact-us) | Let people evaluate representative dishes and serving constraints before messaging. |
| VS&F, Fairview | Direct local competitor. Public page emphasizes weddings, food orders and contact, with event photos and customer statements. The home response was 63 KB, 1,062 ms, with one JSON-LD block. [Home](https://www.vsfcatering.ph/) | Differentiate with verified school and corporate experience and a menu that customers can carry into an inquiry. |
| HOTDISH, East Fairview | Direct trays and packed-meals competitor. The sampled menu URL was a 175 KB response, 750 ms, with two JSON-LD blocks and an Our Story title. [Menu](https://hotdish.ph/pages/menu) | Explain when to choose trays, meal packs, or staffed catering and state verified tray serving minimum. |

### Research references

[Google Search Essentials](https://developers.google.com/search/docs/essentials) · [JavaScript SEO and soft 404s](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) · [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Bing Webmaster guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) · [Bing AI Performance](https://www.bing.com/webmasters/help/?topicid=9f8e7d6c) · [OpenAI crawler roles](https://developers.openai.com/api/docs/bots) · [Open Graph protocol](https://ogp.me/) · [Core Web Vitals](https://web.dev/articles/vitals)
