import assert from 'node:assert/strict';
import test from 'node:test';
import { meadowPatch, rankMeadowChoice, advanceProject, foodOptions } from '../src/meadow-life.js';

test('meadow work respects the trail and cabin approach', () => {
  assert.equal(meadowPatch(-30, -14), true);
  assert.equal(meadowPatch(-22, -14), false);
  assert.equal(meadowPatch(-28, -24), false);
  assert.equal(meadowPatch(4, 17), false);
});

test('appetite and the till matter when the same food is available', () => {
  const point = { x: 0, z: 0 };
  const plans = foodOptions({ here: point, stand: point, pantry: point, points: 10, hunger: 0.85, energy: 60 });
  assert.equal(plans.length, 1);
  assert.equal(plans[0].food.id, 'toast');
  assert.equal(rankMeadowChoice([{ action: 'stack', score: 0.76 }, ...plans], [], {}).choice.action, 'eat');
  assert.equal(foodOptions({ here: point, stand: point, pantry: point, points: 8, hunger: 0.85, energy: 60 }).length, 0);
});

test('recorded brain activity can overturn a close choice with identical surroundings', () => {
  const options = [{ action: 'study', score: 0.72 }, { action: 'paint', score: 0.70 }];
  const d = rankMeadowChoice(options, [], { study: { value: 0.2 }, paint: { value: 0.9 } });
  assert.equal(d.choice.action, 'paint');
  assert.equal(d.withoutBrain.action, 'study');
});

test('unfinished work keeps its identity, inspiration and progress through a departure and return', () => {
  const start = { id: 'mook-1', steps: 2, target: 5, title: 'Ochre arc', pieces: ['base', 'top'] };
  const away = advanceProject(start, { kind: 'leave' });
  const reloaded = JSON.parse(JSON.stringify(away));
  const back = advanceProject(reloaded, { kind: 'return' });
  const next = advanceProject(back, { kind: 'work', pieceId: 'arch' });
  assert.equal(next.id, start.id);
  assert.equal(next.title, start.title);
  assert.equal(next.steps, 3);
  assert.equal(next.returns, 1);
  assert.deepEqual(next.pieces, ['base', 'top', 'arch']);
  assert.equal(start.away, undefined);
});
