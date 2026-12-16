import sharp from 'sharp';

for (const name of ['hero-buffet', 'food-trays-feature', 'beef-kare-kare-tray', 'lumpiang-shanghai-menu']) {
  const widths = name === 'hero-buffet' ? [480, 960, 1448, 1916] : [480, 960, 1448];
  for (const width of widths) {
    const base = 'src/assets/images/';
    await sharp(base + name + '.webp').rotate().resize({ width, withoutEnlargement: true })
      .avif({ quality: width === 1916 ? 72 : 53, effort: 6 }).toFile(base + 'optimized/' + name + '-' + width + '.avif');
  }
}
