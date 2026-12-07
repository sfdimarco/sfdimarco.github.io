/**
 * src/builder.js
 * Procedural & Autonomous .geo Handle Synthesizer for Mook.
 *
 * Generates compact, valid .geo Handle documents ({ id, seed, solids, limbs })
 * from either:
 *  - Natural-language prompts ("Build a brass telescope", "Build a denim robot")
 *  - Live Temporal Weight Matrix state (when Mook builds autonomously on his own)
 *  - Optional LLM-authored .geo handle JSON (sanitized & bounded)
 *
 * Zero polygon meshes are ever created — everything flows through GEO_SPLAT.
 */

import { ALIEN_PALETTE, getPaletteEntry } from './curator.js';
import { SHAPE } from './geosplat.js';
import { composeSplatConstruction } from './splat-study.js';
import { applyArtistColorPrecision } from './art-cortex.js';

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLOR_KEYWORDS = [
  { re: /\b(cyan|aqua|teal)\b/i, code: 0, hex: '#00FFFF' },
  { re: /\b(red|crimson|ruby|scarlet)\b/i, code: 1, hex: '#FF0000' },
  { re: /\b(blue|cobalt|indigo|denim|jeans)\b/i, code: 2, hex: '#2E5BE6' },
  { re: /\b(yellow|gold|brass|amber|sun)\b/i, code: 3, hex: '#E8B93A' },
  { re: /\b(green|emerald|moss|forest|jade)\b/i, code: 4, hex: '#00FF00' },
  { re: /\b(orange|copper|rust|flame)\b/i, code: 5, hex: '#FF8000' },
  { re: /\b(purple|violet|cosmic|nebula|matrix)\b/i, code: 6, hex: '#8000FF' },
  { re: /\b(pink|magenta|rose|coral)\b/i, code: 7, hex: '#FF69B4' },
  { re: /\b(white|ivory|pearl|silver|bone)\b/i, code: 8, hex: '#FFFFFF' },
  { re: /\b(black|void|obsidian|shadow|dark)\b/i, code: 9, hex: '#1C1924' },
];

function extractColorsAndStyle(promptText, fallbackStateCode, rand) {
  const matched = [];
  for (const ck of COLOR_KEYWORDS) {
    if (ck.re.test(promptText)) {
      matched.push(ck);
    }
  }
  const primary = matched[0] || {
    code: fallbackStateCode,
    hex: getPaletteEntry(fallbackStateCode).hex,
  };
  const secondaryCode = (primary.code + 2 + Math.floor(rand() * 4)) % 8;
  const secondary = matched[1] || {
    code: secondaryCode,
    hex: getPaletteEntry(secondaryCode).hex,
  };
  const denim = /\b(denim|jeans|cloth|woven)\b/i.test(promptText) ? 1 : 0;
  return { primary, secondary, denim };
}

function detectArchetype(promptText, rand) {
  const p = promptText.toLowerCase();
  if (/\b(statue|bust|figure|guardian|hero|angel|dancer|thinker|sculpt|monument|person|character|knight|muse)\b/.test(p)) return 'statue';
  if (/\b(owl|bird|eagle|duck|swan|phoenix|wing|crow|raven)\b/.test(p)) return 'bird';
  if (/\b(telescope|lens|spyglass|scope|optics)\b/.test(p)) return 'telescope';
  if (/\b(robot|bot|mech|android|golem|automaton)\b/.test(p)) return 'robot';
  if (/\b(tree|plant|bonsai|flower|fern|coral)\b/.test(p)) return 'tree';
  if (/\b(mushroom|shroom|fungi|toadstool|spore)\b/.test(p)) return 'mushroom';
  if (/\b(cat|fox|wolf|dog|creature|pet|critter|beast|dragon)\b/.test(p)) return 'creature';
  if (/\b(tower|spire|obelisk|arch|house|castle|cloister|temple)\b/.test(p)) return 'tower';
  if (/\b(planet|saturn|orb|moon|star|galaxy|orrery|astrolabe)\b/.test(p)) return 'orrery';
  if (/\b(jellyfish|squid|octopus|lantern|bell|lamp)\b/.test(p)) return 'lantern';
  if (/\b(crystal|prism|totem|artifact|relic|machine|node)\b/.test(p)) return 'totem';

  const pool = ['statue', 'bird', 'totem', 'orrery', 'robot', 'lantern', 'tower', 'creature', 'tree', 'telescope'];
  return pool[Math.floor(rand() * pool.length)];
}

/**
 * Generates a complete .geo Handle document for a given archetype + colors.
 */
function buildArchetypeHandle(id, seed, archetype, col1, col2, denim, rand, craftPlan = null) {
  const solids = [];
  const limbs = [];

  if (archetype === 'statue') {
    // Expressive sculpted museum statue: carved plinth base, draped torso, sculpted head, raised creative arms & halo ring
    solids.push(
      { pos: [0, 0.14, 0], size: [0.34, 0.12, 0.34], shape: SHAPE.BOX, col: '#e8e0d2', col2: '#d8cdbc', fine: 1.3 },
      { pos: [0, 0.62, 0], size: [0.24, 0.38, 0.20], shape: SHAPE.BELL, col: col1, col2: col2, denim, fine: 1.6 },
      { pos: [0, 1.16, 0.02], size: [0.19, 0.21, 0.19], shape: SHAPE.BALL, col: col2, col2: col1, fine: 1.8 },
      { pos: [-0.07, 1.19, 0.18], size: [0.042, 0.042, 0.02], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.8 },
      { pos: [0.07, 1.19, 0.18], size: [0.042, 0.042, 0.02], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.8 },
      { pos: [-0.07, 1.19, 0.20], size: [0.016, 0.016, 0.012], shape: SHAPE.BALL, col: '#1c1a21', col2: '#1c1a21', noink: true, fine: 1.8 },
      { pos: [0.07, 1.19, 0.20], size: [0.016, 0.016, 0.012], shape: SHAPE.BALL, col: '#1c1a21', col2: '#1c1a21', noink: true, fine: 1.8 },
      // Sculpted crown / halo ring behind head
      { pos: [0, 1.24, -0.06], size: [0.22, 0.22, 0.22], rot: [Math.PI / 2, 0, 0], shape: SHAPE.RING, col: '#e8c531', col2: col1, fine: 1.1 }
    );
    limbs.push(
      { points: [[-0.22, 0.88, 0], [-0.40, 1.06, 0.14], [-0.30, 1.30, 0.22]], rads: [0.055, 0.046, 0.036], col: col1, fine: 1.4 },
      { points: [[0.22, 0.88, 0], [0.40, 0.72, 0.14], [0.34, 0.96, 0.24]], rads: [0.055, 0.046, 0.036], col: col2, fine: 1.4 }
    );
  } else if (archetype === 'bird') {
    // Sculpted owl / bird statue with spread wings & pointed beak
    solids.push(
      { pos: [0, 0.12, 0], size: [0.30, 0.10, 0.30], shape: SHAPE.CYL, col: '#e8e0d2', col2: '#d8cdbc', fine: 1.2 },
      { pos: [0, 0.56, 0], size: [0.24, 0.34, 0.22], shape: SHAPE.BALL, col: col1, col2: col2, fine: 1.6 },
      { pos: [0, 0.96, 0.04], size: [0.18, 0.17, 0.18], shape: SHAPE.BALL, col: col2, col2: col1, fine: 1.8 },
      { pos: [-0.07, 1.00, 0.19], size: [0.05, 0.05, 0.02], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.8 },
      { pos: [0.07, 1.00, 0.19], size: [0.05, 0.05, 0.02], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.8 },
      { pos: [-0.07, 1.00, 0.21], size: [0.02, 0.02, 0.012], shape: SHAPE.BALL, col: '#1c1a21', col2: '#1c1a21', noink: true, fine: 1.8 },
      { pos: [0.07, 1.00, 0.21], size: [0.02, 0.02, 0.012], shape: SHAPE.BALL, col: '#1c1a21', col2: '#1c1a21', noink: true, fine: 1.8 }
    );
    limbs.push(
      // Pointed beak
      { points: [[0, 0.94, 0.20], [0, 0.89, 0.33]], rads: [0.036, 0.010], col: '#e8c531', fine: 1.6 },
      // Spread sculpted wings
      { points: [[-0.22, 0.66, 0], [-0.46, 0.82, -0.06], [-0.56, 0.58, -0.10]], rads: [0.07, 0.06, 0.035], col: col1, fine: 1.5 },
      { points: [[0.22, 0.66, 0], [0.46, 0.82, -0.06], [0.56, 0.58, -0.10]], rads: [0.07, 0.06, 0.035], col: col2, fine: 1.5 }
    );
  } else if (archetype === 'telescope') {
    // Brass optical tube + lens rings + tripod legs
    solids.push(
      { pos: [0, 0.92, 0], size: [0.14, 0.48, 0.14], rot: [1.15, 0, 0], shape: SHAPE.CYL, col: col1, col2: '#C89B54', fine: 1.2 },
      { pos: [0, 1.06, 0.36], size: [0.16, 0.08, 0.16], rot: [1.15, 0, 0], shape: SHAPE.CYL, col: '#E8C23A', col2: col1, fine: 1.3 },
      { pos: [0, 1.10, 0.44], size: [0.14, 0.02, 0.14], rot: [1.15, 0, 0], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFFFF', noink: true, fine: 1.5 },
      { pos: [0, 0.72, 0], size: [0.10, 0.10, 0.10], shape: SHAPE.BALL, col: '#2A3142', col2: '#2A3142', fine: 1.0 }
    );
    // Tripod limbs
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      limbs.push({
        points: [[0, 0.72, 0], [Math.cos(a) * 0.38, 0.05, Math.sin(a) * 0.38]],
        rad: 0.032,
        col: '#3B4252',
      });
    }
  } else if (archetype === 'robot') {
    solids.push(
      { pos: [0, 0.62, 0], size: [0.28, 0.30, 0.22], shape: SHAPE.BOX, col: col1, col2: col2, denim, fine: 1.1 },
      { pos: [0, 1.06, 0], size: [0.22, 0.18, 0.20], shape: SHAPE.BOX, col: col2, col2: col1, fine: 1.2 },
      { pos: [-0.08, 1.08, 0.21], size: [0.045, 0.045, 0.03], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFF00', noink: true, fine: 1.4 },
      { pos: [0.08, 1.08, 0.21], size: [0.045, 0.045, 0.03], shape: SHAPE.BALL, col: '#00FFFF', col2: '#FFFF00', noink: true, fine: 1.4 },
      { pos: [0, 0.66, 0.23], size: [0.10, 0.08, 0.02], shape: SHAPE.BOX, col: '#FFFF00', col2: '#00FFFF', noink: true, fine: 1.2 }
    );
    limbs.push(
      { points: [[-0.28, 0.78, 0], [-0.46, 0.56, 0.14], [-0.40, 0.34, 0.24]], rad: 0.045, col: col1, denim },
      { points: [[0.28, 0.78, 0], [0.46, 0.56, 0.14], [0.40, 0.34, 0.24]], rad: 0.045, col: col2, denim },
      { points: [[-0.12, 0.34, 0], [-0.14, 0.04, 0]], rad: 0.055, col: '#2E5BE6', denim: 1 },
      { points: [[0.12, 0.34, 0], [0.14, 0.04, 0]], rad: 0.055, col: '#2E5BE6', denim: 1 },
      { points: [[0, 1.24, 0], [0, 1.48, 0]], rad: 0.02, col: '#FFFF00' }
    );
  } else if (archetype === 'tree') {
    // Organic branching limbs + canopy splat balls
    limbs.push(
      { points: [[0, 0.04, 0], [0.04, 0.45, 0.02], [-0.02, 0.86, 0]], rad: 0.08, col: '#7A5230' },
      { points: [[0, 0.62, 0], [-0.32, 0.96, 0.14]], rad: 0.045, col: '#7A5230' },
      { points: [[0, 0.68, 0], [0.34, 1.02, -0.12]], rad: 0.045, col: '#7A5230' },
      { points: [[0, 0.75, 0], [0.06, 1.12, 0.28]], rad: 0.04, col: '#7A5230' }
    );
    solids.push(
      { pos: [0, 1.14, 0], size: [0.44, 0.30, 0.44], shape: SHAPE.BALL, col: col1, col2: col2, fine: 1.1 },
      { pos: [-0.34, 0.98, 0.14], size: [0.28, 0.22, 0.28], shape: SHAPE.BALL, col: col2, col2: col1, fine: 1.0 },
      { pos: [0.34, 1.02, -0.12], size: [0.26, 0.20, 0.26], shape: SHAPE.BALL, col: col1, col2: col2, fine: 1.0 }
    );
  } else if (archetype === 'mushroom') {
    solids.push(
      { pos: [0, 0.36, 0], size: [0.20, 0.34, 0.20], shape: SHAPE.BELL, col: '#F3F0EA', col2: '#E2DDD5', fine: 1.1 },
      { pos: [0, 0.84, 0], size: [0.54, 0.32, 0.54], shape: SHAPE.BALL, col: col1, col2: col2, fine: 1.25 },
      { pos: [0, 0.70, 0], size: [0.48, 0.16, 0.48], shape: SHAPE.DISH, col: '#F3F0EA', col2: col2, fine: 0.8 }
    );
  } else if (archetype === 'creature') {
    solids.push(
      { pos: [0, 0.42, 0], size: [0.26, 0.24, 0.34], shape: SHAPE.BALL, col: col1, col2: col2, denim, fine: 1.1 },
      { pos: [0, 0.82, 0.16], size: [0.24, 0.22, 0.24], shape: SHAPE.BALL, col: col2, col2: col1, fine: 1.2 },
      { pos: [-0.15, 1.06, 0.14], size: [0.08, 0.13, 0.08], rot: [0, 0, 0.25], shape: SHAPE.BELL, col: col1, col2: col2, fine: 1.0 },
      { pos: [0.15, 1.06, 0.14], size: [0.08, 0.13, 0.08], rot: [0, 0, -0.25], shape: SHAPE.BELL, col: col2, col2: col1, fine: 1.0 },
      { pos: [-0.09, 0.86, 0.36], size: [0.045, 0.045, 0.04], shape: SHAPE.BALL, col: '#FFFF00', col2: '#FFFF00', noink: true, fine: 1.4 },
      { pos: [0.09, 0.86, 0.36], size: [0.045, 0.045, 0.04], shape: SHAPE.BALL, col: '#FFFF00', col2: '#FFFF00', noink: true, fine: 1.4 }
    );
    limbs.push(
      { points: [[-0.14, 0.26, 0.16], [-0.16, 0.04, 0.18]], rad: 0.045, col: col1 },
      { points: [[0.14, 0.26, 0.16], [0.16, 0.04, 0.18]], rad: 0.045, col: col1 },
      { points: [[-0.14, 0.26, -0.16], [-0.16, 0.04, -0.18]], rad: 0.045, col: col2 },
      { points: [[0.14, 0.26, -0.16], [0.16, 0.04, -0.18]], rad: 0.045, col: col2 },
      { points: [[0, 0.44, -0.32], [0.18, 0.66, -0.48], [0.04, 0.88, -0.40]], rad: 0.038, col: col1 }
    );
  } else if (archetype === 'tower') {
    solids.push(
      { pos: [0, 0.26, 0], size: [0.42, 0.24, 0.42], shape: SHAPE.BOX, col: col1, col2: col2, fine: 0.95 },
      { pos: [0, 0.68, 0], size: [0.30, 0.26, 0.30], shape: SHAPE.CYL, col: col2, col2: col1, fine: 1.05 },
      { pos: [0, 1.12, 0], size: [0.22, 0.24, 0.22], shape: SHAPE.BELL, col: col1, col2: '#FFFFFF', fine: 1.15 },
      { pos: [0, 1.42, 0], size: [0.10, 0.10, 0.10], shape: SHAPE.BALL, col: '#FFFF00', col2: '#00FFFF', noink: true, fine: 1.3 }
    );
    limbs.push(
      { points: [[-0.40, 0.06, -0.40], [-0.40, 0.56, -0.40]], rad: 0.03, col: col2 },
      { points: [[0.40, 0.06, 0.40], [0.40, 0.56, 0.40]], rad: 0.03, col: col2 }
    );
  } else if (archetype === 'orrery') {
    solids.push(
      { pos: [0, 0.82, 0], size: [0.30, 0.30, 0.30], shape: SHAPE.BALL, col: col1, col2: col2, fine: 1.2 },
      { pos: [0, 0.82, 0], size: [0.26, 0.26, 0.26], rot: [0.42, 0.2, 0.25], shape: SHAPE.RING, col: col2, col2: '#FFFFFF', fine: 0.9 },
      { pos: [0, 0.82, 0], size: [0.20, 0.20, 0.20], rot: [-0.55, 0.7, 0.1], shape: SHAPE.RING, col: '#FFFF00', col2: col1, fine: 0.8 },
      { pos: [0.44, 0.96, 0.12], size: [0.10, 0.10, 0.10], shape: SHAPE.BALL, col: '#00FFFF', col2: col2, fine: 1.2 }
    );
    limbs.push({ points: [[0, 0.04, 0], [0, 0.52, 0]], rad: 0.035, col: '#C89B54' });
  } else if (archetype === 'lantern') {
    solids.push(
      { pos: [0, 0.96, 0], size: [0.42, 0.30, 0.42], shape: SHAPE.BELL, col: col1, col2: col2, fine: 1.15 },
      { pos: [0, 0.84, 0], size: [0.24, 0.20, 0.24], shape: SHAPE.BALL, col: '#FFFF00', col2: col2, noink: true, fine: 1.2 }
    );
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const r = 0.22;
      limbs.push({
        points: [
          [Math.cos(a) * r, 0.76, Math.sin(a) * r],
          [Math.cos(a + 0.3) * (r * 1.2), 0.44, Math.sin(a + 0.3) * (r * 1.2)],
          [Math.cos(a - 0.2) * (r * 0.9), 0.12, Math.sin(a - 0.2) * (r * 0.9)],
        ],
        rad: 0.028,
        col: i % 2 === 0 ? col1 : col2,
      });
    }
  } else {
    // Procedural Geometric Totem / Sculpture
    const count = 3 + Math.floor(rand() * 2);
    const shapePool = [SHAPE.BALL, SHAPE.BOX, SHAPE.CYL, SHAPE.BELL, SHAPE.DISH, SHAPE.RING];
    let y = 0.24;
    for (let i = 0; i < count; i++) {
      const sh = shapePool[Math.floor(rand() * shapePool.length)];
      const r = 0.34 - i * 0.05 + rand() * 0.08;
      const h = 0.18 + rand() * 0.14;
      solids.push({
        pos: [(rand() - 0.5) * 0.1, y, (rand() - 0.5) * 0.1],
        size: [r, h, r],
        rot: [rand() * 0.4, rand() * 1.5, rand() * 0.4],
        shape: sh,
        col: i % 2 === 0 ? col1 : col2,
        col2: i % 2 === 0 ? col2 : col1,
        denim,
        fine: 1.0,
      });
      y += h * 1.45;
    }
    limbs.push({
      points: [[-0.36, 0.22, 0], [0, y * 0.65, 0.22], [0.36, 0.22, 0]],
      rad: 0.032,
      col: col2,
    });
  }

  // Skill-driven sculptural evolution driven by Mook's unified Splat Brain Art Mastery!
  // (Identical learning curve to Painting: proportionControl tightens symmetry/scale,
  //  formComplexity adds articulated detail & finer splat resolution!)
  if (craftPlan) {
    const bm = craftPlan.brainMastery || null;
    const lv = bm?.artLevel ?? craftPlan.sculptLevel ?? 1;
    const propCtrl = bm?.proportionControl ?? Math.min(0.92, 0.28 + lv * 0.07);
    const formComp = bm?.formComplexity ?? Math.min(0.92, 0.25 + lv * 0.07);
    const fineBoost = 0.85 + formComp * 1.15;
    const jitterScale = (1 - propCtrl) * 0.14;
    for (const s of solids) {
      s.fine = Math.min(2.2, (s.fine || 1.0) * fineBoost);
      if (jitterScale > 0.025 && Array.isArray(s.size)) {
        s.size = s.size.map((v) => Math.max(0.03, Number((v * (1 + (rand() - 0.5) * jitterScale)).toFixed(3))));
      }
    }
    if (lv >= 2 && archetype !== 'statue' && archetype !== 'bird') {
      solids.unshift({ pos: [0, 0.08, 0], size: [0.34, 0.08, 0.34], shape: SHAPE.CYL, col: '#e8e0d2', col2: '#d8cdbc', fine: 1.3 });
    }
    if (formComp >= 0.42 && (craftPlan.ornamentation || 0.3) > 0.32) {
      solids.push({
        pos: [0, 1.15, 0],
        size: [0.26, 0.26, 0.26],
        rot: [0.55 + (craftPlan.asymmetry || 0) * 0.4, 0.3, 0.2],
        shape: SHAPE.RING,
        col: '#e8c531',
        col2: col2,
        fine: 1.2 + formComp * 0.4,
      });
    }
    if (formComp >= 0.62 || lv >= 6) {
      solids.push({
        pos: [0.42, 1.24, 0.14],
        size: [0.09, 0.09, 0.09],
        shape: SHAPE.BALL,
        col: '#f2c230',
        col2: col1,
        noink: true,
        fine: 1.5,
      });
      limbs.push({
        points: [[-0.44, 0.28, -0.18], [0, 1.48, -0.22], [0.44, 0.28, 0.18]],
        rads: [0.022, 0.032, 0.022],
        col: '#c29563',
        fine: 1.3,
      });
    }
  }

  return { id, seed, solids, limbs };
}

/**
 * Builds an OBSERVATIONAL 3D .geo Handle directly from Mook's real eye-sampled visualConcept
 * (aspectRatio, topMass/midMass/botMass, symmetry, paletteHexes & unified Splat Brain Art Mastery)
 * so Sculpting learns from Mook's eyes in the EXACT SAME WAY as Painting!
 */
function buildObservationalHandle(id, seed, vc, brainMastery, rand) {
  const colorAcc = brainMastery?.colorAccuracy ?? 0.35;
  const propCtrl = brainMastery?.proportionControl ?? 0.32;
  const formComp = brainMastery?.formComplexity ?? 0.30;
  const compBal = brainMastery?.compositionBalance ?? 0.32;

  const rawCols = (vc?.paletteHexes || []).length >= 2
    ? vc.paletteHexes
    : ['#c93c45', '#2f9fbc', '#f2c230', '#8a4bd6'];
  const c1 = applyArtistColorPrecision(rawCols[0], colorAcc, rand);
  const c2 = applyArtistColorPrecision(rawCols[1] || rawCols[0], colorAcc, rand);
  const c3 = applyArtistColorPrecision(rawCols[2] || rawCols[1] || '#f2c230', colorAcc, rand);

  const aspectErr = (1 - propCtrl) * (rand() - 0.5) * 0.36;
  const obsAspect = Math.max(0.42, Math.min(1.55, (vc?.aspectRatio || 0.85) + aspectErr));
  const totalH = Math.max(0.88, Math.min(1.42, 1.22 / Math.sqrt(obsAspect)));
  const baseW = Math.max(0.18, Math.min(0.46, totalH * obsAspect * 0.34));
  const topM = vc?.topMass ?? 0.33;
  const midM = vc?.midMass ?? 0.34;
  const botM = vc?.botMass ?? 0.33;
  const asym = (1 - (vc?.symmetry ?? 0.78)) * 0.22;
  const fine = 0.9 + formComp * 1.1;

  const solids = [];
  const limbs = [];

  // Stepped museum plinth when balance/mastery grows
  if (compBal >= 0.34) {
    solids.push({ pos: [0, 0.08, 0], size: [baseW * 1.18, 0.08, baseW * 1.12], shape: SHAPE.BOX, col: '#ece3d4', col2: '#d9cebc', fine: 1.25 });
  }

  // Three articulated structural mass zones sculpted straight from Mook's real eye mass profile!
  const yBot = 0.16 + totalH * 0.18;
  const yMid = 0.16 + totalH * 0.52;
  const yTop = 0.16 + totalH * 0.84;
  const rBot = Math.max(0.14, baseW * (0.72 + botM * 0.95));
  const rMid = Math.max(0.12, baseW * (0.66 + midM * 0.95));
  const rTop = Math.max(0.11, baseW * (0.64 + topM * 1.02));

  const botShape = obsAspect > 1.1 ? SHAPE.BOX : SHAPE.CYL;
  const midShape = (vc?.edgeComplexity || 0.35) > 0.52 ? SHAPE.BOX : SHAPE.BELL;
  const topShape = topM > 0.36 ? SHAPE.BALL : SHAPE.DISH;

  solids.push(
    { pos: [asym * 0.3, yBot, 0], size: [rBot, totalH * 0.18, rBot * 0.92], shape: botShape, col: c2, col2: c1, fine },
    { pos: [-asym * 0.4, yMid, 0], size: [rMid, totalH * 0.21, rMid * 0.9], shape: midShape, col: c1, col2: c2, fine: fine * 1.08 },
    { pos: [asym * 0.5, yTop, 0.02], size: [rTop, totalH * 0.18, rTop * 0.94], shape: topShape, col: c3, col2: c1, fine: fine * 1.12 }
  );

  // Articulated structural details & expressive limbs unlocked continuously as formComplexity climbs!
  if (formComp >= 0.34) {
    limbs.push(
      { points: [[-rMid * 0.9, yMid + 0.06, 0], [-rMid * 1.45, yMid + 0.18, 0.12]], rads: [0.048, 0.028], col: c1, fine },
      { points: [[rMid * 0.9, yMid + 0.06, 0], [rMid * 1.45, yMid + 0.14 + asym, 0.12]], rads: [0.048, 0.028], col: c2, fine }
    );
  }
  if (formComp >= 0.48) {
    // Secondary sculptural accents / focal crest sampled from the upper eye patch!
    solids.push(
      { pos: [0, yTop + totalH * 0.14, -0.04], size: [rTop * 1.15, rTop * 1.15, rTop * 1.15], rot: [Math.PI / 2.2, asym, 0], shape: SHAPE.RING, col: c3, col2: '#e8c531', fine: fine * 1.05 }
    );
  }
  if (formComp >= 0.62) {
    limbs.push(
      { points: [[-rBot * 0.9, yBot, -0.1], [0, yTop + 0.22, -0.14], [rBot * 0.9, yBot, 0.1]], rads: [0.022, 0.032, 0.022], col: '#c29563', fine: 1.3 }
    );
  }

  return { id, seed, solids, limbs };
}

/**
 * Sanitizes an LLM-provided or imported .geo handle JSON so it is always bounded and safe.
 */
export function sanitizeGeoHandle(raw, id) {
  const solids = Array.isArray(raw?.solids)
    ? raw.solids.slice(0, 16).map((s) => ({
        pos: Array.isArray(s.pos) && s.pos.length === 3 ? s.pos.map((n) => Math.max(-1.2, Math.min(1.6, Number(n) || 0))) : [0, 0.7, 0],
        size: Array.isArray(s.size) && s.size.length === 3 ? s.size.map((n) => Math.max(0.03, Math.min(0.7, Number(n) || 0.2))) : [0.25, 0.25, 0.25],
        rot: Array.isArray(s.rot) && s.rot.length === 3 ? s.rot.map((n) => Number(n) || 0) : [0, 0, 0],
        shape: Number.isInteger(s.shape) && s.shape >= 0 && s.shape <= 5 ? s.shape : SHAPE.BALL,
        col: typeof s.col === 'string' ? s.col : '#00FFFF',
        col2: typeof s.col2 === 'string' ? s.col2 : (typeof s.col === 'string' ? s.col : '#8000FF'),
        fine: Math.max(0.4, Math.min(2.0, Number(s.fine) || 1.0)),
        noink: Boolean(s.noink),
        denim: s.denim ? 1 : 0,
      }))
    : [];

  const limbs = Array.isArray(raw?.limbs)
    ? raw.limbs.slice(0, 12).map((l) => ({
        points: Array.isArray(l.points)
          ? l.points.slice(0, 8).map((p) =>
              Array.isArray(p) && p.length === 3
                ? p.map((n) => Math.max(-1.2, Math.min(1.8, Number(n) || 0)))
                : [0, 0.5, 0]
            )
          : [[0, 0.1, 0], [0, 0.9, 0]],
        rad: Math.max(0.015, Math.min(0.12, Number(l.rad) || 0.04)),
        col: typeof l.col === 'string' ? l.col : '#00FFFF',
        col2: typeof l.col2 === 'string' ? l.col2 : undefined,
        denim: l.denim ? 1 : 0,
        noink: Boolean(l.noink),
      }))
    : [];

  return {
    id,
    seed: Number(raw?.seed) || hashString(id),
    solids,
    limbs,
  };
}

/**
 * Synthesizes a new exhibit + .geo Handle from a natural-language prompt.
 */
export function synthesizeGeoExhibit(promptText, { stateCode = 6, galleryId = null, craftPlan = null } = {}) {
  const cleanName = promptText
    .replace(/^(a|an|the|new|some)\s+/i, '')
    .trim()
    .replace(/\b(\w+)(\s+\1)+\b/gi, '$1')
    .replace(/\b\w/g, (c) => c.toUpperCase()) || 'Emergent Geo Study';

  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 22) || 'geo';
  const id = `mook-${slug}-${Date.now().toString(36).slice(-4)}`;
  const seed = hashString(id + cleanName);
  const rand = mulberry32(seed);

  const { primary, secondary, denim } = extractColorsAndStyle(promptText, stateCode, rand);
  const vc = craftPlan?.visualConcept || null;
  const bm = craftPlan?.brainMastery || null;
  const hasRealVisual = Boolean(vc && (craftPlan?.fromSight || vc.isSculpture || vc.source === 'brain-engram') && vc.paletteHexes?.length >= 2);
  const explicitArchetype = /\b(statue|bust|guardian|owl|bird|telescope|robot|tree|mushroom|cat|fox|dog|dragon|tower|planet|orrery|lantern)\b/i.test(promptText);
  const archetype = hasRealVisual && !explicitArchetype ? 'observational' : detectArchetype(promptText, rand);
  const col1Hex = hasRealVisual ? applyArtistColorPrecision(vc.paletteHexes[0], bm?.colorAccuracy ?? 0.35, rand) : primary.hex;
  const col2Hex = hasRealVisual ? applyArtistColorPrecision(vc.paletteHexes[1] || vc.paletteHexes[0], bm?.colorAccuracy ?? 0.35, rand) : secondary.hex;
  const construction = craftPlan?.splatConstruction;
  const handle = construction
    ? composeSplatConstruction({ id, seed, observation: vc, form: construction })
    : archetype === 'observational'
      ? buildObservationalHandle(id, seed, vc, bm, rand)
      : buildArchetypeHandle(id, seed, archetype, col1Hex, col2Hex, denim, rand, craftPlan);

  const defaultGallery =
    galleryId ||
    (archetype === 'creature' || archetype === 'robot' || archetype === 'mushroom'
      ? 'gallery-2'
      : archetype === 'orrery' || archetype === 'lantern'
        ? 'gallery-3'
        : 'gallery-1');

  return {
    id,
    name: cleanName,
    galleryId: defaultGallery,
    stateCode: primary.code,
    baseStateCode: primary.code,
    locked: false,
    kind: 'mook-built',
    builtByMook: true,
    archetype,
    geoHandle: handle,
    notes: `Built live by Mook (${construction ? `${construction} splat construction` : `${archetype} archetype`}, ${handle.solids.length} solids + ${handle.limbs.length} limbs → GEO_SPLAT).`,
  };
}

const AUTONOMOUS_NOUNS = [
  'Brass Telescope',
  'Cosmic Orrery',
  'Denim Automaton',
  'Spore Lantern',
  'Cloister Spire',
  'Prism Totem',
  'Signal Critter',
  'Morton Bonsai',
  'Harmonic Bell',
  'Synesthetic Golem',
];

/**
 * Autonomous Self-Build: Mook reads the live Temporal Weight Matrix energy & dominant state,
 * picks a theme that fits the current gallery resonance, and builds a new .geo handle on his own.
 */
export function synthesizeAutonomousExhibit(matrix, cycleNumber = 1) {
  const galleries = ['gallery-1', 'gallery-2', 'gallery-3'];
  let bestGallery = 'gallery-3';
  let bestMod = { energy: 0, stateCode: 6 };

  for (const gid of galleries) {
    const mod = matrix ? matrix.getGalleryModulation(gid) : { energy: 0.5, stateCode: 6 };
    if (mod.energy >= bestMod.energy) {
      bestMod = mod;
      bestGallery = gid;
    }
  }

  const pal = ALIEN_PALETTE[bestMod.stateCode] || ALIEN_PALETTE[6];
  const noun = AUTONOMOUS_NOUNS[(cycleNumber + bestMod.stateCode) % AUTONOMOUS_NOUNS.length];
  const prompt = `${pal.name} ${noun}`;

  const built = synthesizeGeoExhibit(prompt, {
    stateCode: pal.code,
    galleryId: bestGallery,
  });
  built.notes = `Autonomously built by Mook on Cycle #${cycleNumber} from [${pal.code}] ${pal.name} matrix resonance (${built.geoHandle.solids.length} solids, ${built.geoHandle.limbs.length} limbs).`;
  return built;
}
