const INSTAGRAM = 'https://www.instagram.com/baseupmx/';

/** Business facts shown across the site. Change them here only. */
export const site = {
  name: 'BaseUp',
  url: 'https://baseup.mx',
  description:
    'Equipo técnico, asesoría de quien corre y el punto de encuentro de los corredores de La Laguna.',
  instagram: INSTAGRAM,
  /** Group or chat link (https://wa.me/... or https://chat.whatsapp.com/...). Until it is set, WhatsApp buttons point to Instagram. */
  whatsapp: null as string | null,
  salida: { cuando: 'Sáb 6:30', distancia: '10 km', punto: 'BaseUp' },
};

export const contact = site.whatsapp
  ? { label: 'WhatsApp', href: site.whatsapp, salidas: 'Recibe las salidas por WhatsApp' }
  : { label: 'Instagram', href: site.instagram, salidas: 'Sigue las salidas en Instagram' };
