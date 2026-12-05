// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE_URL und BASE_PATH werden im Deploy-Workflow gesetzt.
// Ohne eigene Domain: https://mathiasworm.github.io + /website-olpe
// Mit eigener Domain: SITE_URL=https://www.example.de, BASE_PATH=/
// GitHub Pages meldet ohne "Enforce HTTPS" einen http-Origin; Canonical-, hreflang-
// und Sitemap-URLs sollen trotzdem immer auf HTTPS zeigen (localhost ausgenommen).
const site = (process.env.SITE_URL || 'https://mathiasworm.github.io').replace(
  /^http:\/\/(?!localhost|127\.0\.0\.1)/,
  'https://',
);
// Leerer BASE_PATH (eigene Domain) bedeutet Root "/".
const base =
  process.env.BASE_PATH === undefined
    ? '/website-olpe'
    : process.env.BASE_PATH || '/';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  // Deutsch ohne Präfix (/), Englisch unter /en/.
  i18n: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'de', locales: { de: 'de-DE', en: 'en-GB' } },
    }),
  ],
});
