import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const input = process.argv[2] ?? 'dist';
const base = input.startsWith('https://') ? new URL(`${input.replace(/\/$/, '')}/`) : null;
const expectedDirectory = process.argv[3];
const entryScript = (html) => html.match(/src="\.\/(assets\/[^"/]+\.js)"/)?.[1];

async function readPage(path) {
  if (!base) return readFile(resolve(input, path), 'utf8');
  const response = await fetch(new URL(path, base), { cache: 'no-store', signal: AbortSignal.timeout(15000) });
  assert.ok(response.ok, `${path} returned HTTP ${response.status}`);
  return response.text();
}

async function checkAsset(path, contentType) {
  if (!base) {
    assert.ok((await stat(resolve(input, path))).size > 0, `${path} is empty`);
    return;
  }
  const response = await fetch(new URL(path, base), { method: 'HEAD', signal: AbortSignal.timeout(15000) });
  assert.ok(response.ok, `${path} returned HTTP ${response.status}`);
  assert.match(response.headers.get('content-type') ?? '', contentType, `${path} has the wrong content type`);
}

const index = await readPage(base ? '' : 'index.html');
const geov = await readPage('geov.html');
assert.match(index, /id="canvas-container"/);
assert.match(index, /id="geov-portal-frame"/);
assert.match(geov, /WALK IN/);
assert.match(geov, /museum-rig\.js/);

const script = entryScript(index);
const stylesheet = index.match(/href="\.\/(assets\/[^"/]+\.css)"/)?.[1];
assert.ok(script && stylesheet, 'The museum entry must reference its bundled JS and CSS with relative paths');
if (expectedDirectory) {
  const expected = await readFile(resolve(expectedDirectory, 'index.html'), 'utf8');
  assert.equal(script, entryScript(expected), 'The live museum is still serving a different JavaScript bundle');
}

const archive = JSON.parse(await readPage('museum-state.json'));
assert.ok(Array.isArray(archive.paintings) && Array.isArray(archive.exhibits), 'Invalid collection baseline');
assert.ok(!('cognitive' in archive || 'mushBrain' in archive)
  && (!('memories' in archive) || Array.isArray(archive.memories) && archive.memories.length === 0),
  'The Pages baseline includes a visitor memory payload');
const assets = [
  [script, /javascript/],
  [stylesheet, /text\/css/],
  ['museum-rig.js', /javascript/],
  ['poster.jpg', /image\/jpeg/],
  ['halo-cards/halo-card-data.js', /javascript/],
  ['halo-cards/halo-cards.js', /javascript/],
  ...Array.from({ length: 17 }, (_, index) => [`episodes/ep${String(index + 1).padStart(2, '0')}.jpg`, /image\/jpeg/]),
];
// Check in small groups to avoid a burst of public requests after deployment.
for (let index = 0; index < assets.length; index += 5) {
  await Promise.all(assets.slice(index, index + 5).map(([path, type]) => checkAsset(path, type)));
}

console.log(`Verified both museum wings and ${assets.length} assets in ${input}.`);
