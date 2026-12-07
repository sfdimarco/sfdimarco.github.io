/**
 * src/life.js
 * Living Mood & Autonomous Agency Engine for Mook and Mush.
 *
 * Tracks mood (0–100) for both Mook and Mush:
 *  - Boosted by visitor praise, receiving Studio Points, sculpting, painting,
 *    repainting museum walls, playing HALO, and relaxing in their Cabin.
 *  - Gently decays when idle/bored so they autonomously choose fun activities.
 * Also holds Mook's curated Rainbowbrain architectural wall palette.
 */

const LIFE_STORAGE_KEY = 'mook_museum_v01_life_v1';

export const MOOK_WALL_PALETTE = [
  { id: 'warm-sage', name: 'Studio Sage', hex: '#8fa888', stateCode: 4 },
  { id: 'sunlit-ochre', name: 'Sunlit Ochre', hex: '#d9ae5b', stateCode: 3 },
  { id: 'terracotta', name: 'Warm Terracotta', hex: '#c97e63', stateCode: 5 },
  { id: 'periwinkle', name: 'Gallery Cobalt', hex: '#6c8ec4', stateCode: 2 },
  { id: 'sea-teal', name: 'Mook Teal', hex: '#559eab', stateCode: 0 },
  { id: 'dusty-rose', name: 'Mush Rose', hex: '#cc7c90', stateCode: 7 },
  { id: 'lavender', name: 'Studio Lavender', hex: '#957eb8', stateCode: 6 },
  { id: 'warm-sand', name: 'Warm Clay Linen', hex: '#cbb694', stateCode: 8 },
];

export const FLOOR_STYLES = [
  { id: 'travertine', name: 'Warm Travertine', hex: '#e2d6c3' },
  { id: 'honey-oak', name: 'Honey Oak', hex: '#d2b086' },
  { id: 'terracotta-tile', name: 'Terracotta Tile', hex: '#d7b39e' },
  { id: 'sage-terrazzo', name: 'Sage Terrazzo', hex: '#cbd6c4' },
  { id: 'gallery-slate', name: 'Soft Gallery Slate', hex: '#c2c8d1' },
];

export const TRIM_STYLES = [
  { id: 'brass', name: 'Brushed Brass', hex: '#c29563' },
  { id: 'walnut', name: 'Warm Walnut', hex: '#8f663e' },
  { id: 'copper', name: 'Rose Copper', hex: '#c27959' },
  { id: 'iron', name: 'Studio Charcoal', hex: '#3c3742' },
];

export const SKYLIGHT_STYLES = [
  { id: 'daylight', name: 'Crisp Daylight', hex: '#fffcf5' },
  { id: 'golden-hour', name: 'Golden Hour', hex: '#ffead0' },
  { id: 'morning-sky', name: 'Morning Sky', hex: '#e4f2fc' },
  { id: 'warm-atelier', name: 'Warm Atelier', hex: '#f8ebd4' },
];

export const ENERGY_COSTS = {
  sculpt: 14,
  paint: 10,
  practice: 5,
  fix: 5,
  walls: 12,
  renovate: 13,
  expand: 22,
  halo: 6,
};

export function matchWallColorFromText(text) {
  const lower = String(text || '').toLowerCase();
  if (/\b(sage|green|mint|moss|olive)\b/.test(lower)) return MOOK_WALL_PALETTE[0];
  if (/\b(ochre|yellow|gold|butter|sun|cream|amber)\b/.test(lower)) return MOOK_WALL_PALETTE[1];
  if (/\b(terracotta|orange|peach|coral|clay|rust)\b/.test(lower)) return MOOK_WALL_PALETTE[2];
  if (/\b(blue|periwinkle|sky|cobalt|indigo)\b/.test(lower)) return MOOK_WALL_PALETTE[3];
  if (/\b(teal|cyan|aqua|turquoise)\b/.test(lower)) return MOOK_WALL_PALETTE[4];
  if (/\b(rose|pink|red|blush|magenta)\b/.test(lower)) return MOOK_WALL_PALETTE[5];
  if (/\b(lavender|purple|violet|lilac)\b/.test(lower)) return MOOK_WALL_PALETTE[6];
  if (/\b(linen|sand|beige|tan|warm)\b/.test(lower)) return MOOK_WALL_PALETTE[7];
  return null;
}

export function getMoodLabel(val) {
  if (val >= 85) return { label: 'RADIANT', icon: '✦', stateCode: 3 };
  if (val >= 68) return { label: 'INSPIRED', icon: '☺', stateCode: 4 };
  if (val >= 48) return { label: 'CURIOUS', icon: '◉', stateCode: 0 };
  if (val >= 30) return { label: 'RESTLESS', icon: '◔', stateCode: 5 };
  return { label: 'BORED', icon: '◌', stateCode: 2 };
}

export function detectPraise(text) {
  return /\b(good\s+job|great\s+job|nice\s+work|awesome|amazing|love\s+(it|this|you|your|that)|cool|beautiful|brilliant|fantastic|wonderful|proud|cute|adorable|sweet|thank\s*you|thanks|wow|incredible|talent|artist|genius|yay|bravo|well\s+done)\b/i.test(
    String(text || '')
  );
}

export class LifeEngine {
  constructor() {
    this.listeners = new Set();
    this.state = this._load();
    this._boredomAccum = 0;
  }

  _load() {
    try {
      const raw = localStorage.getItem(LIFE_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.mookMood === 'number') {
          return {
            mookMood: Math.max(15, Math.min(100, p.mookMood)),
            mushMood: Math.max(15, Math.min(100, p.mushMood ?? 76)),
            // Start fresh page loads with enough energy so Mook stays in the main gallery instead of rushing straight to the cabin
            mookEnergy: Math.max(52, Math.min(100, p.mookEnergy ?? 88)),
            mushEnergy: Math.max(55, Math.min(100, p.mushEnergy ?? 90)),
            mookActivity: p.mookActivity || 'Exploring gallery',
            mushActivity: p.mushActivity || 'Hopping around',
            wallColorId: p.wallColorId || 'warm-sage',
            floorStyleId: p.floorStyleId || 'travertine',
            trimStyleId: p.trimStyleId || 'brass',
            skylightStyleId: p.skylightStyleId || 'daylight',
            decorCount: Math.max(0, Math.min(6, p.decorCount || 0)),
            haloWinsMook: p.haloWinsMook || 0,
            haloWinsMush: p.haloWinsMush || 0,
          };
        }
      }
    } catch {
      // ignore
    }
    return {
      mookMood: 76,
      mushMood: 78,
      mookEnergy: 88,
      mushEnergy: 90,
      mookActivity: 'Ready in studio',
      mushActivity: 'Exploring gallery',
      wallColorId: 'warm-sage',
      floorStyleId: 'travertine',
      trimStyleId: 'brass',
      skylightStyleId: 'daylight',
      decorCount: 0,
      haloWinsMook: 0,
      haloWinsMush: 0,
    };
  }

  _save() {
    try {
      localStorage.setItem(LIFE_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    const snap = this.getState();
    for (const fn of this.listeners) fn(snap);
  }

  getState() {
    const wall = MOOK_WALL_PALETTE.find((c) => c.id === this.state.wallColorId) || MOOK_WALL_PALETTE[0];
    const floor = FLOOR_STYLES.find((c) => c.id === this.state.floorStyleId) || FLOOR_STYLES[0];
    const trim = TRIM_STYLES.find((c) => c.id === this.state.trimStyleId) || TRIM_STYLES[0];
    const skylight = SKYLIGHT_STYLES.find((c) => c.id === this.state.skylightStyleId) || SKYLIGHT_STYLES[0];
    return {
      ...this.state,
      wallColor: wall,
      floorStyle: floor,
      trimStyle: trim,
      skylightStyle: skylight,
      mookMoodMeta: getMoodLabel(this.state.mookMood),
      mushMoodMeta: getMoodLabel(this.state.mushMood),
    };
  }

  spendEnergy(who, amount) {
    const cost = Math.max(0, Math.round(amount));
    if (who === 'mook' && this.state.mookEnergy < cost) {
      return { ok: false, current: this.state.mookEnergy, needed: cost };
    }
    if (who === 'mook' || who === 'both') {
      this.state.mookEnergy = Math.max(0, this.state.mookEnergy - cost);
    }
    if (who === 'mush' || who === 'both') {
      this.state.mushEnergy = Math.max(0, this.state.mushEnergy - Math.round(cost * 0.8));
    }
    this._save();
    this._emit();
    return { ok: true, mookEnergy: this.state.mookEnergy, mushEnergy: this.state.mushEnergy };
  }

  restoreVitals(vitals) {
    if (!vitals) return;
    for (const key of ['mookEnergy', 'mushEnergy', 'mookMood', 'mushMood']) {
      if (Number.isFinite(vitals[key])) this.state[key] = Math.max(0, Math.min(100, vitals[key]));
    }
    this._save();
    this._emit();
  }

  restoreEnergy(who, amount) {
    const gain = Math.max(1, Math.round(amount));
    if (who === 'mook' || who === 'both') {
      this.state.mookEnergy = Math.min(100, this.state.mookEnergy + gain);
    }
    if (who === 'mush' || who === 'both') {
      this.state.mushEnergy = Math.min(100, this.state.mushEnergy + gain);
    }
    this._save();
    this._emit();
  }

  setBuildingStyle({ floorId, trimId, skylightId, addDecor = false } = {}) {
    if (floorId) this.state.floorStyleId = floorId;
    if (trimId) this.state.trimStyleId = trimId;
    if (skylightId) this.state.skylightStyleId = skylightId;
    if (addDecor) this.state.decorCount = Math.min(6, (this.state.decorCount || 0) + 1);
    this._save();
    this._emit();
    return this.getState();
  }

  adjustMood(who, delta, activity = null) {
    if (who === 'mook' || who === 'both') {
      this.state.mookMood = Math.max(15, Math.min(100, Math.round(this.state.mookMood + delta)));
      if (activity) this.state.mookActivity = activity;
    }
    if (who === 'mush' || who === 'both') {
      this.state.mushMood = Math.max(15, Math.min(100, Math.round(this.state.mushMood + delta)));
      if (activity) this.state.mushActivity = activity;
    }
    this._save();
    this._emit();
  }

  setActivity(who, activity) {
    if (who === 'mook' || who === 'both') this.state.mookActivity = activity;
    if (who === 'mush' || who === 'both') this.state.mushActivity = activity;
    this._emit();
  }

  setWallColor(colorObj) {
    if (!colorObj) return;
    this.state.wallColorId = colorObj.id;
    this._save();
    this._emit();
  }

  pickNextWallColor() {
    const curIdx = MOOK_WALL_PALETTE.findIndex((c) => c.id === this.state.wallColorId);
    const nextIdx = (curIdx + 1 + Math.floor(Math.random() * (MOOK_WALL_PALETTE.length - 1))) % MOOK_WALL_PALETTE.length;
    const chosen = MOOK_WALL_PALETTE[nextIdx];
    this.setWallColor(chosen);
    return chosen;
  }

  recordHaloWin(winner) {
    if (winner === 'mook') this.state.haloWinsMook += 1;
    if (winner === 'mush') this.state.haloWinsMush += 1;
    this._save();
    this._emit();
  }

  /**
   * Gentle boredom decay + cozy Cabin recharge & mood warmth + companionship comfort!
   */
  tick(dt, mookInCabin = false, mushInCabin = false, together = false) {
    this._boredomAccum += dt;
    if (this._boredomAccum >= 3.0) {
      const elapsed = this._boredomAccum;
      this._boredomAccum = 0;
      let changed = false;

      // Resting in their Cozy Cabin recharges Energy quickly AND warms up their Mood!
      if (mookInCabin) {
        if (this.state.mookEnergy < 100) {
          this.state.mookEnergy = Math.min(100, this.state.mookEnergy + Math.round(elapsed * 5.2));
          changed = true;
        }
        if (this.state.mookMood < 94) {
          this.state.mookMood = Math.min(94, this.state.mookMood + 1);
          changed = true;
        }
      }
      if (mushInCabin) {
        if (this.state.mushEnergy < 100) {
          this.state.mushEnergy = Math.min(100, this.state.mushEnergy + Math.round(elapsed * 5.2));
          changed = true;
        }
        if (this.state.mushMood < 94) {
          this.state.mushMood = Math.min(94, this.state.mushMood + 1);
          changed = true;
        }
      }

      // Gentle passive catch-your-breath energy recovery (~+1 every 9s) so they never feel chronically drained
      this._breatherTick = (this._breatherTick || 0) + 1;
      if (this._breatherTick >= 3) {
        this._breatherTick = 0;
        if (!mookInCabin && this.state.mookEnergy < 86) {
          this.state.mookEnergy = Math.min(86, this.state.mookEnergy + 1);
          changed = true;
        }
        if (!mushInCabin && this.state.mushEnergy < 88) {
          this.state.mushEnergy = Math.min(88, this.state.mushEnergy + 1);
          changed = true;
        }
      }

      // Gentle boredom decay: slower when Mook & Mush are together, paused while relaxing in their Cabin!
      this._boredomTick = (this._boredomTick || 0) + 1;
      const decayPeriod = together ? 8 : 5;
      if (this._boredomTick >= decayPeriod) {
        this._boredomTick = 0;
        if (!mookInCabin && this.state.mookMood > 42) {
          this.state.mookMood = Math.max(42, this.state.mookMood - 1);
          changed = true;
        }
        if (!mushInCabin && this.state.mushMood > 46) {
          this.state.mushMood = Math.max(46, this.state.mushMood - 1);
          changed = true;
        }
      }

      if (changed) {
        this._save();
        this._emit();
      }
    }
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

