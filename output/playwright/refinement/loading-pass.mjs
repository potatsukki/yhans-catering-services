import fs from 'node:fs';
let html=fs.readFileSync('index.html','utf8');
html=html.replace(/      #initial-loading-screen \{[\s\S]*?(?=      #crawlable-site-summary \{)/,'      body { margin: 0; background: #fffdf8; }\n');
html=html.replace('    <noscript><style>#initial-loading-screen { display: none; }</style></noscript>\n','');
html=html.replace(/      <div id="initial-loading-screen"[\s\S]*?      <main id="crawlable-site-summary">/,'      <main id="crawlable-site-summary">');
html=html.replace('        <header>\n          <p>', '        <header>\n          <img src="/src/assets/images/optimized/yhans-logo-640.webp" alt="Yhan\'s Catering Services logo" width="230" height="77" style="max-width:100%;object-fit:contain" />\n          <p>');
fs.writeFileSync('index.html',html);
let s=fs.readFileSync('src/pages/RouteStates.tsx','utf8').replace("import { useLocation, useRevalidator }", "import { useLocation }").replace('  const revalidator = useRevalidator();\n','').replace('onClick={() => { void revalidator.revalidate(); }}','onClick={() => window.location.reload()}');
fs.writeFileSync('src/pages/RouteStates.tsx',s);
for(const p of ['output/playwright/refinement/desktop.cjs','output/playwright/refinement/capture.cjs']) {
 let s=fs.readFileSync(p,'utf8').replaceAll('http://localhost:5173','http://127.0.0.1:4173').replace("await page.locator('h1').waitFor();","await page.locator('#main-content').waitFor();");
 fs.writeFileSync(p,s);
}
