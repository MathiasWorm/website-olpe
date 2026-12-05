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
  /** Ausstattung (Sektion „Ausstattung“), Symbole siehe Amenities.astro */
  highlights: [
    {
      icon: 'grill',
      title: 'Eigene Dachterrasse',
      text: 'Mit Lounge und Gasgrill.',
    },
    {
      icon: 'bath',
      title: 'Zwei Bäder',
      text: 'Eines davon mit Whirlpool.',
    },
    {
      icon: 'sofa',
      title: 'Büro mit Schlafsofa',
      text: 'Arbeitsplatz und Schlafplatz für zwei.',
    },
    {
      icon: 'wifi',
      title: 'WLAN',
      text: 'Videocall-tauglich.',
    },
    {
      icon: 'bolt',
      title: 'Wallbox für E-Autos',
      text: 'Gegen Gebühr.',
    },
    {
      icon: 'washer',
      title: 'Waschmaschine',
      text: 'Ideal für längere Aufenthalte.',
    },
    {
      icon: 'towel',
      title: 'Bettwäsche & Handtücher',
      text: 'Inklusive.',
    },
  ],
  /** Ausstattung für Familien (Sektion „Ausstattung“, Gruppe „Kinderfreundlich“) */
  kids: [
    {
      icon: 'crib',
      title: 'Kindergitterbett',
      text: 'Für erholsame Nächte der Kleinsten.',
    },
    {
      icon: 'gate',
      title: 'Treppenschutzgitter',
      text: 'Sicher unterwegs zwischen den Etagen.',
    },
    {
      icon: 'highchair',
      title: 'Kinderhochstuhl',
      text: 'Damit die Kleinsten mit am Tisch sitzen.',
    },
    {
      icon: 'playground',
      title: 'Spielplatz gegenüber',
      text: 'Zum Toben nur ein paar Schritte entfernt.',
    },
    {
      icon: 'toys',
      title: 'Kinderspielzeug',
      text: 'Für Regentage und gemeinsame Stunden.',
    },
  ],
  /** Häufige Fragen (letzte Sektion der Startseite) */
  faq: [
    {
      question: 'Wann kann ich an- und abreisen?',
      answer:
        'Die Anreise ist zwischen 15:00 und 20:00\u00a0Uhr möglich, die Abreise bis 11:00\u00a0Uhr.',
    },
    {
      question: 'Was wird in der Wohnung gestellt?',
      answer:
        'Bettwäsche und Handtücher sind vorhanden, ebenso ein Föhn, Handseife, Waschpulver und Geschirrspülmittel. Im Büro steht Ihnen zudem ein Monitor zur Verfügung.',
    },
    {
      question: 'Darf ich mein Haustier mitbringen?',
      answer: 'Leider nein. Haustiere sind in der Wohnung nicht erlaubt.',
    },
    {
      question: 'Darf geraucht werden?',
      answer:
        'In der Wohnung ist das Rauchen nicht gestattet. Auf der Dachterrasse dürfen Sie gerne rauchen.',
    },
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
