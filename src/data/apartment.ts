/**
 * Zentrale Stammdaten der Ferienwohnung.
 * Quelle: Holidu-Inserat https://www.holidu.de/d/70095759 (Stand 12/2026).
 * Texte stehen als `{ de, en }` direkt beieinander, damit beide Sprachen synchron bleiben.
 */
import type { Localized } from '../i18n';

interface Feature {
  icon: string;
  title: Localized;
  text: Localized;
}

interface FaqItem {
  question: Localized;
  answer: Localized;
}

export const apartment = {
  name: {
    de: 'Ferienwohnung Welcome',
    en: 'Holiday Apartment Welcome',
  } satisfies Localized,
  tagline: {
    de: 'mit eigener Dachterrasse',
    en: 'with private roof terrace',
  } satisfies Localized,
  location: 'Olpe · Biggesee · Sauerland',
  summary: {
    de: 'Neue, großzügige Ferienwohnung auf zwei Etagen – ruhig und grün gelegen, nur wenige Minuten vom Olper Zentrum und vom Biggesee entfernt. Ideal für Familien, Paare, Freunde und Geschäftsreisende.',
    en: 'A new, spacious holiday apartment on two floors – in a quiet, green setting, just a few minutes from Olpe town centre and Lake Bigge. Ideal for families, couples, friends and business travellers.',
  } satisfies Localized,
  hero: {
    eyebrow: {
      de: 'Ferienwohnung in Olpe am Biggesee',
      en: 'Holiday apartment in Olpe at Lake Bigge',
    } satisfies Localized,
    headline: {
      de: ['Ankommen.', 'Durchatmen.'],
      en: ['Arrive.', 'Unwind.'],
    } satisfies Localized<string[]>,
    headlineAccent: {
      de: 'Willkommen.',
      en: 'Welcome.',
    } satisfies Localized,
    lead: {
      de: '120 m² auf zwei Etagen mit eigener Dachterrasse – ruhig im Grünen und trotzdem nur wenige Minuten von der Innenstadt.',
      en: '120 m² on two floors with a private roof terrace – quiet and green, yet only minutes from the town centre.',
    } satisfies Localized,
  },
  /** Kennzahlen im Hero. Das dritte Schlafzimmer ist das Büro mit Schlafsofa. */
  facts: [
    { value: '6', label: { de: 'Gäste', en: 'Guests' } },
    { value: '3', label: { de: 'Schlafzimmer', en: 'Bedrooms' } },
    { value: '2', label: { de: 'Badezimmer', en: 'Bathrooms' } },
    { value: '120', label: { de: 'm² Wohnfläche', en: 'm² living space' } },
  ] satisfies { value: string; label: Localized }[],
  /** Ausstattung (Sektion „Ausstattung“), Symbole siehe Amenities.astro */
  highlights: [
    {
      icon: 'grill',
      title: { de: 'Eigene Dachterrasse', en: 'Private roof terrace' },
      text: {
        de: 'Mit Lounge und Gasgrill.',
        en: 'With lounge and gas grill.',
      },
    },
    {
      icon: 'bath',
      title: { de: 'Zwei Bäder', en: 'Two bathrooms' },
      text: {
        de: 'Eines davon mit Whirlpool.',
        en: 'One of them with a whirlpool.',
      },
    },
    {
      icon: 'sofa',
      title: { de: 'Büro mit Schlafsofa', en: 'Office with sofa bed' },
      text: {
        de: 'Arbeitsplatz und Schlafplatz für zwei.',
        en: 'A place to work and to sleep for two.',
      },
    },
    {
      icon: 'wifi',
      title: { de: 'WLAN', en: 'Wi-Fi' },
      text: { de: 'Videocall-tauglich.', en: 'Fast enough for video calls.' },
    },
    {
      icon: 'bolt',
      title: { de: 'Wallbox für E-Autos', en: 'EV charging point' },
      text: { de: 'Gegen Gebühr.', en: 'For a fee.' },
    },
    {
      icon: 'washer',
      title: { de: 'Waschmaschine', en: 'Washing machine' },
      text: {
        de: 'Ideal für längere Aufenthalte.',
        en: 'Ideal for longer stays.',
      },
    },
    {
      icon: 'towel',
      title: { de: 'Bettwäsche & Handtücher', en: 'Bed linen & towels' },
      text: { de: 'Inklusive.', en: 'Included.' },
    },
  ] satisfies Feature[],
  /** Ausstattung für Familien (Sektion „Ausstattung“, Gruppe „Kinderfreundlich“) */
  kids: [
    {
      icon: 'crib',
      title: { de: 'Kindergitterbett', en: 'Cot' },
      text: {
        de: 'Für erholsame Nächte der Kleinsten.',
        en: 'For a good night’s sleep for the little ones.',
      },
    },
    {
      icon: 'gate',
      title: { de: 'Treppenschutzgitter', en: 'Stair gate' },
      text: {
        de: 'Sicher unterwegs zwischen den Etagen.',
        en: 'Safe between the two floors.',
      },
    },
    {
      icon: 'highchair',
      title: { de: 'Kinderhochstuhl', en: 'High chair' },
      text: {
        de: 'Damit die Kleinsten mit am Tisch sitzen.',
        en: 'So the little ones can join you at the table.',
      },
    },
    {
      icon: 'playground',
      title: { de: 'Spielplatz gegenüber', en: 'Playground opposite' },
      text: {
        de: 'Zum Toben nur ein paar Schritte entfernt.',
        en: 'Just a few steps away for running around.',
      },
    },
    {
      icon: 'toys',
      title: { de: 'Kinderspielzeug', en: 'Toys' },
      text: {
        de: 'Für Regentage und gemeinsame Stunden.',
        en: 'For rainy days and time together.',
      },
    },
  ] satisfies Feature[],
  /** Häufige Fragen (letzte Sektion der Startseite) */
  faq: [
    {
      question: {
        de: 'Wann kann ich an- und abreisen?',
        en: 'When can I check in and check out?',
      },
      answer: {
        de: 'Die Anreise ist zwischen 15:00 und 20:00 Uhr möglich, die Abreise bis 11:00 Uhr.',
        en: 'Check-in is between 3:00 pm and 8:00 pm, check-out is by 11:00 am.',
      },
    },
    {
      question: {
        de: 'Was wird in der Wohnung gestellt?',
        en: 'What is provided in the apartment?',
      },
      answer: {
        de: 'Bettwäsche und Handtücher sind vorhanden, ebenso ein Föhn, Handseife, Waschpulver und Geschirrspülmittel. Im Büro steht Ihnen zudem ein Monitor zur Verfügung.',
        en: 'Bed linen and towels are provided, as well as a hairdryer, hand soap, laundry detergent and washing-up liquid. There is also a monitor for you to use in the office.',
      },
    },
    {
      question: {
        de: 'Darf ich mein Haustier mitbringen?',
        en: 'Can I bring my pet?',
      },
      answer: {
        de: 'Leider nein. Haustiere sind in der Wohnung nicht erlaubt.',
        en: 'Unfortunately not. Pets are not allowed in the apartment.',
      },
    },
    {
      question: {
        de: 'Darf geraucht werden?',
        en: 'Is smoking allowed?',
      },
      answer: {
        de: 'In der Wohnung ist das Rauchen nicht gestattet. Auf der Dachterrasse dürfen Sie gerne rauchen.',
        en: 'Smoking is not allowed inside the apartment. You are welcome to smoke on the roof terrace.',
      },
    },
  ] satisfies FaqItem[],
  priceFrom: 160,
  maxGuests: 6,
};

export const rating = {
  score: 10,
  maxScore: 10,
  label: { de: 'Fantastisch', en: 'Fantastic' } satisfies Localized,
  count: 1,
  source: 'Holidu',
} as const;
