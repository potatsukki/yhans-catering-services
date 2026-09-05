import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:4173";
const output = "output/playwright";
await mkdir(output, { recursive: true });
const browser = await chromium.launch();
const report = {
  url: base,
  date: new Date().toISOString(),
  checks: [],
  errors: [],
};
try {
  for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
    for (const route of ["/", "/packages", "/events", "/about-contact"]) {
      const context = await browser.newContext({
        viewport: { width, height: width === 768 ? 1024 : 960 },
      });
      const page = await context.newPage();
      page.on("pageerror", (error) =>
        report.errors.push({ width, route, message: error.message }),
      );
      page.on("response", (response) => {
        if (response.status() >= 400 && response.url().startsWith(base))
          report.errors.push({
            width,
            route,
            url: response.url(),
            status: response.status(),
          });
      });
      await page.goto(base + route, { waitUntil: "networkidle" });
      await page.locator("main h1").waitFor();
      const overflow = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        viewport: innerWidth,
        offenders: [...document.querySelectorAll("main *")]
          .filter(
            (el) =>
              el.getBoundingClientRect().right > innerWidth + 1 &&
              getComputedStyle(el).position !== "absolute",
          )
          .slice(0, 8)
          .map((el) => el.outerHTML.slice(0, 150)),
      }));
      const check = {
        width,
        route,
        overflow,
        h1: await page.locator("main h1").count(),
      };
      if ([390, 1440].includes(width)) {
        // Scroll through the real page so below-fold lazy media is captured truthfully.
        await page.evaluate(async () => {
          for (let y = 0; y < document.documentElement.scrollHeight; y += 650) {
            scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 70));
          }
          await Promise.all(
            [...document.images]
              .filter((image) => image.getClientRects().length)
              .map((image) =>
                Promise.race([
                  image.decode().catch(() => {}),
                  new Promise((resolve) => setTimeout(resolve, 2500)),
                ]),
              ),
          );
          await document.fonts.ready;
          scrollTo(0, 0);
        });
        await page.screenshot({
          path: `${output}/after-${route.slice(1) || "home"}-${width}.png`,
          fullPage: true,
        });
        await page.screenshot({
          path: `${output}/after-${route.slice(1) || "home"}-${width}-viewport.png`,
        });
        check.brokenImages = await page
          .locator("main img")
          .evaluateAll((images) =>
            images
              .filter((image) => image.complete && image.naturalWidth === 0)
              .map((image) => image.src),
          );
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        check.axe = axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        }));
      }
      report.checks.push(check);
      console.log(
        width,
        route,
        overflow.scroll > width ? "OVERFLOW" : "fits",
        check.axe ? `${check.axe.length} axe violations` : "",
      );
      await context.close();
    }
  }
  for (const route of ["/", "/packages", "/events", "/about-contact"]) {
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(base + route);
    report.checks.push({
      route,
      javaScript: false,
      heading: await page.locator("main h1").innerText(),
      contact: await page.locator('a[href="tel:+639566755148"]').count(),
    });
    await page.close();
  }
} finally {
  await browser.close();
  await writeFile(
    `${output}/redesign-audit.json`,
    JSON.stringify(report, null, 2),
  );
}
if (
  report.errors.length ||
  report.checks.some(
    (check) =>
      check.overflow?.scroll > check.width ||
      check.axe?.length ||
      check.brokenImages?.length,
  )
)
  process.exitCode = 1;
