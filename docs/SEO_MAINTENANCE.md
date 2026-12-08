# SEO maintenance

## Release sequence

1. Run npm run typecheck, npm run test, npm run build, npm run test:seo, and the browser tests against production preview. The SEO check verifies prerendered documents, canonical URLs, static JSON-LD contracts and image bytes. Set SEO_PREVIEW_URL to run the HTTP contract checks against a local preview or deployed host.
2. On the authorized Vercel release, check HTTPS, the eight canonicals, a missing URL returning 404, slash redirects, crawler-facing HTML, sitemap, robots, and asset headers. Use Google’s Rich Results Test where relevant and Schema Markup Validator for the deployed pages. Google's testing tools may not show a rich result for a Service. Reinspect /packages in Search Console using Test Live URL, compare indexed state, and request indexing or validate the fix after confirming production.
3. The Search Console sitemap already exists. Check its discovery count after Google reads the updated file. Bing Webmaster access is still required to verify the domain and submit the sitemap if needed. IndexNow remains optional for this small mostly static site.
4. Use Facebook Sharing Debugger and LinkedIn Post Inspector on released URLs if account access allows. Check a fresh share on the other apps. Platform previews can cache or crop; request refresh where provided. The site already exposes the title, description and JPEG without JavaScript. A preview is separate from sending an external message.
5. Report field Core Web Vitals only when Search Console or CrUX has sufficient samples. Use Lighthouse as lab diagnostics. INP is interaction-based, while TBT is only a lab proxy.

## Assets and metadata

- Edit src/seo/pageMeta.ts for route metadata and src/data/servicePages.ts for service copy. Keep route and menu hashes stable. Update Vercel routing for new indexable paths. Maintain one primary URL per intent.
- Regenerate cards with node scripts/generate-social-cards.mjs. Each JPEG uses the official logo and named photograph in the script. Commit generated files and verify the social crop after deployment. Update the AVIF hero variants with node scripts/optimize-hero.mjs when either hero changes.
- Add lastmod only if the team maintains an accurate per-page substantive modification date. The generator deliberately omits inferred or build-time freshness dates.
- Leave the wildcard robots policy as it was unless the owner approves a specific crawler change. Coordinate Search Console controls and Bing grounding settings with any changes. Never block CSS or images needed for rendering.
- Keep prices out of visible pages, previews, JSON-LD, messages and bundles. New facts require business verification. Retain archived audit reports privately when they contain obsolete information.

## Analytics and conversion

- GA4 stays inactive until a public measurement ID is configured as VITE_GA_MEASUREMENT_ID and a visitor opts in. Before activation, disable enhanced form interactions, outbound link collection, history-based automatic page views, and unwanted ad features in the stream. Use the implemented explicit events only. Register ai_source as a custom event dimension. Verify with DebugView and set the owner’s privacy notice and retention preferences.
- The event payloads omit form data, message bodies, URLs with query strings, and contact destinations. GA4 records only known page paths, a sanitized acquisition origin on entry where recognized, and fixed event names. Pages and events are tracked only after opt-in. Avoid adding duplicate tags, Clarity, ad scripts or capture tooling without owner review.
- Report menu_item_saved, menu_review_open, inquiry_details_copied, contact_facebook_click, contact_phone_click and contact_email_click as engagement or contact intent. Email/Facebook sending, qualified inquiries and bookings happen outside the website. Use a business log for those outcomes and note what portion of site traffic has analytics consent.
- Review search indexing weekly after launch. Monthly, compare search intent, service page performance, contact events, qualified leads, bookings and AI citations. Quarterly, review profile consistency, photo integrity, accessibility, mobile lab performance and the content roadmap.
