import sharp from "sharp";
import { mkdir } from "node:fs/promises";
await mkdir("output/playwright", { recursive: true });
const tiles = await Promise.all(
  Array.from({ length: 33 }, async (_, i) => {
    const number = String(i + 1).padStart(2, "0");
    const input = await sharp(
      `src/assets/images/events/optimized/event-${number}-480.webp`,
    )
      .resize(240, 180)
      .extend({ bottom: 28, background: "#f8f3e9" })
      .composite([
        {
          input: Buffer.from(
            `<svg width="240" height="28"><text x="10" y="20" font-size="16">Event ${number}</text></svg>`,
          ),
          top: 180,
          left: 0,
        },
      ])
      .png()
      .toBuffer();
    return { input, top: Math.floor(i / 6) * 208, left: (i % 6) * 240 };
  }),
);
await sharp({
  create: { width: 1440, height: 1248, channels: 3, background: "#f8f3e9" },
})
  .composite(tiles)
  .png()
  .toFile("output/playwright/photography-contact-sheet.png");
