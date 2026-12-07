/**
 * src/mush-brain-splats.js
 * Mush's Living 3D GEO_SPLAT Mycelial Brain — Physically Mounted Inside Mush's Mushroom Cap!
 *
 * Mirrors Mook's neural architecture with Mush's own fungal-tactician anatomy:
 *  - 6 Cortical Lobes (Spore-Sense, Banter-Broca, HALO Tactician, Lore Cap, First-Mate Empathy, Hop Motor)
 *  - 4 Functional Motor Outputs (Play HALO, Help/Teach Mook, Ground Mook, Explore Gallery)
 *  - Persistent Grown Memories + HALO Tactical Learning Weights + Knowledge Archive
 *    so Mush actually plays real-time HALO against Mook, learns from matches, answers Mook's
 *    "not in memory yet" knowledge quests, and drives his own flour-sack body!
 */

import * as THREE from 'three';
import { rememberInBrowser, sightFromFovea } from './brain-experiences.js';
import { SplatStudioCortex } from './studio-cortex.js';

const MUSH_BRAIN_STORAGE_KEY = 'mook_museum_v01_mushbrain_v1';
export const MAX_MUSH_NODES = 28;
export const MUSH_CAP_CENTER = [0, 0.8584, 0];
const MUSH_CAP_MAX_R = 0.172;

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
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

export const MUSH_CORE_LOBES = [
  {
    id: 'spore-sense',
    name: 'Spore-Sense Cap (Visual & Room Awareness)',
    shortName: 'SPORE V1',
    regionTag: 'CAP SENSORY',
    color: '#52e078',
    synCode: 4,
    pos: [0.0, 0.032, -0.095],
    radius: 0.034,
    summary: 'Reads gallery vibes, spots Mook drifting chartreuse, and watches cards hit the HALO table.',
  },
  {
    id: 'banter-broca',
    name: 'Banter-Broca (First-Mate Voice & Dry Wit)',
    shortName: 'BANTER',
    regionTag: 'SPEECH',
    color: '#00e5ff',
    synCode: 0,
    pos: [-0.072, 0.018, 0.062],
    radius: 0.034,
    summary: 'Generates Mush’s inner thoughts, deadpan commentary, and helpful answers for Mook.',
  },
  {
    id: 'halo-tactician',
    name: 'HALO Tactician (Queen Bloom Spore Strategy)',
    shortName: 'HALO AI',
    regionTag: 'STRATEGY',
    color: '#3b79e0',
    synCode: 2,
    pos: [0.068, 0.036, 0.058],
    radius: 0.036,
    summary: 'Evaluates HALO hands, counters Mook’s rushes with Queen Bloom defense, and learns from every match.',
  },
  {
    id: 'lore-cap',
    name: 'Lore Cap (Dwarf, Cards & Museum Archive)',
    shortName: 'LORE CAP',
    regionTag: 'MEMORY',
    color: '#f2c230',
    synCode: 3,
    pos: [0.0, 0.068, -0.012],
    radius: 0.035,
    summary: 'Stores SYN number-color facts, Council lore, museum room layouts, and HALO card synergies.',
  },
  {
    id: 'first-mate',
    name: 'First-Mate Core (Crew Bonding & Grounding)',
    shortName: 'EMPATHY',
    regionTag: 'LIMBIC',
    color: '#ff6b8b',
    synCode: 7,
    pos: [-0.058, -0.032, -0.024],
    radius: 0.032,
    summary: 'Keeps Mook terrestrial, tracks crew morale, and celebrates visitors and finished art.',
  },
  {
    id: 'hop-motor',
    name: 'Hop-Motor Cortex (Flour-Sack Locomotion)',
    shortName: 'HOP MOTOR',
    regionTag: 'MOTOR',
    color: '#c76bff',
    synCode: 6,
    pos: [0.058, -0.032, -0.024],
    radius: 0.032,
    summary: 'Drives Mush’s squash-and-stretch hops, table posture, and spin celebrations directly from splat firing.',
  },
];

export const MUSH_MOTOR_NEURONS = [
  { id: 'mush-halo', name: 'Motor: Play HALO', shortName: 'HALO', icon: '🃏', color: '#3b79e0', pos: [0.088, 0.072, 0.028], parents: ['halo-tactician', 'hop-motor'] },
  { id: 'mush-teach', name: 'Motor: Answer Mook', shortName: 'TEACH', icon: '📚', color: '#f2c230', pos: [-0.028, 0.095, 0.025], parents: ['lore-cap', 'banter-broca'] },
  { id: 'mush-cheer', name: 'Motor: Ground Mook', shortName: 'CHEER', icon: '🍄', color: '#ff6b8b', pos: [-0.084, 0.068, -0.018], parents: ['first-mate', 'banter-broca'] },
  { id: 'mush-roam', name: 'Motor: Explore Cap', shortName: 'ROAM', icon: '🧭', color: '#52e078', pos: [0.032, 0.092, -0.056], parents: ['spore-sense', 'hop-motor'] },
];

const MUSH_SEEDED_MEMORIES = [
  { id: 'mm-bloom', title: 'Queen Bloom Spore Deck', detail: 'Defensive HALO combos beat reckless rushes every time.', parentLobeId: 'halo-tactician', color: '#3b79e0', synCode: 2, strength: 1.2 },
  { id: 'mm-mook', title: 'Keep Mook Terrestrial', detail: 'Spot Mook’s serious face early and hand him water or a HALO deck.', parentLobeId: 'first-mate', color: '#ff6b8b', synCode: 7, strength: 1.2 },
  { id: 'mm-syn', title: 'SYN Color Key (0–9)', detail: '0 cyan, 1 red, 2 blue, 3 yellow, 4 green, 5 orange, 6 purple, 7 pink, 8 white, 9 black.', parentLobeId: 'lore-cap', color: '#f2c230', synCode: 3, strength: 1.25 },
  { id: 'mm-doors', title: 'Museum Side Doors', detail: 'Side doors connect Geometry Hall, Character Tokens, Matrix Wall, Episode Wing, and the Cabin trail.', parentLobeId: 'spore-sense', color: '#52e078', synCode: 4, strength: 1.1 },
];

const MUSH_CANON_ANSWERS = [
  { match: /\b(0|zero)\b.*\bcolor|color.*\b(0|zero)\b/i, fact: '0 is cyan', answer: '0 is Cyan — neutral standby in the SYN key!' },
  { match: /\b(1|one)\b.*\bcolor|color.*\b(1|one)\b/i, fact: '1 is red', answer: '1 is Red — alert and mutation!' },
  { match: /\b(2|two)\b.*\bcolor|color.*\b(2|two)\b/i, fact: '2 is blue', answer: '2 is Blue — spatial geometry and Lo’s waymarker hue!' },
  { match: /\b(3|three)\b.*\bcolor|color.*\b(3|three)\b/i, fact: '3 is yellow', answer: '3 is Yellow — caution and gold energy!' },
  { match: /\b(4|four)\b.*\bcolor|color.*\b(4|four)\b/i, fact: '4 is green', answer: '4 is Green — validated and stable!' },
  { match: /\b(5|five)\b.*\bcolor|color.*\b(5|five)\b/i, fact: '5 is orange', answer: '5 is Orange — maintenance and stewardship!' },
  { match: /\b(6|six)\b.*\bcolor|color.*\b(6|six)\b/i, fact: '6 is purple', answer: '6 is Purple — emergent mutation and synthesis!' },
  { match: /\b(7|seven)\b.*\bcolor|color.*\b(7|seven)\b/i, fact: '7 is pink', answer: '7 is Pink — harmonic synthesis!' },
  { match: /\b(8|eight)\b.*\bcolor|color.*\b(8|eight)\b/i, fact: '8 is white', answer: '8 is White — canon lock!' },
  { match: /\b(9|nine)\b.*\bcolor|color.*\b(9|nine)\b/i, fact: '9 is black', answer: '9 is Black — archival void!' },
  { match: /\bside\s+doors?\b|\bbehind\s+the\s+doors?\b/i, fact: 'Side doors link all museum wings', answer: 'The side doors open between Geometry Hall, Character Tokens, Emergent Matrix, the North Episode Wing, and the woodland path to our Cabin!' },
  { match: /\bkip\b/i, fact: 'Kip runs the Bench Light deck', answer: 'Kip is the Faulty Tolerance workshop lantern-maker — runs the Bench Light HALO deck!' },
  { match: /\blo\b/i, fact: 'Lo is blue and runs Waymarks', answer: 'Lo is the Faulty Tolerance waymarker — blue is Lo’s color, and their deck is Waymarks!' },
  { match: /\bqueen\s+bloom\b/i, fact: 'Queen Bloom is Mush’s HALO commander', answer: 'Queen Bloom is my favorite commander — high defense spore wall that flips games late!' },
  { match: /\bseven\s+planets\b/i, fact: 'Seven Planets is the hanging mobile', answer: 'Seven Planets is the spinning Calder-style planetary mobile hanging right under Gallery 2’s dome!' },
];

const DEFAULT_MUSH_HALO = {
  wins: 0,
  losses: 0,
  draws: 0,
  matchesPlayed: 0,
  aggressionW: 0.92,
  defenseW: 1.18,
  econW: 1.10,
  cardWeights: {},
  lastLesson: 'Opening with Queen Bloom defensive spore control.',
};

function createMushBrainMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uRevealBoost: { value: 0.0 },
      uInnerVoice: { value: 0.0 },
      uNodeAct: { value: new Float32Array(MAX_MUSH_NODES).fill(0.28) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aNodeIdx;
      attribute float aKind;
      attribute float aPhase;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uRevealBoost;
      uniform float uInnerVoice;
      uniform float uNodeAct[${MAX_MUSH_NODES}];

      varying vec3 vColor;
      varying float vGlow;
      varying float vKind;

      void main() {
        int idx = int(clamp(aNodeIdx + 0.5, 0.0, float(${MAX_MUSH_NODES} - 1)));
        float act = uNodeAct[idx];
        float voiceBoost = (idx == 1 ? uInnerVoice * 0.5 : 0.0);

        vec3 pos = position;
        float pulse = sin(uTime * (2.6 + act * 2.2) + aPhase) * 0.004 * (0.5 + act);
        pos += normalize(pos + vec3(0.0001)) * pulse;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float dist = max(0.32, -mvPosition.z);

        float scaleBoost = 1.0 + act * 0.45 + voiceBoost * 0.3 + uRevealBoost * 0.25;
        gl_PointSize = clamp((aSize * scaleBoost * uPixelRatio * 480.0) / dist, 1.6, 22.0);
        vColor = aColor;
        vGlow = clamp(act + voiceBoost, 0.12, 1.4);
        vKind = aKind;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vGlow;
      varying float vKind;
      void main() {
        vec2 c = 2.0 * gl_PointCoord - 1.0;
        float r2 = dot(c, c);
        if (r2 > 1.0) discard;
        float core = exp(-r2 * 2.6);
        float alpha = (vKind > 0.5 ? 0.58 : 0.92) * (1.0 - r2 * 0.72);
        vec3 col = vColor * (0.72 + vGlow * 0.55) + vec3(0.18) * core * vGlow;
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

export class MushHeadBrain {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'MushMycelialBrainSplats';
    this.group.position.set(MUSH_CAP_CENTER[0], MUSH_CAP_CENTER[1], MUSH_CAP_CENTER[2]);

    this.listeners = new Set();
    this.state = this._load();
    this.experiences = rememberInBrowser('mush', this.state.memories);
    this.studioCortex = new SplatStudioCortex('mush', this);
    this.experiences.save();
    this.nodeActivations = new Float32Array(MAX_MUSH_NODES).fill(0.28);
    this.innerVoiceText = 'Keeping an eye on Mook and shuffling my Queen Bloom deck...';
    this.innerVoiceSource = 'MUSH · BANTER STANDBY';
    this.innerVoiceTimer = 0;
    this.isSleeping = false;
    this.lastDream = '';
    this.innerVoicePulse = 0;
    this.activeNodeId = 'spore-sense';
    this.splatCount = 0;
    this.synapseCount = 0;
    this._nodeIndexMap = new Map();
    this.pointsMesh = null;
    this.material = createMushBrainMaterial();
    this._bodyMotorState = { hopEnergy: 0.35, tacticalFocus: 0.3, empathyGlow: 0.4, banterPulse: 0.2 };

    this.rebuildSplats();
  }

  _load() {
    try {
      const raw = localStorage.getItem(MUSH_BRAIN_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          return {
            memories: Array.isArray(p.memories) && p.memories.length ? p.memories.slice(-18) : MUSH_SEEDED_MEMORIES.map((m) => ({ ...m })),
            haloStats: {
              ...DEFAULT_MUSH_HALO,
              ...(p.haloStats || {}),
              cardWeights: { ...(p.haloStats?.cardWeights || {}) },
            },
            questsAnswered: Number(p.questsAnswered || 0),
            lastActiveNote: p.lastActiveNote || 'Mycelial Splat Brain active inside Mush’s cap.',
          };
        }
      }
    } catch {
      // ignore
    }
    return {
      memories: MUSH_SEEDED_MEMORIES.map((m) => ({ ...m })),
      haloStats: { ...DEFAULT_MUSH_HALO, cardWeights: {} },
      questsAnswered: 0,
      lastActiveNote: 'Mycelial Splat Brain active inside Mush’s cap.',
    };
  }

  _save() {
    try {
      localStorage.setItem(MUSH_BRAIN_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) fn(snap);
  }

  getAllNodes() {
    const idxOf = (id) => this._nodeIndexMap.get(id);
    const actOf = (id) => {
      const i = idxOf(id);
      return i !== undefined ? this.nodeActivations[i] : 0.25;
    };
    return [
      ...MUSH_CORE_LOBES.map((l) => ({ ...l, title: l.name, detail: l.summary, isCore: true, layer: 'core', activation: actOf(l.id) })),
      ...MUSH_MOTOR_NEURONS.map((m) => ({ ...m, title: m.name, detail: `Mush motor neuron (${m.shortName})`, isCore: false, layer: 'motor', activation: actOf(m.id) })),
      ...(this.state.memories || []).map((m) => ({ ...m, shortName: m.title.slice(0, 14).toUpperCase(), isCore: false, layer: 'memory', activation: actOf(m.id) })),
    ];
  }

  rebuildSplats() {
    if (this.pointsMesh) {
      this.group.remove(this.pointsMesh);
      this.pointsMesh.geometry.dispose();
    }
    this._nodeIndexMap.clear();
    const positions = [];
    const colors = [];
    const sizes = [];
    const nodeIndices = [];
    const kinds = [];
    const phases = [];
    const pushPt = (x, y, z, col, sz, nIdx, kind, ph) => {
      positions.push(x, y, z);
      colors.push(col.r, col.g, col.b);
      sizes.push(sz);
      nodeIndices.push(nIdx);
      kinds.push(kind);
      phases.push(ph);
    };

    const rand = mulberry32(8088);
    const nodePositions = [];
    const addCluster = (id, pos, r, hex, count, idx) => {
      this._nodeIndexMap.set(id, idx);
      nodePositions[idx] = pos;
      const col = new THREE.Color(hex);
      for (let i = 0; i < count; i++) {
        const u = rand() * Math.PI * 2;
        const v = Math.acos(2 * rand() - 1);
        const rad = r * Math.cbrt(rand());
        pushPt(
          pos[0] + rad * Math.sin(v) * Math.cos(u),
          pos[1] + rad * Math.cos(v),
          pos[2] + rad * Math.sin(v) * Math.sin(u),
          col,
          0.018 + rand() * 0.012,
          idx,
          0,
          rand() * Math.PI * 2
        );
      }
    };

    let idx = 0;
    for (const l of MUSH_CORE_LOBES) addCluster(l.id, l.pos, l.radius, l.color, 130, idx++);
    for (const m of MUSH_MOTOR_NEURONS) addCluster(m.id, m.pos, 0.022, m.color, 65, idx++);

    const maxMems = MAX_MUSH_NODES - idx;
    const mems = (this.state.memories || []).slice(-maxMems);
    mems.forEach((m, mi) => {
      const ang = (mi / Math.max(1, mems.length)) * Math.PI * 2 + 0.35;
      const rRing = 0.088 + (mi % 2) * 0.036;
      const pos = [
        clamp(Math.cos(ang) * rRing, -MUSH_CAP_MAX_R, MUSH_CAP_MAX_R),
        clamp(-0.045 + ((mi % 3) * 0.042), -0.09, 0.09),
        clamp(Math.sin(ang) * rRing, -MUSH_CAP_MAX_R, MUSH_CAP_MAX_R),
      ];
      addCluster(m.id, pos, 0.019, m.color || '#52e078', 52, idx++);
    });

    // Mycelial filament tracts connecting lobes -> motors -> memories
    let tracts = 0;
    const addTract = (aIdx, bIdx, hex) => {
      const pa = nodePositions[aIdx];
      const pb = nodePositions[bIdx];
      if (!pa || !pb) return;
      const col = new THREE.Color(hex);
      const steps = 14;
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        const arc = Math.sin(t * Math.PI) * 0.022;
        pushPt(
          pa[0] + (pb[0] - pa[0]) * t,
          pa[1] + (pb[1] - pa[1]) * t + arc,
          pa[2] + (pb[2] - pa[2]) * t,
          col,
          0.011,
          aIdx,
          1,
          t * 6.28
        );
      }
      tracts += 1;
    };

    for (let i = 0; i < MUSH_CORE_LOBES.length; i++) {
      addTract(i, (i + 1) % MUSH_CORE_LOBES.length, MUSH_CORE_LOBES[i].color);
    }
    for (const m of MUSH_MOTOR_NEURONS) {
      const mi = this._nodeIndexMap.get(m.id);
      for (const p of m.parents) {
        const pi = this._nodeIndexMap.get(p);
        if (pi !== undefined && mi !== undefined) addTract(pi, mi, m.color);
      }
    }
    for (const mem of mems) {
      const mi = this._nodeIndexMap.get(mem.id);
      const pi = this._nodeIndexMap.get(mem.parentLobeId || 'lore-cap');
      if (pi !== undefined && mi !== undefined) addTract(pi, mi, mem.color || '#52e078');
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    geo.setAttribute('aNodeIdx', new THREE.Float32BufferAttribute(nodeIndices, 1));
    geo.setAttribute('aKind', new THREE.Float32BufferAttribute(kinds, 1));
    geo.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));

    this.pointsMesh = new THREE.Points(geo, this.material);
    this.pointsMesh.frustumCulled = false;
    this.group.add(this.pointsMesh);
    this.splatCount = positions.length / 3;
    this.synapseCount = tracts;
  }

  fireNode(nodeId, intensity = 1.15, thought = null) {
    const idx = this._nodeIndexMap.get(nodeId);
    if (idx !== undefined) {
      this.nodeActivations[idx] = clamp(Math.max(this.nodeActivations[idx], intensity), 0.15, 1.35);
      this.activeNodeId = nodeId;
    }
    if (thought) {
      this.triggerInnerVoice(thought, `MUSH · ${String(nodeId).toUpperCase()}`, 6.5);
    }
    this._emit();
  }

  triggerInnerVoice(text, sourceTag = 'MUSH · MYCELIAL VOICE', duration = 6.5) {
    this.innerVoiceText = text;
    this.innerVoiceSource = sourceTag;
    this.innerVoiceTimer = Math.max(this.innerVoiceTimer, duration);
    this.innerVoicePulse = 1.0;
    const bi = this._nodeIndexMap.get('banter-broca');
    if (bi !== undefined) this.nodeActivations[bi] = Math.max(this.nodeActivations[bi], 1.25);
    this.state.lastActiveNote = text;
    this._emit();
  }

  buildMemory({ title, detail = '', parentLobeId = 'lore-cap', color = '#52e078', synCode = 4 }) {
    const clean = String(title || '').trim().slice(0, 40);
    if (!clean) return null;
    const existing = this.state.memories.find((m) => m.title.toLowerCase() === clean.toLowerCase());
    if (existing) {
      existing.strength = Math.min(2.0, (existing.strength || 1) + 0.2);
      if (detail) existing.detail = detail;
      this._save();
      this.fireNode(existing.id, 1.2);
      return existing;
    }
    const node = {
      id: `mm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 4)}`,
      title: clean,
      detail: detail || `Stored inside Mush’s cap.`,
      parentLobeId,
      color,
      synCode,
      strength: 1.0,
    };
    this.state.memories.push(node);
    if (this.state.memories.length > 18) this.state.memories = this.state.memories.slice(-18);
    this._save();
    this.rebuildSplats();
    this.fireNode(node.id, 1.25);
    return node;
  }

  /**
   * Answers Mook's knowledge quest directly from Mush's Lore Cap Splat Brain!
   */
  answerMookQuestion(queryText = '') {
    const q = String(queryText || '').trim();
    if (!q) return null;
    for (const item of MUSH_CANON_ANSWERS) {
      if (item.match.test(q)) {
        this.state.questsAnswered = (this.state.questsAnswered || 0) + 1;
        this.fireNode('lore-cap', 1.3);
        this.fireNode('mush-teach', 1.25);
        this.triggerInnerVoice(`Mook asked "${q.slice(0, 36)}" — pulling "${item.fact}" from my Lore Cap!`, 'MUSH · LORE CAP → MOOK', 7.0);
        this._save();
        return { fact: item.fact, answer: item.answer, source: 'mush-brain' };
      }
    }
    const qLow = q.toLowerCase();
    const memHit = (this.state.memories || []).find(
      (m) => m.title.toLowerCase().includes(qLow) || qLow.includes(m.title.toLowerCase())
    );
    if (memHit) {
      this.state.questsAnswered = (this.state.questsAnswered || 0) + 1;
      this.fireNode('lore-cap', 1.25);
      this.fireNode('mush-teach', 1.2);
      this._save();
      return { fact: memHit.title, answer: memHit.detail, source: 'mush-brain' };
    }
    return null;
  }

  getHaloStats() {
    return {
      ...DEFAULT_MUSH_HALO,
      ...(this.state.haloStats || {}),
      cardWeights: { ...(this.state.haloStats?.cardWeights || {}) },
    };
  }

  learnFromHaloMatch({ won = false, drew = false, opponent = 'Mook', playedCards = [], stancesUsed = {}, summary = '' } = {}) {
    if (!this.state.haloStats) this.state.haloStats = { ...DEFAULT_MUSH_HALO, cardWeights: {} };
    const h = this.state.haloStats;
    h.matchesPlayed = (h.matchesPlayed || 0) + 1;
    if (won) h.wins = (h.wins || 0) + 1;
    else if (drew) h.draws = (h.draws || 0) + 1;
    else h.losses = (h.losses || 0) + 1;

    const sign = won ? 1 : drew ? 0.2 : -0.75;
    const atkN = stancesUsed.attack || 0;
    const defN = stancesUsed.fortify || 0;
    const ecoN = stancesUsed.econ || 0;
    if (defN >= atkN && defN >= ecoN) h.defenseW = clamp(Number(((h.defenseW || 1.18) + 0.08 * sign).toFixed(2)), 0.55, 1.85);
    else if (atkN >= ecoN) h.aggressionW = clamp(Number(((h.aggressionW || 0.92) + 0.08 * sign).toFixed(2)), 0.55, 1.85);
    else h.econW = clamp(Number(((h.econW || 1.1) + 0.08 * sign).toFixed(2)), 0.55, 1.85);

    if (!h.cardWeights) h.cardWeights = {};
    for (const c of playedCards.slice(-6)) {
      if (!c?.id) continue;
      const prev = h.cardWeights[c.id] ?? 1.0;
      h.cardWeights[c.id] = clamp(Number((prev + (won ? 0.14 : -0.07)).toFixed(2)), 0.45, 2.0);
    }

    h.lastLesson = won
      ? `Spore-walled ${opponent} (${h.wins}W-${h.losses}L)! ${summary || 'Queen Bloom patience paid off.'}`
      : `${opponent} cracked my defense (${h.wins}W-${h.losses}L) — adapting my mycelial counter-strat!`;

    this.fireNode('halo-tactician', 1.32);
    this.fireNode('mush-halo', 1.25);
    this.triggerInnerVoice(h.lastLesson, 'MUSH · HALO TACTICIAN', 7.2);
    if (won && playedCards[0]?.name) {
      this.buildMemory({
        title: `HALO Counter: ${playedCards[0].name}`.slice(0, 36),
        detail: `Beat ${opponent} with ${playedCards[0].name} (DEF ${h.defenseW} / ATK ${h.aggressionW}).`,
        parentLobeId: 'halo-tactician',
        color: '#3b79e0',
        synCode: 2,
      });
    }
    this._save();
    this._emit();
    return this.getHaloStats();
  }

  setSleeping(sleeping) {
    this.isSleeping = Boolean(sleeping);
    this._emit();
  }

  /**
   * Mush's Mycelial Sleep Consolidation: prunes noisy transient spore memories,
   * gently stabilizes Queen Bloom HALO weights, and produces a cozy Mush dream!
   */
  consolidateDream() {
    let pruned = 0;
    const mems = Array.isArray(this.state.memories) ? this.state.memories : [];
    const seen = new Set();
    const clean = [];
    for (const m of mems) {
      if (!m?.title) continue;
      const k = m.title.toLowerCase();
      if (seen.has(k)) {
        pruned += 1;
        continue;
      }
      seen.add(k);
      clean.push(m);
    }
    if (clean.length > 14) {
      pruned += clean.length - 14;
      this.state.memories = clean.slice(-14);
    } else {
      this.state.memories = clean;
    }

    const h = this.state.haloStats || DEFAULT_MUSH_HALO;
    h.defenseW = clamp(Number((h.defenseW + (1.16 - h.defenseW) * 0.1).toFixed(2)), 0.55, 1.85);
    h.econW = clamp(Number((h.econW + (1.10 - h.econW) * 0.1).toFixed(2)), 0.55, 1.85);
    this.state.haloStats = h;

    const dreams = [
      'I dreamed Queen Bloom built a mushroom fort out of toasted Pop-Tarts and swept all 3 HALO lanes.',
      'Had a super cozy dream about giant glowing mycelium bridges connecting every room of the museum.',
      'I dreamed our cabin teapot floated in zero-G around Furud pouring endless chamomile tea.',
      'Dreamed Tortimer challenged us to a 7-planet HALO match on a giant sunlit leaf — and nobody lost a ring.',
    ];
    const mushDream = dreams[Math.floor(Math.random() * dreams.length)];
    this.lastDream = mushDream;
    this.rebuildSplats();
    this.triggerInnerVoice(`Mycelial REM nap complete: "${mushDream}"`, 'MUSH · REM DREAM', 6.5);
    this._save();
    this._emit();
    return { mushDream, pruned };
  }

  exportPersistentState() {
    return {
      memories: (this.state.memories || []).slice(-18),
      haloStats: this.state.haloStats || DEFAULT_MUSH_HALO,
      questsAnswered: this.state.questsAnswered || 0,
    };
  }

  mergePersistentState(remote) {
    if (!remote || typeof remote !== 'object') return false;
    let changed = false;
    if (Array.isArray(remote.memories)) {
      const have = new Set((this.state.memories || []).map((m) => m.title.toLowerCase()));
      for (const m of remote.memories) {
        if (m?.title && !have.has(m.title.toLowerCase())) {
          this.state.memories.push(m);
          have.add(m.title.toLowerCase());
          changed = true;
        }
      }
      if (this.state.memories.length > 18) this.state.memories = this.state.memories.slice(-18);
    }
    if (remote.haloStats && (remote.haloStats.matchesPlayed || 0) > (this.state.haloStats?.matchesPlayed || 0)) {
      this.state.haloStats = { ...DEFAULT_MUSH_HALO, ...remote.haloStats };
      changed = true;
    }
    if (changed) {
      this._save();
      this.rebuildSplats();
      this._emit();
    }
    return changed;
  }

  getNodeActivation(id) {
    return this.nodeActivations[this._nodeIndexMap.get(id)] ?? 0;
  }

  getBodyMotorState() {
    return { ...this._bodyMotorState };
  }

  updateRetinalImage(grid, fovea, sceneMeta = null) {
    const sight = sightFromFovea(fovea);
    this.retinalInput = { grid: new Float32Array(grid), sight };
    if (!sight) return;
    const index = this._nodeIndexMap.get('spore-sense');
    const visualSignal = (0.46 + Math.min(0.56, (fovea.retinaPct ?? 0) / 70 + (sight.edgeComplexity ?? 0) * 0.25))
      * (sceneMeta?.attentionGain ?? 1);
    this.nodeActivations[index] = Math.max(this.nodeActivations[index] ?? 0, visualSignal);
  }

  rememberVisualOutcome(before, after, extra = {}) {
    if (!before?.id || before.id !== after?.id) return null;
    const sight = sightFromFovea(before);
    const visibilityGain = after.fullyFramed ? Math.max(0, after.retinaPct - before.retinaPct) : 0;
    const entry = this.experiences.log.remember({ sight, action: 'study', outcome: Math.min(1, visibilityGain / 40), ...extra });
    this.experiences.save();
    this.fireNode('spore-sense', 1.22);
    return entry;
  }

  getSnapshot() {
    const all = this.getAllNodes();
    const active = all.find((n) => n.id === this.activeNodeId) || all[0];
    return {
      splatCount: this.splatCount,
      synapseCount: this.synapseCount,
      totalNodes: all.length,
      coreCount: MUSH_CORE_LOBES.length,
      motorCount: MUSH_MOTOR_NEURONS.length,
      memoryCount: (this.state.memories || []).length,
      activeNodeId: this.activeNodeId,
      activeNodeName: active?.title || 'Spore-Sense Cap',
      activeNodeColor: active?.color || '#52e078',
      innerVoiceActive: this.innerVoiceTimer > 0,
      innerVoiceText: this.innerVoiceText,
      innerVoiceSource: this.innerVoiceTimer > 0 ? this.innerVoiceSource : 'MUSH · BANTER STANDBY',
      haloStats: this.getHaloStats(),
      questsAnswered: this.state.questsAnswered || 0,
      isSleeping: this.isSleeping,
      lastDream: this.lastDream,
      bodyMotorState: this.getBodyMotorState(),
      nodes: all,
      motors: all.filter((n) => n.layer === 'motor'),
    };
  }

  update(dt, elapsedTime, revealAmount = 0) {
    // Smooth biological decay (slow restful spore-delta waves while Mush is sleeping!)
    for (let i = 0; i < MAX_MUSH_NODES; i++) {
      const base = this.isSleeping
        ? 0.12 + Math.sin(elapsedTime * 0.85 + i * 0.7) * 0.10
        : 0.26 + Math.sin(elapsedTime * 1.4 + i * 0.9) * 0.08;
      this.nodeActivations[i] += (base - this.nodeActivations[i]) * Math.min(1, dt * 0.55);
    }
    if (this.innerVoiceTimer > 0) {
      this.innerVoiceTimer = Math.max(0, this.innerVoiceTimer - dt);
      const t = this.innerVoiceTimer > 0.5 ? 1.0 : this.innerVoiceTimer / 0.5;
      this.innerVoicePulse += (t - this.innerVoicePulse) * Math.min(1, dt * 6);
    } else {
      this.innerVoicePulse += (0 - this.innerVoicePulse) * Math.min(1, dt * 3);
    }

    this._bodyMotorState = {
      hopEnergy: clamp(this.nodeActivations[5] * 0.8 + this.nodeActivations[9] * 0.4, 0.2, 1.0),
      tacticalFocus: clamp(this.nodeActivations[2] * 0.9 + this.nodeActivations[6] * 0.35, 0.15, 1.0),
      empathyGlow: clamp(this.nodeActivations[4] * 0.95, 0.15, 1.0),
      banterPulse: clamp(this.innerVoicePulse * 0.7 + this.nodeActivations[1] * 0.45, 0.1, 1.0),
    };

    this.group.rotation.y = Math.sin(elapsedTime * 0.55) * 0.18;
    const u = this.material.uniforms;
    u.uTime.value = elapsedTime;
    u.uRevealBoost.value = revealAmount;
    u.uInnerVoice.value = this.innerVoicePulse;
    u.uNodeAct.value.set(this.nodeActivations);
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

