import { expect, test } from '@playwright/test';

test.describe('mobile experience', () => {
  test.use({viewport:{width:375,height:812}});
  test('opens navigation, changes routes and restores focus on Escape',async ({page})=>{
    await page.goto('/');
    await page.getByRole('button',{name:'Open menu'}).click();
    const panel=page.getByRole('dialog',{name:'Mobile navigation'});
    await expect(panel).toBeVisible();
    await panel.getByRole('link',{name:'Menu',exact:true}).click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(panel).toHaveCount(0);
    await page.getByRole('button',{name:'Open menu'}).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button',{name:'Open menu'})).toBeFocused();
  });
  test('keeps contact near the top and every booking step visible without a carousel',async ({page})=>{
    await page.goto('/about-contact');
    const contact=page.locator('#contact');
    expect(await contact.evaluate(el=>el.getBoundingClientRect().top+scrollY)).toBeLessThan(500);
    await expect(contact.locator('a[href="tel:+639566755148"]')).toBeVisible();
    const steps=page.getByTestId('booking-process-scroller');
    await expect(steps.locator('li')).toHaveCount(5);
    expect(await steps.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
    await page.getByText('Corporate and Large Food Orders',{exact:true}).click();
    await expect(page.getByText(/DTI and BIR documentation may be provided/)).toBeVisible();
    expect(await page.locator('footer').evaluate(el=>el.getBoundingClientRect().height)).toBeLessThan(800);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  });
  test('searches, saves across services, persists choices and copies a useful inquiry',async ({page,context})=>{
    await context.grantPermissions(['clipboard-read','clipboard-write']);
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto('/');
    await page.getByRole('link',{name:'Browse food trays',exact:true}).click();
    await expect(page.getByRole('tab',{name:'Food Trays',selected:true})).toBeVisible();
    await page.getByLabel('Find a dish').fill('caldereta');
    await page.getByRole('button',{name:'Save Beef Caldereta',exact:true}).click();
    await page.getByRole('tab',{name:'Catering',exact:true}).click();
    await page.getByRole('combobox',{name:'Category',exact:true}).click();
    await page.getByRole('option',{name:'Chicken',exact:true}).click();
    await page.getByRole('button',{name:'Save Chicken Cordon Bleu',exact:true}).click();
    await page.getByRole('tab',{name:'Packed Meals',exact:true}).click();
    await page.getByRole('button',{name:'Save Hotdog, Egg & Rice',exact:true}).click();
    await page.reload();
    await expect(page.getByText('3 dishes saved')).toBeVisible();
    await page.getByRole('button',{name:/Review menu/}).click();
    const draft=page.getByRole('dialog',{name:'Your menu draft'});
    await draft.getByLabel('Guests / meal quantity').fill('50');
    await draft.getByLabel('Location',{exact:true}).fill('Quezon City');
    await draft.getByRole('button',{name:'Copy inquiry'}).click();
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('Location: Quezon City');
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain('Hotdog, Egg & Rice');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button',{name:/Review menu/})).toBeFocused();
    expect(await page.evaluate(()=>document.body.style.overflow)).toBe('');
  });
});
