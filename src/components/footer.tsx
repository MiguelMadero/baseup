import Link from 'next/link';
import { contact, site } from '@/lib/site';
import { Isotipo, Wordmark } from './logo';

export function Footer() {
  return (
    <footer className="margen bg-grafito pt-20 pb-12 text-travertino sm:pt-24">
      <div className="grid gap-x-12 gap-y-10 border-grafito-linea border-b pb-16 sm:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Isotipo className="h-[72px] w-auto" />
          <p className="mt-6 text-linea">Todo empieza en la base.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="etiqueta mb-4 text-liquen">BaseUp</h2>
          <ul className="space-y-2.5 text-linea">
            {[
              ['/#comunidad', 'Comunidad'],
              ['/rutas', 'Rutas'],
              ['/#tienda', 'Tienda'],
              ['/#nosotros', 'Nosotros'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-travertino">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="etiqueta mb-4 text-liquen">Entérate primero</h2>
          <p className="text-linea">Salidas, lanzamientos y la apertura de la tienda.</p>
          <a
            href={contact.href}
            className="etiqueta mt-5 flex justify-between border-travertino border-b-[1.5px] py-3 hover:text-liquen"
          >
            Síguenos en {contact.label} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div className="flex flex-col gap-5 pt-12 sm:flex-row sm:items-end sm:justify-between">
        <Wordmark className="h-14 w-auto self-start sm:h-[92px]" />
        <p className="etiqueta text-linea">
          Torreón, Coahuila ·{' '}
          <a href={site.instagram} className="hover:text-travertino">
            Instagram
          </a>
          {site.whatsapp && (
            <>
              {' · '}
              <a href={site.whatsapp} className="hover:text-travertino">
                WhatsApp
              </a>
            </>
          )}
        </p>
      </div>
    </footer>
  );
}
