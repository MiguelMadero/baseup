import Image from 'next/image';
import acento from '@/assets/photos/acento.jpg';
import comunidad from '@/assets/photos/comunidad.jpg';
import encuentro from '@/assets/photos/encuentro.jpg';
import equipo from '@/assets/photos/equipo.jpg';
import ruta from '@/assets/photos/ruta.jpg';
import trail from '@/assets/photos/trail.jpg';
import { ButtonLink } from '@/components/button';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Isotipo } from '@/components/logo';
import { RouteCard } from '@/components/route-card';
import { routes } from '@/lib/routes';
import { contact, site } from '@/lib/site';

const pillars = [
  {
    title: 'Equipo técnico',
    text: 'Tenis, hidratación y nutrición para trail y ruta. Elegimos equipo que dura, no moda de temporada.',
  },
  {
    title: 'Asesoría experta',
    text: 'Recomendaciones de corredores, no de catálogo. Expertos en lo técnico, cercanos en el trato.',
  },
  {
    title: 'Comunidad',
    text: 'Un punto de encuentro para todos los clubes y corredores de La Laguna.',
  },
];

const categories = [
  { name: 'Trail', photo: trail },
  { name: 'Ruta', photo: ruta },
  { name: 'Equipo y accesorios', photo: equipo },
];

const ticker = [
  'Salida de la comunidad · Sábado 6:30',
  ...routes.map(({ name, distance, gain }) => `${name} ${distance} km · +${gain} m`),
  'Todo empieza en la base',
];

export default function Home() {
  return (
    <>
      <Header overPhoto />
      <main>
        <Hero track={routes[0].track} ticker={ticker} />

        <section id="nosotros" className="margen seccion">
          <div className="grid gap-7 sm:grid-cols-2 sm:gap-16">
            <div>
              <p className="etiqueta text-roble">BaseUp</p>
              <h2 className="titulo mt-5">
                Punto de partida.
                <br />
                Punto de encuentro.
              </h2>
            </div>
            <p className="text-pretty text-[21px] text-gris sm:pt-1">
              Aquí empieza cada kilómetro y aquí regresa la comunidad. Te ayudamos a elegir lo que
              de verdad necesitas para correr, empieces hoy o lleves años en esto.
            </p>
          </div>
          <ol className="mt-12 grid border-grafito border-t-[1.5px] sm:mt-20 sm:grid-cols-3">
            {pillars.map(({ title, text }, i) => (
              <li key={title} className="py-6 max-sm:border-arena max-sm:border-b sm:pt-7 sm:pr-8">
                <span className="etiqueta text-roble">0{i + 1}</span>
                <h3 className="mt-3.5 mb-2 font-bold font-label text-[19px]">{title}</h3>
                <p className="text-gris">{text}</p>
              </li>
            ))}
          </ol>
          <Image
            src={encuentro}
            alt="Corredores estiran junto a un muro de travertino antes de salir"
            placeholder="blur"
            sizes="(max-width: 640px) 100vw, 92vw"
            className="al-entrar mt-10 h-[260px] w-full rounded-card object-cover sm:mt-24 sm:h-[560px]"
          />
        </section>

        <section
          id="comunidad"
          className="margen seccion grid items-center gap-9 bg-grafito text-travertino sm:grid-cols-2 sm:gap-[72px]"
        >
          <Image
            src={comunidad}
            alt="Grupo de corredores en una vereda de La Laguna con polvo y luz de amanecer"
            placeholder="blur"
            sizes="(max-width: 640px) 100vw, 45vw"
            className="h-[340px] w-full rounded-card object-cover sm:h-[620px]"
          />
          <div>
            <p className="etiqueta text-liquen">Comunidad</p>
            <h2 className="titulo mt-5 mb-6">
              Nos vemos
              <br />
              en la base.
            </h2>
            <p className="max-w-[480px] text-linea">
              BaseUp es la base de todos los clubes y corredores de La Laguna: aquí salen, aquí
              regresan y aquí se encuentran. Llega con tu club o llega solo.
            </p>
            <dl className="my-10 grid grid-cols-3 border-grafito-linea border-y py-5">
              {[
                ['Salida', site.salida.cuando],
                ['Distancia', site.salida.distancia],
                ['Punto', site.salida.punto],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="etiqueta text-linea max-sm:text-[10px]">{term}</dt>
                  <dd className="dato mt-3">{value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink variant="primary" href={contact.href}>
              {contact.salidas}
            </ButtonLink>
          </div>
        </section>

        <section className="margen seccion">
          <div className="mb-7 flex flex-col items-start gap-5 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="etiqueta text-roble">Rutas de La Laguna</p>
              <h2 className="titulo mt-4">Rutas de la comunidad</h2>
            </div>
            <ButtonLink variant="onLight" href="/rutas">
              Ver todas las rutas
            </ButtonLink>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-5">
            {routes.map((route) => (
              <RouteCard key={route.slug} route={route} />
            ))}
          </div>
        </section>

        <section className="grid bg-grafito text-travertino sm:grid-cols-[1fr_1.1fr]">
          <Image
            src={acento}
            alt="Corredora de la comunidad al atardecer"
            placeholder="blur"
            sizes="(max-width: 640px) 100vw, 48vw"
            className="h-[440px] w-full object-cover object-[center_30%] sm:h-[720px]"
          />
          <div className="margen flex flex-col justify-center py-14 sm:py-24">
            <p className="etiqueta text-liquen">Asesoría BaseUp</p>
            <h2 className="titulo mt-5 mb-6">
              Expertos en lo técnico.
              <br />
              Cercanos en el trato.
            </h2>
            <p className="max-w-[440px] text-linea">
              Te escuchamos, vemos cómo corres y te recomendamos solo lo que necesitas. Hablamos
              como alguien que corre contigo.
            </p>
          </div>
        </section>

        <section id="tienda" className="margen seccion">
          <p className="etiqueta text-roble">Tienda</p>
          <h2 className="titulo mt-4 mb-7 sm:mb-11">Equipo para cada salida</h2>
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
            {categories.map(({ name, photo }) => (
              <div
                key={name}
                className="relative flex h-[220px] items-end overflow-hidden rounded-card p-4 text-travertino sm:h-[460px] sm:p-6"
              >
                <Image
                  src={photo}
                  alt=""
                  placeholder="blur"
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover object-[center_15%]"
                />
                <div className="absolute inset-0 bg-linear-to-b from-40% from-transparent to-grafito/85" />
                <h3 className="titulo-tarjeta relative">{name}</h3>
              </div>
            ))}
            <div className="flex h-[220px] flex-col justify-between rounded-card bg-liquen p-4 sm:h-[460px] sm:p-7">
              <Isotipo className="h-8 w-auto self-start sm:h-[54px]" />
              <div>
                <p className="etiqueta max-sm:hidden">Asesoría</p>
                <h3 className="titulo-tarjeta mt-2.5 mb-3 max-sm:text-[20px] sm:mb-5">
                  ¿No sabes qué tenis elegir?
                </h3>
                <ButtonLink
                  variant="onLight"
                  href={contact.href}
                  className="max-sm:min-h-11 max-sm:px-3 max-sm:text-[10px] max-sm:tracking-[0.08em]"
                >
                  Agenda tu asesoría
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
