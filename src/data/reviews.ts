import type { Localized } from '../i18n';

export interface Review {
  author: Localized;
  date: string; // ISO-Monat, z. B. "2026-11"
  score: number; // 0–10 (Holidu-Skala)
  title: Localized;
  text: Localized;
  source: 'Holidu';
  /**
   * Originalsprache, falls der Text übersetzt wurde. Deutsch im Dativ
   * („Aus dem Französischen übersetzt“), Englisch als Sprachname.
   */
  translatedFrom?: Localized;
}

/**
 * Nur echte, verifizierte Gästebewertungen eintragen (UWG: keine erfundenen Bewertungen).
 * Übersetzungen sinngetreu halten und über `translatedFrom` kennzeichnen.
 * TODO: Vollständigen Bewertungstext aus Holidu übernehmen und neue Bewertungen ergänzen.
 */
export const reviews: Review[] = [
  {
    author: { de: 'Verifizierter Gast', en: 'Verified guest' },
    date: '2026-11',
    score: 10,
    title: { de: 'Außergewöhnlich', en: 'Exceptional' },
    text: {
      de: 'Großartige Unterkunft! Neu und makellos sauber. Die Lage ist sehr gut, und die Gastgeber sind gut erreichbar und sehr herzlich.',
      en: 'Great accommodation! New and spotlessly clean. The location is very good, and the hosts are easy to reach and very warm.',
    },
    source: 'Holidu',
    translatedFrom: { de: 'Französischen', en: 'French' },
  },
];
