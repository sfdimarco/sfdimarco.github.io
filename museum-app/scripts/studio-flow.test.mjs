import assert from 'node:assert/strict';
import test from 'node:test';
import { StudioAttention, shouldHoldContact, thoughtDuration, toolPose, tuneRepeatedChoice, travelStatus } from '../src/studio-flow.js';

const subject = (id, retinaPct = 16) => ({ id, retinaPct, fullyFramed: true });

test('a blink gets a grace window and the raw eye observation stays untouched', () => {
  const attention = new StudioAttention();
  const view = { capturedAt: 1, foveaSubject: subject('sculpture') };
  attention.observe(view, 0);
  const blank = { capturedAt: 2, foveaSubject: null };
  attention.observe(blank, 0.42);
  assert.equal(attention.decisionView(blank, 0.43).foveaSubject.id, 'sculpture');
  assert.equal(blank.foveaSubject, null);
  assert.equal(attention.decisionView(blank, 0.57).foveaSubject, null);
});

test('a long look reduces repeated gain and a clear change of subject restores it', () => {
  const attention = new StudioAttention();
  let after;
  for (let i = 0; i < 12; i++) after = attention.observe({ capturedAt: i, foveaSubject: subject('same') }, i * 0.42);
  assert.ok(after.gain < 0.65);
  assert.equal(attention.mayConsolidate('same', 4.7), true);
  assert.equal(attention.mayConsolidate('same', 5.0), false);
  const switched = attention.observe({ capturedAt: 50, foveaSubject: subject('other', 39) }, 5.1);
  assert.equal(switched.gain, 1);
  assert.equal(attention.decisionView({ foveaSubject: subject('other') }, 5.1).foveaSubject.id, 'other');
});

test('both tool beats reach a held contact pose and ease out afterwards', () => {
  for (const id of ['mook', 'mush']) {
    const lift = toolPose(id, 'sculpt', 'windup', 0.32);
    const contact = toolPose(id, 'sculpt', 'hold', 0.3);
    assert.ok(lift.lift > 0.6);
    assert.equal(contact.press, 1);
    assert.ok(toolPose(id, 'sculpt', 'release', 0.85).press < 0.18);
    assert.ok(thoughtDuration(id, 0.01) > thoughtDuration(id, 0.22));
  }
});

test('only repeated choices on the same subject earn an attention penalty', () => {
  const history = [{ action: 'study', subject: 'arch' }, { action: 'study', subject: 'arch' }, { action: 'study', subject: 'arch' }];
  const same = { action: 'study', score: 0.82 };
  assert.ok(tuneRepeatedChoice(same, history, 'arch').score < same.score);
  assert.equal(tuneRepeatedChoice(same, history, 'canopy').score, same.score);
  assert.equal(tuneRepeatedChoice({ action: 'buy', score: 0.8 }, history, 'arch').score, 0.8);
});

test('a late frame still shows the contact pose before releasing it', () => {
  assert.equal(shouldHoldContact(0, 1.45), true);
  assert.equal(shouldHoldContact(1, 0.8), true);
  assert.equal(shouldHoldContact(1, 1.45), false);
});

test('progress along a detour keeps it alive, and a stopped actor gets one early retry', () => {
  const start = { remaining: 8, at: 0, reroutes: 0 };
  const progressing = travelStatus(start, 7.1, 2.95);
  assert.equal(progressing.action, 'continue');
  assert.equal(progressing.state.at, 2.95);
  assert.equal(travelStatus(progressing.state, 7.02, 6.0).action, 'reroute');
  assert.equal(travelStatus({ remaining: 7, at: 6, reroutes: 1 }, 7, 9.01).action, 'reconsider');
});
