import { expect, test } from '@playwright/test';

test.describe('shared navigation', () => {
  test('every main route has one heading, metadata and direct navigation', async ({page}) => {
    const errors:string[]=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.setViewportSize({width:1440,height:900});
    for(const [route,title] of [['/','Good food. Beautiful celebrations.'],['/packages','A menu for your kind of gathering.'],['/events','Around the celebration table.'],['/about-contact','Good food. Personal care.']]) {
      await page.goto(route);
      await expect(page.getByRole('heading',{level:1})).toHaveAccessibleName(title);
      await expect(page.getByRole('heading',{level:1})).toHaveCount(1);
      await expect(page.locator('nav[aria-label="Primary navigation"] a[aria-current="page"]')).toHaveAttribute('href',route);
    }
    expect(errors).toEqual([]);
  });
  test('recovers from a missing route', async ({page}) => {
    await page.goto('/missing-page');
    await expect(page).toHaveTitle(/Page Not Found/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex, follow');
    await page.getByRole('link',{name:'Explore the Menu',exact:true}).click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','index, follow');
  });
  test('direct links preserve browser back and forward', async ({page}) => {
    await page.setViewportSize({width:1440,height:900});
    await page.goto('/');
    const nav=page.getByRole('navigation',{name:'Primary navigation'});
    await nav.getByRole('link',{name:'Menu',exact:true}).click();
    await expect(page).toHaveURL(/\/packages$/);
    await nav.getByRole('link',{name:'About & Contact',exact:true}).click();
    await expect(page).toHaveURL(/\/about-contact$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(nav.getByRole('link',{name:'Menu',exact:true})).toHaveAttribute('aria-current','page');
    await page.goForward();
    await expect(page).toHaveURL(/\/about-contact$/);
  });
  test('gallery supports every photo, filtering, keyboard navigation and focus return', async ({page}) => {
    await page.goto('/events');
    const grid=page.getByTestId('events-gallery-grid');
    await expect(grid.locator('article')).toHaveCount(6);
    for(let i=0;i<6;i++) await page.getByRole('button',{name:'Show more photos'}).click();
    await expect(grid.locator('article')).toHaveCount(37);
    await page.getByRole('combobox', { name: 'Explore by category' }).click();
    await page.getByRole('option', { name: 'Birthdays', exact: true }).click();
    const cards=grid.locator('article');
    for(let i=0;i<await cards.count();i++) await expect(cards.nth(i)).toContainText('Birthdays');
    await page.getByRole('combobox', { name: 'Explore by category' }).click();
    await page.getByRole('option', { name: 'All photos', exact: true }).click();
    const first=grid.getByRole('button').first();
    await first.click();
    await expect(page.getByRole('dialog')).toContainText('1 of 37');
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('dialog')).toContainText('2 of 37');
    await expect(page.getByRole('dialog').getByRole('img')).toHaveAttribute('src',/1448/);
    await page.keyboard.press('Escape');
    await expect(first).toBeFocused();
  });
});
