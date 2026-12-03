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
  facts: [
    { label: 'Wohnfläche', value: '120 m²' },
    { label: 'Gäste', value: 'bis 6' },
    { label: 'Schlafzimmer', value: '3' },
    { label: 'Badezimmer', value: '2' },
  ],
  highlights: [
    'Dachterrasse mit Lounge & Gasgrill',
    'Zwei Bäder mit Whirlpool',
    'Arbeitszimmer mit Schlafsofa',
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
