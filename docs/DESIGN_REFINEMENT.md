# Website design refinement

Implemented and reviewed on 5 September 2026. This records the sitewide work following the visual audit in `output/playwright/design-audit/AUDIT.md`.

## Direction

A warm, photo-led catering site: burgundy display typography, cream surfaces, small gold accents, and food and event photography from the existing project. Preserve the owner's requested photo/cream hero treatment across the main pages. Give each section an appropriate layout instead of repeating tall cards and centered introductions.

The first viewport pairs a clear service message with an immediately usable action. Cormorant Garamond carries the display hierarchy; Inter carries navigation, controls, and body copy. Home presents services before occasion labels. Menu prioritizes choosing dishes. Events provides visible context for photographs. About & Contact prioritizes contact and booking information before the longer story.

Applied skills: `build-awwwards-quality-sites` with `no-ai-design-slop`; the preceding audit used `audit-ai-design-slop`. Playwright supported inspection and verification. The requested quality level is a design goal, not an award claim or an objectively certified 10/10 score.

## Coverage and changes

| Page or state | Result |
| --- | --- |
| Home | More compact service and occasion layouts; browse links integrated with section headings; improved mobile recent-event cards; explicit testimonial navigation. |
| Menu: Catering | All 30 dishes in a searchable, filterable catalog; compact inclusions; one saved choice per catering category. |
| Menu: Grazing Table | Photo and offer presented together; published price and minimum retained; 22 inclusions grouped for scanning. |
| Menu: Packed Meals | Compact introduction, six breakfast and 11 lunch/dinner options, and saved choices. |
| Menu: Food Trays | All 39 dishes searchable and filterable; minimum and quotation guidance retained; saved choices. |
| Menu: Event Extras | Compact service list with one shared partner/availability note. |
| Events | All 37 photographs retained; category filters, captions, incremental loading, and adjacent-photo navigation in the viewer. |
| About & Contact | Contact directly after the hero; compact story and service information; all five booking steps visible; loaded map and expandable helpful information. |
| Shared navigation | Four direct desktop destinations; accessible mobile menu; one horizontally scrolling mobile Menu tab rail. |
| Shared footer | Tighter grouping with visible business and contact information. |
| Recovery states | Useful 404, route loading and error states, image fallback, and a business summary when JavaScript is unavailable. |

Menu categories show one panel at a time. URL hashes, direct links, browser history, and keyboard tab navigation remain supported. Saved dishes persist locally across reloads; optional event details help compose an inquiry. Copying prepares text for the visitor to paste into Facebook. The site does not send an inquiry or represent a saved draft as a confirmed booking. Empty search results, cleared filters, storage failure, clipboard failure, disabled controls, keyboard focus, and modal closing are handled.

## Motion and media

GSAP is the primary animation system. Lenis was selected over Locomotive Scroll as the only smoothing engine because a lightweight desktop wheel enhancement suits these conventional document layouts. It runs only with a fine pointer at desktop width and without a reduced-motion preference. Mobile and touch retain native scrolling. GSAP's ticker drives Lenis; ScrollTrigger refreshes after layout/font changes. Modal opening and document visibility pause smoothing, and effects clean up their observers, listeners, and ticker callbacks.

Hero words use a brief, restrained entrance with an intact accessible heading name. Section heading movement is small and plays once. Content remains readable during the entrance. Reduced motion renders final states immediately. Optional motion imports can fail without hiding content. Images and modal surfaces do not wait behind opacity fades.

Three.js is intentionally omitted: food photography and straightforward inquiry controls carry the experience; a canvas would not add useful information.

Original project photographs, the business logo, chef/crew imagery, and approved testimonial text were retained. Responsive WebP derivatives are generated from existing files; larger originals remain available for image viewing. No new endorsement, partnership, pricing claim, or generated person was introduced. The project's existing content records remain the authority for business details; this work does not independently establish ownership of every preexisting photograph.

Interface icons use [Solar by 480 Design](https://www.figma.com/community/file/1166831539721848736), through Iconify, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Selected linear symbols are bundled locally, recolored through `currentColor`, and sized for the interface. The Facebook mark comes from [SVG Logos by Gil Barbara](https://github.com/gilbarbara/logos), whose collection metadata specifies CC0; it identifies the actual Facebook destination. Company trademark rights remain with their owners. No external icon API request is required.

Regenerate derivatives and icon data from the repository root:

```powershell
node scripts/optimize-events.mjs
node scripts/optimize-gallery.mjs
node scripts/prepare-icons.mjs
```

## Verified results

| Check | Result |
| --- | --- |
| TypeScript, unit tests, production build | Passed; 68 tests across 19 files. |
| Full browser suite | 52 checks passed on the production build. |
| Final viewer/inquiry polish | Production build and 39 relevant browser checks passed again. |
| Responsive automated coverage | Main routes at 360, 375, 390, 768, 1024, and 1440 CSS pixels; menu states and controls checked across mobile, tablet, and desktop. |
| Visual inspection | Main routes, all five Menu states, and 404 at 382×698 and 1440×900; viewer, draft, map, and fallback states inspected separately. |
| Accessibility checks | No serious or critical Axe findings in the four main routes tested; keyboard navigation, focus restoration, reduced motion, and zoom-layout proxies passed. This is not a complete accessibility conformance assessment. |
| Saved menu and gallery | Selection replacement, cross-service persistence, reload, inquiry copying, filters, all 37 photos, and viewer keyboard behavior checked. |
| Mobile contact position | Approximately 273px from document top at 382px width, compared with 4,375px in the audit. |
| Mobile footer height | Approximately 725px at the same width, compared with 1,187px in the audit. |
| First six Events source images | Original PNGs total 14,416,698 bytes. Their 480px WebP variants total 213,002 bytes, about 98.5% smaller; 960px variants total 772,766 bytes, about 94.6% smaller. |

Narrow gallery cards can use the 480px event variants. Actual browser selection also depends on screen density and cached sources; the first event photograph is shared with the hero, which requests a larger source. These are file-size comparisons for those six photographs, not a measured percentage reduction for every page or network condition. The responsive logo's 640px derivative is 32,660 bytes, replacing an approximately 1MB PNG in the header. Route and optional motion code is split into separate chunks.

Evidence and scripts are in `output/playwright/refinement/`, including mobile/desktop screenshots, viewer and draft screenshots, the loaded map, fallback screenshots, and test logs. The original audit remains unchanged as a record of the previous state.

Remaining verification limits: the browser review used local Chromium and viewport emulation, not physical iPhone/Android devices or a deployed-network benchmark. With JavaScript disabled, the business summary and contact links remain available; the interactive catalog and gallery require JavaScript. Facebook and Google Maps remain external services. No conversion lift or award recognition is claimed.
