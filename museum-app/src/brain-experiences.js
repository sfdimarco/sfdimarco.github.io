const key = (value) => String(value ?? '').trim().toLowerCase();

function rgb(color) {
  const value = /^#[0-9a-f]{6}$/i.test(color) ? Number.parseInt(color.slice(1), 16) : 0x808080;
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function resemblance(a, b) {
  const colorA = rgb(a.paletteHexes?.[0]);
  const colorB = rgb(b.paletteHexes?.[0]);
  const pigment = Math.hypot(...colorA.map((channel, index) => channel - colorB[index])) / 442;
  const symmetry = Math.abs((a.symmetry ?? 0.5) - (b.symmetry ?? 0.5));
  const edges = Math.abs((a.edgeComplexity ?? 0.5) - (b.edgeComplexity ?? 0.5));
  return Math.max(0, 1 - pigment * 0.62 - symmetry * 0.25 - edges * 0.13);
}

export class BrainExperienceLog {
  constructor(actor, records = []) {
    this.actor = actor;
    this.records = new Map();
    this.merge(records);
  }

  get entries() {
    return [...this.records.values()];
  }

  merge(records) {
    for (const record of records ?? []) {
      if (record?.actor === this.actor && typeof record.id === 'string' && !this.records.has(record.id)) {
        this.records.set(record.id, structuredClone(record));
      }
    }
  }

  importLegacy(records) {
    for (const memory of records ?? []) {
      if (!memory?.title) continue;
      const id = `legacy:${memory.id || `${key(memory.title)}:${memory.createdAt ?? ''}:${memory.detail ?? ''}`}`;
      this.merge([{ id, actor: this.actor, at: memory.createdAt ?? null, label: memory.title, legacy: memory }]);
    }
  }

  remember({ id = crypto.randomUUID(), at = Date.now(), sight = null, label = sight?.label, action = null, outcome = null, note = '', visual = null, learning = null }) {
    const record = { id, actor: this.actor, at, label, sight, action, outcome, note, visual, learning };
    this.merge([record]);
    return this.records.get(id);
  }

  recall(query) {
    const search = key(query);
    return this.entries.filter((record) => search === key(record.label) || search === key(record.sight?.subjectId));
  }

  preferredAction(sight, allowed = null) {
    if (!sight?.subjectId) return null;
    const candidates = this.recall(sight.subjectId)
      .filter((record) => record.sight && record.action && Number.isFinite(record.outcome) && (!allowed || allowed.includes(record.action)))
      .map((record) => ({ action: record.action, experienceId: record.id, sight: record.sight, score: resemblance(sight, record.sight) ** 3 * record.outcome }));
    return candidates.sort((a, b) => b.score - a.score)[0] ?? null;
  }
}

export function rememberInBrowser(actor, legacy = []) {
  const storageKey = `museum_rehearsal_experiences_${actor}_v1`;
  let records = [];
  try { records = JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch { /* New visit */ }
  const log = new BrainExperienceLog(actor, records);
  log.importLegacy(legacy);
  return {
    log,
    save() {
      try { localStorage.setItem(storageKey, JSON.stringify(log.entries)); } catch { /* Session remains usable */ }
    },
  };
}

export function sightFromFovea(fovea) {
  if (!fovea?.id || !fovea.subject) return null;
  return {
    subjectId: fovea.id,
    label: fovea.subject,
    room: fovea.galleryId,
    paletteHexes: fovea.paletteHexes,
    paletteNames: fovea.paletteNames,
    aspectRatio: fovea.aspectRatio,
    symmetry: fovea.symmetry,
    edgeComplexity: fovea.edgeComplexity,
    grid8x8: fovea.grid8x8,
    topMass: fovea.topMass,
    midMass: fovea.midMass,
    botMass: fovea.botMass,
    lightMood: fovea.lightMood,
    kind: fovea.kind,
  };
}
import { museumStorage as localStorage } from './museum-storage.js';

