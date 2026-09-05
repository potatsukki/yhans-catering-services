import fs from 'node:fs';
function edit(p,fn){fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8')));}
edit('src/data/gallery.ts',s=>"import { responsiveAssets } from './responsiveAssets';\n"+s.replace('export const GALLERY: Record<GalleryKey, ImageAsset> = {','const SOURCE_GALLERY: Record<GalleryKey, ImageAsset> = {')+'\nexport const GALLERY = Object.fromEntries(Object.entries(SOURCE_GALLERY).map(([key, asset]) => [key, {...asset, ...responsiveAssets[asset.src]}])) as Record<GalleryKey, ImageAsset>;\n');
edit('e2e/mobile.spec.ts',s=>s.replace("page.getByLabel('Category',{exact:true})","page.getByRole('combobox',{name:'Category',exact:true})"));
