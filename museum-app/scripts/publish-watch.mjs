import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const root = resolve(process.argv[2] ?? 'dist');
const published = 'https://sfdimarco.github.io/museum/watch/checkpoint.json';
const port = 4396;
const origin = `http://127.0.0.1:${port}`;
const work = await mkdtemp(join(tmpdir(), 'living-museum-'));
const data = join(work, '.rehearsal-data');
await mkdir(data);
let browser;
let server;

async function previousWorld() {
  if (process.env.MUSEUM_FRESH_RUN === '1') return null;
  const response = await fetch(published, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15_000) });
  if (response.status === 404) return null;
  assert.ok(response.ok, `Published museum checkpoint returned ${response.status}`);
  const serialized = await response.text();
  assert.ok(serialized.length < 12 * 1024 * 1024, 'Published museum checkpoint too large');
  const previous = JSON.parse(serialized);
  assert.ok(previous.version === 1 && Number.isFinite(previous.field?.seconds) && Array.isArray(previous.field.pieces),
    'Unexpected museum checkpoint format');
  return previous;
}

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt++) {
    if (server.exitCode !== null) throw new Error('The museum server exited during startup');
    const response = await fetch(`${origin}/__rehearsal/watch`).catch(() => null);
    if (response?.ok) return;
    await delay(200);
  }
  throw new Error('Museum server did not start');
}

try {
  const previous = await previousWorld();
  const checkpointFile = join(data, 'continuity-field.json');
  if (previous) await writeFile(checkpointFile, JSON.stringify(previous.field));
  const serverFile = fileURLToPath(new URL('./serve-rehearsal.mjs', import.meta.url));
  server = spawn(process.execPath, [serverFile, String(port), 'continuity', root], {
    cwd: work, stdio: 'inherit', env: { ...process.env, MUSEUM_LEASE_MS: '90000' },
  });
  await waitForServer();

  browser = await chromium.launch({ executablePath: process.env.MUSEUM_CHROMIUM_PATH,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--disable-background-timer-throttling', '--disable-renderer-backgrounding'] });
  const context = await browser.newContext({ viewport: { width: 800, height: 520 }, serviceWorkers: 'block' });
  await context.route('**/*', (route) => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (error) => { pageErrors.push(error.message); console.error(error); });
  page.on('response', (response) => {
    if (response.status() >= 400 && response.request().method() === 'POST') {
      console.error(`Museum request failed: ${response.status()} ${new URL(response.url()).pathname}`);
    }
  });
  await page.goto(`${origin}/museum/?continuity&record`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Living museum', exact: true }).waitFor({ timeout: 60_000 });
  const start = previous?.field.seconds ?? 0;
  const deadline = Date.now() + 210_000;
  let current;
  while (Date.now() < deadline) {
    const response = await fetch(`${origin}/__rehearsal/field`);
    current = await response.json();
    if (current?.seconds >= start + 72) {
      const actors = new Set(current.events.filter(({ type, seconds }) => type === 'choice' && seconds >= start).map(({ actor }) => actor));
      const work = current.events.some(({ type, seconds }) =>
        seconds >= start && ['made', 'painting', 'polished', 'stored'].includes(type));
      if (work && actors.has('mook') && actors.has('mush')) break;
    }
    await delay(1500);
  }
  if (Date.now() >= deadline) {
    const status = await page.locator('[data-field-status]').textContent({ timeout: 3000 }).catch(() => '');
    throw new Error(`Both artists must advance the shared museum. Last checkpoint ${current?.seconds}; ${status}; errors ${pageErrors.join(', ')}`);
  }
  await browser.close();
  browser = null;
  const newest = JSON.parse(await readFile(checkpointFile, 'utf8'));
  if (newest.seconds >= current.seconds) current = newest;

  // Only this fresh, network-isolated autonomous run can write the public world.
  // Personal browser and Cloudflare records are never inputs to this job.
  const { mook, mush, ...continuity } = current.continuity ?? {};
  const brainRecords = Object.fromEntries(Object.entries(current.brainRecords).map(([actor, rows]) =>
    [actor, rows.filter((entry) => !entry.legacy && (entry.visual?.courtyard || entry.visual?.meadowProject ||
      entry.visual?.artwork || entry.visual?.atelierStorage)).slice(-240)]));
  const field = { ...current, brainRecords, continuity, flow: { ...current.flow, clips: {} } };
  const latest = await (await fetch(`${origin}/__rehearsal/watch`)).json();
  const summary = { ...latest, activity: 'published', frame: undefined, overview: undefined,
    publishedAt: new Date().toISOString(), checkpoint: field.seconds };
  const watch = join(root, 'watch');
  await mkdir(watch, { recursive: true });
  const watchHtml = await readFile(fileURLToPath(new URL('./continuity-watch.html', import.meta.url)), 'utf8');
  await Promise.all([
    writeFile(join(watch, 'index.html'), watchHtml),
    writeFile(join(watch, 'checkpoint.json'), JSON.stringify({ version: 1, field })),
    writeFile(join(watch, 'latest.json'), JSON.stringify(summary)),
    writeFile(join(watch, 'scene.jpg'), Buffer.from((latest.frame || current.overview).split(',')[1], 'base64')),
  ]);
  console.log(`Published both artists’ autonomous choices from ${start} to ${field.seconds} seconds.`);
} finally {
  if (browser) await browser.close();
  if (server && server.exitCode === null) {
    const closed = new Promise((done) => server.once('exit', done));
    server.kill();
    await closed;
  }
  await rm(work, { recursive: true, force: true });
}
