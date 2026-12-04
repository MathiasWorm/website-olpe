# Fotos der Ferienwohnung

Hier liegen die **aufbereiteten Master-Bilder** (JPEG, max. 2400 px, ohne Metadaten).
Astro erzeugt daraus beim Build AVIF/WebP in mehreren Breiten – Originale gehören **nicht**
ins Repository.

## Neues Foto hinzufügen oder ersetzen

1. Original in `temp/` ablegen (gitignored) und nach dem Muster `NN-raum-detail.ext` benennen
   (Kleinbuchstaben, Bindestriche, englisch), z. B. `01-kitchen-dining.png`.
2. Aufbereiten:
   ```sh
   npm run photos:optimize -- temp
   ```
3. Datei, Alt-Text und Bildunterschrift in `src/data/photos.ts` eintragen.

Nur Fotos committen, die auf der Seite verwendet werden.
