import { expect, test } from '@playwright/test';

test.describe('Menu page', () => {
  test('keeps each catalog filter when switching services and returning from contact', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/packages');
    await page.getByRole('searchbox', { name: 'Find a dish' }).fill('Beef');
    await page.getByRole('tab', { name: 'Food Trays', exact: true }).click();
    await expect(page.getByRole('searchbox', { name: 'Find a dish' })).toHaveValue('');
    await page.getByRole('searchbox', { name: 'Find a dish' }).fill('impossible dish');
    await expect(page.getByRole('heading', { name: 'No dishes found' })).toBeVisible();
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(page.getByTestId('food-tray-catalog').locator('article')).toHaveCount(39);
    await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'About & Contact' }).click();
    await page.goBack();
    await page.getByRole('tab', { name: 'Catering', exact: true }).click();
    await expect(page.getByRole('searchbox', { name: 'Find a dish' })).toHaveValue('Beef');
    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(page.getByRole('searchbox', { name: 'Find a dish' })).toHaveValue('');
  });
  for (const width of [390, 1186]) {
    test(`switches tabs in place and preserves links, keyboard control and history at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/packages');
      await expect(page.getByRole('tab', { name: 'Catering', selected: true })).toBeVisible();
      await expect(page.getByRole('tabpanel')).toHaveCount(1);
      await expect(page.getByTestId('packages-hero').getByRole('img')).toBeVisible();
      if (width < 640) {
        const rail = page.getByRole('tablist', { name: 'Menu categories' });
        expect(await rail.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
        const tabTops = await rail.getByRole('tab').evaluateAll((tabs) => tabs.map((tab) => tab.getBoundingClientRect().top));
        expect(new Set(tabTops).size).toBe(1);
        await rail.hover();
        await page.mouse.wheel(500, 0);
        await expect.poll(() => rail.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
        await page.mouse.wheel(-500, 0);
        await expect.poll(() => rail.evaluate((element) => element.scrollLeft)).toBe(0);
      }
      const beforeScroll = await page.evaluate(() => window.scrollY);
      await page.getByRole('tab', { name: 'Grazing Table' }).click();
      await expect(page.getByRole('heading', { name: 'Build a menu to remember' })).toHaveCount(0);
      await expect(page.getByRole('region', { name: 'Grazing Table' })).toBeVisible();
      expect(await page.evaluate(() => window.scrollY)).toBe(beforeScroll);
      await expect(page).toHaveURL(/#grazing-table$/);
      await page.getByRole('tab', { name: 'Packed Meals' }).click();
      await page.goBack();
      await expect(page.getByRole('tab', { name: 'Grazing Table', selected: true })).toBeVisible();
      await page.reload();
      await expect(page.getByRole('tabpanel', { name: 'Grazing Table' })).toBeVisible();
      const grazingTab = page.getByRole('tab', { name: 'Grazing Table' });
      await grazingTab.focus();
      await page.keyboard.press('ArrowRight');
      await expect(page.getByRole('tab', { name: 'Packed Meals', selected: true })).toBeFocused();
      await page.keyboard.press('End');
      await expect(page.getByRole('tabpanel', { name: 'Event Extras' })).toBeVisible();
      await expect(page.getByRole('tab', { name: 'Event Extras', selected: true })).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Home');
      await expect(page.getByRole('tab', { name: 'Catering', selected: true })).toBeFocused();
      await expect(page.getByRole('tabpanel')).toHaveCount(1);
    });
  }

  test('loads confirmed packages, inquiries, and partner services without console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text());
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/packages');
    await expect(page).toHaveTitle("Catering Menu & Food Trays in Fairview, Quezon City | Yhan's Catering Services");
    await expect(page.getByRole('heading', { level: 1, name: 'A menu for your kind of gathering.' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Build a menu to remember' })).toBeVisible();
    await page.getByRole('tab', { name: 'Grazing Table', exact: true }).click();
    const grazingTable = page.getByRole('region', { name: 'Grazing Table' });
    await expect(grazingTable.getByRole('heading', { name: 'Grazing Table', exact: true })).toBeVisible();
    await expect(grazingTable.getByText(/Regular catering plus a complete grazing table setup/)).toBeVisible();
    await expect(grazingTable.getByRole('heading', { name: 'Grazing Table Inclusions' })).toBeVisible();
    await expect(grazingTable.getByTestId('grazing-table-inclusions').locator('li')).toHaveCount(22);
    await page.getByRole('tab', { name: 'Packed Meals', exact: true }).click();
    const packedMeals = page.getByRole('region', { name: 'Packed Meals' });
    await expect(packedMeals.getByRole('heading', { name: 'Packed Meals', exact: true })).toBeVisible();
    await expect(packedMeals.getByRole('heading', { name: 'Breakfast Food Packs' })).toBeVisible();
    await expect(packedMeals.getByTestId('breakfast-meal-grid').locator('li')).toHaveCount(6);
    await expect(packedMeals.getByText('Corned Beef, Egg & Rice')).toBeVisible();
    await expect(packedMeals.getByText('Ham, Egg & Rice')).toBeVisible();
    await expect(packedMeals.getByRole('heading', { name: 'Lunch & Dinner Food Packs' })).toBeVisible();
    await expect(packedMeals.getByTestId('packed-meal-grid').locator('li')).toHaveCount(11);
    await expect(packedMeals.getByText('Best Seller')).toHaveCount(1);
    await expect(packedMeals.getByText('All lunch and dinner food packs include rice and vegetables.')).toHaveCount(1);
    await expect(packedMeals.getByTestId('packed-meal-placeholder')).toHaveCount(0);
    await expect(packedMeals.getByText(/Photo coming soon/i)).toHaveCount(0);
    await expect(packedMeals.getByRole('img')).toHaveCount(1);
    await expect(packedMeals.getByRole('link', { name: /Ask About Packed Meals/ })).toHaveCount(1);
    await page.getByRole('tab', { name: 'Food Trays', exact: true }).click();
    const foodTrays = page.getByRole('region', { name: 'Food Trays' });
    await expect(foodTrays.getByRole('heading', { name: 'Food Trays', exact: true })).toBeVisible();
    await expect(foodTrays.getByText(/minimum of 25 guests/)).toBeVisible();
    await expect(foodTrays.getByTestId('food-tray-catalog').locator('article')).toHaveCount(39);
    await expect(foodTrays.getByText('Good for at least 25 guests')).toHaveCount(0);
    await expect(foodTrays.getByText('Price upon inquiry')).toHaveCount(0);
    await expect(foodTrays.getByText('Photo coming soon')).toHaveCount(0);
    await expect(foodTrays.getByTestId('food-tray-placeholder')).toHaveCount(0);
    await expect(foodTrays.getByTestId('food-tray-catalog').locator('img')).toHaveCount(39);
    await expect(foodTrays.locator('[data-testid^="food-tray-category-"]')).toHaveCount(7);
    await expect(foodTrays.getByText('Best Seller')).toHaveCount(1);
    await expect(foodTrays.getByRole('link', { name: /Ask for Food Tray Prices/ })).toHaveAttribute(
      'href',
      'https://www.facebook.com/share/1EnpK8EnM1/',
    );

    await page.getByRole('tab', { name: 'Event Extras' }).click();
    await expect(page.getByRole('heading', { name: 'Additional Event Services' })).toBeVisible();

    await expect(page.getByText('₱30,000')).toHaveCount(0);
    await expect(page.getByText(/Good for 50 guests/)).toHaveCount(0);
    await expect(page.getByRole('radio')).toHaveCount(0);
    await expect(page.getByText('Sample image')).toHaveCount(0);
    await expect(page.getByText(/Want to replace a category or add another dish/)).toHaveCount(0);
    await expect(page.getByTestId('menu-choices-summary')).toHaveCount(0);
    await page.getByRole('tab', { name: 'Catering' }).click();
    await expect(page.getByTestId('menu-dishes-beef').getByText('Beef with Mushrooms', { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: /Discuss Your Menu with Yhan’s/ })).toHaveAttribute(
      'href',
      'https://www.facebook.com/share/1EnpK8EnM1/',
    );
    await expect(page.getByTestId('menu-dishes-chicken').getByText('Chicken Cordon Bleu', { exact: true })).toBeVisible();
    await page.getByRole('tab', { name: 'Packed Meals' }).click();
    await expect(packedMeals).not.toHaveText(/₱250|₱300|per pack/);

    await page.getByRole('tab', { name: 'Grazing Table' }).click();
    await expect(grazingTable.getByText('₱1,000')).toHaveCount(1);
    await expect(grazingTable.getByText('Minimum 50 guests', { exact: true })).toBeVisible();
    await expect(grazingTable.getByText('Combined package price. For 50 guests: ₱50,000.', { exact: true })).toBeVisible();
    await expect(grazingTable.getByText('Total depends on confirmed guest count')).toBeVisible();
    await expect(grazingTable.getByText('Includes tables and chairs')).toBeVisible();
    await expect(grazingTable.getByText('Seasonal Fruits (Grapes, Watermelon, Oranges, and Strawberries)')).toBeVisible();
    await expect(grazingTable.getByRole('link', { name: /Ask a question/ })).toHaveAttribute(
      'href',
      'https://www.facebook.com/share/1EnpK8EnM1/',
    );
    await expect(page.getByRole('heading', { name: /Package [A-D]/ })).toHaveCount(0);

    await page.getByRole('tab', { name: 'Food Trays' }).click();
    await expect(foodTrays.getByRole('link', { name: /Ask for Food Tray Prices/ })).toHaveAttribute('target', '_blank');
    await page.getByRole('tab', { name: 'Event Extras' }).click();
    await expect(page.getByText(/arranged through trusted partners/i).first()).toBeVisible();

    const finalCta = page.getByRole('heading', { name: 'Need a custom setup?' }).locator('..').locator('..');
    await expect(finalCta.getByRole('link', { name: /Message Us on Facebook/ })).toHaveCount(1);
    await expect(finalCta.getByRole('link', { name: /Request a Quote/ })).toHaveCount(0);

    await page.getByRole('tab', { name: 'Catering' }).click();
    const mainImages = page.locator('main img');
    for (let index = 0; index < await mainImages.count(); index += 1) {
      await mainImages.nth(index).scrollIntoViewIfNeeded();
    }
    await expect.poll(async () => {
      const images = await mainImages.evaluateAll((items) =>
        items.map((image) => image.complete && image.naturalWidth > 0 && (image.currentSrc || image.src).length > 0),
      );
      return images.length > 3 && images.every(Boolean);
    }, { timeout: 30_000 }).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(consoleErrors).toEqual([]);
  });

  test('keeps catalogs, images and controls inside mobile, tablet and desktop layouts', async ({page}) => {
    for(const width of [375,768,1024,1186,1440]) {
      await page.setViewportSize({width,height:900});
      await page.goto('/packages');
      for(const [tab,grid,count] of [['Catering','menu-dishes-pork',30],['Food Trays','food-tray-grid-pasta-noodles',39]] as const) {
        await page.getByRole('tab',{name:tab,exact:true}).click();
        const panel=page.getByRole('tabpanel');
        await expect(panel.getByRole('button',{name:/^Save /})).toHaveCount(count);
        expect(await page.getByTestId(grid).evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(width>=1024?4:width>=640?3:2);
        expect(await page.getByTestId(grid).evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
      }
      await page.getByRole('tab',{name:'Packed Meals',exact:true}).click();
      expect(await page.getByTestId('packed-meal-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(width>=768?2:1);
      for(const tab of ['Grazing Table','Event Extras']) {
        await page.getByRole('tab',{name:tab,exact:true}).click();
        await expect(page.getByRole('tabpanel')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      }
    }
  });
});
