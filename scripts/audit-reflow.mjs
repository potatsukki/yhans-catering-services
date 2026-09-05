import { chromium, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

const browser = await chromium.launch();
const results = [];
try {
  // Emulates a 1440 × 900 screen's CSS viewport at 200% and 400% zoom.
  // This validates reflow, not the browser's native zoom UI or assistive software.
  for (const scale of [2, 4]) {
    const context = await browser.newContext({
      viewport: { width: 1440 / scale, height: 900 / scale },
      deviceScaleFactor: scale,
      reducedMotion: 'reduce',
    });
    for (const route of ['/', '/packages', '/events', '/about-contact']) {
      const page = await context.newPage();
      await page.goto('http://127.0.0.1:4173' + route, { waitUntil: 'networkidle' });
      const state = await page.evaluate(() => ({
        width: innerWidth,
        height: innerHeight,
        scrollWidth: document.documentElement.scrollWidth,
        reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
        animations: document.getAnimations().filter(animation => animation.playState === 'running').length,
      }));
      expect(state.scrollWidth).toBeLessThanOrEqual(state.width);
      expect(state.reducedMotion).toBe(true);
      expect(state.animations).toBe(0);
      await page.getByRole('button', { name: 'Open menu' }).click();
      const menu = page.getByRole('dialog', { name: 'Mobile navigation' });
      await expect(menu).toBeVisible();
      await page.keyboard.press('Shift+Tab');
      await expect(menu.getByRole('link', { name: 'Plan My Event' })).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
      await page.screenshot({ path: `output/playwright/reflow-${scale * 100}-${route.slice(1) || 'home'}.png` });
      if (route === '/about-contact') {
        await page.getByLabel('Your name (required)').fill('Reflow Test');
        await expect(page.getByLabel('Your name (required)')).toBeFocused();
        await expect(page.getByLabel('Your name (required)')).toBeInViewport();
      }
      results.push({ equivalentZoomPercent: scale * 100, route, ...state });
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
  await writeFile('output/playwright/reflow-audit.json', JSON.stringify(results, null, 2));
}
console.log(`${results.length} reflow and reduced-motion checks passed.`);
