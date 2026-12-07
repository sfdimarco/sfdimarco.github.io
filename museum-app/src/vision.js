/**
 * src/vision.js
 * Mook's True 3D Eye-Cam, Sculpture Perception & Visual-to-Splat-Brain Pipeline.
 *
 * Fixes true sculpture sight & connects Mook's actual eyes straight into his 3D Splat Brain:
 *  1. High-clarity 128×96 Eye-Cam mounted at Mook's actual head eyes, with automatic
 *     GEO_SPLAT uPixelRatio scaling during offscreen eye capture so every splat sculpture
 *     (TV Girl, Otis, Lo, Kip, Golden Owl, Mush, Visitor, Mook's statues) renders razor-sharp
 *     instead of blowing out into oversized ink discs!
 *  2. True 3D Frustum Projection + Wall-Occlusion Line-of-Sight Check for every sculpture,
 *     original MMA_SCULPT piece, painting, character, and station in the museum.
 *  3. Real Per-Sculpture Retinal Sampling: reads the actual rendered pixels inside each
 *     visible sculpture's projected 2D eye box to extract its true colors, 8×8 silhouette/color
 *     grid, vertical mass profile (top/mid/base), width/height aspect ratio, symmetry,
 *     Sobel edge complexity, and light direction!
 *  4. Streams a live 12×8 RGB retinal mosaic directly into Mook's occipital V1 Splat Sheet
 *     inside his 3D skull AND consolidates real Visual Engrams into his Hippocampus!
 */

import * as THREE from 'three';
import { studyGrid } from './gallery-studies.js';

const EYE_W = 128;
const EYE_H = 96;
const V1_GRID_W = 12;
const V1_GRID_H = 8;

function rgbToHex(r, g, b) {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
      .join('')
  );
}

export function nameArtistPigment(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) * 0.5;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d > 0) {
    if (max === rn) h = (((gn - bn) / d) % 6) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
    if (h < 0) h += 360;
  }

  if (l < 0.16) return { name: 'charcoal ink', code: 9, warm: 0 };
  if (l > 0.84 && s < 0.22) return { name: 'sunlit ivory', code: 8, warm: 0.1 };
  if (s < 0.16) {
    return l > 0.56 ? { name: 'warm travertine', code: 8, warm: 0.2 } : { name: 'museum slate', code: 9, warm: -0.1 };
  }
  if (h < 16 || h >= 344) return l > 0.62 ? { name: 'blush rose', code: 7, warm: 0.9 } : { name: 'vermilion red', code: 1, warm: 1 };
  if (h < 40) return l < 0.44 ? { name: 'walnut umber', code: 5, warm: 0.8 } : { name: 'ochre amber', code: 5, warm: 1 };
  if (h < 68) return { name: 'honey gold', code: 3, warm: 1 };
  if (h < 156) return { name: 'sage emerald', code: 4, warm: -0.1 };
  if (h < 200) return { name: 'cyan teal', code: 0, warm: -0.7 };
  if (h < 252) return { name: 'cobalt blue', code: 2, warm: -0.9 };
  if (h < 298) return l > 0.62 ? { name: 'soft lavender', code: 6, warm: -0.2 } : { name: 'indigo violet', code: 6, warm: -0.4 };
  return { name: 'magenta rose', code: 7, warm: 0.5 };
}

export class MookVisionEngine {
  constructor({ mook, mush, visitor = null, museum, curator, matrix, craft, life, companionName = 'Mush' }) {
    this.mook = mook;
    this.mush = mush;
    this.visitor = visitor;
    this.museum = museum;
    this.curator = curator;
    this.matrix = matrix;
    this.craft = craft;
    this.life = life;
    this.companionName = companionName;

    this.listeners = new Set();
    this._scanTimer = 0;
    this._retinoTimer = 0;
    this._eyeCamTimer = 0;
    this._weightFeedTimer = 0;
    this._dwellTargetId = null;
    this._dwellSeconds = 0;

    // Thalamic Sensory Gate & Visual Fatigue (allows TRUE rest from constant external visual input!)
    this.isSleeping = false;
    this.sleepStage = 'awake'; // 'awake' | 'gating' | 'nrem' | 'rem'
    this.visualFatigue = 12; // 0..100 — rises gently while eyes stream live pixels, drains to 0 during sleep
    this.dreamVisions = null; // { title, seeds, colors } replayed internally during REM
    this._dreamCanvasPhase = 0;

    // REAL 3D Artist Eye-Cam mounted at Mook's actual rigged eyes (128×96 retina!)
    this.eyeCamera = new THREE.PerspectiveCamera(68, EYE_W / EYE_H, 0.18, 42);
    this.eyeRenderTarget = new THREE.WebGLRenderTarget(EYE_W, EYE_H, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
    });
    this._eyePixelBuf = new Uint8Array(EYE_W * EYE_H * 4);
    this._eyeRgbTopDown = new Uint8Array(EYE_W * EYE_H * 3); // top-left origin for fast sampling
    this.eyePreviewCanvas = document.createElement('canvas');
    this.eyePreviewCanvas.width = EYE_W;
    this.eyePreviewCanvas.height = EYE_H;
    this._eyePreviewCtx = this.eyePreviewCanvas.getContext('2d');
    this._eyeImageData = this._eyePreviewCtx ? this._eyePreviewCtx.createImageData(EYE_W, EYE_H) : null;

    // Live 12×8 RGB retinal patch array fed straight into Mook's 3D occipital V1 Splat Sheet!
    this.v1RetinaGrid = new Float32Array(V1_GRID_W * V1_GRID_H * 3);

    this.artistSight = {
      swatches: [
        { name: 'warm travertine', hex: '#efe5d6', pct: 38, code: 8 },
        { name: 'sage emerald', hex: '#8fa888', pct: 28, code: 4 },
        { name: 'honey gold', hex: '#d8b468', pct: 18, code: 3 },
      ],
      lightMood: 'warm sunlit gallery',
      avgLuminance: 0.62,
      contrast: 0.22,
      saturation: 0.34,
      warmth: 0.12,
      edgeEnergy: 0.24,
      lightBias: 0.0,
      summary: 'warm travertine, sage emerald, and honey gold under soft sunlit light',
      visibleRoomItems: [],
      foveaSubject: null, // True projected & pixel-sampled observation of what's in Mook's fovea!
      sceneGrid8x8: null, // 8×8 RGB + luminance grid of Mook's full retinal view
      capturedAt: 0,
    };

    // Live 15-ray retinotopic Visual Cortex (V1) obstacle field (-75°..+75° across Mook's live eye FOV)
    this.retinotopicField = {
      rays: Array.from({ length: 15 }, (_, i) => ({
        angleOffset: ((i / 14) - 0.5) * (Math.PI * 0.833),
        dist: 4.6,
        normClearance: 1.0,
        hitKind: 'open',
      })),
      normClearances: new Float32Array(15).fill(1.0),
      minClearance: 4.6,
      blockedSectorCount: 0,
      nearestObstacleKind: 'open',
      steeringMode: 'CLEAR',
      steerOffsetDeg: 0,
    };

    this.state = {
      targetId: null,
      targetName: 'Gallery 2',
      targetKind: 'room',
      distance: 4.0,
      synCode: 0,
      thought: 'Taking in the sunlit gallery walls...',
      dwellSeconds: 0,
    };

    this._eyePos = new THREE.Vector3();
    this._lookDir = new THREE.Vector3();
    this._toTarget = new THREE.Vector3();
    this._projVec = new THREE.Vector3();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    const snap = this.getState();
    for (const fn of this.listeners) fn(snap);
  }

  getState() {
    return {
      ...this.state,
      isSleeping: this.isSleeping,
      sleepStage: this.sleepStage,
      visualFatigue: Math.round(this.visualFatigue),
      sensoryGateClosed: this.isSleeping,
      artistSight: this.artistSight,
      v1RetinaGrid: this.v1RetinaGrid,
      retinotopic: {
        rays: this.retinotopicField.rays,
        minClearance: this.retinotopicField.minClearance,
        blockedSectorCount: this.retinotopicField.blockedSectorCount,
        nearestObstacleKind: this.retinotopicField.nearestObstacleKind,
        steeringMode: this.retinotopicField.steeringMode,
        steerOffsetDeg: this.retinotopicField.steerOffsetDeg,
      },
    };
  }

  /**
   * Opens or closes Mook's Thalamic Sensory Gate for true sleep & REM dreaming!
   * When closed (`sleeping = true`), external Eye-Cam rendering and raycasting completely pause.
   */
  setSleepState({ sleeping = false, stage = 'awake', dreamVisions = null } = {}) {
    const wasSleeping = this.isSleeping;
    this.isSleeping = Boolean(sleeping);
    this.sleepStage = this.isSleeping ? (stage || 'nrem') : 'awake';
    this.dreamVisions = this.isSleeping ? dreamVisions : null;

    if (this.isSleeping) {
      this._renderClosedEyelidCanvas(0);
      this.state = {
        ...this.state,
        targetId: 'sleep-gate',
        targetName: this.sleepStage === 'rem' ? 'REM Dream Replay' : 'Eyes Closed · Resting',
        targetKind: 'dream',
        distance: 0,
        synCode: 6,
        thought:
          this.sleepStage === 'rem' && dreamVisions?.title
            ? `Dreaming internally: "${dreamVisions.title}" (external eyes closed, V1 sensory gate shut).`
            : 'Thalamic sensory gate closed — resting my eyes completely from external visual input...',
        dwellSeconds: 0,
      };
      this._emit();
    } else if (wasSleeping) {
      this.visualFatigue = 0;
      this.state = {
        ...this.state,
        targetId: 'waking-up',
        targetName: 'Waking Refreshed',
        targetKind: 'room',
        thought: 'Eyes open and completely rested — colors feel brand new!',
        dwellSeconds: 0,
      };
      this._emit();
    }
  }

  /**
   * Draws Mook's peaceful closed-eyelid / internal REM dream vision canvas onto `eyePreviewCanvas`
   * and feeds soft dark-indigo (NREM) or internal dream splat hues (REM) into his occipital V1 splat sheet.
   */
  _renderClosedEyelidCanvas(dt = 0) {
    this._dreamCanvasPhase += dt;
    const t = this._dreamCanvasPhase;
    const ctx = this._eyePreviewCtx;
    const isRem = this.sleepStage === 'rem';
    const colors =
      (this.dreamVisions?.colors?.length ? this.dreamVisions.colors : null) ||
      (isRem ? ['#9d6bff', '#ffd43b', '#38d9ff'] : ['#1b2342', '#263462', '#131930']);

    if (ctx) {
      const grad = ctx.createRadialGradient(EYE_W * 0.5, EYE_H * 0.5, 6, EYE_W * 0.5, EYE_H * 0.5, EYE_W * 0.62);
      if (isRem) {
        grad.addColorStop(0, '#241548');
        grad.addColorStop(0.65, '#120d29');
        grad.addColorStop(1, '#070612');
      } else {
        grad.addColorStop(0, '#121a34');
        grad.addColorStop(0.7, '#0a0f20');
        grad.addColorStop(1, '#050710');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, EYE_W, EYE_H);

      // Slow delta breath waves (NREM) or drifting internal REM dream splat constellations!
      const blobCount = isRem ? 9 : 4;
      for (let i = 0; i < blobCount; i++) {
        const ang = t * (isRem ? 0.65 : 0.25) + i * 1.15;
        const bx = EYE_W * 0.5 + Math.cos(ang * 0.9 + i) * (isRem ? 34 : 22);
        const by = EYE_H * 0.5 + Math.sin(ang * 0.7 + i * 1.7) * (isRem ? 24 : 14);
        const rad = isRem ? 11 + Math.sin(t * 2.1 + i) * 4 : 16 + Math.sin(t * 0.9 + i) * 3;
        ctx.save();
        ctx.globalAlpha = isRem ? 0.34 : 0.12;
        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.arc(bx, by, Math.max(4, rad), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Soft closed-eye arc symbol & label
      ctx.strokeStyle = isRem ? 'rgba(216, 178, 255, 0.72)' : 'rgba(130, 175, 255, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(EYE_W * 0.5, EYE_H * 0.44, 15, 0.18 * Math.PI, 0.82 * Math.PI);
      ctx.stroke();

      ctx.fillStyle = isRem ? '#e7cfff' : '#9bb8f5';
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isRem ? 'REM DREAMING · V1 INTERNAL' : 'EYES CLOSED · V1 GATED', EYE_W * 0.5, EYE_H - 10);
    }

    // Feed soft dark rest / internal REM dream hues into occipital V1 splat sheet (ZERO external light!)
    const baseR = isRem ? 0.28 : 0.06;
    const baseG = isRem ? 0.18 : 0.09;
    const baseB = isRem ? 0.48 : 0.22;
    for (let i = 0; i < V1_GRID_W * V1_GRID_H; i++) {
      const wave = 0.5 + 0.5 * Math.sin(t * (isRem ? 2.2 : 0.7) + (i % V1_GRID_W) * 0.45 + Math.floor(i / V1_GRID_W) * 0.35);
      this.v1RetinaGrid[i * 3] = Math.min(1, baseR + (isRem ? wave * 0.35 : wave * 0.04));
      this.v1RetinaGrid[i * 3 + 1] = Math.min(1, baseG + (isRem ? wave * 0.22 : wave * 0.05));
      this.v1RetinaGrid[i * 3 + 2] = Math.min(1, baseB + (isRem ? wave * 0.35 : wave * 0.09));
    }
    if (this.mook?.headBrain?.updateVisualV1Retina) {
      this.mook.headBrain.updateVisualV1Retina(this.v1RetinaGrid, V1_GRID_W, V1_GRID_H);
    }
  }

  /**
   * Returns the richest current real retinal observation for Mook's Art Cortex (Painting & Sculpting):
   * prefers the exact sculpture/subject in his fovea, falling back to his full live retinal view!
   */
  getActiveVisualObservation() {
    if (this.artistSight?.foveaSubject) {
      return this.artistSight.foveaSubject;
    }
    const s = this.artistSight;
    return {
      subject: this.state.targetName || 'Sunlit Gallery',
      id: this.state.targetId || 'scene-view',
      kind: this.state.targetKind || 'room',
      distance: this.state.distance || 4.0,
      paletteHexes: (s?.swatches || []).map((sw) => sw.hex),
      paletteNames: (s?.swatches || []).map((sw) => sw.name),
      aspectRatio: 1.25,
      topMass: 0.30,
      midMass: 0.38,
      botMass: 0.32,
      symmetry: 0.65,
      edgeComplexity: s?.edgeEnergy ?? 0.32,
      lightBias: s?.lightBias ?? 0,
      lightMood: s?.lightMood || 'warm sunlit gallery',
      retinaPct: 100,
      grid8x8: s?.sceneGrid8x8 || null,
      rect: { u0: 0.1, v0: 0.1, u1: 0.9, v1: 0.9 },
      isSculpture: false,
      source: 'live-eyes',
    };
  }

  observeVisibleSubject(id, after, forPlanning = false) {
    if (!id || !this.artistSight?.capturedAt || this.artistSight.capturedAt <= after) return null;
    const visible = this._visibleProjections?.get(id);
    if (!visible) return null;
    const { candidate, projection } = visible;
    if (projection.retinaPct < 2 || projection.foveaDist > (forPlanning ? 0.57 : 0.46)) return null;
    const observation = this._sampleSubject(candidate, projection, this.artistSight.swatches, this.artistSight.lightMood);
    if (!forPlanning && projection.fullyFramed) {
      const { u0, v0, u1, v1 } = projection;
      if ((u1 - u0) * EYE_W >= 20 && (v1 - v0) * EYE_H >= 20) {
        const rgb = this._eyeRgbTopDown;
        observation.detailGrid = studyGrid((x, y) => {
          const col = Math.min(EYE_W - 1, Math.floor((u0 + x * (u1 - u0)) * EYE_W));
          const row = Math.min(EYE_H - 1, Math.floor((v0 + y * (v1 - v0)) * EYE_H));
          const i = (row * EYE_W + col) * 3;
          return [rgb[i], rgb[i + 1], rgb[i + 2]];
        }, 16);
      }
    }
    return observation;
  }

  _sampleSubject(candidate, projection, swatches, lightMood) {
    const { u0, v0, u1, v1 } = projection;
    const patch = this._analyzeRetinalPatch(u0, v0, u1, v1);
    return {
      ...patch,
      id: candidate.id,
      subject: candidate.name,
      kind: candidate.kind,
      position: candidate.pos.toArray(),
      focusPosition: [candidate.pos.x, candidate.centerY ?? candidate.pos.y + 0.48, candidate.pos.z],
      isSculpture: ['exhibit', 'original-sculpture', 'free-build'].includes(candidate.kind),
      distance: Number(candidate.distance?.toFixed(1) ?? Math.hypot(candidate.pos.x - this.eyeCamera.position.x,
        candidate.pos.z - this.eyeCamera.position.z).toFixed(1)),
      retinaPct: projection.retinaPct,
      fullyFramed: projection.fullyFramed,
      rect: { u0, v0, u1, v1 },
      paletteHexes: patch.paletteHexes.length ? patch.paletteHexes : swatches.slice(0, 3).map((s) => s.hex),
      paletteNames: patch.paletteNames.length ? patch.paletteNames : swatches.slice(0, 3).map((s) => s.name),
      lightMood,
      synCode: candidate.synCode ?? 0,
      paletteHint: candidate.paletteHint,
      promptHint: candidate.promptHint || candidate.name,
      galleryId: candidate.galleryId,
      source: 'live-eyes',
    };
  }

  /**
   * Checks whether a straight horizontal line from (x0,z0) to (x1,z1) is blocked by a solid museum wall
   * (interior partitions, outer walls, or freestanding Grand Salon screens — NOT pedestals/sculptures!).
   */
  _isLineOfSightClear(x0, z0, x1, z1) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.6) return true;
    const steps = Math.max(4, Math.min(28, Math.ceil(dist / 0.45)));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x0 + dx * t;
      const sz = z0 + dz * t;
      if (!this.museum._isWalkable(sx, sz)) return false;
      // Check freestanding North Wing salon divider screens (tall opaque panels)
      if (sz < -10 && sz > -58 && Math.abs(Math.abs(sx) - 4.6) < 0.32) {
        const screens = this.museum.salonScreenObstacles || [];
        for (let k = 0; k < screens.length; k++) {
          if (Math.hypot(sx - screens[k].x, sz - screens[k].z) < 0.48) return false;
        }
      }
    }
    return true;
  }

  /**
   * Projects a 3D subject's bounding box through Mook's actual Eye-Cam to verify it is genuinely
   * inside his viewport and returns its exact pixel rectangle [u0, v0, u1, v1] + fovea alignment!
   */
  _projectSubjectToEye(cand) {
    const cx = cand.pos.x;
    const cy = cand.centerY ?? cand.pos.y;
    const cz = cand.pos.z;
    const r = cand.radius ?? 0.55;
    const hh = (cand.height ?? 1.2) * 0.5;

    let minU = 2;
    let maxU = -1;
    let minV = 2;
    let maxV = -1;
    let inFrontCount = 0;

    // Project 8 corners + center of the 3D subject's real bounding volume
    const pts = [
      [cx, cy, cz],
      [cx - r, cy - hh, cz - r],
      [cx + r, cy - hh, cz - r],
      [cx - r, cy + hh, cz - r],
      [cx + r, cy + hh, cz - r],
      [cx - r, cy - hh, cz + r],
      [cx + r, cy - hh, cz + r],
      [cx - r, cy + hh, cz + r],
      [cx + r, cy + hh, cz + r],
    ];

    let centerU = 0.5;
    let centerV = 0.5;
    let centerZ = 2;

    for (let i = 0; i < pts.length; i++) {
      this._projVec.set(pts[i][0], pts[i][1], pts[i][2]).project(this.eyeCamera);
      const pz = this._projVec.z;
      if (pz > -1 && pz < 1) {
        inFrontCount += 1;
        const u = (this._projVec.x + 1) * 0.5;
        const v = (1 - this._projVec.y) * 0.5; // top-down [0..1]
        if (i === 0) {
          centerU = u;
          centerV = v;
          centerZ = pz;
        }
        if (u < minU) minU = u;
        if (u > maxU) maxU = u;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
    }

    if (inFrontCount < 2 || centerZ <= -1 || centerZ >= 1) return null;
    const u0 = Math.max(0, Math.min(1, minU));
    const u1 = Math.max(0, Math.min(1, maxU));
    const v0 = Math.max(0, Math.min(1, minV));
    const v1 = Math.max(0, Math.min(1, maxV));
    const boxW = u1 - u0;
    const boxH = v1 - v0;
    if (boxW < 0.035 || boxH < 0.045) return null;

    const foveaDist = Math.hypot(centerU - 0.5, (centerV - 0.5) * 1.15);
    if (foveaDist > 0.62) return null;

    return {
      u0,
      v0,
      u1,
      v1,
      centerU,
      centerV,
      boxW,
      boxH,
      retinaPct: Math.min(100, Math.max(1, Math.round(boxW * boxH * 100))),
      foveaDist,
      fullyFramed: minU >= 0 && maxU <= 1 && minV >= 0 && maxV <= 1,
    };
  }

  /**
   * Samples the ACTUAL rendered pixels inside a projected rectangle on Mook's 128×96 retina
   * to extract that specific sculpture's real colors, silhouette proportions, vertical mass
   * distribution (top/mid/base), symmetry, Sobel edge complexity, light bias, and 8×8 color grid!
   */
  _analyzeRetinalPatch(u0, v0, u1, v1) {
    const rgb = this._eyeRgbTopDown;
    const px0 = Math.max(0, Math.min(EYE_W - 2, Math.floor(u0 * EYE_W)));
    const px1 = Math.max(px0 + 2, Math.min(EYE_W, Math.ceil(u1 * EYE_W)));
    const py0 = Math.max(0, Math.min(EYE_H - 2, Math.floor(v0 * EYE_H)));
    const py1 = Math.max(py0 + 2, Math.min(EYE_H, Math.ceil(v1 * EYE_H)));
    const rw = px1 - px0;
    const rh = py1 - py0;

    // Estimate ambient background color from the rectangle's outer perimeter corners
    let bgR = 0;
    let bgG = 0;
    let bgB = 0;
    let bgN = 0;
    for (let x = px0; x < px1; x += Math.max(1, Math.floor(rw / 6))) {
      for (const y of [py0, Math.min(EYE_H - 1, py1 - 1)]) {
        const idx = (y * EYE_W + x) * 3;
        bgR += rgb[idx];
        bgG += rgb[idx + 1];
        bgB += rgb[idx + 2];
        bgN += 1;
      }
    }
    bgR = bgN ? bgR / bgN : 185;
    bgG = bgN ? bgG / bgN : 175;
    bgB = bgN ? bgB / bgN : 190;

    const bucketMap = new Map();
    const grid8x8 = [];
    let topMass = 0;
    let midMass = 0;
    let botMass = 0;
    let leftLum = 0;
    let rightLum = 0;
    let leftN = 0;
    let rightN = 0;
    let edgeSum = 0;
    let edgeN = 0;
    let symDiff = 0;
    let symN = 0;

    // Sample 8×8 spatial silhouette & color grid directly from the sculpture's retina pixels!
    for (let gy = 0; gy < 8; gy++) {
      for (let gx = 0; gx < 8; gx++) {
        const sx0 = px0 + Math.floor((gx / 8) * rw);
        const sx1 = Math.max(sx0 + 1, px0 + Math.floor(((gx + 1) / 8) * rw));
        const sy0 = py0 + Math.floor((gy / 8) * rh);
        const sy1 = Math.max(sy0 + 1, py0 + Math.floor(((gy + 1) / 8) * rh));

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let cnt = 0;
        for (let y = sy0; y < sy1; y++) {
          for (let x = sx0; x < sx1; x++) {
            const i = (y * EYE_W + x) * 3;
            rSum += rgb[i];
            gSum += rgb[i + 1];
            bSum += rgb[i + 2];
            cnt += 1;
          }
        }
        const r = cnt ? rSum / cnt : bgR;
        const g = cnt ? gSum / cnt : bgG;
        const b = cnt ? bSum / cnt : bgB;
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const bgDist = Math.hypot(r - bgR, g - bgG, b - bgB) / 441;
        const centerWeight = 1 - Math.hypot((gx - 3.5) / 4.2, (gy - 3.5) / 4.2) * 0.45;
        const fg = Math.max(0, Math.min(1, (bgDist * 2.4 - 0.18) * Math.max(0.25, centerWeight)));

        grid8x8.push({
          r: Math.round(r),
          g: Math.round(g),
          b: Math.round(b),
          hex: rgbToHex(r, g, b),
          lum: Number(lum.toFixed(3)),
          fg: Number(fg.toFixed(3)),
        });

        if (gy < 3) topMass += fg;
        else if (gy < 6) midMass += fg;
        else botMass += fg;

        if (gx < 4) {
          leftLum += lum;
          leftN += 1;
        } else {
          rightLum += lum;
          rightN += 1;
        }

        // Accumulate subject pigments weighted by foreground salience
        if (fg > 0.16) {
          const pig = nameArtistPigment(r, g, b);
          const prev = bucketMap.get(pig.name) || { name: pig.name, code: pig.code, w: 0, rSum: 0, gSum: 0, bSum: 0 };
          prev.w += fg;
          prev.rSum += r * fg;
          prev.gSum += g * fg;
          prev.bSum += b * fg;
          bucketMap.set(pig.name, prev);
        }
      }
    }

    // Compute real Sobel-like edge energy & horizontal bilateral symmetry from the 8×8 retinal patch
    for (let gy = 0; gy < 8; gy++) {
      for (let gx = 0; gx < 8; gx++) {
        const cur = grid8x8[gy * 8 + gx];
        if (gx < 7) {
          const right = grid8x8[gy * 8 + (gx + 1)];
          edgeSum += Math.hypot(cur.r - right.r, cur.g - right.g, cur.b - right.b) / 441;
          edgeN += 1;
        }
        if (gy < 7) {
          const down = grid8x8[(gy + 1) * 8 + gx];
          edgeSum += Math.hypot(cur.r - down.r, cur.g - down.g, cur.b - down.b) / 441;
          edgeN += 1;
        }
        if (gx < 4) {
          const mirror = grid8x8[gy * 8 + (7 - gx)];
          symDiff += Math.abs(cur.fg - mirror.fg) * 0.65 + Math.abs(cur.lum - mirror.lum) * 0.35;
          symN += 1;
        }
      }
    }

    const totalMass = Math.max(0.01, topMass + midMass + botMass);
    const ranked = Array.from(bucketMap.values())
      .sort((a, b) => b.w - a.w)
      .slice(0, 4)
      .map((b) => ({
        name: b.name,
        code: b.code,
        hex: rgbToHex(b.rSum / b.w, b.gSum / b.w, b.bSum / b.w),
      }));

    return {
      grid8x8,
      paletteHexes: ranked.map((s) => s.hex),
      paletteNames: ranked.map((s) => s.name),
      aspectRatio: Number(Math.max(0.42, Math.min(2.2, (rw / Math.max(1, rh)) * (EYE_W / EYE_H) * 0.78)).toFixed(2)),
      topMass: Number((topMass / totalMass).toFixed(2)),
      midMass: Number((midMass / totalMass).toFixed(2)),
      botMass: Number((botMass / totalMass).toFixed(2)),
      symmetry: Number(Math.max(0.15, Math.min(0.98, 1 - (symN ? symDiff / symN : 0.25) * 1.65)).toFixed(2)),
      edgeComplexity: Number(Math.max(0.08, Math.min(1, (edgeN ? edgeSum / edgeN : 0.2) * 3.1)).toFixed(2)),
      lightBias: Number(((leftN ? leftLum / leftN : 0.5) - (rightN ? rightLum / rightN : 0.5)).toFixed(2)),
    };
  }

  /**
   * Renders the ACTUAL 3D museum scene through a live 128×96 PerspectiveCamera mounted at Mook's eyes
   * (with true GEO_SPLAT point-size scaling so every splat sculpture renders razor-sharp!),
   * extracts his real pigments, light, 12×8 occipital V1 retina mosaic, AND true per-sculpture
   * fovea observations, and pushes them straight into Mook's 3D Splat Brain!
   */
  captureArtistRetina() {
    const renderer = this.museum?.renderer;
    const scene = this.museum?.scene;
    if (!renderer || !scene || !this.mook) return null;

    this._getMookGazeRay();
    const headWorld = typeof this.mook.getHeadWorldPosition === 'function'
      ? this.mook.getHeadWorldPosition(new THREE.Vector3())
      : new THREE.Vector3(this.mook.group.position.x, this.mook.group.position.y + 1.66, this.mook.group.position.z);

    // Mount eyeCamera cleanly at Mook's front eye lenses (never inside his skull!)
    this.eyeCamera.position.set(
      headWorld.x + this._lookDir.x * 0.18,
      headWorld.y + 0.02,
      headWorld.z + this._lookDir.z * 0.18
    );
    this.eyeCamera.lookAt(
      this.eyeCamera.position.x + this._lookDir.x * 6.0,
      this.eyeCamera.position.y - 0.16, // slight natural eye gaze toward pedestal & gallery level
      this.eyeCamera.position.z + this._lookDir.z * 6.0
    );
    const focus = this.artistFocus;
    if (focus) {
      const dx = focus.x - this.eyeCamera.position.x;
      const dz = focus.z - this.eyeCamera.position.z;
      if ((dx * this._lookDir.x + dz * this._lookDir.z) > Math.hypot(dx, dz) * 0.55) this.eyeCamera.lookAt(focus);
    }
    this.eyeCamera.updateMatrixWorld(true);
    this.eyeCamera.updateProjectionMatrix();

    // Hide Mook's own body, brain splats, and floor ring so he NEVER occludes his own eyes
    const prevAvatarVis = this.mook.avatarPivot.visible;
    const prevRingVis = this.mook.stateRing ? this.mook.stateRing.visible : true;
    const prevBrainVis = this.mook.headBrain?.group ? this.mook.headBrain.group.visible : false;
    this.mook.avatarPivot.visible = false;
    if (this.mook.stateRing) this.mook.stateRing.visible = false;
    if (this.mook.headBrain?.group) this.mook.headBrain.group.visible = false;

    // CRITICAL FIX: Scale every GEO_SPLAT material's uPixelRatio to match the 96px Eye-Cam viewport
    // so every GEO_SPLAT sculpture renders razor-sharp & true-to-proportion instead of giant 28px ink blobs!
    const mainH = Math.max(240, renderer.domElement?.clientHeight || 800);
    const eyeRatioScale = (EYE_H / mainH) * 1.32;
    const savedUniforms = new Map();
    const scaleSplatMat = (mat) => {
      if (mat?.uniforms?.uPixelRatio) {
        const ratio = mat.uniforms.uPixelRatio;
        if (savedUniforms.has(ratio)) return;
        savedUniforms.set(ratio, ratio.value);
        ratio.value = Math.max(0.14, ratio.value * eyeRatioScale);
      }
    };
    for (const entry of this.museum.exhibitMeshes?.values() || []) {
      scaleSplatMat(entry?.splatObj?.material);
    }
    for (const subject of this.museum.freeSplatSubjects || []) scaleSplatMat(subject.material);
    scaleSplatMat(this.mush?.splatObj?.material);
    scaleSplatMat(this.visitor?.splatObj?.material);
    scaleSplatMat(this.museum.workshop?.activeSculpture?.material);
    for (const bay of this.museum.episodeWing?.bays?.values() || []) {
      scaleSplatMat(bay?.splatObj?.material);
    }

    const prevTarget = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(this.eyeRenderTarget);
      renderer.render(scene, this.eyeCamera);
      renderer.readRenderTargetPixels(this.eyeRenderTarget, 0, 0, EYE_W, EYE_H, this._eyePixelBuf);
    } catch {
      return null;
    } finally {
      renderer.setRenderTarget(prevTarget);
      for (const [u, orig] of savedUniforms) {
        u.value = orig;
      }
      this.mook.avatarPivot.visible = prevAvatarVis;
      if (this.mook.stateRing) this.mook.stateRing.visible = prevRingVis;
      if (this.mook.headBrain?.group) this.mook.headBrain.group.visible = prevBrainVis;
    }

    const buf = this._eyePixelBuf;
    const topDown = this._eyeRgbTopDown;
    const imgOut = this._eyeImageData?.data;
    const bucketMap = new Map();
    let sumL = 0;
    let sumL2 = 0;
    let sumSat = 0;
    let sumWarm = 0;
    const totalPx = EYE_W * EYE_H;

    for (let y = 0; y < EYE_H; y++) {
      // WebGL framebuffer origin is bottom-left; flip Y for right-side-up top-down RGB & canvas preview
      const dstY = EYE_H - 1 - y;
      for (let x = 0; x < EYE_W; x++) {
        const srcIdx = (y * EYE_W + x) * 4;
        const r = buf[srcIdx];
        const g = buf[srcIdx + 1];
        const b = buf[srcIdx + 2];

        const tdIdx = (dstY * EYE_W + x) * 3;
        topDown[tdIdx] = r;
        topDown[tdIdx + 1] = g;
        topDown[tdIdx + 2] = b;

        if (imgOut) {
          const dstIdx = (dstY * EYE_W + x) * 4;
          imgOut[dstIdx] = r;
          imgOut[dstIdx + 1] = g;
          imgOut[dstIdx + 2] = b;
          imgOut[dstIdx + 3] = 255;
        }

        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const maxC = Math.max(r, g, b) / 255;
        const minC = Math.min(r, g, b) / 255;
        const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
        sumL += lum;
        sumL2 += lum * lum;
        sumSat += sat;

        // Sample every 2nd pixel for fast histogramming at 128×96
        if (((x + y) & 1) === 0) {
          const pig = nameArtistPigment(r, g, b);
          sumWarm += pig.warm;
          const prev = bucketMap.get(pig.name) || { name: pig.name, code: pig.code, count: 0, rSum: 0, gSum: 0, bSum: 0 };
          prev.count += 1;
          prev.rSum += r;
          prev.gSum += g;
          prev.bSum += b;
          bucketMap.set(pig.name, prev);
        }
      }
    }

    if (this._eyePreviewCtx && this._eyeImageData) {
      this._eyePreviewCtx.putImageData(this._eyeImageData, 0, 0);
    }

    // Downsample real 128×96 retina into live 12×8 RGB mosaic to upload STRAIGHT into Mook's occipital V1 splats!
    const cellW = EYE_W / V1_GRID_W;
    const cellH = EYE_H / V1_GRID_H;
    for (let gy = 0; gy < V1_GRID_H; gy++) {
      for (let gx = 0; gx < V1_GRID_W; gx++) {
        const sx0 = Math.floor(gx * cellW);
        const sx1 = Math.min(EYE_W, Math.floor((gx + 1) * cellW));
        const sy0 = Math.floor(gy * cellH);
        const sy1 = Math.min(EYE_H, Math.floor((gy + 1) * cellH));
        let rs = 0;
        let gs = 0;
        let bs = 0;
        let n = 0;
        for (let y = sy0; y < sy1; y += 2) {
          for (let x = sx0; x < sx1; x += 2) {
            const idx = (y * EYE_W + x) * 3;
            rs += topDown[idx];
            gs += topDown[idx + 1];
            bs += topDown[idx + 2];
            n += 1;
          }
        }
        const outIdx = (gy * V1_GRID_W + gx) * 3;
        this.v1RetinaGrid[outIdx] = n ? rs / (n * 255) : 0.5;
        this.v1RetinaGrid[outIdx + 1] = n ? gs / (n * 255) : 0.5;
        this.v1RetinaGrid[outIdx + 2] = n ? bs / (n * 255) : 0.5;
      }
    }

    const fullScenePatch = this._analyzeRetinalPatch(0.05, 0.05, 0.95, 0.95);

    const avgL = sumL / totalPx;
    const contrast = Math.sqrt(Math.max(0, sumL2 / totalPx - avgL * avgL));
    const avgSat = sumSat / totalPx;
    const warmth = sumWarm / (totalPx * 0.5);

    const swatches = Array.from(bucketMap.values())
      .map((b) => ({
        name: b.name,
        code: b.code,
        hex: rgbToHex(b.rSum / b.count, b.gSum / b.count, b.bSum / b.count),
        pct: Math.max(1, Math.round((b.count / (totalPx * 0.5)) * 100)),
        score: b.count * (b.code === 8 || b.code === 9 ? 0.56 : 1.28),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    const lightMood =
      avgL > 0.72
        ? warmth > 0.12 ? 'bright sunlit honey light' : 'airy bright gallery daylight'
        : avgL < 0.34
          ? 'deep dramatic chiaroscuro'
          : contrast > 0.24
            ? 'crisp high-contrast spotlighting'
            : warmth > 0.14
              ? 'warm golden afternoon glow'
              : warmth < -0.14
                ? 'cool atmospheric gallery light'
                : 'soft balanced studio light';

    // TRUE 3D FRUSTUM + OCCLUSION + PIXEL-SAMPLED FOVEA RECOGNITION OF SCULPTURES & ARTWORKS!
    const eyeX = this.eyeCamera.position.x;
    const eyeZ = this.eyeCamera.position.z;
    const candidates = this._collectVisibleCandidates();
    const visibleItems = [];
    this._visibleProjections = new Map();
    let bestCand = null;
    let bestProj = null;
    let bestScore = -Infinity;

    for (const c of candidates) {
      const dist = Math.hypot(c.pos.x - eyeX, c.pos.z - eyeZ);
      if (dist < 0.4 || dist > 14.5) continue;
      const proj = this._projectSubjectToEye(c);
      if (!proj) continue;
      if (!this._isLineOfSightClear(eyeX, eyeZ, c.pos.x, c.pos.z)) continue;
      this._visibleProjections.set(c.id, { candidate: c, projection: proj });

      const isSculpture = ['exhibit', 'original-sculpture', 'free-build'].includes(c.kind);
      const kindBonus = isSculpture ? 0.92 : c.kind === 'visitor-image' ? 1.15 : c.kind === 'companion' || c.kind === 'visitor' ? 0.65 : c.kind === 'painting' ? 0.45 : 0.32;
      const foveaScore = (1 - proj.foveaDist) * 2.4 + Math.min(0.85, proj.retinaPct * 0.025) - dist * 0.09 + kindBonus;

      visibleItems.push({
        id: c.id,
        name: c.name,
        kind: c.kind,
        dist: Number(dist.toFixed(1)),
        retinaPct: proj.retinaPct,
        isSculpture,
      });

      if (foveaScore > bestScore) {
        bestScore = foveaScore;
        bestCand = { ...c, distance: dist };
        bestProj = proj;
      }
    }

    const foveaSubject = bestCand ? this._sampleSubject(bestCand, bestProj, swatches, lightMood) : null;
    if (foveaSubject) {
      // Draw a subtle real-time fovea focus reticle on Mook's eyePreviewCanvas so you can verify EXACTLY what he's seeing!
      if (this._eyePreviewCtx) {
        const ctx = this._eyePreviewCtx;
        const rx = Math.round(bestProj.u0 * EYE_W);
        const ry = Math.round(bestProj.v0 * EYE_H);
        const rw = Math.max(8, Math.round(bestProj.boxW * EYE_W));
        const rh = Math.max(8, Math.round(bestProj.boxH * EYE_H));
        ctx.strokeStyle = foveaSubject.isSculpture ? '#00f5a0' : '#ffd43b';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(rx + 0.5, ry + 0.5, Math.min(EYE_W - rx - 1, rw), Math.min(EYE_H - ry - 1, rh));
      }
    }

    const topNames = swatches.slice(0, 3).map((s) => s.name);
    const summary = foveaSubject
      ? `${foveaSubject.subject} (${foveaSubject.paletteNames.slice(0, 3).join(', ')}) under ${lightMood}`
      : `${topNames.join(', ')} under ${lightMood}`;

    this.artistSight = {
      swatches,
      lightMood,
      avgLuminance: Number(avgL.toFixed(2)),
      contrast: Number(contrast.toFixed(2)),
      saturation: Number(avgSat.toFixed(2)),
      warmth: Number(warmth.toFixed(2)),
      edgeEnergy: fullScenePatch.edgeComplexity,
      lightBias: fullScenePatch.lightBias,
      summary,
      visibleRoomItems: visibleItems.sort((a, b) => a.dist - b.dist).slice(0, 5),
      foveaSubject,
      sceneGrid8x8: fullScenePatch.grid8x8,
      capturedAt: Date.now(),
    };

    // PIPE LIVE VISUAL SIGNAL DIRECTLY FROM MOOK'S EYES INTO HIS 3D OCCIPITAL SPLAT BRAIN!
    if (this.mook?.headBrain?.updateRetinalImage) {
      const attentionGain = this.studioAttention?.observe(this.artistSight, performance.now() / 1000).gain ?? 1;
      this.mook.headBrain.updateRetinalImage(this.v1RetinaGrid, foveaSubject, {
        lightMood,
        edgeEnergy: fullScenePatch.edgeComplexity,
        swatches,
        attentionGain,
      });
    }

    return this.artistSight;
  }

  /**
   * Casts a single eye-level ray against museum walls, pedestals, furniture, decor, and Mush.
   * Returns { dist, hitKind } up to maxRange.
   */
  _castVisualRay(ox, oz, worldYaw, maxRange = 4.6, bodyRadius = 0.46, otherPos = null, obstacles = null) {
    const dx = Math.sin(worldYaw);
    const dz = Math.cos(worldYaw);
    const obsList = obstacles || this.museum.getObstacles();
    let bestDist = maxRange;
    let hitKind = 'open';

    for (let i = 0; i < obsList.length; i++) {
      const o = obsList[i];
      const fx = ox - o.x;
      const fz = oz - o.z;
      const effR = o.r + bodyRadius;
      const b = 2 * (fx * dx + fz * dz);
      const c = fx * fx + fz * fz - effR * effR;
      if (c <= 0) {
        if (b < 0) return { dist: 0.12, hitKind: o.kind || 'obstacle' };
        continue;
      }
      const disc = b * b - 4 * c;
      if (disc < 0) continue;
      const t = (-b - Math.sqrt(disc)) * 0.5;
      if (t > 0 && t < bestDist) {
        bestDist = t;
        hitKind = o.kind || 'obstacle';
      }
    }

    if (otherPos) {
      const fx = ox - otherPos.x;
      const fz = oz - otherPos.z;
      const effR = 0.44 + bodyRadius;
      const b = 2 * (fx * dx + fz * dz);
      const c = fx * fx + fz * fz - effR * effR;
      if (c > 0) {
        const disc = b * b - 4 * c;
        if (disc >= 0) {
          const t = (-b - Math.sqrt(disc)) * 0.5;
          if (t > 0 && t < bestDist) {
            bestDist = t;
            hitKind = 'Mush';
          }
        }
      } else if (b < 0) {
        return { dist: 0.15, hitKind: 'Mush' };
      }
    }

    const step = 0.24;
    for (let t = step; t < bestDist; t += step) {
      if (!this.museum._isWalkable(ox + dx * t, oz + dz * t)) {
        bestDist = Math.max(0.15, t - step * 0.5);
        hitKind = 'wall';
        break;
      }
    }

    return { dist: bestDist, hitKind };
  }

  /**
   * Scans Mook's live 15-sector retinotopic Visual Cortex (V1) obstacle field (-75°..+75° around his gaze)
   * and uploads it directly into his occipital V1 GEO_SPLAT sheet inside his skull!
   */
  scanRetinotopicField(otherPos = null) {
    const mp = this.mook.group.position;
    const facingYaw = this.mook.currentYaw + (this.mook.headPivot?.rotation?.y || 0);
    const maxRange = 4.6;
    const obstacles = this.museum.getObstacles();

    let minClearance = maxRange;
    let blockedCount = 0;
    let nearestKind = 'open';
    const rays = this.retinotopicField.rays;
    const norms = this.retinotopicField.normClearances;

    for (let i = 0; i < 15; i++) {
      const angleOffset = ((i / 14) - 0.5) * (Math.PI * 0.833);
      const worldYaw = facingYaw + angleOffset;
      const hit = this._castVisualRay(mp.x, mp.z, worldYaw, maxRange, 0.46, otherPos, obstacles);
      const norm = Math.max(0, Math.min(1, hit.dist / maxRange));
      rays[i].angleOffset = angleOffset;
      rays[i].dist = hit.dist;
      rays[i].normClearance = norm;
      rays[i].hitKind = hit.hitKind;
      norms[i] = norm;

      if (hit.dist < minClearance) {
        minClearance = hit.dist;
        nearestKind = hit.hitKind;
      }
      if (hit.dist < 1.45) blockedCount += 1;
    }

    this.retinotopicField.minClearance = minClearance;
    this.retinotopicField.blockedSectorCount = blockedCount;
    this.retinotopicField.nearestObstacleKind = nearestKind;

    if (this.mook?.headBrain) {
      this.mook.headBrain.updateVisualField(norms, {
        minClearance,
        blockedSectorCount: blockedCount,
        nearestObstacleKind: nearestKind,
        steeringMode: this.retinotopicField.steeringMode,
        steerOffsetDeg: this.retinotopicField.steerOffsetDeg,
      });
    }
    return this.retinotopicField;
  }

  /**
   * Visual-Cortex-driven obstacle avoidance: uses Mook's live V1 ray vision to find the
   * cleanest open visual corridor around pedestals, benches, trees, tables, walls & Mush!
   */
  computeVisualSteering(posX, posZ, goalX, goalZ, otherPos = null, preferSide = 0, bodyRadius = 0.46) {
    const gdx = goalX - posX;
    const gdz = goalZ - posZ;
    const goalDist = Math.hypot(gdx, gdz);
    if (goalDist < 0.05) {
      return { dirX: 0, dirZ: 0, steeringMode: 'ARRIVED', nearestKind: 'open', steerOffsetDeg: 0, chosenSide: preferSide };
    }

    const goalYaw = Math.atan2(gdx, gdz);
    const lookAhead = Math.min(3.0, Math.max(1.2, goalDist));
    const obstacles = this.museum.getObstacles();

    const centerHit = this._castVisualRay(posX, posZ, goalYaw, lookAhead, bodyRadius, otherPos, obstacles);
    const leftWhisk = this._castVisualRay(posX, posZ, goalYaw + 0.30, Math.min(1.6, lookAhead), bodyRadius * 0.92, otherPos, obstacles);
    const rightWhisk = this._castVisualRay(posX, posZ, goalYaw - 0.30, Math.min(1.6, lookAhead), bodyRadius * 0.92, otherPos, obstacles);

    const directClear = centerHit.dist >= lookAhead - 0.12 && leftWhisk.dist >= Math.min(1.25, lookAhead - 0.15) && rightWhisk.dist >= Math.min(1.25, lookAhead - 0.15);
    if (directClear) {
      this.retinotopicField.steeringMode = 'CLEAR';
      this.retinotopicField.steerOffsetDeg = 0;
      return {
        dirX: gdx / goalDist,
        dirZ: gdz / goalDist,
        steeringMode: 'CLEAR',
        nearestKind: 'open',
        steerOffsetDeg: 0,
        chosenSide: 0,
      };
    }

    const candidates = [0, 0.28, -0.28, 0.56, -0.56, 0.86, -0.86, 1.18, -1.18, 1.52, -1.52, 1.88, -1.88, 2.25, -2.25];
    let bestYaw = goalYaw;
    let bestOffset = 0;
    let bestScore = -Infinity;
    const blockingKind = centerHit.hitKind !== 'open' ? centerHit.hitKind : (leftWhisk.dist < rightWhisk.dist ? leftWhisk.hitKind : rightWhisk.hitKind);

    for (const off of candidates) {
      const testYaw = goalYaw + off;
      const hit = this._castVisualRay(posX, posZ, testYaw, 3.4, bodyRadius, otherPos, obstacles);
      const sideSign = off === 0 ? 0 : (off > 0 ? 1 : -1);
      const hysteresis = preferSide !== 0 && sideSign === preferSide ? 0.38 : 0;
      const goalAlign = Math.cos(off) * 1.15;
      const clearanceScore = Math.min(hit.dist, 3.2) * 1.35;
      const tightPenalty = hit.dist < 0.72 ? -2.8 : 0;
      const score = clearanceScore + goalAlign + hysteresis + tightPenalty;
      if (score > bestScore) {
        bestScore = score;
        bestYaw = testYaw;
        bestOffset = off;
      }
    }

    const deg = Math.round((bestOffset * 180) / Math.PI);
    const chosenSide = bestOffset === 0 ? preferSide : (bestOffset > 0 ? 1 : -1);
    const modeLabel = `AVOIDING ${String(blockingKind).toUpperCase()}`;
    this.retinotopicField.steeringMode = modeLabel;
    this.retinotopicField.steerOffsetDeg = deg;

    return {
      dirX: Math.sin(bestYaw),
      dirZ: Math.cos(bestYaw),
      steeringMode: modeLabel,
      nearestKind: blockingKind,
      steerOffsetDeg: deg,
      chosenSide,
    };
  }

  _getMookGazeRay() {
    const mp = this.mook.group.position;
    this._eyePos.set(mp.x, mp.y + 1.66, mp.z);
    const headYaw = this.mook.currentYaw + (this.mook.headPivot?.rotation?.y || 0);
    this._lookDir.set(Math.sin(headYaw), 0, Math.cos(headYaw)).normalize();
  }

  getVisitorPresence() {
    const mp = this.mook.group.position;
    const mookZone = this.museum._getZoneId(mp.x, mp.z);
    if (!this.visitor) {
      return { mookZone, visitorZone: mookZone, sameRoom: true, distance: 3.0 };
    }
    const vp = this.visitor.getPosition();
    const visitorZone = this.museum._getZoneId(vp.x, vp.z);
    const distance = Math.hypot(vp.x - mp.x, vp.z - mp.z);
    return {
      mookZone,
      visitorZone,
      sameRoom: mookZone === visitorZone,
      distance: Number(distance.toFixed(1)),
      visitorPos: vp,
      mookPos: mp,
    };
  }

  _collectVisibleCandidates() {
    const candidates = [...(this.museum.rehearsalSubjects ?? []), ...(this.museum.freeSplatSubjects ?? [])];

    // 1. All placed 3D GEO_SPLAT exhibits & sculpted statues on pedestals (true 3D volume!)
    for (const ex of this.curator.getExhibits()) {
      const ped = this.museum.pedestals.get(`${ex.galleryId}:${ex.pedestalIndex}`);
      if (!ped) continue;
      candidates.push({
        id: ex.id,
        name: ex.name,
        kind: 'exhibit',
        pos: ped.topPosition,
        centerY: ped.topPosition.y + 0.65,
        height: 1.35,
        radius: 0.56,
        galleryId: ex.galleryId,
        synCode: ex.stateCode ?? 0,
        paletteHint: ex.stateCode === 7 ? 'mook-split' : ex.stateCode === 3 ? 'sunset-ochre' : ex.stateCode === 4 ? 'botanical' : 'midnight-gold',
        promptHint: ex.name,
      });
    }

    // 1b. All 7 Original Museum 3D Sculptures restored from MMA_SCULPT (toilet, chair, seven planets, stone, robot, doorstop, cut!)
    for (const sc of this.museum.originalSculptures || []) {
      candidates.push({
        id: `orig-sculpt-${sc.id}`,
        name: sc.title,
        kind: 'original-sculpture',
        pos: new THREE.Vector3(sc.x, sc.y, sc.z),
        centerY: sc.hanging ? sc.y - 0.6 : sc.y + 0.2,
        height: sc.hanging ? 1.8 : 1.35,
        radius: sc.hanging ? 1.2 : Math.max(0.55, sc.r || 0.72),
        galleryId: sc.zone,
        synCode: 6,
        paletteHint: 'rainbowbrain',
        promptHint: sc.title,
      });
    }

    // 2. Mush companion
    if (this.mush) {
      candidates.push({
        id: `${this.companionName.toLowerCase()}-live`,
        name: this.companionName,
        kind: 'companion',
        pos: this.mush.group.position,
        centerY: this.companionName === 'Mush' ? 0.62 : 1.05,
        height: this.companionName === 'Mush' ? 1.12 : 2.05,
        radius: 0.42,
        galleryId: this.museum._getZoneId(this.mush.group.position.x, this.mush.group.position.z),
        synCode: 7,
        paletteHint: 'botanical',
        promptHint: this.companionName,
      });
    }

    // 2b. Live Visitor Avatar
    if (this.visitor) {
      const vp = this.visitor.getPosition();
      candidates.push({
        id: 'visitor-live',
        name: 'Our Visitor',
        kind: 'visitor',
        pos: new THREE.Vector3(vp.x, 1.0, vp.z),
        centerY: 1.02,
        height: 1.82,
        radius: 0.44,
        galleryId: this.museum._getZoneId(vp.x, vp.z),
        synCode: 3,
        paletteHint: 'sunset-ochre',
        promptHint: 'portrait of our museum visitor',
      });
    }

    // 2c. Visitor Shared Image Frame
    if (this.museum.visitorPhotoGroup) {
      const fp = this.museum.visitorPhotoGroup.position;
      candidates.push({
        id: this.museum.visitorPhotoGroup.userData.studyId ?? 'visitor-photo',
        name: this.museum.visitorPhotoGroup.userData.studyTitle ?? 'The Image You Showed Me',
        kind: 'visitor-image',
        pos: new THREE.Vector3(fp.x, 1.6, fp.z),
        centerY: 1.62,
        height: 1.15,
        radius: 0.72,
        galleryId: this.museum._getZoneId(fp.x, fp.z),
        synCode: 6,
        paletteHint: 'rainbowbrain',
        promptHint: 'study of visitor image',
      });
    }

    // 3. Mook's Workshop portable easel & sculpting turntable
    if (this.museum.workshop) {
      const ep = this.museum.workshop.easelPos || new THREE.Vector3(-3.65, 0, 5.05);
      candidates.push({
        id: 'workshop-easel',
        name: 'My Portable Easel',
        kind: 'workshop',
        pos: new THREE.Vector3(ep.x, 1.35, ep.z),
        centerY: 1.35,
        height: 1.45,
        radius: 0.62,
        galleryId: this.museum._getZoneId(ep.x, ep.z),
        synCode: 5,
        paletteHint: 'sunset-ochre',
        promptHint: 'plein-air study on my easel',
      });
      candidates.push({
        id: 'workshop-turntable',
        name: 'Sculpting Turntable',
        kind: 'workshop',
        pos: new THREE.Vector3(-5.1, 1.1, 4.75),
        centerY: 1.25,
        height: 1.2,
        radius: 0.58,
        galleryId: 'gallery-2',
        synCode: 6,
        paletteHint: 'rainbowbrain',
        promptHint: 'sculpted guardian statue',
      });
    }

    // 3b. Mook's hung wall paintings
    if (this.museum.mookPaintingSlots && this.museum._mookHungRecords) {
      for (const rec of this.museum._mookHungRecords.values()) {
        const slot = this.museum.mookPaintingSlots[rec.slotIdx];
        if (!slot) continue;
        candidates.push({
          id: `painting-slot-${rec.slotIdx}`,
          name: `my painting "${rec.title}"`,
          kind: 'painting',
          pos: new THREE.Vector3(slot.x, slot.y, slot.z),
          centerY: slot.y,
          height: 1.75,
          radius: 1.1,
          galleryId: this.museum._getZoneId(slot.x, slot.z),
          synCode: 3,
          paletteHint: 'sunset-ochre',
          promptHint: rec.title,
        });
      }
    }

    // 3c. Original GeoV Collection Paintings
    for (const p of this.museum.geoVPaintingRecords || []) {
      candidates.push({
        id: `orig-paint-${p.id}`,
        name: `"${p.title}"`,
        kind: 'painting',
        pos: new THREE.Vector3(p.x, p.y, p.z),
        centerY: p.y,
        height: 1.75,
        radius: 1.1,
        galleryId: p.zone,
        synCode: 3,
        paletteHint: 'sunset-ochre',
        promptHint: p.title,
      });
    }

    // 4. HALO Game Station
    if (this.museum.haloStation) {
      candidates.push({
        id: 'halo-station',
        name: 'HALO Game Table',
        kind: 'station',
        pos: this.museum.haloStation.origin,
        centerY: 0.92,
        height: 1.0,
        radius: 1.0,
        galleryId: 'gallery-2',
        synCode: 2,
        paletteHint: 'midnight-gold',
        promptHint: 'HALO card game night',
      });
    }

    // 5. Cozy Living Cabin Hearth
    if (this.museum.cabin) {
      const c = this.museum.cabin.origin;
      candidates.push({
        id: 'cabin-hearth',
        name: 'Cozy Cabin Hearth',
        kind: 'cabin',
        pos: new THREE.Vector3(c.x, 1.0, c.z - 2.4),
        centerY: 1.1,
        height: 1.6,
        radius: 0.9,
        galleryId: 'cabin',
        synCode: 3,
        paletteHint: 'sunset-ochre',
        promptHint: 'cozy timber cabin hearth',
      });
    }

    return candidates;
  }

  _composeThought(fov) {
    if (!fov) {
      const wallName = this.life?.getState()?.wallColor?.name || 'painted';
      return `Taking in the ${wallName} walls under ${this.artistSight?.lightMood || 'sunlight'} — dappled komorebi light keeps my chartreuse value at 0.`;
    }
    const cols = fov.paletteNames?.slice(0, 2).join(' & ') || 'warm tones';
    if (fov.kind === 'companion') {
      return `Watching Mush bounce around (${fov.distance}m, ${cols}) — keeps me terrestrial!`;
    }
    if (fov.kind === 'visitor') {
      return `Spotted our visitor standing ${fov.distance}m away — awesome having company in the museum!`;
    }
    if (fov.kind === 'visitor-image') {
      return `Studying your shared image (${cols}) straight into my V1 splat cortex.`;
    }
    if (fov.isSculpture) {
      const shapeDesc = fov.aspectRatio < 0.78 ? 'tall vertical silhouette' : fov.aspectRatio > 1.25 ? 'wide sculptural spread' : 'balanced sculptural mass';
      return `Seeing ${fov.subject} (${fov.distance}m, ${fov.retinaPct}% retina) — ${cols}, ${shapeDesc}; encoding its silhouette into my Splat Brain!`;
    }
    if (fov.kind === 'painting') {
      return `Studying ${fov.subject} (${cols}) — tracing its value & brushwork straight into my Atelier lobe.`;
    }
    if (fov.id === 'workshop-easel') {
      return `Looking at my easel (${cols}) — ready to test a live observational stroke study!`;
    }
    if (fov.id === 'workshop-turntable') {
      return `Eyeing my sculpting turntable — ready to turn what I've seen into 3D splats.`;
    }
    if (fov.kind === 'station') {
      return `Spotted the HALO table — wondering if Mush is ready for Barbarossa's Self-Discovery gambit!`;
    }
    if (fov.kind === 'cabin') {
      return `Warm hearth glow from the Cabin — smells like cedar and toasted strawberry Pop-Tarts.`;
    }
    return `Observing ${fov.subject} (${cols}) — streaming its form into my V1 Splat Brain.`;
  }

  /**
   * Called every frame in animate(). Captures Mook's true 128×96 Eye-Cam (~2.5 Hz), updates
   * his occipital V1 Splat Sheet with real eye colors, encodes Visual Engrams into Hippocampus,
   * and feeds real visual attention into TemporalWeightMatrix & Style Genome!
   */
  update(dt, otherPos = null) {
    // TRUE SENSORY REST: When Mook's Thalamic Gate is closed (Sleeping / Dreaming),
    // external Eye-Cam capture, pixel reading, and obstacle raycasting completely pause!
    if (this.isSleeping) {
      this.visualFatigue = Math.max(0, this.visualFatigue - dt * 6.0);
      this._eyeCamTimer += dt;
      if (this._eyeCamTimer >= 0.22) {
        const step = this._eyeCamTimer;
        this._eyeCamTimer = 0;
        this._renderClosedEyelidCanvas(step);
      }
      return;
    }

    // Awake: continuous external visual input gently builds visual fatigue over time (~0.42%/sec)
    this.visualFatigue = Math.min(100, this.visualFatigue + dt * 0.42);

    this._scanTimer += dt;
    this._retinoTimer += dt;
    this._eyeCamTimer += dt;
    this._weightFeedTimer += dt;

    // Fast 10 Hz live V1 Retinotopic Obstacle Field scan for smooth obstacle steering
    if (this._retinoTimer >= 0.1) {
      this._retinoTimer = 0;
      this.scanRetinotopicField(otherPos || this.mush?.group?.position || null);
    }

    // True 128×96 Artist Eye-Cam capture (~2.5 Hz): renders real sculptures & streams pixels -> Splat Brain!
    if (this._eyeCamTimer >= 0.42) {
      this._eyeCamTimer = 0;
      this.captureArtistRetina();
    }

    if (this._scanTimer < 0.42) return;
    const stepDt = this._scanTimer;
    this._scanTimer = 0;

    // Use the TRUE projected & pixel-sampled fovea subject directly from captureArtistRetina()!
    const fov = this.artistSight.foveaSubject;
    const nextId = fov ? fov.id : 'gallery-walls';
    if (nextId === this._dwellTargetId) {
      this._dwellSeconds += stepDt;
    } else {
      this._dwellTargetId = nextId;
      this._dwellSeconds = stepDt;
    }

    const wallColor = this.life?.getState()?.wallColor;
    const nextState = {
      targetId: nextId,
      targetName: fov ? fov.subject : `${wallColor?.name || 'Gallery'} Walls`,
      targetKind: fov ? fov.kind : 'room',
      distance: fov ? fov.distance : 5.0,
      synCode: fov ? (fov.synCode ?? 0) : (wallColor?.stateCode ?? 4),
      promptHint: fov ? fov.promptHint : `${wallColor?.name || 'sunlit'} gallery study`,
      paletteHint: fov ? fov.paletteHint : 'botanical',
      thought: this._composeThought(fov),
      dwellSeconds: this._dwellSeconds,
    };

    const changed =
      nextState.targetId !== this.state.targetId ||
      Math.floor(nextState.dwellSeconds) !== Math.floor(this.state.dwellSeconds);
    this.state = nextState;

    // Feed live visual attention & Visual Engram consolidation into Mook's 3D Splat Brain (~1.2s)
    if (this._weightFeedTimer >= 1.2) {
      this._weightFeedTimer = 0;
      const lockedIds = new Set(this.curator.getExhibits().filter((e) => e.locked).map((e) => e.id));

      if (fov && fov.kind === 'exhibit') {
        this.matrix.pulseNode(fov.id, 0.24, fov.synCode, lockedIds);
        this.matrix.coupleNodeToGallery(fov.id, fov.galleryId, 0.14, lockedIds);
      } else if (fov && fov.galleryId) {
        this.matrix.pulseNode(fov.galleryId, 0.14, fov.synCode, lockedIds);
      }

      if (this.mook?.headBrain) {
        let targetLobe = 'visual-v1';
        if (fov?.kind === 'companion' || fov?.kind === 'cabin') targetLobe = 'amygdala';
        else if (fov?.kind === 'station') targetLobe = 'pfc';
        else if (fov?.kind === 'workshop' || fov?.kind === 'painting') targetLobe = 'atelier-r';
        else if (fov?.isSculpture) targetLobe = 'atelier-r';
        const gain = this.studioAttention?.gain ?? 1;
        this.mook.headBrain.fireNode('visual-v1', 0.88 * gain);
        this.mook.headBrain.fireNode(targetLobe, 0.78 * gain, nextState.thought);

        // Consolidate real eye-sampled Visual Engram into Mook's Splat Brain whenever he studies a sculpture/painting!
        if (fov && this._dwellSeconds >= 1.1 && (fov.isSculpture || fov.kind === 'painting' || fov.kind === 'visitor-image' || fov.kind === 'companion')
          && (!this.studioAttention || this.studioAttention.mayConsolidate(fov.id, performance.now() / 1000))) {
          this.mook.headBrain.encodeVisualObservation?.(fov);
        }
      }

      if (this.craft && nextState.paletteHint && this._dwellSeconds >= 1.5) {
        const palWeights = this.craft.state.genome.palettes;
        if (nextState.paletteHint in palWeights) {
          palWeights[nextState.paletteHint] = Math.min(3.5, (palWeights[nextState.paletteHint] || 1) + 0.04);
        }
      }
    }

    if (changed) {
      this._emit();
    }
  }
}
