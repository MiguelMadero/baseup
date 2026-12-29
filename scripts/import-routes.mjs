// Turns the source GPX tracks into what the site ships:
//   src/data/routes/<slug>.json  [x, y, km, ele] samples, x/y in relief-map coordinates (936 x 525)
//   public/gpx/baseup-<slug>.gpx download without athlete name, activity id or timestamps
//   public/og/<slug>.jpg         1200 x 630 share image
//
// Usage: npm run import:routes -- "<OneDrive>/BaseUp/Design Assets"
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source = process.argv[2];
if (!source) throw new Error('Pass the path to the "Design Assets" folder.');

const MAP = { width: 936, height: 525 };
const SAMPLES = 480;

// `bounds` is the area covered by src/assets/relief/<slug>.jpg, fitted against the printed map.
const ROUTES = [
  {
    slug: 'helipuerto',
    file: 'BaseUp_Ruta_01_Helipuerto.gpx',
    title: 'Helipuerto — Cristo de las Noas',
    km: 9.55,
    bounds: { west: -103.491916, east: -103.431761, north: 25.527672, south: 25.497236 },
  },
  {
    slug: 'vizcaya',
    file: 'BaseUp_Ruta_02_Vizcaya.gpx',
    title: 'Vizcaya — Cerro de las Antenas',
    km: 11.06,
    bounds: { west: -103.208086, east: -103.17531, north: 25.614295, south: 25.597707 },
  },
  {
    slug: 'monterreycillo',
    file: 'BaseUp_Ruta_03_Monterreycillo.gpx',
    title: 'Monterreycillo — Lerdo, Durango',
    km: 10.69,
    bounds: { west: -103.637663, east: -103.580887, north: 25.474864, south: 25.446105 },
  },
];

const round = (value, digits) => Number(value.toFixed(digits));
const pathOf = (points) => `M${points.map(([x, y]) => `${x} ${y}`).join('L')}`;

function parse(gpx) {
  return [...gpx.matchAll(/<trkpt lat="([^"]+)" lon="([^"]+)">\s*<ele>([^<]+)<\/ele>/g)].map(
    ([, lat, lon, ele]) => ({ lat: Number(lat), lon: Number(lon), ele: Number(ele) }),
  );
}

function sample(track, { km, bounds }) {
  const cosLat = Math.cos((track[0].lat * Math.PI) / 180);
  const cumulative = [0];
  for (let i = 1; i < track.length; i++) {
    const dx = (track[i].lon - track[i - 1].lon) * cosLat;
    const dy = track[i].lat - track[i - 1].lat;
    cumulative.push(cumulative[i - 1] + Math.hypot(dx, dy));
  }
  const scale = km / cumulative.at(-1);
  const peak = track.reduce((best, point, i) => (point.ele > track[best].ele ? i : best), 0);
  const peakSample = Math.round(((cumulative[peak] * scale) / km) * (SAMPLES - 1));

  let cursor = 0;
  return Array.from({ length: SAMPLES }, (_, n) => {
    const target = ((n / (SAMPLES - 1)) * km) / scale;
    while (cursor < track.length - 1 && cumulative[cursor] < target) cursor++;
    // Keep the real summit so the marker and the published max altitude agree.
    const { lon, lat, ele } = track[n === peakSample ? peak : cursor];
    return [
      round(((lon - bounds.west) / (bounds.east - bounds.west)) * MAP.width, 1),
      round(((bounds.north - lat) / (bounds.north - bounds.south)) * MAP.height, 1),
      round((n / (SAMPLES - 1)) * km, 2),
      Math.ceil(ele - 0.5), // halves round down, like the printed cards (1333.5 -> 1,333)
    ];
  });
}

function publicGpx(track, title) {
  const points = track
    .map(({ lat, lon, ele }) => `<trkpt lat="${lat}" lon="${lon}"><ele>${ele}</ele></trkpt>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="BaseUp - baseup.mx" xmlns="http://www.topografix.com/GPX/1/1">
<metadata><name>${title}</name></metadata>
<trk><name>${title}</name><type>running</type><trkseg>
${points}
</trkseg></trk>
</gpx>
`;
}

async function shareImage(slug, points) {
  const logo = await readFile('brand/logos/BaseUp_Isotipo_Grafito.svg');
  const [x, y] = points[0];
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="673" viewBox="0 0 936 525">
    <path d="${pathOf(points)}" fill="none" stroke="#2B2A27" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y}" r="9" fill="#E9E2D6" stroke="#2B2A27" stroke-width="5"/></svg>`;
  const map = await sharp(`src/assets/relief/${slug}.jpg`)
    .resize(1200, 673)
    .composite([{ input: Buffer.from(overlay) }])
    .toBuffer();
  await sharp(map)
    .extract({ left: 0, top: 21, width: 1200, height: 630 })
    .composite([{ input: await sharp(logo).resize({ height: 96 }).toBuffer(), left: 48, top: 44 }])
    .jpeg({ quality: 82 })
    .toFile(`public/og/${slug}.jpg`);
}

await Promise.all(
  ['src/data/routes', 'public/gpx', 'public/og'].map((dir) => mkdir(dir, { recursive: true })),
);

await Promise.all(
  ROUTES.map(async (route) => {
    const gpx = await readFile(path.join(source, '07_Mapa_de_rutas/GPX', route.file), 'utf8');
    const track = parse(gpx);
    const points = sample(track, route);
    await writeFile(`src/data/routes/${route.slug}.json`, `${JSON.stringify(points)}\n`);
    await writeFile(`public/gpx/baseup-${route.slug}.gpx`, publicGpx(track, route.title));
    await shareImage(route.slug, points);
    console.log(route.slug, track.length, 'points, max', Math.max(...points.map((p) => p[3])), 'm');
  }),
);
