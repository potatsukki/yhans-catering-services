import fs from 'node:fs';
for(const p of ['src/components/ui/ZoomableImage.tsx','src/components/sections/packages/MenuDraft.tsx']) fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace('ui-enter fixed','fixed'));
let css=fs.readFileSync('src/styles/index.css','utf8').replace('.menu-panel-enter, .ui-enter {','.menu-panel-enter {').replace('from { opacity: 0.6; }','from { opacity: 0.9; }').replace('.image-reveal { transition: opacity var(--motion-fast) var(--motion-ease); }','');
css += '\n.ui-enter { animation: panel-enter var(--motion-fast) var(--motion-ease); }\n@keyframes panel-enter { from { transform: translateY(-4px); } to { transform: translateY(0); } }\n@media (prefers-reduced-motion: reduce) { .ui-enter { animation: none; } }\n';
fs.writeFileSync('src/styles/index.css',css);
for(const p of ['e2e/mobile.spec.ts','e2e/navigation.spec.ts','src/components/layout/Header.test.tsx','src/components/sections/packages/RegularPackagesSection.test.tsx','src/data/eventPhotos.ts','src/pages/EventsPage.test.tsx'])fs.writeFileSync(p,fs.readFileSync(p,'utf8').trimEnd()+'\n');
