import * as THREE from 'three';
import { BrainExperienceLog, sightFromFovea } from './brain-experiences.js';
import { buildUnifiedArtPlan, evaluatePaintingFidelity, evaluateSculptureFidelity } from './art-cortex.js';
import { synthesizeGeoExhibit } from './builder.js';
import { evaluateGeoHandleToSplats } from './geosplat.js';

const API = '/__rehearsal/experiences';
const LATTICE = 'rehearsal-lattice';
const PRISM = 'rehearsal-prism';

function displayStage(scene) {
  const panels = [];
  const color = (hex) => new THREE.MeshBasicMaterial({ color: hex, toneMapped: false });
  const subjects = [
    { id: LATTICE, name: 'Quadtree Lattice', x: 14, z: 23, y: 1.55, hue: '#ca472d' },
    { id: PRISM, name: 'Spore Prism', x: 26, z: 23, y: 0.86, hue: '#138c70' },
  ];
  for (const subject of subjects) {
    const group = new THREE.Group();
    group.position.set(subject.x, subject.y, subject.z);
    const ground = color(subject.hue);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.52, 0.09), ground);
    group.add(frame);
    const accent = color(subject.id === LATTICE ? '#ffbd6f' : '#b8fbad');
    const ink = color('#25263c');
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.052, 12, 45), accent);
    ring.position.set(-0.27, 0.03, -0.065);
    group.add(ring);
    for (let i = 0; i < 4; i++) {
      const tile = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.12 + i * 0.067, 0.035), i % 2 ? accent : ink);
      tile.position.set(0.28 + i * 0.14, -0.32 + i * 0.17, -0.09);
      group.add(tile);
    }
    scene.add(group);
    panels.push({ ground, accent, candidate: {
      id: subject.id, name: subject.name, kind: 'exhibit', pos: group.position, centerY: subject.y,
      height: 1.52, radius: 1.05, galleryId: 'rehearsal-study', synCode: 6,
    } });
  }
  return panels;
}

function observe(actor, eye, x, z) {
  const position = actor.group.position.clone();
  const yaw = actor.currentYaw;
  const headYaw = actor.headPivot?.rotation.y;
  try {
    actor.group.position.set(x, 0, z);
    actor.currentYaw = 0;
    if (actor.headPivot) actor.headPivot.rotation.y = 0;
    actor.group.updateMatrixWorld(true);
    const retina = eye.captureArtistRetina();
    return { fovea: retina?.foveaSubject, image: eye.eyePreviewCanvas.toDataURL('image/jpeg', 0.88) };
  } finally {
    actor.group.position.copy(position);
    actor.currentYaw = yaw;
    if (actor.headPivot) actor.headPivot.rotation.y = headYaw;
    actor.group.updateMatrixWorld(true);
  }
}

function verifySight(view, subject) {
  if (view.fovea?.id !== subject) throw new Error(`Eye focused on ${view.fovea?.subject ?? 'the background'} instead of the study.`);
}

function section(label, value) {
  const node = document.createElement('p');
  const title = document.createElement('strong');
  title.textContent = label;
  node.append(title, document.createTextNode(` ${value}`));
  return node;
}

function imagePanel(label, source) {
  const figure = document.createElement('figure');
  const image = document.createElement('img');
  image.alt = label;
  image.src = source;
  const caption = document.createElement('figcaption');
  caption.textContent = label;
  figure.append(image, caption);
  return figure;
}

async function readRecords() {
  const response = await fetch(API, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Rehearsal storage returned ${response.status}`);
  return response.json();
}

async function saveRecords(records) {
  const response = await fetch(API, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(records),
  });
  if (!response.ok) throw new Error(`Rehearsal storage returned ${response.status}`);
  return response.json();
}

export function openBrainRehearsal({ museum, mook, mush, vision, mushVision, craft, curator }) {
  const panel = document.getElementById('brain-rehearsal');
  const status = panel.querySelector('[data-status]');
  const summary = panel.querySelector('[data-summary]');
  const gallery = panel.querySelector('[data-eye-gallery]');
  const decisions = panel.querySelector('[data-decisions]');
  const ready = panel.querySelector('[data-ready]');
  const row1 = panel.querySelector('[data-first]');
  const row2 = panel.querySelector('[data-second]');
  const returnButton = panel.querySelector('[data-return]');
  const startPort = Number(new URLSearchParams(location.search).get('start') || 4196);
  const subjectPanels = displayStage(museum.scene);
  museum.rehearsalSubjects = subjectPanels.map((item) => item.candidate);
  const hadLocalVisit = localStorage.getItem('museum_rehearsal_visit');
  localStorage.setItem('museum_rehearsal_visit', 'true');
  let records = [];
  let active = false;

  function setLatticePalette(second) {
    subjectPanels[0].ground.color.set(second ? '#294eb9' : '#ca472d');
    subjectPanels[0].accent.color.set(second ? '#8debd9' : '#ffbd6f');
  }

  function readMook(second) {
    setLatticePalette(second);
    const target = subjectPanels[0].candidate.pos;
    const view = observe(mook, vision, target.x, target.z - (second ? 3 : 3.8));
    verifySight(view, LATTICE);
    return view;
  }

  function readMush(close = false) {
    const target = subjectPanels[1].candidate.pos;
    const view = observe(mush, mushVision, target.x, target.z - (close ? 2.9 : 4.1));
    verifySight(view, PRISM);
    return view;
  }

  function makeArt(action, fovea, intent) {
    const plan = buildUnifiedArtPlan({ subject: fovea.subject, mode: action, fromSight: true,
      vision: { getActiveVisualObservation: () => fovea }, headBrain: mook.headBrain, craft });
    if (action === 'sculpt') {
      plan.splatConstruction = intent;
      const exhibit = synthesizeGeoExhibit(fovea.subject, { craftPlan: plan });
      museum.workshop.showSculptureOnTurntable(exhibit.geoHandle, museum.splatParams);
      const built = curator.addExhibit(exhibit);
      if (built.ok) museum.syncExhibits(curator.getExhibits());
      mook.startSculpting(2.2);
      const evaluation = evaluateSculptureFidelity(exhibit.geoHandle, plan.visualConcept, plan.brainMastery);
      const splats = evaluateGeoHandleToSplats(exhibit.geoHandle, museum.splatParams);
      const count = splats.splatCount;
      splats.geometry.dispose();
      splats.material.dispose();
      return { evaluation, art: null, note: `${intent} construction · ${exhibit.geoHandle.solids.length} volumes · ${exhibit.geoHandle.limbs.length} filaments · ${count.toLocaleString()} 3D splats` };
    }
    Object.assign(plan, { medium: 'splat', paintRhythm: intent, studySeed: `${fovea.id}:${intent}:${fovea.paletteHexes.join(',')}` });
    const painting = museum.workshop.paintOnEasel(`${fovea.subject} · ${intent} splats`, fovea.subject, 6, plan);
    museum.hangMookPainting(painting);
    const workPosition = museum.workshop.getMookWorkPositions();
    const pigment = fovea.paletteHexes?.[0] ?? '#dca960';
    mook.moveTo(workPosition.easelStand, workPosition.easelLook, () => mook.startEaselPainting(pigment, 4.8));
    mook.startEaselPainting(pigment, 4.8);
    const evaluation = evaluatePaintingFidelity(painting.canvas, plan.visualConcept, plan.brainMastery);
    return { evaluation, art: painting.thumb, note: `${intent} painting · ${painting.splatMarks.length} individual pigment splats` };
  }

  function returnLearning() {
    mook.headBrain.experiences.log.merge(records);
    mush.headBrain.experiences.log.merge(records);
    mook.headBrain.experiences.save();
    mush.headBrain.experiences.save();
    const checkpoint = [...records].reverse().find((record) => record.actor === 'mook' && record.learning);
    if (checkpoint && !localStorage.getItem(`museum_rehearsal_check_${checkpoint.id}`)) {
      mook.headBrain.state.artMastery = structuredClone(checkpoint.learning);
      mook.headBrain._save();
      localStorage.setItem(`museum_rehearsal_check_${checkpoint.id}`, 'true');
    }
  }

  function renderHistory() {
    const encounters = records.filter((record) => record.sight?.subjectId === LATTICE && record.actor === 'mook');
    row1.disabled = active || encounters.some((record) => record.id === 'lattice-warm');
    row2.disabled = active || encounters.length !== 1;
    returnButton.disabled = active || encounters.length < 2;
    const visit = Number(location.port) - startPort;
    ready.hidden = encounters.length === 0 || visit === 2 || (encounters.length === 1 && visit !== 0);
    ready.href = `http://127.0.0.1:${startPort + encounters.length}/museum/?rehearsal&start=${startPort}`;
    summary.replaceChildren(section('Mook’s shared recall', `${encounters.length} distinct encounters with Quadtree Lattice.`));
    gallery.replaceChildren();
    for (const record of encounters) {
      summary.append(section(record.id === 'lattice-warm' ? 'Warm encounter' : 'Cool encounter', `${record.note}. Eye match ${Math.round(record.outcome * 100)}%.`));
      if (record.visual?.eye) gallery.append(imagePanel(record.id === 'lattice-warm' ? 'Mook’s eye · warm' : 'Mook’s eye · cool', record.visual.eye));
      if (record.visual?.art) gallery.append(imagePanel('Mook’s splat painting', record.visual.art));
    }
    const mushLesson = records.find((record) => record.id === 'prism-study');
    if (mushLesson) {
      summary.append(section('Mush’s visual lesson', mushLesson.note));
      gallery.append(imagePanel('Mush’s eye · from farther away', mushLesson.visual.eye), imagePanel('Mush’s eye · after moving closer', mushLesson.visual.closer));
    }
  }

  async function encounter(second) {
    const view = readMook(second);
    const action = second ? 'paint' : 'sculpt';
    const work = makeArt(action, view.fovea, second ? 'layered' : 'open');
    mook.headBrain.learnFromArtAttempt({ mode: action, subject: view.fovea.subject, evaluation: work.evaluation });
    mook.headBrain.fireNode('visual-v1', 1.25);
    const entry = mook.headBrain.rememberArtOutcome(view.fovea, action, work.evaluation, {
      id: second ? 'lattice-cool' : 'lattice-warm', note: work.note,
      visual: { eye: view.image, art: work.art }, learning: structuredClone(mook.headBrain.state.artMastery),
    });
    const batch = [entry];
    if (second) {
      const distant = readMush();
      const closer = readMush(true);
      if (!closer.fovea.fullyFramed) throw new Error('The prism was clipped in Mush’s closer view. The study was not saved.');
      const lesson = mush.headBrain.rememberVisualOutcome(distant.fovea, closer.fovea, {
        id: 'prism-study', note: `Coming closer grew the prism’s tracked frame from ${distant.fovea.retinaPct}% to ${closer.fovea.retinaPct}% of his own eye view, with the whole piece still in frame.`,
        visual: { eye: distant.image, closer: closer.image },
      });
      if (lesson) batch.push(lesson);
    }
    records = await saveRecords(batch);
  }

  function chooseFromRecall() {
    const mookView = readMook(true);
    const sight = sightFromFovea(mookView.fovea);
    const coldChoice = new BrainExperienceLog('mook').preferredAction(sight);
    const learnedChoice = mook.headBrain.experiences.log.preferredAction(sight, ['paint', 'sculpt']);
    if (!learnedChoice) throw new Error('Mook did not retrieve an earlier art outcome.');
    const work = makeArt(learnedChoice.action, mookView.fovea, learnedChoice.action === 'paint' ? 'layered' : 'open');
    mook.headBrain.fireNode(learnedChoice.action === 'paint' ? 'act-paint' : 'act-sculpt', 1.25);
    const mushView = readMush();
    const mushSight = sightFromFovea(mushView.fovea);
    const before = new BrainExperienceLog('mush').preferredAction(mushSight);
    const after = mush.headBrain.experiences.log.preferredAction(mushSight, ['study']);
    if (!after || after.score <= 0) throw new Error('Mush did not retrieve a useful visual outcome.');
    const closer = readMush(true);
    mush.headBrain.fireNode('mush-roam', 1.2);
    decisions.replaceChildren(
      section('Mook on return', `Cold comparison: ${coldChoice?.action ?? 'no learned preference'}. Mook recalled the ${learnedChoice.experienceId === 'lattice-cool' ? 'cool' : 'warm'} encounter, chose to ${learnedChoice.action}, and made a ${work.note}.`),
      section('Mush on return', `Cold comparison: ${before?.action ?? 'no learned preference'}. Mush chose to study the prism closer. The tracked frame expanded from ${mushView.fovea.retinaPct}% to ${closer.fovea.retinaPct}%.`),
    );
    return work.art;
  }

  const run = (operation) => async () => {
    if (active) return;
    active = true;
    returnButton.disabled = row1.disabled = row2.disabled = true;
    status.textContent = 'Working in the rehearsal…';
    try {
      const art = await operation();
      returnLearning();
      status.textContent = hadLocalVisit ? 'Rehearsal state saved locally.' : 'Fresh browser storage · records recalled from the rehearsal archive.';
      renderHistory();
      if (art) gallery.append(imagePanel('Painting made on return', art));
    } catch (error) {
      status.textContent = error.message;
    } finally {
      active = false;
      row1.disabled = records.some((record) => record.id === 'lattice-warm');
      row2.disabled = !row1.disabled || records.some((record) => record.id === 'lattice-cool');
      returnButton.disabled = !records.some((record) => record.id === 'lattice-cool');
    }
  };
  row1.addEventListener('click', run(() => encounter(false)));
  row2.addEventListener('click', run(() => encounter(true)));
  returnButton.addEventListener('click', run(chooseFromRecall));
  panel.hidden = false;
  readRecords().then((entries) => {
    records = entries;
    returnLearning();
    renderHistory();
    status.textContent = hadLocalVisit ? 'Returning browser storage loaded.' : 'Fresh browser storage. Recalled records came from the rehearsal archive.';
  }).catch((error) => { status.textContent = error.message; });
}
import { museumStorage as localStorage } from './museum-storage.js';

