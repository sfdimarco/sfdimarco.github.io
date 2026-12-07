const length = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export function clearSegment(a, b, clear) {
  const count = Math.max(1, Math.ceil(length(a, b) / 0.21));
  for (let i = 1; i <= count; i++) {
    const ratio = i / count;
    if (!clear(a.x + (b.x - a.x) * ratio, a.z + (b.z - a.z) * ratio)) return false;
  }
  return true;
}

export function meadowRoute(start, goal, clear, searchLimit = 2300) {
  if (!clear(goal.x, goal.z)) return null;
  if (clearSegment(start, goal, clear)) return [goal];
  const step = 0.52;
  const sx = Math.round(start.x / step);
  const sz = Math.round(start.z / step);
  const directions = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const queue = [{ x: sx, z: sz, point: start, previous: null }];
  const visited = new Set([`${sx}/${sz}`]);
  const bounds = { left: Math.min(start.x, goal.x) - 6, right: Math.max(start.x, goal.x) + 6,
    top: Math.min(start.z, goal.z) - 7, bottom: Math.max(start.z, goal.z) + 7 };
  for (let i = 0; i < queue.length && i < searchLimit; i++) {
    const node = queue[i];
    if (length(node.point, goal) < 3.3 && clearSegment(node.point, goal, clear)) {
      const path = [goal];
      for (let parent = node; parent.previous; parent = parent.previous) path.unshift(parent.point);
      const waypoints = [];
      let current = start;
      for (let index = 0; index < path.length;) {
        let next = index;
        while (next + 1 < path.length && clearSegment(current, path[next + 1], clear)) next++;
        current = path[next];
        waypoints.push(current);
        index = next + 1;
      }
      return waypoints;
    }
    for (const [dx, dz] of directions) {
      const x = node.x + dx, z = node.z + dz;
      const key = `${x}/${z}`;
      const point = { x: x * step, z: z * step };
      if (visited.has(key) || point.x < bounds.left || point.x > bounds.right || point.z < bounds.top || point.z > bounds.bottom) continue;
      if (!clearSegment(node.point, point, clear)) continue;
      visited.add(key);
      queue.push({ x, z, point, previous: node });
    }
  }
  return null;
}

export function clearingForRoute(start, goals, candidates, routeChecker) {
  for (const piece of candidates) {
    const clear = routeChecker(piece.id);
    for (const goal of goals) {
      if (meadowRoute(start, goal, clear)) return piece;
    }
  }
  return null;
}

const purposeForms = {
  'Open arch study': ['arch'],
  'Woven screen': ['ribbon', 'column'],
  'Shade garden': ['canopy'],
  'Ribbon walk': ['ribbon', 'ring'],
};

export function reviewStructure(pieces, { sight, intent, approachOpen, brain = 0 }) {
  const forms = new Set(pieces.map((piece) => piece.plan.form));
  const motif = (purposeForms[intent] ?? []).some((form) => forms.has(form));
  const reach = pieces.some(({ cell }) => cell.y > 0) || new Set(pieces.map(({ cell }) => `${cell.x}/${cell.z}`)).size > 1;
  const variety = Math.min(1, (forms.size - 1) / 2);
  const score = (motif ? 0.30 : 0) + (reach ? 0.19 : 0) + variety * 0.23 + sight * 0.18 + brain * 0.10;
  const ready = approachOpen && motif && reach && forms.size > 1 && sight > 0 && score >= 0.71;
  return { ready, score, motif, reach, variety, sight, approachOpen };
}

export const MATERIALS = [
  { id: 'chalk', title: 'river chalk', color: '#e3d2a7', grain: 0.73, cost: 5, uses: 3 },
  { id: 'copper', title: 'copper pigment', color: '#d98764', grain: 1.27, cost: 7, uses: 4 },
  { id: 'lichen', title: 'lichen pigment', color: '#8ea965', grain: 1.13, cost: 6, uses: 4 },
];

export function stockPlans(points, hunger, supply) {
  if (supply?.uses > 0) return [];
  const foodReserve = hunger > 0.62 ? 9 : 0;
  return MATERIALS.filter(({ cost }) => points >= cost + foodReserve);
}

export function useMaterial(plan, material) {
  if (!material) return plan;
  const colors = [...plan.colors];
  colors[1] = material.color;
  return { ...plan, colors, grain: plan.grain * material.grain, material: material.id };
}
