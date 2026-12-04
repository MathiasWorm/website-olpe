/**
 * Foto-Metadaten. Die Bilddateien selbst liegen in src/assets/photos/
 * und werden nicht committet (siehe src/assets/photos/README.md).
 */
export interface PhotoMeta {
  file: string;
  alt: string;
  caption: string;
}

/** Alle Fotos der Wohnung, einmal definiert und unten zu Gruppen sortiert. */
const photos = {
  terraceGarden: {
    file: '13-roof-terrace-garden-view.jpg',
    alt: 'Dachterrasse mit Sonnenschirm und Blick auf den grünen Garten',
    caption: 'Dachterrasse mit Blick ins Grüne',
  },
  livingLounge: {
    file: '14-living-room-lounge.jpg',
    alt: 'Helles Wohnzimmer mit zwei Ledersofas, gelbem Hocker und Couchtisch',
    caption: 'Wohnzimmer',
  },
  livingTv: {
    file: '05-living-room-tv.jpg',
    alt: 'Wohnzimmer mit Fernseher, Sessel und gelben Akzenten',
    caption: 'Wohnzimmer mit TV',
  },
  kitchen: {
    file: '01-kitchen-dining.jpg',
    alt: 'Voll ausgestattete Küche mit Essecke und Eckbank',
    caption: 'Küche mit Essbereich',
  },
  terraceLounge: {
    file: '02-roof-terrace-lounge.jpg',
    alt: 'Dachterrasse mit Lounge-Sofa, Esstisch und Sonnenschirm',
    caption: 'Dachterrasse mit Lounge',
  },
  bathWhirlpool: {
    file: '11-bathroom-large-whirlpool.jpg',
    alt: 'Großes Bad mit Eck-Whirlpool, Sternenhimmel und Doppelwaschtisch',
    caption: 'Großes Bad mit Whirlpool',
  },
  bathMosaic: {
    file: '12-bathroom-large-mosaic.jpg',
    alt: 'Großes Bad mit Mosaikwand, Whirlpool und Waschtisch',
    caption: 'Großes Bad mit Mosaikwand',
  },
  bathSmall: {
    file: '03-bathroom-small.jpg',
    alt: 'Zweites Bad mit Dusche, Waschtisch und WC',
    caption: 'Zweites Bad mit Dusche',
  },
  bedroomAttic: {
    file: '10-bedroom-second-floor.jpg',
    alt: 'Schlafzimmer unter dem Dach mit Doppelbett und Holzbalken',
    caption: 'Schlafzimmer im Dachgeschoss',
  },
  bedroomFirstFloor: {
    file: '06-bedroom-first-floor.jpg',
    alt: 'Helles Schlafzimmer mit Doppelbett, Kleiderschrank und Schreibtisch',
    caption: 'Schlafzimmer im 1. OG',
  },
  office: {
    file: '09-office-sofa-bed.jpg',
    alt: 'Büro mit Holzschreibtisch, Monitor und Schlafsofa',
    caption: 'Büro mit Schlafsofa',
  },
  staircase: {
    file: '08-staircase.jpg',
    alt: 'Helle Holztreppe zwischen den beiden Etagen',
    caption: 'Treppe zwischen den Etagen',
  },
  hallway: {
    file: '07-hallway.jpg',
    alt: 'Heller Flur mit gemustertem Läufer und Garderobe',
    caption: 'Flur',
  },
} satisfies Record<string, PhotoMeta>;

export const heroPhoto: PhotoMeta = photos.terraceGarden;

export interface SpaceCard {
  photo: PhotoMeta;
  /** Raum-ID aus src/data/floorplan.ts (für die Etage) */
  roomId: string;
  tag: string;
  title: string;
}

/** „Gemeinsam erleben“: Erlebnisse in den gemeinsamen Räumen. */
export const sharedSpaces: SpaceCard[] = [
  {
    photo: photos.livingLounge,
    roomId: 'og-living',
    tag: 'Wohnzimmer',
    title: 'Entspannte Filmabende',
  },
  {
    photo: photos.bathWhirlpool,
    roomId: 'dg-bath',
    tag: 'Bad',
    title: 'Beruhigende Bäder im Whirlpool',
  },
  {
    photo: photos.terraceLounge,
    roomId: 'og-terrace',
    tag: 'Dachterrasse',
    title: 'Sonnige Grillfeste mit der ganzen Familie',
  },
];

/** „Schlafen“: drei Schlafplätze für bis zu sechs Gäste. */
export const sleepingSpaces: SpaceCard[] = [
  {
    photo: photos.bedroomAttic,
    roomId: 'dg-bedroom',
    tag: 'Schlafzimmer 1',
    title: 'Doppelbett unter dem Dach',
  },
  {
    photo: photos.bedroomFirstFloor,
    roomId: 'og-bedroom',
    tag: 'Schlafzimmer 2',
    title: 'Doppelbett mit Schreibtisch',
  },
  {
    photo: photos.office,
    roomId: 'dg-office',
    tag: 'Schlafzimmer 3',
    title: 'Schlafsofa für zwei',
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
