import fs from 'node:fs';
const p='output/playwright/refinement/interaction-check.cjs';
let s=fs.readFileSync(p,'utf8');
s=s.replace("await page.goto(origin+'/packages');", "await page.goto(origin+'/packages');\n await page.evaluate(()=>localStorage.removeItem('yhans-menu-draft-v1'));\n await page.reload();");
fs.writeFileSync(p,s);
