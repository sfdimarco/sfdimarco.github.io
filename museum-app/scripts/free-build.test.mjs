import assert from 'node:assert/strict';
import test from 'node:test';
import { SplatField, chooseFieldAction, makeFieldHandle, planFieldPiece } from '../src/free-build.js';

const origin = { x: 3, y: 0, z: 11 };

test('pieces remain independent from the authored museum and can form a supported extension', () => {
  const field = new SplatField({ canPlace: (cell) => cell.x !== 0 });
  assert.equal(field.place({ x: 0, y: 0, z: 11 }, 'mook', {}).ok, false);
  assert.equal(field.place({ ...origin, y: 1 }, 'mook', {}).ok, false);
  const base = field.place(origin, 'mook', { form: 'column', colors: ['#fb6250'] });
  const deck = field.place({ ...origin, y: 1 }, 'mush', { form: 'canopy', colors: ['#52e078'] });
  assert.equal(base.ok, true);
  assert.equal(deck.ok, true);
  assert.equal(field.place({ x: 4, y: 1, z: 11 }, 'mook', {}).ok, true);
  assert.equal(field.place({ x: 5, y: 1, z: 11 }, 'mook', {}).ok, false);
  assert.equal(field.remove(base.piece.id).ok, false);
  assert.equal(field.revise(deck.piece.id, 'mush', { form: 'ribbon' }).piece.revision, 2);
  assert.equal(field.revise(deck.piece.id, 'mook', { form: 'ring' }).ok, false);
  const restored = new SplatField({ canPlace: () => true, pieces: JSON.parse(JSON.stringify(field.pieces)) });
  assert.deepEqual(restored.pieces, field.pieces);
});

test('seeing a foundation hold can change the winning action on the same scene', () => {
  const options = [{ action: 'extend', score: 0.71 }, { action: 'stack', score: 0.63 }, { action: 'look', score: 0.58 }];
  const result = chooseFieldAction(options, [{ action: 'foundation', supported: true, seen: true, quality: 0.84 }]);
  assert.equal(result.comparison.action, 'extend');
  assert.equal(result.choice.action, 'stack');
  assert.equal(result.changed, true);
  assert.equal(result.choice.learnedFrom.action, 'foundation');
});

test('a support that fails or was never checked does not earn a stacking preference', () => {
  const options = [{ action: 'extend', score: 0.71 }, { action: 'stack', score: 0.63 }];
  assert.equal(chooseFieldAction(options, [{ action: 'foundation', supported: false, seen: true, quality: 0.95 }]).choice.action, 'extend');
  assert.equal(chooseFieldAction(options, [{ action: 'foundation', supported: true, seen: false, quality: 0.95 }]).choice.action, 'extend');
});

test('the same placement can carry different forms and pigments from different eye observations', () => {
  const cell = { ...origin, y: 1 };
  const broad = planFieldPiece({ actor: 'mook', action: 'stack', cell, sight: {
    symmetry: 0.87, edgeComplexity: 0.2, aspectRatio: 0.93, paletteHexes: ['#45bbdc'],
  } });
  const slender = planFieldPiece({ actor: 'mook', action: 'stack', cell, sight: {
    symmetry: 0.22, edgeComplexity: 0.21, aspectRatio: 0.42, paletteHexes: ['#a94322'],
  } });
  assert.notEqual(broad.form, slender.form);
  assert.equal(broad.colors[1], '#45bbdc');
  assert.equal(slender.colors[1], '#a94322');
  assert.notDeepEqual(makeFieldHandle({ id: 'one', cell, plan: broad, revision: 1 }).solids,
    makeFieldHandle({ id: 'one', cell, plan: slender, revision: 1 }).solids);
});
