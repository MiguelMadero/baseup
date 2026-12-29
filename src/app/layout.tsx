import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { site } from '@/lib/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  // Optical size gives headings the tighter display cut used in the brand designs.
  axes: ['opsz'],
  variable: '--font-inter',
});
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'BaseUp · Running y trail en Torreón', template: '%s · BaseUp' },
  description: site.description,
  alternates: { canonical: './' },
  openGraph: {
    siteName: site.name,
    locale: 'es_MX',
    type: 'website',
    images: [{ url: '/og/home.jpg', width: 1200, height: 630, alt: 'BaseUp' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#2B2A27' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
