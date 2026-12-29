import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { MAP, routes, summitIndex } from './routes';

describe('routes', () => {
  it('keeps the slugs printed on the QR codes', () => {
    expect(routes.map(({ slug }) => slug)).toEqual(['helipuerto', 'vizcaya', 'monterreycillo']);
  });

  it.each(routes)('$slug: track matches the published figures and fits the map', (route) => {
    const { track } = route;
    expect(track.at(-1)?.[2].toFixed(1)).toBe(route.distance);
    expect(track[summitIndex(track)][3].toLocaleString('en-US')).toBe(route.maxAltitude);
    for (const [x, y] of track) {
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(MAP.width);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(MAP.height);
    }
  });

  it.each(routes)('$slug: public files exist and carry no personal data', ({ slug }) => {
    const gpx = readFileSync(`public/gpx/baseup-${slug}.gpx`, 'utf8');
    expect(gpx).toContain('creator="BaseUp - baseup.mx"');
    expect(gpx).not.toMatch(/<time>|<author|<desc>|strava/i);
    expect(existsSync(`public/og/${slug}.jpg`)).toBe(true);
  });
});
