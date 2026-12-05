# Ferienwohnung Olpe – Projektleitfaden

Statische Website für eine Ferienwohnung in Olpe (Sauerland), gehostet auf **GitHub Pages**.
Buchungen laufen über **Holidu.de**: Die Website verlinkt dorthin und wickelt selbst keine Buchungen ab.

## Stack

- **Astro 7** mit statischem Output (`output: 'static'`), **TypeScript strict**
- **Tailwind CSS v4** über `@tailwindcss/vite`, Einstieg ist `src/styles/global.css`
- **@astrojs/sitemap**
- Node-Version steht in `.node-version` (lokal über `fnm` verwaltet)
- Paketmanager: **npm** (`package-lock.json` wird committet)

## Befehle

| Befehl                            | Zweck                                                    |
| --------------------------------- | -------------------------------------------------------- |
| `npm run dev`                     | Dev-Server (http://localhost:4321/website-olpe/)         |
| `npm run build`                   | Produktions-Build nach `dist/`                           |
| `npm run preview`                 | Build lokal ansehen                                      |
| `npm run check`                   | Typprüfung (`astro check`)                               |
| `npm run lint`                    | ESLint                                                   |
| `npm run format`                  | Prettier (schreibt)                                      |
| `npm run verify`                  | Alles, was die CI prüft. **Vor jedem Commit ausführen.** |
| `npm run photos:optimize -- temp` | Fotos aus `temp/` aufbereiten → `src/assets/photos/`     |

Den Dev-Server im Hintergrund starten: `npx astro dev --background`
(verwalten mit `astro dev stop | status | logs`).

## Struktur

```
src/
  assets/photos/             # Aufbereitete Fotos (JPEG-Master, via photos:optimize)
  components/                # Hero, Gallery, Testimonials, BookingCta, …
  data/                      # Stammdaten: apartment.ts, photos.ts, reviews.ts (Texte als { de, en })
  i18n/                      # Sprachen, Routen je Sprache (index.ts), UI-Texte (ui.ts)
  layouts/                   # BaseLayout (HTML/SEO), LegalLayout
  lib/holidu.ts              # Links zum Holidu-Inserat (checkin/checkout/adults)
  lib/photos.ts              # Foto-Lookup, Platzhalter wenn Datei fehlt
  lib/url.ts                 # url()-Helper für base-sichere interne Links
  pages/                     # Dateibasiertes Routing (Deutsch im Root, Englisch unter en/)
  styles/global.css          # Tailwind-Einstieg und Theme (Farben, Fonts)
public/                      # Statische Dateien, unverändert ausgeliefert
.github/workflows/           # ci.yml (PR-Checks), deploy.yml (GitHub Pages)
```

## Regeln

### Hosting und Architektur

- GitHub Pages ist **rein statisch**: keine SSR, keine API-Routen, keine Server-Endpunkte.
- **Keine Secrets im Frontend.** API-Schlüssel (z. B. Holidu) gehören nie in den Client-Code.
  Daten, die Secrets brauchen, werden zur **Build-Zeit** in einer GitHub Action geladen
  (Secrets über `secrets.*`) oder später über einen separaten Serverless-Proxy.
- Die Seite läuft unter einem **base-Pfad** (`/website-olpe`). Interne Links und Dateien aus
  `/public` **immer** über `url()` aus `src/lib/url.ts` bauen, nie als hartkodiertes `/pfad`.
- JavaScript nur dort, wo es nötig ist (Astro Islands mit `client:visible` / `client:idle`).

### Datenschutz und Recht (Deutschland / DSGVO)

- **Keine externen CDNs** für Schriften, Skripte oder CSS. Schriften selbst hosten (z. B. `@fontsource`).
- Keine Tracking-Cookies; falls Analytics, dann cookielos (Plausible, Umami).
- Externe Einbettungen (Karten, Videos) erst nach Zustimmung laden.
- Impressum und Datenschutzerklärung müssen von jeder Seite aus verlinkt sein.

### Code-Stil

- Prettier und ESLint sind maßgeblich, keine manuellen Stildiskussionen.
- Tailwind-Klassen statt eigener CSS-Dateien; Theme-Tokens in `global.css` (`@theme`).
- Komponenten-Props mit `interface Props` typisieren.
- Inhalte auf Deutsch (Standardsprache `de`), Code und Bezeichner auf Englisch.

### Barrierefreiheit und SEO

- Semantisches HTML, genau eine `<h1>` pro Seite, `alt`-Texte für alle Bilder.
- Jede Seite übergibt `title` und `description` an `BaseLayout`.
- Strukturierte Daten (`src/lib/structured-data.ts`), `robots.txt` und `llms.txt`
  (`src/pages/*.txt.ts`) werden beim Build aus `src/data/` erzeugt. Dort nur Angaben
  aufnehmen, die auch sichtbar auf der Seite stehen (keine erfundenen Fakten, keine genaue Adresse).
- Bilder über `astro:assets` (`<Image />`) einbinden, nicht als rohe `<img>` aus `/public`.
- Fotos der Wohnung immer über `Photo.astro` + `src/data/photos.ts` einbinden.
- Neue Fotos nie direkt committen: Original nach `temp/` (gitignored), dann
  `npm run photos:optimize -- temp` (max. 2400 px, mozjpeg, ohne EXIF/GPS). Nur das
  Ergebnis in `src/assets/photos/` wird committet. Details: `src/assets/photos/README.md`.

### Mehrsprachigkeit (Deutsch / Englisch)

- Deutsch ist Standard und liegt ohne Präfix unter `/`, Englisch unter `/en/`
  (Astro-`i18n`-Routing, rein statisch).
- Keine Texte direkt in Komponenten: Oberflächentexte in `src/i18n/ui.ts` (die englische
  Fassung muss dieselbe Form haben wie die deutsche), Inhalte in `src/data/` als `{ de, en }`.
- Komponenten ermitteln die Sprache über `getLang(Astro.currentLocale)`.
- Neue Seiten mit Übersetzung in `routes` (`src/i18n/index.ts`) eintragen und über
  `localeUrl()` verlinken; `BaseLayout` erzeugt daraus die `hreflang`-Verweise.
- Englische Rechtstexte sind Übersetzungen; maßgeblich ist die deutsche Fassung.

### Bewertungen

- Nur echte, verifizierte Gästebewertungen in `src/data/reviews.ts` eintragen – niemals
  Bewertungen erfinden oder umformulieren (UWG). Übersetzungen als solche kennzeichnen.

## Git-Workflow

- `main` ist geschützt; Änderungen laufen über Feature-Branches und Pull Requests.
- Branch-Namen: `feat/…`, `fix/…`, `chore/…`, `docs/…`
- Commit-Nachrichten nach **Conventional Commits** (`feat: …`, `fix: …`, `chore: …`).
- **Commits und PRs nennen keine KI-Werkzeuge**: kein `Co-Authored-By` für einen KI-Assistenten,
  keine Zeilen wie „Generated with …“, keine Erwähnung von Claude oder anderen Assistenten
  in Commit-Nachrichten, PR-Titeln oder PR-Beschreibungen.

## Dokumentation

- Astro: https://docs.astro.build
- Tailwind CSS: https://tailwindcss.com/docs
