import assert from 'node:assert/strict';
import test from 'node:test';
import { BrainExperienceLog } from '../src/brain-experiences.js';
import { composeSplatConstruction, composeSplatStudy } from '../src/splat-study.js';

const red = { subjectId: 'lattice', label: 'Quadtree Lattice', room: 'Geometry Hall', paletteHexes: ['#e04936'], symmetry: 0.2 };
const blue = { ...red, paletteHexes: ['#426db6'], symmetry: 0.85 };

test('two encounters share a subject and remain separate when another visit replays the journal', () => {
  const first = new BrainExperienceLog('mook');
  first.remember({ id: 'morning', sight: red, action: 'sculpt', outcome: 0.15 });
  const second = new BrainExperienceLog('mook', JSON.parse(JSON.stringify(first.entries)));
  second.remember({ id: 'afternoon', sight: blue, action: 'paint', outcome: 0.92 });
  second.merge(first.entries);
  const returning = new BrainExperienceLog('mook', JSON.parse(JSON.stringify(second.entries)));
  assert.deepEqual(returning.recall('Quadtree Lattice').map(({ id }) => id), ['morning', 'afternoon']);
  assert.deepEqual(returning.recall('lattice').map(({ sight }) => sight.paletteHexes[0]), ['#e04936', '#426db6']);
  assert.equal(returning.preferredAction(blue).action, 'paint');
  assert.equal(returning.preferredAction(blue).experienceId, 'afternoon');
});

test('legacy original records stay intact while later same-title experiences accumulate', () => {
  const original = { id: 'old', title: 'Quadtree Lattice', detail: 'Original protected memory', pinned: true, source: 'taught-fact' };
  const log = new BrainExperienceLog('mook');
  log.importLegacy([original]);
  log.remember({ id: 'later', sight: blue, action: 'paint', outcome: 0.92 });
  log.importLegacy([{ ...original, detail: 'A newer summary' }]);
  assert.deepEqual(log.recall('Quadtree Lattice')[0].legacy, original);
  assert.equal(log.recall('Quadtree Lattice').length, 2);
});

test('Mush learns from his own observations, with successful outcomes changing what he prefers', () => {
  const mush = new BrainExperienceLog('mush');
  mush.merge([{ id: 'mook-only', actor: 'mook', sight: red, action: 'paint', outcome: 1 }]);
  assert.equal(mush.preferredAction(red), null);
  mush.remember({ id: 'cool-ring', sight: blue, action: 'study', outcome: 0.83 });
  assert.equal(mush.preferredAction(blue).experienceId, 'cool-ring');
  assert.equal(mush.preferredAction({ ...blue, subjectId: 'other' }), null);
});

test('the same title can lead to different splat paint decisions from independently observed features', () => {
  const warmPlan = composeSplatStudy({ observation: red, rhythm: 'loose', seed: 'warm' });
  const coolPlan = composeSplatStudy({ observation: blue, rhythm: 'layered', seed: 'cool' });
  assert.ok(warmPlan.marks.length > 40);
  assert.ok(coolPlan.marks.length > warmPlan.marks.length);
  assert.ok(warmPlan.marks.some((mark) => mark.color === '#e04936'));
  assert.ok(coolPlan.marks.some((mark) => mark.color === '#426db6'));
  assert.deepEqual(composeSplatStudy({ observation: blue, rhythm: 'layered', seed: 'cool' }), coolPlan);
});

test('Mook can build open and layered splat constructions from the same subject', () => {
  const open = composeSplatConstruction({ id: 'open', seed: 42, observation: blue, form: 'open' });
  const layered = composeSplatConstruction({ id: 'layered', seed: 42, observation: blue, form: 'layered' });
  assert.ok(open.solids.some((part) => part.shape === 5));
  assert.ok(layered.solids.length > open.solids.length);
  assert.ok(layered.limbs.length > open.limbs.length);
  assert.notDeepEqual(layered.solids.map(({ pos }) => pos), open.solids.map(({ pos }) => pos));
});
