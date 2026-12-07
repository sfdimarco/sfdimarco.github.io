import assert from 'node:assert/strict';
import test from 'node:test';
import { meadowRoute, reviewStructure, stockPlans, useMaterial } from '../src/atelier.js';
import { SplatField } from '../src/free-build.js';

test('finds a way around a line of sculptures and rejects an enclosed destination', () => {
  const start = { x: -0.7, z: 0 }, goal = { x: 1.7, z: 0 };
  const walkable = (x, z) => x < 0 || x > 1 || Math.abs(z) > 1.1;
  const route = meadowRoute(start, goal, walkable);
  assert.ok(route.some(p => Math.abs(p.z) > 1.1));
  assert.deepEqual(route.at(-1), goal);
  assert.equal(meadowRoute(start, goal, (x) => x < 0 || x > 1), null);
});

test('the same number of splat pieces can have an open composition or one that needs another pass', () => {
  const piece = (form, x, y) => ({ plan: { form }, cell: { x, y, z: 0 } });
  const mood = { sight: 0.8, intent: 'Open arch study', approachOpen: true };
  const distinct = [piece('arch', 0, 0), piece('column', 1, 0), piece('ribbon', 1, 1)];
  const repetitive = [piece('column', 0, 0), piece('column', 1, 0), piece('column', 1, 1)];
  assert.equal(reviewStructure(distinct, mood).ready, true);
  assert.equal(reviewStructure(repetitive, mood).ready, false);
  assert.equal(reviewStructure(distinct, { ...mood, approachOpen: false }).ready, false);
});

test('archival preserves a piece identity, supports and later pieces at the same address', () => {
  const field = new SplatField({ canPlace: () => true, uniqueIds: true });
  const cell = { x: 2, y: 0, z: 3 };
  const base = field.place(cell, 'mook', { form: 'arch' }).piece;
  const crown = field.place({ ...cell, y: 1 }, 'mush', { form: 'ring' }).piece;
  assert.equal(field.remove(base.id).ok, false);
  assert.deepEqual(field.remove(crown.id).piece, crown);
  assert.deepEqual(field.remove(base.id).piece, base);
  const newPiece = field.place(cell, 'mush', { form: 'ribbon' }).piece;
  assert.notEqual(base.id, newPiece.id);
  assert.equal(field.restore(base).ok, false);
  field.remove(newPiece.id);
  assert.deepEqual(field.restore(base).piece, base);
});

test('material prices leave room for a hungry actor to buy food and pigment affects the next piece', () => {
  assert.equal(stockPlans(13, 0.8, null).length, 0);
  const [offer] = stockPlans(21, 0.6, null);
  assert.ok(offer.cost > 0);
  const plan = useMaterial({ colors: ['#aabbcc', '#123456', '#223344'], grain: 1 }, offer);
  assert.equal(plan.colors[1], offer.color);
  assert.equal(plan.material, offer.id);
  assert.notEqual(plan.grain, 1);
});
