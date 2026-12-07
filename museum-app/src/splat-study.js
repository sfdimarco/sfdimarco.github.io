function randomFrom(seed) {
  let state = 2166136261;
  for (const character of String(seed)) state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function composeSplatStudy({ observation, rhythm = 'layered', seed, W = 512, H = 384 }) {
  const random = randomFrom(seed);
  const palette = (observation?.paletteHexes ?? []).filter((color) => /^#[0-9a-f]{6}$/i.test(color)).slice(0, 5);
  if (!palette.length) palette.push('#7b438c', '#cf6950', '#294a5c', '#cea45a');
  const grid = observation?.grid8x8;
  const foreground = (grid ?? []).map((sample, index) => ({ sample, index }))
    .filter(({ sample }) => sample?.fg > 0.14 && /^#[0-9a-f]{6}$/i.test(sample.hex));
  let totalWeight = 0;
  for (const cell of foreground) {
    totalWeight += cell.sample.fg ** 1.4;
    cell.limit = totalWeight;
  }
  const symmetry = observation?.symmetry ?? 0.55;
  const aspect = Math.min(1.6, Math.max(0.6, observation?.aspectRatio ?? 1));
  const layered = rhythm === 'layered';
  const tuning = rhythm === 'restrained' ? 0.72 : layered ? 1 : 0.58;
  const count = Math.round(176 * tuning + (observation?.edgeComplexity ?? 0.5) * 32);
  const offset = (1 - symmetry) * W * 0.14;
  const marks = [];

  for (let index = 0; index < count; index++) {
    const layer = index / count;
    const radial = Math.sqrt(random());
    const angle = random() * Math.PI * 2;
    const dose = random() * totalWeight;
    const cell = totalWeight > 0 && (index === 0 || layer > 0.13 || random() < 0.7)
      ? foreground.find(({ limit }) => limit > dose) : null;
    const u = cell ? (cell.index % 8 + 0.15 + random() * 0.7) / 8 - 0.5 : Math.cos(angle) * radial * 0.5;
    const v = cell ? (Math.floor(cell.index / 8) + 0.15 + random() * 0.7) / 8 - 0.5 : Math.sin(angle) * radial * 0.5;
    const radius = (8 + random() * 19) * (1.16 - layer * 0.78);
    const color = index === 0 ? palette[0] : cell ? cell.sample.hex : palette[Math.floor(random() * palette.length)];
    marks.push({
      x: W * 0.5 + u * W * 0.7 * Math.min(aspect, 1.12) + offset * v,
      y: H * 0.49 + v * H * 0.74,
      radiusX: radius * (1 + random() * (layered ? 0.65 : 1.05)),
      radiusY: radius * (0.38 + random() * 0.66),
      angle: angle * (1.15 - symmetry) + u * 0.8,
      opacity: (cell || !totalWeight ? 0.19 + layer * 0.51 : 0.08) + random() * 0.17,
      color,
    });
  }
  if (observation?.detailGrid?.length === 256) {
    const detail = observation.detailGrid.map((cell, index) => ({ ...cell, index }))
      .filter(({ fg, hex }) => fg >= 0.18 && /^#[0-9a-f]{6}$/i.test(hex));
    if (detail.length) {
      const passes = Math.max(72, Math.min(120, detail.length * 3));
      for (let i = 0; i < passes; i++) {
        const cell = detail[Math.floor(i * detail.length / passes)];
        const u = ((cell.index % 16 + 0.2 + random() * 0.6) / 16) - 0.5;
        const v = ((Math.floor(cell.index / 16) + 0.2 + random() * 0.6) / 16) - 0.5;
        const radius = 3.2 + random() * 4.5;
        marks.push({ x: W * 0.5 + u * W * 0.7 * Math.min(aspect, 1.12) + offset * v,
          y: H * 0.49 + v * H * 0.74, radiusX: radius, radiusY: radius * (0.65 + random() * 0.29),
          angle: random() * Math.PI, color: cell.hex, opacity: 0.45 + cell.fg * 0.36, pass: 'detail' });
      }
    }
  }
  return { rhythm, marks };
}

export function drawSplatMark(ctx, mark) {
  ctx.save();
  ctx.translate(mark.x, mark.y);
  ctx.rotate(mark.angle);
  ctx.scale(mark.radiusX, mark.radiusY);
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  gradient.addColorStop(0, mark.color);
  gradient.addColorStop(0.5, `${mark.color}bf`);
  gradient.addColorStop(1, `${mark.color}00`);
  ctx.globalAlpha = mark.opacity;
  ctx.fillStyle = gradient;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

export function composeSplatConstruction({ id, seed, observation, form = 'open' }) {
  const random = randomFrom(seed);
  const palette = observation?.paletteHexes?.length ? observation.paletteHexes : ['#e04936', '#426db6', '#d9aa56'];
  const observedCells = (observation?.grid8x8 ?? [])
    .map((cell, index) => ({ ...cell, index }))
    .filter((cell) => cell.fg > 0.22)
    .sort((a, b) => b.fg - a.fg);
  const count = form === 'open' ? 7 : 12;
  const solids = [];
  const limbs = [];
  for (let i = 0; i < count; i++) {
    const cell = observedCells[(i * 3) % observedCells.length];
    const angle = i * 2.399963;
    const vertical = cell ? (7 - Math.floor(cell.index / 8)) / 7 : i / (count - 1);
    const x = cell ? ((cell.index % 8) / 7 - 0.5) * 0.64 : Math.cos(angle) * 0.28;
    const spread = form === 'open' ? 0.27 : 0.1;
    const radius = (form === 'open' ? 0.065 : 0.11) + random() * 0.09;
    const anchor = [x + Math.cos(angle) * spread, 0.21 + vertical * 0.85, Math.sin(angle) * spread];
    const color = cell?.hex || palette[i % palette.length];
    solids.push({
      pos: anchor,
      size: [radius * (0.9 + random() * 0.65), radius, radius * 0.8],
      rot: [angle / 3, angle / 4, angle / 8],
      shape: form === 'open' && i % 3 === 0 ? 5 : i % 5 === 0 ? 4 : 0,
      col: color,
      col2: palette[(i + 1) % palette.length],
      splatScale: 0.7 + random() * 0.55,
      fine: 0.82 + random() * 0.7,
      noink: i % 3 === 0,
    });
    if (i > 0 && (form === 'layered' || i % 2 === 0)) {
      const previous = solids[i - 1].pos;
      const bend = [0, (previous[1] + anchor[1]) / 2, spread * 0.66];
      limbs.push({ points: [previous, bend, anchor], rad: form === 'open' ? 0.026 : 0.045, col: color });
    }
  }
  return { id, seed, solids, limbs };
}
