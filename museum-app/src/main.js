/**
 * src/main.js
 * Application Bootstrap, Render Loop, Stewardship Scheduler, Resize Handling,
 * and HUD / Inspector / Telemetry / Chat Wiring.
 */

import * as THREE from 'three';
import { ALIEN_PALETTE, CuratorialStateMachine, getPaletteEntry } from './curator.js';
import { TemporalWeightMatrix } from './matrix.js';
import { MuseumScene } from './museum.js';
import { MookEntity } from './mook.js';
import { MushCompanion } from './mush.js';
import { MookVoice } from './voice.js';
import { MookBrain } from './brain.js';
import { GITHUB_MUSEUM_URL, GitHubMuseumBridge } from './github-museum.js';
import { streamRealGeoVPaintings } from './geov-paintings.js';
import { HaloCardGallery } from './halo-gallery.js';
import { EPISODES_1_17, getEpisodeByNumber } from './episodes-data.js';
import { LifeEngine } from './life.js';
import { MookCraftEngine } from './craft.js';
import { MookVisionEngine } from './vision.js';
import { MookMindEngine } from './mook-mind.js';
import { MookLanguageCortex } from './mook-language.js';
import { EXPANSION_WING_SPECS } from './workshop.js';
import { VisitorEntity } from './visitor.js';
import { analyzeVisitorImage } from './vision-image.js';
import { ProgressiveMuseumArchive } from './archive.js';
import { continuityMode, recordingMode } from './continuity.js';
import { HaloLiveMatchEngine } from './halo-engine.js';
import { HaloTableUI } from './halo-ui.js';
import { openBrainRehearsal } from './rehearsal.js';
import { MushGalleryStudy } from './mush-gallery-study.js';
import { openFieldRehearsal } from './field-rehearsal.js';
import { LIVING_RELEASE, STUDIO_RELEASE } from './museum-storage.js';

// 1. Initialize core modules with strict boundaries
const container = document.getElementById('canvas-container');
const curator = new CuratorialStateMachine();
const life = new LifeEngine();
const craft = new MookCraftEngine();
const matrix = new TemporalWeightMatrix(curator.getGalleries(), curator.getExhibits());
const museum = new MuseumScene(container, matrix);
const initLife = life.getState();
museum.setWallColor(initLife.wallColor.hex, true);
museum.applyBuildingStyle({
  floorHex: initLife.floorStyle.hex,
  trimHex: initLife.trimStyle.hex,
  skylightHex: initLife.skylightStyle.hex,
});
for (let i = 0; i < (initLife.decorCount || 0); i++) {
  museum.addBuildingDecor(i);
}
// Restore any museum expansion rooms Mook previously built
const savedExpansions = museum.workshop.getState().expansionCount || 0;
for (let i = 0; i < savedExpansions; i++) {
  const spec = EXPANSION_WING_SPECS[i];
  if (spec) {
    curator.registerGallery(spec);
    museum.buildExpansionWing(spec);
  }
}
const mook = new MookEntity();
mook.pathBuilder = (fx, fz, tx, tz, y) => museum.computeSmartPath(fx, fz, tx, tz, y);
const mush = new MushCompanion();
mush.pathBuilder = (fx, fz, tx, tz, y) => museum.computeSmartPath(fx, fz, tx, tz, y);
const visitor = new VisitorEntity();
museum.scene.add(mook.group);
museum.scene.add(mush.group);
museum.scene.add(visitor.group);
const haloGallery = new HaloCardGallery();
const vision = new MookVisionEngine({ mook, mush, visitor, museum, curator, matrix, craft, life });
const mushVision = new MookVisionEngine({ mook: mush, mush: mook, visitor, museum, curator, matrix, life, companionName: 'Mook' });
const mushStudy = new MushGalleryStudy(mush, museum);
const rehearsalMode = !STUDIO_RELEASE && ['127.0.0.1', 'localhost'].includes(location.hostname) && new URLSearchParams(location.search).has('rehearsal');
const fieldMode = LIVING_RELEASE || STUDIO_RELEASE || continuityMode || (['127.0.0.1', 'localhost'].includes(location.hostname) && new URLSearchParams(location.search).has('field'));
let freeField = null;
const mind = new MookMindEngine({ headBrain: mook.headBrain, life, craft, vision });
const language = new MookLanguageCortex({
  headBrain: mook.headBrain,
  mind,
  craft,
  life,
  vision,
  museum,
  curator,
  workshop: museum.workshop,
  mush,
});

const archive = new ProgressiveMuseumArchive({
  museum,
  curator,
  life,
  workshop: museum.workshop,
  mook,
  localOnly: rehearsalMode || continuityMode || (fieldMode && !LIVING_RELEASE),
});
museum.onMookPaintingHung = () => archive.saveLocalPaintings();

const haloEngine = new HaloLiveMatchEngine({
  haloGallery,
  mook,
  mush,
  haloStation: museum.haloStation,
  life,
  workshop: museum.workshop,
  onMatchEvent: (ev) => {
    if (ev.type === 'match-finished') {
      appendChatMessage(
        'mook',
        `${ev.summaryLine} ${ev.mookLearned?.lastLesson || ''}`.trim(),
        ev.winner === 'p1' ? '🏆 HALO WIN · LEARNED' : '🃏 HALO MATCH · LEARNED',
        3
      );
      if (ev.mode === 'mook-vs-mush') {
        const mushSt = mush.headBrain?.getHaloStats?.();
        setTimeout(() => {
          appendChatMessage(
            'mush',
            ev.winner === 'p2'
              ? `Haha! Queen Bloom strikes again (${mushSt?.wins || 0}W-${mushSt?.losses || 0}L)! Rematch whenever your Splat Brain is ready, Mook.`
              : `Nice play Mook! My cap's HALO Tactician just adjusted my counter-weights for next game.`,
            '🍄 MUSH · HALO AI',
            4
          );
        }, 420);
      }
      renderBrainUI();
    }
  },
});

const voice = new MookVoice({
  onPulse: (amp, speaking) => mook.setSpeechPulse(amp, speaking),
});

const githubMuseum = new GitHubMuseumBridge();
const portalModal = document.getElementById('geov-portal-modal');
const portalFrame = document.getElementById('geov-portal-frame');

function openGitHubMuseumPortal() {
  if (!portalFrame.src) {
    portalFrame.src = GITHUB_MUSEUM_URL;
  }
  portalModal.classList.remove('hidden');
  document.getElementById('btn-close-portal').focus();
}

function closeGitHubMuseumPortal() {
  portalModal.classList.add('hidden');
  document.getElementById('btn-explore').focus();
}

document.getElementById('btn-open-portal').addEventListener('click', openGitHubMuseumPortal);
document.getElementById('btn-close-portal').addEventListener('click', closeGitHubMuseumPortal);

const brain = new MookBrain({
  curator,
  matrix,
  museum,
  mook,
  mush,
  visitor,
  workshop: museum.workshop,
  life,
  craft,
  vision,
  mind,
  language,
  haloGallery,
  haloEngine,
  githubMuseum,
  onOpenPortal: openGitHubMuseumPortal,
  onVisitEpisode: (epNum) => visitEpisodeBay(epNum, { speak: false }),
  onWatchEpisode: (epNum) => openEpisodeModal(epNum),
  onToggleBrainView: (enabled) => setBrainViewUI(enabled),
  onOpenHaloMatch: () => {
    closeArtworkFeedbackCard();
    for (const [key, el] of Object.entries(panels)) {
      if (key === 'haloMatch') el.classList.remove('hidden');
      else el.classList.add('hidden');
    }
    renderHaloMatchUI();
  },
  onAsyncMookReply: (res) => {
    if (!res) return;
    emitBrainResult(res, { speak: false });
    renderBrainUI();
  },
});
brain.waitForStudioDream = fieldMode;
const dreamButton = document.getElementById('btn-sleep-dream');
dreamButton?.addEventListener('click', () => emitBrainResult(brain.isDreamSleeping()
  ? brain.wakeFromDream({ early: true }) : brain.startDreamSleep()));

// Restore progressive Mook paintings & merge shared Cloudflare KV / museum-state.json baseline
const expandWingByIdx = (idx) => {
  const spec = EXPANSION_WING_SPECS[idx];
  if (spec && !museum.expandedWingIds.has(spec.id)) {
    curator.registerGallery(spec);
    museum.buildExpansionWing(spec);
  }
};
const archiveReady = archive.initAndRestore({ onExpandWing: expandWingByIdx }).then(() => {
  renderBrainUI();
});
// Refresh the published collection while the visitor is using the museum.
setInterval(() => {
  if (!document.hidden) archive.pullNow({ onExpandWing: expandWingByIdx });
}, 45000);

// Expose live scene handles for transparent debugging & verification
window.__MUSEUM_DEBUG__ = { museum, mook, mush, visitor, brain, curator, archive, haloEngine };

// Sync initial exhibits into 3D scene & mount live 3D ♥ heart badges from Mook's Splat Brain
museum.syncArtworkHeartBadges((id) => mook.headBrain.getArtworkFeedback(id).likes);
museum.syncExhibits(curator.getExhibits());
mook.setState(curator.getState().mookStateCode);

// 2. DOM References
const mookStateDot = document.getElementById('mook-state-dot');
const mookStateLabel = document.getElementById('mook-state-label');
const presetButtons = Array.from(document.querySelectorAll('.camera-presets .hud-btn'));
const chatOverlay = document.getElementById('chat-overlay');
const chatLog = document.getElementById('chat-log');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatSendBtn = document.getElementById('chat-send');
const btnChatExpand = document.getElementById('btn-chat-expand');
const btnChatCollapse = document.getElementById('btn-chat-collapse');
const btnChatImage = document.getElementById('btn-chat-image');
const chatImageInput = document.getElementById('chat-image-input');
const chatImagePreview = document.getElementById('chat-image-preview');
const chatImageThumb = document.getElementById('chat-image-thumb');
const chatImageName = document.getElementById('chat-image-name');
const btnChatImageClear = document.getElementById('btn-chat-image-clear');
let pendingImageFile = null;
let pendingImagePreviewUrl = null;
const roomToastEl = document.getElementById('room-toast');
let roomToastTimer = null;
const talkButton = document.getElementById('btn-talk-to-mook');
const museumDrawers = ['btn-explore', 'btn-studio-tools'].map((id) => {
  const trigger = document.getElementById(id);
  return { trigger, panel: document.getElementById(trigger.getAttribute('aria-controls')) };
});

function setMuseumDrawer(selected) {
  for (const drawer of museumDrawers) {
    drawer.panel.hidden = drawer !== selected;
    drawer.trigger.setAttribute('aria-expanded', String(drawer === selected));
  }
}

for (const drawer of museumDrawers) {
  drawer.trigger.addEventListener('click', () => {
    setMuseumDrawer(drawer.panel.hidden ? drawer : null);
  });
  drawer.panel.addEventListener('click', (event) => {
    if (!event.target.closest('button')) return;
    if (drawer.panel.contains(document.activeElement)) drawer.trigger.focus();
    setMuseumDrawer(null);
  });
}

document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('#hud-top')) setMuseumDrawer(null);
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const openDrawer = museumDrawers.find(({ panel }) => !panel.hidden);
  if (openDrawer) {
    setMuseumDrawer(null);
    openDrawer.trigger.focus();
  }
});

function setChatOpen(open) {
  chatOverlay.classList.toggle('hidden', !open);
  talkButton.setAttribute('aria-expanded', String(open));
  if (!open) {
    chatOverlay.classList.remove('is-expanded');
    btnChatExpand.textContent = '⤢';
  }
}

talkButton.addEventListener('click', () => {
  setMuseumDrawer(null);
  const open = chatOverlay.classList.contains('hidden');
  setChatOpen(open);
  if (open) {
    chatLog.scrollTop = chatLog.scrollHeight;
    chatInput.focus();
  }
});

const visitorStick = document.getElementById('visitor-stick');
const stickKnob = visitorStick.firstElementChild;
let stickPointer = null;

function moveVisitorStick(event) {
  const bounds = visitorStick.getBoundingClientRect();
  const radius = bounds.width * 0.3;
  const x = (event.clientX - bounds.left - bounds.width / 2) / radius;
  const y = (event.clientY - bounds.top - bounds.height / 2) / radius;
  const limit = Math.max(1, Math.hypot(x, y));
  const dx = x / limit;
  const dy = y / limit;
  museum.touchMove = Math.hypot(dx, dy) < 0.12 ? null : { forward: -dy, strafe: dx };
  stickKnob.style.transform = `translate(${dx * radius}px, ${dy * radius}px)`;
}

function resetVisitorStick(event) {
  if (event?.pointerId != null && event.pointerId !== stickPointer) return;
  stickPointer = null;
  museum.touchMove = null;
  stickKnob.style.transform = '';
}

visitorStick.addEventListener('pointerdown', (event) => {
  if (stickPointer !== null || event.button !== 0) return;
  stickPointer = event.pointerId;
  visitorStick.setPointerCapture(stickPointer);
  moveVisitorStick(event);
});
visitorStick.addEventListener('pointermove', (event) => {
  if (event.pointerId === stickPointer) moveVisitorStick(event);
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  visitorStick.addEventListener(type, resetVisitorStick);
}
window.addEventListener('blur', resetVisitorStick);

function showRoomToast(label) {
  if (!roomToastEl || !label) return;
  roomToastEl.textContent = label;
  roomToastEl.classList.remove('hidden');
  clearTimeout(roomToastTimer);
  roomToastTimer = setTimeout(() => roomToastEl.classList.add('hidden'), 1900);
}

// Keep #nav-hint, #room-toast, and .side-panel cleanly positioned right below #hud-top at every viewport width!
const hudTopEl = document.getElementById('hud-top');
function syncHudOffset() {
  if (!hudTopEl) return;
  const bottom = Math.ceil(hudTopEl.getBoundingClientRect().bottom);
  document.documentElement.style.setProperty('--hud-bottom', `${bottom + 8}px`);
}
syncHudOffset();
if (hudTopEl && typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(syncHudOffset).observe(hudTopEl);
}
window.addEventListener('resize', syncHudOffset);

// Isolate pointer & keyboard events inside chat, artwork feedback card, and side drawers so OrbitControls/canvas NEVER steal focus or clicks!
const artFeedbackCard = document.getElementById('art-feedback-card');
const artFbBadgeEl = document.getElementById('art-fb-badge');
const artFbThumbEl = document.getElementById('art-fb-thumb');
const artFbTitleEl = document.getElementById('art-fb-title');
const artFbMetaEl = document.getElementById('art-fb-meta');
const artFbNoteEl = document.getElementById('art-fb-note');
const btnArtLike = document.getElementById('btn-art-like');
const artLikeLabelEl = document.getElementById('art-like-label');
const artLikeCountEl = document.getElementById('art-like-count');
const artFbTagsEl = document.getElementById('art-fb-tags');
const artFbStatusEl = document.getElementById('art-fb-status');
let activeFeedbackArt = null;

[chatOverlay, artFeedbackCard, ...document.querySelectorAll('.side-panel')].forEach((el) => {
  if (!el) return;
  ['pointerdown', 'mousedown', 'click'].forEach((evt) => {
    el.addEventListener(evt, (e) => e.stopPropagation());
  });
  el.addEventListener('keydown', (e) => e.stopPropagation());
});

const ART_KIND_BADGES = {
  'mook-painting': "MOOK'S PAINTING",
  'mook-sculpture': "MOOK'S SCULPTURE",
  exhibit: 'GEO_SPLAT SCULPTURE',
  'orig-sculpture': 'ORIGINAL 3D SCULPTURE',
  'geov-painting': 'GEOV COLLECTION',
  sketchbook: "MOOK'S SKETCHBOOK",
};

const TAG_BASE_LABELS = {
  colors: '🎨 Colors',
  shape: '📐 Shape',
  detail: '✨ Detail',
  balance: '⚖ Balance',
  refine: '💡 Refine',
};

function renderArtworkFeedbackCard(statusMessage = null) {
  if (!artFeedbackCard || !activeFeedbackArt) return;
  const art = activeFeedbackArt;
  const fb = mook.headBrain.getArtworkFeedback(art.artId);

  if (artFbBadgeEl) artFbBadgeEl.textContent = ART_KIND_BADGES[art.kind] || 'MUSEUM ARTWORK';
  if (artFbTitleEl) artFbTitleEl.textContent = art.title || 'Museum Artwork';
  if (artFbMetaEl) artFbMetaEl.textContent = [art.artist, art.medium].filter(Boolean).join(' · ');
  if (artFbNoteEl) artFbNoteEl.textContent = art.notes || '';

  if (artFbThumbEl) {
    if (art.dataUrl) {
      artFbThumbEl.src = art.dataUrl;
      artFbThumbEl.classList.remove('hidden');
    } else {
      artFbThumbEl.classList.add('hidden');
    }
  }

  if (btnArtLike) {
    btnArtLike.classList.toggle('is-liked', fb.likedByMe);
    const heartEl = btnArtLike.querySelector('.art-like-heart');
    if (heartEl) heartEl.textContent = fb.likedByMe ? '♥' : '♡';
  }
  if (artLikeLabelEl) artLikeLabelEl.textContent = fb.likedByMe ? 'Liked' : 'Like Art';
  if (artLikeCountEl) artLikeCountEl.textContent = String(fb.likes || 0);

  if (artFbTagsEl) {
    artFbTagsEl.querySelectorAll('[data-art-tag]').forEach((btn) => {
      const k = btn.dataset.artTag;
      const cnt = fb.tags?.[k] || 0;
      const selected = (fb.myTags || []).includes(k);
      btn.classList.toggle('is-selected', selected);
      btn.textContent = cnt > 0 ? `${TAG_BASE_LABELS[k] || k} · ${cnt}` : (TAG_BASE_LABELS[k] || k);
    });
  }

  if (artFbStatusEl) {
    if (statusMessage) {
      artFbStatusEl.textContent = statusMessage;
      artFbStatusEl.classList.remove('hidden');
    } else if (fb.likes > 0 || (fb.myTags?.length || 0) > 0) {
      const parts = [];
      if (fb.likes > 0) parts.push(`♥ ${fb.likes} visitor like${fb.likes === 1 ? '' : 's'}`);
      const activeTags = Object.entries(fb.tags || {}).filter(([, v]) => v > 0).map(([k, v]) => `${k} (${v})`);
      if (activeTags.length) parts.push(`feedback: ${activeTags.join(', ')}`);
      artFbStatusEl.textContent = `🧠 Mook's Splat Brain tracks: ${parts.join(' · ')}`;
      artFbStatusEl.classList.remove('hidden');
    } else {
      artFbStatusEl.classList.add('hidden');
    }
  }
}

function openArtworkFeedbackCard(art) {
  if (!artFeedbackCard || !art) return;
  // Close any open right-side drawer so the artwork plaque never overlaps panels
  for (const [key, el] of Object.entries(panels)) {
    if (key === 'brain' && museum.brainView) continue;
    el?.classList.add('hidden');
  }
  activeFeedbackArt = art;
  renderArtworkFeedbackCard(null);
  artFeedbackCard.classList.remove('hidden');
}

function closeArtworkFeedbackCard() {
  artFeedbackCard?.classList.add('hidden');
  activeFeedbackArt = null;
}

function applyArtworkFeedback(art, { action = 'toggle-like', tag = null, speak = false } = {}) {
  if (!art?.artId) return null;
  const res = brain.handleArtworkFeedback({
    artId: art.artId,
    title: art.title,
    kind: art.kind,
    artist: art.artist,
    action,
    tag,
    pos: art.pos || null,
    styleMeta: art.styleMeta || null,
  });
  if (!res) return null;
  if (activeFeedbackArt && activeFeedbackArt.artId === art.artId) {
    renderArtworkFeedbackCard(res.statusText || null);
  }
  if (res.reply) {
    emitBrainResult(res, { speak });
  }
  renderInspector();
  renderNotebookUI();
  renderBrainUI();
  return res;
}

window.__MUSEUM_DEBUG__.openArtworkFeedbackCard = openArtworkFeedbackCard;
window.__MUSEUM_DEBUG__.applyArtworkFeedback = applyArtworkFeedback;

document.getElementById('btn-art-fb-close')?.addEventListener('click', closeArtworkFeedbackCard);
btnArtLike?.addEventListener('click', () => {
  if (!activeFeedbackArt) return;
  applyArtworkFeedback(activeFeedbackArt, { action: 'toggle-like', speak: true });
});
artFbTagsEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-art-tag]');
  if (!btn || !activeFeedbackArt) return;
  applyArtworkFeedback(activeFeedbackArt, { action: 'tag', tag: btn.dataset.artTag, speak: false });
});
document.getElementById('btn-art-look')?.addEventListener('click', async () => {
  if (!activeFeedbackArt) return;
  const art = activeFeedbackArt;
  if (art.standPos && art.lookAt) {
    mook.moveTo(art.standPos, art.lookAt, () => {
      vision.captureArtistRetina();
      mook.triggerEureka(1.8);
    });
  }
  const res = await brain.processMessage(`Look at ${art.title}`);
  emitBrainResult(res);
  renderBrainUI();
});
document.getElementById('btn-art-study')?.addEventListener('click', async () => {
  if (!activeFeedbackArt) return;
  const res = await brain.processMessage(`Practice sketching ${activeFeedbackArt.title}`);
  emitBrainResult(res);
  renderBrainUI();
});
document.getElementById('btn-art-sculpt')?.addEventListener('click', async () => {
  if (!activeFeedbackArt) return;
  const res = await brain.processMessage(`Practice sculpting ${activeFeedbackArt.title}`);
  emitBrainResult(res);
  renderBrainUI();
  updateGeoSplatStatsUI();
});

btnChatExpand?.addEventListener('click', () => {
  const expanded = chatOverlay?.classList.toggle('is-expanded');
  btnChatExpand.textContent = expanded ? '⤡' : '⤢';
  chatLog.scrollTop = chatLog.scrollHeight;
});

btnChatCollapse?.addEventListener('click', () => {
  setChatOpen(false);
  talkButton.focus();
});

function stageChatImageFile(file) {
  if (!file || !file.type?.startsWith('image/')) return;
  if (pendingImagePreviewUrl) URL.revokeObjectURL(pendingImagePreviewUrl);
  pendingImageFile = file;
  pendingImagePreviewUrl = URL.createObjectURL(file);
  if (chatImageThumb) chatImageThumb.src = pendingImagePreviewUrl;
  if (chatImageName) chatImageName.textContent = file.name || 'pasted-image.png';
  chatImagePreview?.classList.remove('hidden');
  setChatOpen(true);
  chatInput?.focus();
}

function clearPendingChatImage() {
  if (pendingImagePreviewUrl) URL.revokeObjectURL(pendingImagePreviewUrl);
  pendingImagePreviewUrl = null;
  pendingImageFile = null;
  if (chatImageInput) chatImageInput.value = '';
  chatImagePreview?.classList.add('hidden');
}

btnChatImage?.addEventListener('mousedown', (e) => e.preventDefault());
btnChatImage?.addEventListener('click', () => chatImageInput?.click());
chatImageInput?.addEventListener('change', () => {
  const file = chatImageInput.files?.[0];
  if (file) stageChatImageFile(file);
});
btnChatImageClear?.addEventListener('click', clearPendingChatImage);

// Support drag-and-drop and Ctrl+V paste of images straight onto the chat box!
chatOverlay?.addEventListener('dragover', (e) => {
  e.preventDefault();
  chatOverlay.classList.add('drag-over');
});
chatOverlay?.addEventListener('dragleave', () => chatOverlay.classList.remove('drag-over'));
chatOverlay?.addEventListener('drop', (e) => {
  e.preventDefault();
  chatOverlay.classList.remove('drag-over');
  const file = e.dataTransfer?.files?.[0];
  if (file && file.type?.startsWith('image/')) stageChatImageFile(file);
});
chatInput?.addEventListener('paste', (e) => {
  const items = e.clipboardData?.items || [];
  for (const it of items) {
    if (it.type?.startsWith('image/')) {
      const f = it.getAsFile();
      if (f) {
        e.preventDefault();
        stageChatImageFile(f);
        break;
      }
    }
  }
});
const exhibitListEl = document.getElementById('exhibit-list');
const paletteLegendEl = document.getElementById('palette-legend');
const telemetryListEl = document.getElementById('telemetry-list');

const panels = {
  brain: document.getElementById('panel-brain'),
  haloMatch: document.getElementById('panel-halo-match'),
  notebook: document.getElementById('panel-notebook'),
  episodes: document.getElementById('panel-episodes'),
  halo: document.getElementById('panel-halo'),
  geosplat: document.getElementById('panel-geosplat'),
  inspector: document.getElementById('panel-inspector'),
  telemetry: document.getElementById('panel-telemetry'),
  settings: document.getElementById('panel-settings'),
};

function openPanel(name) {
  closeArtworkFeedbackCard();
  for (const [key, el] of Object.entries(panels)) {
    if (key === name) {
      el.classList.toggle('hidden');
    } else {
      el.classList.add('hidden');
    }
  }
}

// 3. Render HUD State Helpers
function renderMookStateBadge(code) {
  const p = getPaletteEntry(code);
  const v = vision ? vision.getState() : null;
  mookStateDot.style.backgroundColor = p.hex;
  mookStateDot.style.boxShadow = `0 0 10px ${p.hex}`;
  mookStateLabel.textContent = v
    ? `[${p.code}] ${p.role.toUpperCase()} · 👁 ${v.targetName.toUpperCase()}`
    : `[${p.code}] ${p.role.toUpperCase()}`;
}
vision.subscribe(() => {
  renderMookStateBadge(curator.getState().mookStateCode);
  if (!panels.notebook.classList.contains('hidden')) {
    renderNotebookUI();
  }
});

function renderPaletteLegend() {
  paletteLegendEl.innerHTML = Object.values(ALIEN_PALETTE)
    .map(
      (p) =>
        `<span class="palette-chip" title="[${p.code}] ${p.name} — ${p.role}">
          <i style="background:${p.hex};${p.code === 9 ? 'border:1px solid #475569;' : ''}"></i>${p.code}
        </span>`
    )
    .join('');
}

const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);

function renderInspector() {
  const exhibits = curator.getExhibits();
  const galleries = curator.getGalleries();

  exhibitListEl.innerHTML = galleries
    .map((g) => {
      const items = exhibits.filter((e) => e.galleryId === g.id);
      const rows = items.length
        ? items
            .map((ex) => {
              const p = getPaletteEntry(ex.stateCode);
              const fb = mook.headBrain.getArtworkFeedback(`exhibit:${ex.id}`);
              return `
              <div class="exhibit-card ${ex.locked ? 'is-locked' : ''}" data-exhibit-id="${escapeHTML(ex.id)}">
                <div class="exhibit-top">
                  <span class="exhibit-name">
                    <i class="state-pill" style="background:${p.hex}"></i>
                    ${ex.locked ? '🎬 ' : ''}${escapeHTML(ex.name)}
                  </span>
                  <span class="exhibit-slot">P${ex.pedestalIndex + 1} · [${p.code}]</span>
                </div>
                <p class="exhibit-notes">${escapeHTML(ex.notes)}</p>
                <div class="exhibit-controls">
                  <button class="mini-btn like-mini ${fb.likedByMe ? 'is-liked' : ''}" data-action="like" data-id="${escapeHTML(ex.id)}" title="Like to give Mook feedback">${fb.likedByMe ? '♥' : '♡'} ${fb.likes}</button>
                  <button class="mini-btn" data-action="inspect" data-id="${escapeHTML(ex.id)}">Inspect</button>
                  <button class="mini-btn ${ex.locked ? 'locked-active' : ''}" data-action="toggle-lock" data-id="${escapeHTML(ex.id)}">
                    ${ex.locked ? '🎬 Unlock' : 'Lock Canon'}
                  </button>
                  <button class="mini-btn" data-action="pulse" data-id="${escapeHTML(ex.id)}">Pulse</button>
                </div>
              </div>`;
            })
            .join('')
        : '<div class="empty-slot">No exhibits currently placed.</div>';

      return `<div class="gallery-group"><h3>${escapeHTML(g.shortName)}</h3>${rows}</div>`;
    })
    .join('');
}

function renderTelemetry() {
  const entries = [...curator.getState().telemetry].reverse();
  telemetryListEl.innerHTML = entries
    .map((t) => {
      const p = getPaletteEntry(t.stateCode);
      const timeStr = new Date(t.timestamp).toLocaleTimeString([], { hour12: false });
      return `
      <div class="telemetry-item">
        <span class="telemetry-meta">
          <i class="state-pill" style="background:${p.hex}"></i>
          <strong>[${p.code}]</strong> ${timeStr}
        </span>
        <div class="telemetry-msg">${escapeHTML(t.message)}</div>
      </div>`;
    })
    .join('');
}

function appendChatMessage(sender, text, actionSummary = null, stateCode = null, imageUrl = null) {
  if (!text && !imageUrl) return;
  const row = document.createElement('div');
  row.className = `chat-msg ${sender}`;

  const label = sender === 'user' ? 'YOU (VISITOR)' : sender === 'mush' ? '🍄 MUSH' : 'MOOK';
  const dot =
    sender === 'mook' && stateCode !== null
      ? `<i class="state-pill" style="background:${getPaletteEntry(stateCode).hex}"></i>`
      : sender === 'mush'
        ? `<i class="state-pill" style="background:#52e078"></i>`
        : '';
  const badge = actionSummary ? `<span class="action-badge">${escapeHTML(actionSummary)}</span>` : '';

  row.innerHTML = `
    <div class="chat-msg-head">${dot}<span>${label}</span>${badge}</div>
    <div class="chat-msg-body"></div>
  `;
  const bodyEl = row.querySelector('.chat-msg-body');
  if (text) bodyEl.textContent = text;
  if (imageUrl) {
    const imgEl = document.createElement('img');
    imgEl.src = imageUrl;
    imgEl.alt = 'Shared with Mook';
    imgEl.className = 'chat-msg-img';
    bodyEl.appendChild(imgEl);
  }

  chatLog.appendChild(row);
  chatLog.scrollTop = chatLog.scrollHeight;
}

let lastMushSpoken = '';
function emitBrainResult(res, { speak = true } = {}) {
  if (!res) return;
  if (res.reply) {
    appendChatMessage('mook', res.reply, res.actionSummary, res.stateCode);
    if (speak) voice.speak(res.reply);
  }
  if (res.mushReply && res.mushReply !== lastMushSpoken) {
    lastMushSpoken = res.mushReply;
    const delay = res.reply ? 420 : 0;
    const mushBadge = res.reply ? 'FIRST MATE' : res.actionSummary || '🍄 MUSH';
    setTimeout(() => {
      appendChatMessage('mush', res.mushReply, mushBadge, 4);
    }, delay);
  }
}

// 4. Subscribe to Curatorial State Changes
curator.subscribe((state, eventType) => {
  renderMookStateBadge(state.mookStateCode);
  renderInspector();
  renderTelemetry();
  if (eventType !== 'telemetry') {
    museum.syncExhibits(state.exhibits);
  }
});

renderPaletteLegend();
renderMookStateBadge(curator.getState().mookStateCode);
renderInspector();
renderTelemetry();

const bootGreet = brain.buildStartupGreeting();
appendChatMessage('mook', bootGreet.reply, bootGreet.actionSummary, bootGreet.stateCode);
if (bootGreet.mushReply) {
  setTimeout(() => {
    appendChatMessage('mush', bootGreet.mushReply, 'FIRST MATE · 🍄 SPLAT BRAIN', 4);
  }, 500);
}

// 4b. Studio Points, Mood Meter & Living Workshop Controls
const btnMoodMeter = document.getElementById('btn-mood-meter');
const btnStudioPoints = document.getElementById('btn-studio-points');
const btnSculptNow = document.getElementById('btn-sculpt-now');
const btnPaintNow = document.getElementById('btn-paint-now');
const btnPaintWalls = document.getElementById('btn-paint-walls');
const btnFixNow = document.getElementById('btn-fix-now');
const btnRenovate = document.getElementById('btn-renovate');
const btnExpandRoom = document.getElementById('btn-expand-room');
const btnPlayHalo = document.getElementById('btn-play-halo');

const notebookSkillsEl = document.getElementById('notebook-skills');
const notebookTopicsEl = document.getElementById('notebook-topics');
const notebookEntriesEl = document.getElementById('notebook-entries');

function renderNotebookUI(st = craft.getState()) {
  if (!notebookSkillsEl) return;
  const pPct = Math.min(100, Math.round((st.paintIntoLevel / Math.max(1, st.paintNextNeed)) * 100));
  const sPct = Math.min(100, Math.round((st.sculptIntoLevel / Math.max(1, st.sculptNextNeed)) * 100));
  const techs = st.unlockedTechniques.map((t) => t.name).join(' · ');
  const comps = st.unlockedCompositions.map((c) => c.name).join(' · ');

  const v = vision ? vision.getState() : null;
  notebookSkillsEl.innerHTML = `
    ${v ? `<div class="nb-skill-card" style="grid-column:1/-1;border-color:#2f9fbc;">
      <div class="nb-skill-head"><span>👁 LIVE VIEW → WEIGHTS</span><span>${v.targetName.toUpperCase()}</span></div>
      <div class="nb-skill-sub">${v.thought}</div>
    </div>` : ''}
    <div class="nb-skill-card">
      <div class="nb-skill-head"><span>🎨 PAINTING</span><span>LV.${st.paintLevel}</span></div>
      <div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pPct}%"></div></div>
      <div class="nb-skill-sub"><strong>Unlocked:</strong> ${techs}<br/><strong>Compositions:</strong> ${comps}</div>
    </div>
    <div class="nb-skill-card">
      <div class="nb-skill-head"><span>🗿 SCULPTING</span><span>LV.${st.sculptLevel}</span></div>
      <div class="nb-bar-track"><div class="nb-bar-fill" style="width:${sPct}%"></div></div>
      <div class="nb-skill-sub"><strong>Style DNA:</strong> Ornament ${Math.round(st.genome.sculptTraits.ornamentation * 100)}% · Asymmetry ${Math.round(st.genome.sculptTraits.asymmetry * 100)}% · Detail ${Math.round(st.genome.sculptTraits.detailDensity * 100)}%</div>
    </div>
  `;

  notebookTopicsEl.innerHTML =
    `<span class="nb-topic-chip" style="background:rgba(47,159,188,0.28);border-color:#2f9fbc;">LEARNED IDEAS:</span>` +
    st.learnedTopics.map((t) => `<span class="nb-topic-chip">${escapeHTML(t)}</span>`).join('');

  const items = [...st.notebook].reverse();
  notebookEntriesEl.innerHTML = items
    .map((e) => {
      const canLike = e.kind === 'paint' || e.kind === 'sculpt';
      const nbArtId = `nb:${e.id}`;
      const fb = canLike ? mook.headBrain.getArtworkFeedback(nbArtId) : null;
      return `
      <div class="nb-entry is-${e.kind}">
        ${e.thumb ? `<img class="nb-thumb" src="${escapeHTML(e.thumb)}" alt="${escapeHTML(e.title)}" />` : ''}
        <div class="nb-entry-body">
          <div class="nb-entry-meta"><span>${e.levelTag}</span><span>${e.time}</span></div>
          <div class="nb-entry-head-row">
            <div class="nb-entry-title">${escapeHTML(e.title)}</div>
            ${
              canLike
                ? `<button type="button" class="nb-like-btn ${fb.likedByMe ? 'is-liked' : ''}" data-nb-like="${escapeHTML(nbArtId)}" data-nb-title="${escapeHTML(e.title)}" data-nb-kind="${e.kind === 'sculpt' ? 'mook-sculpture' : 'mook-painting'}" title="Like to give Mook feedback">${fb.likedByMe ? '♥' : '♡'}${fb.likes ? ` ${fb.likes}` : ''}</button>`
                : ''
            }
          </div>
          <div class="nb-entry-note">${escapeHTML(e.note)}</div>
        </div>
      </div>`;
    })
    .join('');
}
craft.subscribe(renderNotebookUI);
renderNotebookUI();

notebookEntriesEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-nb-like]');
  if (!btn) return;
  applyArtworkFeedback(
    {
      artId: btn.dataset.nbLike,
      title: btn.dataset.nbTitle || 'Sketchbook Study',
      kind: btn.dataset.nbKind || 'mook-painting',
      artist: "Mook's Workshop",
    },
    { action: 'toggle-like', speak: false }
  );
});

document.getElementById('btn-practice-sketch')?.addEventListener('click', async () => {
  setFirstPersonUI(false);
  setBrainViewUI(false, { skipPresetReset: true });
  presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === 'workshop'));
  museum.setCameraPreset('workshop');
  const res = await brain.processMessage('Practice sketch');
  emitBrainResult(res);
});

document.getElementById('btn-mook-speak')?.addEventListener('click', () => {
  const beat = mind.generateShowProactiveBeat({
    studioPoints: museum.workshop.getState().points,
    lifeState: life.getState(),
    visionState: vision.getState(),
    craftState: craft.getState(),
  });
  mook.setState(beat.stateCode ?? 3);
  emitBrainResult({ reply: beat.reply, actionSummary: beat.summary, stateCode: beat.stateCode ?? 3, mushReply: beat.mushFollowup });
});

function renderMoodUI(st = life.getState()) {
  if (btnMoodMeter) {
    btnMoodMeter.textContent = `${st.mookMoodMeta.icon} ${st.mookMood}% · ⚡${st.mookEnergy}% · 🍄 ${st.mushMood}%`;
    btnMoodMeter.title = `Mook Mood ${st.mookMood}% · Energy ${st.mookEnergy}% (${st.mookActivity}) · Mush Mood ${st.mushMood}% / Energy ${st.mushEnergy}% · Click to cheer & pep up (+10 mood, +10⚡)!`;
  }
}
life.subscribe(renderMoodUI);
renderMoodUI();

btnMoodMeter?.addEventListener('click', () => {
  life.adjustMood('both', 10, 'Feeling appreciated!');
  life.restoreEnergy('both', 10);
  const st = life.getState();
  appendChatMessage(
    'mook',
    `Thanks for cheering us on! Mood & Energy boosted — Mook ${st.mookMood}% / ${st.mookEnergy}⚡, Mush ${st.mushMood}% / ${st.mushEnergy}⚡.`,
    '♥ CHEERED (+10 MOOD · +10⚡)',
    3
  );
  voice.speak('Thank you! Both Mush and I feel energized!');
});

function renderStudioPointsUI(st = museum.workshop.getState()) {
  if (btnStudioPoints) {
    btnStudioPoints.textContent = `★ ${st.points} PTS`;
  }
  if (btnExpandRoom) {
    const next = museum.workshop.getNextExpansionSpec();
    btnExpandRoom.textContent = next ? `🏗 WING` : `🏗 ${st.expansionCount}W`;
  }
}
museum.workshop.subscribe(renderStudioPointsUI);
renderStudioPointsUI();

btnStudioPoints?.addEventListener('click', () => {
  const res = museum.workshop.awardPoints(20, 'visitor gift');
  life.adjustMood('both', 8, 'Inspired by gift!');
  appendChatMessage(
    'mook',
    `Thank you for the +20 Studio Points (+8 mood)! I now have ${res.points} pts ready for sculpting statues and painting in my Workshop.`,
    `+20 STUDIO PTS (${res.points})`,
    3
  );
  voice.speak('Thank you for the studio points! Ready to sculpt or paint.');
});

btnPaintWalls?.addEventListener('click', async () => {
  const res = await brain.processMessage('Paint the walls a new color');
  emitBrainResult(res);
});

btnFixNow?.addEventListener('click', async () => {
  const res = await brain.processMessage('Fix up the museum');
  emitBrainResult(res);
  renderBrainUI();
});

btnRenovate?.addEventListener('click', async () => {
  const res = await brain.processMessage('Renovate the museum building');
  emitBrainResult(res);
});

btnExpandRoom?.addEventListener('click', async () => {
  const res = await brain.processMessage('Expand museum with a new room');
  emitBrainResult(res);
});

btnPlayHalo?.addEventListener('click', async () => {
  if (panels.haloMatch && !panels.haloMatch.classList.contains('hidden')) {
    panels.haloMatch.classList.add('hidden');
    return;
  }
  setFirstPersonUI(false);
  setBrainViewUI(false, { skipPresetReset: true });
  presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === 'halo'));
  museum.setCameraPreset('halo');
  if (!haloEngine.S || haloEngine.S.result) {
    haloEngine.startMatch({ mode: haloEngine.mode || 'mook-vs-mush', table: haloEngine.table || 'duel' });
  }
  closeArtworkFeedbackCard();
  for (const [key, el] of Object.entries(panels)) {
    if (key === 'haloMatch') el.classList.remove('hidden');
    else el.classList.add('hidden');
  }
  renderHaloMatchUI();
  const res = await brain.processMessage('Play HALO');
  emitBrainResult(res);
});

const STATUE_IDEAS = [
  'Sculpt a golden owl statue',
  'Sculpt a guardian statue with a brass halo',
  'Sculpt a denim robot statue',
  'Sculpt a red and teal dancer statue',
  'Sculpt a cosmic lantern statue',
  'Sculpt a forest spirit creature statue',
];
let statueIdeaIdx = 0;

btnSculptNow?.addEventListener('click', async () => {
  const prompt = STATUE_IDEAS[statueIdeaIdx % STATUE_IDEAS.length];
  statueIdeaIdx += 1;
  setFirstPersonUI(false);
  setBrainViewUI(false, { skipPresetReset: true });
  presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === 'workshop'));
  museum.setCameraPreset('workshop');
  const res = await brain.processMessage(prompt);
  emitBrainResult(res);
  updateGeoSplatStatsUI();
});

const PAINTING_IDEAS = [
  'Paint a sunlit mushroom garden',
  'Paint a Rainbowbrain self portrait',
  'Paint a warm sunset over the council hills',
  'Paint a starry cosmic night sky',
  'Paint a colorful geometric synesthesia study',
];
let paintIdeaIdx = 0;

btnPaintNow?.addEventListener('click', async () => {
  const prompt = PAINTING_IDEAS[paintIdeaIdx % PAINTING_IDEAS.length];
  paintIdeaIdx += 1;
  setFirstPersonUI(false);
  setBrainViewUI(false, { skipPresetReset: true });
  const easelRoom = museum.workshop?.easelRoom || 'workshop';
  if (easelRoom === 'workshop') {
    presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === 'workshop'));
    museum.setCameraPreset('workshop');
  } else if (museum.workshop?.easelPos) {
    presetButtons.forEach((b) => b.classList.remove('active'));
    museum.focusOnPosition(museum.workshop.easelPos.x, museum.workshop.easelPos.z, 1.35);
  }
  const res = await brain.processMessage(prompt);
  emitBrainResult(res);
});

// 5. Top HUD Controls + Through Mook's Eyes (V key) + Inside Mook's Splat Brain (B key)
const btnFirstPerson = document.getElementById('btn-first-person');
const btnBrainView = document.getElementById('btn-brain-view');
const brainPanelTitleEl = document.getElementById('brain-panel-title');
const btnBrainTabMook = document.getElementById('btn-brain-tab-mook');
const btnBrainTabMush = document.getElementById('btn-brain-tab-mush');
const mookBrainViewBodyEl = document.getElementById('mook-brain-view-body');
const mushBrainViewBodyEl = document.getElementById('mush-brain-view-body');
const brainBodyGoalsEl = document.getElementById('brain-body-goals');
const brainStatsGridEl = document.getElementById('brain-stats-grid');
let activeBrainTab = 'mook'; // 'mook' | 'mush'
const v1RadarCanvas = document.getElementById('v1-radar-canvas');
const v1RadarCtx = v1RadarCanvas ? v1RadarCanvas.getContext('2d') : null;
const mookEyeCanvas = document.getElementById('mook-eye-canvas');
const mookEyeCtx = mookEyeCanvas ? mookEyeCanvas.getContext('2d') : null;
const mookEyeSwatchesEl = document.getElementById('mook-eye-swatches');
const mookFoveaLabelEl = document.getElementById('mook-fovea-label');
const brainArtMasteryEl = document.getElementById('brain-art-mastery');
const v1RadarStatusEl = document.getElementById('v1-radar-status');
const brainWmStripEl = document.getElementById('brain-wm-strip');
const brainMotorGridEl = document.getElementById('brain-motor-grid');
const brainNodeListEl = document.getElementById('brain-node-list');
const brainGrowFormEl = document.getElementById('brain-grow-form');
const brainGrowInputEl = document.getElementById('brain-grow-input');

// Live Broca's Area Internal Monologue HUD bar above chat
const innerVoiceBarEl = document.getElementById('inner-voice-bar');
const innerVoiceTagEl = document.getElementById('inner-voice-tag');
const innerVoiceTextEl = document.getElementById('inner-voice-text');
const btnWhisperInner = document.getElementById('btn-whisper-inner');
let whisperInnerEnabled = false;

btnWhisperInner?.addEventListener('click', () => {
  whisperInnerEnabled = !whisperInnerEnabled;
  btnWhisperInner.textContent = whisperInnerEnabled ? '🔊' : '🔇';
  btnWhisperInner.classList.toggle('accent-mini', whisperInnerEnabled);
});

language.onInnerMonologue = (thoughtText, sourceTag) => {
  renderInnerVoiceBar();
  if (whisperInnerEnabled && !voice.isSpeaking) {
    voice.speak(thoughtText);
  }
};

function renderInnerVoiceBar() {
  if (!innerVoiceBarEl || !mook.headBrain) return;
  const snap = mook.headBrain.getSnapshot();
  const brocaPct = Math.min(100, Math.round((snap.brocaActivation || 0) * 100));
  innerVoiceBarEl.classList.toggle('is-thinking', snap.innerVoiceActive);
  if (innerVoiceTagEl) {
    innerVoiceTagEl.textContent = snap.innerVoiceActive
      ? `💭 ${snap.innerVoiceSource} · BROCA ${brocaPct}%`
      : `💭 BROCA'S AREA · STANDBY (${brocaPct}%)`;
  }
  if (innerVoiceTextEl && snap.innerVoiceText) {
    innerVoiceTextEl.textContent = `"${snap.innerVoiceText}"`;
  }
}

function renderV1Radar() {
  if (!v1RadarCtx || !v1RadarCanvas || panels.brain?.classList.contains('hidden')) return;
  const ctx = v1RadarCtx;
  const W = v1RadarCanvas.width;
  const H = v1RadarCanvas.height;
  const rf = vision.retinotopicField;
  const v = vision.getState();

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#070b12';
  ctx.fillRect(0, 0, W, H);

  const cx = W * 0.5;
  const cy = H - 10;
  const maxR = H - 18;

  // Range arcs (1.5m, 3.0m, 4.6m)
  ctx.strokeStyle = 'rgba(0, 245, 160, 0.16)';
  ctx.lineWidth = 1;
  for (const frac of [0.33, 0.66, 1.0]) {
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * frac, -Math.PI * 0.92, -Math.PI * 0.08);
    ctx.stroke();
  }

  // Draw all 15 live retinotopic V1 eye rays (-75°..+75°)
  const rays = rf.rays || [];
  const sliceSpan = (Math.PI * 0.833) / Math.max(1, rays.length);
  for (let i = 0; i < rays.length; i++) {
    const ray = rays[i];
    const norm = ray.normClearance ?? 1;
    // Screen angle: straight ahead = -PI/2; left FOV (+angleOffset in world yaw) = left on screen (-X)
    const midAng = -Math.PI / 2 - ray.angleOffset;
    const rLen = Math.max(8, norm * maxR);

    const col = norm < 0.32 ? '#ff3b5c' : norm < 0.62 ? '#ffb300' : '#00f5a0';
    ctx.fillStyle = norm < 0.32 ? 'rgba(255,59,92,0.34)' : norm < 0.62 ? 'rgba(255,179,0,0.24)' : 'rgba(0,245,160,0.18)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rLen, midAng - sliceSpan * 0.48, midAng + sliceSpan * 0.48);
    ctx.closePath();
    ctx.fill();

    // Hit point / depth dot at end of each ray
    const ex = cx + Math.cos(midAng) * rLen;
    const ey = cy + Math.sin(midAng) * rLen;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(ex, ey, norm < 0.45 ? 3.0 : 2.0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Chosen steering vector arrow from Visual Cortex
  const steerAng = -Math.PI / 2 - ((rf.steerOffsetDeg || 0) * Math.PI) / 180;
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(steerAng) * (maxR * 0.86), cy + Math.sin(steerAng) * (maxR * 0.86));
  ctx.stroke();

  // Mook eye origin dot
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Gaze target caption in bottom-left
  ctx.fillStyle = 'rgba(220, 245, 236, 0.78)';
  ctx.font = 'bold 9px monospace';
  ctx.fillText(`GAZE: ${(v.targetName || 'GALLERY').slice(0, 22).toUpperCase()}`, 8, 13);

  if (v1RadarStatusEl) {
    const rawMode = rf.steeringMode || 'CLEAR';
    const minClr = rf.minClearance ?? 4.6;
    const clr = minClr.toFixed(1);
    const mode = rawMode === 'CLEAR' && minClr < 1.25
      ? `CLOSE (${String(rf.nearestObstacleKind || 'OBJECT').toUpperCase()})`
      : rawMode;
    const degTxt = rf.steerOffsetDeg ? ` (${rf.steerOffsetDeg > 0 ? '+' : ''}${rf.steerOffsetDeg}°)` : '';
    v1RadarStatusEl.textContent = `${mode}${degTxt} · ${clr}m`;
    v1RadarStatusEl.style.color = mode === 'CLEAR' ? '#00f5a0' : minClr < 0.85 ? '#ff5c77' : '#ffb300';
  }

  // Render Mook's REAL live 128×96 3D Artist Eye-Cam POV, live fovea sculpture lock & 5 pigment swatches!
  if (mookEyeCtx && vision.eyePreviewCanvas) {
    mookEyeCtx.drawImage(vision.eyePreviewCanvas, 0, 0, mookEyeCanvas.width, mookEyeCanvas.height);
  }
  if (mookEyeSwatchesEl && vision.artistSight?.swatches) {
    mookEyeSwatchesEl.innerHTML = vision.artistSight.swatches
      .slice(0, 5)
      .map((s) => `<span class="eye-swatch-dot" style="background:${s.hex}" title="${s.name} (${s.pct}%)"></span>`)
      .join('');
  }
  if (mookFoveaLabelEl) {
    const fov = vision.artistSight?.foveaSubject;
    if (fov) {
      const tag = fov.isSculpture ? '🗿' : fov.kind === 'painting' ? '🖼' : '👁';
      mookFoveaLabelEl.textContent = `${tag} ${fov.subject.slice(0, 18).toUpperCase()} · ${fov.distance}m (${fov.retinaPct}%)`;
      mookFoveaLabelEl.style.color = fov.isSculpture ? '#00f5a0' : '#ffd43b';
    } else {
      mookFoveaLabelEl.textContent = `👁 ${(v.targetName || 'GALLERY').slice(0, 22).toUpperCase()}`;
      mookFoveaLabelEl.style.color = 'rgba(220,245,236,0.78)';
    }
  }
}

function renderBrainUI() {
  renderInnerVoiceBar();
  renderV1Radar();
  if (!brainStatsGridEl || !brainNodeListEl || !mook.headBrain) return;
  const snap = mook.headBrain.getSnapshot();
  const ms = mind.getState();
  const ops = museum.getMuseumOpsStatus(curator, life, museum.workshop);
  const brocaPct = Math.min(100, Math.round((snap.brocaActivation || 0) * 100));

  brainStatsGridEl.innerHTML = `
    <div class="nb-skill-card" style="border-color:${ops.dustyCount > 0 ? '#ffb300' : '#00f5a0'};">
      <div class="nb-skill-head"><span>🏛 MUSEUM HEALTH</span><span>${ops.museumHealth}%</span></div>
      <div class="nb-bar-track"><div class="nb-bar-fill" style="width:${ops.museumHealth}%;background:${ops.dustyCount > 0 ? '#ffb300' : '#00f5a0'};"></div></div>
      <div class="nb-skill-sub"><strong>${ops.dustyCount}</strong> dusty · <strong>${ops.bareWallSlots}</strong> bare walls · <strong>${ops.emptyPedestals}</strong> open plinths</div>
    </div>
    <div class="nb-skill-card" style="border-color:${snap.activeNodeColor};">
      <div class="nb-skill-head"><span>🧠 IN-HEAD SPLATS</span><span>${snap.splatCount.toLocaleString()}</span></div>
      <div class="nb-skill-sub"><strong>${snap.totalNodes}</strong> nodes (${snap.coreCount} human regions · ${snap.motorCount} motors · ${snap.memoryCount} memories) · <strong>${snap.synapseCount}</strong> tracts</div>
    </div>
    <div class="nb-skill-card" style="grid-column:1/-1;border-color:${snap.innerVoiceActive ? '#ff3b5c' : '#c76bff'};">
      <div class="nb-skill-head"><span>🗣️ BROCA'S AREA · ${snap.innerVoiceActive ? 'INNER VOICE ON' : 'STANDBY'}</span><span>${brocaPct}% · 🌀 ${ms.chartreuse}%</span></div>
      <div class="nb-skill-sub" style="font-style:italic;color:#ffdce8;">${snap.innerVoiceText ? `"${escapeHTML(snap.innerVoiceText)}"` : 'Waiting for a thought to cross the Arcuate Fasciculus...'}</div>
    </div>
  `;

  if (activeBrainTab === 'mush') {
    if (brainPanelTitleEl) brainPanelTitleEl.textContent = "🍄 MUSH'S BRAIN";
    mookBrainViewBodyEl?.classList.add('hidden');
    mushBrainViewBodyEl?.classList.remove('hidden');
    renderMushBrainUI();
    return;
  }
  if (brainPanelTitleEl) brainPanelTitleEl.textContent = "🧠 MOOK'S BRAIN";
  mookBrainViewBodyEl?.classList.remove('hidden');
  mushBrainViewBodyEl?.classList.add('hidden');

  if (brainBodyGoalsEl) {
    const bm = snap.bodyMotorState || { gaitDrive: 0.5, rightHandDrive: 0.4, leftHandDrive: 0.3, headGazeDrive: 0.45, postureDrive: 0.7 };
    const pct = (v) => Math.min(100, Math.round((v || 0) * 100));
    const hs = snap.haloStats || { wins: 0, losses: 0, aggressionW: 1, defenseW: 1, econW: 1 };
    const openQCount = (snap.openQuestions || []).length;
    const visName = snap.primaryVisitor?.name || null;
    brainBodyGoalsEl.innerHTML = `
      <div class="art-cortex-head">
        <span>🦾 WHOLE-BODY SPLAT CONTROL</span>
        <span>🔒 ${snap.longTermFactCount || 0} VAULTED · ✓ ${snap.predictionErrorCount || 0} CHECKS</span>
      </div>
      <div class="body-motor-grid">
        <div class="body-motor-cell"><span>LEGS</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.gaitDrive)}%;background:#00f5a0;"></div></div></div>
        <div class="body-motor-cell"><span>R-HAND</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.rightHandDrive)}%;background:#ff9824;"></div></div></div>
        <div class="body-motor-cell"><span>L-HAND</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.leftHandDrive)}%;background:#38b6ff;"></div></div></div>
        <div class="body-motor-cell"><span>HEAD/V1</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.headGazeDrive)}%;background:#c76bff;"></div></div></div>
        <div class="body-motor-cell"><span>POSTURE</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.postureDrive)}%;background:#ff4d7d;"></div></div></div>
      </div>
      <div class="body-goal-pills">
        <span class="body-goal-pill">🎯 ${snap.activeGoalSummary || (ops.bareWallSlots > 0 ? `Fill ${ops.bareWallSlots} bare walls` : ops.emptyPedestals > 0 ? `Fill ${ops.emptyPedestals} plinths` : 'Curating live')}</span>
        <span class="body-goal-pill">🃏 HALO ${hs.wins}W-${hs.losses}L</span>
        ${openQCount > 0 ? `<span class="body-goal-pill" style="border-color:#ffd43b;color:#ffe380;">❓ ${openQCount} Open Q</span>` : ''}
        ${visName ? `<span class="body-goal-pill" style="border-color:#ff6b93;color:#ffc4d6;">💛 ${escapeHTML(visName)}</span>` : ''}
      </div>
    `;
  }

  if (brainArtMasteryEl && snap.artMastery) {
    const am = snap.artMastery;
    const cPct = Math.round((am.colorAccuracy || 0.34) * 100);
    const pPct = Math.round((am.proportionControl || 0.30) * 100);
    const fPct = Math.round((am.formComplexity || 0.28) * 100);
    const bPct = Math.round((am.compositionBalance || 0.32) * 100);
    const trendTxt = am.trend > 0 ? ` (+${am.trend}% ↑)` : '';
    const lastTxt = am.lastCritique
      ? `Last ${am.lastCritique.mode}: "${am.lastCritique.subject.slice(0, 22)}" → ${am.lastCritique.overallPct}% eye match${trendTxt}`
      : `Studies: ${am.paintStudies || 0} paint · ${am.sculptStudies || 0} sculpt · ${am.visualEngramCount || 0} visual engrams`;
    const fbSum = snap.artFeedbackSummary || { totalLikes: 0, topArtworks: [], topTags: [] };
    const topLove = fbSum.topArtworks?.[0];
    const tagBit = fbSum.topTags?.length ? ` · Loves: ${fbSum.topTags.map((t) => t.label).join(' & ')}` : '';
    const likesLine =
      fbSum.totalLikes > 0 || fbSum.refineCount > 0
        ? `<span>♥ ${fbSum.totalLikes} visitor like${fbSum.totalLikes === 1 ? '' : 's'}${tagBit}</span><span>${topLove ? `Top: "${escapeHTML(topLove.title.slice(0, 18))}" (♥${topLove.likes})` : ''}</span>`
        : `<span>♡ Click any painting or sculpture to ♥ like &amp; train Mook</span>`;
    brainArtMasteryEl.innerHTML = `
      <div class="art-cortex-head">
        <span>🎨 UNIFIED ART CORTEX (PAINT &amp; SCULPT)</span>
        <span>LV.${am.artLevel} · ${am.overallMasteryPct}% · ${am.visualEngramCount || 0} ENGRAMS</span>
      </div>
      <div class="art-cortex-bars">
        <div class="art-bar-item"><span>COLOR</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${cPct}%;background:#ff9824;"></div></div><em>${cPct}%</em></div>
        <div class="art-bar-item"><span>SHAPE</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pPct}%;background:#00f5a0;"></div></div><em>${pPct}%</em></div>
        <div class="art-bar-item"><span>FORM</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${fPct}%;background:#00e5ff;"></div></div><em>${fPct}%</em></div>
        <div class="art-bar-item"><span>BAL.</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${bPct}%;background:#c76bff;"></div></div><em>${bPct}%</em></div>
      </div>
      <div class="art-cortex-sub">${escapeHTML(lastTxt)}</div>
      <div class="art-cortex-likes">${likesLine}</div>
    `;
  }

  if (brainWmStripEl) {
    const wm = snap.workingMemory || [];
    brainWmStripEl.innerHTML =
      `<span class="wm-chip" style="background:rgba(52,130,255,0.34);font-weight:700;">PFC WORKING MEMORY:</span>` +
      (wm.length
        ? wm.map((w) => `<span class="wm-chip">${w}</span>`).join('')
        : `<span class="wm-chip" style="opacity:0.65;">sunlit gallery</span>`);
  }

  if (brainMotorGridEl && Array.isArray(snap.motors)) {
    brainMotorGridEl.innerHTML = snap.motors
      .map((m) => {
        const pct = Math.min(100, Math.round((m.activation || 0) * 100));
        return `
        <div class="brain-motor-card" style="border-left-color:${m.color};">
          <div class="brain-motor-head"><span>${m.icon} ${m.shortName}</span><span>${pct}%</span></div>
          <div class="nb-bar-track" style="margin-bottom:2px;"><div class="nb-bar-fill" style="width:${pct}%;background:${m.color};"></div></div>
          <div class="brain-motor-actions">
            <span class="brain-motor-weight">w=${(m.weight ?? 1).toFixed(2)}</span>
            <div class="brain-motor-btns">
              <button type="button" class="mini-btn" data-motor-fire="${m.id}" title="Fire ${m.name} now">FIRE</button>
              <button type="button" class="mini-btn" data-motor-train="${m.id}:0.18" title="Hebbian reward (+)">+</button>
              <button type="button" class="mini-btn" data-motor-train="${m.id}:-0.18" title="Hebbian inhibit (−)">−</button>
            </div>
          </div>
        </div>`;
      })
      .join('');
  }

  const nonMotors = snap.nodes.filter((n) => n.layer !== 'motor');
  const orderedNodes = [...nonMotors.filter((n) => n.isCore), ...nonMotors.filter((n) => !n.isCore).reverse()];
  brainNodeListEl.innerHTML = orderedNodes
    .map((n) => {
      const pct = Math.min(100, Math.round((n.activation || 0) * 100));
      return `
      <button type="button" class="brain-node-card ${n.id === snap.activeNodeId ? 'is-active' : ''}" style="border-left-color:${n.color};" data-brain-node="${n.id}">
        <div class="brain-node-top">
          <span>${n.isCore ? '◈' : '✦'} ${escapeHTML(n.title)}</span>
          <span class="brain-node-tag">${pct}% · ${n.isCore ? (n.regionTag || 'CORTEX') : String(n.source || 'memory').toUpperCase()}</span>
        </div>
        <div class="brain-node-desc">${escapeHTML(n.detail)}</div>
      </button>`;
    })
    .join('');
}

mook.headBrain.subscribe(() => {
  renderInnerVoiceBar();
  if (activeFeedbackArt && !artFeedbackCard?.classList.contains('hidden')) {
    renderArtworkFeedbackCard(null);
  }
  // Never rewrite #panel-brain DOM while the user is focused/typing inside the memory box!
  if (!panels.brain?.classList.contains('hidden') && document.activeElement !== brainGrowInputEl) {
    renderBrainUI();
  }
});
mush.headBrain?.subscribe?.(() => {
  if (!panels.brain?.classList.contains('hidden') && activeBrainTab === 'mush') {
    renderMushBrainUI();
  }
});
mind.subscribe(() => {
  if (!panels.brain?.classList.contains('hidden') && document.activeElement !== brainGrowInputEl) {
    renderBrainUI();
  }
});
renderBrainUI();

function renderMushBrainUI() {
  if (!mushBrainViewBodyEl || !mush?.headBrain) return;
  const ms = mush.headBrain.getSnapshot();
  const hs = ms.haloStats || { wins: 0, losses: 0, aggressionW: 0.92, defenseW: 1.18, econW: 1.1 };
  const bm = ms.bodyMotorState || { hopEnergy: 0.4, tacticalFocus: 0.3, empathyGlow: 0.4, banterPulse: 0.2 };
  const pct = (v) => Math.min(100, Math.round((v || 0) * 100));

  mushBrainViewBodyEl.innerHTML = `
    <div class="brain-stats-grid">
      <div class="nb-skill-card" style="border-color:#52e078;">
        <div class="nb-skill-head"><span>🍄 MYCELIAL SPLATS</span><span>${ms.splatCount.toLocaleString()}</span></div>
        <div class="nb-skill-sub"><strong>${ms.totalNodes}</strong> nodes (${ms.coreCount} lobes · ${ms.motorCount} motors · ${ms.memoryCount} cap memories) · <strong>${ms.synapseCount}</strong> filaments</div>
      </div>
      <div class="nb-skill-card" style="border-color:#3b79e0;">
        <div class="nb-skill-head"><span>🃏 HALO TACTICIAN</span><span>${hs.wins}W-${hs.losses}L</span></div>
        <div class="nb-skill-sub">ATK ${hs.aggressionW} · DEF ${hs.defenseW} · ECON ${hs.econW} · Quests answered: <strong>${ms.questsAnswered}</strong></div>
      </div>
      <div class="nb-skill-card" style="grid-column:1/-1;border-color:#00e5ff;">
        <div class="nb-skill-head"><span>🗣️ MUSH INNER VOICE</span><span>${ms.innerVoiceSource}</span></div>
        <div class="nb-skill-sub" style="font-style:italic;color:#d6fff0;">"${ms.innerVoiceText}"</div>
      </div>
    </div>
    <div class="brain-body-card" style="border-left-color:#52e078;">
      <div class="art-cortex-head"><span>🍄 MUSH FLOUR-SACK BODY CONTROL</span><span>${hs.lastLesson ? hs.lastLesson.slice(0, 32) : 'Queen Bloom Ready'}</span></div>
      <div class="body-motor-grid" style="grid-template-columns:repeat(4,1fr);">
        <div class="body-motor-cell"><span>HOP</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.hopEnergy)}%;background:#52e078;"></div></div></div>
        <div class="body-motor-cell"><span>HALO AI</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.tacticalFocus)}%;background:#3b79e0;"></div></div></div>
        <div class="body-motor-cell"><span>EMPATHY</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.empathyGlow)}%;background:#ff6b8b;"></div></div></div>
        <div class="body-motor-cell"><span>BANTER</span><div class="nb-bar-track"><div class="nb-bar-fill" style="width:${pct(bm.banterPulse)}%;background:#00e5ff;"></div></div></div>
      </div>
    </div>
    <div class="brain-section-label">MUSH CAP LOBES &amp; MYCELIAL MEMORIES (CLICK TO FIRE)</div>
    <div class="brain-node-list">
      ${ms.nodes
        .filter((n) => n.layer !== 'motor')
        .map(
          (n) => `
          <button type="button" class="brain-node-card" style="border-left-color:${n.color};" data-mush-node="${n.id}">
            <div class="brain-node-top">
              <span>${n.isCore ? '🍄' : '✦'} ${n.title}</span>
              <span class="brain-node-tag">${Math.min(100, Math.round((n.activation || 0.3) * 100))}%</span>
            </div>
            <div class="brain-node-desc">${n.detail || ''}</div>
          </button>`
        )
        .join('')}
    </div>
  `;
}

mushBrainViewBodyEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-mush-node]');
  if (!btn || !mush?.headBrain) return;
  const node = mush.headBrain.getAllNodes().find((n) => n.id === btn.dataset.mushNode);
  if (!node) return;
  mush.headBrain.fireNode(node.id, 1.3, `Fired "${node.title}" inside my cap — ${node.detail}`);
  mush.triggerEureka(2.2);
  appendChatMessage('mush', `${node.title}: ${node.detail}`, '🍄 MUSH SPLAT BRAIN', 4);
  renderMushBrainUI();
});

function setBrainViewUI(enabled, { skipPresetReset = false, target = null } = {}) {
  const on = Boolean(enabled);
  if (target === 'mook' || target === 'mush') {
    activeBrainTab = target;
  }
  btnBrainTabMook?.classList.toggle('active', activeBrainTab === 'mook');
  btnBrainTabMush?.classList.toggle('active', activeBrainTab === 'mush');
  if (on && museum.firstPerson) {
    setFirstPersonUI(false);
  }
  if (!on && skipPresetReset) {
    museum.brainView = false;
    museum._lastBrainHeadPos = null;
    museum.controls.minDistance = 2.0;
    mook.setBrainView(false);
    mush.setBrainView(false);
  } else {
    museum.setBrainViewMode(on, mook, mush, activeBrainTab);
  }
  if (btnBrainView) {
    btnBrainView.classList.toggle('brain-active', on);
    btnBrainView.textContent = on ? '🧠 EXIT BRAIN' : '🧠 BRAIN';
  }
  if (on) {
    closeArtworkFeedbackCard();
    presetButtons.forEach((b) => b.classList.remove('active'));
    renderBrainUI();
    for (const [key, el] of Object.entries(panels)) {
      el?.classList.toggle('hidden', key !== 'brain');
    }
  } else if (panels.brain) {
    panels.brain.classList.add('hidden');
  }
}

btnBrainTabMook?.addEventListener('click', () => setBrainViewUI(true, { target: 'mook' }));
btnBrainTabMush?.addEventListener('click', () => setBrainViewUI(true, { target: 'mush' }));

document.getElementById('btn-brain-fill-goal')?.addEventListener('click', () => {
  const res = brain.runSelfDrivenGoalStep();
  if (res) {
    emitBrainResult(res);
    renderBrainUI();
    updateGeoSplatStatsUI();
  }
});

// --- CANONICAL HALO ALIQUID NIHIL LIVE TABLE UI ---
const haloTableRootEl = document.getElementById('halo-table-root');
const haloTableUI = haloTableRootEl
  ? new HaloTableUI({
      container: haloTableRootEl,
      engine: haloEngine,
      haloGallery,
      onStateChanged: () => renderBrainUI(),
    })
  : null;

function renderHaloMatchUI(snap = haloEngine.getSnapshot()) {
  if (!haloTableUI) return;
  if (!snap || !snap.S) {
    haloEngine.startMatch({ mode: haloEngine.mode || 'mook-vs-mush', table: haloEngine.table || 'duel', autoPlay: true });
    return;
  }
  haloTableUI.render(snap);
}

haloEngine.subscribe((snap) => {
  if (!panels.haloMatch?.classList.contains('hidden')) {
    renderHaloMatchUI(snap);
  }
});

btnBrainView?.addEventListener('click', () => {
  setBrainViewUI(!museum.brainView);
  btnBrainView.blur();
});

const btnBrainWire = document.getElementById('btn-brain-wire');
btnBrainWire?.addEventListener('mousedown', (e) => e.preventDefault());

brainGrowFormEl?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const topic = brainGrowInputEl.value.trim();
  if (!topic) {
    brainGrowInputEl.focus();
    return;
  }
  brainGrowInputEl.value = '';
  const res = await brain.processMessage(`Build a thought about ${topic}`);
  emitBrainResult(res);
  renderBrainUI();
  updateGeoSplatStatsUI();
  brainGrowInputEl.focus();
});

document.getElementById('btn-brain-run')?.addEventListener('click', () => {
  const res = brain.runSplatBrainStep({ force: true });
  emitBrainResult(res);
  renderBrainUI();
  updateGeoSplatStatsUI();
});

document.getElementById('btn-brain-think')?.addEventListener('click', () => {
  language.generateLiveInnerMonologue({
    mook,
    sensors: brain.getBrainSensors(),
    mindState: mind.getState(),
    visionState: vision.getState(),
    craftState: craft.getState(),
  });
  mook.triggerEureka(2.2);
  renderBrainUI();
});

brainMotorGridEl?.addEventListener('click', (e) => {
  const fireBtn = e.target.closest('[data-motor-fire]');
  if (fireBtn) {
    const motorId = fireBtn.dataset.motorFire;
    const sensors = brain.getBrainSensors();
    const motor = mook.headBrain.getAllNodes().find((n) => n.id === motorId);
    const topMemory = mook.headBrain.pickInspiringMemory();
    mook.headBrain.fireNode(motorId, 1.3);
    const decision = {
      motorId,
      motor: motor || { id: motorId, icon: '⚡', shortName: motorId.toUpperCase() },
      activation: 1.0,
      topLobe: { shortName: 'DIRECT FIRE' },
      topMemory,
      traceSummary: `MANUAL FIRE → ${motor?.icon || '⚡'} ${motor?.shortName || motorId}`,
    };
    mook.headBrain.lastDecision = decision;
    const res = brain.executeMotorDecision(decision, sensors);
    emitBrainResult(res);
    renderBrainUI();
    updateGeoSplatStatsUI();
    return;
  }
  const trainBtn = e.target.closest('[data-motor-train]');
  if (trainBtn) {
    const [motorId, deltaStr] = trainBtn.dataset.motorTrain.split(':');
    const delta = Number(deltaStr);
    const updated = mook.headBrain.reinforceMotor(motorId, delta, delta > 0 ? 'visitor reward' : 'visitor inhibit');
    if (updated) {
      renderBrainUI();
      updateGeoSplatStatsUI();
    }
  }
});

document.getElementById('btn-brain-synth')?.addEventListener('click', async () => {
  const res = await brain.processMessage('Grow your brain');
  emitBrainResult(res);
  updateGeoSplatStatsUI();
});

document.getElementById('btn-brain-brooch')?.addEventListener('click', async () => {
  const res = await brain.processMessage('Fidget brooch');
  emitBrainResult(res);
});

brainNodeListEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-brain-node]');
  if (!btn) return;
  const nodeId = btn.dataset.brainNode;
  const node = mook.headBrain.getAllNodes().find((n) => n.id === nodeId);
  if (!node) return;
  mook.headBrain.fireNode(node.id, 1.25, node.detail);
  mook.setState(node.synCode ?? 6);
  mook.triggerEureka(2.5);
  const line = mind.speakAboutBrainNode(node);
  emitBrainResult({ reply: line, actionSummary: `🧠 FIRED → ${node.shortName}`, stateCode: node.synCode ?? 6 });
});

const PRESET_TOAST_LABELS = {
  exterior: '🏛 MUSEUM GROUNDS · EXTERIOR',
  'gallery-1': '1000 · GEOMETRY HALL',
  'gallery-2': '0100 · CHARACTER TOKENS (Main Hall)',
  'gallery-3': '0010 · EMERGENT MATRIX (Live Projection Wall)',
  workshop: "🎨 MOOK'S WORKSHOP",
  halo: '🃏 HALO CARD TABLE',
  cabin: "🏡 MOOK & MUSH'S COZY CABIN",
  episodes: '🎬 SEASON 1 EPISODE WING (EP. 1–17)',
  'follow-mook': '0001 · FOLLOWING MOOK',
  'wing-1': '✦ EAST SCULPTURE ROTUNDA',
  'wing-2': '🌿 NORTH CONSERVATORY',
  'wing-3': '🎨 WEST ATELIER LOFT',
  'wing-4': '☀ SOUTH COLONNADE PAVILION',
};

function setFirstPersonUI(enabled, { skipPresetReset = false } = {}) {
  if (enabled && museum.brainView) {
    setBrainViewUI(false, { skipPresetReset: true });
  }
  if (!enabled && skipPresetReset) {
    museum.firstPerson = false;
    museum.fpWalkTarget = null;
    museum.controls.enabled = true;
    visitor.setFirstPersonHidden(false);
  } else {
    museum.setFirstPerson(enabled, visitor);
  }
  btnFirstPerson.classList.toggle('fp', enabled);
  btnFirstPerson.textContent = enabled ? '👁 3RD-P' : '👁 1ST-P';
  if (enabled) {
    presetButtons.forEach((b) => b.classList.remove('active'));
  }
}

btnFirstPerson.addEventListener('click', () => {
  setFirstPersonUI(!museum.firstPerson);
  btnFirstPerson.blur();
});

window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.code === 'KeyV' && !e.repeat) {
    setFirstPersonUI(!museum.firstPerson);
  } else if (e.code === 'KeyB' && !e.repeat) {
    setBrainViewUI(!museum.brainView);
  }
});

presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const presetId = btn.dataset.preset;
    if (!presetId) return;
    const wasFirstPerson = museum.firstPerson;
    setBrainViewUI(false, { skipPresetReset: true });
    presetButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const p = museum.setCameraPreset(presetId);
    // Teleport the Visitor Avatar (NEVER Mook — Mook stays 100% autonomous!) into the chosen room!
    if (p?.walkPos && presetId !== 'follow-mook') {
      visitor.teleportTo(p.walkPos.x, p.walkPos.z, p.yaw ?? Math.PI);
    }

    if (wasFirstPerson && presetId !== 'exterior' && presetId !== 'follow-mook') {
      setFirstPersonUI(true);
      museum.fpYaw = p?.yaw ?? Math.PI;
      museum.fpPitch = -0.04;
    } else {
      setFirstPersonUI(false, { skipPresetReset: true });
    }
    showRoomToast(PRESET_TOAST_LABELS[presetId] || presetId.toUpperCase());
    btn.blur();
  });
});

document.getElementById('btn-toggle-notebook')?.addEventListener('click', () => {
  renderNotebookUI();
  openPanel('notebook');
});
document.getElementById('btn-toggle-episodes').addEventListener('click', () => {
  openPanel('episodes');
  renderEpisodeGuide();
});
document.getElementById('btn-enter-ep-wing').addEventListener('click', () => {
  setFirstPersonUI(false);
  presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === 'episodes'));
  museum.setCameraPreset('episodes');
});
document.getElementById('btn-toggle-halo').addEventListener('click', () => {
  openPanel('halo');
  renderHaloBinderGrid();
});
document.getElementById('btn-toggle-geosplat').addEventListener('click', () => {
  updateGeoSplatStatsUI();
  openPanel('geosplat');
});
document.getElementById('btn-toggle-inspector').addEventListener('click', () => openPanel('inspector'));
document.getElementById('btn-toggle-telemetry').addEventListener('click', () => openPanel('telemetry'));
document.getElementById('btn-toggle-settings').addEventListener('click', () => openPanel('settings'));

document.querySelectorAll('.close-panel').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.close;
    if (id === 'panel-brain' && museum.brainView) {
      setBrainViewUI(false);
      return;
    }
    document.getElementById(id)?.classList.add('hidden');
  });
});

document.getElementById('btn-stewardship').addEventListener('click', async () => {
  const res = await brain.processMessage('Run stewardship');
  appendChatMessage('mook', res.reply, res.actionSummary, res.stateCode);
  voice.speak(res.reply);
});

// Autonomous Living Agency Toggle (ON by default so Mook & Mush genuinely live in the museum!)
let autoBuildEnabled = true;
const btnAutoBuild = document.getElementById('btn-autobuild');

async function triggerAutonomousBuild() {
  const res = await brain.processMessage('Build on your own');
  emitBrainResult(res);
  updateGeoSplatStatsUI();
}

btnAutoBuild.addEventListener('click', () => {
  if (fieldMode) {
    freeField?.togglePause();
    return;
  }
  autoBuildEnabled = !autoBuildEnabled;
  btnAutoBuild.textContent = autoBuildEnabled ? 'ALIVE' : 'PAUSED';
  btnAutoBuild.classList.toggle('active', autoBuildEnabled);
  if (autoBuildEnabled) {
    const beat = brain.runAutonomousLifeBeat();
    if (beat?.reply || beat?.mushReply) {
      emitBrainResult(beat, { speak: false });
    }
  }
});

document.getElementById('btn-build-now').addEventListener('click', () => {
  triggerAutonomousBuild();
});

document.getElementById('btn-export-state').addEventListener('click', () => {
  const blob = new Blob([curator.exportJSON()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mook-museum-state-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('btn-reset-state').addEventListener('click', () => {
  curator.reset();
  matrix.syncExhibits(curator.getExhibits());
  museum.syncExhibits(curator.getExhibits());
  mook.setState(0);
  appendChatMessage('mook', 'Museum manifest reset to v0.1 canonical defaults.', 'STATE RESET', 0);
});

// Inspector card quick actions
exhibitListEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const ex = curator.findExhibit(btn.dataset.id);
  if (!ex) return;

  if (btn.dataset.action === 'like') {
    const reg = museum.getArtworkById(`exhibit:${ex.id}`);
    applyArtworkFeedback(
      {
        artId: `exhibit:${ex.id}`,
        title: ex.name,
        kind: ex.builtByMook ? 'mook-sculpture' : 'exhibit',
        artist: ex.builtByMook ? "Mook's Workshop" : 'GEO_SPLAT Collection',
        pos: reg?.pos || null,
        styleMeta: { builtByMook: Boolean(ex.builtByMook) },
      },
      { action: 'toggle-like', speak: false }
    );
    return;
  }

  let cmd = '';
  if (btn.dataset.action === 'inspect') cmd = `Inspect ${ex.name}`;
  if (btn.dataset.action === 'toggle-lock') cmd = `${ex.locked ? 'Unlock' : 'Lock'} ${ex.name}`;
  if (btn.dataset.action === 'pulse') cmd = `Pulse ${ex.name}`;

  if (cmd) {
    const res = await brain.processMessage(cmd);
    appendChatMessage('mook', res.reply, res.actionSummary, res.stateCode);
    voice.speak(res.reply);
  }
});

// 6. Raycast Workshop, HALO Station, Clickable Doorways, Pedestals & Episode Bays
// Track drag distance so orbiting/looking around never triggers an accidental doorway or pedestal click!
let canvasPointerDown = null;
museum.renderer.domElement.addEventListener('pointerdown', (e) => {
  canvasPointerDown = { x: e.clientX, y: e.clientY };
});

let lastDoorHoverCheck = 0;
museum.renderer.domElement.addEventListener('pointermove', (e) => {
  const now = performance.now();
  if (now - lastDoorHoverCheck < 65) return;
  lastDoorHoverCheck = now;
  const hit = museum.pickSceneInteraction(e.clientX, e.clientY, visitor);
  museum.setHoveredDoorway(hit?.kind === 'door' ? hit.door : null);
  museum.renderer.domElement.style.cursor = hit ? 'pointer' : '';
});

museum.renderer.domElement.addEventListener('click', async (e) => {
  if (canvasPointerDown) {
    const moved = Math.hypot(e.clientX - canvasPointerDown.x, e.clientY - canvasPointerDown.y);
    canvasPointerDown = null;
    if (moved > 7) return;
  }

  // Unified TRUE nearest-hit raycaster: working doors in front of bays/pedestals ALWAYS open & walk Visitor through!
  const hit = museum.pickSceneInteraction(e.clientX, e.clientY, visitor);
  if (!hit) return;

  if (hit.kind === 'door') {
    museum.doorSystem.openDoor(hit.door, visitor.getPosition(), 5.5);
    if (hit.walkPos) {
      visitor.walkPath([new THREE.Vector3(hit.door.x, 0.04, hit.door.z), hit.walkPos], hit.yaw);
    }
    if (!museum.firstPerson && hit.preset) {
      setBrainViewUI(false, { skipPresetReset: true });
      presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === hit.preset));
      museum.setCameraPreset(hit.preset);
    }
    showRoomToast(hit.label || 'DOOR OPENED');
    return;
  }

  if (hit.kind === 'halo' && hit.action === 'play-halo') {
    btnPlayHalo?.click();
    return;
  }
  if (hit.kind === 'workshop') {
    if (hit.action === 'sculpt') btnSculptNow?.click();
    if (hit.action === 'paint') btnPaintNow?.click();
    return;
  }
  if (hit.kind === 'episode' && hit.bay) {
    if (hit.action === 'watch') openEpisodeModal(hit.bay.ep.ep);
    else visitEpisodeBay(hit.bay.ep.ep, { speak: true });
    return;
  }
  if (hit.kind === 'pedestal' && hit.ped?.exhibitId) {
    const ex = curator.findExhibit(hit.ped.exhibitId);
    if (!ex) return;
    const reg = museum.getArtworkById(`exhibit:${ex.id}`);
    openArtworkFeedbackCard({
      artId: `exhibit:${ex.id}`,
      exhibitId: ex.id,
      title: ex.name,
      artist: ex.builtByMook ? "Mook's Workshop" : 'GEO_SPLAT Collection',
      medium: ex.builtByMook ? 'Mook 3D GEO_SPLAT Sculpture' : 'GEO_SPLAT Pedestal Exhibit',
      kind: ex.builtByMook ? 'mook-sculpture' : 'exhibit',
      notes: ex.notes || '',
      pos: reg?.pos || hit.ped.topPosition.clone().add(new THREE.Vector3(0, 0.65, 0)),
      standPos: reg?.standPos || hit.ped.inspectPosition.clone(),
      lookAt: reg?.lookAt || hit.ped.topPosition.clone().add(new THREE.Vector3(0, 0.6, 0)),
      styleMeta: { builtByMook: Boolean(ex.builtByMook) },
    });
    return;
  }
  if (hit.kind === 'artwork' && hit.artwork) {
    const a = hit.artwork;
    openArtworkFeedbackCard({
      ...a,
      notes:
        a.kind === 'mook-painting'
          ? 'Painted live by Mook and hung on the gallery wall. Like or tag specific traits to train his Splat Brain!'
          : a.kind === 'orig-sculpture'
            ? 'Restored original 3D museum sculpture. Liking tells Mook which forms & materials to learn from!'
            : 'Restored live-painted GeoV collection work. Liking teaches Mook your taste in color & composition!',
    });
    return;
  }
});

// 6b. Season 1 Episode Exhibition Guide & Screening Modal (Ep. 1–17)
const episodeSearchEl = document.getElementById('episode-search');
const episodeGuideListEl = document.getElementById('episode-guide-list');
const episodeGuideStatsEl = document.getElementById('episode-guide-stats');
const episodeModalEl = document.getElementById('episode-modal');
const epModalIframe = document.getElementById('ep-modal-iframe');
const epModalDot = document.getElementById('ep-modal-dot');
const epModalTag = document.getElementById('ep-modal-tag');
const epModalTitle = document.getElementById('ep-modal-title');
const epModalSubtitle = document.getElementById('ep-modal-subtitle');
const epModalMeta = document.getElementById('ep-modal-meta');
const epModalSynopsis = document.getElementById('ep-modal-synopsis');
const epModalArtifactTitle = document.getElementById('ep-modal-artifact-title');
const epModalArtifactNote = document.getElementById('ep-modal-artifact-note');
const epModalCast = document.getElementById('ep-modal-cast');
const epModalQuote = document.getElementById('ep-modal-quote');
const epModalYoutube = document.getElementById('btn-ep-youtube');

let activeModalEp = 1;

function visitEpisodeBay(epNum, { speak = true } = {}) {
  const bay = museum.focusEpisode(epNum);
  if (!bay) return;
  setFirstPersonUI(false);
  presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === 'episodes'));
  mook.setState(bay.ep.stateCode);
  mook.moveTo(bay.mookPos, bay.lookAt);
  if (speak) {
    const msg = `Bay ${bay.ep.ep} · "${bay.ep.title}" (${bay.ep.subtitle}). ${bay.ep.mookQuote}`;
    appendChatMessage('mook', msg, `EP. ${bay.ep.ep} EXHIBITION`, bay.ep.stateCode);
    voice.speak(msg);
  }
}

function openEpisodeModal(epNum) {
  const ep = getEpisodeByNumber(epNum);
  if (!ep) return;
  activeModalEp = ep.ep;

  const p = getPaletteEntry(ep.stateCode);
  epModalDot.style.backgroundColor = ep.accentHex || p.hex;
  epModalTag.textContent = `EPISODE ${String(ep.ep).padStart(2, '0')}`;
  epModalTitle.textContent = ep.title;
  epModalSubtitle.textContent = ep.subtitle;
  epModalMeta.textContent = `${ep.runtime} · ${ep.location} · AIR DATE ${ep.publishedAt}`;
  epModalSynopsis.textContent = ep.synopsis;
  epModalArtifactTitle.textContent = ep.artifactTitle;
  epModalArtifactNote.textContent = ep.artifactNote;
  epModalCast.innerHTML = ep.characters.map((c) => `<span class="cast-chip">${c}</span>`).join('');
  epModalQuote.textContent = `Mook: "${ep.mookQuote}"`;
  epModalYoutube.href = `https://www.youtube.com/watch?v=${ep.videoId}`;
  epModalIframe.src = `https://www.youtube-nocookie.com/embed/${ep.videoId}?rel=0`;

  episodeModalEl.classList.remove('hidden');
}

function closeEpisodeModal() {
  episodeModalEl.classList.add('hidden');
  epModalIframe.src = '';
}

document.getElementById('btn-close-episode-modal').addEventListener('click', closeEpisodeModal);
episodeModalEl.addEventListener('click', (e) => {
  if (e.target === episodeModalEl) closeEpisodeModal();
});
document.getElementById('btn-ep-prev').addEventListener('click', () => {
  openEpisodeModal(activeModalEp > 1 ? activeModalEp - 1 : 17);
});
document.getElementById('btn-ep-next').addEventListener('click', () => {
  openEpisodeModal(activeModalEp < 17 ? activeModalEp + 1 : 1);
});
document.getElementById('btn-ep-visit-bay').addEventListener('click', () => {
  const targetEp = activeModalEp;
  closeEpisodeModal();
  visitEpisodeBay(targetEp, { speak: true });
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!episodeModalEl.classList.contains('hidden')) closeEpisodeModal();
    if (!artFeedbackCard?.classList.contains('hidden')) closeArtworkFeedbackCard();
  }
});

function renderEpisodeGuide() {
  const q = (episodeSearchEl.value || '').trim().toLowerCase();
  const filtered = EPISODES_1_17.filter((ep) => {
    if (!q) return true;
    return (
      String(ep.ep).includes(q) ||
      ep.title.toLowerCase().includes(q) ||
      ep.subtitle.toLowerCase().includes(q) ||
      ep.location.toLowerCase().includes(q) ||
      ep.artifactTitle.toLowerCase().includes(q) ||
      ep.characters.some((c) => c.toLowerCase().includes(q)) ||
      ep.synopsis.toLowerCase().includes(q)
    );
  });

  episodeGuideStatsEl.textContent = `Showing ${filtered.length} of ${EPISODES_1_17.length} Season 1 Exhibitions (North Wing)`;
  episodeGuideListEl.innerHTML = filtered
    .map(
      (ep) => `
      <div class="episode-card-item" style="border-left-color:${ep.accentHex}">
        <img class="episode-card-thumb" src="${ep.thumbnail}" alt="Ep ${ep.ep}: ${ep.title}" loading="lazy" data-ep-watch="${ep.ep}" />
        <div class="episode-card-info">
          <div class="episode-card-head">
            <span class="episode-card-title">Ep. ${ep.ep} · ${ep.title}</span>
            <span class="episode-card-time">${ep.runtime}</span>
          </div>
          <div class="episode-card-sub">${ep.subtitle}</div>
          <div class="episode-card-artifact">✦ ${ep.artifactTitle}</div>
          <div class="episode-card-actions">
            <button class="mini-btn" data-ep-visit="${ep.ep}">Visit 3D Bay</button>
            <button class="mini-btn" data-ep-watch="${ep.ep}">▶ Watch &amp; Plaque</button>
          </div>
        </div>
      </div>`
    )
    .join('');
}

episodeSearchEl.addEventListener('input', renderEpisodeGuide);
episodeGuideListEl.addEventListener('click', (e) => {
  const visitBtn = e.target.closest('[data-ep-visit]');
  if (visitBtn) {
    visitEpisodeBay(Number(visitBtn.dataset.epVisit), { speak: true });
    return;
  }
  const watchEl = e.target.closest('[data-ep-watch]');
  if (watchEl) {
    openEpisodeModal(Number(watchEl.dataset.epWatch));
  }
});
renderEpisodeGuide();

// 7. Chat Form Submission (focus-preserving, anti-double-submit, reliable Send button!)
let chatSubmitting = false;

function sanitizeDuplicatedTail(raw) {
  let s = String(raw || '').trim();
  // Guard against browser IME/focus glitches that duplicate the trailing clause (e.g. "play today?play today")
  const dupQ = s.match(/^(.+?\?)\s*([^?]{4,})$/);
  if (dupQ && dupQ[1].toLowerCase().includes(dupQ[2].trim().toLowerCase())) {
    s = dupQ[1].trim();
  }
  return s;
}

async function submitChatMessage() {
  if (chatSubmitting) return;
  const text = sanitizeDuplicatedTail(chatInput.value);
  const imgFile = pendingImageFile;
  if (!text && !imgFile) {
    chatInput.focus();
    return;
  }
  chatSubmitting = true;
  chatInput.value = '';
  clearPendingChatImage();
  // Uncollapse chat log when user submits so they see Mook's answer clearly
  setChatOpen(true);
  if (btnChatCollapse) btnChatCollapse.textContent = '−';
  // Keep focus locked in the input box immediately so the user can keep typing without re-clicking!
  chatInput.focus();

  try {
    let imageAnalysis = null;
    if (imgFile) {
      imageAnalysis = await analyzeVisitorImage(imgFile, imgFile.name || 'visitor-image.png');
    }
    const displayText = text || 'Shared an image with Mook';
    const observationReply = imageAnalysis ? null : freeField?.replyAboutMeadow(text);
    const gift = observationReply ? 0 : 15 + Math.min(15, Math.floor(displayText.length / 4)) + (imageAnalysis ? 10 : 0);
    const awarded = gift ? museum.workshop.awardPoints(gift, imageAnalysis ? 'visitor image & chat' : 'visitor message') : null;
    if (gift) life.adjustMood('both', imageAnalysis ? 10 : 6);
    appendChatMessage(
      'user',
      displayText,
      awarded ? `+${awarded.delta} PTS${imageAnalysis ? ' · 📷 IMAGE' : ''}` : null,
      null,
      imageAnalysis?.dataUrl || null
    );

    const res = await brain.processMessage(text, { imageAnalysis, observationReply, focusedArt: activeFeedbackArt });
    if (!observationReply && !imageAnalysis) freeField?.hearVisitor(text);
    if (res.feedback) {
      renderInspector();
      renderNotebookUI();
      renderBrainUI();
      if (activeFeedbackArt && !artFeedbackCard?.classList.contains('hidden')) {
        renderArtworkFeedbackCard(res.statusText || null);
      }
    }
    if (res.reply || res.mushReply) {
      emitBrainResult(res);
      splatModeEl.value = museum.splatParams.renderMode;
      splatInkEl.value = museum.splatParams.inkEdge;
      splatInkValEl.textContent = Number(museum.splatParams.inkEdge).toFixed(2);
      updateGeoSplatStatsUI();
    }
  } catch (err) {
    appendChatMessage('mook', `Oops — I had trouble reading that image (${err.message}). Try a PNG, JPG, or WebP!`, 'IMAGE ERROR', 1);
  } finally {
    chatSubmitting = false;
    chatInput.focus();
  }
}

// Prevent clicking Send from blurring #chat-input before submit fires
chatSendBtn?.addEventListener('mousedown', (e) => {
  e.preventDefault();
});

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  submitChatMessage();
});

// 8. Voice & LLM Settings Wiring
const voiceEnabledEl = document.getElementById('voice-enabled');
const voiceSelectEl = document.getElementById('voice-select');
const voicePitchEl = document.getElementById('voice-pitch');
const voicePitchValEl = document.getElementById('voice-pitch-val');
const voiceRateEl = document.getElementById('voice-rate');
const voiceRateValEl = document.getElementById('voice-rate-val');

const llmProviderEl = document.getElementById('llm-provider');
const llmEndpointEl = document.getElementById('llm-endpoint');
const llmApiKeyEl = document.getElementById('llm-apikey');
const llmModelEl = document.getElementById('llm-model');
const settingsStatusEl = document.getElementById('settings-status');

function populateVoiceList(voices) {
  const cfg = voice.getConfig();
  voiceSelectEl.innerHTML =
    '<option value="">System Default Voice</option>' +
    voices
      .map(
        (v) =>
          `<option value="${v.voiceURI}" ${v.voiceURI === cfg.voiceURI ? 'selected' : ''}>${v.name} (${v.lang})</option>`
      )
      .join('');
}

voice.onVoicesReady = populateVoiceList;
populateVoiceList(voice.getVoices());

function syncSettingsForm() {
  const vc = voice.getConfig();
  voiceEnabledEl.checked = vc.enabled;
  voicePitchEl.value = vc.pitch;
  voicePitchValEl.textContent = Number(vc.pitch).toFixed(2);
  voiceRateEl.value = vc.rate;
  voiceRateValEl.textContent = Number(vc.rate).toFixed(2);

  const bc = brain.getConfig();
  llmProviderEl.value = bc.provider;
  llmEndpointEl.value = bc.endpoint;
  llmApiKeyEl.value = bc.apiKey;
  llmModelEl.value = bc.model;
}
syncSettingsForm();

voicePitchEl.addEventListener('input', () => {
  voicePitchValEl.textContent = Number(voicePitchEl.value).toFixed(2);
});
voiceRateEl.addEventListener('input', () => {
  voiceRateValEl.textContent = Number(voiceRateEl.value).toFixed(2);
});

document.getElementById('btn-test-voice').addEventListener('click', () => {
  voice.saveConfig({
    enabled: voiceEnabledEl.checked,
    voiceURI: voiceSelectEl.value,
    pitch: Number(voicePitchEl.value),
    rate: Number(voiceRateEl.value),
  });
  voice.speak('Curatorial voice synthesis calibrated. Alien color matrix standing by.');
});

document.getElementById('btn-save-settings').addEventListener('click', () => {
  voice.saveConfig({
    enabled: voiceEnabledEl.checked,
    voiceURI: voiceSelectEl.value,
    pitch: Number(voicePitchEl.value),
    rate: Number(voiceRateEl.value),
  });
  brain.saveConfig({
    provider: llmProviderEl.value,
    endpoint: llmEndpointEl.value.trim(),
    apiKey: llmApiKeyEl.value.trim(),
    model: llmModelEl.value.trim(),
  });
  settingsStatusEl.textContent = 'Saved to localStorage.';
  setTimeout(() => {
    settingsStatusEl.textContent = '';
  }, 2500);
});

// 8a. Progressive Shared Museum Archive Settings Wiring
const archiveSyncUrlEl = document.getElementById('archive-sync-url');
const archiveSyncStatusEl = document.getElementById('archive-sync-status');
if (archiveSyncUrlEl) archiveSyncUrlEl.value = archive.syncUrl || '';
archive.onStatusChange = (msg) => {
  if (archiveSyncStatusEl) archiveSyncStatusEl.textContent = msg;
};
if (archiveSyncStatusEl) archiveSyncStatusEl.textContent = archive.lastStatus;

document.getElementById('btn-save-archive-url')?.addEventListener('click', async () => {
  if (archive.setSyncUrl(archiveSyncUrlEl.value)) await archive.pullNow({ onExpandWing: expandWingByIdx });
});
document.getElementById('btn-download-snapshot')?.addEventListener('click', () => {
  archive.downloadSnapshot();
});

// 8b. GEO_SPLAT Node Tree Sliders
const splatModeEl = document.getElementById('splat-mode');
const splatInkEl = document.getElementById('splat-ink');
const splatInkValEl = document.getElementById('splat-ink-val');
const splatSizeEl = document.getElementById('splat-size');
const splatSizeValEl = document.getElementById('splat-size-val');
const splatFuzzEl = document.getElementById('splat-fuzz');
const splatFuzzValEl = document.getElementById('splat-fuzz-val');
const splatDensityEl = document.getElementById('splat-density');
const splatDensityValEl = document.getElementById('splat-density-val');
const geosplatStatsEl = document.getElementById('geosplat-stats');

function updateGeoSplatStatsUI() {
  const stats = museum.getSplatStats(mook);
  geosplatStatsEl.textContent = `${stats.totalHandles} .geo handle nodes → ${stats.totalSplats.toLocaleString()} live splat points (0 exhibit polygons)`;
}
updateGeoSplatStatsUI();

splatModeEl.addEventListener('change', () => {
  museum.setSplatParams({ renderMode: splatModeEl.value }, mook, mush);
  updateGeoSplatStatsUI();
});

splatInkEl.addEventListener('input', () => {
  const val = Number(splatInkEl.value);
  splatInkValEl.textContent = val.toFixed(2);
  museum.setSplatParams({ inkEdge: val }, mook, mush);
});

splatSizeEl.addEventListener('input', () => {
  const val = Number(splatSizeEl.value);
  splatSizeValEl.textContent = val.toFixed(3);
  museum.setSplatParams({ splatSize: val }, mook, mush);
});

splatFuzzEl.addEventListener('input', () => {
  const val = Number(splatFuzzEl.value);
  splatFuzzValEl.textContent = val.toFixed(3);
  museum.setSplatParams({ fuzz: val }, mook, mush);
});

splatDensityEl.addEventListener('change', () => {
  const val = Number(splatDensityEl.value);
  splatDensityValEl.textContent = String(val);
  museum.setSplatParams({ density: val }, mook, mush);
  museum.syncExhibits(curator.getExhibits());
  updateGeoSplatStatsUI();
});

// 9. Autonomous Neural Brain Execution Loop: Mook ALWAYS runs himself autonomously (even when Visitor walks in 1st-person)!
setInterval(() => {
  if (rehearsalMode || fieldMode) return;
  if (autoBuildEnabled) {
    const beat = brain.runSplatBrainStep({ force: false });
    if (beat?.reply || beat?.mushReply) {
      emitBrainResult(beat, { speak: false });
      updateGeoSplatStatsUI();
    }
    return;
  }
  const res = curator.runStewardshipPass(matrix);
  museum.syncExhibits(curator.getExhibits());
  if (res.targetExhibit) {
    const pos = museum.getExhibitInspectPositions(res.targetExhibit);
    mook.setState(5);
    mook.moveTo(pos.mookPos, pos.lookAt);
  }
}, 15000);

// 10. Restore ALL 7 original 3D sculptures + ALL 54 live-painted GeoV works from ./museum-rig.js
streamRealGeoVPaintings({
  maxCount: 60,
  texLong: 448,
  onSculpted: (sculpture) => {
    museum.mountOriginalSculpture(sculpture);
  },
  onPainted: (painting) => {
    museum.hangRealGeoVPainting(painting);
  },
  onStatus: (msg) => {
    curator.log(msg, 4);
  },
});

// 10b. Load ALL HALO Cards (17 decks incl. Kip & Lo) into 3D Showcase + Binder Drawer
const haloDeckSelect = document.getElementById('halo-deck-select');
const haloSearchEl = document.getElementById('halo-search');
const haloStatsEl = document.getElementById('halo-stats');
const haloGridEl = document.getElementById('halo-grid');

function mount3DHaloDeck(deckId = 'all') {
  if (!haloGallery.ready) return;
  const featured = haloGallery.getFeaturedCards(deckId, 8);
  const items = featured.map((card) => ({
    card,
    texture: haloGallery.renderCardTexture(card, 260),
  }));
  museum.mountHaloCardShowcase(items);
}

function renderHaloBinderGrid() {
  if (!haloGallery.ready) return;
  const deckId = haloDeckSelect.value || 'all';
  const query = haloSearchEl.value || '';
  const matches = haloGallery.filterCards(deckId, query);
  haloStatsEl.textContent = `Showing ${matches.length} of ${haloGallery.cards.length} HALO cards across ${haloGallery.getDeckOptions().length} decks (click any card to inspect)`;
  haloGridEl.innerHTML = '';

  // Render up to 60 cards per filter view smoothly
  const slice = matches.slice(0, 60);
  for (const card of slice) {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'halo-card-cell';
    cell.title = `${card.name} — ${card.flavor || card.type}`;
    const cv = haloGallery.renderCardCanvas(card, 160, 'laminate');
    if (cv) cell.appendChild(cv);
    const cap = document.createElement('span');
    cap.textContent = card.name;
    cell.appendChild(cap);

    cell.addEventListener('click', () => {
      const deckTitle = haloGallery.data?.deckNames?.[card.deck] || card.deck;
      const stats = [
        card.A !== null && card.A !== undefined ? `A:${card.A}` : null,
        card.D !== null && card.D !== undefined ? `D:${card.D}` : null,
        card.econ !== undefined ? `ECON:${card.econ}` : null,
        card.dev !== undefined ? `DEV:${card.dev}` : null,
      ]
        .filter(Boolean)
        .join(' · ');
      const msg = `HALO Card "${card.name}" (${deckTitle}${stats ? ` · ${stats}` : ''}). ${card.flavor || ''}`;
      appendChatMessage('mook', msg, 'HALO CARD', 3);
      voice.speak(msg);
      // Feature this card + its deck on the 3D Gallery 3 showcase wall
      mount3DHaloDeck(card.deck);
    });
    haloGridEl.appendChild(cell);
  }
}

haloDeckSelect.addEventListener('change', () => {
  renderHaloBinderGrid();
  mount3DHaloDeck(haloDeckSelect.value);
});
haloSearchEl.addEventListener('input', renderHaloBinderGrid);

haloGallery.init().then((ok) => {
  if (!ok) {
    haloStatsEl.textContent = 'HALO cards could not be loaded.';
    return;
  }
  const decks = haloGallery.getDeckOptions();
  haloDeckSelect.innerHTML =
    `<option value="all">All Decks (${haloGallery.cards.length} cards)</option>` +
    decks.map((d) => `<option value="${d.id}">${d.name} (${d.count})</option>`).join('');
  mount3DHaloDeck('all');
  if (!panels.haloMatch?.classList.contains('hidden')) {
    renderHaloMatchUI();
  }
  curator.log(`Loaded ${haloGallery.cards.length} HALO cards across ${decks.length} decks (incl. Kip & Lo).`, 4);
});

// 11. Resize & Main Render Loop
window.addEventListener('resize', () => museum.handleResize());

const clock = new THREE.Clock();

const moveResolver = (cx, cz, nx, nz, r, otherPos) => museum.resolveCharacterMove(cx, cz, nx, nz, r, otherPos);
const visionSteer = (px, pz, gx, gz, otherPos, preferSide, r) =>
  vision.computeVisualSteering(px, pz, gx, gz, otherPos, preferSide, r);
let radarFrameCounter = 0;
let mushEyeClock = 0;
let lastFpZone = null;
let proximityGreetCooldown = 8.0;

function animate() {
  requestAnimationFrame(animate);
  const frameDelta = clock.getDelta();
  const dt = Math.min(0.05, frameDelta);
  const elapsed = clock.elapsedTime;

  const matrixUpdated = matrix.step(dt, curator.getExhibits());
  const mookInCabin = mook.group.position.z < -22.5 && mook.group.position.x < -21.5;
  const mushInCabin = mush.group.position.z < -22.5 && mush.group.position.x < -21.5;
  const together = mook.group.position.distanceTo(mush.group.position) < 4.2;
  life.tick(dt, mookInCabin, mushInCabin, together);
  mind.tick(dt, mookInCabin, together);
  if (!rehearsalMode || fieldMode) {
    brain.tickSleep(recordingMode ? Math.min(0.65, frameDelta) : dt);
    if (dreamButton) {
      const label = brain.isDreamSleeping() ? '☀ WAKE' : '🌙 DREAM';
      if (dreamButton.textContent !== label) dreamButton.textContent = label;
    }
  }

  // Warm proximity wave when a visitor walks right up to say hi to Mook & Mush!
  if (proximityGreetCooldown > 0) proximityGreetCooldown -= dt;
  if (proximityGreetCooldown <= 0 && !mook.isBusy()) {
    const distVis = visitor.group.position.distanceTo(mook.group.position);
    if (distVis < 3.1) {
      proximityGreetCooldown = 36.0;
      mook.lookAt(visitor.getPosition());
      mook.startWave(1.55);
      mush.greetVisitor(1.2);
      life.adjustMood('both', 3);
    }
  }
  vision.update(dt, mush.group.position);
  mushEyeClock += dt;
  if (!rehearsalMode && !fieldMode && mushEyeClock >= 0.9 && !mush.headBrain.isSleeping) {
    mushEyeClock = 0;
    mushStudy.observe(mushVision.captureArtistRetina(), elapsed);
  }
  const brainSensors = brain.getBrainSensors();
  mook.headBrain.stepNeuralNetwork(dt, brainSensors);
  haloEngine.update(dt);
  language.tick(dt, {
    mook,
    sensors: brainSensors,
    mindState: mind.getState(),
    visionState: vision.getState(),
    craftState: craft.getState(),
  });
  const workshopCursor = museum.workshop?.getDrawCursor?.() || null;
  const drawCursor = freeField ? freeField.mookDrawCursor(workshopCursor) : workshopCursor;
  const frameTime = performance.now();
  const movementTime = recordingMode ? Math.min(0.65, frameDelta) : dt;
  const steps = Math.max(1, Math.ceil(movementTime / 0.05));
  const mookPose = freeField?.motionPose('mook', frameTime);
  const mushPose = freeField?.motionPose('mush', frameTime);
  for (let step = 0; step < steps; step++) {
    mook.update(movementTime / steps, elapsed, visitor.getPosition(), moveResolver, mush.group.position, drawCursor, visionSteer, mookPose);
    mush.update(movementTime / steps, elapsed, mook, moveResolver, visionSteer, mushPose);
  }
  museum.update(dt, elapsed, mook, matrixUpdated, visitor, mush);
  freeField?.update(performance.now());

  // Track Visitor's live room crossing in BOTH 3rd-person and 1st-person so walking through any working door pops #room-toast!
  const curZone = museum._getZoneId(visitor.group.position.x, visitor.group.position.z);
  if (lastFpZone && curZone !== lastFpZone) {
    presetButtons.forEach((b) => b.classList.toggle('active', b.dataset.preset === curZone));
    showRoomToast(PRESET_TOAST_LABELS[curZone] || curZone.toUpperCase());
  }
  lastFpZone = curZone;

  radarFrameCounter += 1;
  if (radarFrameCounter % 6 === 0) {
    renderV1Radar();
  }
}

if (recordingMode) {
  museum.renderer.shadowMap.autoUpdate = false;
  museum.workshop.maxDrawingFrame = 0.85;
}
animate();
if (rehearsalMode) openBrainRehearsal({ museum, mook, mush, vision, mushVision, craft, curator });
if (fieldMode) (continuityMode || LIVING_RELEASE ? archiveReady : Promise.resolve()).then(() =>
  openFieldRehearsal({ museum, curator, mook, mush, vision, mushVision, life, brain, continuity: continuityMode && !STUDIO_RELEASE,
    livingRelease: LIVING_RELEASE && !continuityMode,
    onPauseChange: (isPaused) => {
      btnAutoBuild.textContent = isPaused ? 'PAUSED' : 'ALIVE';
      btnAutoBuild.classList.toggle('active', !isPaused);
      btnAutoBuild.setAttribute('aria-pressed', String(!isPaused));
    },
    meadow: LIVING_RELEASE || STUDIO_RELEASE || continuityMode || new URLSearchParams(location.search).has('meadow'),
    flow: LIVING_RELEASE || STUDIO_RELEASE || continuityMode || new URLSearchParams(location.search).has('flow'),
    atelier: LIVING_RELEASE || STUDIO_RELEASE || continuityMode || new URLSearchParams(location.search).has('atelier') }))
  .then((controller) => { freeField = controller; });
