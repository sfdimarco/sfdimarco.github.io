import { createServer } from 'node:http';
import { appendFile, mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { createContinuityKeeper } from './continuity-keeper.mjs';

const root = resolve(process.argv[4] ?? 'dist');
const startPort = Number(process.argv[2] ?? 4196);
const runName = process.argv[3] ?? 'experiences';
if (!/^[a-z0-9-]+$/.test(runName) || !Number.isInteger(startPort) || startPort < 1024 || startPort > 65533) {
  throw new Error('Provide an available starting port and a short rehearsal name.');
}
const archive = resolve('.rehearsal-data', `${runName}.json`);
const fieldArchive = resolve('.rehearsal-data', `${runName}-field.json`);
const keeper = runName === 'continuity' ? createContinuityKeeper(Date.now, Number(process.env.MUSEUM_LEASE_MS) || undefined) : null;
const historyPath = resolve('.rehearsal-data', `${runName}-history.jsonl`);
const watchPage = fileURLToPath(new URL('./continuity-watch.html', import.meta.url));
// A long rehearsal includes both visual histories, the current scene, and painted canvases.
const maxFieldCheckpointBytes = 12 * 1024 * 1024;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };
await mkdir(resolve('.rehearsal-data'), { recursive: true });
let records = [];
try { records = JSON.parse(await readFile(archive, 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
let writes = Promise.resolve();
let field = null;
try { field = JSON.parse(await readFile(fieldArchive, 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
let fieldWrites = Promise.resolve();
const history = new Set();
let historyCount = 0;
if (keeper) {
  try {
    for (const line of (await readFile(historyPath, 'utf8')).split('\n')) {
      if (!line) continue;
      try {
        const { key, type } = JSON.parse(line);
        if (!history.has(key) && type === 'painting') historyCount++;
        history.add(key);
      } catch (error) {
        console.error('Could not read a museum history entry:', error.message);
      }
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (field) await archiveCheckpoint(field);
}

async function archiveCheckpoint(checkpoint) {
  const entries = [...(checkpoint.paintings ?? []).map((value) => ({
    key: `painting:${value.artId ?? value.slotIdx}:${value.savedAt}`, type: 'painting', value,
  })), ...Object.values(checkpoint.brainRecords ?? {}).flat().map((value) => ({
    key: `experience:${value.actor}:${value.id}`, type: 'experience', value,
  }))];
  const additions = entries.filter(({ key }) => !history.has(key));
  if (!additions.length) return;
  await appendFile(historyPath, `\n${additions.map((entry) => JSON.stringify(entry)).join('\n')}\n`);
  for (const { key, type } of additions) {
    history.add(key);
    if (type === 'painting') historyCount++;
  }
}

async function publishCheckpoint(path, authorize) {
  for (let retry = 0; ; retry++) {
    if (!authorize()) return false;
    try {
      await rename(`${path}.tmp`, path);
      return true;
    } catch (error) {
      if (!['EPERM', 'EBUSY', 'EACCES'].includes(error.code) || retry >= 3) throw error;
      await delay(35 * (retry + 1));
    }
  }
}

function respond(response, payload, status = 200, type = 'application/json') {
  response.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  response.end(type === 'application/json' && !Buffer.isBuffer(payload) ? JSON.stringify(payload) : payload);
}

async function readBody(request, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString();
}

function watchState() {
  const { activity, frame } = keeper.status();
  const memories = field?.brainRecords;
  const connections = field?.continuity?.connections ?? [];
  const priorIds = new Set(records.map(({ id }) => id));
  const priorVisits = connections.filter(({ sources }) => sources.some((id) => priorIds.has(id)));
  const recent = connections.filter((entry) => !priorVisits.includes(entry)).slice(-2).reverse();
  return {
    activity, frame, checkpoint: field?.seconds ?? null, overview: field?.overview,
    pieces: field?.pieces.length ?? 0, stored: field?.atelier?.stored.length ?? 0,
    repairs: field?.atelier?.care?.total ?? 0, points: field?.ledger?.points ?? 0,
    paintings: field?.paintings?.length ?? 0,
    paintingsArchived: historyCount,
    memories: memories && Object.fromEntries(Object.entries(memories).map(([id, entries]) => [id, entries.length])),
    events: (field?.atelier?.events ?? []).slice(-8).reverse().map(({ actor, text }) => ({ actor, text })),
    learning: [...priorVisits.slice(-4), ...recent],
  };
}

async function handler(request, response) {
  try {
    const path = new URL(request.url, 'http://127.0.0.1').pathname;
    const owner = request.headers['x-museum-keeper'];
    if (keeper && path === '/museum/watch/' && request.method === 'GET') {
      return respond(response, await readFile(watchPage), 200, 'text/html; charset=utf-8');
    }
    if (keeper && path === '/__rehearsal/watch' && request.method === 'GET') return respond(response, watchState());
    if (keeper && path === '/__rehearsal/keeper' && request.method === 'POST') {
      if (request.headers['x-museum-release'] === 'true') {
        keeper.release(owner);
        return respond(response, { ok: true });
      }
      const ok = keeper.renew(owner, request.headers['x-museum-paused'] === 'true');
      return respond(response, { ok }, ok ? 200 : 409);
    }
    if (keeper && path === '/__rehearsal/frame' && request.method === 'POST') {
      if (!keeper.owns(owner)) return respond(response, { error: 'The keeper lease has expired' }, 409);
      const image = await readBody(request, 180_000);
      if (!image?.startsWith('data:image/jpeg;base64,')) return respond(response, { error: 'Invalid frame' }, 400);
      const ok = keeper.setFrame(owner, image);
      return respond(response, { ok }, ok ? 200 : 409);
    }
    if (path === '/__rehearsal/field') {
      if (request.method === 'GET') return respond(response, field);
      if (request.method !== 'POST') return respond(response, { error: 'Unsupported method' }, 405);
      if (keeper && !keeper.owns(owner)) return respond(response, { error: 'The keeper lease has expired' }, 409);
      const body = await readBody(request, maxFieldCheckpointBytes);
      if (body === null) return respond(response, { error: 'Field checkpoint too large' }, 413);
      const value = JSON.parse(body);
      if (!Array.isArray(value?.pieces) || !Array.isArray(value?.events) || !Number.isFinite(value.seconds)) {
        return respond(response, { error: 'Invalid field checkpoint' }, 400);
      }
      const pending = fieldWrites.then(async () => {
        if (keeper && !keeper.owns(owner)) return false;
        if (field && value.seconds < field.seconds) return !keeper;
        // Keep the prior checkpoint readable until the new one is on disk.
        await writeFile(`${fieldArchive}.tmp`, JSON.stringify(value, null, 2));
        if (!await publishCheckpoint(fieldArchive, () => !keeper || keeper.owns(owner))) return false;
        field = value;
        if (keeper) await archiveCheckpoint(value);
        return true;
      });
      fieldWrites = pending.catch(() => {});
      const ok = await pending;
      return respond(response, { ok, error: ok ? undefined : 'This keeper can no longer save the museum' }, ok ? 200 : 409);
    }
    if (path === '/__rehearsal/experiences') {
      if (request.method === 'GET') return respond(response, records);
      if (keeper) return respond(response, { error: 'Seed experiences are read only' }, 405);
      if (request.method !== 'POST') return respond(response, { error: 'Unsupported method' }, 405);
      const buffer = [];
      let total = 0;
      for await (const chunk of request) {
        total += chunk.length;
        if (total > 500_000) return respond(response, { error: 'Rehearsal entry is too large' }, 413);
        buffer.push(chunk);
      }
      const entries = JSON.parse(Buffer.concat(buffer).toString());
      if (!Array.isArray(entries) || entries.length > 10 || !entries.every((entry) => ['mook', 'mush'].includes(entry?.actor) && typeof entry.id === 'string')) {
        return respond(response, { error: 'Invalid rehearsal entries' }, 400);
      }
      const pending = writes.then(async () => {
        const byId = new Map(records.map((entry) => [`${entry.actor}:${entry.id}`, entry]));
        for (const entry of entries) {
          const key = `${entry.actor}:${entry.id}`;
          if (!byId.has(key)) byId.set(key, entry);
        }
        const next = [...byId.values()];
        await writeFile(`${archive}.tmp`, JSON.stringify(next, null, 2));
        await rename(`${archive}.tmp`, archive);
        records = next;
      });
      writes = pending.catch(() => {});
      await pending;
      return respond(response, records);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return respond(response, { error: 'Unsupported method' }, 405);
    const relative = path.startsWith('/museum/') ? path.slice('/museum/'.length) : path.slice(1);
    const target = resolve(root, decodeURIComponent(relative || 'index.html'));
    if (!target.startsWith(root + sep)) return respond(response, { error: 'Not found' }, 404);
    const file = await stat(target);
    if (!file.isFile()) return respond(response, { error: 'Not found' }, 404);
    const content = request.method === 'HEAD' ? undefined : await readFile(target);
    return respond(response, content, 200, types[extname(target)] || 'application/octet-stream');
  } catch (error) {
    if (error.code === 'ENOENT') return respond(response, { error: 'Not found' }, 404);
    console.error(error.message);
    return respond(response, { error: 'Rehearsal request failed' }, 500);
  }
}

for (const port of [startPort, startPort + 1, startPort + 2]) {
  createServer(handler).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/museum/?rehearsal&start=${startPort}`));
}
