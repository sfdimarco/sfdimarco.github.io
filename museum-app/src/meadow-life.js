import { chooseFieldAction } from './free-build.js';

export const FOOD = [
  { id: 'toast', label: 'tea and honey toast', cost: 9, energy: 19, comfort: 4, full: 0.49 },
  { id: 'poptart', label: 'a strawberry Pop-Tart', cost: 13, energy: 28, comfort: 7, full: 0.64 },
];
export const BASIC_FOOD = { id: 'bread', label: 'bread and water', cost: 0, energy: 15, comfort: 1, full: 0.46 };

export const distanceXZ = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const clampUnit = (value) => Math.min(1, Math.max(0, value));

export function meadowPatch(x, z) {
  if (x < -33.5 || x > -17.3 || z < -20.6 || z > -8.8) return false;
  const trailX = -21.5 + (z + 9.2) * 0.28;
  return Math.abs(x - trailX) > 1.48;
}

const intentActions = {
  'Open arch study': { join: 0.10, stack: 0.055 },
  'Woven screen': { extend: 0.085, revise: 0.075 },
  'Shade garden': { lean: 0.08, stack: 0.04 },
  'Ribbon walk': { extend: 0.09, join: 0.035 },
};

export function projectBias(project, action) {
  return intentActions[project?.intent]?.[action] ?? 0;
}

export function rankMeadowChoice(options, experience, activity) {
  const withoutBrain = chooseFieldAction(options, experience).choice;
  const ranked = chooseFieldAction(options.map((option) => {
    const brain = activity[option.action];
    return { ...option, brain, score: option.score + clampUnit(brain?.value ?? 0) * 0.26 };
  }), experience);
  return { ...ranked, withoutBrain };
}

export function foodOptions({ here, stand, pantry, points, hunger, energy, memory = [] }) {
  if (!stand) return [];
  const distance = distanceXZ(here, stand);
  const affordable = FOOD.filter((item) => points >= item.cost);
  if (!affordable.length && hunger >= 0.90) affordable.push(BASIC_FOOD);
  return affordable.map((food) => {
    const recall = [...memory].reverse().find((event) => event.action === 'eat' && event.subjectId === food.id);
    const nourishment = Math.min(100 - energy, food.energy);
    const value = hunger * food.full * 0.38 + nourishment * 0.005 + (recall?.quality ?? 0) * 0.07;
    const price = food.cost * (points < 22 ? 0.009 : 0.004);
    return { action: 'eat', food, point: pantry, stand,
      score: 0.12 + hunger * 0.94 + (100 - energy) * 0.0025 + value - price - distance * 0.023 };
  });
}

export function advanceProject(project, action) {
  if (action.kind === 'leave') return { ...project, away: true };
  if (action.kind === 'return') return { ...project, away: false, returns: (project.returns ?? 0) + 1 };
  if (action.kind === 'work' && !project.pieces.includes(action.pieceId)) {
    const steps = project.steps + 1;
    return { ...project, steps, done: steps >= project.target, pieces: [...project.pieces, action.pieceId] };
  }
  return project;
}
