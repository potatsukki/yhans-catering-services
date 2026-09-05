async (page) => {
  const issues=[];
  const collect=msg=>{if(['warning','error'].includes(msg.type()))issues.push(msg.text());};
  page.on('console',collect);
  for(const [size,width,height] of [['mobile',382,698],['desktop',1440,900]]) {
    await page.setViewportSize({width,height});
    await page.goto('http://127.0.0.1:4173/about-contact');
    await page.locator('#main-content').waitFor();
    for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=550){await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await page.waitForTimeout(80);}
    await page.locator('#where-to-find-us').scrollIntoViewIfNeeded();
    await page.waitForTimeout(3000);
    await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{}))));
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    await page.waitForTimeout(300);
    await page.screenshot({path:`output/playwright/refinement/about-${size}.png`,fullPage:true});
  }
  const routes=[];
  for(const route of ['/','/packages','/events','/about-contact']) {
    await page.goto('http://localhost:5173'+route);
    await page.locator('#main-content').waitFor();
    await page.waitForTimeout(500);
    routes.push({route,heading:await page.locator('h1').getAttribute('aria-label')});
  }
  page.off('console',collect);
  return {routes,issues};
}
