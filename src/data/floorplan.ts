import { intlLocale, type Lang, type Localized } from '../i18n';

/**
 * Grundriss der Ferienwohnung, nachgezeichnet aus den Bauplänen (1. und 2.
 * Obergeschoss). Koordinaten sind Pixel der Originalpläne (1254 × 1254 px);
 * beide Pläne sind deckungsgleich, daher teilen sich die Etagen ein
 * Koordinatensystem. Flächen laut Bauplan.
 */

export type RoomCategory =
  'living' | 'sleeping' | 'bath' | 'circulation' | 'outdoor' | 'storage';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Room {
  id: string;
  name: Localized;
  /** Kurzer Name für kleine Räume im Plan */
  shortName?: Localized;
  /** Fläche in m² laut Bauplan */
  area: number;
  category: RoomCategory;
  /** Rechteck oder Polygon (SVG-points) */
  shape: Rect | { points: string };
  /** Position der Beschriftung (Standard: Mitte des Rechtecks) */
  label?: { x: number; y: number };
  note?: Localized;
}

export interface Floor {
  id: 'og' | 'dg';
  name: Localized;
  /** Höhe über Erdgeschoss laut Bauplan */
  level: string;
  /** Außenkontur inkl. Wände (SVG-Pfad) */
  outline: string;
  rooms: Room[];
  /** Türöffnungen zwischen Räumen */
  doors: Rect[];
  /** Bereiche mit Dachschräge (geringe Höhe) */
  slopes: Rect[];
  stairs: Rect & { split: number };
  /** Möbel als vereinfachte Rechtecke (Orientierung) */
  furniture: (Rect & { r?: number })[];
}

/** Ausschnitt der Pläne, der im SVG gezeigt wird */
export const viewBox = { x: 255, y: 30, w: 675, h: 1140 };

const core = 'M269 460H913V1157H269Z';

export const floors: Floor[] = [
  {
    id: 'og',
    name: { de: '1. Obergeschoss', en: 'First floor' },
    level: '+2,80 m',
    outline: `${core} M279 460V47H484V152H818V460Z`,
    rooms: [
      {
        id: 'og-terrace',
        name: { de: 'Dachterrasse', en: 'Roof terrace' },
        area: 16.37,
        category: 'outdoor',
        shape: { points: '305,70 459,70 459,176 793,176 793,460 305,460' },
        label: { x: 549, y: 318 },
        note: { de: 'Lounge & Gasgrill', en: 'Lounge & gas grill' },
      },
      {
        id: 'og-kitchen',
        name: { de: 'Küche & Essen', en: 'Kitchen & dining' },
        area: 14.87,
        category: 'living',
        shape: { x: 460, y: 494, w: 284, h: 252 },
        label: { x: 580, y: 560 },
      },
      {
        id: 'og-bath',
        name: { de: 'Duschbad', en: 'Shower room' },
        shortName: { de: 'Bad', en: 'Bath' },
        area: 6.57,
        category: 'bath',
        shape: { x: 757, y: 494, w: 122, h: 252 },
        label: { x: 818, y: 700 },
      },
      {
        id: 'og-storage',
        name: { de: 'Abstellraum', en: 'Storage room' },
        shortName: { de: 'Abst.', en: 'Stor.' },
        area: 2.08,
        category: 'storage',
        shape: { x: 305, y: 494, w: 143, h: 67 },
      },
      {
        id: 'og-hall',
        name: { de: 'Flur', en: 'Hallway' },
        area: 10.97,
        category: 'circulation',
        shape: { x: 305, y: 759, w: 574, h: 86 },
        label: { x: 680, y: 802 },
      },
      {
        id: 'og-living',
        name: { de: 'Wohnzimmer', en: 'Living room' },
        area: 14.98,
        category: 'living',
        shape: { x: 305, y: 858, w: 240, h: 266 },
        label: { x: 425, y: 900 },
      },
      {
        id: 'og-bedroom',
        name: { de: 'Schlafzimmer', en: 'Bedroom' },
        area: 15.54,
        category: 'sleeping',
        shape: { x: 594, y: 858, w: 285, h: 266 },
        label: { x: 736, y: 896 },
      },
    ],
    doors: [
      { x: 640, y: 458, w: 55, h: 38 }, // Küche → Dachterrasse
      { x: 466, y: 744, w: 56, h: 17 }, // Flur → Küche
      { x: 793, y: 744, w: 55, h: 17 }, // Flur → Bad
      { x: 468, y: 843, w: 55, h: 17 }, // Flur → Wohnzimmer
      { x: 660, y: 843, w: 55, h: 17 }, // Flur → Schlafzimmer
      { x: 312, y: 559, w: 58, h: 17 }, // Abstellraum
    ],
    slopes: [],
    stairs: { x: 305, y: 576, w: 143, h: 183, split: 376 },
    furniture: [
      { x: 548, y: 615, w: 92, h: 50, r: 6 }, // Esstisch
      { x: 705, y: 512, w: 36, h: 232, r: 3 }, // Küchenzeile
      { x: 605, y: 708, w: 100, h: 36, r: 3 },
      { x: 320, y: 925, w: 50, h: 140, r: 10 }, // Sofa
      { x: 400, y: 968, w: 42, h: 62, r: 4 }, // Couchtisch
      { x: 500, y: 955, w: 20, h: 100, r: 3 }, // TV-Board
      { x: 735, y: 920, w: 140, h: 140, r: 8 }, // Bett
      { x: 760, y: 500, w: 45, h: 52, r: 4 }, // Dusche
    ],
  },
  {
    id: 'dg',
    name: { de: '2. Obergeschoss', en: 'Second floor' },
    level: '+5,60 m',
    outline: core,
    rooms: [
      {
        id: 'dg-bedroom',
        name: { de: 'Schlafzimmer', en: 'Bedroom' },
        area: 17.49,
        category: 'sleeping',
        shape: { x: 462, y: 489, w: 350, h: 258 },
        label: { x: 637, y: 545 },
        note: { de: 'bis 4,15 m Raumhöhe', en: 'ceiling height up to 4.15 m' },
      },
      {
        id: 'dg-hall',
        name: { de: 'Flur', en: 'Hallway' },
        area: 4.75,
        category: 'circulation',
        shape: { x: 305, y: 761, w: 275, h: 89 },
        label: { x: 500, y: 806 },
      },
      {
        id: 'dg-office',
        name: { de: 'Büro mit Schlafsofa', en: 'Office with sofa bed' },
        shortName: { de: 'Büro', en: 'Office' },
        area: 10.35,
        category: 'sleeping',
        shape: { x: 305, y: 862, w: 275, h: 262 },
        label: { x: 466, y: 905 },
      },
      {
        id: 'dg-bath',
        name: { de: 'Bad mit Whirlpool', en: 'Bathroom with whirlpool' },
        shortName: { de: 'Bad', en: 'Bath' },
        area: 13.96,
        category: 'bath',
        shape: { x: 593, y: 761, w: 217, h: 363 },
        label: { x: 701, y: 960 },
      },
    ],
    doors: [
      { x: 470, y: 745, w: 56, h: 18 }, // Flur → Schlafzimmer
      { x: 578, y: 790, w: 17, h: 55 }, // Flur → Bad
      { x: 467, y: 848, w: 56, h: 16 }, // Flur → Büro
    ],
    slopes: [
      { x: 305, y: 862, w: 47, h: 262 },
      { x: 820, y: 489, w: 59, h: 258 },
      { x: 810, y: 761, w: 69, h: 363 },
    ],
    stairs: { x: 305, y: 494, w: 143, h: 265, split: 376 },
    furniture: [
      { x: 612, y: 603, w: 136, h: 137, r: 8 }, // Bett
      { x: 370, y: 980, w: 62, h: 140, r: 8 }, // Schlafsofa
      { x: 700, y: 808, w: 100, h: 96, r: 4 }, // Dusche
      { x: 598, y: 950, w: 32, h: 80, r: 4 }, // Waschtisch
      { x: 690, y: 1030, w: 110, h: 90, r: 40 }, // Eck-Whirlpool
    ],
  },
];

export const formatArea = (area: number, lang: Lang) =>
  `${area.toLocaleString(intlLocale[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m²`;
