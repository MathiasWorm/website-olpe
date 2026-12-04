#!/usr/bin/env node
/**
 * Bereitet Original-Fotos für das Repository auf.
 *
 * Aufruf:  npm run photos:optimize -- <eingabe-ordner> [ausgabe-ordner]
 * Beispiel: npm run photos:optimize -- temp
 *
 * - verarbeitet nur Dateien nach dem Muster NN-name.(jpg|jpeg|png|webp|heic|tif)
 * - dreht anhand der EXIF-Ausrichtung und entfernt alle Metadaten (EXIF/GPS)
 * - verkleinert auf max. 2400 px (lange Kante), vergrößert nie
 * - speichert als progressives JPEG (mozjpeg, Qualität 85) als hochwertiges Master-Bild
 *
 * Die eigentlichen Auslieferungsformate (AVIF/WebP in mehreren Breiten) erzeugt
 * Astro beim Build aus diesen Master-Bildern.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import { basename, extname, join, resolve } from 'node:path';
import sharp from 'sharp';

const MAX_EDGE = 2400;
const QUALITY = 85;
const PATTERN = /^\d{2}-[a-z0-9-]+\.(jpe?g|png|webp|heic|tiff?)$/i;

const [inputArg, outputArg = 'src/assets/photos'] = process.argv.slice(2);
if (!inputArg) {
  console.error(
    'Aufruf: npm run photos:optimize -- <eingabe-ordner> [ausgabe-ordner]',
  );
  process.exit(1);
}

const inputDir = resolve(inputArg);
const outputDir = resolve(outputArg);
await mkdir(outputDir, { recursive: true });

const files = (await readdir(inputDir)).filter((f) => PATTERN.test(f)).sort();
if (files.length === 0) {
  console.error(
    `Keine passenden Dateien (NN-name.ext) in ${inputDir} gefunden.`,
  );
  process.exit(1);
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;
let totalIn = 0;
let totalOut = 0;

for (const file of files) {
  const src = join(inputDir, file);
  const out = join(
    outputDir,
    `${basename(file, extname(file)).toLowerCase()}.jpg`,
  );
  const info = await sharp(src)
    .rotate()
    .resize({
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
    .toFile(out);
  const sizeIn = (await stat(src)).size;
  totalIn += sizeIn;
  totalOut += info.size;
  console.log(
    `${file.padEnd(36)} ${kb(sizeIn).padStart(8)} → ${kb(info.size).padStart(7)}  (${info.width}×${info.height})`,
  );
}

console.log(`\n${files.length} Bilder: ${kb(totalIn)} → ${kb(totalOut)}`);
