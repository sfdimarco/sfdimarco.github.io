import * as THREE from 'three';
import { CELL_WIDTH, COURSE_HEIGHT, SplatField, makeFieldHandle } from './free-build.js';
import { evaluateGeoHandleToSplats } from './geosplat.js';
import { evaluatePaintingFidelity } from './art-cortex.js';
import { sightFromFovea } from './brain-experiences.js';
import { advanceProject, BASIC_FOOD, clampUnit, foodOptions, meadowPatch, projectBias } from './meadow-life.js';
import { clearSegment, meadowRoute, reviewStructure, stockPlans } from './atelier.js';
import { STUDIO_TEMPO, StudioAttention, shouldHoldContact, thoughtDuration, toolPose, travelStatus } from './studio-flow.js';
import { STUDIO_RELEASE } from './museum-storage.js';
import { openStudioCheckpoint, StudioSaveConflict } from './studio-checkpoint.js';
import { StudioInterests, visitorForm } from './studio-interests.js';
import { openContinuityKeeper, recordingMode } from './continuity.js';
import { workActions } from './studio-cortex.js';
import { galleryWorkArea } from './gallery-studies.js';

const api = '/__rehearsal/field';
const labels = {
  foundation: 'place a foundation', extend: 'extend on the ground', stack: 'build upward',
  lean: 'cantilever one cell', join: 'join two pieces', revise: 'reshape a piece', paint: 'paint a splat study',
  study: 'inspect up close', roam: 'explore another patch of ground', eat: 'go for food',
  resume: 'return to unfinished work', rest: 'take a breather',
  collaborate: 'join a shared project', review: 'review the composition', retire: 'put a sculpture into storage',
  buy: 'buy sculpting material',
  polish: 'polish a gallery pedestal', garden: 'go back out to the meadow',
};
const timecode = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const nameOf = (id) => id === 'mook' ? 'Mook' : 'Mush';
const position = (cell) => new THREE.Vector3(cell.x * CELL_WIDTH, cell.y * COURSE_HEIGHT, cell.z * CELL_WIDTH);
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const adjacent = (cell) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => ({ x: cell.x + x, y: cell.y, z: cell.z + z }));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const canStudyArt = ({ kind }) => ['free-build', 'painting', 'exhibit', 'original-sculpture', 'visitor-image'].includes(kind);

class WalkableSplatSpace {
  constructor(museum, pieces, meadow, atelier) {
    this.museum = museum;
    this.meadow = meadow;
    this.group = new THREE.Group();
    this.group.name = 'Free-built splat additions';
    museum.scene.add(this.group);
    this.meshes = new Map();
    this.atelier = atelier;
    this.field = new SplatField({ canPlace: (cell) => this.allows(cell), pieces, capacity: meadow ? 213 : 85, uniqueIds: atelier });
    for (const piece of this.field.pieces) this.show(piece);
  }

  allows(cell) {
    const { x, z } = position(cell);
    const lowerMeadow = this.atelier && z >= -23 && z < -20.6 && x > -33.5 && x < -17.3 && Math.abs(x + 24.7) > 2;
    const plaza = z >= 12.5 && z <= 28 && Math.abs(x) >= 3.2 && Math.abs(x) <= 22;
    const eligible = plaza || (this.meadow && (meadowPatch(x, z) || lowerMeadow || this.atelier && galleryWorkArea(x, z)));
    if (!eligible) return false;
    if (cell.y === 0 && this.keepClear?.some((point) => distance(point, { x, z }) < 1.35)) return false;
    if (![[-0.62, -0.62], [-0.62, 0.62], [0.62, -0.62], [0.62, 0.62]].every(([dx, dz]) => this.museum._isWalkable(x + dx, z + dz))) return false;
    return !(this.planningObstacles ?? this.museum.getObstacles()).some((obstacle) => !obstacle.freeSplat
      && Math.hypot(x - obstacle.x, z - obstacle.z) < obstacle.r + 0.65);
  }

  show(piece) {
    const prior = this.meshes.get(piece.id);
    if (prior) {
      this.group.remove(prior.mesh.pointsMesh);
      prior.mesh.geometry.dispose();
      prior.mesh.material.dispose();
    }
    const slot = position(piece.cell);
    const mesh = evaluateGeoHandleToSplats(makeFieldHandle(piece), { ...this.museum.splatParams, density: 1150, splatSize: 0.077, inkEdge: 0.12 });
    mesh.pointsMesh.position.copy(slot);
    mesh.pointsMesh.rotation.y = piece.plan.orientation || 0;
    this.group.add(mesh.pointsMesh);
    this.meshes.set(piece.id, { mesh });
    if (piece.cell.y === 0 && !prior) this.museum.decorObstacles.push({ x: slot.x, z: slot.z, r: 0.51, freeSplat: true, pieceId: piece.id });

    this.refreshSubjects();
    return mesh.splatCount;
  }

  refreshSubjects() {
    this.museum.freeSplatSubjects = this.field.pieces.map((part) => {
      const pos = position(part.cell);
      const label = `${nameOf(part.builder)}’s ${part.plan.form}`;
      return { id: `field:${part.id}`, name: label, kind: 'free-build', pos, centerY: pos.y + 0.49, height: 1.05, radius: 0.53,
        material: this.meshes.get(part.id)?.mesh.material, galleryId: galleryWorkArea(pos.x, pos.z) ?? (meadowPatch(pos.x, pos.z) ? 'meadow' : 'courtyard'),
        synCode: part.builder === 'mook' ? 6 : 4 };
    });
  }

  storeGroup(ids) {
    const pieces = this.field.removeGroup(ids);
    for (const { id } of pieces) {
      const { mesh } = this.meshes.get(id);
      this.group.remove(mesh.pointsMesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
      this.meshes.delete(id);
      const obstacle = this.museum.decorObstacles.findIndex((item) => item.pieceId === id);
      if (obstacle >= 0) this.museum.decorObstacles.splice(obstacle, 1);
    }
    if (pieces.length) this.refreshSubjects();
    return pieces;
  }

  standsNear(target, actorPosition, radius = 2.3) {
    const preferred = Math.atan2(actorPosition.z - target.z, actorPosition.x - target.x);
    const obstacles = this.planningObstacles ?? this.museum.getObstacles();
    return [0, 0.8, -0.8, 1.55, -1.55, Math.PI].map((offset) => {
      const angle = preferred + offset;
      return new THREE.Vector3(target.x + Math.cos(angle) * radius, 0.04, target.z + Math.sin(angle) * radius);
    }).filter((p) => this.museum._isWalkable(p.x, p.z) && !obstacles.some((o) => distance(p, o) < o.r + 0.48));
  }

  standNear(target, actorPosition) {
    return this.standsNear(target, actorPosition)[0];
  }

  routeChecker(ignored = new Set()) {
    const obstacles = this.planningObstacles ?? this.museum.getObstacles();
    if (!this.atelier) return (x, z) => this.museum._isWalkable(x, z)
      && !obstacles.some((item) => Math.hypot(x - item.x, z - item.z) < item.r + 0.48);
    const cells = new Map();
    const index = (value) => Math.floor(value / 2);
    for (const obstacle of obstacles) {
      if (ignored.has(obstacle.pieceId)) continue;
      const radius = obstacle.r + 0.48;
      for (let x = index(obstacle.x - radius); x <= index(obstacle.x + radius); x++) {
        for (let z = index(obstacle.z - radius); z <= index(obstacle.z + radius); z++) {
          const key = `${x}/${z}`;
          if (!cells.has(key)) cells.set(key, []);
          cells.get(key).push(obstacle);
        }
      }
    }
    return (x, z) => this.museum._isWalkable(x, z)
      && !(cells.get(`${index(x)}/${index(z)}`) ?? []).some((item) => Math.hypot(x - item.x, z - item.z) < item.r + 0.48);
  }

  findExit(here, clear) {
    for (const radius of [2.35, 3.45]) {
      for (let index = 0; index < 12; index++) {
        const angle = index * Math.PI / 6;
        const end = { x: here.x + Math.cos(angle) * radius, z: here.z + Math.sin(angle) * radius };
        if (clear(end.x, end.z) && clearSegment(here, end, clear)) return end;
      }
    }
    return null;
  }

  preservesExit(cell, actors) {
    if (cell.y !== 0) return true;
    const point = position(cell);
    const near = actors.filter((actor) => distance(actor.group.position, point) < 3.4);
    if (!near.length) return true;
    const clear = this.routeChecker();
    const placed = (x, z) => clear(x, z) && distance({ x, z }, point) >= 0.99;
    return near.every(({ group }) => !this.findExit(group.position, clear) || this.findExit(group.position, placed));
  }

  clearancePlan(here, active) {
    if (this.findExit(here, this.routeChecker())) return null;
    const nearby = this.field.pieces.filter((piece) => piece.cell.y === 0 && distance(here, position(piece.cell)) < 2.5)
      .sort((a, b) => Number(active.has(a.id)) - Number(active.has(b.id))
        || distance(here, position(a.cell)) - distance(here, position(b.cell))).slice(0, 6);
    const checks = nearby.map((piece) => this.field.storagePlan(piece.id));
    for (let i = 0; i < nearby.length; i++) {
      const group = checks[i];
      if (group.length && this.findExit(here, this.routeChecker(new Set(group)))) return { remove: group, base: nearby[i] };
    }
    for (let i = 0; i < nearby.length; i++) {
      for (let j = i + 1; j < nearby.length; j++) {
        const combined = new Set([...checks[i], ...checks[j]]);
        const remove = [...combined].sort((a, b) => this.field.byId(b).cell.y - this.field.byId(a).cell.y);
        if (this.findExit(here, this.routeChecker(combined))) return { remove, base: nearby[i] };
      }
    }
    return null;
  }

  nearbyGround(actor) {
    const { group, currentYaw } = actor;
    const here = group.position;
    const x = Math.round(here.x / CELL_WIDTH);
    const z = Math.round(here.z / CELL_WIDTH);
    const gallery = this.atelier && Math.abs(here.z) < 7.5 ? this.museum._getZoneId(here.x, here.z) : null;
    const depth = gallery?.startsWith('gallery-') ? 7 : 4;
    const candidates = [];
    for (let dx = -4; dx <= 4; dx++) {
      for (let dz = -depth; dz <= depth; dz++) {
        const cell = { x: x + dx, y: 0, z: z + dz };
        const p = position(cell);
        const d = distance(p, here);
        const ownGalleryBay = gallery && galleryWorkArea(p.x, p.z) === gallery;
        if (d < 2.2 || d > (ownGalleryBay ? 10.2 : 6.2) || !this.field.accepts(cell)) continue;
        const ahead = ((p.x - here.x) * Math.sin(currentYaw) + (p.z - here.z) * Math.cos(currentYaw)) / d;
        candidates.push({ cell, score: ahead * 0.42 - Math.abs(3.4 - d) * 0.39 });
      }
    }
    return candidates.sort((a, b) => b.score - a.score).map(({ cell }) => cell);
  }
}

function prepareActions(space, state, retinal, actor) {
  const here = actor.group.position;
  const candidates = [];
  const seen = retinal?.foveaSubject;
  const local = space.field.pieces.filter((piece) => distance(position(piece.cell), here) < 7.2);
  const visible = new Set([seen?.id, ...(retinal?.visibleRoomItems || []).map((item) => item.id)]);
  const options = local.filter((piece) => piece.builder === state.id || visible.has(`field:${piece.id}`));
  const memory = readFieldMemory(state);
  const motors = actor.headBrain.getBodyMotorState();
  const repeated = (action) => memory.slice(-4).filter((entry) => entry.action === action).length * 0.13;
  const add = (action, score, cell, subject = null, piece = null, orientation = null) => {
    const point = cell ? position(cell) : subject?.position ? new THREE.Vector3().fromArray(subject.position) : null;
    const stand = point && space.standNear(point, here);
    if (stand) candidates.push({ action, score: score - repeated(action), cell, point, stand, subject, piece, orientation });
  };
  const ground = space.nearbyGround(actor);
  for (const [index, cell] of ground.slice(0, 3).entries()) {
    const inGalleryBay = galleryWorkArea(cell.x * CELL_WIDTH, cell.z * CELL_WIDTH);
    add('foundation', (options.length ? 0.68 : 0.88) + (inGalleryBay ? 0.075 : 0) - index * 0.037, cell);
  }
  if (ground[0] && !options.length) add('roam', 0.54, ground[0]);
  const shapes = new Set();
  for (const piece of options) {
    const { cell } = piece;
    const reacts = visible.has(`field:${piece.id}`) ? 0.035 : 0;
    const distanceCost = Math.max(0, distance(position(cell), here) - 2.7) * 0.018;
    const touch = (action, score, location, orientation = null) => {
      const key = `${action}:${location.x}/${location.y}/${location.z}`;
      if (shapes.has(key) || !space.field.accepts(location)) return;
      shapes.add(key);
      const project = state.day?.project;
      const belongs = project && !project.done && distance(position(project.anchor), position(location)) <= 5.1;
      add(action, score + reacts - distanceCost + (belongs ? 0.045 + projectBias(project, action) : 0), location, null, piece, orientation);
    };
    touch('stack', 0.64 + (motors.rightHandDrive ?? motors.tacticalFocus ?? 0.5) * 0.065, { ...cell, y: cell.y + 1 });
    const sameLevel = adjacent(cell);
    const grow = cell.y === 0 ? 'extend' : 'lean';
    for (const next of sameLevel) {
      touch(grow, grow === 'extend' ? 0.73 : 0.62, next);
      const far = space.field.at({ x: next.x * 2 - cell.x, y: cell.y, z: next.z * 2 - cell.z });
      if (far) touch('join', 0.76, next, cell.x === far.cell.x ? Math.PI / 2 : 0);
    }
  }
  const focusPiece = options.find((piece) => `field:${piece.id}` === seen?.id);
  const mine = focusPiece?.builder === state.id;
  if (mine && local.length > 2) add('revise', 0.66 + (seen.edgeComplexity ?? 0) * 0.11, focusPiece.cell, seen, focusPiece);
  if (seen?.position && seen.kind !== 'companion' && seen.kind !== 'visitor') {
    const unfamiliar = !mine && !memory.some((entry) => entry.action === 'study' && entry.subjectId === seen.id && entry.seen);
    add('study', 0.55 + (seen.retinaPct < 23 ? 0.07 : 0) + (unfamiliar ? 0.15 : 0), null, seen, focusPiece);
  }
  if (state.id === 'mook' || space.atelier) {
    const references = [];
    if (!retinal?.heldAttention && seen && canStudyArt(seen) && seen.retinaPct >= 2) references.push(seen);
    for (const item of (retinal?.visibleRoomItems ?? []).filter(canStudyArt)) {
      if (item.id === seen?.id || references.length >= 3) continue;
      const sample = state.eye.observeVisibleSubject(item.id, 0, true);
      if (sample) references.push(sample);
    }
    for (const reference of references) {
      const point = new THREE.Vector3().fromArray(reference.focusPosition ?? reference.position);
      const stand = distance(here, point) < 1.65 ? space.standNear(point, here) : here.clone();
      if (!stand) continue;
      const readyView = reference.id === seen?.id ? 0.07 : 0;
      candidates.push({ action: 'paint', point, stand, subject: reference,
        piece: reference.id.startsWith('field:') ? space.field.byId(reference.id.slice(6)) : null,
        score: 0.66 + (reference.edgeComplexity ?? 0) * 0.25 + readyView });
    }
  }
  return candidates;
}

function newDay(id, saved) {
  return { hunger: id === 'mook' ? 0.38 : 0.31, project: null, meals: 0, ...saved };
}

function addPantry(museum, point, materials = false) {
  const group = new THREE.Group();
  group.position.copy(point);
  const box = (size, color, at) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshStandardMaterial({ color, roughness: 0.84 }));
    mesh.position.set(...at);
    group.add(mesh);
    return mesh;
  };
  box([1.46, 0.14, 0.76], '#b87f52', [0, 0.72, 0]);
  for (const x of [-0.53, 0.53]) box([0.14, 0.68, 0.57], '#684838', [x, 0.34, 0]);
  if (materials) {
    for (const [x, y, color] of [[-0.42, 0.91, '#e3d2a7'], [0, 0.96, '#d98764'], [0.42, 0.87, '#8ea965']]) box([0.26, 0.22, 0.26], color, [x, y, 0]);
    box([1.4, 0.12, 0.11], '#5c4136', [0, 0.66, 0.34]);
  } else {
    box([0.52, 0.08, 0.38], '#fff0cf', [-0.32, 0.83, 0]);
    box([0.29, 0.09, 0.25], '#df7b91', [-0.32, 0.91, 0]);
    box([0.18, 0.2, 0.18], '#66a98e', [0.36, 0.91, 0.04]);
  }
  group.name = materials ? 'Meadow materials counter' : 'Meadow tea and toast table';
  museum.scene.add(group);
  museum.decorObstacles.push({ x: point.x, z: point.z, r: 0.77 });
  museum.rehearsalSubjects = [...(museum.rehearsalSubjects ?? []), {
    id: materials ? 'meadow-materials' : 'meadow-pantry', name: group.name, kind: 'prop', pos: point.clone(), centerY: 0.7, height: 1.05, radius: 0.7, galleryId: 'meadow',
  }];
}

function readFieldMemory({ actor }) {
  return actor.headBrain.experiences.log.entries.filter((record) => record.visual?.courtyard)
    .map((record) => ({ ...record.visual.courtyard, id: record.id, quality: record.outcome }));
}

function rememberFieldOutcome(state, result, sight = null) {
  state.cortex.learnResult(result, sight);
}

export async function openFieldRehearsal({ museum, curator, mook, mush, vision, mushVision, life, brain, meadow = false, atelier = false,
  flow = false, continuity = false, livingRelease = false, onPauseChange = null }) {
  const panel = document.getElementById('field-rehearsal');
  panel.hidden = false;
  const status = panel.querySelector('[data-field-status]');
  const totals = panel.querySelector('[data-field-totals]');
  const traceList = panel.querySelector('[data-field-trace]');
  const learningList = panel.querySelector('[data-field-learning]');
  const interestList = panel.querySelector('[data-field-interests]');
  const pauseButton = panel.querySelector('[data-field-pause]');
  status.textContent = 'Opening the local courtyard…';
  let saved = null;
  let browserCheckpoint = null;
  let keeper = null;
  const importedIds = new Set();
  const compound = continuity || livingRelease;
  try {
    if (continuity) {
      keeper = await openContinuityKeeper();
      if (!keeper) {
        location.replace('/museum/watch/');
        return null;
      }
    }
    if (STUDIO_RELEASE || livingRelease) {
      browserCheckpoint = await openStudioCheckpoint();
      saved = await browserCheckpoint.read();
      if (livingRelease && !saved) {
        const published = await fetch('./watch/checkpoint.json', { signal: AbortSignal.timeout(3500) }).catch(() => null);
        if (published?.ok) {
          const world = await published.json().catch(() => null);
          if (world?.version === 1 && Array.isArray(world.field?.pieces)) {
            const { ledger, vitals, ...collection } = world.field;
            saved = collection;
          }
        }
      }
      if (saved?.artMastery) {
        if (livingRelease) mook.headBrain.mergePersistentCognitiveState({ artMastery: saved.artMastery });
        else mook.headBrain.state.artMastery = structuredClone(saved.artMastery);
      }
    } else {
      const fallback = await fetch(api, { cache: 'no-store' });
      if (!fallback.ok) throw new Error(`Courtyard storage returned ${fallback.status}`);
      saved = await fallback.json();
      const prior = await fetch('/__rehearsal/experiences', { cache: 'no-store' });
      if (prior.ok) {
        const records = await prior.json();
        if (continuity) for (const entry of records) importedIds.add(entry.id);
        for (const actor of [mook, mush]) {
          actor.headBrain.experiences.log.merge(records);
          actor.headBrain.experiences.save();
        }
        const lastArt = [...records].reverse().find((event) => event.actor === 'mook' && event.learning);
        const artMastery = saved?.artMastery ?? (saved ? null : lastArt?.learning);
        if (artMastery) mook.headBrain.state.artMastery = structuredClone(artMastery);
      }
    }
  } catch (error) {
    status.textContent = error.message;
    keeper?.renew(true, true).catch(() => {});
    return null;
  }
  if (continuity && saved?.continuity) {
    mook.headBrain.mergePersistentCognitiveState(saved.continuity.mook);
    mush.headBrain.mergePersistentState(saved.continuity.mush);
  }
  const connections = saved?.continuity?.connections ?? [];
  const recalledIds = new Set(connections.flatMap(({ sources }) => sources));

  const space = new WalkableSplatSpace(museum, saved?.pieces ?? [], meadow, atelier);
  const pantry = meadow ? new THREE.Vector3(-24.35, 0, -19.4) : null;
  const counter = atelier ? new THREE.Vector3(-22.5, 0, -21.85) : null;
  const meadowEntrance = atelier ? new THREE.Vector3(-23.3, 0.04, -13.55) : null;
  if (atelier) space.keepClear = [
    pantry.clone().add(new THREE.Vector3(0, 0, 2.1)), pantry.clone().add(new THREE.Vector3(0.9, 0, 3.2)), meadowEntrance,
  ];
  if (atelier) museum.restorePedestalCare(saved?.atelier?.care);
  if (meadow) {
    addPantry(museum, pantry);
    const heading = panel.querySelector('h1');
    heading.textContent = compound ? 'Living museum' : STUDIO_RELEASE ? 'Meadow Studio' : flow ? 'Meadow motion rehearsal' : atelier ? 'The meadow studio' : 'A day in the meadow';
    panel.setAttribute('aria-label', heading.textContent);
    if (STUDIO_RELEASE || livingRelease) {
      const saveHint = panel.querySelector('[data-studio-save-hint]');
      saveHint.hidden = false;
      saveHint.textContent = livingRelease ? 'Your visit saves in this browser.' : 'This studio saves in this browser.';
    }
    panel.querySelector('[data-field-wide]').textContent = 'Meadow view';
    panel.querySelector('[data-field-life]').hidden = false;
    panel.querySelector('[data-field-projects]').hidden = false;
    museum.workshop.restorePointLedger(saved?.ledger);
  }
  if (atelier) addPantry(museum, counter, true);
  const displayed = new Set(museum.exportMookPaintings().map((work) => work.slotIdx));
  museum.restoreMookPaintings((saved?.paintings || []).filter((work) => continuity || !displayed.has(work.slotIdx)));
  const states = [
    { id: 'mook', actor: mook, eye: vision, spawn: meadow ? [-29.5, 0.04, -13.4] : [-3.5, 0.04, 15.8], move: (dest, focus) => mook.moveTo(dest, focus) },
    { id: 'mush', actor: mush, eye: mushVision, spawn: meadow ? [-19.2, 0.02, -14.2] : [3.5, 0.02, 15.8], move: (dest, focus) => mush.goTo(dest, focus) },
  ].map((state) => ({ ...state, cortex: state.actor.headBrain.studioCortex, day: meadow ? newDay(state.id, saved?.meadow?.[state.id]) : null,
    pending: null, next: 0, gaze: '', retinal: null, blockedUntil: new Map(), routeFrustration: 0, idleSince: null }));
  for (const state of states) if (flow) {
    const attention = new StudioAttention();
    const earlier = saved?.flow?.attention?.[state.id];
    attention.lowestGain = earlier?.minimumGain ?? 1;
    attention.graceFrames = earlier?.graceFrames ?? 0;
    state.eye.studioAttention = attention;
    state.cortex.recent = (saved?.studioChoices?.[state.id] ?? []).slice(-12);
  }
  if (meadow) life.restoreVitals(saved?.vitals);
  for (const state of states) {
    state.cortex.interests = new StudioInterests(saved?.studioInterests?.[state.id]);
    const log = state.actor.headBrain.experiences.log;
    log.merge(saved?.brainRecords?.[state.id]);
    for (const entry of saved?.actors?.[state.id] || []) rememberFieldOutcome(state, entry);
    if (state.day) {
      const stored = log.entries.findLast((entry) => entry.visual?.meadowProject);
      state.day.project = stored?.visual.meadowProject ?? state.day.project;
    }
  }
  const events = saved?.events ?? [];
  const milestones = saved?.milestones ?? events.filter((event) => event.changed).slice(0, 8);
  let changedChoices = saved?.changedChoices ?? events.filter((event) => event.changed).length;
  const firstSeconds = saved?.seconds ?? 0;
  let latestWake = saved?.studioSleep?.latestWake ?? firstSeconds;
  let bedtime = null;
  const dayStart = atelier ? saved?.atelier?.startedAt ?? firstSeconds : saved?.dayStart ?? firstSeconds;
  const dayEvents = atelier ? saved?.atelier?.events ?? [] : saved?.dayEvents ?? [];
  const stored = saved?.atelier?.stored ?? [];
  const projects = new Map((saved?.atelier?.projects ?? []).map((project) => [project.id, project]));
  const counters = saved?.atelier?.counters ?? { detours: 0, rejected: 0 };
  const flowStartedAt = saved?.flow?.startedAt ?? firstSeconds;
  const motionEvents = saved?.flow?.events ?? [];
  const transport = saved?.flow?.transport ?? { startedAt: firstSeconds, mook: {}, mush: {}, examples: [] };
  const motionClips = saved?.flow?.clips ?? {};
  const phaseText = panel.querySelector('[data-field-motion]');
  phaseText.hidden = !flow;
  const restoreButton = panel.querySelector('[data-field-restore]');
  restoreButton.hidden = !atelier;
  if (atelier) {
    for (const state of states) {
      const recent = events.filter((entry) => entry.actor === state.id && (entry.type === 'blocked' || entry.type === 'made')).slice(-7);
      state.routeFrustration = recent.filter((entry) => entry.type === 'blocked').length;
      const original = state.day.project;
      if (!original) continue;
      if (!projects.has(original.id)) {
        const { target, ...project } = original;
        projects.set(project.id, { ...project, people: [state.id], votes: {}, contributions: {}, shelves: [] });
      }
      state.day.project = projects.get(original.id);
    }
  }
  let brainDecisions = atelier ? saved?.atelier?.brainDecisions ?? 0 : saved?.brainDecisions ?? 0;
  let start = performance.now();
  let paused = false;
  let keeperExpired = false;
  let pausedAt = 0;
  let savePending = false;
  let dirty = true;
  let lastTick = 0;
  let lastMushEye = -Infinity;
  let lastFlowFrame = 0;
  let lastUi = 0;
  let followOffset = null;
  let followProbeAt = 0;
  let clip = null;
  let lastSaved = -12;
  let focus = null;
  let overview = saved?.overview;
  let completedStudy = saved?.atelier?.completedStudy;
  const sceneCapture = document.createElement('canvas');
  const clipCanvas = document.createElement('canvas');
  const watchCanvas = continuity ? document.createElement('canvas') : null;
  let framePending = false;
  let nextFrame = 0;

  function loseKeeper() {
    keeperExpired = true;
    if (!paused) pausedAt = performance.now();
    paused = true;
    pauseButton.disabled = true;
    status.textContent = 'The keeper lost its lease. Reload to resume from the last save.';
  }

  if (keeper) {
    const heartbeat = setInterval(async () => {
      try {
        if ((await keeper.renew(paused)).ok) return;
      } catch { /* The keeper pauses when the server cannot confirm ownership. */ }
      clearInterval(heartbeat);
      loseKeeper();
    }, 4000);
  }

  function sendWatchFrame(now) {
    if (!keeper || framePending || now < nextFrame) return;
    nextFrame = now + (recordingMode ? 3200 : 1100);
    const canvas = museum.renderer.domElement;
    watchCanvas.width = Math.min(720, canvas.width);
    watchCanvas.height = Math.round(watchCanvas.width * canvas.height / canvas.width);
    museum.renderer.render(museum.scene, museum.camera);
    watchCanvas.getContext('2d').drawImage(canvas, 0, 0, watchCanvas.width, watchCanvas.height);
    fetch('/__rehearsal/frame', { method: 'POST', headers: keeper.headers, body: watchCanvas.toDataURL('image/jpeg', 0.77) })
      .catch(() => {}).finally(() => { framePending = false; });
  }

  function followClearance(target, offset) {
    const sq = offset.x * offset.x + offset.z * offset.z;
    let blockers = target.z + offset.z > -8.8 ? 5 : 0;
    for (const { cell } of space.field.pieces) {
      const point = position(cell);
      const x = point.x - target.x;
      const z = point.z - target.z;
      const along = (x * offset.x + z * offset.z) / sq;
      if (along <= 0.08 || along >= 1) continue;
      const height = target.y + offset.y * along;
      if (height < point.y + 1.28 && height > point.y - 0.18
        && Math.hypot(x - offset.x * along, z - offset.z * along) < 0.83) blockers++;
    }
    return blockers;
  }

  function selectFollowOffset(target) {
    const options = [[-3.9, 4.7, -3.0], [3.8, 4.9, -3.0], [-2.9, 5.7, 2.1], [3.0, 5.7, 1.9], [-1.3, 7.6, -2.3]]
      .map((coords) => new THREE.Vector3(...coords));
    return options.map((offset, index) => ({ offset, score: followClearance(target, offset) * 4 + index * 0.28 }))
      .sort((a, b) => a.score - b.score)[0].offset;
  }

  function captureToolBeat(seconds) {
    if (!focus || motionClips[focus.id]) return;
    const { gesture, pending } = focus;
    if (!gesture || gesture.phase === 'consider') {
      clip = null;
      return;
    }
    if (gesture.phase === 'windup' && seconds - gesture.at < 0.10 && !clip) {
      clip = { actor: focus.id, action: pending?.turn.action, begin: seconds, last: -Infinity, frames: [] };
    }
    if (!clip || clip.actor !== focus.id || seconds - clip.last < 0.025) return;
    const canvas = museum.renderer.domElement;
    clipCanvas.width = Math.min(384, canvas.width);
    clipCanvas.height = Math.round(clipCanvas.width * canvas.height / canvas.width);
    clipCanvas.getContext('2d').drawImage(canvas, 0, 0, clipCanvas.width, clipCanvas.height);
    clip.frames.push({ at: Number((seconds - clip.begin).toFixed(3)), phase: gesture.phase, image: clipCanvas.toDataURL('image/jpeg', 0.76) });
    clip.last = seconds;
    if (gesture.phase === 'release' && seconds - gesture.at > gesture.duration * 0.74) {
      if (clip.frames.some((frame) => frame.phase === 'hold') && clip.frames.length >= 7) {
        motionClips[focus.id] = { action: clip.action, frames: clip.frames };
        dirty = true;
      }
      clip = null;
    }
  }

  function fieldCamera(target = null) {
    museum.cameraTransition = null;
    museum.activePreset = 'field-rehearsal';
    const anchor = target ?? (meadow ? new THREE.Vector3(-25.9, 0.5, -15.9) : new THREE.Vector3(0, 0.5, 19.6));
    museum.controls.target.copy(anchor);
    const offset = flow && target ? selectFollowOffset(target.clone().add(new THREE.Vector3(0, 0.88, 0))) : meadow
      ? target ? new THREE.Vector3(-4.9, 4.3, -5.7) : new THREE.Vector3(-8, 17, -14)
      : target ? new THREE.Vector3(4, 4.3, 6.7) : new THREE.Vector3(11, 9.8, 14.2);
    museum.camera.position.copy(anchor).add(offset);
    museum.controls.update();
  }

  for (const state of states) {
    const home = (!meadow || saved?.meadow) && saved?.positions?.[state.id] || state.spawn;
    state.actor.group.position.fromArray(home);
    state.actor.currentYaw = 0;
    state.move(state.actor.group.position.clone(), state.actor.group.position.clone().add(new THREE.Vector3(0, 0, 4)));
  }
  if (!livingRelease) fieldCamera();

  function elapsed(now = performance.now()) { return firstSeconds + ((paused ? pausedAt : now) - start) / 1000; }

  function motionRecord(state, kind, seconds, stats = {}) {
    motionEvents.push({ actor: state.id, kind, seconds: Number(seconds.toFixed(3)), ...stats });
    if (motionEvents.length > 180) motionEvents.shift();
    dirty = true;
  }

  function record(state, event, seconds) {
    const entry = { actor: state.id, seconds: Number(seconds.toFixed(2)), ...event };
    if (entry.changed) {
      changedChoices++;
      if (!milestones.some((item) => item.actor === entry.actor && item.action === entry.action && item.comparison === entry.comparison)) milestones.push(entry);
    }
    events.push(entry);
    if (entry.withoutBrain && entry.withoutBrain !== entry.action) brainDecisions++;
    if (['project', 'leave', 'meal', 'return', 'continued', 'finished', 'joined', 'shared-work', 'review', 'stored', 'bought', 'used-material', 'restored', 'polished', 'painting'].includes(entry.type)) {
      dayEvents.push(entry);
      if (dayEvents.length > 90) dayEvents.shift();
    }
    if (events.length > 320) events.shift();
    const renderedStudies = events.filter((item) => item.image);
    if (renderedStudies.length > 5) delete renderedStudies[0].image;
    dirty = true;
  }

  const describeInterest = ({ key, label }) => key.startsWith('form:') ? `${label} forms` : label;
  function installStudioDream() {
    brain.studioDream = {
      defer(moveCamera) {
        if (states.every((state) => !state.pending && !state.gesture)) return false;
        bedtime = { moveCamera: Boolean(moveCamera || bedtime?.moveCamera) };
        return true;
      },
      cancel() {
        const hadBedtime = Boolean(bedtime);
        bedtime = null;
        return hadBedtime;
      },
      sleepStage(stage, dreamVisions = null) {
        mushVision.setSleepState({ sleeping: stage !== 'awake', stage, dreamVisions });
      },
      consolidate() {
        latestWake = elapsed();
        return Object.fromEntries(states.map((state) => {
          const changes = state.cortex.interests.consolidate();
          for (const interest of changes.slice(0, 3)) {
            const origins = [...new Set(interest.evidence.map(({ source }) => ({
              made: 'work they checked', saw: 'a view they studied', partner: 'their partner’s work in their own eye', visitor: 'a visitor’s suggestion',
            })[source]))];
            record(state, { type: 'dream', interest,
              text: `replayed ${origins.join(' and ')} and developed ${interest.after > interest.before ? 'more' : 'less'} interest in ${describeInterest(interest)}.` }, elapsed());
          }
          dirty = true;
          return [state.id, changes];
        }));
      },
      dreamVision(id, replay) {
        const top = replay?.[id]?.find(({ after, before }) => after > before);
        if (!top) return null;
        const log = states.find((state) => state.id === id).actor.headBrain.experiences.log;
        const sight = log.records.get(top.evidence.find(({ source }) => source !== 'visitor')?.id)?.sight;
        return { title: describeInterest(top), seeds: [top.key], colors: sight?.paletteHexes ?? [] };
      },
      wake(replay) {
        latestWake = elapsed();
        dirty = true;
        const line = (id) => {
          const interest = replay[id]?.find(({ after, before }) => after > before);
          return interest ? `I keep thinking about ${describeInterest(interest)}. I wonder where it’ll take the next piece.`
            : 'My eyes are rested. I’m ready to see what’s out there.';
        };
        return { reply: line('mook'), mushReply: line('mush'), actionSummary: 'STUDIO DREAM', stateCode: 3, matched: true };
      },
    };
  }
  if (brain) installStudioDream();

  function row(entry) {
    const item = document.createElement('li');
    const badge = document.createElement('strong');
    const origin = flow ? flowStartedAt : dayStart;
    badge.textContent = `${timecode(meadow ? Math.max(0, entry.seconds - origin) : entry.seconds)} ${nameOf(entry.actor)}`;
    item.append(badge, document.createTextNode(` ${entry.text}`));
    return item;
  }

  function refresh(seconds) {
    const mookCount = space.field.pieces.filter((piece) => piece.builder === 'mook').length;
    const origin = flow ? flowStartedAt : dayStart;
    const trace = (meadow ? events.filter((entry) => entry.seconds >= origin) : events).slice(-9).reverse();
    if (meadow) {
      const meadowPieces = space.field.pieces.filter(({ cell }) => cell.z * CELL_WIDTH < -8).length;
      totals.textContent = `${timecode(seconds - (flow ? flowStartedAt : dayStart))} · ${meadowPieces} meadow pieces · ${atelier ? `${stored.length} safely stored · ${museum.totalRepairs} pedestals polished` : `${brainDecisions} choices changed by brain activity`}`;
      panel.querySelector('[data-field-life]').textContent = `${museum.workshop.getState().points} shared Studio Points · ${states.map((state) => {
        const stock = state.day.supply;
        return atelier && stock?.uses ? `${nameOf(state.id)} · ${stock.uses} ${stock.title}` : `${nameOf(state.id)} ${Math.round(state.day.hunger * 100)}% hungry`;
      }).join(' · ')}`;
      panel.querySelector('[data-field-day]').replaceChildren(...dayEvents.filter((entry) => entry.seconds >= origin).slice(-8).reverse().map(row));
    } else {
      totals.textContent = `${timecode(seconds)} · Mook ${mookCount} pieces · Mush ${space.field.pieces.length - mookCount} pieces · ${changedChoices} choices changed by experience`;
    }
    traceList.replaceChildren(...trace.map(row));
    const recentBrain = events.filter((entry) => (!flow || entry.seconds >= origin) && entry.withoutBrain && entry.withoutBrain !== entry.action).slice(-4).reverse();
    learningList.replaceChildren(...(meadow ? recentBrain : milestones.slice(0, 4)).map(row));
    interestList.replaceChildren(...events.filter((entry) => entry.type === 'dream' || entry.interestChange || entry.formInterest)
      .slice(-8).reverse().map(row));
    if (meadow) {
      learningList.previousElementSibling.textContent = 'Choices changed by brain activity';
      learningList.parentElement.setAttribute('aria-label', 'Choices changed by brain activity');
    }
    if (atelier) restoreButton.disabled = !stored.some((item) => space.field.accepts(item.piece.cell));
  }

  async function save(seconds) {
    if (savePending || !dirty || keeperExpired) return;
    savePending = true;
    dirty = false;
    if (!focus || continuity) {
      const canvas = museum.renderer.domElement;
      sceneCapture.width = Math.min(840, canvas.width);
      sceneCapture.height = Math.round(sceneCapture.width * canvas.height / canvas.width);
      museum.renderer.render(museum.scene, museum.camera);
      sceneCapture.getContext('2d').drawImage(canvas, 0, 0, sceneCapture.width, sceneCapture.height);
      overview = sceneCapture.toDataURL('image/jpeg', 0.82);
    }
    const value = {
      seconds: Number(seconds.toFixed(2)), pieces: space.field.pieces, events, milestones, changedChoices, overview,
      brainRecords: Object.fromEntries(states.map(({ id, actor }) => [id, actor.headBrain.experiences.log.entries
        .filter((entry) => compound || entry.visual?.meadowProject || entry.visual?.courtyard).slice(-450)])),
      paintings: museum.exportMookPaintings().slice(-12), artMastery: mook.headBrain.state.artMastery,
      positions: Object.fromEntries(states.map((state) => [state.id, state.actor.group.position.toArray()])),
      studioChoices: Object.fromEntries(states.map((state) => [state.id, state.cortex.recent])),
      studioInterests: Object.fromEntries(states.map(({ id, cortex }) => [id, cortex.interests.snapshot()])),
      studioSleep: { latestWake },
      eyes: Object.fromEntries(states.map((state) => [state.id, state.eye.eyePreviewCanvas.toDataURL('image/jpeg', 0.86)])),
    };
    if (meadow) Object.assign(value, {
      dayStart, dayEvents, brainDecisions,
      meadow: Object.fromEntries(states.map((state) => [state.id, state.day])),
      vitals: Object.fromEntries(['mookEnergy', 'mushEnergy', 'mookMood', 'mushMood'].map((key) => [key, life.getState()[key]])),
      ledger: museum.workshop.getState(),
    });
    if (atelier) value.atelier = { startedAt: dayStart, events: dayEvents, projects: [...projects.values()], stored, counters, brainDecisions,
      care: { dusty: [...museum.dustyPedestalKeys], total: museum.totalRepairs } };
    if (atelier) {
      const shared = projects.get(completedStudy?.projectId) ?? [...projects.values()].find((project) => project.done && project.people.length > 1);
      if (shared && !completedStudy?.detail) {
        const objects = shared.pieces.map((id) => space.field.byId(id)).filter(Boolean);
        if (objects.length === shared.pieces.length) {
          const center = objects.map(({ cell }) => position(cell)).reduce((sum, point) => sum.add(point), new THREE.Vector3())
            .divideScalar(objects.length).add(new THREE.Vector3(0, 0.64, 0));
          const camera = museum.camera.clone();
          camera.position.copy(center).add(new THREE.Vector3(-5.2, 4.7, -7.8));
          camera.lookAt(center);
          camera.updateMatrixWorld(true);
          const view = museum.renderer.domElement;
          sceneCapture.width = Math.min(786, view.width);
          sceneCapture.height = Math.round(sceneCapture.width * view.height / view.width);
          museum.renderer.render(museum.scene, camera);
          sceneCapture.getContext('2d').drawImage(view, 0, 0, sceneCapture.width, sceneCapture.height);
          const image = sceneCapture.toDataURL('image/jpeg', 0.85);
          const members = new Set(shared.pieces);
          const surround = [...space.meshes].filter(([id]) => !members.has(id)).map(([, entry]) => entry.mesh.pointsMesh);
          if (museum.workshop.easelGroup) surround.push(museum.workshop.easelGroup);
          const visibility = surround.map((object) => object.visible);
          try {
            for (const object of surround) object.visible = false;
            museum.renderer.render(museum.scene, camera);
            sceneCapture.getContext('2d').drawImage(view, 0, 0, sceneCapture.width, sceneCapture.height);
            completedStudy = { projectId: shared.id, image, detail: sceneCapture.toDataURL('image/jpeg', 0.87) };
          } finally {
            surround.forEach((object, i) => { object.visible = visibility[i]; });
          }
          museum.renderer.render(museum.scene, museum.camera);
        }
      }
      value.atelier.completedStudy = completedStudy;
    }
    if (flow) value.flow = { startedAt: flowStartedAt, events: motionEvents, clips: motionClips, transport,
      attention: Object.fromEntries(states.map(({ id, eye }) => [id, {
        minimumGain: eye.studioAttention.lowestGain, graceFrames: eye.studioAttention.graceFrames,
      }])) };
    if (continuity) value.continuity = {
      connections, mook: mook.headBrain.exportPersistentCognitiveState(), mush: mush.headBrain.exportPersistentState(),
    };
    if (livingRelease) value.continuity = { connections };
    try {
      if (browserCheckpoint) {
        await browserCheckpoint.write(value);
      } else {
        const response = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json', ...keeper?.headers }, body: JSON.stringify(value) });
        if (continuity && response.status === 409) return loseKeeper();
        if (!response.ok) throw new Error('Local field checkpoint failed');
      }
      status.textContent = paused ? 'Field decisions paused.' : 'Both brains are choosing their own work.';
    } catch (error) {
      status.textContent = error.message;
      if (error instanceof StudioSaveConflict) {
        pausedAt = performance.now();
        paused = true;
        pauseButton.disabled = true;
        onPauseChange?.(true);
      }
      dirty = true;
    } finally {
      savePending = false;
    }
  }

  function keepProject(state, project, seconds, sight = null) {
    state.day.project = project;
    state.actor.headBrain.experiences.log.remember({
      id: `meadow-project:${state.id}:${seconds.toFixed(2)}`, label: project.title, sight, action: 'meadow-project',
      visual: { meadowProject: project },
    });
  }

  function sendProjectUpdate(project, seconds, sight = null, observer = null) {
    projects.set(project.id, project);
    for (const state of states) {
      if (project.people.includes(state.id) && (state.day.project?.id === project.id || state.id === observer)) {
        keepProject(state, project, seconds, state.id === observer ? sight : null);
      }
    }
  }

  function atelierWork(state, pending, seconds) {
    const { pieceId, cell, form, sight } = pending;
    let old = state.day.project;
    const support = pending.turn.piece;
    const joint = support && support.builder !== state.id && [...projects.values()].find((item) =>
      !item.done && item.pieces.includes(support.id) && states.some((person) => person.id === support.builder && person.day.project?.id === item.id));
    if (joint && (!old || old.done || old.people.length < 2) && !joint.people.includes(state.id)) {
      old = { ...joint, people: [...joint.people, state.id], votes: {}, away: false };
      const affinity = readFieldMemory(state).findLast((entry) => entry.seen && entry.form === support.plan.form);
      sendProjectUpdate(old, seconds - 0.01, sight, state.id);
      record(state, { type: 'joined', projectId: old.id, pieceId: support.id, recalled: affinity?.id,
        text: `joined ${nameOf(support.builder)}’s “${old.title}” by building directly from their ${support.plan.form}.` }, seconds);
    }
    const sameWork = old && !old.done && distance(position(old.anchor), position(cell)) <= 6.15;
    const intent = sight?.symmetry > 0.65 ? 'Open arch study' : sight?.edgeComplexity > 0.44 ? 'Woven screen'
      : form === 'canopy' ? 'Shade garden' : 'Ribbon walk';
    const base = sameWork ? projects.get(old.id) ?? old : {
      id: `${state.id}-${seconds.toFixed(2)}`, title: `${intent} in ${sight?.paletteNames?.[0] ?? 'meadow light'}`,
      people: [state.id], votes: {}, contributions: {}, shelves: [], pieces: [], intent, anchor: cell, steps: 0,
    };
    if (base.pieces.includes(pieceId)) return;
    const project = { ...base, pieces: [...base.pieces, pieceId], votes: {}, away: false, updatedAt: seconds,
      steps: base.pieces.length + 1, contributions: { ...base.contributions, [state.id]: (base.contributions[state.id] ?? 0) + 1 } };
    sendProjectUpdate(project, seconds, base.pieces.length ? null : sight, state.id);
    museum.workshop.awardPoints(4, 'sculpture checked by eye');
    if (!base.pieces.length || project.people.length > 1) {
      record(state, { type: base.pieces.length ? 'shared-work' : 'project', projectId: project.id, pieceId, cell, form,
        source: sight?.label, steps: project.steps,
        text: base.pieces.length ? `added a ${form} to the shared “${project.title}” after looking at ${sight?.label ?? 'the meadow'}.`
          : `started “${project.title}” after looking at ${sight?.label ?? 'the meadow'}.` }, seconds);
    }
  }

  function projectWork(state, pending, seconds) {
    if (atelier) return atelierWork(state, pending, seconds);
    const { pieceId, cell, form, sight } = pending;
    const old = state.day.project;
    if (old && !old.done && (old.away || distance(position(old.anchor), position(cell)) > 5.1)) return;
    const aimedAt = sight?.paletteNames?.[0] ?? 'dappled light';
    const intent = sight?.symmetry > 0.62 ? 'Open arch study' : sight?.edgeComplexity > 0.38 ? 'Woven screen' : form === 'canopy' ? 'Shade garden' : 'Ribbon walk';
    const project = old && !old.done ? old : {
      id: `${state.id}-${seconds.toFixed(2)}`, title: `${intent} in ${aimedAt}`, intent, anchor: cell,
      target: state.id === 'mook' ? 7 : 8, steps: 0, pieces: [], away: false, returns: 0,
    };
    const next = advanceProject(project, { kind: 'work', pieceId });
    if (next === project) return;
    keepProject(state, next, seconds, project.steps === 0 ? sight : null);
    museum.workshop.awardPoints(3, 'meadow work checked by eye');
    if (project.steps === 0) {
      record(state, { type: 'project', projectId: next.id, title: next.title, steps: next.steps, cell, subject: sight?.label,
        text: `started “${next.title}” after looking at ${sight?.label ?? 'the meadow light'}.` }, seconds);
    } else if (project.returns && project.afterReturn) {
      record(state, { type: 'continued', projectId: next.id, title: next.title, steps: next.steps, pieceId, form,
        text: `added a ${form} to “${next.title}” after returning · ${next.steps}/${next.target} pieces.` }, seconds);
      keepProject(state, { ...next, afterReturn: false }, seconds + 0.01);
    }
    if (next.done) record(state, { type: 'finished', projectId: next.id, title: next.title, steps: next.steps,
      text: `called “${next.title}” complete after ${next.steps} connected choices.` }, seconds);
  }

  function atelierOptions(state, options, seconds) {
    const here = state.actor.group.position;
    const { project, hunger, supply } = state.day;
    const retinal = state.retinal;
    const focal = retinal?.foveaSubject?.id;
    const visible = new Set([focal, ...(retinal?.visibleRoomItems ?? []).map(({ id }) => id)]);
    const memories = readFieldMemory(state);
    const known = new Set(memories.filter((entry) => entry.seen).map((entry) => entry.subjectId));
    const collaborating = project?.people?.length > 1 && !project.done
      && states.every((person) => person.day.project?.id === project.id);
    const owned = options.map((item) => {
      if (!collaborating || !workActions.has(item.action) || !item.cell) return item;
      const withinProject = distance(position(project.anchor), position(item.cell)) <= 6.15;
      return { ...item, score: item.score + (withinProject && !project.votes[state.id] ? 0.08 : -0.07) };
    });
    const energy = life.getState()[`${state.id}Energy`];
    if (energy >= 12 && hunger < 0.87) {
      const reserved = new Set(states.filter((person) => person !== state).map((person) => person.pending?.turn.pedestal));
      const exhibits = curator.getExhibits();
      const nearbyCare = [...museum.dustyPedestalKeys].filter((key) => !reserved.has(key))
        .map((key) => ({ key, pedestal: museum.pedestals.get(key) })).filter(({ pedestal }) => pedestal)
        .sort((a, b) => distance(here, a.pedestal.inspectPosition) - distance(here, b.pedestal.inspectPosition)).slice(0, 2);
      for (const { key, pedestal } of nearbyCare) {
        const exhibit = exhibits.find(({ galleryId, pedestalIndex }) => `${galleryId}:${pedestalIndex}` === key);
        const recentCare = memories.slice(-6).some((event) => event.action === 'polish');
        owned.push({ action: 'polish', pedestal: key, title: exhibit?.name ?? `pedestal ${pedestal.pedestalIndex + 1}`,
          point: pedestal.topPosition.clone(), stand: pedestal.inspectPosition.clone(),
          score: 1.03 + Math.min(3, museum.dustyPedestalKeys.size) * 0.096
            - distance(here, pedestal.inspectPosition) * 0.009 - hunger * 0.27 - (recentCare ? 0.17 : 0) });
      }
    }
    if (here.z > -8.2 && here.z < 8.2 && distance(here, meadowEntrance) > 4.8) {
      owned.push({ action: 'garden', point: meadowEntrance.clone(), stand: meadowEntrance.clone(),
        score: 0.67 + (project && !project.done ? 0.23 : 0) });
    }
    if (energy >= 24 && hunger < 0.73 && (state.lastGalleryStudy ?? -Infinity) + 36 < seconds) {
      const seenArt = new Set(state.actor.headBrain.experiences.log.entries
        .filter((entry) => entry.visual?.reference).slice(-14).map((entry) => entry.sight?.subjectId));
      const targets = curator.getExhibits().filter(({ id, galleryId }) => !visible.has(id) && !seenArt.has(id)
        && galleryId.startsWith('gallery-') && (state.blockedUntil.get(`study:${id}`) ?? 0) <= seconds)
        .map((art) => ({ art, pedestal: museum.pedestals.get(`${art.galleryId}:${art.pedestalIndex}`) }))
        .filter(({ pedestal }) => pedestal)
        .sort((a, b) => distance(here, a.pedestal.inspectPosition) - distance(here, b.pedestal.inspectPosition)).slice(0, 2);
      for (const { art, pedestal } of targets) {
        const point = pedestal.topPosition.clone().add(new THREE.Vector3(0, 0.65, 0));
        const stand = space.standNear(point, here, 2.7);
        if (stand) owned.push({ action: 'study', stand, point, galleryVisit: true,
          subject: { id: art.id, subject: art.name, position: point.toArray(), focusPosition: point.toArray() },
          score: 0.97 - distance(here, stand) * 0.008 + state.cortex.interests.weight(`view:${art.id}`) });
      }
    }
    const addAt = (action, score, point, detail = {}) => {
      const stand = space.standNear(point, here);
      if (stand) owned.push({ action, score, point, stand, ...detail });
    };
    for (const candidate of projects.values()) {
      if (candidate.done || candidate.id === project?.id || collaborating
        || !states.some((person) => person.id !== state.id && person.day.project?.id === candidate.id)) continue;
      const observed = candidate.pieces.map((id) => space.field.byId(id)).filter(Boolean)
        .filter((piece) => distance(here, position(piece.cell)) < 11 && (visible.has(`field:${piece.id}`) || known.has(`field:${piece.id}`)));
      if (!observed.length) continue;
      const anchor = observed.find((piece) => `field:${piece.id}` === focal) ?? observed[0];
      const affinity = memories.findLast((entry) => entry.seen && entry.form === anchor.plan.form && entry.quality > 0.45);
      addAt('collaborate', 0.90 + (visible.has(`field:${anchor.id}`) ? 0.18 : 0) + (affinity ? 0.11 : 0)
        + (candidate.people.includes(state.id) ? 0.08 : 0) - hunger * 0.12,
        position(anchor.cell), { projectId: candidate.id, observedId: anchor.id, affinity });
    }
    if (project && !project.done && project.updatedAt && !project.votes[state.id]) {
      const pieces = project.pieces.map((id) => space.field.byId(id)).filter(Boolean);
      const observed = pieces.filter(({ id }) => visible.has(`field:${id}`));
      const composition = reviewStructure(pieces, {
        intent: project.intent, sight: Math.min(1, observed.length * 0.38 + (observed.some(({ id }) => focal === `field:${id}`) ? 0.24 : 0)),
        approachOpen: space.standsNear(position(project.anchor), here).length > 0,
        brain: state.actor.headBrain.getNodeActivation(state.id === 'mook' ? 'pfc' : 'spore-sense'),
      });
      const canReview = composition.ready && observed[0]
        && (project.people.length === 1 || project.people.every((id) => project.contributions[id] > 0));
      if (canReview) addAt('review', 0.65 + composition.score * 0.40 - hunger * 0.14,
        position(observed[0].cell), { projectId: project.id, composition, observedId: observed[0].id, updatedAt: project.updatedAt });
    }
    const activePieces = new Set([...projects.values()].filter((item) => !item.done || seconds - (item.completedAt ?? -Infinity) < 65)
      .flatMap((item) => item.pieces));
    if (state.routeFrustration >= 2 || state.idleSince !== null && seconds - state.idleSince > 9) {
      const recovery = space.clearancePlan(here, activePieces);
      if (recovery) owned.push({ action: 'retire', point: position(recovery.base.cell), stand: here.clone(), piece: recovery.base,
        score: 1.75, recovery, workReason: 'to reopen a walking route' });
    }
    const around = space.field.pieces.filter(({ cell }) => distance(position(cell), here) < 4.8 && cell.z * CELL_WIDTH < -8);
    for (const piece of around.filter(({ builder, id }) => builder === state.id && !activePieces.has(id))) {
      if (!space.field.canRemove(piece.id)) continue;
      const point = position(piece.cell);
      const localClutter = around.length;
      const proximity = distance(point, here);
      const score = 0.46 + Math.min(0.35, localClutter * 0.021) + Math.min(0.23, state.routeFrustration * 0.06)
        + (piece.cell.y === 0 ? 0.11 : 0.015) - proximity * 0.038;
      const detail = { piece, workReason: piece.cell.y === 0 ? 'to open walking room' : 'to clear space around the composition' };
      if (proximity <= 2.55) owned.push({ action: 'retire', score, point, stand: here.clone(), ...detail });
      else addAt('retire', score, point, detail);
    }
    const preferences = retinal?.foveaSubject?.paletteHexes ?? retinal?.swatches?.map(({ hex }) => hex) ?? [];
    const alreadyBought = dayEvents.some((entry) => entry.actor === state.id && entry.type === 'bought');
    for (const material of stockPlans(museum.workshop.getState().points, hunger, supply)) {
      const livesHere = preferences.some((hex) => hex.toLowerCase() === material.color);
      addAt('buy', 0.90 + (alreadyBought ? 0 : 0.23) + (livesHere ? 0.13 : 0) + (project && !project.done ? 0.13 : 0)
        - hunger * 0.13 - material.cost * 0.005 - distance(here, counter) * 0.012,
      counter, { material });
    }
    return owned.filter(({ action }) => (state.blockedUntil.get(action) ?? 0) <= seconds);
  }

  function chooseReachable(state, candidates, context) {
    const here = state.actor.group.position;
    const clear = space.routeChecker();
    const routeTo = (target) => meadowRoute(here, target, clear, distance(here, target) > 11 ? 7300 : 2300);
    const verifyComparison = (decision) => {
      const { choice, withoutInterests } = decision;
      if (withoutInterests && (choice.action !== withoutInterests.action || choice.subject?.id !== withoutInterests.subject?.id)
        && distance(here, withoutInterests.stand) >= 0.58 && !routeTo(withoutInterests.stand)) {
        decision.withoutInterests = null;
      }
      return decision;
    };
    let available = candidates;
    for (let attempt = 0; attempt < 9 && available.length; attempt++) {
      const decision = state.cortex.choose(available, context);
      const { choice } = decision;
      if (!choice) break;
      if (distance(here, choice.stand) < 0.58) return verifyComparison(decision);
      const targets = [choice.stand, ...space.standsNear(choice.point, here).slice(0, 4)];
      for (const target of targets) {
        const route = routeTo(target);
        if (!route) continue;
        if (route.length > 1) counters.detours++;
        return { ...verifyComparison(decision), choice: { ...choice, stand: target, route } };
      }
      counters.rejected++;
      state.routeFrustration++;
      available = available.filter((option) => distance(option.point, choice.point) > 0.1 || option.action !== choice.action);
    }
    return state.cortex.choose(available.filter(({ stand }) => distance(here, stand) < 0.58), context);
  }

  function meadowOptions(state, options, seconds) {
    const here = state.actor.group.position;
    const { project, hunger } = state.day;
    const energy = life.getState()[`${state.id}Energy`];
    const easelReserved = states.some((person) => person !== state && person.pending?.turn.action === 'paint');
    let viable = options.filter(({ action }) => (!workActions.has(action) || energy >= 7) && (action !== 'paint' || !easelReserved && energy >= 5));
    if (project && !project.done && (project.away || distance(here, position(project.anchor)) > 5.1)) {
      const point = position(project.anchor);
      const stand = space.standNear(point, here);
      const timeAway = Math.max(0, seconds - (project.leftAt ?? seconds));
      const unfinishedPull = 0.99 + project.steps * 0.03 + (project.away ? 0.13 + Math.min(0.26, timeAway * 0.008) : 0);
      if (stand) viable.push({ action: 'resume', point, stand, score: unfinishedPull - hunger * 0.31 - distance(here, stand) * 0.012 });
    }
    const offset = state.id === 'mook' ? -0.85 : 0.85;
    const stand = atelier ? space.standNear(pantry, here) : pantry.clone().add(new THREE.Vector3(offset, 0.04, 1.75));
    viable.push(...foodOptions({ here, stand, pantry, points: museum.workshop.getState().points, hunger, energy, memory: readFieldMemory(state) }));
    if (hunger >= 0.83) viable.push({ action: 'eat', food: BASIC_FOOD, carried: true, point: here.clone(),
      stand: here.clone(), score: 0.59 + Math.min(0.23, state.routeFrustration * 0.07) });
    viable.push({ action: 'rest', point: here.clone(), stand: here.clone(), score: 0.22 + (100 - energy) * 0.009 - hunger * 0.13 });
    if (atelier) viable = atelierOptions(state, viable, seconds);
    return viable.filter((item) => (state.blockedUntil.get(item.action) ?? 0) <= seconds
      && (state.blockedUntil.get(`${item.action}:${item.subject?.id}`) ?? 0) <= seconds);
  }

  function finishSmallAction(state, seconds) {
    state.pending = null;
    state.next = seconds + 1.4;
  }

  function replyAboutMeadow(message) {
    if (!meadow || typeof message !== 'string') return null;
    const question = message.trim().toLowerCase();
    const asksProject = /\b(?:what (?:are you working on|do you want to (?:make|build|do)|would you like to (?:make|build|do)|are you (?:making|building))|how(?:'s| is) (?:your|the) (?:project|work|garden|ribbon walk)|your unfinished project)\b/.test(question);
    const asksWellbeing = /\bhow (?:are you (?:doing|feeling)|do you feel)\b/.test(question);
    const asksSight = /\bwhat (?:are you looking at|do you see)\b/.test(question);
    if (!asksProject && !asksWellbeing && !asksSight) return null;
    const state = states.find(({ id }) => id === (/^mush\b|\bmush\??$/.test(question) ? 'mush' : 'mook'));
    const log = state.actor.headBrain.experiences.log;
    const recent = log.entries.findLast((entry) => entry.visual?.meadowProject);
    const project = recent?.visual.meadowProject;
    const inspiration = project && log.entries.find((entry) => entry.visual?.meadowProject?.id === project.id && entry.sight);
    const fovea = state.eye.artistSight?.foveaSubject;
    const meal = dayEvents.findLast((entry) => entry.actor === state.id && entry.type === 'meal');
    const energy = life.getState()[`${state.id}Energy`];
    const ownWords = (label) => label?.replace(state.id === 'mook' ? /^Mook[’']s / : /^Mush[’']s /, 'my ');
    const eyeLine = fovea
      ? `I’m looking at ${ownWords(fovea.subject)}${fovea.paletteNames?.length ? `. I can pick out ${fovea.paletteNames.slice(0, 2).join(' and ')}` : ''}.`
      : 'My eyes are taking in the open meadow.';
    let reply = eyeLine;
    let actionSummary = 'MEADOW · LIVE EYES';
    let conversationFocus = null;
    if (asksProject) {
      actionSummary = 'MEADOW · PROJECT MEMORY';
      if (project) {
        const progress = project.done ? `I finished “${project.title}” with ${project.steps} pieces.`
          : `I’ve got ${project.target ? `${project.steps} of ${project.target}` : project.steps} pieces in “${project.title}.”`;
        const reference = ownWords(inspiration?.sight?.label);
        const recalled = reference ? ` I started it after looking at ${reference}.` : '';
        const away = !project.done && project.away ? ' I left the pieces out there so I can find my way back.'
          : project.returns ? ` I’ve come back to it ${project.returns === 1 ? 'once' : `${project.returns} times`}.` : '';
        reply = `${progress}${recalled}${away} ${eyeLine}`;
        conversationFocus = { title: project.title, kind: 'studio-project', inspiration: reference };
      } else {
        reply = `${eyeLine} I’m still looking around for a place to start.`;
      }
    } else if (asksWellbeing) {
      actionSummary = 'MEADOW · WELLBEING';
      const appetite = state.day.hunger >= 0.65 ? 'I could do with a snack' : state.day.hunger < 0.35 ? 'I’m still feeling fed' : 'I might stop for a bite later';
      const energyLine = energy >= 70 ? 'I’ve got plenty of energy' : energy >= 36 ? 'I’m pacing myself' : 'I could use a rest';
      const snack = meal?.food === 'poptart' ? ' That strawberry Pop-Tart hit the spot.' : '';
      reply = `${appetite}. ${energyLine}.${snack} ${eyeLine}`;
    }
    return state.id === 'mook' ? { reply, actionSummary, matched: true, conversationFocus } : { mushReply: reply, actionSummary, matched: true };
  }

  function doAtelierWork(state, pending, seconds) {
    const { turn, sight } = pending;
    const { action } = turn;
    const project = projects.get(turn.projectId);
    if (action === 'retire') {
      const stillInUse = [...projects.values()].some((item) =>
        (!item.done || seconds - (item.completedAt ?? -Infinity) < 65) && item.pieces.includes(turn.piece.id));
      const ignored = new Set(turn.recovery?.remove ?? []);
      const samePlan = turn.recovery && space.findExit(state.actor.group.position, space.routeChecker(ignored));
      const ids = samePlan ? turn.recovery.remove : !turn.recovery && turn.piece.builder === state.id && !stillInUse ? [turn.piece.id] : [];
      for (const piece of space.storeGroup(ids)) {
        stored.push({ piece, actor: state.id, at: seconds, reason: turn.workReason, access: Boolean(samePlan) });
        if (samePlan) for (const project of projects.values()) {
          if (!project.done && project.pieces.includes(piece.id)) sendProjectUpdate({ ...project, votes: {} }, seconds);
        }
        state.routeFrustration = Math.max(0, state.routeFrustration - 1);
        museum.workshop.awardPoints(2, 'stored sculpture with its original design');
        state.actor.headBrain.experiences.log.remember({ id: `atelier-storage:${piece.id}:${seconds.toFixed(2)}`, label: piece.plan.form,
          action: 'atelier-storage', sight, note: turn.workReason, visual: { atelierStorage: piece.id } });
        record(state, { type: 'stored', pieceId: piece.id, cell: piece.cell, form: piece.plan.form,
          text: `put a ${piece.plan.form} into storage ${turn.workReason}. Its design is saved.` }, seconds);
      }
    } else if (action === 'buy') {
      const item = turn.material;
      const before = museum.workshop.getState().points;
      const stillOffered = stockPlans(before, state.day.hunger, state.day.supply).some(({ id }) => id === item.id);
      if (stillOffered && museum.workshop.spendPoints(item.cost).ok) {
        state.day.supply = { ...item, purchasedUses: item.uses };
        record(state, { type: 'bought', cost: item.cost, material: item.id, pointsBefore: before, pointsAfter: before - item.cost,
          text: `spent ${item.cost} Studio Points on ${item.title} for ${item.uses} sculptures.` }, seconds);
      }
    } else if (action === 'polish' && museum.dustyPedestalKeys.has(turn.pedestal)) {
      const before = museum.getMuseumOpsStatus(curator, life, museum.workshop);
      if (life.spendEnergy(state.id, 6).ok) {
        if (state.id === 'mook') state.actor.startFixing(1.45);
        else state.actor.celebrate(0.55);
        museum.fixPedestal(turn.pedestal);
        const after = museum.getMuseumOpsStatus(curator, life, museum.workshop);
        museum.workshop.awardPoints(7, 'museum pedestal polish');
        rememberFieldOutcome(state, { id: `${state.id}-polish-${seconds.toFixed(2)}`, action: 'polish',
          subjectId: turn.pedestal, quality: Number(after.dustyCount < before.dustyCount), seen: true }, sight);
        record(state, { type: 'polished', pedestal: turn.pedestal, buildingHealthBefore: before.museumHealth,
          buildingHealthAfter: after.museumHealth, dustyBefore: before.dustyCount, dustyAfter: after.dustyCount,
          text: `polished ${turn.title}. Dusty pedestals ${before.dustyCount} → ${after.dustyCount} · +7 Studio Points.` }, seconds);
      }
    } else if (action === 'collaborate' && project && !project.done
      && states.some((person) => person.id !== state.id && person.day.project?.id === project.id)) {
      const wasMember = project.people.includes(state.id);
      const joined = { ...project, people: wasMember ? project.people : [...project.people, state.id], votes: {}, away: false };
      sendProjectUpdate(joined, seconds, sight, state.id);
      record(state, { type: 'joined', projectId: project.id, pieceId: turn.observedId, recalled: turn.affinity?.id,
        text: `${wasMember ? 'returned to the shared' : `joined ${nameOf(project.people[0])}’s`} “${project.title}” after spotting its ${space.field.byId(turn.observedId)?.plan.form ?? 'shape'}${turn.affinity ? ' and recalling a form they had built before' : ''}.` }, seconds);
    } else if (action === 'review' && project && !project.done && project.updatedAt === turn.updatedAt) {
      const votes = { ...project.votes, [state.id]: turn.composition };
      const done = project.people.every((id) => votes[id]);
      sendProjectUpdate({ ...project, votes, done, completedAt: done ? seconds : null }, seconds);
      record(state, { type: 'review', projectId: project.id, composition: turn.composition, pieceId: turn.observedId,
        text: `judged “${project.title}” ready from the shape, variety and clear approach.` }, seconds);
      if (done) record(state, { type: 'finished', projectId: project.id, people: project.people, votes, pieces: project.steps,
        text: `${project.people.length > 1 ? 'finished “' : 'called “'}${project.title}”${project.people.length > 1 ? ' together after both reviews.' : ' finished after looking it over.'}` }, seconds);
    }
    finishSmallAction(state, seconds);
  }

  function doMeadowLife(state, pending, seconds) {
    const { action, food } = pending.turn;
    const project = state.day.project;
    if (action === 'eat') {
      if (state.id === 'mook' && pending.phase !== 'meal') {
        pending.phase = 'meal';
        state.actor.startEating(food.id);
        return;
      }
      const energy = life.getState()[`${state.id}Energy`];
      const before = museum.workshop.getState().points;
      const paid = food.cost === 0 ? { ok: true, points: before } : museum.workshop.spendPoints(food.cost);
      if (!paid.ok) {
        record(state, { type: 'blocked', text: `looked at the menu and saved their points.` }, seconds);
        return finishSmallAction(state, seconds);
      }
      if (project && !project.done && !project.away && distance(state.actor.group.position, position(project.anchor)) > 2.8) {
        keepProject(state, { ...advanceProject(project, { kind: 'leave' }), leftAt: seconds }, seconds);
        record(state, { type: 'leave', projectId: project.id, title: project.title, steps: project.steps,
          text: `left “${project.title}” with ${project.steps} pieces in place for a food break.` }, seconds);
      }
      const hunger = state.day.hunger;
      state.day.hunger = clampUnit(hunger - food.full);
      state.day.meals++;
      life.restoreEnergy(state.id, food.energy);
      life.adjustMood(state.id, food.comfort, food.label);
      const afterEnergy = life.getState()[`${state.id}Energy`];
      state.actor.headBrain.fireNode(state.id === 'mook' ? 'amygdala' : 'first-mate', 1.15);
      rememberFieldOutcome(state, { id: `${state.id}-meal-${seconds.toFixed(2)}`, action: 'eat', subjectId: food.id,
        seen: state.eye.artistSight?.foveaSubject?.id === 'meadow-pantry', quality: clampUnit((hunger - state.day.hunger) + (afterEnergy - energy) / 100) },
      sightFromFovea(state.eye.artistSight?.foveaSubject));
      record(state, { type: 'meal', food: food.id, cost: food.cost, pointsBefore: before, pointsAfter: paid.points,
        energyBefore: energy, energyAfter: afterEnergy,
        text: food.cost ? `spent ${food.cost} points on ${food.label} · ${before} → ${paid.points} points, ${energy} → ${afterEnergy} energy.`
          : `had basic bread and water${pending.turn.carried ? ' from the packed provisions' : ' at the food table'} · ${energy} → ${afterEnergy} energy.` }, seconds);
    } else if (action === 'resume' && project && !project.done) {
      const restored = { ...advanceProject(project, { kind: 'return' }), afterReturn: true };
      keepProject(state, restored, seconds);
      record(state, { type: 'return', projectId: project.id, title: project.title, steps: project.steps,
        text: `found their way back to “${project.title}” · ${project.steps} pieces still in place.` }, seconds);
    } else if (action === 'rest') {
      life.restoreEnergy(state.id, 8);
      life.adjustMood(state.id, 2, 'Breathing in the meadow');
      state.blockedUntil.set('rest', seconds + 8);
    }
    finishSmallAction(state, seconds);
  }

  function beginAction(state, decision, seconds) {
    const { choice, comparison, changed, withoutBrain, withoutInterests } = decision;
    const decisionId = `${state.id}:${seconds.toFixed(3)}`;
    if (choice.action === 'rest') state.idleSince ??= seconds;
    else if (choice.action !== 'eat') state.idleSince = null;
    const focusPoint = choice.point.clone();
    focusPoint.y += 0.48;
    const seen = state.retinal?.foveaSubject;
    const source = choice.subject?.subject ?? seen?.subject ?? (meadow ? 'the meadow' : 'open courtyard');
    const explanation = changed ? ` An earlier choice to ${labels[choice.learnedFrom.action]} raised this above the option to ${labels[comparison.action]}.` : '';
    const neuralChange = withoutBrain && withoutBrain.action !== choice.action
      ? ` Without the sampled brain activity, the same options favored “${labels[withoutBrain.action]}.”` : '';
    const interestChange = withoutInterests && (choice.action !== withoutInterests.action || choice.subject?.id !== withoutInterests.subject?.id)
      ? { action: withoutInterests.action, view: withoutInterests.subject?.subject, score: withoutInterests.score, applied: choice.interest ?? null }
      : null;
    const interestLine = interestChange ? ` The dream tipped the choice away from ${interestChange.view ?? labels[interestChange.action]}.` : '';
    record(state, { type: 'choice', action: choice.action, comparison: comparison.action, changed, seen: source, decisionId,
      evidence: choice.learnedFrom?.id ?? null, baseline: Number(comparison.score.toFixed(3)), score: Number(choice.score.toFixed(3)),
      withoutBrain: withoutBrain?.action, brain: choice.brain?.readings, projectId: state.day?.project?.id,
      waypoints: choice.route?.length, interestChange,
      text: `chose to ${labels[choice.action]} while looking at ${source}.${explanation}${neuralChange}${interestLine}` }, seconds);
    state.cortex.commit(choice, seconds);
    const scene = state.retinal;
    const sight = sightFromFovea(seen) ?? (meadow && scene?.capturedAt ? {
      subjectId: 'meadow-light', label: 'the meadow light', room: 'meadow', lightMood: scene.lightMood,
      paletteHexes: scene.swatches.map(({ hex }) => hex), paletteNames: scene.swatches.map(({ name }) => name),
      edgeComplexity: scene.edgeEnergy, grid8x8: scene.sceneGrid8x8,
    } : null);
    const pending = { turn: choice, focusPoint, before: seen, sight, decisionAt: seconds,
      decisionId, lesson: choice.learnedFrom?.id };
    if (choice.galleryVisit) state.lastGalleryStudy = seconds;
    state.pending = pending;
    if (flow) {
      const gap = decision.ranked.length > 1 ? choice.score - decision.ranked[1].score : 1;
      const duration = thoughtDuration(state.id, gap);
      const medium = choice.action === 'paint' ? 'paint' : workActions.has(choice.action) ? 'sculpt' : 'observe';
      state.actor.lookAt?.(focusPoint);
      if (state.id === 'mush' && distance(state.actor.group.position, focusPoint) > 0.4) state.actor.activityLook = focusPoint;
      Object.assign(pending, { phase: 'consider', readyAt: seconds + duration, medium });
      state.gesture = { phase: 'consider', medium, at: seconds, duration };
      motionRecord(state, 'consider', seconds, { action: choice.action, plannedMs: Math.round(duration * 1000),
        attentionHeld: Boolean(scene?.heldAttention), focusPenalty: choice.attentionPenalty || 0 });
    } else {
      startTravel(state, pending, seconds);
    }
  }

  function startTravel(state, pending, seconds) {
    const { turn, focusPoint } = pending;
    moveOnRoute(state, turn.stand, focusPoint, turn.route);
    Object.assign(pending, { phase: 'travel', launched: seconds, deadline: seconds + (atelier ? 19 : meadow ? 16 : 8.5) });
    if (flow) {
      pending.progress = { remaining: routeRemaining(state, turn.stand), at: seconds, reroutes: 0 };
      countTravel(state, 'departed');
      state.gesture = null;
      motionRecord(state, 'commit', seconds, { action: turn.action, measuredMs: Math.round((seconds - pending.decisionAt) * 1000) });
    }
  }

  function moveOnRoute(state, stand, focusPoint, route) {
    const pathBuilder = state.actor.pathBuilder;
    if (route) state.actor.pathBuilder = (_fx, _fz, _tx, _tz, y) => route.map(({ x, z }) => new THREE.Vector3(x, y, z));
    try { state.move(stand, focusPoint); } finally { state.actor.pathBuilder = pathBuilder; }
  }

  function routeRemaining(state, stand) {
    const path = state.id === 'mook' ? state.actor.waypoints : state.actor.activityWaypoints;
    let point = state.actor.group.position;
    let remaining = 0;
    for (const next of path ?? []) {
      remaining += distance(point, next);
      point = next;
    }
    return remaining + distance(point, stand);
  }

  function countTravel(state, action) {
    transport[state.id][action] = (transport[state.id][action] ?? 0) + 1;
    dirty = true;
  }

  function recordReroute(state, pending, seconds, result) {
    transport.examples.push({ actor: state.id, at: Number(seconds.toFixed(2)), action: pending.turn.action, result,
      elapsed: Number((seconds - pending.launched).toFixed(2)) });
    if (transport.examples.length > 35) transport.examples.shift();
    countTravel(state, result);
  }

  function rerouteTravel(state, pending, seconds) {
    const from = state.actor.group.position;
    const clear = space.routeChecker();
    const partner = states.find((other) => other !== state).actor.group.position;
    const awayFromPartner = (x, z) => clear(x, z) && (distance(from, partner) < 0.82 || distance({ x, z }, partner) > 0.82);
    const alternatives = space.standsNear(pending.turn.point, from);
    alternatives.sort((a, b) => Number(distance(a, pending.turn.stand) < 0.66) - Number(distance(b, pending.turn.stand) < 0.66));
    for (const stand of alternatives) {
      const route = meadowRoute(from, stand, awayFromPartner, distance(from, stand) > 11 ? 7300 : 2300);
      if (!route) continue;
      pending.turn = { ...pending.turn, route, stand };
      moveOnRoute(state, stand, pending.focusPoint, route);
      pending.progress = { remaining: routeRemaining(state, stand), at: seconds, reroutes: 1 };
      recordReroute(state, pending, seconds, 'rerouted');
      return true;
    }
    return false;
  }

  function handleTravel(state, pending, seconds) {
    const { actor } = state;
    const stillWalking = (state.id === 'mook' ? actor.waypoints : actor.activityWaypoints)?.length > 0;
    const tolerance = flow && stillWalking ? 0.48 : 0.65;
    if (distance(actor.group.position, pending.turn.stand) < tolerance) {
      if (flow && pending.progress.reroutes) recordReroute(state, pending, seconds, 'arrivedAfterReroute');
      if (flow) countTravel(state, 'arrived');
      if (pending.turn.action !== 'rest') state.routeFrustration = Math.max(0, state.routeFrustration - 1);
      if (atelier && pending.turn.route?.length > 1) counters.arrivedViaDetour = (counters.arrivedViaDetour ?? 0) + 1;
      if (pending.turn.action === 'paint' || pending.turn.action === 'study' || workActions.has(pending.turn.action)) {
        const reference = pending.turn.subject ?? pending.before;
        if (reference?.position && (pending.turn.subject || distance(actor.group.position, new THREE.Vector3().fromArray(reference.position)) < 8)) {
          const target = new THREE.Vector3().fromArray(reference.focusPosition ?? reference.position);
          if (!reference.focusPosition) target.y += 0.52;
          state.eye.artistFocus = target;
          actor.lookAt?.(state.eye.artistFocus);
          if (state.id === 'mush') actor.activityLook = state.eye.artistFocus;
        }
        (state.id === 'mook' ? actor.waypoints : actor.activityWaypoints).length = 0;
        Object.assign(pending, { phase: 'observe', afterFrame: state.eye.artistSight?.capturedAt ?? 0, observeUntil: seconds + 4.4 });
        return;
      }
      if (!flow || pending.medium === 'observe') {
        doWork(state, pending, seconds);
        return;
      }
      if (state.id === 'mook') actor.waypoints.length = 0;
      else actor.activityWaypoints.length = 0;
      const duration = STUDIO_TEMPO[state.id].windup;
      if (state.id === 'mook') {
        if (pending.medium === 'paint') actor.startEaselPainting(pending.before?.paletteHexes?.[0], duration + 0.6);
        else actor.startSculpting(duration + 0.57);
      }
      Object.assign(pending, { phase: 'windup', readyAt: seconds + duration, atStand: seconds });
      state.gesture = { phase: 'windup', medium: pending.medium, at: seconds, duration };
      motionRecord(state, 'windup', seconds, { action: pending.turn.action, plannedMs: Math.round(duration * 1000) });
      return;
    }
    let failed = seconds > pending.deadline;
    if (flow && !failed) {
      const next = travelStatus(pending.progress, routeRemaining(state, pending.turn.stand), seconds);
      pending.progress = next.state;
      if (next.action === 'reroute' && atelier && rerouteTravel(state, pending, seconds)) return;
      failed = next.action !== 'continue';
    }
    if (failed) {
      if (flow) recordReroute(state, pending, seconds, 'reconsidered');
      state.pending = null;
      (state.id === 'mook' ? actor.waypoints : actor.activityWaypoints).length = 0;
      state.next = seconds + 1.1;
      if (meadow) state.blockedUntil.set(pending.turn.action, seconds + 9);
      state.routeFrustration++;
      record(state, { type: 'blocked', action: pending.turn.action, decisionId: pending.decisionId,
        text: `couldn’t reach the spot to ${labels[pending.turn.action]} and reconsidered.` }, seconds);
    }
  }

  function observeBeforeWork(state, pending, seconds) {
    let current = state.eye.artistSight;
    const subject = pending.turn.subject?.id;
    const reference = subject ?? pending.before?.id;
    let observed = state.eye.observeVisibleSubject(reference, pending.afterFrame);
    if (!observed && (subject || workActions.has(pending.turn.action))) {
      current = probeEye(state, pending, seconds, pending.observeUntil - 3.8);
      observed = state.eye.observeVisibleSubject(reference, pending.afterFrame);
    }
    if (current?.capturedAt <= pending.afterFrame && seconds < pending.observeUntil) return;
    if (subject && !observed) {
      if (seconds < pending.observeUntil) return;
      state.eye.artistFocus = null;
      if (atelier && pending.turn.action === 'paint' && !pending.reframed) {
        const here = state.actor.group.position;
        const clear = space.routeChecker();
        const alternatives = space.standsNear(pending.turn.point, here, 2.85)
          .filter((stand) => distance(stand, here) > 0.9 &&
            state.eye._isLineOfSightClear(stand.x, stand.z, pending.turn.point.x, pending.turn.point.z));
        for (const stand of alternatives) {
          const route = meadowRoute(here, stand, clear, 1400);
          if (!route) continue;
          pending.reframed = true;
          pending.turn = { ...pending.turn, stand, route };
          record(state, { type: 'reframed', decisionId: pending.decisionId, reference: subject,
            text: `walked to a second viewpoint to frame ${pending.turn.subject.subject}.` }, seconds);
          return startTravel(state, pending, seconds);
        }
      }
      state.blockedUntil.set(`${pending.turn.action}:${subject}`, seconds + 18);
      record(state, { type: 'blocked', action: pending.turn.action, decisionId: pending.decisionId,
        text: `looked for ${pending.turn.subject.subject} and waited for a clearer view.` }, seconds);
      finishSmallAction(state, seconds);
      return;
    }
    if (!observed && current?.capturedAt <= pending.afterFrame) {
      state.eye.artistFocus = null;
      return finishSmallAction(state, seconds);
    }
    pending.observed = observed ?? (current?.foveaSubject?.grid8x8 ? current.foveaSubject : {
      id: 'studio-surroundings', subject: 'the studio surroundings', grid8x8: current?.sceneGrid8x8,
      paletteHexes: current?.swatches?.map(({ hex }) => hex), paletteNames: current?.swatches?.map(({ name }) => name),
      edgeComplexity: current?.edgeEnergy, lightMood: current?.lightMood, retinaPct: 100,
    });
    pending.sight = sightFromFovea(pending.observed);
    const observedPiece = pending.observed?.id?.startsWith('field:') ? space.field.byId(pending.observed.id.slice(6)) : null;
    state.cortex.observe(pending.decisionId, pending.observed, observedPiece);
    if (pending.turn.galleryVisit) record(state, { type: 'gallery-study', decisionId: pending.decisionId,
      reference: pending.observed.id, room: pending.observed.galleryId,
      text: `studied ${pending.observed.subject} from inside its gallery.` }, seconds);
    state.eye.artistFocus = null;
    if (!flow || pending.medium === 'observe') return doWork(state, pending, seconds);
    const duration = STUDIO_TEMPO[state.id].windup;
    Object.assign(pending, { phase: 'windup', readyAt: seconds + duration, atStand: seconds });
    state.gesture = { phase: 'windup', medium: pending.medium, at: seconds, duration };
    motionRecord(state, 'windup', seconds, { action: pending.turn.action, plannedMs: Math.round(duration * 1000) });
  }

  function probeEye(state, pending, seconds, earliest) {
    if (seconds >= Math.max(earliest, pending.nextEyeProbe ?? -Infinity)) {
      pending.nextEyeProbe = seconds + 0.75;
      state.eye.captureArtistRetina();
    }
    return state.eye.artistSight;
  }

  function stepMotion(state, seconds) {
    const { gesture, pending } = state;
    const tempo = STUDIO_TEMPO[state.id];
    if (gesture?.phase === 'hold' && gesture.frames > 0 && seconds >= gesture.at + gesture.duration) {
      motionRecord(state, 'release', seconds, { action: gesture.action, shownFrames: gesture.frames,
        plannedMs: Math.round(gesture.duration * 1000), measuredMs: Math.round((seconds - gesture.at) * 1000) });
      state.gesture = { ...gesture, phase: 'release', at: seconds, duration: tempo.settle };
    } else if (gesture?.phase === 'release' && seconds >= gesture.at + gesture.duration) {
      state.gesture = null;
    }
    if (!pending) return;
    if (pending.phase === 'consider' && seconds >= pending.readyAt) startTravel(state, pending, seconds);
    else if (pending.phase === 'travel') handleTravel(state, pending, seconds);
    else if (pending.phase === 'observe') observeBeforeWork(state, pending, seconds);
    else if (pending.phase === 'windup' && seconds >= pending.readyAt) {
      pending.contactCapture = state.eye.artistSight?.capturedAt;
      doWork(state, pending, seconds);
      const hit = pending.phase === 'check' && pending.made;
      const readyToDraw = elapsed();
      state.gesture = { phase: hit ? 'hold' : 'release', medium: pending.medium, at: readyToDraw,
        duration: hit ? tempo.hitstop : tempo.settle, yaw: state.actor.currentYaw, frames: 0, action: pending.turn.action };
      if (hit) {
        pending.checkAfter = Math.max(pending.checkAfter, readyToDraw + tempo.hitstop + tempo.settle * 0.65);
        motionRecord(state, 'contact', readyToDraw, { action: pending.turn.action, measuredMs: Math.round((readyToDraw - pending.atStand) * 1000) });
      }
    }
  }

  function doWork(state, pending, seconds) {
    const { turn } = pending;
    const { actor, id } = state;
    if (['collaborate', 'review', 'retire', 'buy', 'polish', 'garden'].includes(turn.action)) return doAtelierWork(state, pending, seconds);
    if (['eat', 'resume', 'rest'].includes(turn.action)) return doMeadowLife(state, pending, seconds);
    if (turn.action === 'study' || turn.action === 'roam') {
      Object.assign(pending, { phase: 'check', deadline: seconds + 2.4, checkAfter: seconds + 0.62,
        expected: turn.subject?.id, made: null, supported: false });
      return;
    }
    if (turn.action === 'paint') {
      const { question, recalled } = turn;
      const observed = pending.observed;
      const plan = state.cortex.paintPlan(pending.decisionId, observed, turn);
      if (!plan) return finishSmallAction(state, seconds);
      const subject = question?.topic ?? (turn.subject?.subject || 'Courtyard Study');
      const echo = recalled?.action === 'sculpt' ? 'Structure study' : recalled?.action === 'paint' ? 'Color study' : 'Framing study';
      const pos = actor.group.position;
      const room = Math.abs(pos.z) < 7.5 ? museum._getZoneId(pos.x, pos.z) : meadow ? 'Meadow' : 'Courtyard';
      const suffix = id === 'mush' ? 'Mush' : room.startsWith('gallery-') ? `Gallery ${room.slice(-1)}` : room;
      const title = question ? `${subject} · Reply` : recalled ? `${echo} · ${subject}` : `${subject} · ${suffix}`;
      const direction = Math.atan2(pending.focusPoint.x - pos.x, pending.focusPoint.z - pos.z);
      const easelPos = new THREE.Vector3(pos.x + Math.sin(direction) * 0.95, pos.y + 1.35, pos.z + Math.cos(direction) * 0.95);
      museum.workshop.moveEaselTo(easelPos.x, easelPos.z, direction + Math.PI, room);
      actor.lookAt?.(easelPos);
      const work = museum.workshop.paintOnEasel(title, subject, id === 'mush' ? 4 : 6, plan);
      if (meadow) {
        life.spendEnergy(id, 5);
        state.day.hunger = clampUnit(state.day.hunger + 0.054);
      }
      const pigment = observed.paletteHexes?.[0] || '#ef729a';
      if (id === 'mook') actor.startEaselPainting(pigment, 0.55);
      pending.work = { work, plan };
      pending.phase = 'drawing';
      record(state, { type: 'drawing', subject: observed.subject, reference: observed.id, decisionId: pending.decisionId,
        text: `set up the easel after seeing ${observed.subject} from the painting spot.` }, seconds);
      return;
    }
    const stock = atelier && state.day.supply?.uses > 0 ? state.day.supply : null;
    const plan = state.cortex.sculpturePlan(turn, pending.sight, turn.orientation ?? actor.currentYaw,
      readFieldMemory(state), state.day?.project, stock);
    if (atelier && turn.action !== 'revise' && !space.preservesExit(turn.cell, states.map(({ actor }) => actor))) {
      state.blockedUntil.set(`site:${turn.cell.x}/${turn.cell.y}/${turn.cell.z}`, seconds + 18);
      record(state, { type: 'blocked', action: turn.action, decisionId: pending.decisionId, text: 'left the walking route open.' }, seconds);
      return finishSmallAction(state, seconds);
    }
    const result = turn.action === 'revise' ? space.field.revise(turn.piece.id, id, plan) : space.field.place(turn.cell, id, plan);
    if (!result.ok) {
      record(state, { type: 'blocked', text: `left the occupied or unsupported space alone.` }, seconds);
      state.pending = null;
      state.next = seconds + 1.5;
      return;
    }
    const count = space.show(result.piece);
    pending.sculpture = result.piece;
    if (stock && plan.material === stock.id) {
      state.day.supply = { ...stock, uses: stock.uses - 1 };
      if (stock.uses === stock.purchasedUses) {
        record(state, { type: 'used-material', material: stock.id, pieceId: result.piece.id,
          text: `used ${stock.title} to give a ${plan.form} its color and grain.` }, seconds);
      }
    }
    if (meadow) {
      life.spendEnergy(id, 7);
      state.day.hunger = clampUnit(state.day.hunger + (turn.action === 'revise' ? 0.035 : 0.089));
      museum.workshop.awardPoints(2, turn.action === 'revise' ? 'revised a studio sculpture' : 'placed a supported studio sculpture');
    }
    if (!flow) {
      if (id === 'mook') actor.startSculpting(1.7);
      else actor.celebrate(1.25);
    }
    Object.assign(pending, { phase: 'check', deadline: seconds + 3.6, checkAfter: seconds + (flow ? 0.50 : 0.7), expected: `field:${result.piece.id}`,
      made: `${plan.form} at course ${turn.cell.y + 1} · ${count.toLocaleString()} splats`, form: plan.form,
      supported: space.field.supported(result.piece.cell), cell: turn.cell, pieceId: result.piece.id });
    const resultFocus = position(turn.cell).add(new THREE.Vector3(0, 0.57, 0));
    state.eye.artistFocus = resultFocus;
    actor.lookAt?.(resultFocus);
    if (id === 'mush') actor.activityLook = resultFocus;
    const partner = turn.piece && turn.piece.builder !== id ? nameOf(turn.piece.builder) : null;
    record(state, { type: 'made', action: turn.action, cell: turn.cell, splats: count, form: plan.form, subject: plan.subject, partner,
      reference: pending.sight?.subjectId,
      decisionId: pending.decisionId, lesson: pending.lesson, pieceId: result.piece.id, formInterest: plan.interest,
      text: `${turn.action === 'revise' ? 'reshaped' : 'built'} a ${pending.made}${partner ? `, extending ${partner}’s work` : ''}.${plan.interest
        ? ` The dream shifted its form from ${plan.interest.without} to ${plan.form}.` : ''}` }, seconds);
  }

  function finishDrawing(state, pending, seconds) {
    const { work, plan } = pending.work;
    if (!work.drawing.done) {
      if (museum.workshop.activeDrawSession !== work.drawing) {
        work.texture.dispose();
        finishSmallAction(state, seconds);
      }
      return;
    }
    const { question, recalled } = pending.turn;
    const { actor, id } = state;
    const eye = pending.observed;
    const evaluation = evaluatePaintingFidelity(work.canvas, eye, actor.headBrain.getArtMastery?.() ?? null);
    const association = pending.turn.association;
    const sources = [question?.id, recalled?.id, association?.id].filter(Boolean);
    const painting = museum.hangMookPainting({ ...work, artist: id === 'mush' ? "Mush's Workshop" : "Mook's Workshop",
      styleMeta: { sources, palette: plan.palette.colors, reference: eye.id } });
    if (!painting) {
      work.texture.dispose();
      return finishSmallAction(state, seconds);
    }
    state.cortex.noteAction(pending.turn, seconds, eye);
    museum.workshop.awardPoints(3, 'completed an observed gallery study');
    state.cortex.learnPainting(pending, eye, painting, evaluation, plan.palette.colors);
    if (recalled) recalledIds.add(recalled.id);
    const note = `painted ${eye.subject} from a fresh eye view and hung it with ${work.splatMarks.length} pigment splats${recalled ? `, using a prior study of ${recalled.label}` : ''}.`;
    const echo = association?.kind === 'drawing' ? ' The palette echoes a visitor drawing.'
      : association?.sight.label ? ` Its composition also recalled ${association.sight.label}.` : '';
    connections.push({ actor: id, seconds, sources, artwork: painting.artId, sight: eye.id, text: note + echo });
    record(state, { type: 'painting', title: work.title, subject: eye.subject, reference: eye.id, artwork: painting.artId,
      decisionId: pending.decisionId, marks: work.splatMarks.length, fineMarks: work.splatMarks.filter(({ pass }) => pass === 'detail').length,
      fidelity: evaluation, association: association ? { id: association.id, similarity: association.similarity } : null,
      room: actor.group.position.z < -8.2 ? 'meadow' : museum._getZoneId(actor.group.position.x, actor.group.position.z),
      image: work.thumb, text: note + echo }, seconds);
    Object.assign(pending, { phase: 'check', deadline: seconds + 1.6, checkAfter: seconds + 0.3, expected: eye.id,
      quality: evaluation.overallPct / 100, made: `${work.title} · ${work.splatMarks.length} pigment splats`, image: work.thumb });
  }

  function advance(state, seconds) {
    let current = state.eye.artistSight;
    const decisionView = flow ? state.eye.studioAttention.decisionView(current, performance.now() / 1000) : current;
    state.retinal = decisionView;
    let viewed = current?.foveaSubject;
    const gaze = viewed?.id || (current?.capturedAt ? 'courtyard-view' : '');
    if (gaze && gaze !== state.gaze) {
      state.gaze = gaze;
      const colors = (viewed?.paletteNames || current.swatches?.map((color) => color.name) || []).slice(0, 2).join(', ');
      record(state, { type: 'look', subject: viewed?.subject || (meadow ? 'Meadow' : 'Courtyard'), colors,
        text: `looked at ${viewed?.subject ?? (meadow ? 'the meadow' : 'the courtyard')}${colors ? ` · ${colors}` : ''}.` }, seconds);
    }
    const pending = state.pending;
    if (!pending) {
      if (bedtime || seconds < state.next || !current?.capturedAt) return;
      if (flow && states.some((other) => other.gesture?.phase === 'hold')) return;
      let decision;
      space.planningObstacles = museum.getObstacles();
      try {
        const available = prepareActions(space, state, decisionView, state.actor)
          .filter(({ cell }) => !cell || (state.blockedUntil.get(`site:${cell.x}/${cell.y}/${cell.z}`) ?? 0) <= seconds);
        const context = { retina: decisionView, memory: readFieldMemory(state), seconds, hunger: state.day?.hunger ?? 0,
          energy: life.getState()[`${state.id}Energy`], imported: importedIds, used: recalledIds, quiet: !flow,
          lastStudy: connections.findLast(({ actor }) => actor === state.id) };
        const candidates = meadow ? meadowOptions(state, available, seconds) : available;
        decision = atelier ? chooseReachable(state, candidates, context) : state.cortex.choose(candidates, context);
      } finally {
        space.planningObstacles = null;
      }
      if (decision.choice) beginAction(state, decision, flow ? elapsed() : seconds);
      else {
        state.idleSince ??= seconds;
        state.next = seconds + 1.2;
      }
      return;
    }
    if (pending.phase !== 'check') {
      if (pending.phase === 'drawing') finishDrawing(state, pending, seconds);
      else if (pending.phase === 'meal' && state.actor.eatTimer <= 0.68) doMeadowLife(state, pending, seconds);
      else if (!flow && pending.phase === 'travel') handleTravel(state, pending, seconds);
      else if (!flow && pending.phase === 'observe') observeBeforeWork(state, pending, seconds);
      return;
    }
    if (seconds < pending.checkAfter) return;
    if (flow && pending.sculpture && !(current?.capturedAt > pending.contactCapture)) {
      current = probeEye(state, pending, seconds, pending.checkAfter);
      viewed = current?.foveaSubject;
    }
    if (flow && pending.contactCapture === current?.capturedAt && seconds < pending.deadline) return;
    const seen = Boolean(pending.expected && (viewed?.id === pending.expected || current?.visibleRoomItems?.some((item) => item.id === pending.expected)));
    if (!seen && pending.expected && seconds < pending.deadline) return;
    const focused = viewed && viewed.id === pending.expected;
    const frame = focused ? viewed.retinaPct : current?.visibleRoomItems?.find((item) => item.id === pending.expected)?.retinaPct;
    const gain = pending.turn.action === 'study' && focused && viewed.fullyFramed
      ? clamp(((frame || 0) - (pending.before?.retinaPct || 0)) / 32, 0, 1) : 0;
    const quality = pending.quality ?? (pending.supported && seen ? clamp(0.72 + (frame || 12) / 165, 0.72, 0.98) : gain);
    const result = { id: `${state.id}-${seconds.toFixed(2)}`, action: pending.turn.action, seen, supported: Boolean(pending.supported),
      quality, subjectId: pending.expected, form: pending.form };
    rememberFieldOutcome(state, result, sightFromFovea(focused ? viewed : pending.observed ?? pending.before));
    if (flow && pending.made) motionRecord(state, 'settled', seconds, { action: result.action, seen,
      freshRetina: current?.capturedAt > (pending.contactCapture ?? 0), supported: result.supported });
    if (meadow && pending.pieceId && pending.supported && seen) {
      projectWork(state, pending, seconds);
      const lookedBack = state.eye.observeVisibleSubject(pending.expected, pending.contactCapture ?? 0);
      if (lookedBack && state.cortex.learnSculpture(pending, lookedBack, makeFieldHandle(pending.sculpture))) {
        connections.push({ actor: state.id, seconds, sources: pending.lesson ? [pending.lesson] : [], artwork: pending.pieceId,
          sight: pending.sight.subjectId,
          text: `built a ${pending.form} from a view of ${pending.sight.label}, then looked back at the result.` });
      }
    }
    const saw = seen ? `saw it ${frame ? `at ${frame}% of the eye frame` : 'in their own eye view'}` : 'moved on without a clear view';
    if (pending.made || pending.turn.action === 'study') {
      record(state, { type: 'checked', action: result.action, supported: result.supported, seen, quality, frame, image: pending.image, evidence: `courtyard:${result.id}`,
        decisionId: pending.decisionId, pieceId: pending.pieceId,
        text: pending.turn.action === 'paint' ? `finished ${pending.made}.`
          : `${saw}${pending.supported ? '; the piece had support' : ''}.` }, seconds);
    }
    state.pending = null;
    state.eye.artistFocus = null;
    state.next = seconds + (flow ? STUDIO_TEMPO[state.id].next : 1.25);
  }

  panel.querySelector('[data-field-wide]').addEventListener('click', () => { focus = null; fieldCamera(); });
  restoreButton.addEventListener('click', () => {
    const item = stored.findLast((entry) => space.field.accepts(entry.piece.cell));
    if (!item) return;
    const result = space.field.restore(item.piece);
    if (!result.ok) return;
    stored.splice(stored.indexOf(item), 1);
    space.show(result.piece);
    record(states.find((state) => state.id === item.actor), { type: 'restored', pieceId: item.piece.id,
      text: `has a ${item.piece.plan.form} back on display after the visitor restored it.` }, elapsed());
  });
  const toggle = panel.querySelector('[data-field-toggle]');
  const details = panel.querySelector('[data-field-details]');
  function toggleDetails(hidden = !details.hidden) {
    details.hidden = hidden;
    toggle.textContent = details.hidden ? 'Show eyes and log' : 'Hide eyes and log';
    toggle.setAttribute('aria-expanded', String(!details.hidden));
  }
  if (livingRelease) toggleDetails(true);
  toggle.addEventListener('click', () => toggleDetails());
  for (const state of states) panel.querySelector(`[data-field-watch="${state.id}"]`).addEventListener('click', () => {
    focus = state;
    followOffset = null;
    clip = null;
    fieldCamera(state.actor.group.position.clone());
  });
  function togglePause() {
    if (pauseButton.disabled) return;
    if (paused) {
      start += performance.now() - pausedAt;
      paused = false;
      status.textContent = 'Both brains are choosing their own work.';
    } else {
      pausedAt = performance.now();
      paused = true;
      status.textContent = 'Field decisions paused.';
      save(elapsed());
    }
    pauseButton.textContent = paused ? 'Resume' : 'Pause';
    onPauseChange?.(paused);
  }
  pauseButton.addEventListener('click', togglePause);
  status.textContent = 'Both brains are choosing their own work.';
  refresh(elapsed());
  return {
    replyAboutMeadow, togglePause,
    mookDrawCursor(cursor) {
      return states[1].pending?.phase === 'drawing' ? null : cursor;
    },
    hearVisitor(text) {
      const form = visitorForm(text);
      if (form && states[0].cortex.interests.noteVisitor(form)) dirty = true;
    },
    motionPose(id, now) {
      if (!flow) return null;
      const state = states.find((item) => item.id === id);
      const gesture = state?.gesture;
      if (!gesture) return null;
      const t = (elapsed(now) - gesture.at) / gesture.duration;
      const holding = gesture.phase === 'hold' && shouldHoldContact(gesture.frames, t);
      if (!paused && holding) gesture.frames++;
      const phase = gesture.phase === 'hold' && !holding ? 'release' : gesture.phase;
      return { ...toolPose(id, gesture.medium, phase, phase !== gesture.phase ? 0 : t), yaw: gesture.yaw ?? state.actor.currentYaw };
    },
    update(now) {
      if (paused) return;
      sendWatchFrame(now);
      const seconds = elapsed(now);
      if (brain?.isDreamSleeping()) {
        phaseText.textContent = `Mook and Mush · ${{ walking: 'heading to the cabin', gating: 'closing their eyes', nrem: 'replaying studio memories', rem: 'dreaming' }[brain.sleepCycle.phase]}`;
        if (seconds - lastSaved >= 4.5) {
          lastSaved = seconds;
          refresh(seconds);
          save(seconds);
        }
        return;
      }
      if (brain && meadow && !bedtime && seconds - latestWake >= 55 && states.some(({ cortex, id }) => {
        const { lived, assessed } = cortex.interests.readiness;
        return lived >= 3 && assessed && (lived >= 7 || life.getState()[`${id}Energy`] <= 75);
      })) bedtime = { moveCamera: false };
      if (bedtime && states.every((state) => !state.pending && !state.gesture)) {
        const request = bedtime;
        bedtime = null;
        brain.startDreamSleep(request);
        return;
      }
      if (flow) {
        captureToolBeat(seconds);
        for (const state of states) stepMotion(state, seconds);
        const statusNames = { consider: 'considering', windup: 'preparing', hold: 'contact', release: 'settling', travel: 'moving',
          check: 'looking back', observe: 'framing a view', drawing: 'painting', meal: 'having a bite' };
        const phases = states.map((state) => `${nameOf(state.id)} ${statusNames[state.gesture?.phase ?? state.pending?.phase] ?? 'taking in the meadow'}`).join(' · ');
        if (phaseText.textContent !== phases) phaseText.textContent = phases;
        if (focus) {
          const target = focus.actor.group.position.clone().add(new THREE.Vector3(0, focus.id === 'mook' ? 0.97 : 0.60, 0));
          if (!followOffset || now >= followProbeAt) {
            if (!followOffset || followClearance(target, followOffset) > 0) followOffset = selectFollowOffset(target);
            followProbeAt = now + 480;
          }
          const alpha = 1 - Math.exp(-Math.min(0.05, (now - lastFlowFrame) / 1000) * 4.4);
          museum.controls.target.lerp(target, alpha);
          museum.camera.position.lerp(target.clone().add(followOffset), alpha);
          museum.controls.update();
        }
        lastFlowFrame = now;
      }
      if (now - lastTick < (flow ? 235 : 850)) return;
      const hungerTime = lastTick ? Math.min(2, (now - lastTick) / 1000) : 0;
      lastTick = now;
      if (meadow && !flow) vision.captureArtistRetina();
      if (!flow || now - lastMushEye >= 420) {
        mushVision.captureArtistRetina();
        lastMushEye = now;
      }
      const refreshUi = !flow || now - lastUi >= 380;
      for (const state of states) {
        if (meadow) state.day.hunger = clampUnit(state.day.hunger + hungerTime * 0.004);
        advance(state, seconds);
        if (refreshUi) panel.querySelector(`[data-field-eye="${state.id}"]`).src = state.eye.eyePreviewCanvas.toDataURL('image/jpeg', 0.8);
      }
      if (focus && !flow) fieldCamera(focus.actor.group.position.clone());
      if (refreshUi) {
        lastUi = now;
        refresh(seconds);
      }
      if (seconds - lastSaved >= 4.5 && (!flow || states.every((state) => !state.gesture) || seconds - lastSaved > 11)) {
        lastSaved = seconds;
        save(seconds);
      }
    },
  };
}
