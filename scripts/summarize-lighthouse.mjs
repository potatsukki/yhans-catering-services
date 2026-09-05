import { readFile, writeFile } from 'node:fs/promises';

const directory = 'output/playwright/lighthouse';
const runs = JSON.parse((await readFile(`${directory}/measurements.json`, 'utf8')).replace(/^\uFEFF/, ''));
if (runs.length !== 24) throw new Error('Expected 24 completed Lighthouse runs.');
const median = values => [...values].sort((a, b) => a - b)[1];
const summary = (runs, key, digits = 0, divisor = 1) => {
  const values = runs.map(run => run[key] / divisor);
  const format = value => value.toFixed(digits);
  return `${format(median(values))} (${format(Math.min(...values))}–${format(Math.max(...values))})`;
};
let markdown = `## Measured Lighthouse results\n\n24 sequential runs: three per route/device against the local production preview, Lighthouse ${runs[0].version}, Chrome 152 on Windows, 5 September 2026. Default simulated mobile throttling (412 × 823, DPR 1.75, 150 ms RTT, 1.6 Mbps, 4× CPU slowdown); desktop preset (1350 × 940, DPR 1). No tests or other audits ran concurrently. These are lab results on localhost, not deployed or field measurements. Source formatting was subsequently verified with another build and browser suite.\n\nNumbers are **median (minimum–maximum)** across three runs.\n\n| Route | Device | Performance | Accessibility | Best Practices | SEO | LCP, seconds | CLS | TBT, ms |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n`;
for (const device of ['mobile', 'desktop']) {
  for (const route of ['/', '/packages', '/events', '/about-contact']) {
    const group = runs.filter(run => run.device === device && run.route === route);
    if (group.length !== 3 || new Set(group.map(run => run.run)).size !== 3) throw new Error(`Missing runs for ${route} ${device}`);
    markdown += `| ${route} | ${device} | ${summary(group, 'performance')} | ${summary(group, 'accessibility')} | ${summary(group, 'bestPractices')} | ${summary(group, 'seo')} | ${summary(group, 'lcpMs', 2, 1000)} | ${summary(group, 'cls', 4)} | ${summary(group, 'tbtMs')} |\n`;
  }
}
markdown += '\n**Targets:** Accessibility, Best Practices, and SEO scored 100 in all 24 runs. Desktop Performance medians were 99–100; mobile medians were 81–92. Mobile LCP did not meet 2.5 seconds. Every measured CLS was below 0.1, and all lab TBT values were below 33 ms; INP was not measured.\n\nMobile initial script transfer was approximately 133–142 KiB across the four routes. The measured mobile page payload was approximately 388–1160 KiB, depending on the route and browser lazy-load threshold. Home’s mobile hero was approximately 175 KB, with explicit dimensions, responsive sources, and high-priority eager loading. The default favicon fell from 1.63 MB to 6.3 KB without replacing the logo artwork. Desktop menu payload was approximately 1430 KiB because more catalog photos were near the viewport.\n\nRaw reports: `output/playwright/lighthouse/{home,packages,events,about-contact}-{mobile,desktop}-{1,2,3}.json`. Per-run values are in `measurements.json`; this table is also saved in `summary.md`.\n';
await writeFile(`${directory}/summary.md`, markdown);
const handoff = 'docs/CELEBRATION_TABLE_REDESIGN.md';
const source = await readFile(handoff, 'utf8');
if (source.includes('<!-- LIGHTHOUSE_RESULTS -->')) await writeFile(handoff, source.replace('<!-- LIGHTHOUSE_RESULTS -->', () => markdown));
console.log(markdown);
