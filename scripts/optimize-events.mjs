import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const source = path.resolve('src/assets/images/events');
const destination = path.join(source, 'optimized');
await mkdir(destination, { recursive: true });
let total = 0;
for (const file of (await readdir(source)).filter(file => /^event-\d+\.png$/.test(file))) {
  for (const width of [480, 960, 1448]) {
    const result = await sharp(path.join(source, file)).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality: width === 480 ? 76 : 82 }).toFile(path.join(destination, file.replace('.png', `-${width}.webp`)));
    total += result.size;
  }
}
console.log(`Generated responsive event photos: ${(total / 1e6).toFixed(2)} MB across all sizes.`);
