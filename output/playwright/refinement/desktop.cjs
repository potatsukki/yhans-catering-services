async (page) => {
 await page.setViewportSize({width:1440,height:900});
 await page.goto('http://127.0.0.1:4173/');
 await page.evaluate(()=>localStorage.removeItem('yhans-menu-draft-v1'));
 const results=[];
 for(const [name,url] of [['home','/'],['catering','/packages'],['grazing','/packages#grazing-table'],['packed','/packages#packed-meals'],['trays','/packages#food-trays'],['extras','/packages#additional-services'],['events','/events'],['about','/about-contact'],['404','/missing']]) {
  await page.goto('http://127.0.0.1:4173'+url);
  await page.locator('#main-content').waitFor();
  for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=760){await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await page.waitForTimeout(100);}
  await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.loading!=='lazy'||i.complete||i.getBoundingClientRect().width>0).map(i=>i.decode().catch(()=>{}))));
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await page.waitForTimeout(350);
  await page.screenshot({path:'output/playwright/refinement/'+name+'-desktop.png',fullPage:true});
  await page.screenshot({path:'output/playwright/refinement/'+name+'-desktop-first.png'});
  results.push({name,...await page.evaluate(()=>({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length}))});
 }
 return results;
}
