'use client';

import Image, { type StaticImageData } from 'next/image';
import { type ReactNode, useState } from 'react';
import {
  altitudeToY,
  type LabelSide,
  MAP,
  profilePath,
  summitIndex,
  type TrackPoint,
  trackPath,
} from '@/lib/routes';

const at = ([x, y]: TrackPoint) => ({
  left: `${(x / MAP.width) * 100}%`,
  top: `${(y / MAP.height) * 100}%`,
});

const labelSide: Record<LabelSide, string> = {
  above: '-translate-x-1/2 -translate-y-full -mt-3 sm:-mt-4',
  below: '-translate-x-1/2 mt-3 sm:mt-4',
  left: '-translate-x-full -translate-y-1/2 -ml-3 sm:-ml-5',
  right: '-translate-y-1/2 ml-3 sm:ml-5',
};

const meters = (value: number) => value.toLocaleString('en-US');

/** Relief map and altitude profile, linked: scrub the profile to move along the map. */
export function RouteExplorer({
  relief,
  track,
  kmOnMap,
  labels,
  maxAltitude,
  name,
  children,
}: {
  relief: StaticImageData;
  track: TrackPoint[];
  kmOnMap: number;
  labels: { start: LabelSide; summit: LabelSide };
  maxAltitude: string;
  name: string;
  children: ReactNode;
}) {
  const summit = summitIndex(track);
  const [index, setIndex] = useState(summit);
  const current = track[index];
  const last = track.length - 1;
  const progress = `${(index / last) * 100}%`;
  const line = profilePath(track, 1000, 100);
  const total = track[last][2];

  return (
    <>
      <figure className="relative mt-7 aspect-[936/525] overflow-hidden rounded-card bg-liquen max-sm:-mx-[22px] max-sm:rounded-none">
        <Image
          src={relief}
          alt={`Mapa en relieve de la ruta ${name}`}
          fill
          preload
          sizes="(max-width: 640px) 100vw, 92vw"
          className="object-cover"
        />
        <svg
          viewBox={`0 0 ${MAP.width} ${MAP.height}`}
          className="absolute inset-0 size-full"
          aria-hidden="true"
        >
          <path
            d={trackPath(track)}
            pathLength={1}
            className="traza fill-none stroke-[8] stroke-grafito sm:stroke-[5]"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
        <span
          className="-translate-1/2 absolute size-4 rounded-full border-4 border-grafito bg-travertino sm:size-6 sm:border-[6px]"
          style={at(track[0])}
        />
        <span
          className={`etiqueta absolute whitespace-nowrap text-[9px] sm:text-xs ${labelSide[labels.start]}`}
          style={at(track[0])}
        >
          Salida · Meta
        </span>
        <span
          className="-translate-1/2 absolute size-3 rounded-full bg-grafito sm:size-4"
          style={at(track[summit])}
        />
        <span
          className={`etiqueta absolute whitespace-nowrap text-[9px] sm:text-xs ${labelSide[labels.summit]}`}
          style={at(track[summit])}
        >
          Cima · {maxAltitude} m
        </span>
        <span
          className="-translate-1/2 absolute size-4 rounded-full border-2 border-grafito bg-tarjeta ring-4 ring-tarjeta/50"
          style={at(current)}
          aria-hidden="true"
        />
        <span className="etiqueta absolute top-4 right-5 text-[10px]">N↑</span>
        <span
          className="etiqueta absolute bottom-2 left-[3%] sm:bottom-4 border-grafito border-x-2 border-b-2 pb-1 text-center text-[9px]"
          style={{ width: `${(kmOnMap / MAP.width) * 100}%` }}
        >
          1 km
        </span>
      </figure>

      {children}

      <div className="mt-8">
        <p className="etiqueta tabular-nums" aria-hidden="true">
          Km {current[2].toFixed(1)} · {meters(current[3])} m
        </p>
        <div className="relative mt-3 h-40 rounded-tag has-focus-visible:outline-2 has-focus-visible:outline-offset-4 sm:h-56">
          {[1200, 1400, 1600].map((altitude) => (
            <div
              key={altitude}
              className="absolute inset-x-0 border-linea border-t border-dashed"
              style={{ top: `${altitudeToY(altitude) * 100}%` }}
            >
              <span className="-translate-y-full absolute text-[12px] text-roble tabular-nums">
                {meters(altitude)}
              </span>
            </div>
          ))}
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="recorre absolute inset-0 size-full overflow-visible"
            aria-hidden="true"
          >
            <path d={`${line}L1000 100L0 100Z`} className="fill-arena/80" />
            <path
              d={line}
              className="fill-none stroke-grafito"
              strokeWidth={2.2}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="absolute inset-y-0 w-px bg-grafito/40" style={{ left: progress }} />
          <div
            className="-translate-1/2 absolute size-3.5 rounded-full bg-grafito ring-4 ring-tarjeta"
            style={{ left: progress, top: `${altitudeToY(current[3]) * 100}%` }}
          />
          <input
            type="range"
            min={0}
            max={last}
            value={index}
            onChange={(event) => setIndex(Number(event.target.value))}
            onPointerMove={(event) => {
              if (event.pointerType !== 'mouse') return;
              const { left, width } = event.currentTarget.getBoundingClientRect();
              const ratio = Math.min(1, Math.max(0, (event.clientX - left) / width));
              setIndex(Math.round(ratio * last));
            }}
            aria-label="Recorre el perfil de altimetría"
            aria-valuetext={`Kilómetro ${current[2].toFixed(1)}, ${meters(current[3])} metros`}
            className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
          />
        </div>
        <div className="relative h-5 border-grafito border-t text-[12px] text-roble tabular-nums">
          {[0, 2, 4, 6, 8, 10]
            .filter((km) => km < total)
            .map((km) => (
              <span
                key={km}
                className={`absolute top-1.5 whitespace-nowrap ${km ? '-translate-x-1/2' : ''}`}
                style={{ left: `${(km / total) * 100}%` }}
              >
                {km} km
              </span>
            ))}
        </div>
      </div>
    </>
  );
}
