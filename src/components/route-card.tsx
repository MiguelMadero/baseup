import Link from 'next/link';
import { type Route, summitIndex, trackPath } from '@/lib/routes';
import { Level } from './level';

/** Frames the track in a 420 x 300 box with a 1 km grid. */
function frame({ track, kmOnMap }: Route) {
  const xs = track.map(([x]) => x);
  const ys = track.map(([, y]) => y);
  const [left, right, top, bottom] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...ys),
    Math.max(...ys),
  ];
  const unit = Math.max((right - left) / 340, (bottom - top) / 236);
  const width = 420 * unit;
  const height = 300 * unit;
  const x = (left + right - width) / 2;
  const y = (top + bottom - height) / 2;
  const lines = (from: number, size: number) =>
    Array.from({ length: Math.ceil(size / kmOnMap) + 1 }, (_, i) => from + i * kmOnMap);
  return { unit, x, y, width, height, columns: lines(x, width), rows: lines(y, height) };
}

export function RouteCard({ route }: { route: Route }) {
  const { unit, x, y, width, height, columns, rows } = frame(route);
  const start = route.track[0];
  const summit = route.track[summitIndex(route.track)];
  return (
    <Link
      href={`/rutas/${route.slug}`}
      className="al-entrar group block overflow-hidden rounded-card bg-tarjeta"
    >
      <svg
        viewBox={`${x} ${y} ${width} ${height}`}
        className="block aspect-[7/5] w-full bg-grafito"
        aria-hidden="true"
      >
        <g className="stroke-grafito-reticula" strokeWidth={0.8 * unit}>
          {columns.map((cx) => (
            <line key={cx} x1={cx} x2={cx} y1={y} y2={y + height} />
          ))}
          {rows.map((cy) => (
            <line key={cy} y1={cy} y2={cy} x1={x} x2={x + width} />
          ))}
        </g>
        <path
          d={trackPath(route.track)}
          pathLength={1}
          className="traza-al-entrar fill-none stroke-liquen"
          strokeWidth={4 * unit}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle
          cx={summit[0]}
          cy={summit[1]}
          r={6.4 * unit}
          strokeWidth={2.4 * unit}
          className="fill-liquen stroke-travertino"
        />
        <circle
          cx={start[0]}
          cy={start[1]}
          r={8.8 * unit}
          strokeWidth={6.4 * unit}
          className="fill-grafito stroke-travertino"
        />
      </svg>
      <div className="px-6 pt-6 pb-7">
        <Level level={route.level} />
        <h3 className="titulo-tarjeta mt-3 mb-2.5 text-[clamp(30px,2.5vw,36px)] underline-offset-4 group-hover:underline group-hover:decoration-2">
          {route.name}
        </h3>
        <p className="flex flex-wrap gap-x-5 text-gris tabular-nums">
          <span>{route.distance} km</span>
          <span>+{route.gain} m</span>
          <span>{route.maxAltitude} m máx.</span>
        </p>
      </div>
    </Link>
  );
}
