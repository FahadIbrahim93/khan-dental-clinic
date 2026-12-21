// Downloads the optimized hero image ladder from the live site when the files
// are not in public/images yet. The image files are not stored in git to keep
// the repo small; run `npm run optimize:images` to rebuild them from the master.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public/images');
const base = process.env.HERO_IMAGE_BASE ?? 'https://khan-dental-preview-avwpn8.freebuff.site';
const files = [640, 960, 1184].flatMap((w) => [
  `hero-clinic-${w}.webp`,
  `hero-clinic-${w}.jpg`,
]);

mkdirSync(outDir, { recursive: true });

for (const file of files) {
  const dest = path.join(outDir, file);
  if (existsSync(dest)) continue;

  const url = `${base}/images/${file}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`Could not fetch ${url} (HTTP ${res.status})`);
    process.exit(1);
  }
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`fetched ${file}`);
}
