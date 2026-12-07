const BUILDING_DEFAULTS = {
  wallColorId: 'warm-sage',
  floorStyleId: 'travertine',
  trimStyleId: 'brass',
  skylightStyleId: 'daylight',
};

const list = (value) => Array.isArray(value) ? value : [];
const text = (value, limit, fallback = '') => typeof value === 'string' ? value.slice(0, limit) : fallback;
const number = (value, min, max, fallback = min) => Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
const integer = (value, min, max, fallback) => Math.trunc(number(value, min, max, fallback));
const rgb = (value) => typeof value === 'string' && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value) ? value : undefined;

function vector(value) {
  if (!Array.isArray(value) || value.length !== 3 || !value.every(Number.isFinite)) return undefined;
  return value.map((component) => number(component, -16, 16));
}

function geometryStyle(part) {
  return {
    col: rgb(part.col),
    col2: rgb(part.col2),
    fine: number(part.fine, 0.1, 4, 1),
    splatScale: number(part.splatScale, 0.1, 4, 1),
    denim: Boolean(part.denim),
    noink: Boolean(part.noink),
  };
}

function publicHandle(handle, exhibitId) {
  if (!handle || typeof handle !== 'object') return undefined;
  const solids = list(handle.solids).slice(0, 32).filter(Boolean).map((part) => {
    const profile = list(part.profile).slice(0, 32).map(vector).filter(Boolean);
    return {
      ...geometryStyle(part),
      pos: vector(part.pos),
      size: vector(part.size)?.map((component) => number(component, 0.001, 4)),
      rot: vector(part.rot),
      dir: vector(part.dir),
      shape: integer(part.shape, 0, 6),
      shell: Boolean(part.shell),
      profile: profile.length >= 2 ? profile : undefined,
    };
  });
  const limbs = list(handle.limbs).slice(0, 20).filter(Boolean).map((part) => ({
    ...geometryStyle(part),
    points: (Array.isArray(part.points) ? part.points : [part.from, part.mid, part.to]).slice(0, 24).map(vector).filter(Boolean),
    rad: number(part.rad, 0.001, 1, 0.045),
    rads: Array.isArray(part.rads) ? part.rads.slice(0, 24).map((radius) => number(radius, 0.001, 1)) : undefined,
    closed: Boolean(part.closed),
  }));
  return { id: exhibitId, seed: integer(handle.seed, -2147483648, 4294967295), solids, limbs };
}

function publicExhibit(exhibit) {
  if (!exhibit || typeof exhibit.id !== 'string' || !exhibit.id.trim() || !exhibit.galleryId) return null;
  const id = text(exhibit.id, 64);
  if (Object.hasOwn(Object.prototype, id)) return null;
  const stateCode = integer(exhibit.stateCode, 0, 9, 6);
  return {
    id,
    name: text(exhibit.name, 80, 'Mook Exhibit'),
    galleryId: text(exhibit.galleryId, 48),
    pedestalIndex: integer(exhibit.pedestalIndex, 0, 31),
    stateCode,
    baseStateCode: integer(exhibit.baseStateCode, 0, 9, stateCode),
    locked: Boolean(exhibit.locked),
    kind: text(exhibit.kind, 32),
    builtByMook: Boolean(exhibit.builtByMook),
    archetype: text(exhibit.archetype, 32),
    geoHandle: publicHandle(exhibit.geoHandle, id),
    notes: text(exhibit.notes, 220),
  };
}

function publicPainting(painting) {
  const slot = painting?.slotIdx;
  const dataUrl = painting?.dataUrl;
  if (!Number.isInteger(slot) || slot < 0 || slot > 64 || typeof dataUrl !== 'string' || dataUrl.length > 260_000) return null;
  if (!/^data:image\/(?:png|jpeg|webp);base64,[\w+/]+=*$/i.test(dataUrl)) return null;
  return { slotIdx: slot, title: text(painting.title, 80, 'Mook Study'), aspect: number(painting.aspect, 0.5, 2.2, 1.33), dataUrl, savedAt: number(painting.savedAt, 0, Number.MAX_SAFE_INTEGER) };
}

function publicFeedback(feedback) {
  const tags = ['colors', 'shape', 'detail', 'balance', 'refine'];
  const entries = Object.entries(feedback || {})
    .filter(([id, entry]) => /^[\w:.-]{1,160}$/.test(id) && !Object.hasOwn(Object.prototype, id) && entry && typeof entry === 'object')
    .slice(0, 160)
    .map(([id, entry]) => [id, {
      artId: id,
      title: text(entry.title, 80, 'Museum Work'),
      artist: text(entry.artist, 36, 'Mook'),
      kind: text(entry.kind, 24, 'artwork'),
      likes: integer(entry.likes, 0, 99999),
      tags: Object.fromEntries(tags.map((tag) => [tag, integer(entry.tags?.[tag], 0, 99999)])),
      lastFeedbackAt: number(entry.lastFeedbackAt, 0, Number.MAX_SAFE_INTEGER),
    }]);
  return Object.fromEntries(entries);
}

export function publicMuseumState(source = {}) {
  const state = source ?? {};
  const building = state.building ?? {};
  return {
    version: 1,
    updatedAt: text(state.updatedAt, 32),
    paintings: list(state.paintings).slice(0, 65).map(publicPainting).filter(Boolean),
    exhibits: list(state.exhibits).slice(0, 80).map(publicExhibit).filter(Boolean),
    building: {
      ...Object.fromEntries(Object.entries(BUILDING_DEFAULTS).map(([key, fallback]) => [key, text(building[key], 32, fallback)])),
      decorCount: integer(building.decorCount, 0, 6),
      expansionCount: integer(building.expansionCount, 0, 4),
    },
    artFeedback: publicFeedback(state.artFeedback),
  };
}
