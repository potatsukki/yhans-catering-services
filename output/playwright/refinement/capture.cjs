async (page) => {
 await page.setViewportSize({width:382,height:698});
 await page.goto('http://127.0.0.1:4173/');
 await page.evaluate(()=>localStorage.removeItem('yhans-menu-draft-v1'));
 const results=[];
 for(const [name,url] of [['home','/'],['catering','/packages'],['grazing','/packages#grazing-table'],['packed','/packages#packed-meals'],['trays','/packages#food-trays'],['extras','/packages#additional-services'],['events','/events'],['about','/about-contact'],['404','/missing']]) {
  await page.goto('http://127.0.0.1:4173'+url);
  await page.locator('#main-content').waitFor();
  for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=550){await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await page.waitForTimeout(100);}
  await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.loading!=='lazy'||i.complete||i.getBoundingClientRect().width>0).map(i=>i.decode().catch(()=>{}))));
  const metrics=await page.evaluate(()=>({height:document.documentElement.scrollHeight, width:document.documentElement.scrollWidth,footer:Math.round(document.querySelector('footer').getBoundingClientRect().height), broken:[...document.querySelectorAll('img')].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),contact:document.querySelector('#contact')?.offsetTop}));
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await page.waitForTimeout(300);
  await page.screenshot({path:'output/playwright/refinement/'+name+'-mobile.png',fullPage:true});
  await page.screenshot({path:'output/playwright/refinement/'+name+'-first.png'});
  results.push({name,...metrics});
 }
 return results;
}
