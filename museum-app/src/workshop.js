/**
 * src/workshop.js
 * Mook's Sunlit Creative Workshop — Sculpting Turntable, Live Painter's Easel,
 * Workbench with Rainbowbrain Pigment Jars, and Visitor Studio Points Economy.
 *
 * Visitors message Mook to gift him Studio Points; Mook spends points to:
 *  - Sculpt 3D GEO_SPLAT statues on his rotating turntable (25 pts) -> placed in galleries
 *  - Paint marker-on-paper synesthetic artworks on his easel (15 pts) -> hung on gallery walls
 */

import * as THREE from 'three';
import { ALIEN_PALETTE, getPaletteEntry } from './curator.js';
import { evaluateGeoHandleToSplats } from './geosplat.js';
import { composeDrawingStrokes, LiveDrawingSession } from './drawer.js';

const STUDIO_STORAGE_KEY = 'mook_museum_v01_studio_v1';

export const SCULPT_COST = 25;
export const PAINT_COST = 15;
export const EXPAND_COST = 80;

export const EXPANSION_WING_SPECS = [
  {
    id: 'wing-1',
    kind: 'rotunda',
    shortName: 'East Rotunda',
    title: 'East Rotunda — Domed Sculpture Hall',
    centerX: 36,
    centerZ: 0,
    pedestalCount: 4,
    description: 'Domed glass-and-brass octagonal sculpture rotunda branching east of Gallery 3.',
  },
  {
    id: 'wing-2',
    kind: 'conservatory',
    shortName: 'N. Conservatory',
    title: 'North Conservatory — Botanical Glasshouse',
    centerX: 36,
    centerZ: -15.5,
    pedestalCount: 4,
    description: 'Sunlit glasshouse conservatory with indoor planters & sculpture plinths branching north of the Rotunda.',
  },
  {
    id: 'wing-3',
    kind: 'atelier',
    shortName: 'West Atelier',
    title: 'West Atelier — Timber-Truss Loft',
    centerX: -36,
    centerZ: 0,
    pedestalCount: 4,
    description: 'Warm oak-trussed artist loft and painting gallery branching west of Gallery 1.',
  },
  {
    id: 'wing-4',
    kind: 'pavilion',
    shortName: 'S. Pavilion',
    title: 'South Pavilion — Open-Air Colonnade',
    centerX: 36,
    centerZ: 15.5,
    pedestalCount: 4,
    description: 'Classical sunlit colonnade and oak pergola sculpture courtyard branching south of the Rotunda.',
  },
];

function hashStr(str) {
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

function makeStudioSignTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 140;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f1e5';
  ctx.fillRect(0, 0, c.width, c.height);

  // Rainbowbrain top bar
  const barCols = ['#00bcd4', '#e53935', '#1565c0', '#f9a825', '#2e7d32', '#ef6c00', '#6a1b9a', '#c2185b'];
  const bw = c.width / barCols.length;
  barCols.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(i * bw, 0, bw + 1, 16);
  });

  ctx.strokeStyle = '#1c1a21';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, c.width - 8, c.height - 8);

  ctx.fillStyle = '#1c1a21';
  ctx.font = 'bold 34px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText("MOOK'S WORKSHOP", 26, 68);

  ctx.fillStyle = '#5a4a3a';
  ctx.font = '600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText('SCULPTING TURNTABLE · PAINTING EASEL', 26, 108);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSplatterRugTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#efe7d6';
  ctx.fillRect(0, 0, 512, 512);

  // Woven border
  ctx.strokeStyle = '#c8b496';
  ctx.lineWidth = 14;
  ctx.strokeRect(18, 18, 476, 476);

  // Expressive Rainbowbrain paint splatters on the studio mat
  const rand = mulberry32(4242);
  const cols = ['#c93c45', '#2f9fbc', '#f2c230', '#3b79e0', '#e8506a', '#2e7d32', '#ef6c00', '#8f63c9'];
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = cols[Math.floor(rand() * cols.length)];
    ctx.globalAlpha = 0.25 + rand() * 0.45;
    const x = 48 + rand() * 416;
    const y = 48 + rand() * 416;
    const r = 4 + rand() * 18;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Organic hand-drawn drawing helpers (Catmull-Rom wobbly ink, marker wash streaks,
 * pencil underdrawing, layered botanical foliage) so Mook's art looks naturally hand-drawn
 * and visibly matures from loose sketchy Lv.1 studies to confident painterly Lv.7+ works.
 */
function wobblePoints(pts, rand, amp) {
  return pts.map(([x, y]) => [x + (rand() - 0.5) * amp, y + (rand() - 0.5) * amp]);
}

function traceOrganicCurve(ctx, pts, closed = true) {
  const n = pts.length;
  if (n < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
    ctx.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
      p2[0],
      p2[1]
    );
  }
  if (closed) ctx.closePath();
}

function organicBlobPts(cx, cy, rx, ry, n, rand, lump = 0.14) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (rand() - 0.5) * 2 * lump;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return pts;
}

function drawOrganicTree(ctx, tx, ty, scale, rand, lv, strokeInk) {
  // Curved tapered trunk + organic branches
  const h = 76 * scale;
  const lean = (rand() - 0.5) * 18 * scale;
  ctx.strokeStyle = '#6f4e32';
  ctx.lineCap = 'round';
  ctx.lineWidth = 10 * scale;
  traceOrganicCurve(ctx, [[tx, ty], [tx + lean * 0.4, ty - h * 0.5], [tx + lean, ty - h]], false);
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#1c1a21';
  ctx.stroke();

  // Branches
  for (const dir of [-1, 1]) {
    ctx.strokeStyle = '#6f4e32';
    ctx.lineWidth = 4.5 * scale;
    traceOrganicCurve(
      ctx,
      [
        [tx + lean * 0.55, ty - h * 0.58],
        [tx + lean * 0.7 + dir * 18 * scale, ty - h * 0.78],
        [tx + lean + dir * 28 * scale, ty - h * 0.92],
      ],
      false
    );
    ctx.stroke();
  }

  // Layered leafy foliage clusters (shadow -> midtone -> sunlit highlight)
  const clusters = [
    [tx + lean - 18 * scale, ty - h - 4 * scale, 26 * scale, '#3f7340'],
    [tx + lean + 18 * scale, ty - h - 2 * scale, 24 * scale, '#4f8a4b'],
    [tx + lean, ty - h - 18 * scale, 30 * scale, '#68a858'],
    [tx + lean + 6 * scale, ty - h - 24 * scale, 18 * scale, '#8cc76e'],
  ];
  for (const [cx, cy, r, col] of clusters) {
    const pts = organicBlobPts(cx, cy, r * 1.15, r * 0.85, 10, rand, 0.22);
    traceOrganicCurve(ctx, pts, true);
    ctx.fillStyle = col;
    ctx.fill();
    if (lv >= 3) strokeInk(2.2);
  }
}

/**
 * Generates an evolving, naturally hand-drawn Rainbowbrain / marker-on-paper painting.
 * Visibly improves with Mook's Painting Level (1–10) and learned Style Genome:
 *  - Pencil underdrawing pass -> translucent diagonal marker washes -> layered atmospheric hills
 *  - Organic wobbly ink curves (steadiness improves with skill level!)
 *  - Hand-drawn trees, birds, crooked cabins with chimney smoke, feathered owls, mushrooms, portraits
 *  - Water reflections, cast shadows, sunbeams, ink cross-hatching & impasto dabs
 */
function renderMookPaintingToCanvas(canvas, title, promptText = '', stateCode = 3, craftPlan = null) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const lv = craftPlan?.paintLevel ?? 1;
  const tech = craftPlan?.techId ?? 'flat-marker';
  const comp = craftPlan?.compId ?? 'centered-icon';
  const seed = hashStr(title + '|' + promptText + '|' + stateCode + '|' + lv + '|' + tech);
  const rand = mulberry32(seed);
  const lower = (title + ' ' + promptText).toLowerCase();
  // Hand wobble loosens at Lv 1 (charming raw sketch) and refines into confident organic lines at higher levels
  const wobAmp = Math.max(1.8, 6.2 - lv * 0.55);

  // Warm archival watercolor paper background + subtle tooth grain
  ctx.fillStyle = '#f6f1e5';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(165, 145, 118, 0.08)';
  for (let i = 0; i < 240; i++) {
    ctx.fillRect(rand() * W, rand() * H, 1.5 + rand() * 4, 1.5);
  }

  const stateHex = getPaletteEntry(stateCode).hex;
  const palette = craftPlan?.palette?.colors?.length
    ? [...craftPlan.palette.colors, stateHex]
    : ['#c93c45', '#2f9fbc', '#3b79e0', '#e8506a', '#f2c230', '#2fa84f', '#f07a1a', '#8f63c9', stateHex];
  const pickCol = () => palette[Math.floor(rand() * palette.length)];

  const strokeInk = (lw = 3.8) => {
    ctx.strokeStyle = '#1c1a21';
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  ctx.save();
  ctx.beginPath();
  ctx.rect(16, 16, W - 32, H - 32);
  ctx.clip();

  // 1. Sky / Atmosphere wash + directional hand-marker streaks
  const isNight = /night|space|star|moon|cosmic|galaxy|midnight/.test(lower) || craftPlan?.paletteId === 'midnight-gold';
  const isSunset = /sunset|sun|warm|fire|orange|gold|ochre/.test(lower) || craftPlan?.paletteId === 'sunset-ochre';
  const skyGrad = ctx.createLinearGradient(0, 16, 0, H * 0.72);
  if (isNight) {
    skyGrad.addColorStop(0, '#1d2d6b');
    skyGrad.addColorStop(0.65, '#4669c4');
    skyGrad.addColorStop(1, '#9ab4eb');
  } else if (isSunset) {
    skyGrad.addColorStop(0, '#e5682a');
    skyGrad.addColorStop(0.55, '#f2b857');
    skyGrad.addColorStop(1, '#f8e6be');
  } else {
    skyGrad.addColorStop(0, '#a8daf0');
    skyGrad.addColorStop(0.65, '#dcf0f7');
    skyGrad.addColorStop(1, '#f6f1e5');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(16, 16, W - 32, H - 32);

  // Diagonal hand-marker / watercolor wash strokes across sky
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  for (let s = 0; s < 14; s++) {
    ctx.strokeStyle = s % 2 === 0 ? '#fdfcf5' : pickCol();
    const sx = 20 + rand() * (W - 40);
    const sy = 20 + rand() * (H * 0.45);
    ctx.beginPath();
    ctx.moveTo(sx - 45, sy + 18);
    ctx.lineTo(sx + 55, sy - 14);
    ctx.stroke();
  }
  ctx.restore();

  // Light graphite pencil underdrawing guidelines (authentic artist sketch feel!)
  ctx.save();
  ctx.strokeStyle = 'rgba(72, 64, 82, 0.16)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(22, H * 0.64);
  ctx.lineTo(W - 22, H * 0.64 + (rand() - 0.5) * 14);
  ctx.stroke();
  ctx.restore();

  // Sun or Moon (organic hand-drawn disc + Lv 6+ warm light rays)
  const sunX = comp === 'rule-of-thirds' ? W * (rand() < 0.5 ? 0.31 : 0.69) : W * (0.28 + rand() * 0.44);
  const sunY = H * (0.22 + rand() * 0.13);
  if (lv >= 6) {
    ctx.save();
    ctx.fillStyle = isNight ? 'rgba(255, 245, 200, 0.09)' : 'rgba(255, 248, 210, 0.22)';
    for (let r = 0; r < 6; r++) {
      const a = -0.5 + r * 0.42;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + Math.cos(a) * W, sunY + Math.sin(a) * H);
      ctx.lineTo(sunX + Math.cos(a + 0.14) * W, sunY + Math.sin(a + 0.14) * H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  const sunR = 25 + rand() * 12;
  traceOrganicCurve(ctx, organicBlobPts(sunX, sunY, sunR, sunR, 12, rand, 0.08), true);
  ctx.fillStyle = isNight ? '#fdf7d6' : '#f2c230';
  ctx.fill();
  strokeInk(3.4);

  // Lv 2+: Organic puffy clouds or twinkling stars + Lv 3+: distant flying birds
  if (lv >= 2) {
    if (isNight) {
      ctx.fillStyle = '#fdfcf5';
      for (let i = 0; i < 20 + lv * 4; i++) {
        const sx = 28 + rand() * (W - 56);
        const sy = 26 + rand() * (H * 0.42);
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2 + rand() * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      for (let c = 0; c < 3; c++) {
        const cx = 70 + rand() * (W - 140);
        const cy = 52 + rand() * 60;
        traceOrganicCurve(ctx, organicBlobPts(cx, cy, 42 + rand() * 14, 16 + rand() * 6, 12, rand, 0.2), true);
        ctx.fillStyle = 'rgba(253, 252, 245, 0.84)';
        ctx.fill();
        strokeInk(2.1);
      }
    }
  }
  if (lv >= 3 && !isNight) {
    ctx.strokeStyle = '#1c1a21';
    ctx.lineWidth = 2;
    for (let b = 0; b < 3; b++) {
      const bx = 90 + rand() * (W - 180);
      const by = 48 + rand() * 72;
      ctx.beginPath();
      ctx.moveTo(bx - 10, by + 3);
      ctx.quadraticCurveTo(bx - 4, by - 5, bx, by);
      ctx.quadraticCurveTo(bx + 4, by - 5, bx + 10, by + 3);
      ctx.stroke();
    }
  }

  // 2. Multi-layer organic hand-drawn hills
  const hillLayers = lv >= 4 ? 3 : lv >= 2 ? 2 : 1;
  const baseHorizon = comp === 'water-reflection' ? H * 0.56 : H * 0.65;
  for (let l = 0; l < hillLayers; l++) {
    const t = l / Math.max(1, hillLayers - 1);
    const hy = baseHorizon - (hillLayers - 1 - l) * 32 + rand() * 12;
    const ridgePts = [[12, H - 12], [12, hy]];
    for (let k = 1; k <= 6; k++) {
      const px = 12 + (k / 7) * (W - 24);
      const py = hy + Math.sin(k * 1.4 + l * 2.1 + seed) * (24 + rand() * 18) - (1 - t) * 12;
      ridgePts.push([px, py]);
    }
    ridgePts.push([W - 12, hy - 8], [W - 12, H - 12]);
    traceOrganicCurve(ctx, wobblePoints(ridgePts, rand, wobAmp * 0.7), true);
    ctx.globalAlpha = 0.58 + t * 0.42;
    ctx.fillStyle = l === hillLayers - 1 && /forest|green|hill|meadow|garden|mush|cabin|owl|tree/.test(lower)
      ? '#74b55c'
      : palette[(l + 1) % palette.length];
    ctx.fill();
    ctx.globalAlpha = 1;
    strokeInk(l === hillLayers - 1 ? 3.8 : 2.4);
  }

  // Water reflection composition
  if (comp === 'water-reflection' || /water|lake|river|pond|reflect/.test(lower)) {
    const waterY = H * 0.68;
    const wGrad = ctx.createLinearGradient(0, waterY, 0, H - 16);
    wGrad.addColorStop(0, isSunset ? '#d99a5b' : '#559eab');
    wGrad.addColorStop(1, '#223f95');
    ctx.fillStyle = wGrad;
    ctx.fillRect(16, waterY, W - 32, H - 16 - waterY);
    strokeInk(3);
    ctx.strokeStyle = 'rgba(253, 252, 245, 0.58)';
    ctx.lineWidth = 2.2;
    for (let r = 0; r < 16; r++) {
      const ry = waterY + 7 + r * 6.5;
      const rw = 22 + rand() * 68;
      const rx = sunX - rw / 2 + (rand() - 0.5) * 48;
      traceOrganicCurve(ctx, [[rx, ry], [rx + rw * 0.5, ry + (rand() - 0.5) * 3], [rx + rw, ry]], false);
      ctx.stroke();
    }
  }

  // 3. Natural Hand-Drawn Focal Subject
  const fx = comp === 'rule-of-thirds' ? W * (sunX < W / 2 ? 0.65 : 0.35) : W * 0.5;
  const fy = baseHorizon + 18;

  if (lv >= 4) {
    ctx.fillStyle = 'rgba(28, 26, 33, 0.2)';
    traceOrganicCurve(ctx, organicBlobPts(fx + 10, fy + 14, 58, 13, 10, rand, 0.14), true);
    ctx.fill();
  }

  if (/cabin|house|home|village|atelier|museum/.test(lower)) {
    // Organic cozy timber cabin with chimney & curling smoke
    const bodyPts = wobblePoints([[fx - 54, fy + 10], [fx - 56, fy - 58], [fx + 56, fy - 56], [fx + 54, fy + 10]], rand, wobAmp);
    traceOrganicCurve(ctx, bodyPts, true);
    ctx.fillStyle = '#b68152';
    ctx.fill();
    strokeInk(4);
    // Chimney + curling smoke
    ctx.fillStyle = '#9c9288';
    ctx.fillRect(fx + 22, fy - 102, 18, 36);
    strokeInk(3);
    ctx.strokeStyle = 'rgba(253, 252, 245, 0.78)';
    ctx.lineWidth = 4;
    traceOrganicCurve(ctx, [[fx + 31, fy - 106], [fx + 24, fy - 126], [fx + 40, fy - 144], [fx + 32, fy - 162]], false);
    ctx.stroke();
    // Pitched organic roof
    const roofPts = wobblePoints([[fx - 72, fy - 54], [fx, fy - 114], [fx + 72, fy - 54]], rand, wobAmp);
    traceOrganicCurve(ctx, roofPts, true);
    ctx.fillStyle = '#c93c45';
    ctx.fill();
    strokeInk(4);
    // Warm glowing window
    traceOrganicCurve(ctx, wobblePoints([[fx - 18, fy - 42], [fx + 18, fy - 42], [fx + 18, fy - 12], [fx - 18, fy - 12]], rand, 2.5), true);
    ctx.fillStyle = '#f9e076';
    ctx.fill();
    strokeInk(3);
    if (lv >= 3) drawOrganicTree(ctx, fx - 118, fy + 8, 0.9, rand, lv, strokeInk);
  } else if (/owl|bird/.test(lower)) {
    // Expressive hand-drawn owl perched on a branch!
    ctx.strokeStyle = '#6f4e32';
    ctx.lineWidth = 8;
    traceOrganicCurve(ctx, [[fx - 95, fy + 8], [fx, fy + 2], [fx + 95, fy + 10]], false);
    ctx.stroke();
    strokeInk(2.5);
    // Feathered oval body
    traceOrganicCurve(ctx, organicBlobPts(fx, fy - 48, 42, 54, 14, rand, 0.1), true);
    ctx.fillStyle = pickCol();
    ctx.fill();
    strokeInk(4);
    // Big round owl eyes + golden beak
    for (const dx of [-16, 16]) {
      traceOrganicCurve(ctx, organicBlobPts(fx + dx, fy - 72, 15, 15, 10, rand, 0.08), true);
      ctx.fillStyle = '#fdfcf5';
      ctx.fill();
      strokeInk(3);
      ctx.beginPath();
      ctx.arc(fx + dx, fy - 72, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#1c1a21';
      ctx.fill();
    }
    traceOrganicCurve(ctx, [[fx - 6, fy - 62], [fx + 6, fy - 62], [fx, fy - 48]], true);
    ctx.fillStyle = '#f2c230';
    ctx.fill();
    strokeInk(2.8);
    if (lv >= 3) drawOrganicTree(ctx, fx + 115, fy + 14, 0.85, rand, lv, strokeInk);
  } else if (/mush|mushroom|forest|garden|tree/.test(lower)) {
    // Organic hand-drawn split mushroom + real branching trees
    const stemPts = wobblePoints([[fx - 24, fy + 12], [fx - 26, fy - 72], [fx + 26, fy - 72], [fx + 24, fy + 12]], rand, wobAmp);
    traceOrganicCurve(ctx, stemPts, true);
    ctx.fillStyle = '#f6ebcb';
    ctx.fill();
    strokeInk(4);

    const capPts = organicBlobPts(fx, fy - 86, 76, 46, 14, rand, 0.12);
    traceOrganicCurve(ctx, capPts, true);
    ctx.fillStyle = '#e8506a';
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.rect(16, 16, fx - 16, H);
    ctx.clip();
    traceOrganicCurve(ctx, capPts, true);
    ctx.fillStyle = '#3b79e0';
    ctx.fill();
    ctx.restore();
    traceOrganicCurve(ctx, capPts, true);
    strokeInk(4.2);

    if (lv >= 2) drawOrganicTree(ctx, fx - 120, fy + 10, 0.88, rand, lv, strokeInk);
    if (lv >= 4) drawOrganicTree(ctx, fx + 124, fy + 12, 0.78, rand, lv, strokeInk);
  } else if (/portrait|mook|face|friend|character|self/.test(lower)) {
    const cy = H * 0.48;
    const headPts = organicBlobPts(fx, cy, 72, 74, 16, rand, 0.06);
    traceOrganicCurve(ctx, headPts, true);
    ctx.fillStyle = '#2f9fbc';
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.rect(16, 16, fx - 16, H);
    ctx.clip();
    traceOrganicCurve(ctx, headPts, true);
    ctx.fillStyle = '#c93c45';
    ctx.fill();
    ctx.restore();
    traceOrganicCurve(ctx, headPts, true);
    strokeInk(4.8);
    // 3 sketchy ink hair strands
    for (let h = 0; h < 3; h++) {
      traceOrganicCurve(ctx, [[fx - 6 + h * 11, cy - 72], [fx - 2 + h * 13, cy - 94], [fx + 8 + h * 14, cy - 104]], false);
      strokeInk(3.6);
    }
    for (const dx of [-25, 25]) {
      traceOrganicCurve(ctx, organicBlobPts(fx + dx, cy - 8, 19, 19, 10, rand, 0.08), true);
      ctx.fillStyle = '#fdfcf5';
      ctx.fill();
      strokeInk(3.5);
      ctx.beginPath();
      ctx.arc(fx + dx, cy - 8, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#1c1a21';
      ctx.fill();
    }
    traceOrganicCurve(ctx, [[fx - 6, cy + 4], [fx + 6, cy + 4], [fx, cy + 25]], true);
    ctx.fillStyle = '#c93c45';
    ctx.fill();
    strokeInk(3.2);
  } else {
    // Organic Rainbowbrain narrative composition (curved trees + sculptural hand-drawn forms)
    if (lv >= 3) drawOrganicTree(ctx, W * 0.22, baseHorizon + 12, 0.85, rand, lv, strokeInk);
    const shapeCount = 4 + Math.min(7, lv + 1);
    for (let i = 0; i < shapeCount; i++) {
      const t = i / shapeCount;
      const sx = comp === 'diagonal-dynamic' ? 74 + t * (W - 148) : 86 + rand() * (W - 172);
      const sy = comp === 'diagonal-dynamic' ? H - 96 - t * (H - 188) : 92 + rand() * (H - 184);
      const sr = 18 + rand() * (30 + lv * 2);
      const pts = organicBlobPts(sx, sy, sr, sr * (0.72 + rand() * 0.45), 10, rand, 0.18);
      traceOrganicCurve(ctx, pts, true);
      ctx.fillStyle = pickCol();
      ctx.fill();
      strokeInk(3.6);
    }
  }

  // Foreground hand-drawn grass blades & tiny wildflowers (Lv 2+)
  if (lv >= 2 && comp !== 'water-reflection') {
    for (let g = 0; g < 18 + lv * 3; g++) {
      const gx = 28 + rand() * (W - 56);
      const gy = H - 20 - rand() * 34;
      ctx.strokeStyle = '#2e5d34';
      ctx.lineWidth = 2;
      traceOrganicCurve(ctx, [[gx, gy], [gx + (rand() - 0.5) * 10, gy - 14 - rand() * 10]], false);
      ctx.stroke();
      if (lv >= 4 && g % 5 === 0) {
        ctx.fillStyle = g % 10 === 0 ? '#f2c230' : '#e8506a';
        ctx.beginPath();
        ctx.arc(gx, gy - 16, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 4. Learned Brushwork & Ink Cross-Hatching Finish
  if (tech === 'stippled-gouache' || tech === 'impasto-splat' || lv >= 3) {
    const dabs = tech === 'impasto-splat' ? 140 : 75;
    for (let i = 0; i < dabs; i++) {
      ctx.fillStyle = pickCol();
      ctx.globalAlpha = tech === 'impasto-splat' ? 0.22 : 0.13;
      ctx.beginPath();
      ctx.arc(24 + rand() * (W - 48), 24 + rand() * (H - 48), 2 + rand() * (tech === 'impasto-splat' ? 7 : 3.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  if (tech === 'cross-hatch' || lv >= 5) {
    ctx.strokeStyle = 'rgba(28, 26, 33, 0.16)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 40; i++) {
      const hx = 28 + rand() * (W - 56);
      const hy = H * 0.62 + rand() * (H * 0.32);
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + 16, hy - 14);
      ctx.stroke();
    }
  }

  ctx.restore();

  // Hand-drawn wobbly ink border & Mook signature
  traceOrganicCurve(ctx, wobblePoints([[16, 16], [W - 16, 16], [W - 16, H - 16], [16, H - 16]], rand, 2.5), true);
  strokeInk(5);

  ctx.fillStyle = '#1c1a21';
  ctx.font = 'bold 16px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText(`MOOK · LV.${lv}`, W - 134, H - 26);
}

export class MookWorkshop {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'MookWorkshop';
    // Placed in Gallery 2's sunny front-left studio alcove (walkable all around)
    this.origin = new THREE.Vector3(-5.1, 0, 4.9);
    this.group.position.copy(this.origin);
    this.group.rotation.y = 0.52;

    this.listeners = new Set();
    this.state = this._loadState();

    this.turntable = null;
    this.activeSculpture = null;
    this.sculptAnim = 0; // 0..1 coalescing animation when sculpting

    this.easelCanvas = document.createElement('canvas');
    this.easelCanvas.width = 512;
    this.easelCanvas.height = 384;
    this.easelTexture = new THREE.CanvasTexture(this.easelCanvas);
    this.easelTexture.colorSpace = THREE.SRGBColorSpace;
    this.paintAnim = 0;
    this.activeDrawSession = null;

    this.clickableMeshes = [];
    this.easelGroup = null;
    this.easelPos = new THREE.Vector3(
      typeof this.state.easelX === 'number' ? this.state.easelX : -3.65,
      0,
      typeof this.state.easelZ === 'number' ? this.state.easelZ : 5.05
    );
    this.easelYaw = typeof this.state.easelYaw === 'number' ? this.state.easelYaw : 0.24;
    this.easelRoom = this.state.easelRoom || 'Gallery 2';
    this._buildStudioFurniture();

    // Draw an inviting initial study onto Mook's easel
    const initStrokes = composeDrawingStrokes('Morning Mushroom Study', 'mushroom garden sunny', null);
    LiveDrawingSession.renderInstant(this.easelCanvas, initStrokes);
    this.easelTexture.needsUpdate = true;
  }

  _loadState() {
    try {
      const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.points === 'number') {
          return {
            points: parsed.points,
            totalEarned: parsed.totalEarned || parsed.points,
            sculptCount: parsed.sculptCount || 0,
            paintCount: parsed.paintCount || 0,
            expansionCount: Math.max(0, Math.min(EXPANSION_WING_SPECS.length, parsed.expansionCount || 0)),
            easelX: typeof parsed.easelX === 'number' ? parsed.easelX : -3.65,
            easelZ: typeof parsed.easelZ === 'number' ? parsed.easelZ : 5.05,
            easelYaw: typeof parsed.easelYaw === 'number' ? parsed.easelYaw : 0.24,
            easelRoom: parsed.easelRoom || 'Gallery 2',
          };
        }
      }
    } catch {
      // ignore
    }
    return {
      points: 60, // Starter studio points so Mook can sculpt & paint right away
      totalEarned: 60,
      sculptCount: 0,
      paintCount: 0,
      expansionCount: 0,
      easelX: -3.65,
      easelZ: 5.05,
      easelYaw: 0.24,
      easelRoom: 'Gallery 2',
    };
  }

  _saveState() {
    try {
      localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(this.state));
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
    return { ...this.state };
  }

  restorePointLedger(ledger) {
    if (!Number.isFinite(ledger?.points) || !Number.isFinite(ledger?.totalEarned)) return;
    this.state.points = Math.max(0, Math.round(ledger.points));
    this.state.totalEarned = Math.max(this.state.points, Math.round(ledger.totalEarned));
    this._saveState();
    this._emit();
  }

  awardPoints(amount, reason = 'visitor message') {
    const delta = Math.max(1, Math.round(amount));
    this.state.points += delta;
    this.state.totalEarned += delta;
    this._saveState();
    this._emit();
    return { delta, points: this.state.points, reason };
  }

  spendPoints(amount) {
    if (this.state.points < amount) {
      return { ok: false, needed: amount - this.state.points, points: this.state.points };
    }
    this.state.points -= amount;
    this._saveState();
    this._emit();
    return { ok: true, points: this.state.points };
  }

  getNextExpansionSpec() {
    if (this.state.expansionCount >= EXPANSION_WING_SPECS.length) return null;
    return EXPANSION_WING_SPECS[this.state.expansionCount];
  }

  recordExpansionBuilt() {
    this.state.expansionCount = Math.min(EXPANSION_WING_SPECS.length, (this.state.expansionCount || 0) + 1);
    this._saveState();
    this._emit();
    return EXPANSION_WING_SPECS[this.state.expansionCount - 1];
  }

  /**
   * Moves Mook's portable plein-air painter's easel & live canvas to ANY spot in the museum!
   */
  moveEaselTo(x, z, yaw = 0, roomLabel = 'Gallery 2') {
    this.easelPos.set(x, 0, z);
    this.easelYaw = yaw;
    this.easelRoom = roomLabel;
    if (this.easelGroup) {
      this.easelGroup.position.set(x, 0, z);
      this.easelGroup.rotation.y = yaw;
      this.easelGroup.visible = true;
    }
    this.state.easelX = Number(x.toFixed(2));
    this.state.easelZ = Number(z.toFixed(2));
    this.state.easelYaw = Number(yaw.toFixed(2));
    this.state.easelRoom = roomLabel;
    this._saveState();
    this._emit();
  }

  setEaselCarried(carrying) {
    if (this.easelGroup) {
      this.easelGroup.visible = !carrying;
    }
  }

  getMookWorkPositions() {
    // World-space positions where Mook stands to sculpt (at workshop) or paint (wherever his portable easel currently sits!)
    const sculptStand = new THREE.Vector3(0.1, 0, 1.35).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.group.rotation.y).add(this.origin);
    const sculptLook = new THREE.Vector3(0.0, 1.3, 0.0).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.group.rotation.y).add(this.origin);
    const fwdX = Math.sin(this.easelYaw);
    const fwdZ = Math.cos(this.easelYaw);
    const easelStand = new THREE.Vector3(this.easelPos.x + fwdX * 1.18, 0.04, this.easelPos.z + fwdZ * 1.18);
    const easelLook = new THREE.Vector3(this.easelPos.x, 1.48, this.easelPos.z);
    return { sculptStand, sculptLook, easelStand, easelLook };
  }

  _buildStudioFurniture() {
    const oakMat = new THREE.MeshStandardMaterial({ color: 0xc59766, roughness: 0.65, metalness: 0.05 });
    const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x8f663e, roughness: 0.72, metalness: 0.05 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.3, metalness: 0.75 });
    const clayMat = new THREE.MeshStandardMaterial({ color: 0xd9c5a9, roughness: 0.85 });

    // 1. Paint-splattered studio rug
    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 3.2),
      new THREE.MeshStandardMaterial({ map: makeSplatterRugTexture(), roughness: 0.92 })
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0.3, 0.02, 0.1);
    rug.receiveShadow = true;
    this.group.add(rug);

    // 2. Sculpting Turntable Stand (center-left of workshop)
    const standGroup = new THREE.Group();
    standGroup.position.set(0, 0, -0.15);

    const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 0.86, 20), oakMat);
    standBase.position.y = 0.43;
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    standBase.userData = { workshopAction: 'sculpt' };
    standGroup.add(standBase);
    this.clickableMeshes.push(standBase);

    this.turntable = new THREE.Group();
    this.turntable.position.y = 0.88;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 28), clayMat);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.026, 8, 32), brassMat);
    rim.rotation.x = Math.PI / 2;
    this.turntable.add(plate, rim);
    standGroup.add(this.turntable);
    this.group.add(standGroup);

    // 3. Butcher-block Workbench with Rainbowbrain Pigment Jars (left side)
    const bench = new THREE.Group();
    bench.position.set(-1.55, 0, -0.35);

    const top = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.09, 0.72), oakMat);
    top.position.y = 0.86;
    top.castShadow = true;
    top.receiveShadow = true;
    bench.add(top);

    for (const [lx, lz] of [[-0.62, -0.26], [0.62, -0.26], [-0.62, 0.26], [0.62, 0.26]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.84, 0.08), darkOakMat);
      leg.position.set(lx, 0.42, lz);
      bench.add(leg);
    }

    // 8 Rainbowbrain pigment jars (0..7)
    for (let i = 0; i < 8; i++) {
      const p = ALIEN_PALETTE[i];
      const jar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.11, 12),
        new THREE.MeshStandardMaterial({ color: p.hex, roughness: 0.35 })
      );
      jar.position.set(-0.52 + i * 0.14, 0.96, -0.14 + (i % 2) * 0.12);
      bench.add(jar);

      // Tiny brush sticking out of every other jar
      if (i % 2 === 0) {
        const brush = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 6), darkOakMat);
        brush.position.set(jar.position.x, 1.07, jar.position.z);
        brush.rotation.z = 0.22;
        bench.add(brush);
      }
    }

    // Warm brass studio lamp on the workbench
    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.52, 8), brassMat);
    lampStem.position.set(-0.55, 1.15, -0.2);
    bench.add(lampStem);
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 16, 1, true), brassMat);
    lampShade.position.set(-0.46, 1.42, -0.15);
    lampShade.rotation.z = -0.45;
    bench.add(lampShade);

    this.studioLight = new THREE.PointLight(0xffe9c4, 8, 9, 1.5);
    this.studioLight.position.set(0.2, 2.6, 0.4);
    this.group.add(this.studioLight);

    this.group.add(bench);

    // 4. Portable Plein-Air Wooden A-Frame Easel with Live Canvas (mounted directly in world space so Mook can carry it into ANY room!)
    const easel = new THREE.Group();
    easel.name = 'MookPortableEasel';
    easel.position.copy(this.easelPos);
    easel.rotation.y = this.easelYaw;
    this.easelGroup = easel;

    const legGeo = new THREE.BoxGeometry(0.06, 1.95, 0.06);
    const legL = new THREE.Mesh(legGeo, darkOakMat);
    legL.position.set(-0.42, 0.95, 0.12);
    legL.rotation.z = -0.14;
    legL.rotation.x = -0.12;
    easel.add(legL);

    const legR = new THREE.Mesh(legGeo, darkOakMat);
    legR.position.set(0.42, 0.95, 0.12);
    legR.rotation.z = 0.14;
    legR.rotation.x = -0.12;
    easel.add(legR);

    const legBack = new THREE.Mesh(legGeo, darkOakMat);
    legBack.position.set(0, 0.92, -0.35);
    legBack.rotation.x = 0.28;
    easel.add(legBack);

    // Canvas ledge
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.06, 0.12), oakMat);
    ledge.position.set(0, 0.98, 0.16);
    easel.add(ledge);

    // Canvas frame + live painting surface
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.04, 0.05), oakMat);
    frame.position.set(0, 1.52, 0.10);
    frame.rotation.x = -0.12;
    frame.userData = { workshopAction: 'paint' };
    easel.add(frame);
    this.clickableMeshes.push(frame);

    this.easelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.28, 0.96),
      new THREE.MeshBasicMaterial({ map: this.easelTexture })
    );
    this.easelMesh.position.set(0, 1.52, 0.132);
    this.easelMesh.rotation.x = -0.12;
    this.easelMesh.userData = { workshopAction: 'paint' };
    easel.add(this.easelMesh);
    this.clickableMeshes.push(this.easelMesh);
    // Note: this.easelGroup is added directly to museum.scene so Mook can carry & set it up anywhere!

    // 5. Workshop Sign on a small standing easel post
    const signPost = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 8), brassMat);
    signPost.position.set(-1.55, 0.78, 0.55);
    this.group.add(signPost);

    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(1.32, 0.36),
      new THREE.MeshBasicMaterial({ map: makeStudioSignTexture() })
    );
    signBoard.position.set(-1.55, 1.62, 0.58);
    this.group.add(signBoard);
  }

  /**
   * Places a freshly sculpted GEO_SPLAT statue onto the rotating workshop turntable
   * with a live coalescing sculpt-in animation.
   */
  showSculptureOnTurntable(geoHandle, splatParams) {
    if (this.activeSculpture) {
      this.turntable.remove(this.activeSculpture.pointsMesh);
      this.turntable.remove(this.activeSculpture.handleOverlay);
      this.activeSculpture.geometry.dispose();
      this.activeSculpture.material.dispose();
    }
    const obj = evaluateGeoHandleToSplats(geoHandle, {
      ...splatParams,
      density: Math.max(1500, splatParams.density || 1500),
    });
    obj.pointsMesh.scale.setScalar(0.72);
    obj.pointsMesh.position.y = 0.05;
    obj.handleOverlay.visible = false;
    this.turntable.add(obj.pointsMesh);
    this.turntable.add(obj.handleOverlay);
    this.activeSculpture = obj;
    this.sculptAnim = 0.05;

    this.state.sculptCount += 1;
    this._saveState();
    this._emit();
  }

  /**
   * Starts a REAL live stroke-by-stroke drawing session on Mook's 3D easel canvas
   * (so you watch him sketch, wash, ink, and sign in real time while his rigged arm tracks the brush!)
   * and returns a finished clone texture + Sketchbook thumbnail.
   */
  paintOnEasel(title, promptText, stateCode = 3, craftPlan = null, liveEyeSwatches = null) {
    // If Mook is painting plein-air from his live 3D Artist Eye-Cam, blend his REAL sampled pigment colors into the canvas!
    let effectivePlan = craftPlan;
    if (Array.isArray(liveEyeSwatches) && liveEyeSwatches.length >= 2) {
      const hexList = liveEyeSwatches.map((s) => (typeof s === 'string' ? s : s.hex)).filter(Boolean);
      effectivePlan = {
        ...(craftPlan || {}),
        palette: {
          ...(craftPlan?.palette || {}),
          name: 'Live Artist Sight Palette',
          colors: [...hexList, ...(craftPlan?.palette?.colors || []).slice(0, 2)],
        },
      };
    }
    const strokes = composeDrawingStrokes(title, promptText, effectivePlan, this.easelCanvas.width, this.easelCanvas.height);

    // Start live stroke-by-stroke drawing right on the 3D easel!
    this.activeDrawSession = new LiveDrawingSession(this.easelCanvas, strokes);
    this.lastDrawingFrame = null;
    this.easelTexture.needsUpdate = true;
    this.paintAnim = 0.05;

    // Render finished snapshot for the framed gallery wall copy & Sketchbook thumbnail
    const copy = document.createElement('canvas');
    copy.width = this.easelCanvas.width;
    copy.height = this.easelCanvas.height;
    LiveDrawingSession.renderInstant(copy, strokes);
    const hungTex = new THREE.CanvasTexture(copy);
    hungTex.colorSpace = THREE.SRGBColorSpace;

    let thumb = null;
    try {
      const tc = document.createElement('canvas');
      tc.width = 160;
      tc.height = 120;
      tc.getContext('2d').drawImage(copy, 0, 0, 160, 120);
      thumb = tc.toDataURL('image/jpeg', 0.68);
    } catch {
      // ignore
    }

    this.state.paintCount += 1;
    this._saveState();
    this._emit();

    return {
      title,
      drawing: this.activeDrawSession,
      texture: hungTex,
      canvas: copy,
      aspect: copy.width / copy.height,
      thumb,
      strokeCount: strokes.length,
      splatMarks: strokes.filter((stroke) => stroke.kind === 'splat').map((stroke) => stroke.mark),
    };
  }

  getDrawCursor() {
    if (this.activeDrawSession && !this.activeDrawSession.done) {
      const cursor = this.activeDrawSession.cursor;
      if (!cursor?.isDrawing || !this.easelMesh) return cursor;
      this.cursorTarget ??= new THREE.Vector3();
      this.cursorTarget.set((cursor.u - 0.5) * 1.28, (0.5 - cursor.v) * 0.96, 0.025);
      return { ...cursor, target: this.easelMesh.localToWorld(this.cursorTarget) };
    }
    return null;
  }

  update(dt, elapsedTime) {
    if (this.activeDrawSession && !this.activeDrawSession.done) {
      const elapsed = this.lastDrawingFrame === null ? dt : Math.max(0, elapsedTime - this.lastDrawingFrame);
      this.lastDrawingFrame = elapsedTime;
      if (this.activeDrawSession.step(Math.min(this.maxDrawingFrame ?? 0.28, elapsed))) {
        this.easelTexture.needsUpdate = true;
      }
    }
    if (this.turntable) {
      this.turntable.rotation.y += dt * (this.sculptAnim > 0 && this.sculptAnim < 1 ? 2.4 : 0.45);
    }
    if (this.activeSculpture) {
      if (this.sculptAnim < 1) {
        this.sculptAnim = Math.min(1, this.sculptAnim + dt * 0.75);
        const ease = 1 - Math.pow(1 - this.sculptAnim, 3);
        this.activeSculpture.pointsMesh.scale.setScalar(0.72 * Math.max(0.08, ease));
      }
      this.activeSculpture.material.uniforms.uTime.value = elapsedTime;
      this.activeSculpture.material.uniforms.uPulse.value = this.sculptAnim < 1 ? (1 - this.sculptAnim) * 0.8 : 0.02;
    }
    if (this.paintAnim > 0 && this.paintAnim < 1) {
      this.paintAnim = Math.min(1, this.paintAnim + dt * 0.9);
      const ease = 1 - Math.pow(1 - this.paintAnim, 3);
      this.easelMesh.scale.set(0.92 + 0.08 * ease, 0.92 + 0.08 * ease, 1);
    }
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

