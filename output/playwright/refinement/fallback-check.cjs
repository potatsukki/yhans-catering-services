async (page) => {
 const browser=page.context().browser();
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:382,height:698}});
 const staticPage=await context.newPage();
 const results=[];
 for(const url of ['/','/packages','/events','/about-contact']) {
   await staticPage.goto('http://127.0.0.1:4173'+url);
   results.push({url,heading:await staticPage.locator('h1').innerText(),phone:await staticPage.locator('a[href="tel:+639566755148"]').isVisible(),overlay:await staticPage.locator('#initial-loading-screen').count()});
 }
 await staticPage.screenshot({path:'output/playwright/refinement/no-javascript.png'});
 await context.close();
 await page.setViewportSize({width:382,height:698});
 await page.route('**/assets/hero-buffet*',route=>route.abort());
 await page.goto('http://127.0.0.1:4173/packages');
 await page.locator('#main-content').waitFor();
 await page.getByTestId('packages-hero').getByAltText('Image unavailable').waitFor();
 const fallback=await page.getByTestId('packages-hero').getByRole('img').getAttribute('src');
 await page.screenshot({path:'output/playwright/refinement/image-fallback.png'});
 await page.unroute('**/assets/hero-buffet*');
 return {noJavaScript:results,fallback};
}
