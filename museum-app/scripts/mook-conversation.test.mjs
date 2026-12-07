import test from 'node:test';
import assert from 'node:assert/strict';
import { MookBrain } from '../src/brain.js';
import { MookLanguageCortex } from '../src/mook-language.js';
import { MuseumScene } from '../src/museum.js';

const arch = { title: 'Open arch study in honey gold', inspiration: 'my canopy', kind: 'studio-project' };
const studioReply = { reply: 'I’ve got 2 pieces in “Open arch study in honey gold.” I started it after looking at my canopy.',
  actionSummary: 'MEADOW · PROJECT MEMORY', matched: true, conversationFocus: arch };
const compliment = 'Taking an idea from a canopy and seeing where it goes with an arch sounds like a lovely experiment, Mook. Take your time with it. Thanks for sharing it with me.';

function museumConversation() {
  const tortimer = { artId: 'painting:tortimer', title: 'Erased Tortimer Drawing', kind: 'mook-painting' };
  const bell = { artId: 'exhibit:bell', title: 'Blue Harmonic Bell', kind: 'mook-sculpture' };
  const museum = Object.create(MuseumScene.prototype);
  museum.artworkRegistry = new Map([tortimer, bell].map((art) => [art.artId, art]));
  const hearts = new Set();
  const actions = [];
  const pulses = [];
  const memories = [];
  const curator = { setMookState() {}, getExhibits: () => [] };
  const headBrain = {
    state: { memories: [], longTermFacts: [] },
    workingMemory: [],
    fireNode(id) { pulses.push(id); },
    pushWorkingMemory(topic) { this.workingMemory.unshift(topic); },
    classifyLobe: () => 'atelier-r',
    getAllNodes: () => [],
    triggerInnerVoice() {},
    retrieveRelevantMemories: () => [{ title: 'Composition 675', parentLobeId: 'hippocampus' }],
    buildThoughtNode(memory) { memories.push(memory); return { isNew: true, node: memory }; },
    getArtworkFeedback: (id) => ({ likedByMe: hearts.has(id) }),
  };
  const life = { adjustMood() {}, getState: () => ({ mookMood: 80, mookEnergy: 85, mushMood: 80 }) };
  const craft = { learnFromVisitorInput: () => null, reinforceLastWork() {}, getState: () => ({ paintLevel: 4, sculptLevel: 4 }) };
  const language = new MookLanguageCortex({ headBrain, life, craft, museum, curator });
  const brain = new MookBrain({ curator, museum, language, life, craft,
    mook: { headBrain, setState() {}, celebrate() {}, triggerEureka() {} } });
  brain.getBrainSensors = () => ({});
  brain.getLiveSituation = () => ({});
  brain.handleArtworkFeedback = ({ artId, action }) => {
    actions.push({ artId, action });
    const hadHeart = hearts.has(artId);
    if (action === 'toggle-like') {
      if (hearts.has(artId)) hearts.delete(artId);
      else hearts.add(artId);
    }
    return { reply: hadHeart ? null : 'Recorded gallery feedback.', matched: true };
  };
  return { brain, language, museum, tortimer, bell, hearts, actions, pulses, memories };
}

test('a live-style compliment about the arch reaches the conversation splats without liking Tortimer', async () => {
  const { brain, actions, pulses, memories } = museumConversation();
  await brain.processMessage('What are you working on?', { observationReply: studioReply });
  const reply = await brain.processMessage(compliment);
  assert.deepEqual(actions, []);
  assert.match(reply.reply, /arch/i);
  assert.doesNotMatch(reply.reply, /Tortimer|Composition 675|splat cluster|want me to paint/i);
  assert.ok(pulses.includes('wernicke') && pulses.includes('amygdala') && pulses.includes('act-talk'));
  assert.ok(memories.some(({ detail, parentLobeId, secondLinkId }) =>
    detail.includes(arch.title) && detail.includes('canopy') && parentLobeId === 'amygdala' && secondLinkId === 'atelier-r'));
});

test('Mook carries a conversational correction back to the real project without picking a random memory', async () => {
  const { brain, actions } = museumConversation();
  await brain.processMessage('What are you working on?', { observationReply: studioReply });
  const reply = await brain.processMessage('I meant your honey-gold arch, Mook. You have a good eye for how one shape can suggest another.');
  assert.deepEqual(actions, []);
  assert.match(reply.reply, /arch/i);
  assert.doesNotMatch(reply.reply, /Composition 675|Tortimer|sketchbook weights/i);
  const followUp = await brain.processMessage('What inspired it?');
  assert.match(followUp.reply, /started with my canopy/i);
  assert.doesNotMatch(followUp.reply, /Composition 675|sketchbook weights/i);
  assert.match((await brain.processMessage('What inspired the piece?')).reply, /started with my canopy/i);
});

test('gallery hearts are unambiguous and explicit, and repeated requests keep the requested state', async () => {
  const { brain, tortimer, bell, hearts, actions } = museumConversation();
  await brain.processMessage('I love Erased Tortimer Drawing.');
  await brain.processMessage('That looks like the Blue Harmonic Bell.');
  await brain.processMessage('Do you like Blue Harmonic Bell?');
  const conversational = await brain.processMessage('Like I said, take your time.');
  assert.doesNotMatch(conversational.reply, /which piece/i);
  assert.deepEqual(actions, []);
  await brain.processMessage('Like time.');
  await brain.processMessage('Like that painting.');
  assert.deepEqual(actions, []);
  await brain.processMessage('Mook, please like “Erased Tortimer Drawing”.');
  await brain.processMessage('Could you like Erased Tortimer Drawing?');
  assert.deepEqual(actions, [{ artId: tortimer.artId, action: 'toggle-like' }]);
  assert.ok(hearts.has(tortimer.artId));
  const undo = await brain.processMessage('Unlike Erased Tortimer Drawing.');
  assert.match(undo.reply ?? '', /took your heart off Erased Tortimer Drawing/i);
  await brain.processMessage('Unlike Erased Tortimer Drawing.');
  assert.equal(hearts.has(tortimer.artId), false);
  assert.equal(actions.length, 2);
  await brain.processMessage('Could you give this piece a heart?', { focusedArt: bell });
  assert.equal(hearts.has(bell.artId), true);
});

test('Mook’s answer about his remembered project stays grounded with an optional language bridge enabled', async () => {
  const { brain } = museumConversation();
  brain.config.provider = 'openai';
  brain._queryLLM = () => ({ reply: 'A replacement that never saw the studio.' });
  await brain.processMessage('What are you working on?', { observationReply: studioReply });
  const reply = await brain.processMessage('What inspired it?');
  assert.match(reply.reply, /started with my canopy/i);
});
