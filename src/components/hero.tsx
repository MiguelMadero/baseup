'use client';

import { getImageProps } from 'next/image';
import { useEffect, useRef, useState } from 'react';
import posterDesktop from '@/assets/photos/hero-poster-desktop.jpg';
import posterMobile from '@/assets/photos/hero-poster-mobile.jpg';
import { altitudeToY, profilePath, type TrackPoint } from '@/lib/routes';
import { ButtonLink } from './button';

const LAP_MS = 16_000;
const PORTRAIT = '(max-aspect-ratio: 4/5)';

type Network = { saveData?: boolean; effectiveType?: string };

/** The film is decoration: skip it when it would cost the visitor data or comfort. */
function pickVideo() {
  const { connection } = navigator as Navigator & { connection?: Network };
  if (connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? '')) return null;
  return window.matchMedia(PORTRAIT).matches ? 'mobile' : 'desktop';
}

export function Hero({ track, ticker }: { track: TrackPoint[]; ticker: string[] }) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const runner = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [film, setFilm] = useState<'mobile' | 'desktop' | null>(null);
  const [filmReady, setFilmReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPlaying(true);
    // Wait for the page to finish loading so the film never competes with the poster.
    const start = () => setFilm(pickVideo());
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const moving = playing && visible;

  useEffect(() => {
    if (!video.current || !film) return;
    if (moving) video.current.play().catch(() => {});
    else video.current.pause();
  }, [moving, film]);

  const progress = useRef(0);
  useEffect(() => {
    if (!moving) return;
    // Set by the first frame: its timestamp can be earlier than performance.now().
    let last: number | null = null;
    let frame = requestAnimationFrame(function step(now) {
      progress.current = (progress.current + (now - (last ?? now)) / LAP_MS) % 1;
      last = now;
      const [, , km, ele] = track[Math.floor(progress.current * track.length)];
      const dot = runner.current;
      if (dot) {
        dot.style.left = `${progress.current * 100}%`;
        dot.style.top = `${altitudeToY(ele) * 100}%`;
        const label = dot.lastElementChild as HTMLElement;
        label.textContent = `${km.toFixed(1)} km · ${ele.toLocaleString('en-US')} m`;
        label.style.transform = `translateX(-${progress.current * 100}%)`;
      }
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [moving, track]);

  const common = { alt: '', sizes: '100vw', quality: 75 };
  const { props: desktop } = getImageProps({ ...common, src: posterDesktop });
  const { props: mobile } = getImageProps({ ...common, src: posterMobile });
  const cover = 'absolute inset-0 size-full object-cover';

  return (
    <section
      ref={section}
      data-paused={!moving}
      className="relative flex h-svh min-h-[660px] flex-col justify-end overflow-hidden bg-grafito text-travertino sm:min-h-[720px]"
    >
      <picture>
        <source media={PORTRAIT} srcSet={mobile.srcSet} sizes="100vw" />
        <img {...desktop} alt="" loading="eager" fetchPriority="high" className={cover} />
      </picture>
      {film && (
        <video
          ref={video}
          className={`${cover} transition-opacity duration-700 ${filmReady ? '' : 'opacity-0'}`}
          onPlaying={() => setFilmReady(true)}
          muted
          loop
          playsInline
          tabIndex={-1}
        >
          <source src={`/video/hero-${film}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.10"' />
          <source src={`/video/hero-${film}.mp4`} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(43_42_39/.55)_0%,rgb(43_42_39/.12)_28%,rgb(43_42_39/.5)_50%,rgb(43_42_39/.92)_100%),linear-gradient(90deg,rgb(43_42_39/.5)_0%,rgb(43_42_39/0)_60%)]" />

      <div className="margen relative">
        <p className="etiqueta aparece text-liquen">Running y trail · Torreón</p>
        <h1 className="titulo-hero mt-4 mb-2 sm:mt-5 sm:mb-3">
          <span className="block overflow-hidden pb-[0.14em]">
            <span className="linea-sube block">Todo empieza</span>
          </span>{' '}
          <span className="-mt-[0.14em] block overflow-hidden pb-[0.2em]">
            <span className="linea-sube block [animation-delay:120ms]">en la base.</span>
          </span>
        </h1>
        <div className="aparece flex flex-col gap-6 [animation-delay:350ms] lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[520px] text-pretty sm:text-xl">
            Equipo técnico, asesoría de quien corre y el punto de encuentro de los corredores de La
            Laguna.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink variant="primary" href="#comunidad">
              Únete a la comunidad
            </ButtonLink>
            <ButtonLink variant="onDark" href="/rutas">
              Ver rutas
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="recorre relative mt-9 h-14 sm:mt-10 sm:h-20" aria-hidden="true">
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="size-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d={profilePath(track, 1000, 100)}
            className="fill-none stroke-liquen"
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div ref={runner} className={`absolute top-0 left-0 ${playing ? '' : 'hidden'}`}>
          <span className="-translate-1/2 absolute size-3 rounded-full bg-travertino ring-4 ring-liquen/40" />
          <span className="etiqueta absolute bottom-3 left-0 whitespace-nowrap text-[11px]" />
        </div>
      </div>

      <div className="relative flex items-center border-travertino/15 border-t bg-grafito/70">
        <div className="flex-1 overflow-hidden">
          <ul className="cinta etiqueta flex w-max py-3.5 text-[11px]">
            {[0, 1, 2, 3].flatMap((copy) =>
              ticker.map((item) => (
                <li key={`${copy}-${item}`} aria-hidden={copy > 0} className="flex">
                  <span className="whitespace-nowrap">{item}</span>
                  <span aria-hidden="true" className="px-5 text-liquen">
                    ·
                  </span>
                </li>
              )),
            )}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? 'Pausar animación' : 'Reproducir animación'}
          className="grid size-11 shrink-0 cursor-pointer place-items-center outline-offset-[-4px] hover:text-liquen"
        >
          <svg viewBox="0 0 12 12" className="size-3" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M1 0h3.5v12H1zM7.5 0H11v12H7.5z" /> : <path d="M1 0l11 6-11 6z" />}
          </svg>
        </button>
      </div>
    </section>
  );
}
