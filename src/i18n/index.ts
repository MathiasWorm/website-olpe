import { url } from '../lib/url';

/** Unterstützte Sprachen. Deutsch ist Standard und liegt ohne Präfix im Root. */
export const languages = ['de', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'de';

/** Ein Text in allen Sprachen. */
export type Localized<T = string> = Record<Lang, T>;

/** Sprache aus `Astro.currentLocale` ableiten (Fallback: Deutsch). */
export function getLang(locale: string | undefined): Lang {
  return (languages as readonly string[]).includes(locale ?? '')
    ? (locale as Lang)
    : defaultLang;
}

/** Locale für `Intl`-Formatierungen und Holidu. */
export const intlLocale: Localized = { de: 'de-DE', en: 'en-GB' };
/** Locale für Open Graph. */
export const ogLocale: Localized = { de: 'de_DE', en: 'en_GB' };
/** Name der Sprache in ihrer eigenen Sprache (für den Umschalter). */
export const languageName: Localized = { de: 'Deutsch', en: 'English' };

/**
 * Seiten mit ihren Pfaden je Sprache. Pfade enden auf "/", weil GitHub Pages
 * /seite per 301 auf /seite/ umleitet (Canonical und hreflang ohne Umweg). Nur Seiten, die hier stehen, bekommen
 * hreflang-Verweise und einen Sprachumschalter.
 */
export const routes = {
  home: { de: '/', en: '/en/' },
  imprint: { de: '/impressum/', en: '/en/imprint/' },
  privacy: { de: '/datenschutz/', en: '/en/privacy/' },
} satisfies Record<string, Localized>;
export type RouteKey = keyof typeof routes;

/** Base-sicherer Link auf eine Seite in der gewünschten Sprache. */
export function localeUrl(route: RouteKey, lang: Lang): string {
  return url(routes[route][lang]);
}
