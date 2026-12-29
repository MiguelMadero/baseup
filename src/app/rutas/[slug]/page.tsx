import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '@/components/button';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Level } from '@/components/level';
import { RouteCard } from '@/components/route-card';
import { RouteExplorer } from '@/components/route-explorer';
import { getRoute, LEVELS, routes } from '@/lib/routes';

export const dynamicParams = false;

export const generateStaticParams = () => routes.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/rutas/[slug]'>): Promise<Metadata> {
  const route = getRoute((await params).slug);
  if (!route) return {};
  const title = `Ruta ${route.name}`;
  const description = `${route.place}. ${route.distance} km, +${route.gain} m, nivel ${LEVELS[route.level].toLowerCase()}. Mira el mapa y descarga el GPX.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      locale: 'es_MX',
      images: [
        { url: `/og/${route.slug}.jpg`, width: 1200, height: 630, alt: `Mapa de ${route.name}` },
      ],
    },
  };
}

export default async function RoutePage({ params }: PageProps<'/rutas/[slug]'>) {
  const route = getRoute((await params).slug);
  if (!route) notFound();
  const { lat, lon } = route.start;

  return (
    <>
      <Header />
      <main>
        <article className="margen pt-6 pb-20 sm:pt-10 sm:pb-28">
          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="titulo text-[clamp(48px,7vw,96px)]">{route.name}</h1>
              <p className="etiqueta mt-4 text-roble">{route.place}</p>
            </div>
            <div className="space-y-2.5 sm:text-right">
              <p className="etiqueta">Rutas de La Laguna · {route.number} / 03</p>
              <div className="flex sm:justify-end">
                <Level level={route.level} />
              </div>
            </div>
          </div>

          <RouteExplorer
            relief={route.relief}
            track={route.track}
            kmOnMap={route.kmOnMap}
            labels={route.labels}
            maxAltitude={route.maxAltitude}
            name={route.name}
          >
            <dl className="grid grid-cols-2 gap-y-6 border-grafito border-b-[1.5px] py-7 sm:grid-cols-4">
              {[
                ['Distancia', route.distance, 'km'],
                ['Desnivel +', route.gain, 'm'],
                ['Altitud máx.', route.maxAltitude, 'm'],
                ['Tipo', route.type, ''],
              ].map(([term, value, unit]) => (
                <div key={term}>
                  <dt className="etiqueta text-roble">{term}</dt>
                  <dd className="dato mt-1.5 text-[clamp(26px,2.6vw,38px)]">
                    {value}{' '}
                    {unit && <span className="font-normal text-[0.55em] text-gris">{unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </RouteExplorer>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              variant="primary"
              href={`/gpx/baseup-${route.slug}.gpx`}
              download
              className="hover:bg-grafito hover:text-travertino"
            >
              Descarga la ruta (GPX)
            </ButtonLink>
            <ButtonLink
              variant="onLight"
              href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`}
            >
              Cómo llegar a la salida
            </ButtonLink>
          </div>
          <p className="mt-5">Verifica las condiciones antes de salir.</p>
        </article>

        <section className="margen bg-arena/40 py-16 sm:py-24">
          <h2 className="titulo-tarjeta mb-7 text-[clamp(30px,2.8vw,40px)]">Otras rutas</h2>
          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:max-w-[880px]">
            {routes
              .filter(({ slug }) => slug !== route.slug)
              .map((other) => (
                <RouteCard key={other.slug} route={other} />
              ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
