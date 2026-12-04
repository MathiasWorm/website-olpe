/**
 * Foto-Metadaten. Die Bilddateien selbst liegen in src/assets/photos/
 * und werden nicht committet (siehe src/assets/photos/README.md).
 */
export interface PhotoMeta {
  file: string;
  alt: string;
  caption: string;
}

export const heroPhoto: PhotoMeta = {
  file: '13-roof-terrace-garden-view.png',
  alt: 'Dachterrasse mit Sonnenschirm und Blick auf den grünen Garten',
  caption: 'Dachterrasse mit Blick ins Grüne',
};

export const galleryPhotos: PhotoMeta[] = [
  {
    file: '14-living-room-lounge.png',
    alt: 'Helles Wohnzimmer mit zwei Ledersofas, gelbem Hocker und Couchtisch',
    caption: 'Wohnzimmer',
  },
  {
    file: '10-bedroom-second-floor.png',
    alt: 'Schlafzimmer unter dem Dach mit Doppelbett und Holzbalken',
    caption: 'Schlafzimmer im Dachgeschoss',
  },
  {
    file: '11-bathroom-large-whirlpool.png',
    alt: 'Großes Bad mit Eck-Whirlpool, Sternenhimmel und Doppelwaschtisch',
    caption: 'Großes Bad mit Whirlpool',
  },
  {
    file: '06-bedroom-first-floor.png',
    alt: 'Helles Schlafzimmer mit Doppelbett, Kleiderschrank und Schreibtisch',
    caption: 'Schlafzimmer im 1. OG',
  },
  {
    file: '09-office-sofa-bed.png',
    alt: 'Arbeitszimmer mit Holzschreibtisch, Monitor und Schlafsofa',
    caption: 'Arbeitszimmer mit Schlafsofa',
  },
  {
    file: '01-kitchen-dining.png',
    alt: 'Voll ausgestattete Küche mit Essecke und Eckbank',
    caption: 'Küche mit Essbereich',
  },
  {
    file: '12-bathroom-large-mosaic.png',
    alt: 'Großes Bad mit Mosaikwand, Whirlpool und Waschtisch',
    caption: 'Großes Bad mit Mosaikwand',
  },
  {
    file: '02-roof-terrace-lounge.png',
    alt: 'Dachterrasse mit Lounge-Sofa, Esstisch und Sonnenschirm',
    caption: 'Dachterrasse mit Lounge',
  },
  {
    file: '05-living-room-tv.png',
    alt: 'Wohnzimmer mit Fernseher, Sessel und gelben Akzenten',
    caption: 'Wohnzimmer mit TV',
  },
  {
    file: '03-bathroom-small.png',
    alt: 'Zweites Bad mit Dusche, Waschtisch und WC',
    caption: 'Zweites Bad mit Dusche',
  },
  {
    file: '08-staircase.png',
    alt: 'Helle Holztreppe zwischen den beiden Etagen',
    caption: 'Treppe zwischen den Etagen',
  },
  {
    file: '07-hallway.png',
    alt: 'Heller Flur mit gemustertem Läufer und Garderobe',
    caption: 'Flur',
  },
];
