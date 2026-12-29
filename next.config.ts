import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [
      {
        source: '/video/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
      {
        source: '/gpx/:file*',
        headers: [
          { key: 'Content-Type', value: 'application/gpx+xml' },
          { key: 'Content-Disposition', value: 'attachment' },
        ],
      },
    ];
  },
};

export default nextConfig;
