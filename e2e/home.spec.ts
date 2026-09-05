import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test('loads the complete Home hierarchy, CTA destinations, local images, and no console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text());
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Making Every Celebration Delicious' })).toBeVisible();
    await expect(page.getByText('Catering for Every Occasion')).toBeVisible();
    await expect(page.getByText('Our Services')).toBeVisible();
    await expect(page.getByText('Best Seller')).toBeVisible();
    await expect(page.getByText("Why Choose Yhan's?")).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Testimonials' })).toBeVisible();
    await expect(page.getByText(/service helped our school event run smoothly/)).toBeVisible();
    await expect(page.getByText(/wedding celebration warm and memorable/)).toBeVisible();
    await expect(page.getByText(/pending feedback approval/i)).toHaveCount(0);
    await expect(page.getByText('Glydel Anne Dabu')).toBeVisible();
    await expect(page.getByText('Birthday Celebration', { exact: true })).toBeVisible();
    await expect(page.getByText('From Recent Events')).toBeVisible();
    await expect(page.getByText("Let's Make Your Next Event Delicious & Memorable")).toBeVisible();

    const hero = page.getByTestId('home-hero');
    await expect(hero.getByRole('link', { name: 'View Menu' })).toHaveAttribute('href', '/packages');
    const facebookCta = hero.getByRole('link', { name: /Inquire on Facebook/ });
    await expect(facebookCta).toHaveAttribute('href', 'https://www.facebook.com/share/1EnpK8EnM1/');
    await expect(facebookCta).toHaveAttribute('target', '_blank');
    await expect(hero.getByRole('link', { name: /Request a Quote/ })).toHaveCount(0);

    await page.evaluate(async () => {
      const step = Math.max(1, window.innerHeight * 0.8);
      for (let top = 0; top < document.body.scrollHeight; top += step) {
        window.scrollTo(0, top);
        await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      }
      window.scrollTo(0, 0);
    });
    await expect.poll(async () => {
      const imageStates = await page.locator('main img').evaluateAll((images) =>
        images.map((image) => ({
          complete: image.complete,
          naturalWidth: image.naturalWidth,
          src: image.currentSrc || image.src,
        })),
      );
      return imageStates.length > 3 && imageStates.every((image) => image.complete && image.naturalWidth > 0 && image.src.length > 0);
    }, { timeout: 30_000 }).toBe(true);

    const imageStates = await page.locator('main img').evaluateAll((images) =>
      images.map((image) => ({
        complete: image.complete,
        naturalWidth: image.naturalWidth,
        src: image.currentSrc || image.src,
      })),
    );
    expect(imageStates.length).toBeGreaterThan(3);
    expect(imageStates.every((image) => image.complete && image.naturalWidth > 0 && image.src.length > 0)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(consoleErrors).toEqual([]);
  });

  test('shows service links without horizontal scrolling and opens the menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Making Every Celebration Delicious' })).toBeVisible();
    await expect(page.getByTestId('home-hero').getByRole('link', { name: 'View Menu' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'View Menu' })).toHaveAttribute('href', '/packages');
    await expect(page.getByText('Sample images only')).not.toBeVisible();
    await expect(page.getByTestId('home-hero-content')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

    const servicesScroller = page.getByTestId('services-scroller');
    const testimonialsScroller = page.getByTestId('testimonials-scroller');
    expect(await servicesScroller.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    expect(await testimonialsScroller.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
    await expect(servicesScroller.getByRole('link')).toHaveCount(4);
    await expect(servicesScroller.getByRole('link', { name: 'View catering menu' })).toHaveAttribute('href', '/packages#regular-packages');

    const popularColumns = await page.getByTestId('popular-choices-grid').evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.split(' ').filter(Boolean).length,
    );
    expect(popularColumns).toBe(2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await expect(page.getByTestId('home-hero-content')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

    await page.getByTestId('home-hero').getByRole('link', { name: 'View Menu' }).click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(page.locator('h1')).toHaveText('Menu');
  });

  test('keeps the header stable while scrolling in either direction', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const header = page.locator('[data-site-header]');
    await expect(header).toHaveAttribute('data-scroll-state', 'visible');

    await page.evaluate(() => window.scrollTo(0, 900));
    await expect(header).toHaveAttribute('data-scroll-state', 'visible');

    await page.evaluate(() => window.scrollBy(0, -300));
    await expect(header).toHaveAttribute('data-scroll-state', 'visible');
  });

  test('keeps occasions static and disables state fades with reduced motion', async ({ page }) => {
    await page.goto('/');
    const occasions = page.getByTestId('occasion-grid');
    await expect(occasions.locator('li')).toHaveCount(7);
    await expect(occasions).toHaveCSS('animation-name', 'none');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/packages');
    await page.getByRole('tab', { name: 'Grazing Table' }).click();
    await expect(page.locator('.menu-panel-enter')).toHaveCSS('animation-name', 'none');
  });
});
