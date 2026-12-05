/**
 * Strukturierte Daten (schema.org, JSON-LD) für Suchmaschinen und KI-Assistenten.
 * Alles wird aus den Stammdaten erzeugt – hier nichts erfinden, was nicht auch
 * auf der Seite steht (z. B. keine genaue Adresse, keine Geo-Koordinaten).
 */
import { apartment } from '../data/apartment';
import { intlLocale, type Lang } from '../i18n';
import { useTranslations } from '../i18n/ui';
import { HOLIDU_LISTING_URL, holiduUrl } from './holidu';

interface HomeJsonLdOptions {
  lang: Lang;
  /** Absolute URL der aufgerufenen Startseite */
  pageUrl: string;
  /** Absolute URL der deutschen Startseite (stabile IDs über beide Sprachen) */
  homeUrl: string;
  /** Absolute Bild-URLs, erstes Bild = Hauptbild */
  images: string[];
}

export function homeJsonLd({
  lang,
  pageUrl,
  homeUrl,
  images,
}: HomeJsonLdOptions): Record<string, unknown> {
  const t = useTranslations(lang);
  const inLanguage = intlLocale[lang];
  const lodgingId = `${homeUrl}#lodging`;

  const amenities = [...apartment.highlights, ...apartment.kids].map(
    (item) => ({
      '@type': 'LocationFeatureSpecification',
      name: item.title[lang],
      value: true,
    }),
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        url: pageUrl,
        name: apartment.name[lang],
        inLanguage,
        publisher: { '@id': lodgingId },
      },
      {
        '@type': 'LodgingBusiness',
        '@id': lodgingId,
        name: apartment.name[lang],
        description: apartment.summary[lang],
        url: pageUrl,
        image: images,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Olpe',
          addressRegion: 'Nordrhein-Westfalen',
          addressCountry: 'DE',
        },
        containedInPlace: [
          { '@type': 'Place', name: 'Biggesee' },
          { '@type': 'Place', name: 'Sauerland' },
        ],
        priceRange: `${t.booking.priceFrom(apartment.priceFrom)} ${t.booking.perNight}`,
        currenciesAccepted: 'EUR',
        checkinTime: '15:00',
        checkoutTime: '11:00',
        petsAllowed: false,
        amenityFeature: amenities,
        sameAs: [HOLIDU_LISTING_URL],
        potentialAction: {
          '@type': 'ReserveAction',
          target: holiduUrl({ lang }),
        },
        containsPlace: {
          '@type': 'Apartment',
          name: apartment.name[lang],
          numberOfBedrooms: 3,
          numberOfBathroomsTotal: 2,
          floorSize: {
            '@type': 'QuantitativeValue',
            value: 120,
            unitCode: 'MTK',
          },
          occupancy: {
            '@type': 'QuantitativeValue',
            maxValue: apartment.maxGuests,
          },
          petsAllowed: false,
          smokingAllowed: false,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage,
        mainEntity: apartment.faq.map((item) => ({
          '@type': 'Question',
          name: item.question[lang],
          acceptedAnswer: { '@type': 'Answer', text: item.answer[lang] },
        })),
      },
    ],
  };
}
