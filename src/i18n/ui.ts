import type { Lang } from './index';

/**
 * Oberflächentexte der Komponenten. Die englische Fassung muss dieselbe Form
 * haben wie die deutsche (`typeof de`), damit keine Übersetzung fehlt.
 */
const de = {
  quote: (text: string) => `„${text}“`,
  meta: {
    homeTitle:
      'Ferienwohnung Welcome mit eigener Dachterrasse – Ferienwohnung in Olpe am Biggesee',
    homeDescription:
      'Moderne Ferienwohnung in Olpe für bis zu 6 Gäste: 120 m², Dachterrasse, zwei Bäder mit Whirlpool, ruhig und zentral nahe dem Biggesee. Jetzt Verfügbarkeit prüfen.',
    imprintTitle: 'Impressum',
    imprintDescription: 'Impressum der Ferienwohnung Welcome in Olpe.',
    privacyTitle: 'Datenschutzerklärung',
    privacyDescription:
      'Datenschutzerklärung der Ferienwohnung Welcome in Olpe.',
  },
  nav: {
    label: 'Hauptnavigation',
    gallery: 'Galerie',
    floorPlan: 'Grundriss',
    amenities: 'Ausstattung',
    reviews: 'Bewertungen',
    faq: 'FAQ',
    switchLanguage: 'Switch to English',
    backHome: 'Zur Startseite',
  },
  booking: {
    checkAvailability: 'Verfügbarkeit prüfen',
    bookNow: 'Jetzt buchen',
    priceFrom: (price: number) => `ab ${price} €`,
    perNight: '/ Nacht',
    ratingOn: (source: string) => `auf ${source}`,
    dialogLead:
      'Wählen Sie Ihren Zeitraum – Preis und Verfügbarkeit sehen Sie direkt bei Holidu.',
    close: 'Schließen',
    checkin: 'Anreise',
    checkout: 'Abreise',
    pickDate: 'Datum wählen',
    prevMonth: 'Vorheriger Monat',
    nextMonth: 'Nächster Monat',
    weekdays: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
    guests: 'Gäste',
    guestCount: (n: number) => `${n} ${n === 1 ? 'Gast' : 'Gäste'}`,
    submit: 'Preise & Verfügbarkeit auf Holidu ansehen',
    submitNights: {
      one: 'Nacht auf Holidu ansehen',
      other: 'Nächte auf Holidu ansehen',
    },
    missingCheckin: 'Bitte wählen Sie Ihre Anreise.',
    missingCheckout: 'Bitte wählen Sie Ihre Abreise.',
    secureNote:
      'Die Buchung wird sicher über Holidu abgewickelt und öffnet sich in einem neuen Tab.',
  },
  hero: {
    scoreOf: (max: number) => ` von ${max} Punkten`,
    verifiedReviews: (n: number, source: string) =>
      `${n} verifizierte ${n === 1 ? 'Gästebewertung' : 'Gästebewertungen'} auf ${source}`,
  },
  gallery: {
    eyebrow: 'Galerie',
    title: 'Was Sie erwartet',
    lead: 'Hell, modern und mit viel Platz – auf zwei Etagen.',
    shared: 'Gemeinsam erleben',
    sleeping: 'Schlafen – Platz für bis zu sechs',
    showAll: (n: number) => `Alle ${n} Fotos ansehen`,
    dialogLabel: 'Bildergalerie',
    prev: 'Vorheriges Bild',
    next: 'Nächstes Bild',
    openLarge: (caption: string) => `${caption} – Großansicht öffnen`,
    photoPending: 'Foto folgt:',
  },
  floorPlan: {
    eyebrow: 'Grundriss',
    title: 'Zwei Etagen, ein Zuhause',
    lead: 'Im 1. OG liegen Wohnzimmer, Küche mit Zugang zur Dachterrasse, Schlafzimmer und Duschbad. Über die Treppe geht es ins 2. Obergeschoss mit zweitem Schlafzimmer, Büro mit Schlafsofa und großem Bad mit Whirlpool.',
    viewLegend: 'Ansicht des Grundrisses',
    bothFloors: 'Beide Etagen',
    firstFloorShort: '1. OG',
    planOf: (floor: string) => `Grundriss ${floor}`,
    legendNote: 'Dachschräge · Flächen laut Bauplan',
  },
  amenities: {
    eyebrow: 'Ausstattung',
    title: 'Alles da für entspannte Tage',
    highlights: 'Highlights',
    kids: 'Kinderfreundlich',
    kidsLead: 'Damit sich auch die Kleinsten wie zu Hause fühlen.',
  },
  reviews: {
    eyebrow: 'Bewertungen',
    title: 'Das sagen unsere Gäste',
    verified: (n: number, source: string) =>
      `${n} ${n === 1 ? 'verifizierte Bewertung' : 'verifizierte Bewertungen'} auf ${source}`,
    scoreOf: (score: number) => `${score} von 10 Punkten`,
    translatedFrom: (language: string) => `Aus dem ${language} übersetzt`,
    allFromHolidu:
      'Alle Bewertungen stammen von Gästen, die über Holidu gebucht haben.',
    readAll: 'Alle Bewertungen auf Holidu lesen',
  },
  faq: {
    eyebrow: 'Häufige Fragen',
    title: 'Gut vorbereitet anreisen',
    lead: 'Das Wichtigste zu An- und Abreise, Ausstattung und den Hausregeln auf einen Blick.',
  },
  legal: {
    bindingNote: '',
  },
  footer: {
    legalLabel: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
  },
};

export type Ui = typeof de;

const en: Ui = {
  quote: (text: string) => `“${text}”`,
  meta: {
    homeTitle:
      'Holiday Apartment Welcome with private roof terrace – Olpe, Lake Bigge, Sauerland',
    homeDescription:
      'Modern holiday apartment in Olpe, Germany, for up to 6 guests: 120 m², roof terrace, two bathrooms with whirlpool, quiet yet central near Lake Bigge. Check availability now.',
    imprintTitle: 'Imprint',
    imprintDescription:
      'Legal notice (imprint) of Holiday Apartment Welcome in Olpe.',
    privacyTitle: 'Privacy policy',
    privacyDescription: 'Privacy policy of Holiday Apartment Welcome in Olpe.',
  },
  nav: {
    label: 'Main navigation',
    gallery: 'Gallery',
    floorPlan: 'Floor plan',
    amenities: 'Amenities',
    reviews: 'Reviews',
    faq: 'FAQ',
    switchLanguage: 'Auf Deutsch lesen',
    backHome: 'Back to home page',
  },
  booking: {
    checkAvailability: 'Check availability',
    bookNow: 'Book now',
    priceFrom: (price: number) => `from €${price}`,
    perNight: '/ night',
    ratingOn: (source: string) => `on ${source}`,
    dialogLead:
      'Choose your dates – you will see prices and availability directly on Holidu.',
    close: 'Close',
    checkin: 'Check-in',
    checkout: 'Check-out',
    pickDate: 'Select date',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    guests: 'Guests',
    guestCount: (n: number) => `${n} ${n === 1 ? 'guest' : 'guests'}`,
    submit: 'See prices & availability on Holidu',
    submitNights: {
      one: 'night – view on Holidu',
      other: 'nights – view on Holidu',
    },
    missingCheckin: 'Please select your check-in date.',
    missingCheckout: 'Please select your check-out date.',
    secureNote:
      'Your booking is handled securely by Holidu and opens in a new tab.',
  },
  hero: {
    scoreOf: (max: number) => ` out of ${max}`,
    verifiedReviews: (n: number, source: string) =>
      `${n} verified guest ${n === 1 ? 'review' : 'reviews'} on ${source}`,
  },
  gallery: {
    eyebrow: 'Gallery',
    title: 'What to expect',
    lead: 'Bright, modern and spacious – across two floors.',
    shared: 'Time together',
    sleeping: 'Sleeping – room for up to six',
    showAll: (n: number) => `View all ${n} photos`,
    dialogLabel: 'Photo gallery',
    prev: 'Previous photo',
    next: 'Next photo',
    openLarge: (caption: string) => `${caption} – open large view`,
    photoPending: 'Photo coming soon:',
  },
  floorPlan: {
    eyebrow: 'Floor plan',
    title: 'Two floors, one home',
    lead: 'The first floor has the living room, a kitchen opening onto the roof terrace, a bedroom and a shower room. The stairs lead up to the second floor with a second bedroom, an office with sofa bed and a large bathroom with whirlpool.',
    viewLegend: 'Floor plan view',
    bothFloors: 'Both floors',
    firstFloorShort: '1st floor',
    planOf: (floor: string) => `Floor plan – ${floor}`,
    legendNote: 'Sloped ceiling · areas according to building plan',
  },
  amenities: {
    eyebrow: 'Amenities',
    title: 'Everything you need for a relaxing stay',
    highlights: 'Highlights',
    kids: 'Family-friendly',
    kidsLead: 'So that even the little ones feel at home.',
  },
  reviews: {
    eyebrow: 'Reviews',
    title: 'What our guests say',
    verified: (n: number, source: string) =>
      `${n} verified ${n === 1 ? 'review' : 'reviews'} on ${source}`,
    scoreOf: (score: number) => `${score} out of 10`,
    translatedFrom: (language: string) => `Translated from ${language}`,
    allFromHolidu: 'All reviews come from guests who booked via Holidu.',
    readAll: 'Read all reviews on Holidu',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Good to know before you arrive',
    lead: 'The essentials on check-in and check-out, amenities and house rules at a glance.',
  },
  legal: {
    bindingNote:
      'This is a translation for your convenience. Only the German version is legally binding.',
  },
  footer: {
    legalLabel: 'Legal',
    imprint: 'Imprint',
    privacy: 'Privacy policy',
  },
};

const dictionaries: Record<Lang, Ui> = { de, en };

export function useTranslations(lang: Lang): Ui {
  return dictionaries[lang];
}
