async (page) => {
  const map=page.locator('#where-to-find-us iframe');
  await map.scrollIntoViewIfNeeded();
  await page.waitForTimeout(3000);
  await page.screenshot({path:'output/playwright/design-audit/map-mobile-settled.png'});
  const mapFrames=page.frames().map(frame=>frame.url());
  await page.setViewportSize({width:1440,height:900});
  await page.goto('http://localhost:5173/events');
  const photos=page.locator('#events-gallery img');
  await photos.evaluateAll(images=>Promise.all(images.map(img=>img.decode().catch(()=>{}))));
  const initialImages=await photos.evaluateAll(images=>images.map(img=>({src:img.currentSrc, renderedWidth:Math.round(img.getBoundingClientRect().width),naturalWidth:img.naturalWidth,bytes:performance.getEntriesByName(img.currentSrc).at(-1)?.decodedBodySize})));
  const pages=[];
  for(let index=1;index<=7;index++) {
    await photos.evaluateAll(images=>Promise.all(images.map(img=>img.decode().catch(()=>{}))));
    await page.locator('#events-gallery').screenshot({path:`output/playwright/design-audit/events-page-${index}.png`});
    pages.push({page:index,count:await photos.count()});
    if(index<7) await page.getByRole('button',{name:'Next page',exact:true}).click();
  }
  return {mapFrames,initialImages,pages};
}
