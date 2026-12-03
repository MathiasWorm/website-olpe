import type { ImageMetadata } from 'astro';

// Lädt alle vorhandenen Fotos. Fehlen sie (z. B. in der CI, weil die Fotos nicht
// committet werden), liefert getPhoto() undefined und die Komponenten zeigen Platzhalter.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

const byName = new Map(
  Object.entries(files).map(([path, mod]) => [
    path.split('/').pop() ?? path,
    mod.default,
  ]),
);

export function getPhoto(file: string): ImageMetadata | undefined {
  return byName.get(file);
}
