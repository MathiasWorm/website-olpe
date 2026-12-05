# Ferienwohnung Olpe

Website der Ferienwohnung in Olpe (Sauerland). Gebaut mit [Astro](https://astro.build) und
Tailwind CSS, gehostet auf GitHub Pages.

## Entwicklung

Voraussetzung: Node.js (Version siehe `.node-version`), z. B. über [fnm](https://github.com/Schniz/fnm).

```sh
npm install
npm run dev       # http://localhost:4321/website-olpe/
npm run verify    # Format, Lint, Typen, Build – wie in der CI
```

## Deployment

Jeder Push auf `main` baut die Seite und veröffentlicht sie über GitHub Actions
(`.github/workflows/deploy.yml`).

Für eine eigene Domain die Repository-Variablen `SITE_URL` (z. B. `https://www.example.de`) und
`BASE_PATH` (`/`) setzen und die Domain in den Pages-Einstellungen eintragen.

Projektkonventionen: siehe [AGENTS.md](AGENTS.md).

## Urheberrecht

© Mathias Worm. Alle Rechte vorbehalten.

Dieses Repository ist öffentlich einsehbar, steht aber unter **keiner** Open-Source-Lizenz.
Quellcode, Texte, Fotos und Grundrisse dürfen ohne vorherige schriftliche Zustimmung weder
kopiert, verändert, weiterverbreitet noch für eigene Projekte verwendet werden.
