import type { MetadataRoute } from 'next';
import { routes } from '@/lib/routes';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/rutas', ...routes.map(({ slug }) => `/rutas/${slug}`)].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
