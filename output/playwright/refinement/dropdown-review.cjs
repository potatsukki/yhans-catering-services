async (page) => {
  const result = [];
  const touch = await page.context().browser().newContext({ viewport: { width: 382, height: 698 }, hasTouch: true, isMobile: true });
  const phone = await touch.newPage();
  for (const [device, current, width, height] of [['mobile', phone, 382, 698], ['desktop', page, 1440, 900]]) {
    await current.setViewportSize({width, height});
    await current.emulateMedia({ reducedMotion: 'reduce' });
    for (const [name, route, label, choice] of [['catering', '/packages', 'Category', 'Chicken'], ['trays', '/packages#food-trays', 'Category', 'Fish & Seafood'], ['events', '/events', 'Explore by category', 'Birthdays']]) {
      await current.goto('http://localhost:5173' + route);
      await current.locator('#main-content').waitFor();
      const trigger = current.getByRole('combobox', {name: label, exact: true});
      await trigger.scrollIntoViewIfNeeded();
      await trigger.evaluate((el, top) => window.scrollTo({top: scrollY + el.getBoundingClientRect().top - top, behavior:'instant'}), height - 110);
      if (device === 'mobile') await trigger.tap(); else await trigger.click();
      const panel = current.getByRole('listbox');
      await panel.waitFor();
      const box = await panel.boundingBox();
      if (box.x < 0 || box.y < 0 || box.x + box.width > width + 1 || box.y + box.height > height + 1) throw new Error('Dropdown outside viewport: ' + JSON.stringify({device,name,box}));
      await current.screenshot({path: `output/playwright/refinement/dropdown-${name}-${device}.png`});
      await current.addScriptTag({path:'node_modules/axe-core/axe.min.js'});
      const violations = await current.evaluate(async () => (await window.axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(item => ({id:item.id,impact:item.impact})));
      if (violations.some(item => ['serious','critical'].includes(item.impact))) throw new Error(JSON.stringify(violations));
      const option = current.getByRole('option', {name: choice, exact: true});
      if (device === 'mobile') await option.tap(); else await option.click();
      if (!(await trigger.textContent()).includes(choice)) throw new Error('Selection did not update');
      if (await panel.count()) throw new Error('Panel stayed open');
      await trigger.click();
      await current.keyboard.press('Home');
      await current.keyboard.press('Enter');
      await trigger.click();
      await current.keyboard.press('Escape');
      if (!(await trigger.evaluate(el => document.activeElement === el))) throw new Error('Focus lost');
      result.push({device,name,box,violations});
    }
  }
  await touch.close();
  return result;
}
