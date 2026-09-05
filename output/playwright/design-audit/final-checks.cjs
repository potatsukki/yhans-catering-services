async (page) => {
  await page.keyboard.press('Escape');
  const browser=page.context().browser();
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:382,height:698}});
  const fallback=await context.newPage();
  const results=[];
  for(const route of ['/','/packages','/events','/about-contact']) {
    await fallback.goto('http://localhost:5173'+route);
    results.push({route,heading:await fallback.locator('h1').allTextContents(),phone:await fallback.locator('a[href^="tel:"]').count()});
  }
  await fallback.screenshot({path:'output/playwright/design-audit/no-js-fallback.png',fullPage:true});
  await context.close();
  return results;
}
