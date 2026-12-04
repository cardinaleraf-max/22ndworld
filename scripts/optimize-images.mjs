// Converte le immagini /public/brand (jpg/png) in WebP alla loro dimensione reale massima.
// Gli originali vengono spostati in archive/brand-originals/ (backup, non serviti dal sito).
// Uso: node scripts/optimize-images.mjs
import sharp from "sharp";
import { readdir, mkdir, rename, stat } from "node:fs/promises";
import path from "node:path";

const SRC = "public/brand";
const BACKUP = "archive/brand-originals";
// larghezza massima a cui l'immagine viene mostrata (px reali, retina inclusa)
const MAX_W = 1920;

await mkdir(BACKUP, { recursive: true });
for (const f of await readdir(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue;
  const src = path.join(SRC, f);
  const out = path.join(SRC, f.replace(/\.(jpe?g|png)$/i, ".webp"));
  const isPng = /\.png$/i.test(f);
  await sharp(src)
    .resize({ width: MAX_W, withoutEnlargement: true })
    .webp(isPng ? { quality: 90, alphaQuality: 100, effort: 6 } : { quality: 82, effort: 6, smartSubsample: true })
    .toFile(out);
  const [a, b] = [(await stat(src)).size, (await stat(out)).size];
  await rename(src, path.join(BACKUP, f));
  console.log(`${f} ${(a / 1024).toFixed(0)}KB -> ${path.basename(out)} ${(b / 1024).toFixed(0)}KB`);
}
