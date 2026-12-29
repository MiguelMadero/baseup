import Link from 'next/link';
import { contact } from '@/lib/site';
import { Isotipo } from './logo';

const links = [
  { href: '/#comunidad', label: 'Comunidad' },
  { href: '/rutas', label: 'Rutas' },
  { href: '/#tienda', label: 'Tienda' },
  { href: '/#nosotros', label: 'Nosotros' },
];

export function Header({ overPhoto = false }: { overPhoto?: boolean }) {
  return (
    <header
      className={`margen flex h-[68px] items-center justify-between sm:h-[84px] ${
        overPhoto ? 'absolute inset-x-0 top-0 z-10 text-travertino' : 'text-grafito'
      }`}
    >
      <Link href="/" aria-label="BaseUp, inicio">
        <Isotipo className="h-8 w-auto sm:h-10" />
      </Link>
      <nav aria-label="Principal" className="etiqueta hidden gap-10 sm:flex">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} className="py-2 underline-offset-8 hover:underline">
            {label}
          </Link>
        ))}
      </nav>
      <a href={contact.href} className="etiqueta py-2 underline-offset-8 hover:underline">
        {contact.label}
      </a>
    </header>
  );
}
