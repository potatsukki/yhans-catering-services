async (page) => {
  const states = [
    ['home', '/'],
    ['catering', '/packages'],
    ['grazing', '/packages#grazing-table'],
    ['packed', '/packages#packed-meals'],
    ['trays', '/packages#food-trays'],
    ['extras', '/packages#additional-services'],
    ['events', '/events'],
    ['about', '/about-contact'],
    ['404', '/missing-page-audit'],
  ];
  const output = [];
  for (const width of [382]) {
    await page.setViewportSize({ width, height: width === 382 ? 698 : 900 });
    for (const [name, route] of states) {
      await page.goto('http://localhost:5173' + route);
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
          window.scrollTo(0, y);
          await new Promise(resolve => setTimeout(resolve, 40));
        }
      });
      await page.locator('main img').evaluateAll(images => Promise.all(images.filter(img => img.complete).map(img => img.decode().catch(() => {}))));
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `output/playwright/design-audit/${name}-${width}.png`, fullPage: true });
      output.push(await page.evaluate(({name, width}) => ({
        name, width, height: document.documentElement.scrollHeight,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        headings:[...document.querySelectorAll('main h1,main h2,main h3')].map(el => el.textContent.trim()),
        sections:[...document.querySelectorAll('main > section, main [role=tabpanel]:not([hidden]) section')].map(el=>({name: el.getAttribute('aria-labelledby'), height:Math.round(el.getBoundingClientRect().height)}))
      }), {name, width}));
    }
  }
  console.log(JSON.stringify(output));
}
