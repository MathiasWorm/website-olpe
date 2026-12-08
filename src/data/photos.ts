import type { Localized } from '../i18n';

/**
 * Foto-Metadaten. Die Bilddateien selbst liegen in src/assets/photos/
 * und werden nicht committet (siehe src/assets/photos/README.md).
 */
export interface PhotoMeta {
  file: string;
  alt: Localized;
  caption: Localized;
}

/** Alle Fotos der Wohnung, einmal definiert und unten zu Gruppen sortiert. */
const photos = {
  terraceGarden: {
    file: '13-roof-terrace-garden-view.jpg',
    alt: {
      de: 'Dachterrasse mit Sonnenschirm und Blick auf den grünen Garten',
      en: 'Roof terrace with parasol and a view of the green garden',
    },
    caption: {
      de: 'Dachterrasse mit Blick ins Grüne',
      en: 'Roof terrace overlooking greenery',
    },
  },
  livingLounge: {
    file: '14-living-room-lounge.jpg',
    alt: {
      de: 'Helles Wohnzimmer mit zwei Ledersofas, gelbem Hocker und Couchtisch',
      en: 'Bright living room with two leather sofas, a yellow stool and a coffee table',
    },
    caption: { de: 'Wohnzimmer', en: 'Living room' },
  },
  livingTv: {
    file: '05-living-room-tv.jpg',
    alt: {
      de: 'Wohnzimmer mit Fernseher, Sessel und gelben Akzenten',
      en: 'Living room with TV, armchair and yellow accents',
    },
    caption: { de: 'Wohnzimmer mit TV', en: 'Living room with TV' },
  },
  kitchen: {
    file: '01-kitchen-dining.jpg',
    alt: {
      de: 'Voll ausgestattete Küche mit Essecke und Eckbank',
      en: 'Fully equipped kitchen with dining area and corner bench',
    },
    caption: { de: 'Küche mit Essbereich', en: 'Kitchen with dining area' },
  },
  terraceLounge: {
    file: '02-roof-terrace-lounge.jpg',
    alt: {
      de: 'Dachterrasse mit Lounge-Sofa, Esstisch und Sonnenschirm',
      en: 'Roof terrace with lounge sofa, dining table and parasol',
    },
    caption: { de: 'Dachterrasse mit Lounge', en: 'Roof terrace with lounge' },
  },
  bathWhirlpool: {
    file: '11-bathroom-large-whirlpool.jpg',
    alt: {
      de: 'Großes Bad mit Eck-Whirlpool, Sternenhimmel und Doppelwaschtisch',
      en: 'Large bathroom with corner whirlpool, starry-sky ceiling and double vanity',
    },
    caption: {
      de: 'Großes Bad mit Whirlpool',
      en: 'Large bathroom with whirlpool',
    },
  },
  bathMosaic: {
    file: '12-bathroom-large-mosaic.jpg',
    alt: {
      de: 'Großes Bad mit Mosaikwand, Whirlpool und Waschtisch',
      en: 'Large bathroom with mosaic wall, whirlpool and vanity',
    },
    caption: {
      de: 'Großes Bad mit Mosaikwand',
      en: 'Large bathroom with mosaic wall',
    },
  },
  bathSmall: {
    file: '03-bathroom-small.jpg',
    alt: {
      de: 'Zweites Bad mit Dusche, Waschtisch und WC',
      en: 'Second bathroom with shower, washbasin and toilet',
    },
    caption: {
      de: 'Zweites Bad mit Dusche',
      en: 'Second bathroom with shower',
    },
  },
  bedroomAttic: {
    file: '10-bedroom-second-floor.jpg',
    alt: {
      de: 'Schlafzimmer im zweiten Obergeschoss mit Doppelbett und Holzbalken',
      en: 'Second-floor bedroom with double bed and wooden beams',
    },
    caption: {
      de: 'Schlafzimmer im 2. Obergeschoss',
      en: 'Bedroom on the second floor',
    },
  },
  bedroomFirstFloor: {
    file: '06-bedroom-first-floor.jpg',
    alt: {
      de: 'Helles Schlafzimmer mit Doppelbett, Kleiderschrank und Schreibtisch',
      en: 'Bright bedroom with double bed, wardrobe and desk',
    },
    caption: {
      de: 'Schlafzimmer im 1. Obergeschoss',
      en: 'Bedroom on the first floor',
    },
  },
  office: {
    file: '09-office-sofa-bed.jpg',
    alt: {
      de: 'Büro mit Holzschreibtisch, Monitor und Schlafsofa',
      en: 'Office with wooden desk, monitor and sofa bed',
    },
    caption: { de: 'Büro mit Schlafsofa', en: 'Office with sofa bed' },
  },
  staircase: {
    file: '08-staircase.jpg',
    alt: {
      de: 'Helle Holztreppe zwischen den beiden Etagen',
      en: 'Bright wooden staircase between the two floors',
    },
    caption: {
      de: 'Treppe zwischen den Etagen',
      en: 'Staircase between the floors',
    },
  },
  hallway: {
    file: '07-hallway.jpg',
    alt: {
      de: 'Heller Flur mit gemustertem Läufer und Garderobe',
      en: 'Bright hallway with patterned runner and coat rack',
    },
    caption: { de: 'Flur', en: 'Hallway' },
  },
} satisfies Record<string, PhotoMeta>;

export const heroPhoto: PhotoMeta = photos.terraceGarden;

export interface SpaceCard {
  photo: PhotoMeta;
  /** Raum-ID aus src/data/floorplan.ts (für die Etage) */
  roomId: string;
  tag: Localized;
  title: Localized;
}

/** „Gemeinsam erleben“: Erlebnisse in den gemeinsamen Räumen. */
export const sharedSpaces: SpaceCard[] = [
  {
    photo: photos.livingLounge,
    roomId: 'og-living',
    tag: { de: 'Wohnzimmer', en: 'Living room' },
    title: { de: 'Gesellige Abende', en: 'Sociable evenings' },
  },
  {
    photo: photos.bathWhirlpool,
    roomId: 'dg-bath',
    tag: { de: 'Bad', en: 'Bathroom' },
    title: {
      de: 'Entspannte Bäder im Whirlpool',
      en: 'Relaxing soaks in the whirlpool',
    },
  },
  {
    photo: photos.terraceLounge,
    roomId: 'og-terrace',
    tag: { de: 'Dachterrasse', en: 'Roof terrace' },
    title: {
      de: 'Relaxen und Grillen im eigenen Bereich',
      en: 'Relaxing and grilling in your own space',
    },
  },
];

/** „Schlafen“: drei Schlafplätze für bis zu sechs Gäste. */
export const sleepingSpaces: SpaceCard[] = [
  {
    photo: photos.bedroomAttic,
    roomId: 'dg-bedroom',
    tag: { de: 'Schlafzimmer 1', en: 'Bedroom 1' },
    title: {
      de: 'Doppelbett im zweiten Obergeschoss',
      en: 'Double bed on the second floor',
    },
  },
  {
    photo: photos.bedroomFirstFloor,
    roomId: 'og-bedroom',
    tag: { de: 'Schlafzimmer 2', en: 'Bedroom 2' },
    title: { de: 'Doppelbett mit Schreibtisch', en: 'Double bed with desk' },
  },
  {
    photo: photos.office,
    roomId: 'dg-office',
    tag: { de: 'Schlafzimmer 3', en: 'Bedroom 3' },
    title: { de: 'Büro mit Schlafcouch', en: 'Office with sofa bed' },
  },
];

/** Reihenfolge in der Lightbox („Alle Fotos ansehen“) */
export const galleryPhotos: PhotoMeta[] = [
  ...sharedSpaces.map((space) => space.photo),
  ...sleepingSpaces.map((space) => space.photo),
  photos.kitchen,
  photos.livingTv,
  photos.bathMosaic,
  photos.bathSmall,
  photos.staircase,
  photos.hallway,
  photos.terraceGarden,
];
