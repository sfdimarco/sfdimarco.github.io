/**
 * src/drawer.js
 * Mook's Real Stroke-by-Stroke Generative Drawing Engine.
 *
 * Instead of stamping static clip-art templates, Mook composes a real ordered queue
 * of freehand strokes:
 *   1. Light graphite pencil underdrawing gestures
 *   2. Layered translucent marker / watercolor washes
 *   3. Composable freehand drawn subjects (figures, creatures, trees, cabins, mushrooms, celestial, abstract contours)
 *   4. Expressive ink linework, shadow cross-hatching & impasto dabs (scales with Painting Lv. 1–10)
 *   5. Hand-written "MOOK" signature stroke-by-stroke!
 *
 * Each frame steps the pen tip forward along the active stroke and reports { u, v, isDrawing, strokeColor }
 * so Mook's rigged right arm & paintbrush physically track where he is drawing on the 3D easel!
 */

import { applyArtistColorPrecision } from './art-cortex.js';
import { composeSplatStudy, drawSplatMark } from './splat-study.js';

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

function wobble(pts, rand, amp) {
  return pts.map(([x, y]) => [x + (rand() - 0.5) * amp, y + (rand() - 0.5) * amp]);
}

function blobPts(cx, cy, rx, ry, n, rand, lump = 0.14) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (rand() - 0.5) * 2 * lump;
    out.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return out;
}

function arcPts(cx, cy, rx, ry, a0, a1, n, rand, wob = 2.0) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n);
    out.push([cx + Math.cos(a) * rx + (rand() - 0.5) * wob, cy + Math.sin(a) * ry + (rand() - 0.5) * wob]);
  }
  return out;
}

/**
 * Generates an ordered list of real freehand strokes for Mook to draw on his 512x384 easel canvas.
 */
export function composeDrawingStrokes(title, promptText = '', craftPlan = null, W = 512, H = 384) {
  if (craftPlan?.medium === 'splat') {
    const observation = { ...craftPlan.visualConcept, paletteHexes: craftPlan.visualConcept?.paletteHexes ?? craftPlan.palette?.colors };
    const study = composeSplatStudy({ observation, rhythm: craftPlan.paintRhythm, seed: craftPlan.studySeed ?? title, W, H });
    return study.marks.map((mark) => ({ kind: 'splat', color: mark.color, pts: [[mark.x, mark.y]], mark }));
  }
  const m = craftPlan?.brainMastery || null;
  const lv = m?.artLevel ?? craftPlan?.paintLevel ?? 1;
  const colorAcc = m?.colorAccuracy ?? Math.min(0.92, 0.28 + lv * 0.07);
  const propCtrl = m?.proportionControl ?? Math.min(0.92, 0.25 + lv * 0.07);
  const formComp = m?.formComplexity ?? Math.min(0.92, 0.25 + lv * 0.07);
  const compBal = m?.compositionBalance ?? Math.min(0.92, 0.28 + lv * 0.07);
  const tech = craftPlan?.techId ?? 'flat-marker';
  const comp = craftPlan?.compId ?? 'centered-icon';
  const vc = craftPlan?.visualConcept || null;
  const lower = (title + ' ' + promptText).toLowerCase();
  const seed = hashStr(title + '|' + promptText + '|' + lv + '|' + Math.round(propCtrl * 100) + '|' + tech);
  const rand = mulberry32(seed);
  // Proportion control inside Mook's Splat Brain directly steadies his hand!
  const wobAmp = Math.max(1.2, 6.4 * (1 - propCtrl * 0.82));

  const rawPalette = craftPlan?.palette?.colors?.length
    ? craftPlan.palette.colors
    : ['#c93c45', '#2f9fbc', '#3b79e0', '#e8506a', '#f2c230', '#629b58', '#ef6c00', '#8f63c9'];
  const palette = rawPalette.map((hex) => applyArtistColorPrecision(hex, colorAcc, rand));
  const pick = () => palette[Math.floor(rand() * palette.length)];

  const strokes = [];
  const pushLine = (pts, color, width = 3.5, alpha = 1, kind = 'ink') => {
    if (pts.length >= 2) strokes.push({ kind, pts, color, width, alpha, closed: false });
  };
  const pushFill = (pts, fillCol, strokeCol = '#1c1a21', width = 3.6, alpha = 1) => {
    if (pts.length >= 3) strokes.push({ kind: 'fill', pts, color: fillCol, strokeCol, width, alpha, closed: true });
  };

  // ── TRUE OBSERVATIONAL STILL-LIFE / SCULPTURE STUDY DIRECTLY FROM MOOK'S REAL EYE-CAM RETINA! ──
  // Whenever Mook paints what he actually sees OR recalls a learned visual engram of a sculpture,
  // he genuinely draws its observed silhouette, proportions, vertical mass & sampled pigments!
  const isObservational = Boolean(
    vc &&
    Array.isArray(vc.grid8x8) &&
    vc.grid8x8.length === 64 &&
    (craftPlan?.fromSight || vc.isSculpture || vc.source === 'brain-engram')
  );
  if (isObservational) {
    const aspectErr = (1 - propCtrl) * (rand() - 0.5) * 0.55;
    const obsAspect = Math.max(0.45, Math.min(1.85, (vc.aspectRatio || 0.9) + aspectErr));
    const maxBoxH = H * (0.52 + compBal * 0.14);
    const maxBoxW = W * (0.50 + compBal * 0.16);
    let subjW = maxBoxH * obsAspect;
    let subjH = maxBoxH;
    if (subjW > maxBoxW) {
      subjW = maxBoxW;
      subjH = subjW / obsAspect;
    }
    const centerShift = (1 - compBal) * (rand() - 0.5) * 72;
    const cx = W * 0.5 + centerShift;
    const cy = H * (vc.isSculpture ? 0.45 : 0.49);
    const x0 = cx - subjW * 0.5;
    const y0 = cy - subjH * 0.5;

    // 1. Observed gallery backdrop wash (sampled from outer border cells of Mook's real eye grid!)
    const wallSample = vc.grid8x8[0]?.hex || '#d8cde0';
    const wallHex = applyArtistColorPrecision(wallSample, colorAcc, rand);
    for (let band = 0; band < 7; band++) {
      const y = 30 + band * 48;
      pushLine(wobble([[20, y], [W * 0.5, y + (rand() - 0.5) * 8], [W - 20, y]], rand, 5), wallHex, 58, 0.36, 'wash');
    }
    // Warm gallery floor / table plane
    const floorY = Math.min(H - 52, y0 + subjH + 14);
    pushFill(
      wobble([[18, floorY], [W - 18, floorY], [W - 18, H - 18], [18, H - 18]], rand, 3),
      applyArtistColorPrecision('#c9a47a', colorAcc, rand),
      '#1c1a21',
      2.2,
      0.55
    );

    // 2. Real artist proportional sighting lines (construction grid tightening as proportionControl grows!)
    pushLine(wobble([[x0, y0], [x0 + subjW, y0], [x0 + subjW, y0 + subjH], [x0, y0 + subjH], [x0, y0]], rand, wobAmp * 0.8), 'rgba(62,52,78,0.28)', 1.3, 1, 'pencil');
    pushLine(wobble([[cx, y0 - 12], [cx, y0 + subjH + 12]], rand, wobAmp * 0.5), 'rgba(62,52,78,0.22)', 1.1, 1, 'pencil');

    // If studying a sculpture, draw its travertine gallery pedestal beneath it!
    if (vc.isSculpture) {
      const pedW = Math.max(76, subjW * 0.62);
      const pedTop = y0 + subjH - 4;
      pushFill(
        wobble([[cx - pedW * 0.54, pedTop], [cx + pedW * 0.54, pedTop], [cx + pedW * 0.5, H - 22], [cx - pedW * 0.5, H - 22]], rand, wobAmp * 0.7),
        applyArtistColorPrecision('#efe6d6', colorAcc, rand),
        '#1c1a21',
        3.0,
        0.95
      );
      pushLine([[cx - pedW * 0.54, pedTop + 10], [cx + pedW * 0.54, pedTop + 10]], '#b98e62', 3.0, 0.85, 'ink');
    }

    // 3. Paint the ACTUAL observed 8×8 retinal form & color patches (coarser at low mastery, finer & layered at high mastery!)
    const stride = formComp < 0.40 ? 2 : 1;
    const cellW = subjW / 8;
    const cellH = subjH / 8;
    const fgThreshold = formComp > 0.55 ? 0.14 : 0.20;
    const contourPtsL = [];
    const contourPtsR = [];

    for (let gy = 0; gy < 8; gy += stride) {
      let rowMinX = Infinity;
      let rowMaxX = -Infinity;
      for (let gx = 0; gx < 8; gx += stride) {
        const cell = vc.grid8x8[gy * 8 + gx];
        if (!cell) continue;
        if (cell.fg < fgThreshold && vc.isSculpture) continue;

        const px = x0 + (gx + stride * 0.5) * cellW + (rand() - 0.5) * wobAmp * 1.4;
        const py = y0 + (gy + stride * 0.5) * cellH + (rand() - 0.5) * wobAmp * 1.4;
        const rx = cellW * stride * (0.58 + (1 - propCtrl) * 0.22);
        const ry = cellH * stride * (0.58 + (1 - propCtrl) * 0.22);
        const col = applyArtistColorPrecision(cell.hex, colorAcc, rand);

        pushFill(
          blobPts(px, py, rx, ry, formComp > 0.55 ? 10 : 7, rand, 0.12 + (1 - propCtrl) * 0.16),
          col,
          formComp > 0.60 ? 'rgba(28,26,33,0.42)' : 'rgba(28,26,33,0.18)',
          formComp > 0.60 ? 1.8 : 1.1,
          0.92
        );
        if (px - rx < rowMinX) rowMinX = px - rx;
        if (px + rx > rowMaxX) rowMaxX = px + rx;
      }
      if (isFinite(rowMinX)) {
        const ryMid = y0 + (gy + stride * 0.5) * cellH;
        contourPtsL.push([rowMinX, ryMid]);
        contourPtsR.push([rowMaxX, ryMid]);
      }
    }

    // 4. Sculptural contour ink outline, directional shadow hatching (from real lightBias!), & specular accents
    if (contourPtsL.length >= 2) {
      const outline = [...contourPtsL, ...contourPtsR.reverse(), contourPtsL[0]];
      pushLine(wobble(outline, rand, wobAmp * 0.65), '#1c1a21', 2.4 + formComp * 1.6, 0.9, 'ink');
    }
    // Shadow cross-hatching on the side opposite observed light!
    const shadowSide = (vc.lightBias || 0) >= 0 ? 1 : -1;
    const hatchCount = Math.round(6 + formComp * 24);
    for (let h = 0; h < hatchCount; h++) {
      const hx = cx + shadowSide * (subjW * 0.12 + rand() * subjW * 0.32);
      const hy = y0 + rand() * subjH;
      pushLine([[hx, hy], [hx + 12 * shadowSide, hy - 10]], 'rgba(24,18,32,0.28)', 1.4, 1, 'hatch');
    }
    // Impasto specular light dabs on the lit side as formComplexity climbs!
    if (formComp >= 0.42) {
      const dabs = Math.round(8 + formComp * 20);
      for (let d = 0; d < dabs; d++) {
        const dx = cx - shadowSide * (subjW * 0.08 + rand() * subjW * 0.30);
        const dy = y0 + rand() * subjH * 0.7;
        pushFill(blobPts(dx, dy, 4 + rand() * 5, 3 + rand() * 4, 6, rand, 0.15), '#fffaf0', null, 0, 0.42);
      }
    }

    // 5. Hand-drawn frame & MOOK signature
    pushLine(wobble([[16, 16], [W - 16, 16], [W - 16, H - 16], [16, H - 16], [16, 16]], rand, 2.2), '#1c1a21', 4.6, 1, 'ink');
    const sx = W - 98;
    const sy = H - 26;
    pushLine([[sx, sy], [sx, sy - 14], [sx + 7, sy - 6], [sx + 14, sy - 14], [sx + 14, sy]], '#1c1a21', 2.4);
    pushLine(blobPts(sx + 26, sy - 7, 6, 7, 8, rand, 0.06), '#1c1a21', 2.4);
    pushLine(blobPts(sx + 44, sy - 7, 6, 7, 8, rand, 0.06), '#1c1a21', 2.4);
    pushLine([[sx + 56, sy - 14], [sx + 56, sy]], '#1c1a21', 2.4);
    pushLine([[sx + 66, sy - 14], [sx + 56, sy - 7], [sx + 66, sy]], '#1c1a21', 2.4);
    return strokes;
  }

  const isNight = /night|space|star|moon|cosmic|galaxy|midnight/.test(lower) || craftPlan?.paletteId === 'midnight-gold';
  const isSunset = /sunset|sun|warm|fire|orange|gold|ochre/.test(lower) || craftPlan?.paletteId === 'sunset-ochre';
  const hasWater = comp === 'water-reflection' || /water|lake|river|pond|ocean|reflect/.test(lower);

  const horizonY = hasWater ? H * 0.56 : H * 0.64;
  const focalX = comp === 'rule-of-thirds' ? W * (rand() < 0.5 ? 0.36 : 0.64) : W * 0.5;
  const sunX = focalX > W * 0.5 ? W * 0.28 : W * 0.72;
  const sunY = H * (0.22 + rand() * 0.12);

  // ── STAGE 1: LIGHT GRAPHITE PENCIL UNDERDRAWING ──
  pushLine(wobble([[24, horizonY], [W * 0.5, horizonY + (rand() - 0.5) * 10], [W - 24, horizonY]], rand, 2), 'rgba(70,62,82,0.22)', 1.4, 1, 'pencil');
  pushLine(blobPts(focalX, horizonY - 40, 62, 54, 12, rand, 0.08), 'rgba(70,62,82,0.18)', 1.2, 1, 'pencil');

  // ── STAGE 2: FREEHAND SKY & GROUND MARKER WASHES ──
  const skyCols = isNight ? ['#223882', '#3f62bf', '#7c9be0'] : isSunset ? ['#e36b2c', '#f0af4c', '#f7dfb0'] : ['#9ad4ed', '#c8e9f5', '#eef6f8'];
  for (let band = 0; band < 6; band++) {
    const y = 34 + band * 34;
    const col = skyCols[Math.min(skyCols.length - 1, Math.floor(band / 2))];
    pushLine(
      wobble([[22, y + 6], [W * 0.35, y - 4], [W * 0.7, y + 5], [W - 22, y - 3]], rand, 6),
      col,
      44,
      0.52,
      'wash'
    );
  }

  // Rolling atmospheric hill strokes (more layers at higher Painting Level!)
  const hillCount = lv >= 4 ? 3 : lv >= 2 ? 2 : 1;
  for (let h = 0; h < hillCount; h++) {
    const hy = horizonY - (hillCount - 1 - h) * 28;
    const ridge = [[16, H - 16], [16, hy]];
    for (let k = 1; k <= 5; k++) {
      ridge.push([16 + (k / 6) * (W - 32), hy + Math.sin(k * 1.3 + h * 2.4 + seed) * 22]);
    }
    ridge.push([W - 16, hy - 6], [W - 16, H - 16]);
    const hCol = h === hillCount - 1 ? '#72b35a' : palette[(h + 1) % palette.length];
    pushFill(wobble(ridge, rand, wobAmp * 0.7), hCol, '#1c1a21', h === hillCount - 1 ? 3.5 : 2.2, 0.72 + h * 0.14);
  }

  // Water reflection washes & shimmer strokes
  if (hasWater) {
    const wy = H * 0.67;
    pushFill([[16, wy], [W - 16, wy], [W - 16, H - 16], [16, H - 16]], isSunset ? '#d69254' : '#4f9aa8', '#1c1a21', 3, 0.85);
    for (let r = 0; r < 10; r++) {
      const ry = wy + 10 + r * 9;
      const rw = 30 + rand() * 74;
      const rx = sunX - rw / 2 + (rand() - 0.5) * 44;
      pushLine(wobble([[rx, ry], [rx + rw * 0.5, ry + 2], [rx + rw, ry]], rand, 2), '#fdfcf5', 2.4, 0.62, 'wash');
    }
  }

  // ── STAGE 3: CELESTIAL & ATMOSPHERE STROKES ──
  pushFill(blobPts(sunX, sunY, 24, 24, 12, rand, 0.08), isNight ? '#fdf7d6' : '#f2c230', '#1c1a21', 3.2);
  if (lv >= 5 && !isNight) {
    for (let r = 0; r < 8; r++) {
      const a = (r / 8) * Math.PI * 2;
      pushLine([[sunX + Math.cos(a) * 32, sunY + Math.sin(a) * 32], [sunX + Math.cos(a) * 48, sunY + Math.sin(a) * 48]], '#f2c230', 2.8, 0.75, 'ink');
    }
  }
  if (lv >= 2) {
    if (isNight) {
      for (let s = 0; s < 14; s++) {
        const sx = 36 + rand() * (W - 72);
        const sy = 32 + rand() * (H * 0.36);
        pushLine([[sx - 4, sy], [sx + 4, sy]], '#fdfcf5', 2, 0.9, 'ink');
        pushLine([[sx, sy - 4], [sx, sy + 4]], '#fdfcf5', 2, 0.9, 'ink');
      }
    } else {
      for (let c = 0; c < 2; c++) {
        const cx = 80 + rand() * (W - 160);
        const cy = 54 + rand() * 52;
        pushFill(blobPts(cx, cy, 40, 15, 10, rand, 0.22), '#fdfcf5', '#1c1a21', 2.0, 0.88);
      }
    }
  }

  // Helper: compose a real hand-drawn branching tree into strokes
  const addDrawnTree = (tx, ty, sc = 1) => {
    const h = 76 * sc;
    const lean = (rand() - 0.5) * 16 * sc;
    pushLine(wobble([[tx, ty], [tx + lean * 0.4, ty - h * 0.5], [tx + lean, ty - h]], rand, 2.5), '#6f4e32', 9 * sc, 1, 'wash');
    pushLine(wobble([[tx, ty], [tx + lean * 0.4, ty - h * 0.5], [tx + lean, ty - h]], rand, 2.5), '#1c1a21', 2.4, 1, 'ink');
    for (const d of [-1, 1]) {
      pushLine([[tx + lean * 0.55, ty - h * 0.58], [tx + lean + d * 24 * sc, ty - h * 0.88]], '#6f4e32', 4 * sc, 1, 'ink');
    }
    pushFill(blobPts(tx + lean - 14 * sc, ty - h - 6 * sc, 26 * sc, 20 * sc, 10, rand, 0.2), '#467e46', '#1c1a21', 2.4);
    pushFill(blobPts(tx + lean + 14 * sc, ty - h - 4 * sc, 24 * sc, 19 * sc, 10, rand, 0.2), '#5c9c52', '#1c1a21', 2.4);
    pushFill(blobPts(tx + lean, ty - h - 20 * sc, 28 * sc, 21 * sc, 10, rand, 0.2), '#78bd64', '#1c1a21', 2.4);
  };

  // ── STAGE 4: COMPOSABLE DRAWN SUBJECTS (STROKE BY STROKE!) ──
  const fy = horizonY + 14;
  if (/cabin|house|home|museum|atelier|village/.test(lower)) {
    pushFill(wobble([[focalX - 54, fy + 8], [focalX - 54, fy - 56], [focalX + 54, fy - 56], [focalX + 54, fy + 8]], rand, wobAmp), '#b68152', '#1c1a21', 3.8);
    // Chimney + curling smoke strokes
    pushFill([[focalX + 20, fy - 56], [focalX + 20, fy - 100], [focalX + 38, fy - 100], [focalX + 38, fy - 56]], '#9c9288', '#1c1a21', 3);
    pushLine([[focalX + 29, fy - 106], [focalX + 22, fy - 124], [focalX + 38, fy - 142], [focalX + 28, fy - 160]], '#fdfcf5', 4.5, 0.82, 'wash');
    // Pitched roof
    pushFill(wobble([[focalX - 68, fy - 54], [focalX, fy - 112], [focalX + 68, fy - 54]], rand, wobAmp), '#c93c45', '#1c1a21', 4);
    // Glowing window + mullions
    pushFill(wobble([[focalX - 18, fy - 42], [focalX + 18, fy - 42], [focalX + 18, fy - 14], [focalX - 18, fy - 14]], rand, 2), '#f9e076', '#1c1a21', 3);
    pushLine([[focalX, fy - 42], [focalX, fy - 14]], '#1c1a21', 2.2);
    pushLine([[focalX - 18, fy - 28], [focalX + 18, fy - 28]], '#1c1a21', 2.2);
    addDrawnTree(focalX - 118, fy + 6, 0.9);
  } else if (/owl|bird|cat|fox|dog|creature|animal|dragon/.test(lower)) {
    // Perched creature/owl drawn piece-by-piece
    pushLine(wobble([[focalX - 88, fy + 8], [focalX, fy + 2], [focalX + 88, fy + 10]], rand, 3), '#6f4e32', 7, 1, 'ink');
    pushFill(blobPts(focalX, fy - 46, 40, 52, 12, rand, 0.1), pick(), '#1c1a21', 3.8);
    // Wing / ear strokes
    pushLine(arcPts(focalX - 38, fy - 44, 24, 34, 1.4, 4.4, 8, rand, 2), '#1c1a21', 3.4);
    pushLine(arcPts(focalX + 38, fy - 44, 24, 34, -1.2, 1.8, 8, rand, 2), '#1c1a21', 3.4);
    for (const dx of [-16, 16]) {
      pushFill(blobPts(focalX + dx, fy - 68, 14, 14, 10, rand, 0.08), '#fdfcf5', '#1c1a21', 3);
      pushFill(blobPts(focalX + dx, fy - 68, 5, 5, 8, rand, 0.05), '#1c1a21', '#1c1a21', 1);
    }
    pushFill([[focalX - 6, fy - 56], [focalX + 6, fy - 56], [focalX, fy - 42]], '#f2c230', '#1c1a21', 2.8);
    if (lv >= 2) addDrawnTree(focalX + 118, fy + 12, 0.82);
  } else if (/mush|mushroom|garden|forest|tree/.test(lower)) {
    pushFill(wobble([[focalX - 24, fy + 10], [focalX - 26, fy - 70], [focalX + 26, fy - 70], [focalX + 24, fy + 10]], rand, wobAmp), '#f6ebcb', '#1c1a21', 3.8);
    pushFill(blobPts(focalX, fy - 84, 74, 42, 14, rand, 0.12), '#e8506a', '#1c1a21', 4);
    // Spots on cap
    for (const [ox, oy] of [[-28, -90], [6, -100], [34, -84]]) {
      pushFill(blobPts(focalX + ox, fy + oy, 10, 8, 8, rand, 0.1), '#fdfcf5', '#1c1a21', 2);
    }
    addDrawnTree(focalX - 118, fy + 8, 0.85);
    if (lv >= 3) addDrawnTree(focalX + 120, fy + 10, 0.78);
  } else if (/portrait|mook|face|person|friend|character|self/.test(lower)) {
    const cy = H * 0.46;
    pushFill(blobPts(focalX, cy, 68, 70, 14, rand, 0.06), '#2f9fbc', '#1c1a21', 4.2);
    pushFill(arcPts(focalX, cy, 68, 70, Math.PI * 0.5, Math.PI * 1.5, 12, rand, 2), '#c93c45', '#1c1a21', 3.6);
    for (let i = 0; i < 3; i++) {
      pushLine([[focalX - 6 + i * 11, cy - 68], [focalX - 2 + i * 13, cy - 92], [focalX + 8 + i * 14, cy - 102]], '#1c1a21', 3.5);
    }
    for (const dx of [-24, 24]) {
      pushFill(blobPts(focalX + dx, cy - 8, 18, 18, 10, rand, 0.08), '#fdfcf5', '#1c1a21', 3.2);
      pushFill(blobPts(focalX + dx, cy - 8, 5.5, 5.5, 8, rand, 0.05), '#1c1a21', '#1c1a21', 1);
    }
    pushFill([[focalX - 6, cy + 4], [focalX + 6, cy + 4], [focalX, cy + 24]], '#c93c45', '#1c1a21', 3);
  } else {
    // Freehand expressive Rainbowbrain composition: branching tree + flowing contour forms
    addDrawnTree(W * 0.24, fy + 6, 0.85);
    const count = 3 + Math.min(5, lv);
    for (let i = 0; i < count; i++) {
      const sx = 120 + rand() * (W - 220);
      const sy = 96 + rand() * (H - 190);
      const sr = 20 + rand() * 32;
      pushFill(blobPts(sx, sy, sr, sr * (0.7 + rand() * 0.4), 10, rand, 0.18), pick(), '#1c1a21', 3.4, 0.92);
    }
    // Flowing expressive contour ribbon
    const ribbon = [];
    for (let i = 0; i <= 8; i++) {
      ribbon.push([50 + (i / 8) * (W - 100), H * 0.48 + Math.sin(i * 1.1 + seed) * 58]);
    }
    pushLine(ribbon, pick(), 5, 0.85, 'ink');
  }

  // ── STAGE 5: FOREGROUND GRASS, CROSS-HATCHING & IMPASTO DABS (LEVEL-SCALED!) ──
  if (lv >= 2 && !hasWater) {
    for (let g = 0; g < 12 + lv * 2; g++) {
      const gx = 32 + rand() * (W - 64);
      const gy = H - 22 - rand() * 28;
      pushLine([[gx, gy], [gx + (rand() - 0.5) * 10, gy - 14 - rand() * 10]], '#2e5d34', 2.2, 0.85, 'ink');
    }
  }
  if (tech === 'cross-hatch' || lv >= 4) {
    for (let i = 0; i < 18; i++) {
      const hx = 34 + rand() * (W - 68);
      const hy = H * 0.64 + rand() * (H * 0.26);
      pushLine([[hx, hy], [hx + 16, hy - 14]], 'rgba(28,26,33,0.22)', 1.5, 1, 'hatch');
    }
  }

  // ── STAGE 6: HAND-DRAWN BORDER & LETTER-BY-LETTER "MOOK" SIGNATURE ──
  pushLine(wobble([[16, 16], [W - 16, 16], [W - 16, H - 16], [16, H - 16], [16, 16]], rand, 2.5), '#1c1a21', 5, 1, 'ink');
  // M - O - O - K strokes in bottom right
  const sx = W - 98;
  const sy = H - 26;
  pushLine([[sx, sy], [sx, sy - 14], [sx + 7, sy - 6], [sx + 14, sy - 14], [sx + 14, sy]], '#1c1a21', 2.4);
  pushLine(blobPts(sx + 26, sy - 7, 6, 7, 8, rand, 0.06), '#1c1a21', 2.4);
  pushLine(blobPts(sx + 44, sy - 7, 6, 7, 8, rand, 0.06), '#1c1a21', 2.4);
  pushLine([[sx + 56, sy - 14], [sx + 56, sy]], '#1c1a21', 2.4);
  pushLine([[sx + 66, sy - 14], [sx + 56, sy - 7], [sx + 66, sy]], '#1c1a21', 2.4);

  return strokes;
}

function drawStrokeSegment(ctx, stroke, upToIndex) {
  if (stroke.kind === 'splat') {
    drawSplatMark(ctx, stroke.mark);
    return;
  }
  const pts = stroke.pts;
  const end = Math.min(pts.length, Math.max(2, upToIndex));
  ctx.save();
  ctx.globalAlpha = stroke.alpha ?? 1;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < end; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }

  if (stroke.kind === 'fill' && end >= pts.length) {
    ctx.closePath();
    ctx.fillStyle = stroke.color;
    ctx.fill();
    if (stroke.strokeCol && stroke.width) {
      ctx.strokeStyle = stroke.strokeCol;
      ctx.lineWidth = stroke.width;
      ctx.stroke();
    }
  } else {
    ctx.strokeStyle = stroke.kind === 'fill' ? (stroke.strokeCol || stroke.color) : stroke.color;
    ctx.lineWidth = stroke.width || 3;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Live Drawing Session that executes a stroke queue progressively frame-by-frame
 * on Mook's easel canvas, reporting the exact brush tip position (u, v) for his rigged arm!
 */
export class LiveDrawingSession {
  constructor(canvas, strokes, onComplete = null) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.strokes = strokes;
    this.onComplete = onComplete;
    this.strokeIdx = 0;
    this.ptCursor = 0;
    this.markBudget = 0;
    this.splatSession = strokes[0]?.kind === 'splat';
    this.done = false;
    this.cursor = { u: 0.5, v: 0.5, isDrawing: true, strokeColor: '#1c1a21' };
    this._clearPaper();
  }

  _clearPaper() {
    const { ctx, canvas } = this;
    ctx.fillStyle = '#f6f1e5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  /**
   * Advances Mook's live drawing by `dt` seconds (~3.5s total drawing performance!).
   * Returns true if the canvas changed this frame.
   */
  step(dt) {
    if (this.done) {
      this.cursor.isDrawing = false;
      return false;
    }
    let budget;
    if (this.splatSession) {
      this.markBudget += this.strokes.length * dt / 4.2;
      budget = Math.floor(this.markBudget);
      this.markBudget -= budget;
    } else {
      const strokesPerSec = Math.max(12, this.strokes.length / 3.4);
      budget = Math.max(1, Math.round(strokesPerSec * dt * 4));
    }
    let changed = false;

    while (budget > 0 && this.strokeIdx < this.strokes.length) {
      const s = this.strokes[this.strokeIdx];
      this.ptCursor += 2;
      drawStrokeSegment(this.ctx, s, this.ptCursor);
      const tip = s.pts[Math.min(s.pts.length - 1, this.ptCursor - 1)];
      this.cursor = {
        u: tip[0] / this.canvas.width,
        v: tip[1] / this.canvas.height,
        isDrawing: true,
        strokeColor: s.color,
      };
      changed = true;
      if (this.ptCursor >= s.pts.length) {
        this.strokeIdx += 1;
        this.ptCursor = 0;
      }
      budget -= 1;
    }

    if (this.strokeIdx >= this.strokes.length) {
      this.done = true;
      this.cursor.isDrawing = false;
      if (this.onComplete) {
        const cb = this.onComplete;
        this.onComplete = null;
        cb(this.canvas);
      }
    }
    return changed;
  }

  /**
   * Renders all strokes instantaneously onto a target canvas (for gallery copies / thumbnails).
   */
  static renderInstant(canvas, strokes) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f6f1e5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (const s of strokes) {
      drawStrokeSegment(ctx, s, s.pts.length);
    }
  }
}
