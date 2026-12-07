export const localMuseum = ['127.0.0.1', 'localhost'].includes(globalThis.location?.hostname);
export const continuityMode = localMuseum && new URLSearchParams(globalThis.location?.search).has('continuity');
export const recordingMode = continuityMode && new URLSearchParams(globalThis.location?.search).has('record');

export async function openContinuityKeeper() {
  const headers = { 'x-museum-keeper': crypto.randomUUID() };
  const renew = (paused = false, release = false) => fetch('/__rehearsal/keeper', {
    method: 'POST', headers: { ...headers, 'x-museum-paused': String(paused), 'x-museum-release': String(release) }, keepalive: release,
  });
  const response = await renew();
  if (response.status === 409) return null;
  if (!response.ok) throw new Error('The museum keeper could not start.');
  addEventListener('pagehide', () => { renew(true, true).catch(() => {}); }, { once: true });
  return { headers, renew };
}

export function recalledStudies(records, completed, imported = new Set()) {
  return records.filter(({ id, sight, outcome, action, note, visual }) =>
    sight?.paletteHexes?.length && outcome >= 0.6 && ['paint', 'sculpt', 'study'].includes(action)
      && !id.startsWith('gallery-study:') && !completed.has(id)
      && (!id.startsWith('courtyard:') || action === 'study')
      && !visual?.routinePainting && !/^(Meadow|Courtyard) study · \d+ marks$/.test(note ?? ''))
    .reverse()
    .sort((a, b) => Number(imported.has(b.id)) - Number(imported.has(a.id)))
    .slice(0, 12);
}

export function studyPigments(live, recalled) {
  return [...new Set([...(recalled?.paletteHexes?.slice(0, 2) ?? []), ...(live?.paletteHexes ?? [])])].slice(0, 5);
}
