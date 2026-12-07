import assert from 'node:assert/strict';
import test from 'node:test';
import { SplatStudioCortex } from '../src/studio-cortex.js';
import { studyGrid, galleryWorkArea, relatedStudy } from '../src/gallery-studies.js';
import { composeSplatStudy } from '../src/splat-study.js';

const pixel = (x, y) => x === 3 || (x === 12 && y > 2 && y < 12) ? [28, 23, 34] : [247, 242, 238];
const sample = (x, y) => pixel(Math.floor(x * 16), Math.floor(y * 16));

test('a detailed drawing conserves narrow ink and the space between the lines in the splat marks', () => {
  const ink = studyGrid(sample, 16);
  assert.ok(ink[4 * 16 + 3].fg > 0.8);
  assert.equal(ink[4 * 16 + 8].fg, 0);
  const observation = { detailGrid: ink, grid8x8: studyGrid(sample, 8), paletteHexes: ['#1c1722'], aspectRatio: 1, symmetry: 0.7 };
  const { marks } = composeSplatStudy({ observation, seed: 'two narrow lines', W: 512, H: 384 });
  const fine = marks.filter(({ pass }) => pass === 'detail');
  assert.ok(fine.length >= 60);
  assert.ok(fine.some(({ x }) => x < 205) && fine.some(({ x }) => x > 338));
  assert.ok(fine.every(({ x, radiusX }) => (x < 215 || x > 329) && radiusX < 9));
});

test('the brain can associate two differently colored sources by shape and use the relationship as a study', () => {
  const left = studyGrid((x, y) => x > 0.15 && x < 0.48 && y > 0.2 && y < 0.8 ? [32, 24, 30] : [245, 245, 245], 8);
  const right = studyGrid((x, y) => x > 0.55 && x < 0.85 && y > 0.2 && y < 0.8 ? [20, 90, 90] : [245, 245, 245], 8);
  const similar = { id: 'drawing-1', sight: { subjectId: 'ink-plate', grid8x8: left, paletteHexes: ['#302030'] }, kind: 'drawing' };
  const other = { id: 'drawing-2', sight: { subjectId: 'different-drawing', grid8x8: right }, kind: 'drawing' };
  const reference = { id: 'gallery-piece', subject: 'Gallery piece', grid8x8: left, paletteHexes: ['#176b6b'], symmetry: 0.7 };
  assert.equal(relatedStudy([other, similar], reference).id, 'drawing-1');
  assert.equal(relatedStudy([other], reference), null);
  const cortex = new SplatStudioCortex('mook', {});
  const plan = cortex.paintPlan('paint-1', reference, { subject: reference, association: similar });
  assert.deepEqual(plan.palette.colors.slice(0, 2), ['#176b6b', '#302030']);
  assert.equal(plan.visualConcept.grid8x8, left);
});

test('gallery work areas occupy side bays and leave aisles, thresholds and authored galleries available', () => {
  for (const x of [-21.45, -14.85, -3.3, 3.3, 14.85, 21.45]) assert.ok(galleryWorkArea(x, 4.95));
  for (const x of [-18, -9.9, 0, 9.9, 18]) assert.equal(galleryWorkArea(x, 4.95), null);
  assert.equal(galleryWorkArea(3.3, 0), null);
  assert.equal(galleryWorkArea(3.3, 8), null);
});

test('Mook can keep two attachment studies before the studio opens and recall them across visits', () => {
  const previousStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const cache = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: (key) => cache.get(key) ?? null, setItem: (key, value) => cache.set(key, value),
  } });
  try {
    const actor = new SplatStudioCortex('mook', {});
    const first = { grid8x8: studyGrid(sample, 8), dominantColors: [{ hex: '#1c1722' }],
      dataUrl: 'data:image/png;base64,private', edgeDensity: 0.07 };
    const second = { ...first };
    actor.rememberDrawing(first);
    actor.rememberDrawing(second);
    const nextVisit = new SplatStudioCortex('mook', {});
    assert.equal(nextVisit.drawings.length, 2);
    assert.notEqual(first.studioReferenceId, second.studioReferenceId);
    assert.doesNotMatch([...cache.values()].join(), /base64|private/);
    assert.equal(new SplatStudioCortex('mush', {}).drawings.length, 0);
  } finally {
    if (previousStorage) Object.defineProperty(globalThis, 'localStorage', previousStorage);
    else delete globalThis.localStorage;
  }
});
