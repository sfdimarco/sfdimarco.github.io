/**
 * src/github-museum.js
 * Live Bridge & Catalog Awareness for Sean's existing GeoV Museum at:
 *   https://sfdimarco.github.io/museum/
 */

export const GITHUB_MUSEUM_URL = './geov.html';

export const GITHUB_MUSEUM_CATALOG = Object.freeze({
  url: GITHUB_MUSEUM_URL,
  title: 'The Museum · Mook & Mush (The Council\'s Planet)',
  renderer: 'GeoV Live Painter (0 image files)',
  galleries: [
    { mask: '1000', digit: 8, name: 'Gallery 1000 (White / Canon)' },
    { mask: '0100', digit: 4, name: 'Gallery 0100 (Green)' },
    { mask: '0010', digit: 2, name: 'Gallery 0010 (Blue)' },
    { mask: '0001', digit: 1, name: 'Gallery 0001 (Red)' },
  ],
  pieces: [
    'A Toilet, Made Well',
    "Mook's Room, Impasto",
    "Mook's Room, Dots",
    'The Red | Blue Chair',
    'Exquisite Corpse',
    'Seven Planets (a mobile)',
    'Main Street Mowie Woogie',
    'Black Rectangle (Left In)',
    'The Great Wave off Mowersville',
    'Erased Tortimer Drawing',
    'The Halo Players',
    'Arrangement in Sage and Brass No. 1',
    'Push and Pull (Lawn No. 1)',
  ],
});

export class GitHubMuseumBridge {
  constructor() {
    this.status = 'checking';
    this.lastChecked = null;
    this.probe();
  }

  async probe() {
    try {
      const response = await fetch(GITHUB_MUSEUM_URL, { cache: 'no-store' });
      this.status = response.ok ? 'online' : 'offline';
    } catch {
      this.status = 'offline';
    }
    this.lastChecked = new Date().toISOString();
    return this.status;
  }

  getSummary() {
    const sample = GITHUB_MUSEUM_CATALOG.pieces.slice(0, 6).join(', ');
    return `Yes — I am linked to your live GeoV Museum at ${GITHUB_MUSEUM_URL} (${this.status === 'online' ? 'reachable live' : 'cached catalog'}). It hosts The Council's Planet with 4 bitmask galleries (1000, 0100, 0010, 0001) and ${GITHUB_MUSEUM_CATALOG.pieces.length} cataloged works including ${sample}, and more. Say "Open my GitHub museum" to walk through it inside the portal.`;
  }
}
