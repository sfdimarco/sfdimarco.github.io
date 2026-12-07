export const CELL_WIDTH = 1.65;
export const COURSE_HEIGHT = 0.94;
const cellId = ({ x, y, z }) => `${x}/${y}/${z}`;
const neighbors = ({ x, y, z }) => [{ x: x + 1, y, z }, { x: x - 1, y, z }, { x, y, z: z + 1 }, { x, y, z: z - 1 }];
const noRemovedPieces = new Set();

export class SplatField {
  constructor({ canPlace, pieces = [], capacity = 85, uniqueIds = false }) {
    this.canPlace = canPlace;
    this.capacity = capacity;
    this.uniqueIds = uniqueIds;
    this.cells = new Map(pieces.map((piece) => [cellId(piece.cell), structuredClone(piece)]));
  }

  get pieces() { return [...this.cells.values()]; }
  at(cell) { return this.cells.get(cellId(cell)); }
  byId(id) { return this.pieces.find((piece) => piece.id === id); }

  supported(cell, ignored = noRemovedPieces) {
    if (cell.y === 0) return true;
    const standingOn = (position) => {
      const support = this.at({ ...position, y: position.y - 1 });
      return support && !ignored.has(support.id);
    };
    if (standingOn(cell)) return true;
    return neighbors(cell).some((other) => this.at(other) && !ignored.has(this.at(other).id) && standingOn(other));
  }

  accepts(cell) {
    if (![cell.x, cell.y, cell.z].every(Number.isInteger) || cell.y < 0 || cell.y > 5) return false;
    return this.cells.size < this.capacity && !this.at(cell) && this.canPlace(cell) && this.supported(cell);
  }

  place(cell, builder, plan) {
    if (!this.accepts(cell)) return { ok: false };
    const id = this.uniqueIds ? crypto.randomUUID() : cellId(cell);
    const piece = { id, cell: { ...cell }, builder, plan: structuredClone(plan), revision: 1 };
    this.cells.set(cellId(cell), piece);
    return { ok: true, piece };
  }

  revise(id, builder, plan) {
    const original = this.byId(id);
    if (!original || original.builder !== builder) return { ok: false };
    const piece = { ...original, plan: { ...original.plan, ...structuredClone(plan) }, revision: original.revision + 1 };
    this.cells.set(cellId(piece.cell), piece);
    return { ok: true, piece };
  }

  canRemove(id) {
    const piece = this.byId(id);
    if (!piece) return false;
    const above = { ...piece.cell, y: piece.cell.y + 1 };
    const ignored = new Set([id]);
    return [...neighbors(piece.cell), above, ...neighbors(above)].every((cell) => !this.at(cell) || this.supported(cell, ignored));
  }

  storagePlan(id) {
    const base = this.byId(id);
    if (!base) return [];
    const ignored = new Set([id]);
    const raised = this.pieces.filter(({ cell }) => cell.y > base.cell.y && this.supported(cell)).sort((a, b) => a.cell.y - b.cell.y);
    let size;
    do {
      size = ignored.size;
      for (const piece of raised) if (!this.supported(piece.cell, ignored)) ignored.add(piece.id);
    } while (ignored.size > size);
    return raised.filter((piece) => ignored.has(piece.id)).reverse().map((piece) => piece.id).concat(id);
  }

  removeGroup(ids) {
    const ignored = new Set(ids);
    const pieces = [...ignored].map((id) => this.byId(id)).filter(Boolean);
    if (pieces.length !== ignored.size || !this.pieces.every(({ id, cell }) =>
      ignored.has(id) || !this.supported(cell) || this.supported(cell, ignored))) return [];
    for (const { cell } of pieces) this.cells.delete(cellId(cell));
    return pieces;
  }

  remove(id) {
    if (!this.canRemove(id)) return { ok: false };
    const piece = this.byId(id);
    this.cells.delete(cellId(piece.cell));
    return { ok: true, piece };
  }

  restore(piece) {
    if (this.byId(piece.id) || !this.accepts(piece.cell)) return { ok: false };
    this.cells.set(cellId(piece.cell), structuredClone(piece));
    return { ok: true, piece: this.at(piece.cell) };
  }
}

const lessons = {
  stack: (event) => ['foundation', 'stack'].includes(event.action) && event.supported && event.seen,
  lean: (event) => event.action === 'stack' && event.supported && event.seen,
  join: (event) => ['stack', 'lean', 'join'].includes(event.action) && event.supported && event.seen,
  extend: (event) => event.action === 'extend' && event.supported && event.seen,
  revise: (event) => event.action === 'revise' && event.seen,
  study: (event) => event.action === 'study' && event.seen,
  paint: (event) => event.action === 'paint' && event.seen,
};

export function chooseFieldAction(options, experiences = []) {
  const comparison = [...options].sort((a, b) => b.score - a.score)[0];
  const ranked = options.map((option) => {
    const subject = option.subject?.id ?? option.subjectId;
    const learnedFrom = experiences.slice(-14).reverse().find((event) => lessons[option.action]?.(event) && event.quality > 0.18
      && (option.action !== 'paint' || !subject || subject === event.subjectId));
    const bonus = learnedFrom ? learnedFrom.quality * 0.23 : 0;
    return { ...option, score: option.score + bonus, bonus, learnedFrom };
  }).sort((a, b) => b.score - a.score);
  const choice = ranked[0];
  return { choice, comparison, changed: choice?.action !== comparison?.action, ranked };
}

export function planFieldPiece({ actor, action, cell, sight, previous, recentForms = [], drive = 0.5, yaw = 0, purpose = null, formWeights = {} }) {
  const signature = actor === 'mook' ? ['#e65b51', '#69d6d5', '#ffb76d'] : ['#a7df75', '#54a982', '#f3d2a0'];
  const observed = sight?.paletteHexes?.find((hex) => /^#[\da-f]{6}$/i.test(hex));
  const symmetry = sight?.symmetry ?? 0.52;
  const edges = sight?.edgeComplexity ?? 0.35;
  const width = Math.max(0.25, Math.min(1, sight?.aspectRatio ?? 0.65));
  const scores = {
    column: (1 - width) * 0.8 + (actor === 'mook' ? 0.24 : 0.11) + (1 - cell.y / 5) * 0.15,
    canopy: width * 0.38 + (sight?.topMass ?? 0.32) * 0.45 + (actor === 'mush' ? 0.2 : 0.06),
    ring: symmetry * 0.64 + edges * 0.14 + drive * 0.15,
    ribbon: width * 0.3 + (1 - symmetry) * 0.35 + edges * 0.24 + (action === 'lean' ? 0.25 : 0),
    arch: symmetry * 0.29 + width * 0.23 + (action === 'join' ? 0.48 : 0.08),
  };
  const motif = { 'Open arch study': 'arch', 'Woven screen': 'ribbon', 'Shade garden': 'canopy', 'Ribbon walk': 'ribbon' }[purpose];
  const score = (form) => scores[form] + (formWeights[form] ?? 0) + (form === motif ? 0.13 : 0)
    - recentForms.filter((oldForm) => oldForm === form).length * 0.11;
  const form = Object.keys(scores).filter((option) => option !== previous?.form).sort((a, b) => score(b) - score(a))[0];
  const profile = Array.from({ length: 8 }, (_, row) => {
    const samples = (sight?.grid8x8 ?? []).slice(row * 8, row * 8 + 8);
    const total = samples.reduce((sum, sample) => sum + (sample?.fg ?? 0), 0);
    if (total < 0.3) return null;
    const center = samples.reduce((sum, sample, index) => sum + (index - 3.5) * (sample?.fg ?? 0), 0) / total;
    return [Math.round(center * 12) / 100, Math.round(total * 8) / 100];
  });
  return { form, orientation: Math.round(yaw / (Math.PI / 4)) * Math.PI / 4,
    spread: 0.83 + width * 0.28, grain: 0.88 + edges * 0.36,
    colors: [signature[0], observed || signature[1], signature[2]], subject: sight?.label || 'Open courtyard',
    ...(profile.some(Boolean) ? { profile } : {}) };
}

export function makeFieldHandle(piece) {
  const { plan, cell } = piece;
  const [main = '#e8584f', trim = '#80d9cc', accent = '#f7b27a'] = plan.colors || [];
  const spread = plan.spread ?? 1;
  const grain = plan.grain ?? 1;
  const volume = (shape, x, y, z, sx, sy, sz, col = main) => ({
    shape, pos: [x * spread, y, z * spread], size: [sx * spread, sy, sz * spread], rot: [0, 0, 0],
    col, col2: trim, fine: 1.03 * grain, noink: true, splatScale: 0.76,
  });
  const vein = (points, col = accent, rad = 0.036) => ({
    points: points.map(([x, y, z]) => [x * spread, y, z * spread]), col, col2: trim, rad: rad * grain, noink: true,
  });
  const anchor = volume(2, 0, 0.12, 0, 0.38, 0.12, 0.37, trim);
  let solids;
  let limbs;
  if (plan.form === 'ring') {
    const hoop = { ...volume(5, 0, 0.55, 0, 0.21, 0.21, 0.18), rot: [1.57, 0, 0.28] };
    solids = [anchor, hoop, volume(0, -0.25, 0.85, 0.04, 0.16, 0.13, 0.14, accent)];
    limbs = [vein([[0.06, 0.13, 0], [-0.41, 0.45, -0.08], [-0.26, 0.83, 0.04]])];
  } else if (plan.form === 'canopy') {
    solids = [anchor, volume(3, 0, 0.55, 0, 0.49, 0.32, 0.46), volume(0, -0.3, 0.76, 0.21, 0.19, 0.15, 0.16, accent)];
    limbs = [vein([[0, 0.14, 0], [-0.21, 0.38, -0.02], [-0.3, 0.76, 0.21]]), vein([[0.1, 0.15, 0], [0.31, 0.37, 0.03], [0.43, 0.49, 0.12]], trim)];
  } else if (plan.form === 'ribbon') {
    solids = [anchor, volume(4, 0, 0.4, 0, 0.62, 0.2, 0.29), volume(0, 0.27, 0.67, 0, 0.17, 0.13, 0.17, accent)];
    limbs = [vein([[-0.57, 0.23, -0.12], [-0.23, 0.64, 0.16], [0.27, 0.68, 0], [0.53, 0.38, -0.08]])];
  } else if (plan.form === 'arch') {
    solids = [volume(2, -0.53, 0.2, 0, 0.18, 0.23, 0.22), volume(2, 0.53, 0.2, 0, 0.18, 0.23, 0.22)];
    const arch = [[-0.66, 0.12, 0], [-0.56, 0.54, 0], [-0.28, 0.81, 0], [0, 0.91, 0], [0.28, 0.81, 0], [0.56, 0.54, 0], [0.66, 0.12, 0]];
    limbs = [vein(arch, main, 0.105), vein(arch.map(([x, y, z]) => [x, y - 0.07, z + 0.17]), accent, 0.051)];
  } else {
    solids = [anchor, volume(2, 0, 0.51, 0, 0.21, 0.37, 0.21), volume(0, 0.06, 0.88, -0.03, 0.26, 0.13, 0.22, accent)];
    limbs = [vein([[0.14, 0.2, 0.1], [0.33, 0.48, 0.12], [0.17, 0.81, -0.02]]), vein([[-0.11, 0.21, 0], [-0.28, 0.57, 0.06], [-0.08, 0.87, 0.05]], trim)];
  }
  if (plan.profile) {
    const bend = ([x, y, z]) => {
      const row = Math.max(0, Math.min(7, Math.floor((1 - y) * 8)));
      const [center, mass] = plan.profile[row] ?? [0, 0.25];
      const blend = Math.max(0, Math.min(1, (y - 0.18) * 2));
      return [x * (1 + (mass - 0.25) * blend * 0.48) + center * blend, y, z + center * blend * 0.41];
    };
    solids = solids.map((part) => ({ ...part, pos: bend(part.pos) }));
    limbs = limbs.map((limb) => ({ ...limb, points: limb.points.map(bend) }));
  }
  return { id: piece.id, seed: (cell.x * 9277 + cell.z * 71413 + cell.y * 16381 + piece.revision * 97) | 0, solids, limbs };
}
