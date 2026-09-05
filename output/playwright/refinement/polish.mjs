import fs from 'node:fs';
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8')));}
edit('src/data/gallery.ts',s=>s.replace('[key, {...asset, ...responsiveAssets[asset.src]}]', '[key, {...asset, ...responsiveAssets[asset.src], ...(key === "buffetHero" ? {srcSet: responsiveAssets[asset.src].srcSet + ", " + asset.src + " " + asset.width + "w"} : {})}]'));
edit('src/data/eventPhotos.ts',s=>s.replace('event01Url + " 960w", fullSrc:', 'event01Url + " 960w, " + event01Full + " 1448w", fullSrc:'));
edit('src/components/sections/about/ContactSection.tsx',s=>s.replace('mt-1 block break-words text-base font-semibold','mt-1 block break-words text-sm font-semibold'));
edit('src/components/sections/about/StorySection.tsx',s=>s.replace('h-64 overflow-hidden sm:h-full sm:min-h-80','h-72 overflow-hidden sm:h-[26rem] lg:h-[28rem]'));
edit('src/components/sections/home/ServicesGrid.tsx',s=>s.replace("'food-trays': 'foodTrays'", "'food-trays': 'foodTraysFeature'"));
edit('src/components/ui/ResponsiveImage.tsx',s=>s.replace("${eager ? '' : 'image-reveal'} ", '').replace("${isLoaded ? 'opacity-100' : 'opacity-0'} ", ''));
