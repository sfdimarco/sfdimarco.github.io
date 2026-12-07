/**
 * src/mook-brain-splats.js
 * Mook's Functional Human-Analog 3D GEO_SPLAT Brain — Physically Mounted Inside His Head.
 *
 * Anatomically modeled after a real human brain (mapped to Mook's split red/teal skull):
 *  - Layer 1 (0..7):  8 Real Human Cortical & Subcortical Regions:
 *      0. wernicke    (Left Temporal  — Auditory Language Comprehension & Semantic Parsing)
 *      1. broca       (Left Frontal   — Inner Voice / Phonological Loop & Speech Production)
 *      2. pfc         (Prefrontal     — Working Memory, Executive Deliberation & Planning)
 *      3. visual-v1   (Occipital/Par. — Live 3D Gaze & Spatial Geometry)
 *      4. atelier-r   (Right Assoc.   — Creativity, Art, Color & Helical Mind Noodles)
 *      5. amygdala    (Limbic/Insula  — Emotion, Chartreuse Stress & Crew Bonding)
 *      6. hippocampus (Deep Midline   — Episodic Memory Consolidation & Retrieval + Mom's Brooch Core)
 *      7. thalamus    (Deep Relay     — Sensory Gating, Energy & Homeostasis)
 *  - Layer 2 (8..15): 8 Functional Motor Strip Outputs (PAINT, SCULPT, FIX UP, RENOVATE, TALK, HALO, REST, GROW)
 *  - Layer 3 (16..47): Persistent Grown Episodic Memories & Learned Concepts wired to Hippocampus + Cortex
 *
 * Real White-Matter Splat Tracts:
 *  - Arcuate Fasciculus (curved superhighway from Wernicke -> Broca lighting up during Inner Voice & Speech!)
 *  - Corpus Callosum (arched inter-hemispheric bridge between Left Language/Logic & Right Art/Emotion!)
 *  - Live 48-neuron GPU activation vector + uInnerVoice shader pulse on Broca's Area & Arcuate Fasciculus!
 */

import * as THREE from 'three';
import { rememberInBrowser, sightFromFovea } from './brain-experiences.js';
import { SplatStudioCortex } from './studio-cortex.js';

const HEAD_BRAIN_STORAGE_KEY = 'mook_museum_v01_headbrain_v3';
const MEMORY_VAULT_STORAGE_KEY = 'mook_museum_v01_memory_vault_v1';
const VISITOR_LIKES_STORAGE_KEY = 'mook_museum_v01_my_art_likes_v1';
export const MAX_BRAIN_NODES = 48;

const PROTECTED_MEMORY_SOURCES = new Set([
  'taught-fact',
  'chat',
  'visitor',
  'quest',
  'art-coaching',
  'viewer-like',
  'viewer-critique',
  'halo-lesson',
  'shared-archive',
  'self-check',
  'user',
  'question-art',
  'dream',
]);

const DEFAULT_HALO_STATS = {
  wins: 0,
  losses: 0,
  draws: 0,
  matchesPlayed: 0,
  aggressionW: 1.0,
  defenseW: 1.0,
  econW: 1.0,
  cardWeights: {},
  lastLesson: '',
};

const VISITOR_NON_NAMES = new Set([
  'here', 'back', 'good', 'fine', 'okay', 'ok', 'happy', 'tired', 'sad', 'bored', 'busy',
  'curious', 'ready', 'going', 'looking', 'playing', 'trying', 'just', 'not', 'very', 'really',
  'so', 'the', 'a', 'an', 'your', 'my', 'friend', 'visitor', 'someone', 'anyone', 'nobody',
  'mook', 'mush', 'finley', 'rose', 'tortimer', 'bronconius', 'barbarossa', 'kip', 'lo',
]);

// Exact local center of Mook's head sphere inside headPivot (castbo_mook.py M2 scaled by S=1.85)
export const HEAD_CENTER = [0, 0.26825, 0];
const CRANIUM_MAX_R = 0.184;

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

function hashString(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Anatomical Human Brain Regions (Left = -X [Mook's Red side], Right = +X [Mook's Teal side], Front = +Z, Back = -Z)
export const CORE_BRAIN_LOBES = [
  {
    id: 'wernicke',
    name: "Wernicke's Area (Comprehension)",
    shortName: 'WERNICKE',
    regionTag: 'L-TEMPORAL',
    layer: 'core',
    synCode: 0,
    color: '#00e5ff',
    pos: [-0.105, -0.018, -0.025],
    radius: 0.036,
    summary: 'Parses visitor words, meaning, tone, and spreads semantic activation into Hippocampus & PFC.',
  },
  {
    id: 'broca',
    name: "Broca's Area (Inner Voice & Speech)",
    shortName: 'BROCA VOICE',
    regionTag: 'L-FRONTAL',
    layer: 'core',
    synCode: 1,
    color: '#ff3b5c',
    pos: [-0.098, 0.028, 0.072],
    radius: 0.038,
    summary: 'The voice center of Mook’s brain: runs his live internal monologue (phonological loop) and composes chat speech.',
  },
  {
    id: 'pfc',
    name: 'Prefrontal Cortex (Executive & WM)',
    shortName: 'PREFRONTAL',
    regionTag: 'FRONTAL',
    layer: 'core',
    synCode: 2,
    color: '#3482ff',
    pos: [-0.012, 0.072, 0.106],
    radius: 0.04,
    summary: 'Holds Mook’s live Working Memory (5–7 concepts), weighs museum goals, and deliberates before acting.',
  },
  {
    id: 'visual-v1',
    name: 'Visual & Parietal Cortex (Live Gaze)',
    shortName: 'VISUAL V1',
    regionTag: 'OCCIPITAL',
    layer: 'core',
    synCode: 4,
    color: '#00f5a0',
    pos: [0.055, 0.028, -0.108],
    radius: 0.036,
    summary: 'Processes live 3D eye gaze, Dwarf orbital spatial geometry (.55 eccentricity), and museum upkeep alerts.',
  },
  {
    id: 'atelier-r',
    name: 'Right Association (Atelier & Noodles)',
    shortName: 'ATELIER-R',
    regionTag: 'R-PARIETAL',
    layer: 'core',
    synCode: 5,
    color: '#ff9824',
    pos: [0.102, 0.042, 0.036],
    radius: 0.038,
    summary: 'Creative synthesis, red/teal brushwork, GEO_SPLAT silhouettes, komorebi light, and helical mind noodles.',
  },
  {
    id: 'amygdala',
    name: 'Limbic / Amygdala (Emotion & Crew)',
    shortName: 'LIMBIC',
    regionTag: 'R-LIMBIC',
    layer: 'core',
    synCode: 7,
    color: '#ff69b4',
    pos: [0.072, -0.052, 0.045],
    radius: 0.036,
    summary: 'Feels chartreuse stress, joy, camaraderie with Mush/Finley/Rose, and emotional valence of every chat.',
  },
  {
    id: 'hippocampus',
    name: 'Hippocampus (Episodic Memory & Brooch)',
    shortName: 'HIPPOCAMPUS',
    regionTag: 'DEEP CORE',
    layer: 'core',
    synCode: 6,
    color: '#c76bff',
    pos: [0.0, -0.012, 0.012],
    radius: 0.04,
    summary: "Indexes episodic memories & Mom's silver rectilinear-infinitas brooch; consolidates chats & art into splats.",
  },
  {
    id: 'thalamus',
    name: 'Thalamus (Sensory Relay & Energy)',
    shortName: 'THALAMUS',
    regionTag: 'DIENCEPHALON',
    layer: 'core',
    synCode: 3,
    color: '#ffd43b',
    pos: [0.0, -0.072, -0.022],
    radius: 0.033,
    summary: 'Relays all sensory channels to cortex and monitors energy fatigue, HALO excitement, and Cabin rest signals.',
  },
];

// Layer 2: 8 Functional Motor Strip Output Neurons arching across Mook's dorsal motor strip
export const MOTOR_BRAIN_NEURONS = [
  {
    id: 'act-paint',
    name: 'Motor: Paint & Hang',
    shortName: 'PAINT',
    icon: '🎨',
    layer: 'motor',
    synCode: 5,
    color: '#ffaa2b',
    pos: [0.078, 0.112, -0.018],
    radius: 0.026,
    parents: ['atelier-r', 'pfc'],
    summary: 'Paints a live stroke-by-stroke canvas from active Hippocampal memory & hangs it on bare gallery walls.',
  },
  {
    id: 'act-sculpt',
    name: 'Motor: Sculpt & Place',
    shortName: 'SCULPT',
    icon: '🗿',
    layer: 'motor',
    synCode: 6,
    color: '#ff4769',
    pos: [0.036, 0.128, -0.048],
    radius: 0.026,
    parents: ['atelier-r', 'visual-v1'],
    summary: 'Sculpts a 3D GEO_SPLAT statue on the turntable & carries it onto an open gallery pedestal.',
  },
  {
    id: 'act-fix',
    name: 'Motor: Fix Up Museum',
    shortName: 'FIX UP',
    icon: '🔧',
    layer: 'motor',
    synCode: 4,
    color: '#00f5a0',
    pos: [-0.036, 0.128, -0.048],
    radius: 0.027,
    parents: ['visual-v1', 'pfc'],
    summary: 'Walks to dusty pedestals, dim fixtures, or bare corners to clean, polish, calibrate & earn points.',
  },
  {
    id: 'act-renovate',
    name: 'Motor: Renovate & Expand',
    shortName: 'RENOVATE',
    icon: '🏛',
    layer: 'motor',
    synCode: 2,
    color: '#38b6ff',
    pos: [-0.078, 0.112, -0.018],
    radius: 0.026,
    parents: ['pfc', 'atelier-r'],
    summary: 'Upgrades museum floors, trim, skylights, seating, plants, or constructs brand-new Expansion Wings.',
  },
  {
    id: 'act-talk',
    name: 'Motor: Speak Out Loud',
    shortName: 'SPEAK',
    icon: '💬',
    layer: 'motor',
    synCode: 1,
    color: '#ff69b4',
    pos: [-0.112, 0.056, 0.022],
    radius: 0.027,
    parents: ['broca', 'amygdala'],
    summary: 'Turns Broca’s internal thought into spoken chat — sharing live brain state, memories & questions.',
  },
  {
    id: 'act-halo',
    name: 'Motor: Play HALO',
    shortName: 'HALO',
    icon: '🃏',
    layer: 'motor',
    synCode: 3,
    color: '#ffd43b',
    pos: [0.098, -0.012, -0.068],
    radius: 0.025,
    parents: ['amygdala', 'thalamus'],
    summary: 'Plays a Halo Aliquid Nihil card round with Mush to boost mood and camaraderie.',
  },
  {
    id: 'act-rest',
    name: 'Motor: Cabin Rest & Brooch',
    shortName: 'REST',
    icon: '🏡',
    layer: 'motor',
    synCode: 0,
    color: '#00e5ff',
    pos: [0.0, -0.095, -0.078],
    radius: 0.026,
    parents: ['thalamus', 'hippocampus'],
    summary: 'Protects homeostasis: walks to the Cozy Cabin when energy is low or spins Mom’s brooch when chartreuse spikes.',
  },
  {
    id: 'act-grow',
    name: 'Motor: Consolidate Memory',
    shortName: 'CONSOLIDATE',
    icon: '⚡',
    layer: 'motor',
    synCode: 6,
    color: '#c76bff',
    pos: [0.0, 0.052, -0.122],
    radius: 0.026,
    parents: ['hippocampus', 'pfc'],
    summary: 'Consolidates active Working Memory & gaze into a new permanent 3D GEO_SPLAT neuron cluster.',
  },
];

// Legacy lobe ID alias map so old persisted memories migrate cleanly to human anatomy!
const LOBE_ALIAS = {
  'brooch-core': 'hippocampus',
  'mind-noodles': 'atelier-r',
  'orbital-math': 'visual-v1',
  'halo-strategy': 'pfc',
  'atelier-craft': 'atelier-r',
  'heart-crew': 'amygdala',
};

const DEFAULT_MOTOR_WEIGHTS = {
  'act-paint': 1.05,
  'act-sculpt': 1.05,
  'act-fix': 1.15,
  'act-renovate': 0.92,
  'act-talk': 0.98,
  'act-halo': 0.85,
  'act-rest': 1.0,
  'act-grow': 0.88,
};

const SEED_MEMORIES = [
  {
    id: 'mem-boxcar',
    title: 'Slowest Box Car on Dwarf',
    detail: 'Pop-Tart cardboard chassis engineered for maximum aerodynamic drag (zero brakes) because I hate speed.',
    parentLobeId: 'visual-v1',
    secondLinkId: 'atelier-r',
    color: '#ff9824',
    synCode: 5,
    source: 'show-canon',
    strength: 1.15,
    createdAt: 1,
  },
  {
    id: 'mem-not-bunker',
    title: 'Definitely Not a Bunker',
    detail: 'Meter-thick matchstick walls, top hatch, zero windows — purely thermal insulation, not paranoia.',
    parentLobeId: 'pfc',
    secondLinkId: 'hippocampus',
    color: '#ffd43b',
    synCode: 3,
    source: 'show-canon',
    strength: 1.1,
    createdAt: 2,
  },
  {
    id: 'mem-mush-terrestrial',
    title: 'Mush Keeps Me Terrestrial',
    detail: 'White puffball first mate in a green suit — always spots my serious face before I hue chartreuse.',
    parentLobeId: 'amygdala',
    secondLinkId: 'broca',
    color: '#52e078',
    synCode: 4,
    source: 'show-canon',
    strength: 1.35,
    createdAt: 3,
  },
  {
    id: 'mem-redbeard-lineage',
    title: 'Redbeard Self-Discovery Gambit',
    detail: 'Baited Bronconius & Doria off the galaxy map in Halo Aliquid Nihil. Red Beard is a lineage, not one pirate.',
    parentLobeId: 'pfc',
    secondLinkId: 'amygdala',
    color: '#ff4769',
    synCode: 1,
    source: 'show-canon',
    strength: 1.2,
    createdAt: 4,
  },
  {
    id: 'mem-finley-checkers',
    title: 'Finley Inverse Checkers',
    detail: 'Pastel rose & azure — the exact inverse of my red/teal pattern. Tough, practical, throws thumbs-ups.',
    parentLobeId: 'amygdala',
    secondLinkId: 'hippocampus',
    color: '#ff69b4',
    synCode: 7,
    source: 'show-canon',
    strength: 1.2,
    createdAt: 5,
  },
];

function createBrainSplatMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uNodeAct: { value: new Float32Array(MAX_BRAIN_NODES) },
      uVisionRays: { value: new Float32Array(15).fill(1.0) },
      uChartreuse: { value: 0.0 },
      uRevealBoost: { value: 0.0 },
      uGrowthPulse: { value: 0.0 },
      uLastGrownIdx: { value: -1 },
      uInnerVoice: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aNodeIdx;
      attribute float aFromIdx;
      attribute float aKind;    // 0 = cortical/memory soma, 1 = axon, 2 = mind-noodle helix, 3 = motor soma, 4 = arcuate fasciculus, 5 = live V1 retinotopic map!
      attribute float aCurveT;
      attribute float aSeed;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uNodeAct[${MAX_BRAIN_NODES}];
      uniform float uVisionRays[15];
      uniform float uChartreuse;
      uniform float uRevealBoost;
      uniform float uGrowthPulse;
      uniform float uLastGrownIdx;
      uniform float uInnerVoice;

      varying vec3 vColor;
      varying float vGlow;

      float getAct(float idxF) {
        int idx = int(clamp(idxF + 0.5, 0.0, ${MAX_BRAIN_NODES - 1}.0));
        return uNodeAct[idx];
      }

      float getVisRay(float rayF) {
        int rIdx = int(clamp(rayF + 0.5, 0.0, 14.0));
        return uVisionRays[rIdx];
      }

      void main() {
        float act = getAct(aNodeIdx);
        float fromAct = getAct(aFromIdx);
        float isFresh = 1.0 - step(0.5, abs(aNodeIdx - uLastGrownIdx));
        float isBroca = 1.0 - step(0.5, abs(aNodeIdx - 1.0));
        vec3 pos = position;

        float visBlocked = 0.0;
        if (aKind > 4.5) {
          // Live V1 Retinotopic Map inside occipital lobe: each column maps directly to one of Mook's 15 live eye rays!
          float clearance = getVisRay(aFromIdx);
          visBlocked = 1.0 - clamp(clearance, 0.0, 1.0);
          // Blocked obstacle columns pulse outward urgently in V1!
          pos.z -= visBlocked * 0.014 * (0.65 + 0.35 * sin(uTime * 9.0 + aFromIdx));
        } else if (aKind > 1.5 && aKind < 2.5) {
          float twist = uTime * (1.4 + uChartreuse * 2.8 + act * 1.4) + aCurveT * 9.0;
          float amp = 0.004 + uChartreuse * 0.0085 + act * 0.004;
          pos.x += cos(twist) * amp;
          pos.z += sin(twist) * amp;
          pos.y += sin(twist * 0.7 + aSeed * 6.28) * amp * 0.55;
        } else if (aKind < 0.5 || (aKind > 2.5 && aKind < 3.5)) {
          float voiceRipple = isBroca * uInnerVoice * sin(uTime * 11.0 + aSeed * 6.28) * 0.0055;
          float breath = sin(uTime * (2.6 + act * 4.0) + aNodeIdx * 1.7 + aSeed * 6.28) * (0.0018 + act * 0.0036);
          pos += normalize(pos + vec3(0.0001)) * (breath + voiceRipple + isFresh * uGrowthPulse * 0.006);
        }

        // Traveling action-potential sparks along axons — Arcuate Fasciculus (aKind == 4) blazes during Inner Voice!
        float spark = 0.0;
        if (aKind > 3.5 && aKind < 4.5) {
          float speed = 7.5 + uInnerVoice * 6.5;
          float wave = sin(aCurveT * 13.0 - uTime * speed);
          spark = smoothstep(0.35, 1.0, wave) * (0.28 + uInnerVoice * 1.35 + max(fromAct, act) * 0.6);
        } else if (aKind > 0.5 && aKind < 1.5) {
          float signal = max(fromAct, act);
          float speed = 5.5 + signal * 5.0;
          float wave = sin(aCurveT * 11.0 - uTime * speed + aFromIdx * 1.9);
          spark = smoothstep(0.52, 1.0, wave) * (0.2 + signal * 1.05);
        } else if (aKind > 1.5 && aKind < 2.5) {
          float wave = sin(aCurveT * 15.0 - uTime * 4.5 + aSeed * 3.0);
          spark = smoothstep(0.55, 1.0, wave) * (0.35 + act * 0.55);
        }

        vec3 col = aColor;
        if (aKind > 5.5) {
          // TRUE LIVE 12x8 EYE-CAM -> OCCIPITAL V1 RETINAL SPLAT PROJECTION:
          // each occipital splat literally glows with the real RGB pixels flowing from Mook's eyes!
          col = aColor;
        } else if (aKind > 4.5) {
          // Real-time retinotopic V1 obstacle ring: clear open space = bright emerald-cyan, close obstacle = hot warning amber-red!
          vec3 clearCol = vec3(0.0, 0.96, 0.68);
          vec3 midCol = vec3(1.0, 0.78, 0.15);
          vec3 blockCol = vec3(1.0, 0.22, 0.28);
          col = visBlocked < 0.5
            ? mix(clearCol, midCol, visBlocked * 2.0)
            : mix(midCol, blockCol, (visBlocked - 0.5) * 2.0);
        } else if (aKind > 1.5 && aKind < 2.5 && uChartreuse > 0.04) {
          col = mix(col, vec3(0.75, 1.0, 0.16), clamp(uChartreuse * 0.88, 0.0, 0.9));
        }
        // Highlight Broca's Area & Arcuate Fasciculus with warm vocal rose-gold when inner monologue is active!
        if ((isBroca > 0.5 || (aKind > 3.5 && aKind < 4.5)) && uInnerVoice > 0.05) {
          col = mix(col, vec3(1.0, 0.42, 0.72), clamp(uInnerVoice * 0.65, 0.0, 0.75));
        }

        float fireGlow = act * (aKind > 2.5 ? 1.15 : 0.85) + spark * 0.95 + visBlocked * 1.25 + isBroca * uInnerVoice * 0.9 + isFresh * uGrowthPulse * 0.9;
        vec3 lit = mix(col * (0.86 + 0.36 * uRevealBoost + act * 0.25), vec3(1.0, 0.99, 0.94), clamp(fireGlow * 0.42, 0.0, 0.80));
        vColor = lit;
        vGlow = clamp(0.32 + fireGlow, 0.2, 1.75);

        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vec4 mvPosition = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPosition;

        float dist = max(0.35, -mvPosition.z);
        float sizeBoost = 0.92 + act * 0.44 + spark * 0.54 + visBlocked * 0.42 + isBroca * uInnerVoice * 0.32 + uRevealBoost * 0.18 + isFresh * uGrowthPulse * 0.35;
        gl_PointSize = clamp((aSize * sizeBoost * uPixelRatio * 520.0) / dist, 1.8, 27.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vGlow;

      void main() {
        vec2 cxy = 2.0 * gl_PointCoord - 1.0;
        float r2 = dot(cxy, cxy);
        if (r2 > 1.0) discard;
        float core = 1.0 - r2 * 0.32;
        float rim = smoothstep(1.0, 0.56, r2);
        vec3 finalCol = vColor * (0.85 + 0.38 * core * vGlow);
        gl_FragColor = vec4(finalCol, rim * 0.96);
      }
    `,
    transparent: true,
    depthWrite: true,
    depthTest: true,
  });
}

function createWispMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uIntensity: { value: 0.25 },
      uTint: { value: new THREE.Color('#c76bff') },
    },
    vertexShader: /* glsl */ `
      attribute float aT;
      attribute float aStrand;
      attribute vec3 aColor;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uIntensity;
      uniform vec3 uTint;

      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        float t = aT * 6.28318 + uTime * (1.2 + aStrand * 0.45);
        float rise = aT * 0.24;
        float rad = (0.045 + aT * 0.085) * (0.7 + 0.45 * uIntensity);
        float phase = aStrand * 3.14159;
        vec3 pos = vec3(
          cos(t + phase) * rad,
          0.265 + rise + sin(uTime * 2.2 + aT * 5.0) * 0.015,
          sin(t + phase) * rad
        );

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float dist = max(0.45, -mvPosition.z);
        vColor = mix(aColor, uTint, 0.45);
        vAlpha = sin(aT * 3.14159) * clamp(uIntensity, 0.0, 1.0) * 0.85;
        gl_PointSize = clamp((0.022 * (0.6 + 0.7 * uIntensity) * uPixelRatio * 480.0) / dist, 1.4, 14.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 cxy = 2.0 * gl_PointCoord - 1.0;
        float r2 = dot(cxy, cxy);
        if (r2 > 1.0) discard;
        if (vAlpha < 0.03) discard;
        float soft = 1.0 - r2;
        gl_FragColor = vec4(vColor * (1.0 + soft * 0.3), vAlpha * soft);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

export class MookHeadBrain {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'MookHeadBrainSplats';
    this.group.position.set(HEAD_CENTER[0], HEAD_CENTER[1], HEAD_CENTER[2]);

    this.listeners = new Set();
    this.state = this._load();
    this.experiences = rememberInBrowser('mook', [...this.state.memories, ...(this.state.longTermFacts || [])]);
    this.studioCortex = new SplatStudioCortex('mook', this);
    this.experiences.save();
    this._myArtLikes = this._loadMyArtLikes();

    // Live per-node neural activations & live 15-ray V1 retinotopic depth field (uploaded directly to GPU!)
    this.nodeActivations = new Float32Array(MAX_BRAIN_NODES);
    this.nodeActivations.fill(0.22);
    this.visionRays = new Float32Array(15).fill(1.0);
    this.liveRetinaGrid = new Float32Array(12 * 8 * 3).fill(0.5);
    this.liveFoveaSubject = null;
    this.liveSceneMeta = null;
    this._v1RetinaSplatStart = -1;
    this._v1RetinaSplatCount = 0;
    this.visionStatus = {
      minClearance: 4.5,
      blockedSectorCount: 0,
      steeringMode: 'CLEAR',
      nearestObstacleKind: 'open',
      steerOffsetDeg: 0,
    };
    this.motorCooldowns = {};
    for (const m of MOTOR_BRAIN_NEURONS) {
      this.motorCooldowns[m.id] = 0;
    }

    // Live Broca's Area Inner Voice / Phonological Loop state + Anticipation-Resolution surprise pulse
    this.innerVoicePulse = 0.0;
    this.innerVoiceTimer = 0.0;
    this.innerVoiceText = '';
    this.innerVoiceSource = 'BROCA IDLE';
    this.surprisePulse = 0.0;
    this.activeGoalSummary = null;
    this.sleepState = {
      active: false,
      stage: 'awake', // 'awake' | 'gating' | 'nrem' | 'rem'
      progress: 0,
      nremDone: false,
      remDone: false,
      dreamTitle: '',
      dreamSeeds: [],
      dreamColors: [],
      dreamSummary: '',
      artSeed: null,
      stats: null,
    };
    this._bodyMotorState = {
      gaitDrive: 0.25,
      rightHandDrive: 0.35,
      leftHandDrive: 0.25,
      headGazeDrive: 0.4,
      postureDrive: 0.72,
      brocaGestureDrive: 0.2,
      surpriseRecoil: 0,
    };
    this.workingMemory = []; // Up to 6 active concepts held in Prefrontal Cortex!

    this.activeNodeId = 'hippocampus';
    this.activeNodeIndex = 6;
    this.lastDecision = null;
    this.lastGrownIdx = -1;
    this.growthPulse = 0.0;
    this.chartreuseLevel = 0.08;
    this.revealAmount = 0.0;
    this.wispIntensity = 0.18;
    this.wispColor = new THREE.Color('#c76bff');
    this._stepAccum = 0;
    this._uiEmitAccum = 0;
    this.lastSensors = null;

    this.pointsMesh = null;
    this.material = createBrainSplatMaterial();
    this.splatCount = 0;
    this.synapseCount = 0;
    this._nodeIndexMap = new Map();

    this._buildCrownWisps();
    this.rebuildSplats();
  }

  _normalizeLobeId(id) {
    if (!id) return 'hippocampus';
    if (LOBE_ALIAS[id]) return LOBE_ALIAS[id];
    if (CORE_BRAIN_LOBES.some((l) => l.id === id)) return id;
    return 'hippocampus';
  }

  _cleanMemoryTitle(raw) {
    let s = String(raw || '').trim();
    // Prevent recursive or maintenance-noise prefixes like "Sketch: Sketch: Repaired Quadtree Lattice"
    for (let i = 0; i < 4; i++) {
      s = s.replace(/^(?:sketch|study|painting|repaired)\s*:?\s*/i, '');
    }
    s = s.replace(/\b(\w+)(\s+\1)+\b/gi, '$1').trim();
    if (s.length <= 40) return s;
    const cut = s.slice(0, 40);
    const sp = cut.lastIndexOf(' ');
    return (sp > 14 ? cut.slice(0, sp) : cut).trim();
  }

  _load() {
    let parsed = null;
    let vault = null;
    try {
      const raw =
        localStorage.getItem(HEAD_BRAIN_STORAGE_KEY) ||
        localStorage.getItem('mook_museum_v01_headbrain_v2') ||
        localStorage.getItem('mook_museum_v01_headbrain_v1');
      if (raw) parsed = JSON.parse(raw);
    } catch {
      // ignore
    }
    try {
      const vRaw = localStorage.getItem(MEMORY_VAULT_STORAGE_KEY);
      if (vRaw) vault = JSON.parse(vRaw);
    } catch {
      // ignore
    }

    const maxMems = MAX_BRAIN_NODES - CORE_BRAIN_LOBES.length - MOTOR_BRAIN_NEURONS.length;
    const rawMems = Array.isArray(parsed?.memories) ? parsed.memories : [];
    const vaultFacts = Array.isArray(vault?.longTermFacts) ? vault.longTermFacts : [];
    const parsedFacts = Array.isArray(parsed?.longTermFacts) ? parsed.longTermFacts : [];

    // Recover any legacy question nodes into openQuestions rather than dropping them!
    const recoveredQuestions = [];
    const mergedFactMap = new Map();
    const absorbFact = (m) => {
      if (!m || typeof m.title !== 'string') return;
      if (m.title.includes('?')) {
        recoveredQuestions.push(m.title.trim());
        return;
      }
      const title = this._cleanMemoryTitle(m.title);
      if (!title) return;
      const key = title.toLowerCase();
      const prev = mergedFactMap.get(key);
      const isProtected = Boolean(m.pinned) || PROTECTED_MEMORY_SOURCES.has(m.source);
      if (!prev || (isProtected && !prev.pinned) || (m.strength || 1) >= (prev.strength || 1)) {
        mergedFactMap.set(key, {
          ...m,
          id: m.id || `mem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
          title,
          pinned: isProtected,
          parentLobeId: this._normalizeLobeId(m.parentLobeId),
          secondLinkId: this._normalizeLobeId(m.secondLinkId),
        });
      }
    };

    for (const f of vaultFacts) absorbFact({ ...f, pinned: true });
    for (const f of parsedFacts) absorbFact({ ...f, pinned: true });
    for (const m of rawMems) absorbFact(m);

    const allUnique = Array.from(mergedFactMap.values());
    const longTermFacts = allUnique
      .filter((m) => m.pinned || PROTECTED_MEMORY_SOURCES.has(m.source))
      .slice(-160);

    // Keep ALL pinned/visitor-taught facts prioritized inside the 32 live 3D splat memory slots!
    const pinnedMems = allUnique.filter((m) => m.pinned);
    const fluidMems = allUnique.filter((m) => !m.pinned);
    const chosenMems =
      pinnedMems.length >= maxMems
        ? pinnedMems.slice(-maxMems)
        : [...pinnedMems, ...fluidMems.slice(-(maxMems - pinnedMems.length))];
    const finalMems = chosenMems.length ? chosenMems : SEED_MEMORIES.map((m) => ({ ...m }));

    const mergedOpenQ = [];
    const seenQ = new Set();
    for (const q of [...(vault?.openQuestions || []), ...(parsed?.openQuestions || [])]) {
      if (!q?.question) continue;
      const k = String(q.topic || q.question).toLowerCase().trim();
      if (seenQ.has(k)) continue;
      seenQ.add(k);
      mergedOpenQ.push(q);
    }
    for (const rq of recoveredQuestions) {
      const k = rq.toLowerCase();
      if (!seenQ.has(k)) {
        seenQ.add(k);
        mergedOpenQ.push({
          id: `oq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
          question: rq,
          topic: rq.replace(/[?]+$/g, '').trim(),
          askedAt: Date.now(),
          resolved: false,
        });
      }
    }

    const visitors = { ...(vault?.visitors || {}), ...(parsed?.visitors || {}) };

    const st = {
      memories: finalMems,
      longTermFacts,
      motorWeights: { ...DEFAULT_MOTOR_WEIGHTS, ...(vault?.motorWeights || {}), ...(parsed?.motorWeights || {}) },
      visualEngrams: Array.isArray(parsed?.visualEngrams)
        ? parsed.visualEngrams.slice(-36)
        : Array.isArray(vault?.visualEngrams)
          ? vault.visualEngrams.slice(-36)
          : [],
      artMastery: {
        colorAccuracy: 0.34,
        proportionControl: 0.30,
        formComplexity: 0.28,
        compositionBalance: 0.32,
        paintStudies: 0,
        sculptStudies: 0,
        lastCritique: null,
        fidelityHistory: [],
        ...(vault?.artMastery || {}),
        ...(parsed?.artMastery || {}),
      },
      artFeedback: {
        ...(vault?.artFeedback && typeof vault.artFeedback === 'object' && !Array.isArray(vault.artFeedback) ? vault.artFeedback : {}),
        ...(parsed?.artFeedback && typeof parsed.artFeedback === 'object' && !Array.isArray(parsed.artFeedback) ? parsed.artFeedback : {}),
      },
      haloStats: {
        ...DEFAULT_HALO_STATS,
        ...(vault?.haloStats || {}),
        ...(parsed?.haloStats || {}),
        cardWeights: { ...(vault?.haloStats?.cardWeights || {}), ...(parsed?.haloStats?.cardWeights || {}) },
      },
      visitors,
      openQuestions: mergedOpenQ.slice(-24),
      predictionErrors: Array.isArray(parsed?.predictionErrors) ? parsed.predictionErrors.slice(-20) : [],
      dreamJournal: Array.isArray(parsed?.dreamJournal)
        ? parsed.dreamJournal.slice(-16)
        : Array.isArray(vault?.dreamJournal)
          ? vault.dreamJournal.slice(-16)
          : [],
      pendingDreamArtSeed: parsed?.pendingDreamArtSeed || vault?.pendingDreamArtSeed || null,
      totalThoughtsBuilt: Math.max(parsed?.totalThoughtsBuilt || 0, finalMems.length),
      totalDecisions: parsed?.totalDecisions || 0,
      lastActiveNote: parsed?.lastActiveNote || "Human-analog Splat Brain online — Broca's Area ready to think & speak.",
    };

    // Seed visitor profiles from any pre-existing memories (e.g. "a visitor named joystick came to play today")
    this._seedVisitorsIntoState(st);
    return st;
  }

  _extractVisitorNameFromText(rawText) {
    const t = String(rawText || '').trim();
    if (!t || t.includes('?')) return null;
    const patterns = [
      /\bvisitor\s+named\s+([A-Za-z][A-Za-z0-9_-]{1,18})\b/i,
      /\b(?:my\s+name\s+is|call\s+me|name'?s)\s+([A-Za-z][A-Za-z0-9_-]{1,18})\b/i,
      /^(?:hi|hey|hello)?[,!\s]*(?:i'?m|i\s+am)\s+([A-Za-z][A-Za-z0-9_-]{1,18})\b/i,
      /\b([A-Za-z][A-Za-z0-9_-]{2,18})\s+came\s+to\s+(?:play|visit)\b/i,
    ];
    for (const rx of patterns) {
      const m = t.match(rx);
      if (m && m[1]) {
        const candidate = m[1].trim();
        if (!VISITOR_NON_NAMES.has(candidate.toLowerCase())) {
          return candidate.charAt(0).toUpperCase() + candidate.slice(1);
        }
      }
    }
    return null;
  }

  _seedVisitorsIntoState(st) {
    if (!st.visitors) st.visitors = {};
    const pool = [...(st.longTermFacts || []), ...(st.memories || [])];
    for (const m of pool) {
      const name = this._extractVisitorNameFromText(`${m.title || ''} ${m.detail || ''}`);
      if (!name) continue;
      const key = name.toLowerCase();
      if (!st.visitors[key]) {
        st.visitors[key] = {
          name,
          visits: 1,
          firstSeenAt: m.createdAt || Date.now(),
          lastSeenAt: m.createdAt || Date.now(),
          notes: [String(m.title || m.detail || `${name} visited`).slice(0, 80)],
        };
      }
    }
  }

  _save() {
    try {
      localStorage.setItem(HEAD_BRAIN_STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // ignore quota error
    }
    // Mirror protected long-term memory vault so updates/reloads NEVER wipe Sean's taught facts or visitors!
    try {
      const vaultPayload = {
        savedAt: Date.now(),
        longTermFacts: (this.state.longTermFacts || []).slice(-160),
        visitors: this.state.visitors || {},
        openQuestions: (this.state.openQuestions || []).slice(-24),
        artMastery: this.state.artMastery || null,
        artFeedback: this.state.artFeedback || {},
        haloStats: this.state.haloStats || DEFAULT_HALO_STATS,
        motorWeights: this.state.motorWeights || DEFAULT_MOTOR_WEIGHTS,
        dreamJournal: (this.state.dreamJournal || []).slice(-16),
        pendingDreamArtSeed: this.state.pendingDreamArtSeed || null,
      };
      localStorage.setItem(MEMORY_VAULT_STORAGE_KEY, JSON.stringify(vaultPayload));
    } catch {
      // ignore
    }
  }

  _loadMyArtLikes() {
    try {
      const raw = localStorage.getItem(VISITOR_LIKES_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          return {
            liked: p.liked && typeof p.liked === 'object' ? p.liked : {},
            tags: p.tags && typeof p.tags === 'object' ? p.tags : {},
          };
        }
      }
    } catch {
      // ignore
    }
    return { liked: {}, tags: {} };
  }

  _saveMyArtLikes() {
    try {
      localStorage.setItem(VISITOR_LIKES_STORAGE_KEY, JSON.stringify(this._myArtLikes));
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

  /**
   * Pushes a concept into Prefrontal Working Memory (Miller's 7±2 buffer, capped at 6 slots).
   */
  pushWorkingMemory(label) {
    let clean = this._cleanMemoryTitle(label);
    if (clean.length > 26) {
      const cut = clean.slice(0, 26);
      const sp = cut.lastIndexOf(' ');
      clean = (sp > 10 ? cut.slice(0, sp) : cut).trim();
    }
    if (!clean) return;
    this.workingMemory = [clean, ...this.workingMemory.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
  }

  /**
   * Turns ON Broca's Area + Arcuate Fasciculus phonological loop for live Internal Monologue!
   */
  triggerInnerVoice(thoughtText, sourceTag = "BROCA'S AREA · THINKING", duration = 7.5) {
    if (!thoughtText) return;
    this.innerVoiceText = thoughtText;
    this.innerVoiceSource = sourceTag;
    this.innerVoiceTimer = Math.max(this.innerVoiceTimer, duration);
    this.innerVoicePulse = 1.0;

    // Physically fire Broca's Area (1), Wernicke (0), & PFC (2) inside Mook's 3D skull!
    this.nodeActivations[1] = Math.max(this.nodeActivations[1], 1.25);
    this.nodeActivations[2] = Math.max(this.nodeActivations[2], 0.95);
    this.nodeActivations[0] = Math.max(this.nodeActivations[0], 0.82);
    this.wispColor.set('#ff69b4');
    this.wispIntensity = 0.85;
    this._emit();
  }

  /**
   * Spreading-activation Hippocampal memory retrieval: searches BOTH active 3D splat memories
   * AND Mook's protected Long-Term Fact Vault, giving exact-digit & taught-fact priority so
   * "3 is yellow" ALWAYS beats unrelated sculpture titles!
   */
  retrieveRelevantMemories(queryText = '', limit = 3) {
    const raw = String(queryText || '').trim().toLowerCase();
    const compactQ = raw.replace(/\s+/g, '');
    const exprMatch = raw.match(/(-?\d+(?:\.\d+)?\s*[+\-*x×/÷]\s*-?\d+(?:\.\d+)?)/);
    const compactExpr = exprMatch ? exprMatch[1].replace(/\s+/g, '') : '';

    // Keep meaningful words >= 2 chars AND single digits ("0".."9")!
    const words = raw
      .replace(/[^a-z0-9\s'+\-*=]/g, ' ')
      .split(/\s+/)
      .filter((w) => (w.length >= 2 || /^\d+$/.test(w)) && !STOP_WORDS.has(w));
    const digitWords = words.filter((w) => /^\d+$/.test(w));

    // Combine active 3D splat memories + protected longTermFacts (deduped by lowercase title)
    const poolMap = new Map();
    for (const m of this.state.longTermFacts || []) {
      if (m?.title) poolMap.set(m.title.toLowerCase(), m);
    }
    for (const m of this.state.memories || []) {
      if (m?.title) poolMap.set(m.title.toLowerCase(), m);
    }
    const pool = Array.from(poolMap.values());

    const hasStandaloneDigit = (str, d) => {
      const esc = d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(?:^|[\\s(=:,\\[])${esc}(?:$|[\\s)=:,\\].!?])`, 'i').test(str);
    };

    const scored = pool.map((mem) => {
      const cleanDetail = String(mem.detail || '').replace(/Polished pedestal[^.]*\.?/gi, '').trim();
      const hay = `${mem.title} ${cleanDetail} ${mem.parentLobeId}`.toLowerCase();
      const titleLow = (mem.title || '').toLowerCase();
      const compactHay = hay.replace(/\s+/g, '');
      let score = 0;

      // Strong exact math/expression hit (e.g. "1+1" inside "1+1=2")
      if (compactExpr && compactHay.includes(compactExpr)) {
        score += 9.0;
      }

      // If the user asked a math expression, penalize memories that do NOT contain the expression
      if (compactExpr && !compactHay.includes(compactExpr)) {
        score -= 4.5;
      }

      let matchedTokenCount = 0;
      for (const w of words) {
        if (/^\d+$/.test(w)) {
          if (hasStandaloneDigit(titleLow, w)) {
            score += 6.5;
            matchedTokenCount += 1;
          } else if (hasStandaloneDigit(cleanDetail.toLowerCase(), w)) {
            score += 4.5;
            matchedTokenCount += 1;
          }
        } else if (w.length === 2) {
          const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          if (new RegExp(`\\b${esc}\\b`, 'i').test(hay)) {
            score += 3.5;
            matchedTokenCount += 1;
          }
        } else if (hay.includes(w)) {
          // Generic query word "color" shouldn't overpower specific digit/entity match!
          const weight = /^(color|colour|number|thing|statue|painting)$/.test(w) ? 1.1 : 2.6;
          score += weight;
          matchedTokenCount += 1;
        } else if (w.length >= 5 && hay.includes(w.slice(0, 4))) {
          score += 0.9;
        }
      }

      // If the query mentions a specific standalone digit (e.g. "what color is 3?"), REQUIRE that exact standalone digit (never "wing-3" or "gallery-2"!)
      if (digitWords.length > 0 && !digitWords.every((d) => hasStandaloneDigit(`${titleLow} ${cleanDetail.toLowerCase()}`, d))) {
        score -= 6.5;
      }

      // Bonus for explicit declarative facts ("3 is yellow", "blue is the color of Lo") over auto art logs
      const isFactSource =
        mem.pinned ||
        mem.source === 'taught-fact' ||
        mem.source === 'quest' ||
        mem.source === 'visitor' ||
        mem.source === 'self-check';
      const isDeclarative = /=|\bis\b|\bare\b|\bmeans\b|\bequals\b/i.test(titleLow);
      if (matchedTokenCount > 0 && isFactSource) score += 2.4;
      if (matchedTokenCount > 0 && isDeclarative) score += 1.8;
      if (mem.source === 'eye-vision' || mem.source === 'sculpture' || mem.source === 'painting') {
        score -= 0.8;
      }

      // Bonus if the query shares exact multi-word phrase with the memory title
      const titleClean = titleLow.replace(/[^a-z0-9]+/g, '');
      if (titleClean.length >= 4 && compactQ.includes(titleClean)) {
        score += 4.5;
      }

      const idx = this._nodeIndexMap.get(mem.id);
      const act = idx !== undefined ? this.nodeActivations[idx] : 0.2;
      if (score > 0) {
        score += act * 0.25 + (mem.strength || 1) * 0.15;
      }
      return { mem, score, idx };
    });

    scored.sort((a, b) => b.score - a.score);
    const hits = scored.filter((s) => s.score >= 2.2).slice(0, limit);

    // Physically fire matched Hippocampal memories inside Mook's 3D skull!
    if (hits.length > 0) {
      this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.15);
      for (const h of hits) {
        if (h.idx !== undefined) {
          this.nodeActivations[h.idx] = Math.min(1.35, Math.max(this.nodeActivations[h.idx], 1.15));
        }
      }
    }
    return hits.map((h) => h.mem);
  }

  _computeMemoryPos(mem, idx) {
    const parent = CORE_BRAIN_LOBES.find((l) => l.id === mem.parentLobeId) || CORE_BRAIN_LOBES[6];
    const h = hashString(`${mem.id}-${mem.title}-${idx}`);
    const rand = mulberry32(h);
    const phi = idx * 2.3999632 + rand() * 0.7;
    const cosTheta = (rand() * 2 - 1) * 0.82;
    const sinTheta = Math.sqrt(Math.max(0.05, 1 - cosTheta * cosTheta));
    const offsetR = 0.048 + (idx % 4) * 0.013 + rand() * 0.02;

    let x = parent.pos[0] + Math.cos(phi) * sinTheta * offsetR;
    let y = parent.pos[1] + cosTheta * offsetR * 0.88;
    let z = parent.pos[2] + Math.sin(phi) * sinTheta * offsetR;

    const len = Math.hypot(x, y, z) || 0.001;
    if (len > CRANIUM_MAX_R) {
      const s = CRANIUM_MAX_R / len;
      x *= s;
      y *= s;
      z *= s;
    } else if (len < 0.045) {
      const s = 0.058 / len;
      x *= s;
      y *= s;
      z *= s;
    }
    return [x, y, z];
  }

  _buildCrownWisps() {
    const count = 56;
    const positions = new Float32Array(count * 3);
    const aT = new Float32Array(count);
    const aStrand = new Float32Array(count);
    const aColor = new Float32Array(count * 3);
    const pal = ['#00e5ff', '#ff3b5c', '#ffd43b', '#c76bff', '#00f5a0', '#ff9824'];
    const c = new THREE.Color();

    for (let i = 0; i < count; i++) {
      aT[i] = Math.floor(i / 2) / (count / 2);
      aStrand[i] = i % 2;
      c.set(pal[i % pal.length]);
      aColor[i * 3] = c.r;
      aColor[i * 3 + 1] = c.g;
      aColor[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aT', new THREE.BufferAttribute(aT, 1));
    geo.setAttribute('aStrand', new THREE.BufferAttribute(aStrand, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(aColor, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.35, 0), 0.45);

    this.wispMaterial = createWispMaterial();
    this.wispMesh = new THREE.Points(geo, this.wispMaterial);
    this.wispMesh.name = 'MookMindNoodleWisps';
    this.wispMesh.frustumCulled = false;
    this.group.add(this.wispMesh);
  }

  rebuildSplats() {
    if (this.pointsMesh) {
      this.group.remove(this.pointsMesh);
      this.pointsMesh.geometry.dispose();
    }

    const positions = [];
    const colors = [];
    const sizes = [];
    const nodeIndices = [];
    const fromIndices = [];
    const kinds = [];
    const curveTs = [];
    const seeds = [];

    const tmpCol = new THREE.Color();
    const tmpCol2 = new THREE.Color();
    const nodePosMap = new Map();
    const nodeIndexMap = new Map();
    const nodeColorMap = new Map();

    const pushSplat = (x, y, z, col, size, nodeIdx, fromIdx, kind, curveT, rand) => {
      positions.push(x, y, z);
      colors.push(col.r, col.g, col.b);
      sizes.push(size);
      nodeIndices.push(nodeIdx);
      fromIndices.push(fromIdx);
      kinds.push(kind);
      curveTs.push(curveT);
      seeds.push(rand());
    };

    // 1. Layer 1: 8 Human Cortical & Subcortical Regions (indices 0..7)
    CORE_BRAIN_LOBES.forEach((lobe, idx) => {
      nodePosMap.set(lobe.id, lobe.pos);
      nodeIndexMap.set(lobe.id, idx);
      nodeColorMap.set(lobe.id, lobe.color);
      const rand = mulberry32(4200 + idx * 97);
      tmpCol.set(lobe.color);
      const count = lobe.id === 'broca' || lobe.id === 'hippocampus' ? 155 : 128;
      const r = lobe.radius;

      for (let i = 0; i < count; i++) {
        const u = rand() * 2 - 1;
        const th = rand() * Math.PI * 2;
        const sr = Math.sqrt(Math.max(0, 1 - u * u));
        // Subtle gyri/sulci cortical folding
        const fold = 1.0 + Math.sin(th * 3.0 + u * 5.0) * 0.15;
        const rad = r * (0.42 + 0.58 * Math.cbrt(rand())) * fold;
        pushSplat(
          lobe.pos[0] + sr * Math.cos(th) * rad,
          lobe.pos[1] + u * rad * 0.92,
          lobe.pos[2] + sr * Math.sin(th) * rad,
          tmpCol,
          0.014 + rand() * 0.009,
          idx,
          idx,
          0,
          0,
          rand
        );
      }
    });

    // Mother's silver 9:16 rectilinear-infinitas brooch emblem inside the deep Hippocampal core
    {
      const rand = mulberry32(9160);
      tmpCol.set('#ffffff');
      const bw = 0.018;
      const bh = 0.030;
      for (let i = 0; i < 48; i++) {
        const edge = i % 4;
        const t = (Math.floor(i / 4) / 12) * 2 - 1;
        const rx = edge === 0 || edge === 1 ? t * bw : edge === 2 ? -bw : bw;
        const ry = edge === 2 || edge === 3 ? t * bh : edge === 0 ? bh : -bh;
        pushSplat(rx, ry - 0.012, 0.012, tmpCol, 0.011, 6, 6, 0, Math.abs(t), rand);
      }
    }

    // 2. Layer 2: 8 Functional Motor Strip Output Neurons (indices 8..15)
    const synapses = [];
    const motorBase = CORE_BRAIN_LOBES.length;
    MOTOR_BRAIN_NEURONS.forEach((m, mIdx) => {
      const idx = motorBase + mIdx;
      nodePosMap.set(m.id, m.pos);
      nodeIndexMap.set(m.id, idx);
      nodeColorMap.set(m.id, m.color);
      const rand = mulberry32(5500 + mIdx * 113);
      tmpCol.set(m.color);
      const wScale = clamp(this.state.motorWeights[m.id] ?? 1.0, 0.4, 1.8);
      const r = m.radius * (0.88 + wScale * 0.16);
      const count = Math.round(80 * (0.85 + wScale * 0.2));

      for (let i = 0; i < count; i++) {
        const u = rand() * 2 - 1;
        const th = rand() * Math.PI * 2;
        const sr = Math.sqrt(Math.max(0, 1 - u * u));
        const rad = r * (0.4 + 0.6 * Math.cbrt(rand()));
        pushSplat(
          m.pos[0] + sr * Math.cos(th) * rad,
          m.pos[1] + u * rad,
          m.pos[2] + sr * Math.sin(th) * rad,
          tmpCol,
          0.013 + rand() * 0.0075,
          idx,
          idx,
          3,
          0,
          rand
        );
      }
      for (const pId of m.parents) {
        synapses.push({ from: pId, to: m.id, kind: 1 });
      }
    });

    // Real Human White-Matter Tracts (Arcuate Fasciculus = kind 4, Corpus Callosum & Limbic Loops = kind 1)
    synapses.push(
      { from: 'wernicke', to: 'broca', kind: 4 },       // Arcuate Fasciculus (Language / Inner Voice superhighway!)
      { from: 'pfc', to: 'broca', kind: 4 },            // Executive -> Broca Inner Monologue loop!
      { from: 'broca', to: 'act-talk', kind: 4 },       // Broca -> Speech Motor output!
      { from: 'wernicke', to: 'hippocampus', kind: 1 }, // Comprehension -> Episodic Memory
      { from: 'hippocampus', to: 'pfc', kind: 1 },      // Memory Retrieval -> Working Memory
      { from: 'visual-v1', to: 'atelier-r', kind: 1 },  // Dorsal/Ventral Visual Stream
      { from: 'visual-v1', to: 'pfc', kind: 1 },        // Spatial Attention -> Executive
      { from: 'atelier-r', to: 'pfc', kind: 1 },        // Corpus Callosum (Right Art -> Left Executive)
      { from: 'broca', to: 'atelier-r', kind: 1 },      // Corpus Callosum (Left Voice <-> Right Art)
      { from: 'amygdala', to: 'hippocampus', kind: 1 }, // Limbic Emotional Memory Encoding
      { from: 'amygdala', to: 'broca', kind: 1 },       // Emotional Prosody -> Voice
      { from: 'thalamus', to: 'wernicke', kind: 1 },    // Thalamic Auditory Relay
      { from: 'thalamus', to: 'visual-v1', kind: 1 },   // Thalamic Visual Relay
      { from: 'thalamus', to: 'pfc', kind: 1 }          // Thalamocortical Arousal Loop
    );

    // 3. Layer 3: Dynamic Grown Episodic Memories (indices 16..47)
    const memBase = motorBase + MOTOR_BRAIN_NEURONS.length;
    const maxMemories = MAX_BRAIN_NODES - memBase;
    const activeMemories = this.state.memories.slice(-maxMemories);

    activeMemories.forEach((mem, idx) => {
      const nodeIdx = memBase + idx;
      const pos = this._computeMemoryPos(mem, idx);
      nodePosMap.set(mem.id, pos);
      nodeIndexMap.set(mem.id, nodeIdx);
      nodeColorMap.set(mem.id, mem.color || '#ffd43b');

      const rand = mulberry32(hashString(mem.id) ^ (idx * 313));
      tmpCol.set(mem.color || '#ffd43b');
      const strength = clamp(mem.strength || 1.0, 0.8, 2.0);
      const r = 0.019 + strength * 0.0075;
      const count = Math.round(58 * strength);

      for (let i = 0; i < count; i++) {
        const u = rand() * 2 - 1;
        const th = rand() * Math.PI * 2;
        const sr = Math.sqrt(Math.max(0, 1 - u * u));
        const rad = r * (0.35 + 0.65 * Math.cbrt(rand()));
        pushSplat(
          pos[0] + sr * Math.cos(th) * rad,
          pos[1] + u * rad,
          pos[2] + sr * Math.sin(th) * rad,
          tmpCol,
          0.012 + rand() * 0.008,
          nodeIdx,
          nodeIdx,
          0,
          0,
          rand
        );
      }

      if (mem.parentLobeId && nodePosMap.has(mem.parentLobeId)) {
        synapses.push({ from: mem.parentLobeId, to: mem.id, kind: 1 });
      }
      if (mem.secondLinkId && nodePosMap.has(mem.secondLinkId)) {
        synapses.push({ from: mem.id, to: mem.secondLinkId, kind: 1 });
      }
    });

    // 4. Curved White-Matter Axons carrying directional GPU action-potential waves!
    this.synapseCount = synapses.length;
    synapses.forEach((syn, sIdx) => {
      const pA = nodePosMap.get(syn.from);
      const pB = nodePosMap.get(syn.to);
      if (!pA || !pB) return;
      const idxA = nodeIndexMap.get(syn.from) ?? 0;
      const idxB = nodeIndexMap.get(syn.to) ?? 0;

      const rand = mulberry32(7700 + sIdx * 131);
      const vA = new THREE.Vector3(...pA);
      const vB = new THREE.Vector3(...pB);
      const mid = vA.clone().add(vB).multiplyScalar(0.5);
      const archDir = mid.clone().normalize();
      if (archDir.lengthSq() < 0.01) archDir.set(0, 1, 0);
      // Arcuate Fasciculus gets a prominent dorsal arch just like real human neuroanatomy!
      const archLift = syn.kind === 4 ? 0.044 : 0.022 + (sIdx % 3) * 0.006;
      mid.addScaledVector(archDir, archLift);

      const curve = new THREE.CatmullRomCurve3([vA, mid, vB]);
      const steps = syn.kind === 4 ? 30 : 20;
      tmpCol.set(nodeColorMap.get(syn.from) || '#00e5ff');
      tmpCol2.set(nodeColorMap.get(syn.to) || '#ff69b4');
      const mixC = new THREE.Color();

      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const pt = curve.getPoint(t);
        mixC.copy(tmpCol).lerp(tmpCol2, t);
        pushSplat(
          pt.x + (rand() - 0.5) * 0.003,
          pt.y + (rand() - 0.5) * 0.003,
          pt.z + (rand() - 0.5) * 0.003,
          mixC,
          (syn.kind === 4 ? 0.012 : 0.0095) + rand() * 0.0035,
          idxB,
          idxA,
          syn.kind || 1,
          t,
          rand
        );
      }
    });

    // 5. Twin Helical Mind Noodles (Red Book equation: x=cos(t), y=sin(t), z=t)
    const helixColors = ['#ff3b5c', '#ff9824', '#ffd43b', '#52e078', '#00e5ff', '#3482ff', '#c76bff', '#ff69b4'];
    for (let strand = 0; strand < 2; strand++) {
      const rand = mulberry32(9900 + strand * 555);
      const steps = 88;
      const sign = strand === 0 ? 1 : -1;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const t = u * Math.PI * 5.2 + strand * Math.PI;
        const env = Math.sin(u * Math.PI);
        const rad = 0.032 + env * 0.088;
        const hx = Math.cos(t) * rad * sign;
        const hz = Math.sin(t) * rad;
        const hy = (u - 0.5) * 0.235;
        tmpCol.set(helixColors[Math.floor(u * (helixColors.length - 0.001))]);
        pushSplat(hx, hy, hz, tmpCol, 0.0125 + env * 0.0035, 4, 4, 2, u, rand);
      }
    }

    // 6. Live 15×5 Retinotopic Visual Cortex (V1) Splat Sheet curved across Mook's occipital pole!
    //    Each column (0..14) maps directly to one of Mook's 15 live eye FOV rays (-75°..+75°),
    //    glowing emerald-cyan for open walkways and hot amber-red where walls/pedestals block him!
    {
      const rand = mulberry32(8181);
      tmpCol.set('#00f5a0');
      for (let col = 0; col < 15; col++) {
        const u = col / 14;
        const az = (u - 0.5) * 1.45;
        for (let row = 0; row < 3; row++) {
          const v = (row / 2) - 0.5;
          const rad = 0.136;
          const vx = Math.sin(az) * rad;
          const vy = -0.042 + v * 0.026;
          const vz = -Math.cos(az) * rad * 0.92;
          pushSplat(vx, vy, vz, tmpCol, 0.0115, 3, col, 5, u, rand);
        }
      }
    }

    // 7. TRUE LIVE 12x8 EYE-CAM RETINAL SPLAT SHEET (aKind = 6) inside Mook's occipital Visual Cortex (V1)!
    //    Each of these 96 splats receives real-time RGB pixels straight from Mook's 128x96 Eye-Cam!
    this._v1RetinaSplatStart = positions.length / 3;
    this._v1RetinaSplatCount = 12 * 8;
    {
      const rand = mulberry32(9292);
      for (let gy = 0; gy < 8; gy++) {
        const v = 0.5 - gy / 7;
        for (let gx = 0; gx < 12; gx++) {
          const u = gx / 11;
          const az = (u - 0.5) * 1.32;
          const rad = 0.128;
          const vx = Math.sin(az) * rad;
          const vy = 0.036 + v * 0.072;
          const vz = -Math.cos(az) * rad * 0.94;
          const gIdx = (gy * 12 + gx) * 3;
          tmpCol.setRGB(
            this.liveRetinaGrid[gIdx] || 0.5,
            this.liveRetinaGrid[gIdx + 1] || 0.6,
            this.liveRetinaGrid[gIdx + 2] || 0.55
          );
          pushSplat(vx, vy, vz, tmpCol, 0.0155, 3, 3, 6, u, rand);
        }
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
    geometry.setAttribute('aNodeIdx', new THREE.Float32BufferAttribute(nodeIndices, 1));
    geometry.setAttribute('aFromIdx', new THREE.Float32BufferAttribute(fromIndices, 1));
    geometry.setAttribute('aKind', new THREE.Float32BufferAttribute(kinds, 1));
    geometry.setAttribute('aCurveT', new THREE.Float32BufferAttribute(curveTs, 1));
    geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
    geometry.computeBoundingSphere();

    this.pointsMesh = new THREE.Points(geometry, this.material);
    this.pointsMesh.name = 'MookHeadBrainPoints';
    this.pointsMesh.renderOrder = 2;
    this.group.add(this.pointsMesh);

    this.splatCount = positions.length / 3;
    this._nodeIndexMap = nodeIndexMap;
    this._emit();
  }

  classifyLobe(text = '') {
    const lower = String(text || '').toLowerCase();
    if (/\b(say|talk|speak|chat|voice|monologue|think|word|ask|tell|answer|question)\b/.test(lower)) return 'broca';
    if (/\b(mush|finley|rose|puff|tortimer|friend|crew|love|feel|happy|sad|anxious|scared|cabin|hearth|tea|coffee|thank)\b/.test(lower)) return 'amygdala';
    if (/\b(paint|draw|sketch|sculpt|statue|brush|color|colour|easel|canvas|gallery|wall|art|portrait|splat|komorebi|noodle)\b/.test(lower)) return 'atelier-r';
    if (/\b(look|see|eye|orbit|furud|dwarf|star|space|telescope|jaguar|doppler|fix|clean|polish|dust|repair|pedestal|box\s*car)\b/.test(lower)) return 'visual-v1';
    if (/\b(halo|card|deck|barbarossa|redbeard|bloom|bronconius|doria|pius|plan|build|renovate|expand|wing|room|bunker|strategy)\b/.test(lower)) return 'pfc';
    if (/\b(remember|memory|brooch|rectangle|pop[\s-]?tart|portal|mom|mother|home|episode|past|canon|lock)\b/.test(lower)) return 'hippocampus';
    if (/\b(tired|sleep|rest|energy|awake|bored)\b/.test(lower)) return 'thalamus';
    return 'wernicke';
  }

  /**
   * REAL CONTINUOUS HUMAN-ANALOG NEURAL FORWARD-PROPAGATION STEP inside Mook's skull!
   */
  stepNeuralNetwork(dt, sensors) {
    if (!sensors) return;
    this.lastSensors = sensors;

    for (const m of MOTOR_BRAIN_NEURONS) {
      if (this.motorCooldowns[m.id] > 0) {
        this.motorCooldowns[m.id] = Math.max(0, this.motorCooldowns[m.id] - dt);
      }
    }

    this._stepAccum += dt;
    if (this._stepAccum < 0.25) return;
    const stepDt = this._stepAccum;
    this._stepAccum = 0;

    const act = this.nodeActivations;
    const idxOf = (id) => this._nodeIndexMap.get(id);

    // SLEEP & DREAM NEURAL DYNAMICS:
    //  - Thalamic Sensory Gate CLOSED (external Visual V1 rested to near-0 in NREM, internal replay in REM!)
    //  - Slow-wave Delta oscillation sweeps Hippocampus -> PFC -> Atelier during NREM consolidation
    //  - Physiological REM Atonia inhibits motor outputs so Mook truly rests in bed!
    if (this.sleepState?.active) {
      const stage = this.sleepState.stage || 'nrem';
      const nowS = performance.now() * 0.001;
      const deltaWave = 0.5 + 0.5 * Math.sin(nowS * 1.45);
      const thetaWave = 0.5 + 0.5 * Math.sin(nowS * 3.8);
      const isRem = stage === 'rem';
      const sleepCore = {
        wernicke: isRem ? 0.34 + thetaWave * 0.24 : 0.08,
        broca: isRem ? 0.42 + thetaWave * 0.26 : 0.09,
        pfc: isRem ? 0.52 + thetaWave * 0.22 : 0.35 + deltaWave * 0.38,
        'visual-v1': isRem ? 0.48 + thetaWave * 0.30 : 0.05 + deltaWave * 0.04,
        'atelier-r': isRem ? 0.68 + thetaWave * 0.34 : 0.24 + deltaWave * 0.28,
        amygdala: isRem ? 0.28 + thetaWave * 0.14 : 0.10,
        hippocampus: isRem ? 0.85 + thetaWave * 0.28 : 0.58 + deltaWave * 0.42,
        thalamus: isRem ? 0.72 : 0.86 + deltaWave * 0.12,
      };
      const sBlend = Math.min(1, stepDt * 1.2);
      for (const [id, target] of Object.entries(sleepCore)) {
        const i = idxOf(id);
        if (i !== undefined) act[i] = clamp(act[i] + (target - act[i]) * sBlend, 0.04, 1.2);
      }
      // Physiological sleep atonia: inhibit motor strip outputs while resting
      for (const m of MOTOR_BRAIN_NEURONS) {
        const mi = idxOf(m.id);
        if (mi !== undefined) {
          const tVal = m.id === 'act-rest' ? 0.78 : 0.05;
          act[mi] = clamp(act[mi] + (tVal - act[mi]) * sBlend, 0.04, 1.0);
        }
      }
      // Replay episodic memories rhythmically during NREM/REM!
      const memBase = CORE_BRAIN_LOBES.length + MOTOR_BRAIN_NEURONS.length;
      const activeMems = this.state.memories.slice(-(MAX_BRAIN_NODES - memBase));
      activeMems.forEach((mem, k) => {
        const mi = idxOf(mem.id);
        if (mi === undefined) return;
        const isDreamSeed = (this.sleepState.dreamSeeds || []).some(
          (seed) => mem.title.toLowerCase().includes(String(seed).toLowerCase().slice(0, 10))
        );
        const wave = 0.5 + 0.5 * Math.sin(nowS * (isRem ? 3.2 : 1.3) + k * 0.8);
        const tgt = isDreamSeed && isRem ? 0.96 + wave * 0.2 : (isRem ? 0.24 : 0.18) + wave * (isRem ? 0.42 : 0.34);
        act[mi] = clamp(act[mi] + (tgt - act[mi]) * sBlend, 0.05, 1.2);
      });
      this.activeNodeId = isRem ? 'hippocampus' : 'thalamus';
      this.activeNodeIndex = idxOf(this.activeNodeId) ?? 6;
      this._uiEmitAccum += stepDt;
      if (this._uiEmitAccum >= 1.0) {
        this._uiEmitAccum = 0;
        this._emit();
      }
      return;
    }

    const lowEnergyDrive = sensors.mookEnergy < 30 ? clamp((34 - sensors.mookEnergy) / 28, 0.2, 1.0) : 0.08;
    const visualFatigueDrive = (sensors.visualFatigue || 0) >= 75 ? clamp(((sensors.visualFatigue || 0) - 65) / 35, 0.2, 1.0) : 0.0;
    const chartreuseDrive = clamp((sensors.chartreuse || 0) / 80, 0, 1.0);
    const fixDrive = clamp((sensors.dustyCount || 0) * 0.36 + (100 - (sensors.museumHealth ?? 100)) * 0.012, 0.08, 1.0);
    const bareWallDrive = clamp((sensors.bareWallSlots || 0) / 8, 0.12, 0.95);
    const emptyPedDrive = clamp((sensors.emptyPedestals || 0) / 5, 0.12, 0.95);
    const lowMoodDrive = clamp((75 - Math.min(sensors.mookMood ?? 80, sensors.mushMood ?? 80)) / 45, 0.1, 1.0);
    const expandDrive = sensors.canExpand ? 0.95 : clamp((sensors.decorGaps || 0) * 0.18, 0.1, 0.72);
    const voiceBoost = this.innerVoiceTimer > 0 ? 0.42 : 0;
    const gazeBoost = (lobeId) => (sensors.gazeLobeId === lobeId ? 0.26 : 0);

    // 1. Sensory & Homeostatic Excitation across the 8 Human Cortical/Subcortical Regions
    const coreTargets = {
      wernicke: clamp(0.20 + voiceBoost * 0.65 + (this.workingMemory.length > 0 ? 0.16 : 0) + gazeBoost('wernicke'), 0.12, 1.05),
      broca: clamp(0.24 + voiceBoost * 1.15 + chartreuseDrive * 0.35 + (sensors.gazeDwellSec > 2.5 ? 0.24 : 0) + gazeBoost('broca'), 0.15, 1.25),
      pfc: clamp(0.28 + fixDrive * 0.42 + expandDrive * 0.34 + voiceBoost * 0.55 + (this.workingMemory.length * 0.04) + gazeBoost('pfc'), 0.18, 1.1),
      'visual-v1': clamp(0.28 + fixDrive * 0.48 + (sensors.gazeKind !== 'room' ? 0.34 : 0.1) + gazeBoost('visual-v1'), 0.18, 1.05),
      'atelier-r': clamp(0.28 + bareWallDrive * 0.44 + emptyPedDrive * 0.38 + chartreuseDrive * 0.2 + gazeBoost('atelier-r'), 0.16, 1.05),
      amygdala: clamp(0.25 + chartreuseDrive * 0.62 + lowMoodDrive * 0.42 + (sensors.gazeKind === 'companion' ? 0.36 : 0) + gazeBoost('amygdala'), 0.14, 1.1),
      hippocampus: clamp(0.26 + chartreuseDrive * 0.3 + voiceBoost * 0.45 + (sensors.gazeDwellSec > 2 ? 0.22 : 0) + gazeBoost('hippocampus'), 0.16, 1.05),
      thalamus: clamp(0.24 + lowEnergyDrive * 0.72 + lowMoodDrive * 0.28 + fixDrive * 0.18, 0.15, 1.05),
    };

    const blend = Math.min(1, stepDt * 0.55);
    for (const [id, target] of Object.entries(coreTargets)) {
      const i = idxOf(id);
      if (i !== undefined) {
        act[i] = clamp(act[i] + (target - act[i]) * blend, 0.05, 1.2);
      }
    }

    // 2. Forward-propagate Cortical Regions -> Episodic Memory Neurons
    const memBase = CORE_BRAIN_LOBES.length + MOTOR_BRAIN_NEURONS.length;
    const activeMems = this.state.memories.slice(-(MAX_BRAIN_NODES - memBase));
    const lobeMemoryBoost = {};
    for (const l of CORE_BRAIN_LOBES) lobeMemoryBoost[l.id] = 0;

    activeMems.forEach((mem) => {
      const mIdx = idxOf(mem.id);
      if (mIdx === undefined) return;
      const p1 = idxOf(mem.parentLobeId);
      const p2 = idxOf(mem.secondLinkId);
      const pre = (p1 !== undefined ? act[p1] : 0.25) * 0.65 + (p2 !== undefined ? act[p2] : 0.2) * 0.35;
      const gazeHit =
        sensors.gazeName &&
        (mem.title.toLowerCase().includes(sensors.gazeName.toLowerCase()) ||
          sensors.gazeName.toLowerCase().includes(mem.title.toLowerCase().split(' ')[0]))
          ? 0.34
          : 0;
      const wmHit = this.workingMemory.some((w) => mem.title.toLowerCase().includes(w.toLowerCase().split(' ')[0])) ? 0.25 : 0;
      const target = clamp(pre * (0.52 + (mem.strength || 1) * 0.26) + gazeHit + wmHit, 0.08, 1.2);
      act[mIdx] = clamp(act[mIdx] + (target - act[mIdx]) * Math.min(1, stepDt * 1.35), 0.05, 1.25);
      if (mem.parentLobeId in lobeMemoryBoost) {
        lobeMemoryBoost[mem.parentLobeId] = Math.max(lobeMemoryBoost[mem.parentLobeId], act[mIdx] * 0.18);
      }
    });

    // 3. Forward-propagate Cortex + Memories + Live Museum Sensors -> 8 Motor Strip Outputs!
    // Self-driven Goal Boost: when bare walls, open plinths, dusty pedestals, or pending visitor questions exist,
    // Mook's Splat Brain charges creative/curatorial motors on its own instead of waiting for whispers!
    const pendingQuestions = (this.state.openQuestions || []).filter((q) => !q.resolved).length;
    const questionBoost = pendingQuestions > 0 ? 0.26 : 0;
    const eyeSight = sightFromFovea(sensors.observedSubject);
    const recalledArt = this.experiences.log.preferredAction(eyeSight, ['paint', 'sculpt']);
    const recalledBoost = (action) => recalledArt?.action === action ? recalledArt.score * 0.28 : 0;
    const motorNeed = {
      'act-paint': (sensors.mookEnergy >= 12 ? 1.0 : 0.1) * (0.34 + bareWallDrive * 0.68 + questionBoost + (sensors.points >= 15 ? 0.22 : 0.12) + recalledBoost('paint')),
      'act-sculpt': (sensors.mookEnergy >= 18 ? 1.0 : 0.12) * (0.30 + emptyPedDrive * 0.72 + questionBoost * 0.8 + recalledBoost('sculpt')),
      'act-fix': (sensors.mookEnergy >= 8 ? 1.0 : 0.15) * (sensors.dustyCount > 0 ? 0.56 + fixDrive * 0.64 : 0.12),
      'act-renovate': (sensors.mookEnergy >= 15 ? 1.0 : 0.1) * (sensors.canExpand ? 0.96 : 0.18 + expandDrive * 0.52),
      'act-talk': 0.20 + (sensors.points < 15 ? 0.18 : 0.08) + (this.innerVoiceTimer > 0 ? 0.14 : 0),
      'act-halo': (sensors.mookEnergy >= 8 ? 1.0 : 0.1) * (0.30 + lowMoodDrive * 0.62),
      'act-rest':
        sensors.mookEnergy < 26 || (sensors.visualFatigue || 0) >= 84
          ? 1.18
          : (sensors.chartreuse || 0) > 54
            ? 0.98
            : 0.08 + lowEnergyDrive * 0.55 + visualFatigueDrive * 0.65,
      'act-grow': 0.18 + (sensors.gazeDwellSec > 3.0 ? 0.30 : 0.06) + (activeMems.length < 10 ? 0.16 : 0.04),
    };

    let hottestIdx = 0;
    let hottestVal = -1;

    for (const m of MOTOR_BRAIN_NEURONS) {
      const idx = idxOf(m.id);
      if (idx === undefined) continue;
      let parentSum = 0;
      for (const pId of m.parents) {
        const pi = idxOf(pId);
        parentSum += (pi !== undefined ? act[pi] : 0.3) + (lobeMemoryBoost[pId] || 0);
      }
      const parentAvg = parentSum / Math.max(1, m.parents.length);
      const synWeight = clamp(this.state.motorWeights[m.id] ?? 1.0, 0.15, 2.2);
      const cdFactor = this.motorCooldowns[m.id] > 0 ? 0.22 : 1.0;
      const target = clamp((parentAvg * 0.45 + (motorNeed[m.id] || 0.2) * 0.62) * synWeight * cdFactor, 0.04, 1.18);
      act[idx] = clamp(act[idx] + (target - act[idx]) * Math.min(1, stepDt * 0.45), 0.04, 1.18);

      if (act[idx] > hottestVal) {
        hottestVal = act[idx];
        hottestIdx = idx;
      }
    }

    const all = this.getAllNodes();
    if (all[hottestIdx]) {
      this.activeNodeId = all[hottestIdx].id;
      this.activeNodeIndex = hottestIdx;
    }

    this._uiEmitAccum += stepDt;
    if (this._uiEmitAccum >= 1.6) {
      this._uiEmitAccum = 0;
      this._emit();
    }
  }

  pollMotorDecision(sensors, { force = false, threshold = 0.78 } = {}) {
    if (sensors) {
      this.stepNeuralNetwork(0.3, sensors);
    }
    const idxOf = (id) => this._nodeIndexMap.get(id);

    let bestMotor = null;
    let bestAct = -1;
    for (const m of MOTOR_BRAIN_NEURONS) {
      if (!force && this.motorCooldowns[m.id] > 0) continue;
      if (m.id === 'act-fix' && sensors && sensors.dustyCount === 0 && (sensors.museumHealth ?? 100) >= 98 && !force) continue;
      const i = idxOf(m.id);
      const a = i !== undefined ? this.nodeActivations[i] : 0;
      if (a > bestAct) {
        bestAct = a;
        bestMotor = m;
      }
    }

    if (!bestMotor || (!force && bestAct < threshold)) {
      return null;
    }

    let topLobe = CORE_BRAIN_LOBES[2]; // PFC default
    let topLobeAct = -1;
    for (const l of CORE_BRAIN_LOBES) {
      const a = this.nodeActivations[idxOf(l.id) ?? 0] || 0;
      const bonus = bestMotor.parents.includes(l.id) ? 0.25 : 0;
      if (a + bonus > topLobeAct) {
        topLobeAct = a + bonus;
        topLobe = l;
      }
    }

    let topMemory = null;
    let topMemAct = -1;
    for (const mem of this.state.memories) {
      const mi = idxOf(mem.id);
      if (mi === undefined) continue;
      const a = this.nodeActivations[mi] || 0;
      const affinity = bestMotor.parents.includes(mem.parentLobeId) ? 0.2 : 0;
      if (a + affinity > topMemAct) {
        topMemAct = a + affinity;
        topMemory = mem;
      }
    }

    const mIdx = idxOf(bestMotor.id);
    if (mIdx !== undefined) {
      this.nodeActivations[mIdx] = 1.25;
      this.activeNodeId = bestMotor.id;
      this.activeNodeIndex = mIdx;
    }
    this.motorCooldowns[bestMotor.id] = bestMotor.id === 'act-rest' ? 28 : bestMotor.id === 'act-fix' ? 14 : 24;
    this.wispColor.set(bestMotor.color);
    this.wispIntensity = 0.92;

    const pct = Math.min(100, Math.round(bestAct * 100));
    const traceSummary = topMemory
      ? `${topLobe.shortName} → "${topMemory.title}" → ${bestMotor.icon} ${bestMotor.shortName} (${pct}%)`
      : `${topLobe.shortName} → ${bestMotor.icon} ${bestMotor.shortName} (${pct}%)`;

    this.lastDecision = {
      motorId: bestMotor.id,
      motor: bestMotor,
      activation: bestAct,
      topLobe,
      topMemory,
      traceSummary,
      at: Date.now(),
    };
    this.state.totalDecisions = (this.state.totalDecisions || 0) + 1;
    this.state.lastActiveNote = `Brain fired: ${traceSummary}`;
    this._save();
    this._emit();

    return this.lastDecision;
  }

  reinforceMotor(motorId, delta = 0.14, reason = 'learning') {
    if (!motorId || !(motorId in this.state.motorWeights)) return null;
    const prev = this.state.motorWeights[motorId] ?? 1.0;
    const next = clamp(Number((prev + delta).toFixed(2)), 0.2, 2.0);
    this.state.motorWeights[motorId] = next;
    const motor = MOTOR_BRAIN_NEURONS.find((m) => m.id === motorId);
    this.state.lastActiveNote = `Synaptic weight ${motor?.shortName || motorId}: ${prev.toFixed(2)} → ${next.toFixed(2)} (${reason})`;
    this._save();
    this.rebuildSplats();
    this.fireNode(motorId, delta >= 0 ? 1.15 : 0.35);
    return { motorId, prev, next };
  }

  buildThoughtNode({
    title,
    detail = '',
    parentLobeId = null,
    secondLinkId = null,
    color = null,
    synCode = null,
    source = 'experience',
  }) {
    const cleanTitle = this._cleanMemoryTitle(title || 'New Memory');
    if (!cleanTitle) return null;

    const existing = this.state.memories.find((m) => m.title.toLowerCase() === cleanTitle.toLowerCase());
    if (existing) {
      if (detail && detail !== existing.detail) {
        this.experiences.log.remember({ label: cleanTitle, note: detail });
        this.experiences.save();
      }
      existing.strength = Math.min(2.0, (existing.strength || 1.0) + 0.25);
      this.pushWorkingMemory(existing.title);
      this.state.lastActiveNote = `Hippocampus reinforced "${existing.title}" inside my skull.`;
      this._save();
      this.rebuildSplats();
      this.fireNode(existing.id, 1.15, detail || existing.detail);
      return { node: existing, isNew: false };
    }

    const lobeId = this._normalizeLobeId(parentLobeId || this.classifyLobe(`${cleanTitle} ${detail}`));
    const parentLobe = CORE_BRAIN_LOBES.find((l) => l.id === lobeId) || CORE_BRAIN_LOBES[6];
    const altLobe =
      secondLinkId
        ? this._normalizeLobeId(secondLinkId)
        : lobeId === 'hippocampus'
          ? 'pfc'
          : 'hippocampus';

    const isPinned = PROTECTED_MEMORY_SOURCES.has(source);
    const node = {
      id: `mem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      title: cleanTitle,
      detail: detail || `Consolidated in Hippocampus & wired to ${parentLobe.name}.`,
      parentLobeId: parentLobe.id,
      secondLinkId: altLobe !== parentLobe.id ? altLobe : 'hippocampus',
      color: color || parentLobe.color,
      synCode: synCode ?? parentLobe.synCode,
      source,
      pinned: isPinned,
      strength: isPinned ? 1.35 : 1.0,
      createdAt: Date.now(),
    };

    // Always store visitor-taught, quest, and identity memories in the non-evictable Long-Term Vault!
    if (isPinned) {
      if (!Array.isArray(this.state.longTermFacts)) this.state.longTermFacts = [];
      const fIdx = this.state.longTermFacts.findIndex((f) => f.title.toLowerCase() === cleanTitle.toLowerCase());
      if (fIdx >= 0) this.state.longTermFacts[fIdx] = { ...this.state.longTermFacts[fIdx], ...node };
      else this.state.longTermFacts.push(node);
      if (this.state.longTermFacts.length > 160) {
        this.state.longTermFacts = this.state.longTermFacts.slice(-160);
      }
      // Automatically capture visitor identity if this memory introduces a visitor!
      this.recordVisitorFromText(`${cleanTitle} ${detail}`, { skipNode: true });
    }

    const maxMemories = MAX_BRAIN_NODES - CORE_BRAIN_LOBES.length - MOTOR_BRAIN_NEURONS.length;
    this.state.memories.push(node);
    this.experiences.log.importLegacy([node]);
    this.experiences.save();
    if (this.state.memories.length > maxMemories) {
      // NEVER evict visitor-taught / pinned memories for auto-generated art/eye logs!
      const evictIdx = this.state.memories.findIndex((m) => !m.pinned && !PROTECTED_MEMORY_SOURCES.has(m.source));
      if (evictIdx >= 0) {
        this.state.memories.splice(evictIdx, 1);
      } else {
        this.state.memories = this.state.memories.slice(-maxMemories);
      }
    }
    this.pushWorkingMemory(node.title);
    this.state.totalThoughtsBuilt += 1;
    this.state.lastActiveNote = `Hippocampus wired "${node.title}" to ${parentLobe.shortName}!`;
    this._save();

    this.rebuildSplats();
    this.growthPulse = 1.0;
    this.lastGrownIdx = this._nodeIndexMap.get(node.id) ?? -1;
    this.fireNode(node.id, 1.25, node.detail);
    return { node, isNew: true };
  }

  fireNode(nodeId, intensity = 1.05, note = null) {
    const mapped = LOBE_ALIAS[nodeId] || nodeId;
    const idx = this._nodeIndexMap?.get(mapped);
    if (idx !== undefined) {
      this.activeNodeId = mapped;
      this.activeNodeIndex = idx;
      this.nodeActivations[idx] = clamp(Math.max(this.nodeActivations[idx], intensity), 0.1, 1.35);
    }
    this.wispIntensity = Math.min(1.0, Math.max(this.wispIntensity, intensity * 0.72));
    const found = this.getAllNodes().find((n) => n.id === mapped);
    this.wispColor.set(found?.color || '#c76bff');
    if (note) this.state.lastActiveNote = note;
    this._emit();
  }

  /**
   * Feeds Mook's live 15-ray eye-level retinotopic depth scan directly into his occipital
   * Visual Cortex (V1) inside his 3D Splat Brain!
   */
  updateVisualField(rayClearances, status = null) {
    if (rayClearances && rayClearances.length === 15) {
      for (let i = 0; i < 15; i++) {
        this.visionRays[i] = clamp(rayClearances[i], 0, 1);
      }
    }
    if (status) {
      this.visionStatus = { ...this.visionStatus, ...status };
      if (status.minClearance < 1.35) {
        const urgency = clamp((1.5 - status.minClearance) / 1.1, 0.35, 1.3);
        this.nodeActivations[3] = Math.max(this.nodeActivations[3], urgency);
        this.nodeActivations[2] = Math.max(this.nodeActivations[2], urgency * 0.85);
      }
    }
  }

  /**
   * Streams Mook's LIVE 12x8 Eye-Cam RGB retinal mosaic directly into the 96 occipital V1
   * splat photoreceptors inside his 3D skull so visual information truly enters his Splat Brain!
   */
  updateRetinalImage(grid12x8, foveaSubject = null, sceneMeta = null) {
    if (grid12x8 && grid12x8.length >= 12 * 8 * 3) {
      this.liveRetinaGrid.set(grid12x8.subarray(0, 12 * 8 * 3));
      const colAttr = this.pointsMesh?.geometry?.getAttribute?.('aColor');
      if (colAttr && this._v1RetinaSplatStart >= 0) {
        const arr = colAttr.array;
        const base = this._v1RetinaSplatStart * 3;
        for (let i = 0; i < 12 * 8 * 3; i++) {
          if (base + i < arr.length) {
            arr[base + i] = this.liveRetinaGrid[i];
          }
        }
        colAttr.needsUpdate = true;
      }
    }
    this.liveFoveaSubject = foveaSubject || null;
    this.liveSceneMeta = sceneMeta || null;

    if (foveaSubject) {
      const salience = clamp(0.45 + (foveaSubject.edgeComplexity || 0.25) * 0.55 + (foveaSubject.isSculpture ? 0.22 : 0), 0.3, 1.25)
        * (sceneMeta?.attentionGain ?? 1);
      this.nodeActivations[3] = Math.max(this.nodeActivations[3], salience);
      if (foveaSubject.isSculpture || foveaSubject.kind === 'painting' || foveaSubject.kind === 'visitor-image') {
        this.nodeActivations[4] = Math.max(this.nodeActivations[4], salience * 0.88);
      }
    }
  }

  /**
   * Consolidates a real eye-sampled sculpture/artwork observation into Mook's persistent
   * Visual Engram Memory inside his Splat Brain (strengthened across repeated viewings!).
   */
  encodeVisualObservation(obs) {
    if (!obs || !obs.subject) return null;
    if (!Array.isArray(this.state.visualEngrams)) this.state.visualEngrams = [];
    const cleanSubject = this._cleanMemoryTitle(obs.subject);
    if (!cleanSubject) return null;
    const key = cleanSubject.toLowerCase();
    const existing = this.state.visualEngrams.find((e) => obs.id ? e.subjectId === obs.id : !e.subjectId && e.subject.toLowerCase() === key);

    if (existing) {
      const alpha = 0.35;
      existing.observations = (existing.observations || 1) + 1;
      existing.aspectRatio = Number(((existing.aspectRatio || 1) * (1 - alpha) + (obs.aspectRatio || 1) * alpha).toFixed(2));
      existing.topMass = Number(((existing.topMass || 0.33) * (1 - alpha) + (obs.topMass || 0.33) * alpha).toFixed(2));
      existing.midMass = Number(((existing.midMass || 0.34) * (1 - alpha) + (obs.midMass || 0.34) * alpha).toFixed(2));
      existing.botMass = Number(((existing.botMass || 0.33) * (1 - alpha) + (obs.botMass || 0.33) * alpha).toFixed(2));
      existing.symmetry = Number(((existing.symmetry || 0.7) * (1 - alpha) + (obs.symmetry || 0.7) * alpha).toFixed(2));
      existing.edgeComplexity = Number(((existing.edgeComplexity || 0.35) * (1 - alpha) + (obs.edgeComplexity || 0.35) * alpha).toFixed(2));
      if (Array.isArray(obs.paletteHexes) && obs.paletteHexes.length) existing.paletteHexes = obs.paletteHexes.slice(0, 4);
      if (Array.isArray(obs.paletteNames) && obs.paletteNames.length) existing.paletteNames = obs.paletteNames.slice(0, 4);
      if (Array.isArray(obs.grid8x8) && obs.grid8x8.length === 64) existing.grid8x8 = obs.grid8x8;
      existing.lightMood = obs.lightMood || existing.lightMood;
      existing.updatedAt = Date.now();
      this._save();
      return { engram: existing, isNew: false };
    }

    const engram = {
      id: `vis-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      subject: cleanSubject,
      subjectId: obs.id || null,
      kind: obs.kind || 'exhibit',
      isSculpture: Boolean(obs.isSculpture),
      paletteHexes: (obs.paletteHexes || []).slice(0, 4),
      paletteNames: (obs.paletteNames || []).slice(0, 4),
      aspectRatio: obs.aspectRatio || 1.0,
      topMass: obs.topMass ?? 0.33,
      midMass: obs.midMass ?? 0.34,
      botMass: obs.botMass ?? 0.33,
      symmetry: obs.symmetry ?? 0.7,
      edgeComplexity: obs.edgeComplexity ?? 0.35,
      lightBias: obs.lightBias ?? 0,
      lightMood: obs.lightMood || 'sunlit gallery',
      grid8x8: Array.isArray(obs.grid8x8) && obs.grid8x8.length === 64 ? obs.grid8x8 : null,
      observations: 1,
      updatedAt: Date.now(),
    };
    this.state.visualEngrams.push(engram);
    if (this.state.visualEngrams.length > 36) {
      this.state.visualEngrams = this.state.visualEngrams.slice(-36);
    }

    this.buildThoughtNode({
      title: cleanSubject,
      detail: `Visual engram from Mook's eyes: ${engram.paletteNames.slice(0, 3).join(', ') || 'gallery tones'}, aspect ${engram.aspectRatio}, symmetry ${Math.round(engram.symmetry * 100)}%.`,
      parentLobeId: 'visual-v1',
      secondLinkId: 'atelier-r',
      color: engram.paletteHexes[0] || '#00f5a0',
      source: 'eye-vision',
    });
    this._save();
    return { engram, isNew: true };
  }

  rememberArtOutcome(observation, action, evaluation, extra = {}) {
    const sight = sightFromFovea(observation);
    if (!sight || !Number.isFinite(evaluation?.overallPct)) return null;
    const entry = this.experiences.log.remember({ sight, action, outcome: evaluation.overallPct / 100, ...extra });
    this.experiences.save();
    return entry;
  }

  /**
   * Recalls a stored real eye-sampled Visual Engram from Mook's Splat Brain (just like math recall!).
   */
  recallVisualEngram(queryText = '') {
    const engrams = this.state.visualEngrams || [];
    if (!engrams.length) return null;
    const raw = String(queryText || '').trim().toLowerCase();
    if (!raw) return engrams[engrams.length - 1];

    const words = raw.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
    let best = null;
    let bestScore = 0;
    for (const e of engrams) {
      const hay = `${e.subject} ${(e.paletteNames || []).join(' ')} ${e.kind}`.toLowerCase();
      let score = 0;
      if (hay.includes(raw) || raw.includes(e.subject.toLowerCase())) score += 6.0;
      for (const w of words) {
        if (hay.includes(w)) score += 2.2;
      }
      if (score > bestScore) {
        bestScore = score;
        best = e;
      }
    }
    if (best && bestScore >= 2.2) {
      this.nodeActivations[3] = Math.max(this.nodeActivations[3], 1.1);
      this.nodeActivations[4] = Math.max(this.nodeActivations[4], 1.05);
      this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.1);
      return { ...best, source: 'brain-engram' };
    }
    return null;
  }

  /**
   * Returns Mook's unified Painting & Sculpting Neural Mastery stored inside his Splat Brain.
   */
  getArtMastery() {
    const a = this.state.artMastery || {
      colorAccuracy: 0.34,
      proportionControl: 0.30,
      formComplexity: 0.28,
      compositionBalance: 0.32,
      paintStudies: 0,
      sculptStudies: 0,
      lastCritique: null,
      fidelityHistory: [],
    };
    const mean = (a.colorAccuracy + a.proportionControl + a.formComplexity + a.compositionBalance) / 4;
    const artLevel = Math.max(1, Math.min(10, Math.floor(1 + mean * 9.6)));
    const hist = Array.isArray(a.fidelityHistory) ? a.fidelityHistory : [];
    const trend = hist.length >= 2 ? hist[hist.length - 1] - hist[Math.max(0, hist.length - 4)] : 0;
    return {
      ...a,
      overallMasteryPct: Math.round(mean * 100),
      artLevel,
      trend,
      visualEngramCount: (this.state.visualEngrams || []).length,
    };
  }

  /**
   * TRUE LEARN-BY-DOING UPDATE: Called after every Painting OR Sculpture using real visual
   * self-critique scores (comparing Mook's output against what his eyes saw!).
   */
  learnFromArtAttempt({ mode = 'paint', subject = 'Study', evaluation = null, feedbackBoost = 0 } = {}) {
    if (!this.state.artMastery) {
      this.state.artMastery = {
        colorAccuracy: 0.34,
        proportionControl: 0.30,
        formComplexity: 0.28,
        compositionBalance: 0.32,
        paintStudies: 0,
        sculptStudies: 0,
        lastCritique: null,
        fidelityHistory: [],
      };
    }
    const a = this.state.artMastery;
    const ev = evaluation || {
      colorPct: Math.round(a.colorAccuracy * 100),
      proportionPct: Math.round(a.proportionControl * 100),
      formPct: Math.round(a.formComplexity * 100),
      balancePct: Math.round(a.compositionBalance * 100),
      overallPct: Math.round(((a.colorAccuracy + a.proportionControl + a.formComplexity + a.compositionBalance) / 4) * 100),
    };

    const skills = [
      { key: 'colorAccuracy', label: 'color matching', pct: ev.colorPct },
      { key: 'proportionControl', label: 'proportions', pct: ev.proportionPct },
      { key: 'formComplexity', label: 'form & detail', pct: ev.formPct },
      { key: 'compositionBalance', label: 'composition balance', pct: ev.balancePct },
    ];
    skills.sort((x, y) => x.pct - y.pct);
    const weakest = skills[0];

    const deltas = {};
    for (const sk of skills) {
      const cur = a[sk.key] ?? 0.3;
      const err = Math.max(0.05, 1 - sk.pct / 100);
      const focusMult = sk.key === weakest.key ? 1.55 : 0.85;
      const delta = Number(((1 - cur) * (0.032 + err * 0.055 + feedbackBoost * 0.05) * focusMult).toFixed(3));
      const next = clamp(Number((cur + delta).toFixed(3)), 0.15, 0.98);
      deltas[sk.key] = { prev: cur, next, delta: Number((next - cur).toFixed(3)) };
      a[sk.key] = next;
    }

    if (mode === 'sculpt') a.sculptStudies = (a.sculptStudies || 0) + 1;
    else a.paintStudies = (a.paintStudies || 0) + 1;

    const hist = Array.isArray(a.fidelityHistory) ? a.fidelityHistory : [];
    hist.push(Math.round(ev.overallPct));
    a.fidelityHistory = hist.slice(-16);

    const wDelta = deltas[weakest.key];
    const lesson = `Looked back at my ${mode === 'sculpt' ? 'sculpture' : 'painting'} of "${subject}": ${ev.overallPct}% visual match (Color ${ev.colorPct}%, Proportion ${ev.proportionPct}%, Form ${ev.formPct}%). Tightened ${weakest.label} (${Math.round(wDelta.prev * 100)}% → ${Math.round(wDelta.next * 100)}%) in my Splat Brain!`;

    a.lastCritique = {
      mode,
      subject,
      ...ev,
      biggestGap: weakest.label,
      lesson,
      deltas,
      at: Date.now(),
    };

    this.nodeActivations[3] = Math.max(this.nodeActivations[3], 1.15);
    this.nodeActivations[4] = Math.max(this.nodeActivations[4], 1.25);
    this.nodeActivations[2] = Math.max(this.nodeActivations[2], 1.05);
    this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.12);
    this.reinforceMotor(mode === 'sculpt' ? 'act-sculpt' : 'act-paint', 0.04, `${mode} study (${ev.overallPct}% match)`);
    this.triggerInnerVoice(lesson, `V1 ↔ ATELIER · LEARNED (${ev.overallPct}%)`, 7.5);
    this.state.lastActiveNote = lesson;
    this._save();
    this._emit();

    return { mastery: this.getArtMastery(), critique: a.lastCritique };
  }

  /**
   * Direct Visitor art coaching (just like teaching math!) — lets Sean target specific visual-motor skills!
   */
  coachArtSkill(directiveText = '') {
    const lower = String(directiveText || '').toLowerCase();
    if (!this.state.artMastery) this.getArtMastery();
    const a = this.state.artMastery;
    const boosted = [];

    const bump = (key, label, amt = 0.075) => {
      const prev = a[key] ?? 0.3;
      const next = clamp(Number((prev + (1 - prev) * amt * 1.4).toFixed(3)), 0.15, 0.98);
      a[key] = next;
      boosted.push(`${label} (${Math.round(prev * 100)}% → ${Math.round(next * 100)}%)`);
    };

    if (/\b(colors?|colours?|pigments?|palettes?|shades?|tones?|hues?|light(?:ing)?)\b/.test(lower)) bump('colorAccuracy', 'color accuracy');
    if (/\b(proportions?|shapes?|silhouettes?|scales?|sizes?|wide|tall|narrow|symmetry)\b/.test(lower)) bump('proportionControl', 'proportions');
    if (/\b(details?|forms?|depths?|textures?|intricate|hatch(?:ing)?|limbs?|sculpt(?:ing|ure)?|3d|layers?)\b/.test(lower)) bump('formComplexity', 'form & detail');
    if (/\b(compos\w*|balanc\w*|fram\w*|space|rhythm|layout)\b/.test(lower)) bump('compositionBalance', 'composition balance');

    if (boosted.length === 0) return null;

    this.nodeActivations[0] = Math.max(this.nodeActivations[0], 1.1);
    this.nodeActivations[3] = Math.max(this.nodeActivations[3], 1.05);
    this.nodeActivations[4] = Math.max(this.nodeActivations[4], 1.25);
    this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.15);
    const summary = boosted.join(', ');
    this.buildThoughtNode({
      title: `Art Lesson: ${boosted[0].split('(')[0].trim()}`,
      detail: `Coached by visitor ("${directiveText.slice(0, 60)}"): ${summary}.`,
      parentLobeId: 'atelier-r',
      secondLinkId: 'visual-v1',
      color: '#ff9824',
      source: 'art-coaching',
    });
    this._save();
    this._emit();
    return { summary, mastery: this.getArtMastery() };
  }

  /**
   * Returns viewer like + feedback state for a single artwork ID.
   */
  getArtworkFeedback(artId) {
    const id = String(artId || '').trim();
    const map = this.state.artFeedback || {};
    const entry = id && map[id] ? map[id] : null;
    const likedByMe = Boolean(id && this._myArtLikes?.liked?.[id]);
    const myTags = id && Array.isArray(this._myArtLikes?.tags?.[id]) ? [...this._myArtLikes.tags[id]] : [];
    const baseTags = { colors: 0, shape: 0, detail: 0, balance: 0, refine: 0, ...(entry?.tags || {}) };
    return {
      artId: id,
      title: entry?.title || '',
      kind: entry?.kind || 'artwork',
      artist: entry?.artist || 'Mook',
      likes: Math.max(likedByMe ? 1 : 0, Number(entry?.likes || 0)),
      likedByMe,
      tags: baseTags,
      myTags,
      lastFeedbackAt: entry?.lastFeedbackAt || 0,
    };
  }

  /**
   * Summarizes total viewer likes, most-loved artworks, and top praised artistic traits.
   */
  getArtFeedbackSummary() {
    const map = this.state.artFeedback || {};
    const entries = Object.values(map).filter((e) => e && (e.likes > 0 || Object.values(e.tags || {}).some((v) => v > 0)));
    let totalLikes = 0;
    const tagTotals = { colors: 0, shape: 0, detail: 0, balance: 0, refine: 0 };
    for (const e of entries) {
      totalLikes += Math.max(0, Number(e.likes || 0));
      for (const k of Object.keys(tagTotals)) {
        tagTotals[k] += Math.max(0, Number(e.tags?.[k] || 0));
      }
    }
    const topArtworks = [...entries]
      .filter((e) => (e.likes || 0) > 0)
      .sort((a, b) => (b.likes || 0) - (a.likes || 0) || (b.lastFeedbackAt || 0) - (a.lastFeedbackAt || 0))
      .slice(0, 6)
      .map((e) => ({ artId: e.artId, title: e.title, kind: e.kind, likes: e.likes }));

    const tagLabels = { colors: 'Color', shape: 'Shape', detail: 'Detail', balance: 'Balance' };
    const topTags = Object.entries(tagLabels)
      .map(([k, label]) => ({ key: k, label, count: tagTotals[k] || 0 }))
      .filter((t) => t.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    return {
      totalLikes,
      likedArtworkCount: entries.filter((e) => (e.likes || 0) > 0).length,
      topArtworks,
      topTags,
      refineCount: tagTotals.refine || 0,
    };
  }

  exportArtFeedback() {
    const map = this.state.artFeedback || {};
    const out = {};
    for (const [id, e] of Object.entries(map)) {
      if (!e || typeof e !== 'object') continue;
      const likes = Math.max(0, Math.round(Number(e.likes || 0)));
      const tags = {
        colors: Math.max(0, Math.round(Number(e.tags?.colors || 0))),
        shape: Math.max(0, Math.round(Number(e.tags?.shape || 0))),
        detail: Math.max(0, Math.round(Number(e.tags?.detail || 0))),
        balance: Math.max(0, Math.round(Number(e.tags?.balance || 0))),
        refine: Math.max(0, Math.round(Number(e.tags?.refine || 0))),
      };
      if (likes === 0 && Object.values(tags).every((v) => v === 0)) continue;
      out[id] = {
        artId: id,
        title: String(e.title || 'Museum Work').slice(0, 48),
        kind: String(e.kind || 'artwork').slice(0, 24),
        artist: String(e.artist || 'Mook').slice(0, 36),
        likes,
        tags,
        lastFeedbackAt: Number(e.lastFeedbackAt) || Date.now(),
      };
    }
    return out;
  }

  mergeSharedArtFeedback(sharedMap) {
    if (!sharedMap || typeof sharedMap !== 'object') return false;
    if (!this.state.artFeedback) this.state.artFeedback = {};
    let changed = false;
    for (const [id, inc] of Object.entries(sharedMap)) {
      if (!id || !inc || typeof inc !== 'object') continue;
      const cur = this.state.artFeedback[id];
      const mergedLikes = Math.max(Number(cur?.likes || 0), Number(inc.likes || 0));
      const mergedTags = {
        colors: Math.max(Number(cur?.tags?.colors || 0), Number(inc.tags?.colors || 0)),
        shape: Math.max(Number(cur?.tags?.shape || 0), Number(inc.tags?.shape || 0)),
        detail: Math.max(Number(cur?.tags?.detail || 0), Number(inc.tags?.detail || 0)),
        balance: Math.max(Number(cur?.tags?.balance || 0), Number(inc.tags?.balance || 0)),
        refine: Math.max(Number(cur?.tags?.refine || 0), Number(inc.tags?.refine || 0)),
      };
      if (
        !cur ||
        mergedLikes !== cur.likes ||
        Object.keys(mergedTags).some((k) => mergedTags[k] !== (cur.tags?.[k] || 0))
      ) {
        this.state.artFeedback[id] = {
          artId: id,
          title: String(inc.title || cur?.title || 'Museum Work').slice(0, 48),
          kind: String(inc.kind || cur?.kind || 'artwork').slice(0, 24),
          artist: String(inc.artist || cur?.artist || 'Mook').slice(0, 36),
          likes: mergedLikes,
          tags: mergedTags,
          lastFeedbackAt: Math.max(Number(cur?.lastFeedbackAt || 0), Number(inc.lastFeedbackAt || 0)) || Date.now(),
        };
        changed = true;
      }
    }
    if (changed) {
      this._save();
      this._emit();
    }
    return changed;
  }

  /**
   * TRUE VIEWER-FEEDBACK LEARNING: When a visitor likes an artwork or taps a feedback chip
   * (`colors`, `shape`, `detail`, `balance`, `refine`), wires real Hebbian reinforcement,
   * Art Cortex skill calibration, Visual Engram priority, and Hippocampal taste memory
   * directly into Mook's 3D Splat Brain!
   */
  recordArtFeedback({
    artId,
    title = 'Museum Artwork',
    kind = 'artwork',
    artist = 'Mook',
    action = 'toggle-like',
    tag = null,
    paletteHexes = [],
    styleMeta = null,
  } = {}) {
    const id = String(artId || '').trim();
    if (!id) return null;
    if (!this.state.artFeedback) this.state.artFeedback = {};
    if (!this.state.artMastery) this.getArtMastery();
    const a = this.state.artMastery;

    const cleanTitle = String(title || 'Museum Artwork').trim().slice(0, 48);
    const existing = this.state.artFeedback[id] || {
      artId: id,
      title: cleanTitle,
      kind,
      artist,
      likes: 0,
      tags: { colors: 0, shape: 0, detail: 0, balance: 0, refine: 0 },
      lastFeedbackAt: Date.now(),
    };
    existing.title = cleanTitle;
    existing.kind = kind || existing.kind;
    existing.artist = artist || existing.artist;
    existing.tags = { colors: 0, shape: 0, detail: 0, balance: 0, refine: 0, ...(existing.tags || {}) };
    this.state.artFeedback[id] = existing;

    const isPainting = /paint|canvas|sketch|geov/i.test(kind);
    const isMookWork = /mook/i.test(kind) || /mook/i.test(artist) || Boolean(styleMeta?.builtByMook);

    const bumpSkill = (key, label, strength = 0.055) => {
      const prev = a[key] ?? 0.34;
      const next = clamp(Number((prev + (1 - prev) * strength).toFixed(3)), 0.15, 0.98);
      a[key] = next;
      return `${label} (${Math.round(prev * 100)}% → ${Math.round(next * 100)}%)`;
    };

    if (action === 'toggle-like') {
      const wasLiked = Boolean(this._myArtLikes.liked[id]);
      if (wasLiked) {
        delete this._myArtLikes.liked[id];
        existing.likes = Math.max(0, Number(existing.likes || 1) - 1);
        existing.lastFeedbackAt = Date.now();
        this._saveMyArtLikes();
        this._save();
        this._emit();
        return {
          ok: true,
          action: 'unliked',
          likedByMe: false,
          likes: existing.likes,
          tags: { ...existing.tags },
          myTags: [...(this._myArtLikes.tags[id] || [])],
          mastery: this.getArtMastery(),
          learnedSummary: null,
          isMookWork,
        };
      }

      // NEW VIEWER LIKE → real dopamine/Hebbian Splat Brain reinforcement!
      this._myArtLikes.liked[id] = true;
      existing.likes = Math.max(0, Number(existing.likes || 0)) + 1;
      existing.lastFeedbackAt = Date.now();

      const motorId = isPainting ? 'act-paint' : 'act-sculpt';
      this.reinforceMotor(motorId, isMookWork ? 0.08 : 0.05, `viewer liked "${cleanTitle}"`);

      // Calibrate Mook's Art Cortex gently from what viewers love
      const d1 = isPainting
        ? bumpSkill('colorAccuracy', 'color harmony', 0.042)
        : bumpSkill('proportionControl', 'sculpt proportions', 0.042);
      const d2 = bumpSkill('compositionBalance', 'composition', 0.032);

      // Fire Amygdala (reward/joy) + Atelier-R + Visual V1 + Hippocampus + Broca!
      this.nodeActivations[5] = Math.max(this.nodeActivations[5], 1.32);
      this.nodeActivations[4] = Math.max(this.nodeActivations[4], 1.28);
      this.nodeActivations[3] = Math.max(this.nodeActivations[3], 1.15);
      this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.2);
      this.nodeActivations[1] = Math.max(this.nodeActivations[1], 1.08);
      this.pushWorkingMemory(`♥ ${cleanTitle}`);

      // Strengthen or wire a Hippocampal taste memory so Mook truly remembers viewer favorites!
      this.buildThoughtNode({
        title: `Loved: ${cleanTitle}`.slice(0, 40),
        detail: `Viewer liked "${cleanTitle}" (♥ ${existing.likes}) — reinforcing ${isPainting ? 'painting' : 'sculpting'} pathways & ${d1}.`,
        parentLobeId: 'atelier-r',
        secondLinkId: 'amygdala',
        color: paletteHexes[0] || '#ff477e',
        source: 'viewer-like',
      });

      const brocaLine = isMookWork
        ? `A visitor liked my ${isPainting ? 'painting' : 'sculpture'} "${cleanTitle}" (♥ ${existing.likes})! Locking in ${d1} inside my Splat Brain!`
        : `A visitor loved "${cleanTitle}" (♥ ${existing.likes})! Saving its aesthetic as inspiration in my Hippocampus & Atelier!`;
      this.triggerInnerVoice(brocaLine, `AMYGDALA ↔ ATELIER · ♥ LIKED`, 7.2);
      this.state.lastActiveNote = brocaLine;

      this._saveMyArtLikes();
      this._save();
      this._emit();
      return {
        ok: true,
        action: 'liked',
        likedByMe: true,
        likes: existing.likes,
        tags: { ...existing.tags },
        myTags: [...(this._myArtLikes.tags[id] || [])],
        mastery: this.getArtMastery(),
        learnedSummary: `${d1}, ${d2}`,
        brocaThought: brocaLine,
        isMookWork,
      };
    }

    if (action === 'tag' && tag && Object.prototype.hasOwnProperty.call(existing.tags, tag)) {
      const curMyTags = Array.isArray(this._myArtLikes.tags[id]) ? this._myArtLikes.tags[id] : [];
      if (curMyTags.includes(tag)) {
        return {
          ok: true,
          action: 'tag-duplicate',
          tag,
          likedByMe: Boolean(this._myArtLikes.liked[id]),
          likes: existing.likes,
          tags: { ...existing.tags },
          myTags: [...curMyTags],
          mastery: this.getArtMastery(),
          learnedSummary: null,
          isMookWork,
        };
      }

      curMyTags.push(tag);
      this._myArtLikes.tags[id] = curMyTags;
      existing.tags[tag] = Number(existing.tags[tag] || 0) + 1;
      existing.lastFeedbackAt = Date.now();

      let deltaTxt = '';
      let brocaLine = '';
      if (tag === 'colors') {
        deltaTxt = bumpSkill('colorAccuracy', 'color accuracy', 0.068);
        brocaLine = `Viewer praised the colors on "${cleanTitle}" — calibrating ${deltaTxt}!`;
      } else if (tag === 'shape') {
        deltaTxt = bumpSkill('proportionControl', 'shape & proportions', 0.068);
        brocaLine = `Viewer praised the silhouette & shape on "${cleanTitle}" — calibrating ${deltaTxt}!`;
      } else if (tag === 'detail') {
        deltaTxt = bumpSkill('formComplexity', 'form & detail', 0.068);
        brocaLine = `Viewer praised the form & detail on "${cleanTitle}" — calibrating ${deltaTxt}!`;
      } else if (tag === 'balance') {
        deltaTxt = bumpSkill('compositionBalance', 'composition balance', 0.068);
        brocaLine = `Viewer praised the balance on "${cleanTitle}" — calibrating ${deltaTxt}!`;
      } else if (tag === 'refine') {
        const skills = [
          { key: 'colorAccuracy', label: 'color matching', val: a.colorAccuracy ?? 0.34 },
          { key: 'proportionControl', label: 'proportions', val: a.proportionControl ?? 0.30 },
          { key: 'formComplexity', label: 'form & detail', val: a.formComplexity ?? 0.28 },
          { key: 'compositionBalance', label: 'composition balance', val: a.compositionBalance ?? 0.32 },
        ].sort((x, y) => x.val - y.val);
        const weakest = skills[0];
        deltaTxt = bumpSkill(weakest.key, weakest.label, 0.058);
        brocaLine = `Constructive feedback on "${cleanTitle}"! Focusing my PFC & Atelier on tightening ${deltaTxt} next study.`;
        this.buildThoughtNode({
          title: `Refine: ${cleanTitle}`.slice(0, 40),
          detail: `Visitor suggested refining "${cleanTitle}" — sharpening ${deltaTxt} for my next pass.`,
          parentLobeId: 'pfc',
          secondLinkId: 'atelier-r',
          color: '#ffb300',
          source: 'viewer-critique',
        });
      }

      if (tag !== 'refine') {
        this.reinforceMotor(isPainting ? 'act-paint' : 'act-sculpt', 0.055, `viewer tagged ${tag} on "${cleanTitle}"`);
        this.nodeActivations[5] = Math.max(this.nodeActivations[5], 1.2);
      } else {
        this.nodeActivations[2] = Math.max(this.nodeActivations[2], 1.25);
      }
      this.nodeActivations[3] = Math.max(this.nodeActivations[3], 1.15);
      this.nodeActivations[4] = Math.max(this.nodeActivations[4], 1.25);
      this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.12);
      this.triggerInnerVoice(brocaLine, tag === 'refine' ? `PFC ↔ ATELIER · CRITIQUE` : `V1 ↔ ATELIER · FEEDBACK`, 7.2);
      this.state.lastActiveNote = brocaLine;

      this._saveMyArtLikes();
      this._save();
      this._emit();
      return {
        ok: true,
        action: 'tagged',
        tag,
        likedByMe: Boolean(this._myArtLikes.liked[id]),
        likes: existing.likes,
        tags: { ...existing.tags },
        myTags: [...curMyTags],
        mastery: this.getArtMastery(),
        learnedSummary: deltaTxt,
        brocaThought: brocaLine,
        isMookWork,
      };
    }

    return null;
  }

  /**
   * Computes live Whole-Body Motor Drives directly from Mook's 3D Splat Brain cortical & motor activations!
   */
  _updateBodyMotorState() {
    const a = this.nodeActivations;
    const idxOf = (id) => this._nodeIndexMap?.get(id);
    const act = (id, fb = 0.25) => {
      const i = idxOf(id);
      return i !== undefined ? clamp(a[i] || 0, 0, 1.35) : fb;
    };
    this._bodyMotorState = {
      gaitDrive: clamp(0.28 + Math.max(act('act-fix'), act('act-renovate'), act('act-paint')) * 0.55 + act('visual-v1') * 0.22, 0.15, 1.0),
      rightHandDrive: clamp(0.22 + Math.max(act('act-paint'), act('act-sculpt'), act('act-halo')) * 0.58 + act('atelier-r') * 0.28, 0.15, 1.0),
      leftHandDrive: clamp(0.18 + act('pfc') * 0.34 + act('amygdala') * 0.28 + act('broca') * 0.24, 0.12, 1.0),
      headGazeDrive: clamp(0.25 + act('visual-v1') * 0.52 + act('wernicke') * 0.26 + this.surprisePulse * 0.35, 0.2, 1.0),
      postureDrive: clamp(0.35 + act('amygdala') * 0.35 + (1 - clamp(this.chartreuseLevel, 0, 1) * 0.5) * 0.32, 0.2, 1.0),
      brocaGestureDrive: clamp(this.innerVoicePulse * 0.65 + act('broca') * 0.42, 0.08, 1.0),
      surpriseRecoil: this.surprisePulse,
    };
  }

  getNodeActivation(id) {
    return this.nodeActivations[this._nodeIndexMap.get(id)] ?? 0;
  }

  getBodyMotorState() {
    return { ...this._bodyMotorState };
  }

  // --- VISITOR IDENTITY MEMORY (#5) ---
  recordVisitorFromText(text, { skipNode = false } = {}) {
    const name = this._extractVisitorNameFromText(text);
    if (!name) return null;
    if (!this.state.visitors) this.state.visitors = {};
    const key = name.toLowerCase();
    const prev = this.state.visitors[key];
    const cleanNote = String(text || '').trim().slice(0, 96);
    const notes = Array.isArray(prev?.notes) ? [...prev.notes] : [];
    if (cleanNote && !notes.includes(cleanNote)) notes.push(cleanNote);
    this.state.visitors[key] = {
      name,
      visits: (prev?.visits || 0) + (prev ? 0 : 1),
      firstSeenAt: prev?.firstSeenAt || Date.now(),
      lastSeenAt: Date.now(),
      notes: notes.slice(-6),
    };
    if (!skipNode) {
      this.buildThoughtNode({
        title: `Visitor: ${name}`,
        detail: cleanNote || `${name} visited the museum to play and create together.`,
        parentLobeId: 'amygdala',
        secondLinkId: 'hippocampus',
        color: '#ffd43b',
        source: 'visitor',
      });
    }
    this._save();
    return this.state.visitors[key];
  }

  markVisitorReturned(name) {
    if (!name || !this.state.visitors) return null;
    const key = String(name).toLowerCase();
    const v = this.state.visitors[key];
    if (!v) return null;
    v.visits = (v.visits || 1) + 1;
    v.lastSeenAt = Date.now();
    this._save();
    return v;
  }

  getPrimaryVisitor() {
    const list = Object.values(this.state.visitors || {}).filter((v) => v?.name);
    if (!list.length) return null;
    list.sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0));
    return list[0];
  }

  // --- OPEN QUESTIONS CURIOSITY QUEUE (#3) ---
  queueOpenQuestion(questionText, topic = '') {
    const q = String(questionText || '').trim();
    if (q.length < 4) return null;
    const cleanTopic = String(topic || q)
      .replace(/^(?:what'?s|what\s+is|what\s+are|who\s+is|where\s+is|why\s+is|how\s+does|tell\s+me\s+about)\s+/i, '')
      .replace(/[?!.]+$/g, '')
      .trim()
      .slice(0, 48);
    if (cleanTopic.length < 3) return null;
    if (!Array.isArray(this.state.openQuestions)) this.state.openQuestions = [];
    const existing = this.state.openQuestions.find(
      (item) => !item.resolved && item.topic.toLowerCase() === cleanTopic.toLowerCase()
    );
    if (existing) {
      existing.askedAt = Date.now();
      this._save();
      return existing;
    }
    const entry = {
      id: `oq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      question: q.slice(0, 96),
      topic: cleanTopic,
      askedAt: Date.now(),
      resolved: false,
      resolutionNote: null,
      inspiredWork: null,
    };
    this.state.openQuestions.push(entry);
    if (this.state.openQuestions.length > 24) {
      this.state.openQuestions = this.state.openQuestions.slice(-24);
    }
    this.pushWorkingMemory(`? ${cleanTopic}`);
    this._save();
    this._emit();
    return entry;
  }

  getPendingOpenQuestions() {
    return (this.state.openQuestions || []).filter((q) => q && !q.resolved);
  }

  resolveOpenQuestion(idOrTopic, resolutionNote = '', inspiredWork = null) {
    const list = this.state.openQuestions || [];
    const found = list.find(
      (q) => q.id === idOrTopic || q.topic?.toLowerCase() === String(idOrTopic || '').toLowerCase()
    );
    if (!found) return null;
    found.resolved = true;
    found.resolvedAt = Date.now();
    found.resolutionNote = String(resolutionNote || '').slice(0, 140);
    found.inspiredWork = inspiredWork || null;
    this._save();
    this._emit();
    return found;
  }

  // --- ANTICIPATION -> RESOLUTION / PREDICTION-ERROR SELF-CHECK (#4) ---
  recordPredictionError({ query = '', predicted = '', verified = '', source = 'hippocampus', correctFact = '' } = {}) {
    if (!Array.isArray(this.state.predictionErrors)) this.state.predictionErrors = [];
    const entry = {
      id: `pe-${Date.now().toString(36)}`,
      query: String(query).slice(0, 72),
      predicted: String(predicted).slice(0, 48),
      verified: String(verified).slice(0, 48),
      source,
      at: Date.now(),
    };
    this.state.predictionErrors.push(entry);
    if (this.state.predictionErrors.length > 20) {
      this.state.predictionErrors = this.state.predictionErrors.slice(-20);
    }

    // Surprise pulse fires PFC (error monitor) + Hippocampus (truth consolidation) + Amygdala (surprise!)
    this.surprisePulse = 1.0;
    this.nodeActivations[2] = Math.max(this.nodeActivations[2], 1.3);
    this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.32);
    this.nodeActivations[5] = Math.max(this.nodeActivations[5], 1.15);

    if (correctFact) {
      this.buildThoughtNode({
        title: correctFact,
        detail: `Self-checked prediction error: caught hunch "${predicted}" vs verified "${verified}" (${source}).`,
        parentLobeId: 'hippocampus',
        secondLinkId: 'pfc',
        color: '#00f5a0',
        source: 'self-check',
      });
    }
    this.triggerInnerVoice(
      `Wait — anticipation-resolution catch! Almost said "${predicted}", checked ${source} and verified "${verified}". Tightened that synapse!`,
      'PFC ↔ HIPPOCAMPUS · SELF-CHECK',
      7.5
    );
    this._save();
    this._emit();
    return entry;
  }

  // --- HALO REAL-TIME TACTICAL LEARNING ---
  getHaloStats() {
    return {
      ...DEFAULT_HALO_STATS,
      ...(this.state.haloStats || {}),
      cardWeights: { ...(this.state.haloStats?.cardWeights || {}) },
    };
  }

  learnFromHaloMatch({ won = false, drew = false, opponent = 'Mush', playedCards = [], stancesUsed = {}, summary = '' } = {}) {
    if (!this.state.haloStats) this.state.haloStats = { ...DEFAULT_HALO_STATS, cardWeights: {} };
    const h = this.state.haloStats;
    h.matchesPlayed = (h.matchesPlayed || 0) + 1;
    if (won) h.wins = (h.wins || 0) + 1;
    else if (drew) h.draws = (h.draws || 0) + 1;
    else h.losses = (h.losses || 0) + 1;

    const sign = won ? 1 : drew ? 0.25 : -0.8;
    const step = 0.08 * sign;
    const atkN = stancesUsed.attack || 0;
    const defN = stancesUsed.fortify || 0;
    const ecoN = stancesUsed.econ || 0;
    if (atkN >= defN && atkN >= ecoN) h.aggressionW = clamp(Number(((h.aggressionW || 1) + step).toFixed(2)), 0.55, 1.85);
    else if (defN >= atkN && defN >= ecoN) h.defenseW = clamp(Number(((h.defenseW || 1) + step).toFixed(2)), 0.55, 1.85);
    else h.econW = clamp(Number(((h.econW || 1) + step).toFixed(2)), 0.55, 1.85);

    if (!won && !drew) {
      // Explore the opposite tactic next game when defeated!
      if (atkN >= defN) h.defenseW = clamp(Number(((h.defenseW || 1) + 0.07).toFixed(2)), 0.55, 1.85);
      else h.aggressionW = clamp(Number(((h.aggressionW || 1) + 0.07).toFixed(2)), 0.55, 1.85);
    }

    if (!h.cardWeights) h.cardWeights = {};
    for (const c of playedCards.slice(-6)) {
      if (!c?.id) continue;
      const prev = h.cardWeights[c.id] ?? 1.0;
      h.cardWeights[c.id] = clamp(Number((prev + (won ? 0.14 : -0.08)).toFixed(2)), 0.45, 2.0);
    }

    const favStance =
      h.defenseW >= h.aggressionW && h.defenseW >= h.econW
        ? 'Fortify'
        : h.econW >= h.aggressionW
          ? 'Econ Road'
          : 'Attack';
    const lesson = won
      ? `Beat ${opponent} at HALO (${h.wins}W-${h.losses}L)! ${summary || `${favStance} tactics paid off`} — tuned ATK ${h.aggressionW} / DEF ${h.defenseW} / ECON ${h.econW}.`
      : `Lost to ${opponent} at HALO (${h.wins}W-${h.losses}L) — adjusting my PFC strategy (ATK ${h.aggressionW} / DEF ${h.defenseW} / ECON ${h.econW}) for a comeback!`;
    h.lastLesson = lesson;

    this.nodeActivations[2] = Math.max(this.nodeActivations[2], 1.25);
    this.nodeActivations[6] = Math.max(this.nodeActivations[6], 1.15);
    this.reinforceMotor('act-halo', won ? 0.06 : 0.03, won ? `HALO victory vs ${opponent}` : `HALO study vs ${opponent}`);
    this.triggerInnerVoice(lesson, 'PFC ↔ HALO STRATEGY · LEARNED', 7.5);
    this.state.lastActiveNote = lesson;

    if (won && playedCards[0]?.name) {
      this.buildThoughtNode({
        title: `HALO MVP: ${playedCards[0].name}`.slice(0, 38),
        detail: `Won real-time HALO match vs ${opponent} with ${playedCards[0].name} (W:${h.wins}/L:${h.losses}).`,
        parentLobeId: 'pfc',
        secondLinkId: 'hippocampus',
        color: '#ffd43b',
        source: 'halo-lesson',
      });
    }
    this._save();
    this._emit();
    return this.getHaloStats();
  }

  // --- PROPER SLEEP, NREM SPLAT CONSOLIDATION & REM DREAMING ---
  setSleepStage(stage, extra = {}) {
    const active = stage !== 'awake';
    this.sleepState = {
      ...this.sleepState,
      active,
      stage,
      ...extra,
    };
    if (stage === 'gating' || stage === 'nrem') {
      this.wispColor.set('#4e74ff');
      this.wispIntensity = 0.42;
      this.activeGoalSummary = stage === 'nrem' ? '🌙 NREM: Consolidating splats' : '🌙 Closing visual gate';
    } else if (stage === 'rem') {
      this.wispColor.set('#c47bff');
      this.wispIntensity = 0.68;
      this.activeGoalSummary = this.sleepState.dreamTitle
        ? `✨ REM Dream: ${this.sleepState.dreamTitle.slice(0, 26)}`
        : '✨ REM: Internal dream replay';
    } else {
      this.wispColor.set('#c76bff');
      this.sleepState.active = false;
      this.sleepState.stage = 'awake';
      this.sleepState.progress = 0;
    }
    this._emit();
  }

  /**
   * NREM Slow-Wave Splat Consolidation (Real Synaptic Homeostasis & Memory Pruning!):
   *  - Never deletes pinned Long-Term Vault facts, visitor profiles, quests, HALO lessons, or dreams.
   *  - Prunes noisy/weak unpinned transient splats & merges overlapping duplicate clusters.
   *  - Consolidates duplicate Visual Engrams & gently stabilizes Art Cortex / Motor weights.
   *  - Rebuilds the physical 3D skull splats so clutter physically clears and tracts strengthen!
   */
  runNremSplatConsolidation() {
    const splatsBefore = this.splatCount || 0;
    const mems = Array.isArray(this.state.memories) ? this.state.memories : [];
    const protectedSet = new Set((this.state.longTermFacts || []).map((f) => (f.title || '').toLowerCase()));
    const isProtected = (m) =>
      Boolean(m?.pinned) ||
      PROTECTED_MEMORY_SOURCES.has(m?.source) ||
      protectedSet.has((m?.title || '').toLowerCase());

    const tokenize = (s) =>
      new Set(
        String(s || '')
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
      );

    let prunedMemories = 0;
    let mergedDuplicates = 0;
    let boostedSynapses = 0;
    const kept = [];

    for (const m of mems) {
      if (!m?.title) continue;
      if (isProtected(m)) {
        // Strengthen verified/protected memories slightly during slow-wave replay!
        const nextStr = Math.min(2.0, Number(((m.strength || 1.0) + 0.08).toFixed(2)));
        if (nextStr > (m.strength || 1.0)) boostedSynapses += 1;
        m.strength = nextStr;
        kept.push(m);
        continue;
      }

      // Check for near-duplicate unpinned memory and merge into the stronger existing cluster
      const toks = tokenize(m.title);
      let merged = false;
      if (toks.size >= 2) {
        for (const prev of kept) {
          const pToks = tokenize(prev.title);
          if (pToks.size < 2) continue;
          let overlap = 0;
          for (const t of toks) if (pToks.has(t)) overlap += 1;
          const jaccard = overlap / Math.max(1, Math.min(toks.size, pToks.size));
          if (jaccard >= 0.66) {
            prev.strength = Math.min(2.0, Number(((prev.strength || 1.0) + 0.14).toFixed(2)));
            mergedDuplicates += 1;
            boostedSynapses += 1;
            merged = true;
            break;
          }
        }
      }
      if (merged) continue;

      // Synaptic pruning: gently decay transient noise and clear weak ephemeral splats (keeping >= 8 total)
      const str = m.strength ?? 0.9;
      if (str < 0.78 && kept.length >= 6) {
        prunedMemories += 1;
      } else {
        m.strength = Math.max(0.62, Number((str - 0.04).toFixed(2)));
        kept.push(m);
      }
    }
    this.state.memories = kept;

    // Consolidate Visual Engrams: merge duplicates & boost repeatedly observed sculptures/paintings
    let consolidatedEngrams = 0;
    const rawEngrams = Array.isArray(this.state.visualEngrams) ? this.state.visualEngrams : [];
    const engMap = new Map();
    for (const e of rawEngrams) {
      if (!e?.subject) continue;
      const k = String(e.subject).trim().toLowerCase();
      const prev = engMap.get(k);
      if (!prev) {
        engMap.set(k, { ...e });
      } else {
        prev.observations = Math.min(99, (prev.observations || 1) + (e.observations || 1));
        prev.lastSeenAt = Math.max(prev.lastSeenAt || 0, e.lastSeenAt || 0);
        consolidatedEngrams += 1;
      }
    }
    this.state.visualEngrams = Array.from(engMap.values())
      .sort((a, b) => (b.observations || 1) - (a.observations || 1) || (b.lastSeenAt || 0) - (a.lastSeenAt || 0))
      .slice(0, 28);

    // Synaptic Homeostasis on Motor Weights & gentle overnight Art Cortex skill consolidation!
    for (const k of Object.keys(this.state.motorWeights || {})) {
      const cur = this.state.motorWeights[k] ?? 1.0;
      const nudged = Number((cur + (1.05 - cur) * 0.12).toFixed(2));
      if (nudged !== cur) {
        this.state.motorWeights[k] = clamp(nudged, 0.35, 1.85);
        boostedSynapses += 1;
      }
    }
    const am = this.state.artMastery;
    if (am && ((am.paintStudies || 0) + (am.sculptStudies || 0) > 0)) {
      for (const field of ['colorAccuracy', 'proportionControl', 'formComplexity', 'compositionBalance']) {
        am[field] = Math.min(0.99, Number(((am[field] || 0.32) + 0.012).toFixed(3)));
      }
      boostedSynapses += 2;
    }

    // Clear cluttered short-term working memory buffer so Mook wakes with a fresh PFC!
    this.workingMemory = this.workingMemory.slice(-2);

    // Rebuild the physical 3D splat clusters inside Mook's skull!
    this.rebuildSplats();
    const splatsAfter = this.splatCount || 0;
    const stats = {
      prunedMemories,
      mergedDuplicates,
      consolidatedEngrams,
      boostedSynapses,
      splatsBefore,
      splatsAfter,
      memoryCountAfter: this.state.memories.length,
    };

    this.sleepState.nremDone = true;
    this.sleepState.stats = stats;
    this.state.lastActiveNote = `NREM Splat Consolidation: pruned ${prunedMemories}, merged ${mergedDuplicates + consolidatedEngrams}, strengthened ${boostedSynapses} synapses.`;
    this.triggerInnerVoice(
      `NREM slow-wave sleep: clearing ${prunedMemories + mergedDuplicates} noisy splat echoes and strengthening ${boostedSynapses} core memories...`,
      'NREM · HIPPOCAMPUS CONSOLIDATION',
      6.0
    );
    this._save();
    this._emit();
    return stats;
  }

  /**
   * REM Dream Synthesis (Internal Hippocampus <-> Visual V1 <-> Atelier Replay!):
   * Picks 2 real memories / visual engrams / open questions / HALO lessons and weaves them
   * into a genuine REM dream + creative art seed + pinned Dream Splat Neuron!
   */
  runRemDreamSynthesis() {
    const pool = [];
    for (const q of this.getPendingOpenQuestions()) {
      pool.push({ label: q.topic, kind: 'question', colors: ['#ffd43b', '#c76bff'] });
    }
    for (const e of (this.state.visualEngrams || []).slice(-10)) {
      pool.push({
        label: e.subject,
        kind: e.isSculpture ? 'sculpture' : 'vision',
        colors: e.paletteHexes?.length ? e.paletteHexes.slice(0, 3) : ['#38d9ff', '#ff9824'],
      });
    }
    for (const m of (this.state.memories || []).slice(-18)) {
      if (m.source === 'dream') continue;
      pool.push({ label: m.title, kind: m.source || 'memory', colors: [m.color || '#c76bff', '#00f5a0'] });
    }
    const primaryVis = this.getPrimaryVisitor();
    if (primaryVis?.name) {
      pool.push({ label: `${primaryVis.name}'s visit`, kind: 'visitor', colors: ['#ff6b93', '#ffd43b'] });
    }

    // Fallback seeds if fresh skull
    if (pool.length < 2) {
      pool.push(
        { label: 'Furud Binary Suns', kind: 'lore', colors: ['#ffd43b', '#38d9ff'] },
        { label: 'Komorebi Meadow Light', kind: 'lore', colors: ['#52e078', '#f0a6ff'] }
      );
    }

    // Pick 2 distinct real seeds
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const seedA = shuffled[0];
    const seedB = shuffled.find((x) => x.label.toLowerCase() !== seedA.label.toLowerCase()) || shuffled[1] || shuffled[0];

    const shortA = String(seedA.label).replace(/^(?:HALO MVP|Made for|Dream):\s*/i, '').slice(0, 22);
    const shortB = String(seedB.label).replace(/^(?:HALO MVP|Made for|Dream):\s*/i, '').slice(0, 22);
    const dreamTitle = `${shortA} × ${shortB}`.slice(0, 42);
    const dreamColors = Array.from(new Set([...(seedA.colors || []), ...(seedB.colors || []), '#b67bff', '#ffd43b'])).slice(0, 4);
    const artSeed = `Dream of ${shortA} under ${shortB} Light`;
    const dreamSummary = `While my eyes were closed, my Hippocampus wove "${shortA}" and "${shortB}" together into a glowing splat constellation — want me to paint "${artSeed}" now that I'm rested?`;

    const entry = {
      id: `dream-${Date.now().toString(36)}`,
      title: dreamTitle,
      seeds: [shortA, shortB],
      colors: dreamColors,
      summary: dreamSummary,
      artSeed,
      stats: this.sleepState.stats || null,
      at: Date.now(),
    };

    if (!Array.isArray(this.state.dreamJournal)) this.state.dreamJournal = [];
    this.state.dreamJournal.push(entry);
    if (this.state.dreamJournal.length > 16) this.state.dreamJournal = this.state.dreamJournal.slice(-16);
    this.state.pendingDreamArtSeed = artSeed;

    // Wire a permanent Dream Splat Neuron bridging Hippocampus & Right Atelier!
    this.buildThoughtNode({
      title: `Dream: ${dreamTitle}`.slice(0, 40),
      detail: `REM dream synthesis uniting "${shortA}" + "${shortB}" during closed-eye rest.`,
      parentLobeId: 'hippocampus',
      secondLinkId: 'atelier-r',
      color: '#c47bff',
      synCode: 6,
      source: 'dream',
    });

    this.sleepState = {
      ...this.sleepState,
      remDone: true,
      dreamTitle,
      dreamSeeds: [shortA, shortB],
      dreamColors,
      dreamSummary,
      artSeed,
    };
    this.triggerInnerVoice(
      `REM dreaming... weaving "${shortA}" and "${shortB}" inside my mind's eye while V1 rests...`,
      'REM DREAM · HIPPOCAMPUS ↔ ATELIER',
      6.5
    );
    this._save();
    this._emit();
    return entry;
  }

  /**
   * Exports all protected cognitive state so ProgressiveMuseumArchive + Cloudflare KV keep
   * EVERY taught memory, visitor, open question, dream journal, art mastery & HALO lesson across updates!
   */
  exportPersistentCognitiveState() {
    return {
      longTermFacts: (this.state.longTermFacts || []).slice(-120),
      visitors: this.state.visitors || {},
      openQuestions: (this.state.openQuestions || []).slice(-24),
      artMastery: this.state.artMastery || null,
      haloStats: this.state.haloStats || DEFAULT_HALO_STATS,
      dreamJournal: (this.state.dreamJournal || []).slice(-16),
      pendingDreamArtSeed: this.state.pendingDreamArtSeed || null,
    };
  }

  mergePersistentCognitiveState(remote) {
    if (!remote || typeof remote !== 'object') return false;
    let changed = false;

    if (Array.isArray(remote.longTermFacts)) {
      if (!Array.isArray(this.state.longTermFacts)) this.state.longTermFacts = [];
      const haveFact = new Set(this.state.longTermFacts.map((f) => (f.title || '').toLowerCase()));
      const haveMem = new Set(this.state.memories.map((m) => (m.title || '').toLowerCase()));
      for (const f of remote.longTermFacts) {
        if (!f?.title || f.title.includes('?')) continue;
        const k = f.title.toLowerCase();
        if (!haveFact.has(k)) {
          const clean = { ...f, pinned: true, parentLobeId: this._normalizeLobeId(f.parentLobeId), secondLinkId: this._normalizeLobeId(f.secondLinkId) };
          this.state.longTermFacts.push(clean);
          haveFact.add(k);
          changed = true;
          if (!haveMem.has(k)) {
            this.buildThoughtNode({
              title: clean.title,
              detail: clean.detail || '',
              parentLobeId: clean.parentLobeId,
              secondLinkId: clean.secondLinkId,
              synCode: clean.synCode ?? 6,
              source: clean.source || 'taught-fact',
            });
            haveMem.add(k);
          }
        }
      }
    }

    if (remote.visitors && typeof remote.visitors === 'object') {
      if (!this.state.visitors) this.state.visitors = {};
      for (const [k, v] of Object.entries(remote.visitors)) {
        if (!v?.name) continue;
        const cur = this.state.visitors[k];
        if (!cur || (v.lastSeenAt || 0) > (cur.lastSeenAt || 0)) {
          this.state.visitors[k] = {
            ...v,
            visits: Math.max(cur?.visits || 1, v.visits || 1),
            notes: Array.from(new Set([...(cur?.notes || []), ...(v.notes || [])])).slice(-6),
          };
          changed = true;
        }
      }
    }

    if (Array.isArray(remote.openQuestions)) {
      if (!Array.isArray(this.state.openQuestions)) this.state.openQuestions = [];
      const byTopic = new Map(this.state.openQuestions.map((q) => [(q.topic || '').toLowerCase(), q]));
      for (const q of remote.openQuestions) {
        if (!q?.topic) continue;
        const k = q.topic.toLowerCase();
        const cur = byTopic.get(k);
        if (!cur) {
          this.state.openQuestions.push(q);
          byTopic.set(k, q);
          changed = true;
        } else if (q.resolved && !cur.resolved) {
          Object.assign(cur, q);
          changed = true;
        }
      }
    }

    if (remote.artMastery && typeof remote.artMastery === 'object' && this.state.artMastery) {
      const a = this.state.artMastery;
      for (const k of ['colorAccuracy', 'proportionControl', 'formComplexity', 'compositionBalance']) {
        if (typeof remote.artMastery[k] === 'number' && remote.artMastery[k] > (a[k] || 0)) {
          a[k] = remote.artMastery[k];
          changed = true;
        }
      }
    }

    if (remote.haloStats && typeof remote.haloStats === 'object') {
      const cur = this.state.haloStats || { ...DEFAULT_HALO_STATS, cardWeights: {} };
      if ((remote.haloStats.matchesPlayed || 0) > (cur.matchesPlayed || 0)) {
        this.state.haloStats = {
          ...cur,
          ...remote.haloStats,
          cardWeights: { ...(cur.cardWeights || {}), ...(remote.haloStats.cardWeights || {}) },
        };
        changed = true;
      }
    }

    if (Array.isArray(remote.dreamJournal)) {
      if (!Array.isArray(this.state.dreamJournal)) this.state.dreamJournal = [];
      const haveDreams = new Set(this.state.dreamJournal.map((d) => d.id || d.title));
      for (const d of remote.dreamJournal) {
        if (d?.title && !haveDreams.has(d.id || d.title)) {
          this.state.dreamJournal.push(d);
          haveDreams.add(d.id || d.title);
          changed = true;
        }
      }
      if (this.state.dreamJournal.length > 16) this.state.dreamJournal = this.state.dreamJournal.slice(-16);
    }
    if (!this.state.pendingDreamArtSeed && remote.pendingDreamArtSeed) {
      this.state.pendingDreamArtSeed = remote.pendingDreamArtSeed;
      changed = true;
    }

    if (changed) {
      this._save();
      this._emit();
    }
    return changed;
  }

  setChartreuse(level) {
    this.chartreuseLevel = clamp(level, 0, 1);
  }

  pickInspiringMemory() {
    if (!this.state.memories.length) return null;
    let best = null;
    let bestScore = -1;
    for (const mem of this.state.memories.slice(-14)) {
      const i = this._nodeIndexMap.get(mem.id);
      const act = i !== undefined ? this.nodeActivations[i] : 0.3;
      const score = act * 0.7 + (mem.strength || 1) * 0.25 + Math.random() * 0.35;
      if (score > bestScore) {
        bestScore = score;
        best = mem;
      }
    }
    return best;
  }

  getAllNodes() {
    const idxOf = (id) => this._nodeIndexMap.get(id);
    const actOf = (id) => {
      const i = idxOf(id);
      return i !== undefined ? this.nodeActivations[i] : 0.2;
    };
    return [
      ...CORE_BRAIN_LOBES.map((l) => ({
        id: l.id,
        title: l.name,
        shortName: l.shortName,
        regionTag: l.regionTag,
        detail: l.summary,
        color: l.color,
        synCode: l.synCode,
        layer: 'core',
        isCore: true,
        activation: actOf(l.id),
      })),
      ...MOTOR_BRAIN_NEURONS.map((m) => ({
        id: m.id,
        title: m.name,
        shortName: m.shortName,
        icon: m.icon,
        detail: m.summary,
        color: m.color,
        synCode: m.synCode,
        layer: 'motor',
        isMotor: true,
        weight: this.state.motorWeights[m.id] ?? 1.0,
        cooldown: this.motorCooldowns[m.id] || 0,
        activation: actOf(m.id),
      })),
      ...this.state.memories.map((m) => ({
        id: m.id,
        title: m.title,
        shortName: m.title.slice(0, 18).toUpperCase(),
        detail: m.detail,
        color: m.color,
        synCode: m.synCode,
        layer: 'memory',
        isCore: false,
        parentLobeId: m.parentLobeId,
        secondLinkId: m.secondLinkId,
        source: m.source,
        strength: m.strength || 1.0,
        activation: actOf(m.id),
      })),
    ];
  }

  getSnapshot() {
    const all = this.getAllNodes();
    const active = all.find((n) => n.id === this.activeNodeId) || all[0];
    const motors = all.filter((n) => n.layer === 'motor');
    const brocaAct = this.nodeActivations[1] || 0.2;
    return {
      coreCount: CORE_BRAIN_LOBES.length,
      motorCount: MOTOR_BRAIN_NEURONS.length,
      memoryCount: this.state.memories.length,
      totalNodes: CORE_BRAIN_LOBES.length + MOTOR_BRAIN_NEURONS.length + this.state.memories.length,
      totalThoughtsBuilt: this.state.totalThoughtsBuilt,
      totalDecisions: this.state.totalDecisions || 0,
      synapseCount: this.synapseCount,
      splatCount: this.splatCount,
      activeNodeId: this.activeNodeId,
      activeNodeName: active?.title || 'Hippocampus',
      activeNodeColor: active?.color || '#c76bff',
      chartreuseLevel: this.chartreuseLevel,
      lastActiveNote: this.state.lastActiveNote,
      lastDecision: this.lastDecision,
      brocaActivation: brocaAct,
      innerVoiceActive: this.innerVoiceTimer > 0,
      innerVoiceText: this.innerVoiceText,
      innerVoiceSource: this.innerVoiceTimer > 0 ? this.innerVoiceSource : 'BROCA STANDBY',
      workingMemory: [...this.workingMemory],
      visionRays: Array.from(this.visionRays),
      visionStatus: { ...this.visionStatus },
      liveFoveaSubject: this.liveFoveaSubject,
      artMastery: this.getArtMastery(),
      artFeedbackSummary: this.getArtFeedbackSummary(),
      haloStats: this.getHaloStats(),
      primaryVisitor: this.getPrimaryVisitor(),
      openQuestions: this.getPendingOpenQuestions(),
      predictionErrorCount: (this.state.predictionErrors || []).length,
      lastPredictionError: (this.state.predictionErrors || []).slice(-1)[0] || null,
      longTermFactCount: (this.state.longTermFacts || []).length,
      activeGoalSummary: this.activeGoalSummary,
      sleepState: { ...this.sleepState },
      dreamJournal: (this.state.dreamJournal || []).slice(-6),
      pendingDreamArtSeed: this.state.pendingDreamArtSeed || null,
      bodyMotorState: this.getBodyMotorState(),
      visualEngrams: (this.state.visualEngrams || []).slice(-12).map((e) => ({
        subject: e.subject,
        isSculpture: e.isSculpture,
        paletteHexes: e.paletteHexes,
        observations: e.observations,
      })),
      motors,
      nodes: all,
    };
  }

  update(dt, elapsedTime, revealAmount = 0) {
    this.revealAmount = revealAmount;
    this.growthPulse = Math.max(0, this.growthPulse - dt * 0.72);
    if (this.surprisePulse > 0) {
      this.surprisePulse = Math.max(0, this.surprisePulse - dt * 1.4);
    }
    this._updateBodyMotorState();

    // Smoothly decay Broca's Inner Voice phonological loop once thought finishes
    if (this.innerVoiceTimer > 0) {
      this.innerVoiceTimer = Math.max(0, this.innerVoiceTimer - dt);
      const targetVoice = this.innerVoiceTimer > 0.6 ? 1.0 : this.innerVoiceTimer / 0.6;
      this.innerVoicePulse += (targetVoice - this.innerVoicePulse) * Math.min(1, dt * 6.5);
    } else {
      this.innerVoicePulse += (0 - this.innerVoicePulse) * Math.min(1, dt * 3.5);
    }

    const targetWisp =
      revealAmount > 0.25
        ? 0.55
        : this.innerVoicePulse > 0.2
          ? 0.48
          : 0.14 + this.chartreuseLevel * 0.42;
    this.wispIntensity += (targetWisp - this.wispIntensity) * Math.min(1, dt * 2.2);

    this.group.rotation.y = Math.sin(elapsedTime * 0.45) * 0.14;
    this.group.rotation.z = Math.cos(elapsedTime * 0.35) * 0.04;

    const u = this.material.uniforms;
    u.uTime.value = elapsedTime;
    u.uNodeAct.value.set(this.nodeActivations);
    u.uVisionRays.value.set(this.visionRays);
    u.uChartreuse.value = this.chartreuseLevel;
    u.uRevealBoost.value = revealAmount;
    u.uGrowthPulse.value = this.growthPulse;
    u.uLastGrownIdx.value = this.lastGrownIdx;
    u.uInnerVoice.value = this.innerVoicePulse;

    if (this.wispMaterial) {
      this.wispMaterial.uniforms.uTime.value = elapsedTime;
      this.wispMaterial.uniforms.uIntensity.value = this.wispIntensity;
      this.wispMaterial.uniforms.uTint.value.copy(
        this.chartreuseLevel > 0.45
          ? new THREE.Color('#b7ff2a')
          : this.innerVoicePulse > 0.35
            ? new THREE.Color('#ff69b4')
            : this.wispColor
      );
    }
  }
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'you', 'your', 'are', 'was', 'were',
  'have', 'has', 'had', 'not', 'but', 'what', 'when', 'where', 'who', 'why', 'how',
  'can', 'could', 'would', 'should', 'will', 'just', 'like', 'about', 'into', 'from',
  'they', 'them', 'their', 'our', 'out', 'some', 'more', 'very', 'really', 'mook',
  'is', 'to', 'of', 'in', 'on', 'at', 'it', 'be', 'do', 'does', 'did', 'me', 'my', 'an', 'as', 'or', 'by', 'so', 'if',
]);
import { museumStorage as localStorage } from './museum-storage.js';

