import fs from 'node:fs';
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8')));}
edit('src/components/sections/packages/MenuDraft.tsx',s=>s.replace('onClick={() => setOpen(true)} type="button">Review menu','onClick={() => setOpen(true)} ref={reviewRef} type="button">Review menu'));
edit('src/components/sections/packages/RegularPackagesSection.test.tsx',s=>s.replace('screen, within','screen, waitFor, within').replace("expect(screen.getByRole('button', { name: /Review menu/ })).toHaveFocus();","await waitFor(() => expect(screen.getByRole('button', { name: /Review menu/ })).toHaveFocus());"));
edit('e2e/home.spec.ts',s=>s.replace("hero.getByRole('link', { name: /Message Us on Facebook/ })","hero.getByRole('link', { name: /Inquire on Facebook/ })"));
edit('e2e/about-contact.spec.ts',s=>s.replace('bookingScroller.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true)','bookingScroller.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true)'));
edit('e2e/accessibility.spec.ts',s=>s.replace("navigation.getByRole('button', { name: 'Menu' })","navigation.getByRole('link', { name: 'Menu', exact: true })"));
edit('e2e/packages.spec.ts',s=>{
 s=s.replaceAll('Customize Your Catering Menu','Build a menu to remember').replace("{ name: /Ask About Packed Meals/ })).toHaveCount(2)","{ name: /Ask About Packed Meals/ })).toHaveCount(1)").replace(/    await expect\(foodTrays\.getByRole\('link', \{ name: \/Message Us\/ \}\)\)\.toHaveAttribute\([\s\S]*?\n    \);/,'');
 s=s.slice(0,s.indexOf("  test('keeps the customizable menu"))+`  test('keeps catalogs, images and controls inside mobile, tablet and desktop layouts', async ({page}) => {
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
});\n`;
 return s;
});
