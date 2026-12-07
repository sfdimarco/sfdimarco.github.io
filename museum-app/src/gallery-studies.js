import { GALLERIES } from './curator.js';

const clamp = (value) => Math.max(0, Math.min(1, value));
const hex = (rgb) => '#' + rgb.map((value) => Math.round(value).toString(16).padStart(2, '0')).join('');

export function galleryWorkArea(x, z) {
  if (z < 4.45 || z > 5.65) return null;
  return GALLERIES.find(({ centerX }) => Math.abs(x - centerX) >= 2.8 && Math.abs(x - centerX) <= 5.4)?.id ?? null;
}

export function studyGrid(sample, size, background = null) {
  const edges = Array.from({ length: 12 }, (_, i) => {
    const t = (i + 0.5) / 12;
    return [sample(t, 0.01), sample(t, 0.99), sample(0.01, t), sample(0.99, t)];
  }).flat();
  const paper = background ?? [0, 1, 2].map((channel) => edges.map((rgb) => rgb[channel]).sort((a, b) => a - b)[24]);
  return Array.from({ length: size * size }, (_, i) => {
    const x = i % size;
    const y = Math.floor(i / size);
    const samples = [0.24, 0.72].flatMap((dy) => [0.24, 0.72].map((dx) => sample((x + dx) / size, (y + dy) / size)));
    const color = [0, 1, 2].map((channel) => samples.reduce((sum, rgb) => sum + rgb[channel], 0) / samples.length);
    const contrast = Math.hypot(...color.map((value, channel) => value - paper[channel])) / 441.7;
    return { hex: hex(color), fg: Math.round(clamp((contrast - 0.055) * 1.38) * 1000) / 1000 };
  });
}

export function relatedStudy(records, reference) {
  const shape = reference?.grid8x8;
  if (shape?.length !== 64) return null;
  let best = null;
  for (const record of records) {
    const { sight } = record;
    if (!sight || sight.subjectId === reference.id || sight.grid8x8?.length !== 64) continue;
    let overlap = 0;
    let occupied = 0;
    for (const [i, cell] of shape.entries()) {
      const a = cell.fg ?? 0;
      const b = sight.grid8x8[i].fg ?? 0;
      overlap += Math.min(a, b);
      occupied += Math.max(a, b);
    }
    const similarity = occupied >= 3 ? overlap / occupied : 0;
    if (similarity > 0.48 && similarity > (best?.similarity ?? 0)) best = { ...record, similarity };
  }
  return best;
}
