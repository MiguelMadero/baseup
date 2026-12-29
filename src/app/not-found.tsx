import { ButtonLink } from '@/components/button';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="margen seccion">
        <p className="etiqueta text-roble">Error 404</p>
        <h1 className="titulo mt-4 mb-9">Esta ruta no existe.</h1>
        <ButtonLink variant="onLight" href="/rutas">
          Ver rutas
        </ButtonLink>
      </main>
      <Footer />
    </>
  );
}
