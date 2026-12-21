// Builds the responsive hero image ladder (WebP + JPEG) from the master PNG.
// Usage: npm run optimize:images
// Master: assets/hero-clinic-source.png
import sharp from 'sharp';
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'assets/hero-clinic-source.png');
const outDir = path.join(root, 'public/images');
const widths = [640, 960, 1184];

if (!existsSync(src)) {
  console.error(`Missing source image: ${src}`);
  process.exit(1);
}

const kb = (file) => `${(statSync(file).size / 1024).toFixed(0)} KB`;

for (const width of widths) {
  const base = sharp(src).resize({ width, withoutEnlargement: true });

  const webp = path.join(outDir, `hero-clinic-${width}.webp`);
  const jpg = path.join(outDir, `hero-clinic-${width}.jpg`);

  await base.clone().webp({ quality: 78 }).toFile(webp);
  await base.clone().jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(jpg);

  console.log(`${width}w  webp ${kb(webp)}  jpg ${kb(jpg)}`);
}
