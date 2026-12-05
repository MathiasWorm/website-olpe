/**
 * Erzeugt das Pixelart-Favicon (kleines Haus auf quadratischem Hintergrund)
 * aus einem 16×16-Raster in den Theme-Farben aus src/styles/global.css.
 *
 * Ausgabe in public/: favicon.svg, favicon.ico (16/32/48 px), apple-touch-icon.png
 * Aufruf: npm run favicon:generate
 */
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Theme-Farben (oklch aus global.css, nach sRGB umgerechnet)
const palette = {
  B: '#251c17', // espresso-900 – Hintergrund (wie theme-color)
  K: '#554339', // espresso-700 – Schornstein
  R: '#c7734b', // terra-500 – Dach
  r: '#a14d2f', // terra-700 – Dachtraufe
  C: '#f9f2e9', // cream-100 – Wände
  W: '#e0bd97', // oak-300 – warm beleuchtete Fenster
  D: '#853d26', // terra-800 – Tür
  G: '#6a7d47', // olive-500 – Wiese
};

// "." = transparent (abgerundete Pixel-Ecken)
const grid = [
  '.BBBBBBBBBBBBBB.',
  'BBBBBBBBBBBBBBBB',
  'BBBBBBBBBBKKBBBB',
  'BBBBBBBRRBKKBBBB',
  'BBBBBBRRRRKKBBBB',
  'BBBBBRRRRRRKBBBB',
  'BBBBRRRRRRRRBBBB',
  'BBBRRRRRRRRRRBBB',
  'BBrrrrrrrrrrrrBB',
  'BBBCCCCCCCCCCBBB',
  'BBBCWWCCCCWWCBBB',
  'BBBCWWCDDCWWCBBB',
  'BBBCCCCDDCCCCBBB',
  'BBBCCCCDDCCCCBBB',
  'BGGGGGGGGGGGGGGB',
  '.BBBBBBBBBBBBBB.',
];

const size = grid.length;
if (grid.some((row) => row.length !== size)) {
  throw new Error('Favicon-Raster muss quadratisch sein');
}

// SVG: ein <rect> pro zusammenhängendem Farblauf je Zeile
const rects = [];
grid.forEach((row, y) => {
  let x = 0;
  while (x < size) {
    const key = row[x];
    let end = x;
    while (end < size && row[end] === key) end++;
    if (key !== '.') {
      rects.push(
        `<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="${palette[key]}"/>`,
      );
    }
    x = end;
  }
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">
${rects.join('\n')}
</svg>
`;

/** RGBA-Rohdaten des Rasters; `fill` ersetzt transparente Pixel. */
function raw(fill) {
  const buf = Buffer.alloc(size * size * 4);
  grid.forEach((row, y) =>
    [...row].forEach((key, x) => {
      const hex = palette[key] ?? fill;
      const i = (y * size + x) * 4;
      if (!hex) return; // transparent
      buf[i] = parseInt(hex.slice(1, 3), 16);
      buf[i + 1] = parseInt(hex.slice(3, 5), 16);
      buf[i + 2] = parseInt(hex.slice(5, 7), 16);
      buf[i + 3] = 255;
    }),
  );
  return sharp(buf, { raw: { width: size, height: size, channels: 4 } });
}

const png = (px, fill) =>
  raw(fill).resize(px, px, { kernel: 'nearest' }).png().toBuffer();

// ICO-Container mit eingebetteten PNGs
async function ico(sizes) {
  const images = await Promise.all(sizes.map((s) => png(s)));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(sizes[i] % 256, e);
    header.writeUInt8(sizes[i] % 256, e + 1);
    header.writeUInt16LE(1, e + 4); // Farbebenen
    header.writeUInt16LE(32, e + 6); // Bit pro Pixel
    header.writeUInt32LE(img.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.length;
  });
  return Buffer.concat([header, ...images]);
}

// Apple Touch Icon: 11-fach vergrößert (176 px) + 2 px Rand = 180 px, ohne Transparenz
const appleTouch = await sharp(await png(176, palette.B))
  .extend({ top: 2, bottom: 2, left: 2, right: 2, background: palette.B })
  .png()
  .toBuffer();

await writeFile('public/favicon.svg', svg);
await writeFile('public/favicon.ico', await ico([16, 32, 48]));
await writeFile('public/apple-touch-icon.png', appleTouch);
console.log(
  'Favicon erzeugt: public/favicon.svg, favicon.ico, apple-touch-icon.png',
);
