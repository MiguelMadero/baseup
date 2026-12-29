import type { Metadata } from 'next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { RouteCard } from '@/components/route-card';
import { routes } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Rutas de La Laguna',
  description:
    'Rutas de trail en Torreón, Matamoros y Lerdo con mapa, perfil de altimetría y GPX para descargar.',
};

export default function RoutesPage() {
  return (
    <>
      <Header />
      <main className="margen pt-10 pb-24 sm:pt-16">
        <p className="etiqueta text-roble">Rutas de La Laguna</p>
        <h1 className="titulo mt-4 mb-8 sm:mb-12">Rutas de la comunidad</h1>
        <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-5">
          {routes.map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
