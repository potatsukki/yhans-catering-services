import { expect, test } from '@playwright/test';

test('home introduces the business and opens the catering catalog', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveAccessibleName('Catering & food trays');
  await expect(page.getByText('Glydel Anne Dabu')).toBeVisible();
  const hero = page.getByTestId('home-hero');
  await expect(hero.getByRole('link', { name: 'Browse food trays' })).toHaveAttribute('href', '/packages#food-trays');
  await hero.getByRole('link', { name: 'Explore catering menus' }).click();
  await expect(page).toHaveURL(/packages#regular-packages$/);
  await expect(page.getByRole('tab', { name: 'Catering', selected: true })).toBeVisible();
  expect(errors).toEqual([]);
});
test('mobile sections remain readable without mandatory horizontal rails', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  for (const id of ['services-scroller', 'testimonials-scroller', 'popular-choices-grid']) {
    expect(await page.getByTestId(id).evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await page.getByRole('link', { name: 'Food Trays', exact: true }).click();
  await expect(page).toHaveURL(/services\/food-trays$/);
  await page.getByRole('link', { name: 'Browse the food tray menu' }).click();
  await expect(page.getByRole('tab', { name: 'Food Trays', selected: true })).toBeVisible();
});
test('native scroll and reduced motion keep essential content visible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByTestId('home-hero').getByRole('img')).toHaveCSS('transform', 'none');
  expect(await page.evaluate(() => document.documentElement.classList.contains('lenis'))).toBe(false);
  await page.evaluate(() => scrollTo(0,900));
  await expect(page.locator('[data-site-header]')).toHaveAttribute('data-scroll-state', 'visible');
  await page.goto('/packages');
  await page.getByRole('tab', { name: 'Grazing Table' }).click();
  await expect(page.locator('.menu-panel-enter')).toHaveCSS('animation-name', 'none');
});
