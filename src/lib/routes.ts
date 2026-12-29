import type { StaticImageData } from 'next/image';
import helipuertoRelief from '@/assets/relief/helipuerto.jpg';
import monterreycilloRelief from '@/assets/relief/monterreycillo.jpg';
import vizcayaRelief from '@/assets/relief/vizcaya.jpg';
import helipuerto from '@/data/routes/helipuerto.json';
import monterreycillo from '@/data/routes/monterreycillo.json';
import vizcaya from '@/data/routes/vizcaya.json';

/** [x, y, km, elevation in m]; x and y are in relief-map coordinates. */
export type TrackPoint = [x: number, y: number, km: number, ele: number];

export const MAP = { width: 936, height: 525 };

export type LabelSide = 'above' | 'below' | 'left' | 'right';

export type Route = {
  /** Printed on QR codes: baseup.mx/rutas/<slug>. Never rename. */
  slug: string;
  number: string;
  name: string;
  place: string;
  level: 1 | 2 | 3;
  distance: string;
  gain: string;
  maxAltitude: string;
  type: string;
  start: { lat: number; lon: number };
  /** Length of 1 km on the relief map, in map units. */
  kmOnMap: number;
  /** Where the map labels sit so they stay clear of the track. */
  labels: { start: LabelSide; summit: LabelSide };
  relief: StaticImageData;
  track: TrackPoint[];
};

export const LEVELS = { 1: 'Accesible', 2: 'Intermedia', 3: 'Exigente' } as const;

export const routes: Route[] = [
  {
    slug: 'helipuerto',
    number: '01',
    name: 'Helipuerto',
    place: 'Cristo de las Noas · Torreón, Coah.',
    level: 3,
    distance: '9.6',
    gain: '660',
    maxAltitude: '1,618',
    type: 'Ida y vuelta',
    start: { lat: 25.519262, lon: -103.461457 },
    kmOnMap: 155.2,
    labels: { start: 'below', summit: 'right' },
    relief: helipuertoRelief,
    track: helipuerto as TrackPoint[],
  },
  {
    slug: 'vizcaya',
    number: '02',
    name: 'Vizcaya',
    place: 'Cerro de las Antenas · Matamoros, Coah.',
    level: 2,
    distance: '11.1',
    gain: '410',
    maxAltitude: '1,333',
    type: 'Circuito',
    start: { lat: 25.600901, lon: -103.200385 },
    kmOnMap: 284.8,
    labels: { start: 'right', summit: 'above' },
    relief: vizcayaRelief,
    track: vizcaya as TrackPoint[],
  },
  {
    slug: 'monterreycillo',
    number: '03',
    name: 'Monterreycillo',
    place: 'Lerdo, Durango',
    level: 1,
    distance: '10.7',
    gain: '306',
    maxAltitude: '1,420',
    type: 'Circuito',
    start: { lat: 25.470854, lon: -103.604704 },
    kmOnMap: 164.2,
    labels: { start: 'right', summit: 'left' },
    relief: monterreycilloRelief,
    track: monterreycillo as TrackPoint[],
  },
];

export const getRoute = (slug: string) => routes.find((route) => route.slug === slug);

export const summitIndex = (track: TrackPoint[]) =>
  track.reduce((best, point, i) => (point[3] > track[best][3] ? i : best), 0);

export const trackPath = (track: TrackPoint[]) =>
  `M${track.map(([x, y]) => `${x} ${y}`).join('L')}`;

/** All routes share one altitude scale so their profiles can be compared. */
export const ALTITUDE = { min: 1050, max: 1680 };

/** Height on the profile as a fraction from the top (0) to the bottom (1). */
export const altitudeToY = (ele: number) => (ALTITUDE.max - ele) / (ALTITUDE.max - ALTITUDE.min);

export function profilePath(track: TrackPoint[], width: number, height: number) {
  const total = track[track.length - 1][2];
  return `M${track
    .map(
      ([, , km, ele]) =>
        `${((km / total) * width).toFixed(1)} ${(altitudeToY(ele) * height).toFixed(1)}`,
    )
    .join('L')}`;
}
