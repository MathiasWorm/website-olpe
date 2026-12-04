/**
 * Zentrale Stammdaten der Ferienwohnung.
 * Quelle: Holidu-Inserat https://www.holidu.de/d/70095759 (Stand 12/2026).
 */

export const apartment = {
  name: 'Ferienwohnung Welcome',
  tagline: 'mit eigener Dachterrasse',
  location: 'Olpe · Biggesee · Sauerland',
  summary:
    'Neue, großzügige Ferienwohnung auf zwei Etagen – ruhig und grün gelegen, nur wenige Minuten vom Olper Zentrum und vom Biggesee entfernt. Ideal für Familien, Paare, Freunde und Geschäftsreisende.',
  hero: {
    eyebrow: 'Ferienwohnung in Olpe am Biggesee',
    headline: ['Ankommen.', 'Durchatmen.'],
    headlineAccent: 'Willkommen.',
    lead: '120 m² auf zwei Etagen mit eigener Dachterrasse – ruhig im Grünen und trotzdem nur wenige Minuten von der Innenstadt.',
  },
  /** Kennzahlen im Hero. Das dritte Schlafzimmer ist das Büro mit Schlafsofa. */
  facts: [
    { value: '6', label: 'Gäste' },
    { value: '3', label: 'Schlafzimmer' },
    { value: '2', label: 'Badezimmer' },
    { value: '120', label: 'm² Wohnfläche' },
  ],
  highlights: [
    'Dachterrasse mit Lounge & Gasgrill',
    'Zwei Bäder mit Whirlpool',
    'Büro mit Schlafsofa',
    'WLAN (videocall-tauglich)',
    'Wallbox für E-Autos (gegen Gebühr)',
    'Bettwäsche & Handtücher inklusive',
  ],
  houseRules: [
    { label: 'Anreise', value: '15:00 – 20:00 Uhr' },
    { label: 'Abreise', value: 'bis 11:00 Uhr' },
    { label: 'Haustiere', value: 'nicht erlaubt' },
    { label: 'Rauchen', value: 'nicht erlaubt' },
  ],
  priceFrom: 160,
  maxGuests: 6,
} as const;

export const rating = {
  score: 10,
  maxScore: 10,
  label: 'Fantastisch',
  count: 1,
  source: 'Holidu',
} as const;
