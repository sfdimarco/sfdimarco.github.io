import test from 'node:test';
import assert from 'node:assert/strict';
import { createContinuityKeeper } from './continuity-keeper.mjs';
import { BrainExperienceLog } from '../src/brain-experiences.js';
import { recalledStudies, studyPigments } from '../src/continuity.js';
import { clearingForRoute, meadowRoute } from '../src/atelier.js';

test('one keeper owns the run and a replaced keeper cannot publish a frame', () => {
  let time = 0;
  const keeper = createContinuityKeeper(() => time);
  const first = '23820efe-4a84-4d58-8b95-cef74a101ddc';
  const second = 'b80c9935-dd02-4b8e-b359-744d0191e8b1';
  assert.equal(keeper.renew(first, false), true);
  assert.equal(keeper.setFrame(first, 'first frame'), true);
  assert.equal(keeper.renew(second, false), false);
  assert.deepEqual(keeper.status(), { activity: 'running', frame: 'first frame' });
  time = 20_001;
  assert.equal(keeper.renew(second, true), true);
  assert.equal(keeper.setFrame(first, 'stale frame'), false);
  assert.deepEqual(keeper.status(), { activity: 'paused', frame: null });
  keeper.release(first);
  assert.equal(keeper.owns(second), true);
  keeper.release(second);
  assert.equal(keeper.status().activity, 'offline');
});

test('two same-title encounters retain separate pigments after their artwork is saved', () => {
  const log = new BrainExperienceLog('mook');
  log.remember({ id: 'warm', label: 'Lattice', action: 'sculpt', outcome: 0.82, sight: { paletteHexes: ['#f9d567'] } });
  log.remember({ id: 'cool', label: 'Lattice', action: 'paint', outcome: 0.74, sight: { paletteHexes: ['#539fea'] } });
  const restoredLog = new BrainExperienceLog('mook', JSON.parse(JSON.stringify(log.entries)));
  const [next] = recalledStudies(restoredLog.entries, new Set(['warm']));
  assert.equal(next.id, 'cool');
  assert.deepEqual(studyPigments({ paletteHexes: ['#b0cfa3'] }, next.sight), ['#539fea', '#b0cfa3']);
  assert.deepEqual(restoredLog.recall('Lattice').map(({ id }) => id), ['warm', 'cool']);
});

test('a routine painting is not a fresh encounter that restarts the paint loop', () => {
  const earlier = { id: 'older', action: 'paint', outcome: 0.88, sight: { paletteHexes: ['#123456'] } };
  const routine = { ...earlier, id: 'repeat', visual: { routinePainting: true } };
  const legacy = { ...earlier, id: 'legacy', note: 'Meadow study · 108 marks' };
  assert.deepEqual(recalledStudies([earlier, routine, legacy], new Set()).map(({ id }) => id), ['older']);
});

test('a hungry artist can shelf a removable obstruction that actually opens a path', () => {
  const start = { x: 0, z: 0 };
  const goal = { x: 3, z: 0 };
  const pillars = [
    { id: 'right', x: 0.825, z: 0.825 }, { id: 'left', x: -0.825, z: 0.825 },
    { id: 'back', x: -0.825, z: -0.825 }, { id: 'front', x: 0.825, z: -0.825 },
  ];
  const clear = (ignored) => (x, z) => !pillars.some((p) => p.id !== ignored && Math.hypot(x - p.x, z - p.z) < 0.99);
  assert.equal(meadowRoute(start, goal, clear()), null);
  assert.equal(clearingForRoute(start, [goal], [pillars[0]], clear)?.id, 'right');
  assert.equal(clearingForRoute(start, [goal], [], clear), null);
});
