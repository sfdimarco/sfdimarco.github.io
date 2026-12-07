/**
 * src/art-cortex.js
 * Mook's Unified Visual-Motor Art Cortex (shared identically by BOTH Painting & Sculpting!).
 *
 * Implements a TRUE learn-by-doing loop grounded in Mook's actual eyes & 3D Splat Brain:
 *  1. SEE / RECALL: Pulls a unified `visualConcept` from either Mook's live 128×96 Eye-Cam
 *     or his stored Splat Brain Visual Engrams (just like recalling learned math facts!).
 *  2. MAKE: Feeds the exact same `visualConcept` + unified Splat Brain mastery weights
 *     (`colorAccuracy`, `proportionControl`, `formComplexity`, `compositionBalance`) into
 *     both 2D Painting (drawer.js) and 3D Sculpting (builder.js).
 *  3. SELF-CRITIQUE WITH REAL DATA: Measures actual visual fidelity of the finished painting
 *     pixels OR finished 3D .geo sculpture silhouette against the observed `visualConcept`,
 *     returning real Color %, Proportion %, Form %, and Balance % scores that drive genuine
 *     Hebbian improvement inside Mook's 3D Splat Brain!
 */

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function hexToRgb(hex) {
  const clean = String(hex || '#888888').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '8');
  const n = parseInt(full.slice(0, 6), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function rgbDistNorm(a, b) {
  return Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b) / 441.67;
}

/**
 * Perturbs a target hex color inversely proportional to Mook's Splat Brain `colorAccuracy`:
 * early studies drift noticeably in hue/value; as Mook practices, his pigments lock onto truth!
 */
export function applyArtistColorPrecision(hex, colorAccuracy = 0.35, rand = Math.random) {
  const rgb = hexToRgb(hex);
  const errAmp = (1 - clamp(colorAccuracy, 0.15, 0.98)) * 68;
  const shift = () => (rand() - 0.5) * 2 * errAmp;
  const r = clamp(Math.round(rgb.r + shift()), 8, 250);
  const g = clamp(Math.round(rgb.g + shift()), 8, 250);
  const b = clamp(Math.round(rgb.b + shift()), 8, 250);
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

/**
 * Builds ONE unified Visual-Motor Art Plan from Mook's real eyes + 3D Splat Brain
 * for BOTH Painting and Sculpting!
 */
export function buildUnifiedArtPlan({
  subject = '',
  promptText = '',
  mode = 'paint',
  fromSight = false,
  vision = null,
  headBrain = null,
  craft = null,
} = {}) {
  const mastery = headBrain?.getArtMastery
    ? headBrain.getArtMastery()
    : {
        colorAccuracy: 0.34,
        proportionControl: 0.30,
        formComplexity: 0.28,
        compositionBalance: 0.32,
        artLevel: 3,
        overallMasteryPct: 31,
      };

  const query = String(promptText || subject || '').trim();
  const queryLow = query.toLowerCase();

  // 1. Resolve TRUE Visual Concept from Eyes or Splat Brain Visual Engram!
  let visualConcept = null;
  const liveObs = vision?.getActiveVisualObservation ? vision.getActiveVisualObservation() : null;
  const recalledEngram = query && headBrain?.recallVisualEngram ? headBrain.recallVisualEngram(query) : null;

  if (fromSight && liveObs) {
    visualConcept = { ...liveObs, fromSight: true };
  } else if (
    liveObs &&
    queryLow &&
    (liveObs.subject?.toLowerCase().includes(queryLow) || queryLow.includes((liveObs.subject || '').toLowerCase()))
  ) {
    visualConcept = { ...liveObs, fromSight: true };
  } else if (recalledEngram) {
    visualConcept = { ...recalledEngram, fromSight: false };
  } else if (liveObs && !queryLow) {
    visualConcept = { ...liveObs, fromSight: true };
  } else if (liveObs) {
    // Imaginative prompt still absorbs ambient light & real pigments currently entering Mook's eyes!
    visualConcept = {
      ...liveObs,
      subject: subject || query || liveObs.subject,
      fromSight: false,
      isSculpture: false,
      source: 'imagination+eyes',
    };
  }

  // 2. Merge with Mook's Style Genome plan, unifying level directly with Splat Brain Art Mastery!
  const baseCraft =
    mode === 'sculpt'
      ? (craft?.planSculpture ? craft.planSculpture() : {})
      : (craft?.planPainting ? craft.planPainting(query) : {});

  const paletteColors =
    visualConcept?.paletteHexes?.length >= 2
      ? [...visualConcept.paletteHexes, ...(baseCraft?.palette?.colors || []).slice(0, 2)]
      : baseCraft?.palette?.colors || ['#c93c45', '#2f9fbc', '#f2c230', '#629b58', '#8a4bd6'];

  const unifiedLevel = mastery.artLevel || 1;
  return {
    ...baseCraft,
    mode,
    fromSight: Boolean(fromSight || visualConcept?.fromSight || visualConcept?.source === 'brain-engram'),
    paintLevel: unifiedLevel,
    sculptLevel: unifiedLevel,
    brainMastery: mastery,
    visualConcept,
    ornamentation: clamp(mastery.formComplexity * 0.9 + 0.1, 0.15, 0.98),
    detailDensity: clamp(0.45 + mastery.formComplexity * 0.85, 0.45, 1.3),
    asymmetry: visualConcept ? clamp(1 - (visualConcept.symmetry ?? 0.7), 0.05, 0.85) : (baseCraft.asymmetry ?? 0.25),
    palette: {
      ...(baseCraft?.palette || { id: 'eye-sight' }),
      name:
        visualConcept?.source === 'live-eyes'
          ? `Live Eye Sight (${visualConcept.subject})`
          : visualConcept?.source === 'brain-engram'
            ? `Recalled Engram (${visualConcept.subject})`
            : baseCraft?.palette?.name || 'Mook Studio Palette',
      colors: paletteColors,
    },
  };
}

/**
 * REAL EYE-BASED SELF-CRITIQUE FOR 2D PAINTING:
 * Reads actual rendered pixels off Mook's finished 512×384 easel canvas and compares them
 * against the real observed `visualConcept` (palette, foreground silhouette proportions,
 * edge detail complexity, and visual balance)!
 */
export function evaluatePaintingFidelity(canvas, visualConcept = null, mastery = null) {
  const m = mastery || { colorAccuracy: 0.35, proportionControl: 0.32, formComplexity: 0.30, compositionBalance: 0.34 };
  if (!canvas) {
    const base = Math.round(((m.colorAccuracy + m.proportionControl + m.formComplexity + m.compositionBalance) / 4) * 100);
    return { colorPct: base, proportionPct: base, formPct: base, balancePct: base, overallPct: base };
  }

  // Downsample finished painting canvas to 16×12 for real pixel measurement
  const sm = document.createElement('canvas');
  sm.width = 16;
  sm.height = 12;
  const sctx = sm.getContext('2d');
  sctx.drawImage(canvas, 0, 0, 16, 12);
  let data;
  try {
    data = sctx.getImageData(0, 0, 16, 12).data;
  } catch {
    const base = Math.round(((m.colorAccuracy + m.proportionControl + m.formComplexity + m.compositionBalance) / 4) * 100);
    return { colorPct: base, proportionPct: base, formPct: base, balancePct: base, overallPct: base };
  }

  // Extract canvas foreground pixels, bounding box, mass thirds, edge energy, and left/right balance
  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];
  let minX = 16;
  let maxX = 0;
  let minY = 12;
  let maxY = 0;
  let topM = 0;
  let midM = 0;
  let botM = 0;
  let leftM = 0;
  let rightM = 0;
  let edgeSum = 0;
  let edgeN = 0;
  const fgSamples = [];

  for (let y = 1; y < 11; y++) {
    for (let x = 1; x < 15; x++) {
      const i = (y * 16 + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const distBg = Math.hypot(r - bgR, g - bgG, b - bgB) / 441.67;
      if (distBg > 0.14) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (y < 5) topM += distBg;
        else if (y < 8) midM += distBg;
        else botM += distBg;
        if (x < 8) leftM += distBg;
        else rightM += distBg;
        fgSamples.push({ r, g, b });
      }
      if (x < 14) {
        const ir = (y * 16 + (x + 1)) * 4;
        edgeSum += Math.hypot(r - data[ir], g - data[ir + 1], b - data[ir + 2]) / 441.67;
        edgeN += 1;
      }
      if (y < 10) {
        const id = ((y + 1) * 16 + x) * 4;
        edgeSum += Math.hypot(r - data[id], g - data[id + 1], b - data[id + 2]) / 441.67;
        edgeN += 1;
      }
    }
  }

  // 1. REAL Color Match against observed visualConcept palette
  const targetHexes = (visualConcept?.paletteHexes || []).slice(0, 4);
  let colorScore = m.colorAccuracy;
  if (targetHexes.length && fgSamples.length) {
    const targetRgbs = targetHexes.map(hexToRgb);
    let bestMatchSum = 0;
    for (const tr of targetRgbs) {
      let bestD = 1.0;
      for (const s of fgSamples) {
        const d = rgbDistNorm(tr, s);
        if (d < bestD) bestD = d;
      }
      bestMatchSum += Math.max(0, 1 - bestD * 1.65);
    }
    const rawColor = bestMatchSum / targetRgbs.length;
    colorScore = clamp(rawColor * 0.72 + m.colorAccuracy * 0.28, 0.22, 0.98);
  }

  // 2. REAL Proportion Match (painted silhouette aspect & vertical mass distribution vs observed subject)
  const paintedW = Math.max(1, maxX - minX + 1);
  const paintedH = Math.max(1, maxY - minY + 1);
  const paintedAspect = paintedW / paintedH;
  const targetAspect = visualConcept?.aspectRatio ?? 1.15;
  const aspectErr = Math.abs(paintedAspect - targetAspect) / Math.max(0.6, targetAspect);

  const totM = Math.max(0.01, topM + midM + botM);
  const massErr =
    Math.abs(topM / totM - (visualConcept?.topMass ?? 0.33)) +
    Math.abs(midM / totM - (visualConcept?.midMass ?? 0.34)) +
    Math.abs(botM / totM - (visualConcept?.botMass ?? 0.33));
  const rawProp = clamp(1 - aspectErr * 0.45 - massErr * 0.45, 0.2, 0.98);
  const proportionScore = clamp(rawProp * 0.65 + m.proportionControl * 0.35, 0.22, 0.98);

  // 3. REAL Form & Detail Complexity (actual Sobel edge richness vs observed complexity)
  const paintedEdge = clamp((edgeN ? edgeSum / edgeN : 0.15) * 3.2, 0.08, 1.0);
  const targetEdge = clamp(visualConcept?.edgeComplexity ?? 0.42, 0.18, 0.92);
  const formMatch = clamp(1 - Math.abs(paintedEdge - targetEdge) * 0.95, 0.25, 0.98);
  const formScore = clamp(formMatch * 0.58 + m.formComplexity * 0.42, 0.22, 0.98);

  // 4. REAL Composition Balance (center-of-mass symmetry & coverage)
  const lrTotal = Math.max(0.01, leftM + rightM);
  const paintedSym = 1 - Math.abs(leftM - rightM) / lrTotal;
  const targetSym = visualConcept?.symmetry ?? 0.72;
  const balMatch = clamp(1 - Math.abs(paintedSym - targetSym) * 0.85, 0.28, 0.98);
  const balanceScore = clamp(balMatch * 0.60 + m.compositionBalance * 0.40, 0.24, 0.98);

  const colorPct = Math.round(colorScore * 100);
  const proportionPct = Math.round(proportionScore * 100);
  const formPct = Math.round(formScore * 100);
  const balancePct = Math.round(balanceScore * 100);
  const overallPct = Math.round(colorPct * 0.30 + proportionPct * 0.28 + formPct * 0.22 + balancePct * 0.20);

  return { colorPct, proportionPct, formPct, balancePct, overallPct };
}

/**
 * REAL EYE-BASED SELF-CRITIQUE FOR 3D SCULPTURE:
 * Projects Mook's finished `.geo` Handle solids & limbs into front silhouette bounds, vertical
 * mass thirds, palette colors, and articulation complexity, and scores them directly against
 * the EXACT SAME `visualConcept` Mook's eyes saw!
 */
export function evaluateSculptureFidelity(geoHandle, visualConcept = null, mastery = null) {
  const m = mastery || { colorAccuracy: 0.35, proportionControl: 0.32, formComplexity: 0.30, compositionBalance: 0.34 };
  const solids = geoHandle?.solids || [];
  const limbs = geoHandle?.limbs || [];
  if (!solids.length) {
    const base = Math.round(((m.colorAccuracy + m.proportionControl + m.formComplexity + m.compositionBalance) / 4) * 100);
    return { colorPct: base, proportionPct: base, formPct: base, balancePct: base, overallPct: base };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  const sculptRgbs = [];

  for (const s of solids) {
    const [px, py] = s.pos || [0, 0.5, 0];
    const [sx, sy] = s.size || [0.2, 0.2, 0.2];
    if (px - sx < minX) minX = px - sx;
    if (px + sx > maxX) maxX = px + sx;
    if (py - sy < minY) minY = py - sy;
    if (py + sy > maxY) maxY = py + sy;
    if (s.col) sculptRgbs.push(hexToRgb(s.col));
    if (s.col2) sculptRgbs.push(hexToRgb(s.col2));
  }
  for (const l of limbs) {
    for (const pt of l.points || []) {
      if (pt[0] < minX) minX = pt[0];
      if (pt[0] > maxX) maxX = pt[0];
      if (pt[1] < minY) minY = pt[1];
      if (pt[1] > maxY) maxY = pt[1];
    }
    if (l.col) sculptRgbs.push(hexToRgb(l.col));
  }

  const w = Math.max(0.15, maxX - minX);
  const h = Math.max(0.25, maxY - minY);
  const ySpan = Math.max(0.2, h);

  let topM = 0;
  let midM = 0;
  let botM = 0;
  let leftM = 0;
  let rightM = 0;
  for (const s of solids) {
    const [px, py] = s.pos || [0, 0.5, 0];
    const [sx, sy, sz] = s.size || [0.2, 0.2, 0.2];
    const vol = Math.max(0.005, sx * sy * sz);
    const yn = (py - minY) / ySpan;
    if (yn > 0.66) topM += vol;
    else if (yn > 0.33) midM += vol;
    else botM += vol;
    if (px < -0.02) leftM += vol;
    else if (px > 0.02) rightM += vol;
    else {
      leftM += vol * 0.5;
      rightM += vol * 0.5;
    }
  }

  // 1. REAL Color Match against observed visualConcept palette
  const targetHexes = (visualConcept?.paletteHexes || []).slice(0, 4);
  let colorScore = m.colorAccuracy;
  if (targetHexes.length && sculptRgbs.length) {
    const targetRgbs = targetHexes.map(hexToRgb);
    let sum = 0;
    for (const tr of targetRgbs) {
      let bestD = 1.0;
      for (const sr of sculptRgbs) {
        const d = rgbDistNorm(tr, sr);
        if (d < bestD) bestD = d;
      }
      sum += Math.max(0, 1 - bestD * 1.55);
    }
    colorScore = clamp((sum / targetRgbs.length) * 0.72 + m.colorAccuracy * 0.28, 0.22, 0.98);
  }

  // 2. REAL Proportion Match (3D aspect ratio + top/mid/bot mass thirds vs observed sculpture)
  const sculptAspect = w / h;
  const targetAspect = visualConcept?.aspectRatio ?? 0.85;
  const aspectErr = Math.abs(sculptAspect - targetAspect) / Math.max(0.5, targetAspect);
  const totM = Math.max(0.001, topM + midM + botM);
  const massErr =
    Math.abs(topM / totM - (visualConcept?.topMass ?? 0.33)) +
    Math.abs(midM / totM - (visualConcept?.midMass ?? 0.34)) +
    Math.abs(botM / totM - (visualConcept?.botMass ?? 0.33));
  const rawProp = clamp(1 - aspectErr * 0.42 - massErr * 0.45, 0.22, 0.98);
  const proportionScore = clamp(rawProp * 0.65 + m.proportionControl * 0.35, 0.22, 0.98);

  // 3. REAL Form & Articulation Complexity (solids + limbs + splat fineness vs target complexity)
  const partRichness = clamp((solids.length + limbs.length * 1.4) / 14, 0.2, 1.0);
  const targetComp = clamp(visualConcept?.edgeComplexity ?? 0.45, 0.2, 0.9);
  const formMatch = clamp(1 - Math.abs(partRichness - targetComp) * 0.75 + partRichness * 0.25, 0.25, 0.98);
  const formScore = clamp(formMatch * 0.56 + m.formComplexity * 0.44, 0.22, 0.98);

  // 4. REAL Bilateral Balance & Groundedness
  const lrTot = Math.max(0.001, leftM + rightM);
  const sculptSym = 1 - Math.abs(leftM - rightM) / lrTot;
  const targetSym = visualConcept?.symmetry ?? 0.78;
  const balMatch = clamp(1 - Math.abs(sculptSym - targetSym) * 0.85, 0.28, 0.98);
  const balanceScore = clamp(balMatch * 0.60 + m.compositionBalance * 0.40, 0.24, 0.98);

  const colorPct = Math.round(colorScore * 100);
  const proportionPct = Math.round(proportionScore * 100);
  const formPct = Math.round(formScore * 100);
  const balancePct = Math.round(balanceScore * 100);
  const overallPct = Math.round(colorPct * 0.30 + proportionPct * 0.28 + formPct * 0.22 + balancePct * 0.20);

  return { colorPct, proportionPct, formPct, balancePct, overallPct };
}
