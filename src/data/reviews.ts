export interface Review {
  author: string;
  date: string; // ISO-Monat, z. B. "2026-11"
  score: number; // 0–10 (Holidu-Skala)
  title: string;
  text: string;
  source: 'Holidu';
  /** Originalsprache, falls der Text übersetzt wurde. */
  translatedFrom?: string;
}

/**
 * Nur echte, verifizierte Gästebewertungen eintragen (UWG: keine erfundenen Bewertungen).
 * TODO: Vollständigen Bewertungstext aus Holidu übernehmen und neue Bewertungen ergänzen.
 */
export const reviews: Review[] = [
  {
    author: 'Verifizierter Gast',
    date: '2026-11',
    score: 10,
    title: 'Außergewöhnlich',
    text: 'Großartige Unterkunft! Neu und makellos sauber. Die Lage ist sehr gut, und die Gastgeber sind gut erreichbar und sehr herzlich.',
    source: 'Holidu',
    translatedFrom: 'Französisch',
  },
];
