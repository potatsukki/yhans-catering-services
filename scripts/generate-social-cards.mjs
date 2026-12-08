import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const logo = 'src/assets/brand/yhans-logo.png';
const photos = 'src/assets/images/';
const cards = [
  ['home', 'Event catering', 'beef-kare-kare-tray.webp'],
  ['menu', 'Filipino menu', 'lumpiang-shanghai-menu.webp'],
  ['events', 'Catering in action', 'events/optimized/event-02-1448.webp'],
  ['about', 'Meet Yhan’s Catering', 'about/yhans-catering-crew.jpg'],
  ['full-service-catering', 'Full-service catering', 'full-catering-team.webp'],
  ['grazing-tables', 'Grazing tables', 'grazing-table-complete-spread.webp'],
  ['food-trays', 'Filipino food trays', 'pancit-canton-tray.webp'],
  ['packed-meals', 'Packed meals', 'packed-meals-group-order.webp'],
];

await mkdir('public/social', { recursive: true });
const brand = await sharp(logo).resize(600, 200).png().toBuffer();
await sharp(brand).toFile('public/brand-logo.png');
const smallLogo = await sharp(brand).resize(160, 54).toBuffer();
await sharp({
  create: { width: 180, height: 180, channels: 3, background: '#f8f3e9' },
}).composite([{ input: smallLogo, top: 63, left: 10 }]).png().toFile('public/apple-touch-icon.png');

const favicon = await sharp(brand).resize(88, 30).toBuffer();
await sharp({
  create: { width: 96, height: 96, channels: 3, background: '#f8f3e9' },
}).composite([{ input: favicon, top: 33, left: 4 }]).png().toFile('public/tab-logo.png');

const lockup = await sharp(brand).resize(320, 107).toBuffer();
for (const [name, headline, photo] of cards) {
  const cover = await sharp(photos + photo).resize(650, 630, { fit: 'cover', position: 'centre' }).toBuffer();
  const typography = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">' +
      '<rect x="550" width="10" height="630" fill="#d8ae4b"/>' +
      '<path d="M70 296h410" stroke="#a67e29"/>' +
      '<text x="70" y="370" fill="#491824" font-family="Georgia,DejaVu Serif,serif" font-size="47">' + headline + '</text>' +
      '<text x="70" y="424" fill="#43362e" font-family="Arial,DejaVu Sans,sans-serif" font-size="25">Fairview, Quezon City</text>' +
    '</svg>',
  );
  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: '#f8f3e9' },
  }).composite([
    { input: cover, top: 0, left: 550 },
    { input: typography },
    { input: lockup, top: 133, left: 70 },
  ]).jpeg({ quality: 84, mozjpeg: true }).toFile('public/social/' + name + '.jpg');
}
await sharp('public/social/home.jpg').webp({ quality: 82 }).toFile('public/og.webp');
await sharp('public/social/home.jpg').jpeg({ quality: 84, mozjpeg: true }).toFile('public/og.jpg');
