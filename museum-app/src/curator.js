/**
 * src/curator.js
 * Curatorial State Machine, Alien Color Palette (0–9), Exhibit Manifest,
 * Canon Lock (🎬) Boundaries, Persistence, and Stewardship Loop.
 */

export const ALIEN_PALETTE = Object.freeze({
  0: { code: 0, name: 'Cyan', hex: '#00FFFF', role: 'Idle / Neutral' },
  1: { code: 1, name: 'Red', hex: '#FF0000', role: 'Active / Alert / Mutation' },
  2: { code: 2, name: 'Blue', hex: '#0000FF', role: 'Spatial / Structural' },
  3: { code: 3, name: 'Yellow', hex: '#FFFF00', role: 'Attention / Highlight' },
  4: { code: 4, name: 'Green', hex: '#00FF00', role: 'Validated / Stable' },
  5: { code: 5, name: 'Orange', hex: '#FF8000', role: 'Maintenance / Stewardship' },
  6: { code: 6, name: 'Purple', hex: '#8000FF', role: 'Emergent / Matrix Coupling' },
  7: { code: 7, name: 'Pink', hex: '#FF69B4', role: 'Character / Persona Token' },
  8: { code: 8, name: 'White', hex: '#FFFFFF', role: 'Canon / Locked' },
  9: { code: 9, name: 'Black', hex: '#000000', role: 'Void / Boundary' },
});

export const GALLERIES = [
  {
    id: 'gallery-1',
    shortName: 'Gallery 1',
    title: 'Gallery 1 — Geometry & Foundations',
    centerX: -18,
    pedestalCount: 5,
    description: 'Procedural quadtree lattices, Z-order Morton curves, and structural wireframe artifacts.',
  },
  {
    id: 'gallery-2',
    shortName: 'Gallery 2',
    title: 'Gallery 2 — Character Tokens',
    centerX: 0,
    pedestalCount: 5,
    description: 'Dedicated pedestals and lighting rigs for swappable character persona tokens.',
  },
  {
    id: 'gallery-3',
    shortName: 'Gallery 3',
    title: 'Gallery 3 — The Emergent Matrix',
    centerX: 18,
    pedestalCount: 5,
    description: 'Live bounded all-to-all weighted state matrix projection wall and resonance pedestals.',
  },
];

/**
 * Single clean manifest for v0.1 exhibits.
 * v0.2 can attach custom `.gltf` / `.geo` assetRef paths here without rewriting core scene logic.
 */
export const DEFAULT_EXHIBIT_MANIFEST = Object.freeze([
  {
    id: 'quadtree-lattice',
    name: 'Quadtree Lattice',
    galleryId: 'gallery-1',
    pedestalIndex: 0,
    stateCode: 8,
    baseStateCode: 2,
    locked: true,
    kind: 'quadtree',
    assetRef: null,
    notes: 'Canonical recursive spatial subdivision artifact. Protected under Canon Lock.',
  },
  {
    id: 'z-order-morton',
    name: 'Z-Order Morton Relic',
    galleryId: 'gallery-1',
    pedestalIndex: 1,
    stateCode: 2,
    baseStateCode: 2,
    locked: false,
    kind: 'zorder',
    assetRef: null,
    notes: '3D space-filling Lebesgue curve mapping multi-dimensional locality into linear order.',
  },
  {
    id: 'poly-wireframe',
    name: 'Tessellated Polyhedron',
    galleryId: 'gallery-1',
    pedestalIndex: 2,
    stateCode: 4,
    baseStateCode: 4,
    locked: false,
    kind: 'wireframe',
    assetRef: null,
    notes: 'Validated geodesic boundary study calibrated to Gallery 1 acoustics.',
  },
  {
    id: 'tv-girl',
    name: 'TV Girl',
    galleryId: 'gallery-2',
    pedestalIndex: 1,
    stateCode: 7,
    baseStateCode: 7,
    locked: false,
    kind: 'character-token',
    tokenStyle: 'tv-girl',
    assetRef: null,
    notes: 'Signal-bearing CRT character token broadcasting nostalgic harmonic frequencies.',
  },
  {
    id: 'otis-red-whiskers',
    name: 'Otis Red Whiskers',
    galleryId: 'gallery-2',
    pedestalIndex: 2,
    stateCode: 7,
    baseStateCode: 7,
    locked: false,
    kind: 'character-token',
    tokenStyle: 'otis',
    assetRef: null,
    notes: 'Feline archivist token with crimson whisker antennas. Eligible for Canon Lock.',
  },
  {
    id: 'kip',
    name: 'Kip',
    galleryId: 'gallery-2',
    pedestalIndex: 3,
    stateCode: 5,
    baseStateCode: 5,
    locked: false,
    kind: 'character-token',
    tokenStyle: 'kip',
    assetRef: null,
    notes: 'Faulty Tolerance · Bench Light token. Carries the lantern core & hinged workshop deck.',
  },
  {
    id: 'lo',
    name: 'Lo',
    galleryId: 'gallery-2',
    pedestalIndex: 4,
    stateCode: 2,
    baseStateCode: 2,
    locked: false,
    kind: 'character-token',
    tokenStyle: 'lo',
    assetRef: null,
    notes: 'Faulty Tolerance · Waymarks token. Carries the brass compass ring & waymarker staff.',
  },
  {
    id: 'matrix-resonance',
    name: 'Matrix Resonance Node',
    galleryId: 'gallery-3',
    pedestalIndex: 0,
    stateCode: 6,
    baseStateCode: 6,
    locked: false,
    kind: 'matrix-node',
    assetRef: null,
    notes: 'Coupled harmonic anchor linking the 3D gallery space to the N×N state matrix.',
  },
]);

const STORAGE_KEY = 'mook_museum_v01_state';
const MAX_TELEMETRY = 60;

export function getPaletteEntry(code) {
  const safe = Number.isInteger(code) && code >= 0 && code <= 9 ? code : 0;
  return ALIEN_PALETTE[safe];
}

export class CuratorialStateMachine {
  constructor() {
    this.listeners = new Set();
    this.state = this._loadState();
    this._stewardshipCursor = 0;
  }

  _createDefaultState() {
    return {
      version: '0.1.0',
      mookStateCode: 0,
      activeGalleryId: 'gallery-2',
      selectedExhibitId: null,
      stewardshipCycle: 0,
      exhibits: DEFAULT_EXHIBIT_MANIFEST.map((item) => ({ ...item })),
      telemetry: [
        {
          id: `t-${Date.now()}`,
          timestamp: new Date().toISOString(),
          stateCode: 0,
          message: 'Museum v0.1 initialized. Mook assumed curatorial stewardship across 3 galleries.',
        },
      ],
    };
  }

  _loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this._createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.exhibits) || parsed.exhibits.length === 0) {
        return this._createDefaultState();
      }
      // Filter out legacy static pedestal 'mush', collapse duplicated words & deduplicate identical exhibit names,
      // and keep canonical character tokens (like Lo [2] BLUE) on their canonical base color.
      const defaultById = new Map(DEFAULT_EXHIBIT_MANIFEST.map((d) => [d.id, d]));
      const seenNames = new Map();
      const loadedExhibits = parsed.exhibits
        .filter((ex) => ex.id !== 'mush')
        .map((ex) => {
          const def = defaultById.get(ex.id);
          // Collapse duplicate words & strip stacked Roman numeral suffixes ("II II", "VI V") before cleanly deduplicating
          let baseName = String(ex.name || '')
            .replace(/\b(\w+)(\s+\1)+\b/gi, '$1')
            .replace(/(?:\s+(?:II|III|IV|V|VI|VII|VIII|IX|X))+$/i, '')
            .trim() || ex.name;
          let cleanName = def ? def.name : baseName;
          const lowerName = cleanName.toLowerCase();
          const count = seenNames.get(lowerName) || 0;
          seenNames.set(lowerName, count + 1);
          if (count > 0 && !def) {
            const romans = ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
            cleanName = `${baseName} ${romans[Math.min(romans.length - 1, count - 1)] || count + 1}`;
          }
          const isCanonChar = def && def.kind === 'character-token';
          return {
            baseStateCode: def?.baseStateCode ?? ex.baseStateCode ?? (ex.locked ? 2 : ex.stateCode ?? 0),
            assetRef: null,
            ...ex,
            name: cleanName,
            ...(isCanonChar ? { stateCode: def.baseStateCode, baseStateCode: def.baseStateCode } : {}),
          };
        });
      // Ensure newly added canonical characters (like Kip & Lo) appear even if localStorage existed
      for (const def of DEFAULT_EXHIBIT_MANIFEST) {
        if (!loadedExhibits.some((e) => e.id === def.id)) {
          const occupied = new Set(
            loadedExhibits.filter((e) => e.galleryId === def.galleryId).map((e) => e.pedestalIndex)
          );
          let slot = def.pedestalIndex;
          if (occupied.has(slot)) {
            slot = [0, 1, 2, 3, 4].find((i) => !occupied.has(i)) ?? slot;
          }
          loadedExhibits.push({ ...def, pedestalIndex: slot });
        }
      }
      return {
        ...this._createDefaultState(),
        ...parsed,
        exhibits: loadedExhibits,
        telemetry: Array.isArray(parsed.telemetry) ? parsed.telemetry.slice(-MAX_TELEMETRY) : [],
      };
    } catch {
      return this._createDefaultState();
    }
  }

  _save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit(eventType = 'state', payload = null) {
    this._save();
    for (const fn of this.listeners) {
      fn(this.state, eventType, payload);
    }
  }

  getState() {
    return this.state;
  }

  getExhibits() {
    return this.state.exhibits;
  }

  getGalleries() {
    return GALLERIES;
  }

  registerGallery(spec) {
    if (!spec || !spec.id) return;
    if (!GALLERIES.some((g) => g.id === spec.id)) {
      GALLERIES.push({ ...spec });
      this._emit('gallery-expanded', spec);
    }
  }

  getGallery(galleryIdOrNum) {
    if (!galleryIdOrNum) return null;
    const norm = String(galleryIdOrNum).trim().toLowerCase();
    return (
      GALLERIES.find(
        (g, idx) =>
          g.id === norm ||
          g.shortName.toLowerCase() === norm ||
          String(idx + 1) === norm ||
          g.title.toLowerCase().includes(norm)
      ) || null
    );
  }

  findExhibit(query) {
    if (!query) return null;
    const norm = String(query).trim().toLowerCase();
    // Exact ID or name match first
    let found = this.state.exhibits.find(
      (e) => e.id.toLowerCase() === norm || e.name.toLowerCase() === norm
    );
    if (found) return found;
    // Word-boundary match so short names like "Lo" or "Kip" never match inside words like "colors" or "hello"
    found = this.state.exhibits.find((e) => {
      const en = e.name.toLowerCase();
      const esc = en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordRe = new RegExp(`\\b${esc}\\b`, 'i');
      return (norm.length >= 3 && (en.includes(norm) || e.id.includes(norm))) || wordRe.test(norm);
    });
    return found || null;
  }

  log(message, stateCode = this.state.mookStateCode) {
    const entry = {
      id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      stateCode,
      message,
    };
    this.state.telemetry.push(entry);
    if (this.state.telemetry.length > MAX_TELEMETRY) {
      this.state.telemetry = this.state.telemetry.slice(-MAX_TELEMETRY);
    }
    this._emit('telemetry', entry);
    return entry;
  }

  setMookState(stateCode) {
    const safe = Number.isInteger(stateCode) && stateCode >= 0 && stateCode <= 9 ? stateCode : 0;
    this.state.mookStateCode = safe;
    this._emit('mook-state', safe);
  }

  selectExhibit(idOrName) {
    const exhibit = this.findExhibit(idOrName);
    this.state.selectedExhibitId = exhibit ? exhibit.id : null;
    this._emit('select', exhibit);
    return exhibit;
  }

  _findFreePedestal(galleryId, excludeExhibitId = null) {
    const gallery = this.getGallery(galleryId);
    const maxSlots = gallery ? gallery.pedestalCount : 3;
    const occupied = new Set(
      this.state.exhibits
        .filter((e) => e.galleryId === galleryId && e.id !== excludeExhibitId)
        .map((e) => e.pedestalIndex)
    );
    for (let i = 0; i < maxSlots; i++) {
      if (!occupied.has(i)) return i;
    }
    return -1;
  }

  moveExhibit(idOrName, targetGalleryQuery, requestedPedestalIndex = null) {
    const exhibit = this.findExhibit(idOrName);
    if (!exhibit) {
      return { ok: false, message: `No exhibit matching "${idOrName}" exists in the manifest.` };
    }

    if (exhibit.locked) {
      this.setMookState(8);
      const msg = `Curatorial boundary enforced: 🎬 ${exhibit.name} is Canon-Locked and cannot be moved.`;
      this.log(msg, 8);
      return { ok: false, locked: true, exhibit, message: msg };
    }

    const targetGallery = this.getGallery(targetGalleryQuery);
    if (!targetGallery) {
      return { ok: false, exhibit, message: `Unknown gallery "${targetGalleryQuery}". Use Gallery 1, 2, or 3.` };
    }

    let slot = requestedPedestalIndex;
    if (slot === null || slot === undefined || Number.isNaN(slot)) {
      slot = this._findFreePedestal(targetGallery.id, exhibit.id);
      if (slot < 0) {
        // Gallery is full: swap with the first unlocked exhibit in that gallery
        const swappable = this.state.exhibits.find(
          (e) => e.galleryId === targetGallery.id && e.id !== exhibit.id && !e.locked
        );
        if (swappable) {
          slot = swappable.pedestalIndex;
        }
      }
    }

    if (slot < 0 || slot >= targetGallery.pedestalCount) {
      return {
        ok: false,
        exhibit,
        message: `${targetGallery.shortName} has no vacant or unlocked pedestals available.`,
      };
    }

    // Check if target slot is occupied
    const occupant = this.state.exhibits.find(
      (e) => e.galleryId === targetGallery.id && e.pedestalIndex === slot && e.id !== exhibit.id
    );
    if (occupant) {
      if (occupant.locked) {
        this.setMookState(8);
        const msg = `Cannot swap with pedestal ${slot + 1} in ${targetGallery.shortName}: 🎬 ${occupant.name} is Canon-Locked.`;
        this.log(msg, 8);
        return { ok: false, locked: true, exhibit, message: msg };
      }
      // Swap occupant into exhibit's previous location
      occupant.galleryId = exhibit.galleryId;
      occupant.pedestalIndex = exhibit.pedestalIndex;
    }

    const fromGallery = this.getGallery(exhibit.galleryId)?.shortName || exhibit.galleryId;
    exhibit.galleryId = targetGallery.id;
    exhibit.pedestalIndex = slot;
    exhibit.stateCode = 1; // Active / Mutation during transfer

    this.setMookState(2); // Spatial / Structural
    const msg = occupant
      ? `Relocated ${exhibit.name} from ${fromGallery} to ${targetGallery.shortName} (Pedestal ${slot + 1}), swapping with ${occupant.name}.`
      : `Relocated ${exhibit.name} from ${fromGallery} to ${targetGallery.shortName} (Pedestal ${slot + 1}).`;
    this.log(msg, 2);
    this._emit('exhibit-moved', { exhibit, targetGallery });

    return { ok: true, exhibit, targetGallery, message: msg };
  }

  setLock(idOrName, locked) {
    const exhibit = this.findExhibit(idOrName);
    if (!exhibit) {
      return { ok: false, message: `No exhibit matching "${idOrName}" found.` };
    }

    const nextLocked = Boolean(locked);
    if (nextLocked && !exhibit.locked) {
      exhibit.baseStateCode = exhibit.stateCode === 8 ? exhibit.baseStateCode ?? 4 : exhibit.stateCode;
      exhibit.locked = true;
      exhibit.stateCode = 8; // White — Canon / Locked
      this.setMookState(8);
      const msg = `Canon Lock 🎬 engaged on ${exhibit.name}. Protected against autonomous drift and relocation.`;
      this.log(msg, 8);
      this._emit('exhibit-locked', exhibit);
      return { ok: true, exhibit, message: msg };
    }

    if (!nextLocked && exhibit.locked) {
      exhibit.locked = false;
      exhibit.stateCode = exhibit.baseStateCode ?? 4;
      this.setMookState(4);
      const msg = `Canon Lock released on ${exhibit.name}. Exhibit returned to active stewardship.`;
      this.log(msg, 4);
      this._emit('exhibit-unlocked', exhibit);
      return { ok: true, exhibit, message: msg };
    }

    return {
      ok: true,
      exhibit,
      message: `${exhibit.name} is already ${nextLocked ? 'Canon-Locked 🎬' : 'unlocked'}.`,
    };
  }

  setExhibitState(idOrName, stateCode) {
    const exhibit = this.findExhibit(idOrName);
    if (!exhibit) {
      return { ok: false, message: `No exhibit matching "${idOrName}" found.` };
    }
    if (exhibit.locked) {
      this.setMookState(8);
      const msg = `Refused state mutation on 🎬 ${exhibit.name}: exhibit is Canon-Locked.`;
      this.log(msg, 8);
      return { ok: false, locked: true, exhibit, message: msg };
    }
    const safe = Number(stateCode);
    if (!Number.isInteger(safe) || safe < 0 || safe > 9) {
      return { ok: false, exhibit, message: 'State code must be an integer between 0 and 9.' };
    }
    exhibit.stateCode = safe;
    exhibit.baseStateCode = safe;
    const palette = getPaletteEntry(safe);
    const msg = `Set ${exhibit.name} to state [${safe}] ${palette.name} (${palette.role}).`;
    this.log(msg, safe);
    this._emit('exhibit-state', exhibit);
    return { ok: true, exhibit, message: msg };
  }

  /**
   * Autonomous Stewardship Loop:
   * - Explicitly verifies and protects Canon-Locked (🎬) exhibits
   * - Selects an unlocked exhibit, calibrates state & matrix coupling, logs telemetry
   */
  runStewardshipPass(matrix) {
    this.state.stewardshipCycle += 1;
    this.setMookState(5); // Orange — Maintenance / Stewardship

    const lockedExhibits = this.state.exhibits.filter((e) => e.locked);
    const unlockedExhibits = this.state.exhibits.filter((e) => !e.locked);

    if (lockedExhibits.length > 0) {
      const protectedNames = lockedExhibits.map((e) => `🎬 ${e.name}`).join(', ');
      this.log(`Cycle #${this.state.stewardshipCycle}: Verified canon integrity for ${protectedNames}.`, 8);
    }

    if (unlockedExhibits.length === 0) {
      const msg = `Cycle #${this.state.stewardshipCycle}: All exhibits are Canon-Locked. Holding perimeter.`;
      this.log(msg, 5);
      return { targetExhibit: lockedExhibits[0] || null, message: msg };
    }

    const target = unlockedExhibits[this._stewardshipCursor % unlockedExhibits.length];
    this._stewardshipCursor += 1;

    // Gentle curatorial state maintenance — preserve canonical character-token colors (e.g. Lo stays [2] BLUE!)
    const nextState =
      target.kind === 'character-token' && Number.isInteger(target.baseStateCode)
        ? target.baseStateCode
        : [4, 2, 6, 5][this.state.stewardshipCycle % 4];
    target.stateCode = nextState;

    if (matrix) {
      const lockedIds = new Set(lockedExhibits.map((e) => e.id));
      matrix.pulseNode(target.id, 0.35, nextState, lockedIds);
      matrix.coupleNodeToGallery(target.id, target.galleryId, 0.25, lockedIds);
    }

    const palette = getPaletteEntry(nextState);
    const galleryName = this.getGallery(target.galleryId)?.shortName || target.galleryId;
    const msg = `Cycle #${this.state.stewardshipCycle}: Inspected ${target.name} in ${galleryName}; calibrated to [${nextState}] ${palette.name} and balanced matrix coupling.`;
    this.log(msg, 5);
    this._emit('stewardship', { targetExhibit: target, cycle: this.state.stewardshipCycle });

    return { targetExhibit: target, message: msg };
  }

  restoreArchiveExhibits(exhibits) {
    const current = this.state.exhibits;
    let changed = false;
    for (const exhibit of exhibits) {
      if (!exhibit.builtByMook && !exhibit.locked) continue;
      if (current.some((item) => item.id === exhibit.id)) continue;
      const gallery = this.getGallery(exhibit.galleryId);
      if (!gallery) continue;
      const occupied = (index) => current.some((item) => item.galleryId === gallery.id && item.pedestalIndex === index);
      let pedestalIndex = exhibit.pedestalIndex;
      if (pedestalIndex >= gallery.pedestalCount || occupied(pedestalIndex)) {
        pedestalIndex = this._findFreePedestal(gallery.id);
      }
      if (pedestalIndex < 0) continue;
      current.push({ ...exhibit, pedestalIndex });
      changed = true;
    }
    if (changed) this._emit('archive-restored');
  }

  addExhibit(exhibitSpec, matrix = null) {
    // Prefer Mook's newly expanded wings first when building new statues so they get dedicated space!
    const expanded = GALLERIES.filter((g) => g.id.startsWith('wing-'));
    let targetGallery = this.getGallery(exhibitSpec.galleryId) || (expanded.length ? expanded[expanded.length - 1] : GALLERIES[0]);
    let slot = this._findFreePedestal(targetGallery.id);

    // If requested gallery is full, search expanded wings first, then core galleries
    if (slot < 0) {
      const searchOrder = [...expanded.slice().reverse(), ...GALLERIES];
      for (const g of searchOrder) {
        const free = this._findFreePedestal(g.id);
        if (free >= 0) {
          targetGallery = g;
          slot = free;
          break;
        }
      }
    }

    // If all 15 pedestals are occupied, replace the oldest unlocked Mook-built exhibit
    let replacedName = null;
    if (slot < 0) {
      const oldestIdx = this.state.exhibits.findIndex((e) => e.builtByMook && !e.locked);
      if (oldestIdx < 0) {
        return {
          ok: false,
          message: 'All 15 museum pedestals are occupied by protected or canonical exhibits. Unlock or remove one first.',
        };
      }
      const old = this.state.exhibits[oldestIdx];
      replacedName = old.name;
      targetGallery = this.getGallery(old.galleryId) || GALLERIES[0];
      slot = old.pedestalIndex;
      this.state.exhibits.splice(oldestIdx, 1);
    }

    // Ensure unique exhibit title so two sculptures never share the exact same name (no stacked "II II")
    const baseName = String(exhibitSpec.name || 'Untitled Exhibit')
      .replace(/(?:\s+(?:II|III|IV|V|VI|VII|VIII|IX|X))+$/i, '')
      .trim() || 'Untitled Exhibit';
    let finalName = baseName;
    const existingNames = new Set(this.state.exhibits.map((e) => String(e.name || '').toLowerCase()));
    if (existingNames.has(finalName.toLowerCase())) {
      const roman = ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
      let idx = 0;
      let candidate = `${baseName} ${roman[idx]}`;
      while (existingNames.has(candidate.toLowerCase())) {
        idx += 1;
        candidate = `${baseName} ${roman[idx] || idx + 2}`;
      }
      finalName = candidate;
    }

    const exhibit = {
      ...exhibitSpec,
      name: finalName,
      galleryId: targetGallery.id,
      pedestalIndex: slot,
      locked: false,
    };

    this.state.exhibits.push(exhibit);
    if (matrix && typeof matrix.addNode === 'function') {
      matrix.addNode(exhibit);
    }

    this.setMookState(1); // Active / Mutation during build
    const msg = replacedName
      ? `Built ${exhibit.name} in ${targetGallery.shortName} (Pedestal ${slot + 1}), recycling unlocked sketch "${replacedName}".`
      : `Built ${exhibit.name} in ${targetGallery.shortName} (Pedestal ${slot + 1}).`;
    this.log(msg, 6);
    this._emit('exhibit-built', { exhibit, targetGallery });

    return { ok: true, exhibit, targetGallery, message: msg };
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  reset() {
    this.state = this._createDefaultState();
    this._stewardshipCursor = 0;
    this._emit('reset', null);
    return this.state;
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

