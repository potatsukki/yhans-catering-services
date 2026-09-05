async (page) => {
  const output=[];
  await page.setViewportSize({ width:382,height:698 });
  for(const [name,route,selectors] of [
    ['home','/', ['[data-testid=home-hero]', '[data-testid=services-scroller]', '[data-testid=testimonials-section]', 'main > section:nth-of-type(7)', 'footer']],
    ['about','/about-contact',['#story','#booking-process','#contact','#where-to-find-us','#helpful-information']],
    ['grazing','/packages#grazing-table',['#grazing-table']],
    ['packed','/packages#packed-meals',['[data-testid=packed-meals-feature]','[data-testid=packed-meals-catalog]']],
    ['extras','/packages#additional-services',['#additional-services']],
    ['events','/events',['#events-gallery']]
  ]) {
    await page.goto('http://localhost:5173'+route);
    await page.evaluate(()=>document.fonts.ready);
    for(const [index,selector] of selectors.entries()) {
      const el=page.locator(selector);
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(180);
      await el.screenshot({ path:`output/playwright/design-audit/${name}-detail-${index}.png` });
      output.push({name,selector,...await el.evaluate(el=>({height:Math.round(el.getBoundingClientRect().height),top:Math.round(el.getBoundingClientRect().top+window.scrollY)}))});
    }
  }
  return output;
}
