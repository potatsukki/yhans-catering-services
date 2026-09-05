import { expect, test } from '@playwright/test';

test.describe('mobile experience', () => {
  test.use({ viewport: { width: 375, height: 812 } });
  test('opens navigation, changes routes and restores focus on Escape', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const panel = page.getByRole('dialog', { name: 'Mobile navigation' });
    await expect(panel).toBeVisible();
    await panel.getByRole('link', { name: 'Menu', exact: true }).click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(panel).toHaveCount(0);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });
  test('keeps contact near the top and every booking step visible without a carousel', async ({
    page,
  }) => {
    await page.goto('/about-contact');
    const contact = page.locator('#contact');
    expect(
      await contact.evaluate((el) => el.getBoundingClientRect().top + scrollY),
    ).toBeLessThan(500);
    await expect(contact.locator('a[href="tel:+639566755148"]')).toBeVisible();
    const steps = page.getByTestId('booking-process-scroller');
    await expect(steps.locator('li')).toHaveCount(5);
    expect(await steps.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
      true,
    );
    await page
      .getByText('Corporate and Large Food Orders', { exact: true })
      .click();
    await expect(
      page.getByText(/DTI and BIR documentation may be provided/),
    ).toBeVisible();
    expect(
      await page
        .locator('footer')
        .evaluate((el) => el.getBoundingClientRect().height),
    ).toBeLessThan(800);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
  test('searches, saves across services, persists choices and copies a useful inquiry', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page
      .getByRole('link', { name: 'Browse food trays', exact: true })
      .click();
    await expect(
      page.getByRole('tab', { name: 'Food Trays', selected: true }),
    ).toBeVisible();
    await page.getByLabel('Find a dish').fill('caldereta');
    await page
      .getByRole('button', { name: 'Save Beef Caldereta', exact: true })
      .click();
    await page.getByRole('button', { name: /Review menu/ }).click();
    const foodTrayDraft = page.getByRole('dialog', { name: 'Your menu draft' });
    await expect(foodTrayDraft.getByLabel('Servings per food tray')).toHaveAttribute(
      'min',
      '25',
    );
    await page.keyboard.press('Escape');
    await page.getByRole('tab', { name: 'Catering', exact: true }).click();
    await page.getByRole('combobox', { name: 'Category', exact: true }).click();
    await page.getByRole('option', { name: 'Chicken', exact: true }).click();
    await page
      .getByRole('button', { name: 'Save Chicken Cordon Bleu', exact: true })
      .click();
    await page.getByRole('combobox', { name: 'Category', exact: true }).click();
    await page.getByRole('option', { name: 'All categories', exact: true }).click();
    for (const name of [
      'Beef Caldereta',
      'Menudo',
      'Chop Suey',
      'Spaghetti',
      'Coffee Jelly',
    ]) {
      await page.getByRole('button', { name: `Save ${name}`, exact: true }).click();
    }
    await page.getByRole('tab', { name: 'Packed Meals', exact: true }).click();
    await page
      .getByRole('button', { name: 'Save Hotdog, Egg & Rice', exact: true })
      .click();
    await page.getByLabel('Quantity for Hotdog, Egg & Rice').fill('7');
    await page.reload();
    await expect(page.getByText('8 choices saved')).toBeVisible();
    await expect(page.getByLabel('Quantity for Hotdog, Egg & Rice')).toHaveValue(
      '7',
    );
    await page.getByRole('button', { name: /Review menu/ }).click();
    const draft = page.getByRole('dialog', { name: 'Your menu draft' });
    await expect(draft.getByLabel('Number of guests')).toHaveAttribute(
      'min',
      '50',
    );
    await draft.getByLabel('Full name').fill('Sean Camara');
    await draft.getByLabel(/Mobile number/).fill('09171234567');
    await draft.getByLabel('Date').fill('2026-09-25');
    await draft.getByLabel('Number of guests').fill('50');
    await expect(
      draft.getByLabel('Quantity for Hotdog, Egg & Rice'),
    ).toHaveCount(0);
    await draft
      .getByLabel('Exact venue location', { exact: true })
      .fill('Quezon City');
    await draft.getByRole('button', { name: 'Copy inquiry' }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      'Exact venue location: Quezon City',
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      'Hotdog, Egg & Rice',
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      '7 pieces',
    );
    await page.keyboard.press('Escape');
    await expect(
      page.getByRole('button', { name: /Review menu/ }),
    ).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  });
});
