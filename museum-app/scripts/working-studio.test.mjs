import assert from 'node:assert/strict';
import test from 'node:test';
import { foodOptions } from '../src/meadow-life.js';
import { SplatField, planFieldPiece, makeFieldHandle, chooseFieldAction } from '../src/free-build.js';
import { composeSplatStudy } from '../src/splat-study.js';
import { BrainExperienceLog } from '../src/brain-experiences.js';
import { SplatStudioCortex } from '../src/studio-cortex.js';

test('a severely hungry artist with 8 points can choose basic food', () => {
  const here = { x: 0, z: 0 };
  const options = foodOptions({
    here, stand: here, pantry: here, points: 8, hunger: 1, energy: 100,
  });
  assert.equal(options[0]?.food.cost, 0);
  assert.ok(options[0].food.full >= 0.4);
});

test('shelving a blocking base plans for its dependent splats in safe order', () => {
  const pieces = [
    { id: 'base', cell: { x: 0, y: 0, z: 1 }, plan: { form: 'ring' } },
    { id: 'cap', cell: { x: 0, y: 1, z: 1 }, plan: { form: 'canopy' } },
    { id: 'other', cell: { x: 5, y: 0, z: 1 }, plan: { form: 'arch' } },
  ];
  const field = new SplatField({ pieces, canPlace: () => true });
  assert.deepEqual(field.removeGroup(['base']), []);
  assert.deepEqual(field.storagePlan('base'), ['cap', 'base']);
  assert.equal(field.pieces.length, 3);
  assert.deepEqual(field.removeGroup(field.storagePlan('base')).map(({ id }) => id), ['cap', 'base']);
  assert.deepEqual(field.pieces.map(({ id }) => id), ['other']);
});

function reference(side) {
  return { grid8x8: Array.from({ length: 64 }, (_, index) => {
    const fg = (index % 8 < 4) === (side === 'left') ? 0.9 : 0;
    return { fg, hex: fg ? '#ce4422' : '#eeeeee' };
  }), paletteHexes: ['#ce4422', '#eeeeee'], aspectRatio: 0.8, symmetry: 0.3 };
}

test('the live image changes the composition and the occupied side of the painted subject', () => {
  const mass = (side) => {
    const { marks } = composeSplatStudy({ observation: reference(side), seed: 'same-seed', W: 512, H: 384 });
    return marks.filter((mark) => mark.color === '#ce4422').reduce((sum, mark) => sum + Math.sign(mark.x - 256), 0);
  };
  assert.ok(mass('left') < -40);
  assert.ok(mass('right') > 40);
});

test('the same sculpture form changes geometry when the observed foreground moves', () => {
  const cell = { x: 0, y: 0, z: 0 };
  const build = (side) => {
    const plan = planFieldPiece({ actor: 'mook', action: 'foundation', cell, sight: reference(side) });
    return makeFieldHandle({ id: 'test', plan, cell, revision: 1 });
  };
  assert.notDeepEqual(build('left').solids.map(({ pos }) => pos), build('right').solids.map(({ pos }) => pos));
});

test('a prior painting helps with its own reference without boosting an unrelated view', () => {
  const fit = { action: 'paint', subjectId: 'bell', score: 0.65 };
  const other = { action: 'paint', subjectId: 'arch', score: 0.65 };
  const experience = { action: 'paint', subjectId: 'bell', seen: true, quality: 0.9 };
  const { choice, ranked } = chooseFieldAction([other, fit], [experience]);
  assert.equal(choice.subjectId, 'bell');
  assert.equal(ranked.find(({ subjectId }) => subjectId === 'arch').bonus, 0);
});

test('the brain selects between usable tools and binds the chosen action to its own observation', () => {
  const log = new BrainExperienceLog('mook');
  const brain = { getNodeActivation: (id) => id === 'act-paint' ? 1 : 0, experiences: { log } };
  const cortex = new SplatStudioCortex('mook', brain);
  const observation = { id: 'bell', subject: 'Bell', ...reference('left') };
  const workspace = { foveaSubject: observation, capturedAt: 10 };
  const options = [{ action: 'paint', score: 0.6, subject: observation }, { action: 'foundation', score: 0.6 }];
  const selection = cortex.choose(options, { retina: workspace, memory: [], energy: 80, hunger: 0.2, seconds: 12 });
  assert.equal(selection.choice.action, 'paint');
  assert.equal(selection.choice.subject.id, workspace.foveaSubject.id);
  assert.equal(cortex.paintPlan('bell', observation, selection.choice).visualConcept, observation);
  assert.equal(cortex.paintPlan('bell', { ...observation, id: 'table' }, selection.choice), null);
});

test('a finished study satisfies that view even when the lighting changes slightly', () => {
  const log = new BrainExperienceLog('mush');
  const brain = { getNodeActivation: () => 1, experiences: { log } };
  const cortex = new SplatStudioCortex('mush', brain);
  const first = { id: 'canopy', subject: 'Canopy', paletteNames: ['gold'], ...reference('left') };
  const options = [{ action: 'paint', score: 1, subject: first }, { action: 'foundation', score: 0.5 }];
  cortex.noteAction(options[0], 20, first);
  const next = { ...first, paletteNames: ['amber'] };
  const context = { retina: { foveaSubject: next }, memory: [], hunger: 0.25, energy: 80, seconds: 48 };
  assert.equal(cortex.choose([{ ...options[0], subject: next }, options[1]], context).choice.action, 'foundation');
  const revised = { ...next, ...reference('right') };
  assert.equal(cortex.choose([{ ...options[0], subject: revised }, options[1]], { ...context, seconds: 79 }).choice.action, 'paint');
});
