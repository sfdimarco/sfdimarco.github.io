import test from 'node:test';
import assert from 'node:assert/strict';
import { SplatStudioCortex } from '../src/studio-cortex.js';
import { StudioInterests, visitorForm } from '../src/studio-interests.js';
import { planFieldPiece } from '../src/free-build.js';
import { MookBrain } from '../src/brain.js';
import { BrainExperienceLog } from '../src/brain-experiences.js';

const brain = () => ({
  getNodeActivation: () => 0.5,
  getBodyMotorState: () => ({ rightHandDrive: 0.5 }),
  experiences: { log: { entries: [] } },
});
const reference = { id: 'gallery:paper-reeds', subject: 'Paper reeds', retinaPct: 10 };
const options = [
  { action: 'paint', score: 0.70, subject: { ...reference, id: 'gallery:evening', subject: 'Evening' } },
  { action: 'paint', score: 0.69, subject: reference },
];
const context = { retina: {}, memory: [], seconds: 120, hunger: 0, energy: 85, quiet: true };

test('replaying looked-back experiences changes the next reachable choice under the same inputs', () => {
  const mook = new SplatStudioCortex('mook', brain());
  const mush = new SplatStudioCortex('mush', brain());
  for (let i = 1; i <= 3; i++) {
    mook.interests.note({ id: `paint:${i}`, source: 'made', quality: 0.85,
      sight: { subjectId: reference.id, label: reference.subject }, form: 'ring' });
  }
  assert.equal(mook.choose(options, context).choice.subject.id, 'gallery:evening');
  assert.equal(mook.interests.consolidate().find(({ key }) => key === `view:${reference.id}`).evidence.length, 3);
  const decision = mook.choose(options, context);
  assert.equal(decision.choice.subject.id, reference.id);
  assert.equal(decision.withoutInterests.subject.id, 'gallery:evening');
  assert.equal(mush.choose(options, context).choice.subject.id, 'gallery:evening');
  const reloaded = new SplatStudioCortex('mook', brain());
  reloaded.interests = new StudioInterests(JSON.parse(JSON.stringify(mook.interests.snapshot())));
  assert.equal(reloaded.choose(options, context).choice.subject.id, reference.id);
  assert.deepEqual(reloaded.interests.consolidate(), []);
  assert.equal(reloaded.interests.note({ id: 'paint:2', source: 'made', quality: 0.85, form: 'ring' }), false);
});

test('Mush can pick up a form he observed a partner making and use it in a real splat plan', () => {
  const mush = new SplatStudioCortex('mush', { ...brain(), experiences: { log: new BrainExperienceLog('mush') } });
  const cell = { x: 1, y: 0, z: 2 };
  const turn = { action: 'extend', cell };
  const sight = { label: 'Meadow', aspectRatio: 0.63, symmetry: 0.58, edgeComplexity: 0.35, topMass: 0.2 };
  const original = planFieldPiece({ actor: 'mush', ...turn, sight }).form;
  assert.notEqual(original, 'ring');
  for (let i = 1; i <= 3; i++) {
    mush.observe(`partner:${i}`, { id: `field:${i}`, subject: 'Meadow ring', kind: 'free-build', retinaPct: 25 },
      { builder: 'mook', plan: { form: 'ring' } });
  }
  const [change] = mush.interests.consolidate();
  assert.deepEqual(change.evidence[0], { id: 'studio-eye:partner:1', source: 'partner' });
  const next = mush.sculpturePlan(turn, sight, 0, [], null, null);
  assert.equal(next.form, 'ring');
  assert.equal(next.interest.form, 'ring');
  assert.equal(next.interest.without, original);
});

test('visitor interests are bounded, idempotent, and only retain recognized form vocabulary', () => {
  assert.equal(visitorForm('Hi Mook, I really like the arches!'), 'arch');
  assert.equal(visitorForm('I’m Noodles DiMarco.'), null);
  assert.equal(visitorForm('Delete the rings'), null);
  assert.equal(visitorForm('I do not like rings'), null);
  const interests = new StudioInterests();
  for (let i = 0; i < 90; i++) interests.noteVisitor('arch');
  const [change] = interests.consolidate();
  assert.equal(change.evidence.length, 1);
  for (let i = 0; i < 30; i++) {
    interests.noteVisitor('arch');
    interests.consolidate();
  }
  assert.ok(interests.weight('form:arch') <= 0.05);
  for (let i = 0; i < 4; i++) interests.note({ id: `looked-back:${i}`, source: 'made', quality: 0.88, form: 'ring' });
  interests.consolidate();
  assert.ok(interests.weight('form:ring') > interests.weight('form:arch') * 3);
  assert.doesNotMatch(JSON.stringify(interests.snapshot()), /Noodles DiMarco/);
});

test('an interrupted studio dream retains pending work and a whole dream never runs legacy memory pruning', () => {
  const legacy = () => assert.fail('The studio called legacy consolidation');
  const mook = { headBrain: { runNremSplatConsolidation: legacy, runRemDreamSynthesis: legacy } };
  const mush = { headBrain: { consolidateDream: legacy } };
  const stages = [];
  const sleep = new MookBrain({ mook, mush });
  const memories = new StudioInterests();
  const original = { id: 'arch-study', source: 'made', quality: 0.85, form: 'arch' };
  sleep.studioDream = {
    defer: () => false, sleepStage: (stage) => stages.push(stage), dreamVision: () => null,
    consolidate: () => ({ mook: memories.consolidate() }), wake: (replay) => replay,
  };
  memories.note(original);
  sleep.startDreamSleep();
  assert.deepEqual(sleep.wakeFromDream({ early: true }), {});
  assert.equal(memories.pending.size, 1);
  sleep.startDreamSleep();
  sleep.tickSleep(3);
  sleep.tickSleep(8);
  sleep.tickSleep(9);
  assert.deepEqual(stages, ['gating', 'awake', 'gating', 'nrem', 'rem', 'awake']);
  assert.equal(memories.pending.size, 0);
  assert.ok(memories.weight('form:arch') > 0);
  assert.equal(sleep.isDreamSleeping(), false);
});
