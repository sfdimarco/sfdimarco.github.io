import { chooseFieldAction, planFieldPiece } from './free-build.js';
import { clampUnit } from './meadow-life.js';
import { tuneRepeatedChoice } from './studio-flow.js';
import { evaluateSculptureFidelity } from './art-cortex.js';
import { sightFromFovea } from './brain-experiences.js';
import { recalledStudies, studyPigments } from './continuity.js';
import { useMaterial } from './atelier.js';
import { studioForms, StudioInterests } from './studio-interests.js';
import { relatedStudy } from './gallery-studies.js';
import { museumStorage } from './museum-storage.js';

export const workActions = new Set(['foundation', 'extend', 'stack', 'lean', 'join', 'revise']);
const drawingStorage = 'museum_studio_drawing_features_v1';

const pathways = {
  mook: {
    create: ['act-sculpt', 'atelier-r'], paint: ['act-paint', 'visual-v1'], study: ['visual-v1', 'pfc'],
    roam: ['visual-v1', 'pfc'], resume: ['hippocampus', 'atelier-r'], eat: ['act-rest', 'amygdala'],
    collaborate: ['hippocampus', 'heart-crew'], review: ['pfc', 'visual-v1'], retire: ['act-fix', 'pfc'], buy: ['atelier-r', 'pfc'],
    polish: ['act-fix', 'visual-v1'], garden: ['atelier-r', 'hippocampus'],
  },
  mush: {
    create: ['hop-motor', 'spore-sense'], paint: ['spore-sense', 'hop-motor'], study: ['spore-sense', 'lore-cap'],
    roam: ['mush-roam', 'spore-sense'], resume: ['lore-cap', 'spore-sense'], eat: ['first-mate', 'mush-cheer'],
    collaborate: ['first-mate', 'spore-sense'], review: ['spore-sense', 'lore-cap'], retire: ['hop-motor', 'lore-cap'], buy: ['lore-cap', 'spore-sense'],
    polish: ['first-mate', 'spore-sense'], garden: ['mush-roam', 'lore-cap'],
  },
};

function silhouette(observation) {
  if (observation?.grid8x8?.length !== 64) return null;
  const blocks = Array(16).fill(0);
  for (const [index, cell] of observation.grid8x8.entries()) {
    const row = Math.floor(index / 16);
    const column = Math.floor((index % 8) / 2);
    blocks[row * 4 + column] += (cell.fg ?? 0) * 0.25;
  }
  return blocks.map((mass) => Math.round(mass * 10) / 10);
}

export class SplatStudioCortex {
  constructor(actor, brain) {
    this.actor = actor;
    this.brain = brain;
    this.recent = [];
    this.interests = new StudioInterests();
    this.drawings = [];
    if (actor === 'mook') {
      try { this.drawings = JSON.parse(museumStorage.getItem(drawingStorage) || '[]'); } catch { /* Start with an empty drawing library. */ }
    }
  }

  rememberDrawing(analysis) {
    if (!analysis.grid8x8?.length || analysis.studioReferenceId) return;
    const id = `drawing:${crypto.randomUUID()}`;
    const inks = [...analysis.grid8x8].filter(({ fg }) => fg > 0.24).sort((a, b) => b.fg - a.fg);
    const paletteHexes = [...new Set([...inks.slice(0, 3).map(({ hex }) => hex), ...analysis.dominantColors.map(({ hex }) => hex)])];
    analysis.studioReferenceId = id;
    this.drawings = [...this.drawings, { id, kind: 'drawing',
      sight: { subjectId: id, grid8x8: analysis.grid8x8, paletteHexes, edgeComplexity: analysis.edgeDensity },
    }].slice(-24);
    try { museumStorage.setItem(drawingStorage, JSON.stringify(this.drawings)); } catch { /* Continue with this visit’s drawing. */ }
  }

  choose(available, { retina, memory, energy, hunger, seconds, imported = new Set(), used = new Set(), lastStudy, quiet }) {
    const ownObservation = retina?.foveaSubject;
    const subject = ownObservation?.id;
    const previous = this.brain.experiences.log.entries;
    const question = this.brain.getPendingOpenQuestions?.()[0];
    const visualMemory = [...previous.filter((entry) => entry.visual?.reference).slice(-24), ...this.drawings];
    const recalled = seconds - (lastStudy?.seconds ?? -Infinity) > 35
      ? recalledStudies(previous, used, imported).sort((a, b) =>
        Number(imported.has(b.id)) - Number(imported.has(a.id))
        || Number(b.sight.subjectId === subject) - Number(a.sight.subjectId === subject)
        || b.outcome - a.outcome)[0] : null;
    const novelEnough = (option) => {
      if (option.action !== 'paint') return true;
      const lastArt = this.recent.findLast((entry) => entry.action === 'paint' && entry.subject === option.subject?.id);
      if (!lastArt) return true;
      const age = seconds - lastArt.seconds;
      if (age < 45) return false;
      const next = silhouette(option.subject);
      if (!lastArt.silhouette || !next) return age >= 120;
      const change = next.reduce((total, mass, index) => total + Math.abs(mass - lastArt.silhouette[index]), 0) / next.length;
      return change > 0.35 || age >= 160;
    };
    const usable = available.filter(novelEnough);
    const score = (option) => {
      const { action } = option;
      const nodes = this.pathway(action);
      const readings = Object.fromEntries(nodes.map((node) => [node, this.brain.getNodeActivation(node)]));
      const [motor, sensory] = Object.values(readings);
      const activation = clampUnit(motor * 0.64 + sensory * 0.36);
      const intent = action === 'paint' ? 0.13 + (option.subject?.retinaPct ?? 0) * 0.003 + (question || recalled ? 0.11 : 0)
        : workActions.has(action) ? 0.12 + (ownObservation?.edgeComplexity ?? 0) * 0.16
          : action === 'eat' ? hunger * 0.30 + Math.max(0, hunger - 0.78) * 1.5
            : action === 'rest' ? (100 - energy) * 0.004 : 0;
      const repetition = quiet ? option : tuneRepeatedChoice(option, this.recent, subject);
      const association = action === 'paint' && relatedStudy(visualMemory, option.subject);
      const recentPaintings = action === 'paint'
        ? this.recent.filter((entry) => entry.action === 'paint' && seconds - entry.seconds < 42).length : 0;
      const mediumFatigue = Math.min(0.18, Math.max(0, recentPaintings - 1) * 0.09);
      return {
        ...option, score: repetition.score * 0.72 + intent + activation * 0.49
          + (association ? association.similarity * 0.065 : 0) - mediumFatigue,
        brain: { value: activation, readings }, attentionPenalty: repetition.attentionPenalty ?? 0,
        ...(action === 'paint' ? { question, recalled, association, subjectId: option.subject?.id } : {}),
      };
    };
    const scored = usable.map(score);
    const baseline = chooseFieldAction(scored, memory);
    const withInterests = scored.map((option) => {
      const subjectId = option.subject?.id;
      const form = option.piece?.plan?.form;
      const keys = [
        ...(['study', 'paint'].includes(option.action) && subjectId ? [`view:${subjectId}`] : []),
        ...((workActions.has(option.action) || ['study', 'paint', 'collaborate'].includes(option.action)) && form ? [`form:${form}`] : []),
      ];
      const bonus = Math.max(-0.12, Math.min(0.30, keys.reduce((total, key) => total + this.interests.weight(key), 0)));
      return bonus ? { ...option, score: option.score + bonus, interest: { keys, bonus } } : option;
    });
    const ranked = withInterests.some((option) => option.interest) ? chooseFieldAction(withInterests, memory) : baseline;
    const withoutBrain = chooseFieldAction(available, memory).choice;
    return { ...ranked, withoutBrain, withoutInterests: baseline.choice };
  }

  pathway(action) {
    return pathways[this.actor][workActions.has(action) ? 'create' : action === 'rest' ? 'eat' : action] ?? pathways[this.actor].roam;
  }

  commit(choice, seconds) {
    this.brain.fireNode(this.pathway(choice.action)[0], 1.14);
    if (choice.action !== 'paint') this.noteAction(choice, seconds);
  }

  noteAction(choice, seconds, observation) {
    this.recent.push({ action: choice.action, subject: choice.subject?.id, seconds, silhouette: silhouette(observation) });
    if (this.recent.length > 12) this.recent.shift();
  }

  paintPlan(id, observation, choice) {
    if (!observation || observation.id !== choice.subject?.id || !observation.grid8x8?.length) return null;
    const recalled = choice.recalled;
    const associated = choice.association?.sight;
    const recipe = choice.association?.kind === 'drawing' && associated?.edgeComplexity < 0.12 ? 'restrained'
      : recalled?.action === 'sculpt' || observation.symmetry >= 0.65 ? 'layered'
      : observation.edgeComplexity > 0.5 ? 'restrained' : 'loose';
    const pigments = studyPigments(observation, recalled?.sight);
    return {
      medium: 'splat', paintRhythm: recipe, visualConcept: observation,
      palette: { colors: [...new Set([observation.paletteHexes?.[0], associated?.paletteHexes?.[0], ...pigments].filter(Boolean))].slice(0, 5) },
      studySeed: `${this.actor}:${id}:${observation.id}:${recalled?.id ?? ''}:${choice.association?.id ?? ''}`,
    };
  }

  sculpturePlan(turn, sight, yaw, memory, project, material) {
    const motors = this.brain.getBodyMotorState();
    const inputs = {
      actor: this.actor, action: turn.action, cell: turn.cell, sight,
      previous: turn.action === 'revise' ? turn.piece?.plan : null,
      recentForms: memory.map(({ form }) => form).filter(Boolean).slice(-4),
      drive: motors.rightHandDrive ?? motors.tacticalFocus, yaw, purpose: project?.done ? null : project?.intent,
    };
    const formWeights = Object.fromEntries(studioForms.map((form) => [form, this.interests.weight(`form:${form}`)]));
    const plan = planFieldPiece({ ...inputs, formWeights });
    if (Object.values(formWeights).some(Boolean)) {
      const without = planFieldPiece(inputs).form;
      if (without !== plan.form) plan.interest = { form: plan.form, without, weight: formWeights[plan.form] };
    }
    return material?.uses && (sight?.paletteHexes?.includes(material.color) || (sight?.edgeComplexity ?? 0) * material.grain > 0.2)
      ? useMaterial(plan, material) : plan;
  }

  observe(id, observation, piece = null) {
    if (!observation) return;
    const sight = sightFromFovea(observation);
    const log = this.brain.experiences.log;
    const learned = log.remember({ id: `studio-eye:${id}`, sight, action: 'study', outcome: 0.62 + Math.min(0.28, observation.retinaPct * 0.011),
      visual: { reference: true } });
    const partner = piece && piece.builder !== this.actor;
    if (observation.kind !== 'companion' && observation.kind !== 'visitor' && observation.retinaPct >= 3) {
      this.interests.note({ id: learned.id, sight, form: partner ? piece.plan.form : null,
        quality: learned.outcome, source: partner ? 'partner' : 'saw' });
    }
    if (!log.entries.slice(0, -1).some((entry) => entry.visual?.reference && entry.sight?.subjectId === sight.subjectId)) {
      this.brain.encodeVisualObservation?.(observation);
    }
  }

  learnResult(result, sight) {
    const { id, quality, action, subjectId, form, supported, seen } = result;
    return this.brain.experiences.log.remember({
      id: `courtyard:${id}`, sight, action: action === 'paint' ? 'paint' : `courtyard-${action}`, outcome: quality,
      visual: { courtyard: { action, subjectId, form, supported, seen } },
    });
  }

  learnPainting(intent, observation, artwork, evaluation, pigments) {
    const sources = [intent.turn.question?.id, intent.turn.recalled?.id, intent.turn.association?.id].filter(Boolean);
    this.brain.learnFromArtAttempt?.({ mode: 'paint', subject: observation.subject, evaluation });
    const learned = this.brain.experiences.log.remember({
      id: `gallery-study:${intent.decisionId}`, label: artwork.title, sight: sightFromFovea(observation), action: 'paint',
      outcome: evaluation.overallPct / 100, visual: { sources, artwork: artwork.artId, pigments },
    });
    this.interests.note({ id: learned.id, sight: learned.sight, source: 'made', quality: learned.outcome });
    if (intent.turn.question) {
      this.brain.resolveOpenQuestion(intent.turn.question.id, `Hung “${artwork.title}” in the gallery.`, artwork.artId);
    }
    return sources;
  }

  learnSculpture(intent, checked, handle) {
    if (!intent.sight || !checked || checked.id !== intent.expected || !intent.supported) return null;
    const evaluation = evaluateSculptureFidelity(handle, intent.sight, this.brain.getArtMastery?.());
    this.brain.learnFromArtAttempt?.({ mode: 'sculpt', subject: intent.sight.label, evaluation });
    const learned = this.brain.experiences.log.remember({
      id: `studio-sculpture:${intent.decisionId}`, label: intent.sight.label, sight: intent.sight, action: 'sculpt',
      outcome: evaluation.overallPct / 100, visual: { artwork: intent.pieceId, checked: checked.id, form: intent.form },
    });
    this.interests.note({ id: learned.id, sight: learned.sight, form: intent.form, source: 'made', quality: learned.outcome });
    return learned;
  }
}
