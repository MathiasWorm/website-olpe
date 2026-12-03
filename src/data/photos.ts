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
  file: '13-roof-terrace-garden-view.jpg',
  alt: 'Dachterrasse mit Sonnenschirm und Blick ins Grüne',
  caption: 'Dachterrasse mit Blick ins Grüne',
};

export const galleryPhotos: PhotoMeta[] = [
  {
    file: '02-roof-terrace-lounge.jpg',
    alt: 'Dachterrasse mit Lounge-Sofa, Esstisch und Sonnenschirm',
    caption: 'Dachterrasse mit Lounge und Essplatz',
  },
  {
    file: '04-living-room-sofas.jpg',
    alt: 'Wohnzimmer mit zwei schwarzen Ledersofas und Couchtisch',
    caption: 'Wohnzimmer',
  },
  {
    file: '01-kitchen-dining.jpg',
    alt: 'Voll ausgestattete Küche mit Essecke und Eckbank',
    caption: 'Küche mit Essbereich',
  },
  {
    file: '06-bedroom-first-floor.jpg',
    alt: 'Helles Schlafzimmer mit Doppelbett und Schreibtisch',
    caption: 'Schlafzimmer im 1. OG',
  },
  {
    file: '11-bathroom-large-whirlpool.jpg',
    alt: 'Großes Badezimmer mit Eck-Whirlpool und Mosaikwand',
    caption: 'Großes Bad mit Whirlpool',
  },
  {
    file: '10-bedroom-second-floor.jpg',
    alt: 'Schlafzimmer unter dem Dach mit Doppelbett',
    caption: 'Schlafzimmer im 2. OG',
  },
  {
    file: '05-living-room-tv.jpg',
    alt: 'Wohnzimmer mit Fernseher, Sessel und Vitrine',
    caption: 'Wohnzimmer mit TV',
  },
  {
    file: '09-office-sofa-bed.jpg',
    alt: 'Arbeitszimmer mit Schreibtisch, Monitor und Schlafsofa',
    caption: 'Arbeitszimmer mit Schlafsofa',
  },
  {
    file: '12-bathroom-large-vanity.jpg',
    alt: 'Waschtisch mit großem Spiegel im großen Bad',
    caption: 'Waschtisch im großen Bad',
  },
  {
    file: '03-bathroom-small.jpg',
    alt: 'Zweites Badezimmer mit Dusche, Waschbecken und WC',
    caption: 'Zweites Bad mit Dusche',
  },
  {
    file: '08-staircase.jpg',
    alt: 'Holztreppe zwischen den beiden Etagen',
    caption: 'Treppe zwischen den Etagen',
  },
  {
    file: '07-hallway.jpg',
    alt: 'Heller Flur mit gemustertem Läufer',
    caption: 'Flur',
  },
];
