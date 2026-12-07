/**
 * src/museum.js
 * Three-Gallery 3D Museum Architecture, Pedestals, Procedural Exhibits,
 * Gallery 3 Live Matrix Projection Wall, Lighting Rigs, Orbit/WASD Navigation,
 * and Raycast Pedestal Selection.
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GALLERIES, getPaletteEntry } from './curator.js';
import { evaluateGeoHandleToSplats, GEO_HANDLE_LIBRARY } from './geosplat.js';
import { CanonMuseumGrounds } from './canon-grounds.js';
import { EpisodeExhibitionWing } from './episode-wing.js';
import { MookWorkshop } from './workshop.js';
import { CozyLivingCabin, HaloGameStation } from './spaces.js';
import { artworkTitleKey } from './mook-art-speech.js';
import {
  buildBeauxArtsInterior,
  createArchitectureMaterials,
  MuseumDoorSystem,
} from './museum-architecture.js';

function makeCanvasLabel(text, subtext = '', accentHex = '#b98e62', width = 512, height = 160) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // High-contrast gallery plaque typography (--paper #fbf6ec, --ink #141016, --brass #b98e62)
  ctx.fillStyle = '#fbf6ec';
  ctx.fillRect(0, 0, width, height);

  // 18px left brass/state bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 18, height);

  // Crisp brass border
  ctx.strokeStyle = 'rgba(130, 96, 56, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, width - 4, height - 4);

  const titleSize = width <= 520 ? 40 : 32;
  ctx.fillStyle = '#0e0b12';
  ctx.font = `900 ${titleSize}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;
  ctx.textAlign = 'left';
  ctx.fillText(text, 28, subtext ? height * 0.49 : height * 0.58, width - 40);

  if (subtext) {
    ctx.fillStyle = '#2a222b';
    ctx.font = '700 22px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
    ctx.fillText(subtext, 28, height * 0.82, width - 40);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHeartBadgeTexture(likes = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 160, 72);

  // Crisp coral-rose gallery heart badge pill
  ctx.fillStyle = '#1b111c';
  ctx.beginPath();
  ctx.roundRect(4, 6, 152, 60, 30);
  ctx.fill();
  ctx.strokeStyle = '#ff4d7d';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#ff4d7d';
  ctx.font = '900 36px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('♥', 24, 38);

  ctx.fillStyle = '#fbf6ec';
  ctx.font = '900 32px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(String(Math.max(1, likes)), 134, 37);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHeartParticleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 64, 64);
  ctx.fillStyle = '#ff4d7d';
  ctx.shadowColor = '#ff85a8';
  ctx.shadowBlur = 10;
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('♥', 32, 34);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class MuseumScene {
  constructor(container, matrix) {
    this.container = container;
    this.matrix = matrix;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#d7e9f4');
    this.scene.fog = new THREE.FogExp2('#e8e2d7', 0.0042);

    this.camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      340
    );
    this.camera.position.set(0, 4.0, 6.2);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.minDistance = 2.5;
    this.controls.maxDistance = 58;
    this.controls.target.set(0, 1.8, -1.5);

    // Pedestal registry: key = `${galleryId}:${pedestalIndex}`
    this.pedestals = new Map();
    this.exhibitMeshes = new Map();
    this.galleryLights = new Map();
    this.clickableMeshes = [];
    this.artworkClickables = [];
    this.artworkRegistry = new Map();
    this._artworkHeartMeshes = new Map();
    this._heartBurstParticles = [];
    this._heartParticleTex = makeHeartParticleTexture();
    this._invisibleHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
    });
    this._getLikesFn = null;
    this.doorwayHitboxes = [];
    this._hoveredDoorway = null;

    // Live GEO_SPLAT node-tree parameters (ported from handle_solve/splat_lib.py)
    this.splatParams = {
      density: 1100,
      splatSize: 0.065,
      sizeJitter: 0.25,
      fuzz: 0.008,
      inkEdge: 0.30,
      renderMode: 'splats', // 'splats' | 'handles' | 'hybrid'
    };

    // Camera preset interpolation, follow mode, brain close-up, and player-driven Through Mook's Eyes (V) mode
    this.activePreset = 'gallery-2';
    this.firstPerson = false;
    this.brainView = false;
    this.brainViewTarget = 'mook'; // 'mook' | 'mush'
    this._lastBrainHeadPos = null;
    this.fpYaw = Math.PI; // looking toward the back wall (-Z) by default
    this.fpPitch = 0;
    this._fpDrag = null;
    this.fpWalkTarget = null;
    this.cameraTransition = null;
    this.keys = new Set();

    // Matrix projection wall texture
    this.matrixTexture = new THREE.CanvasTexture(matrix.getCanvas());
    this.matrixTexture.colorSpace = THREE.SRGBColorSpace;
    this.matrixTexture.minFilter = THREE.LinearFilter;

    this._buildLighting();
    this._buildArchitecture();
    this.canonGrounds = new CanonMuseumGrounds();
    this.scene.add(this.canonGrounds.group);
    this.episodeWing = new EpisodeExhibitionWing(this.splatParams);
    this.scene.add(this.episodeWing.group);
    this.workshop = new MookWorkshop();
    this.scene.add(this.workshop.group);
    if (this.workshop.easelGroup) {
      this.scene.add(this.workshop.easelGroup);
    }
    this.haloStation = new HaloGameStation();
    this.scene.add(this.haloStation.group);
    this.cabin = new CozyLivingCabin();
    this.scene.add(this.cabin.group);
    this.expansionGroup = new THREE.Group();
    this.expansionGroup.name = 'MuseumExpansionWings';
    this.scene.add(this.expansionGroup);
    this.decorGroup = new THREE.Group();
    this.decorGroup.name = 'MookBuildingDecor';
    this.scene.add(this.decorGroup);
    this.decorItems = []; // { mesh, kind, x, z, r }
    this.decorObstacles = [];
    this.dustyPedestalKeys = new Set();
    this._upkeepSpawnAccum = 0;
    this.totalRepairs = 0;
    this.eastBoundX = 27;
    this.expandedWingIds = new Set();
    this._targetWallColor = null;
    this._mookPaintingSlotCursor = 0;
    this._mookHungBySlot = new Map();
    this._mookHungRecords = new Map(); // slotIdx -> { slotIdx, title, aspect, dataUrl, savedAt }
    this.onMookPaintingHung = null;
    this.visitorPhotoGroup = null;
    this._buildPedestals();
    this._buildMatrixProjectionWall();
    this._bindKeyboard();
    this._bindFirstPersonLook();
  }

  _bindFirstPersonLook() {
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      if (!this.firstPerson) return;
      this._fpDrag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      dom.setPointerCapture(e.pointerId);
    });
    dom.addEventListener('pointermove', (e) => {
      if (!this.firstPerson || !this._fpDrag || e.pointerId !== this._fpDrag.id) return;
      const dx = e.clientX - this._fpDrag.x;
      const dy = e.clientY - this._fpDrag.y;
      this._fpDrag.x = e.clientX;
      this._fpDrag.y = e.clientY;
      this.fpYaw -= dx * 0.0048;
      this.fpPitch = Math.max(-0.85, Math.min(0.75, this.fpPitch - dy * 0.0036));
    });
    const endDrag = (e) => {
      if (this._fpDrag && e.pointerId === this._fpDrag.id) {
        this._fpDrag = null;
      }
    };
    dom.addEventListener('pointerup', endDrag);
    dom.addEventListener('pointercancel', endDrag);
  }

  _isWalkable(x, z) {
    // Inside Season 1 Episode Wing (North Wing, z in [-63.8, -7.8], x in [-14.2, +14.2])
    if (z <= -7.8 && x > -14.2 && x < 14.2) {
      return z > -63.8;
    }

    // Spacious northwest meadow garden & Mook & Mush's Cabin clearing behind Gallery 1 (x in [-34.5, -16.2], z in [-32.0, -7.0])
    if (z <= -7.8 && x > -34.5 && x < -16.2 && z > -32.0) {
      return true;
    }

    // North Conservatory expansion (wing-2: x in [27.5, 44.5], z in [-22.6, -7.0])
    if (this.expandedWingIds.has('wing-2') && x > 27.5 && x < 44.5 && z <= -7.2 && z > -22.6) {
      return true;
    }

    // South Colonnade Pavilion expansion (wing-4: x in [27.5, 44.5], z in [7.0, 22.6])
    if (this.expandedWingIds.has('wing-4') && x > 27.5 && x < 44.5 && z >= 7.2 && z < 22.6) {
      return true;
    }

    const minX = this.expandedWingIds.has('wing-3') ? -44.6 : -27.4;
    const maxX = this.expandedWingIds.has('wing-1') ? 44.6 : 27.4;

    // Exterior grounds & promenade bounds
    if (x < Math.min(-38, minX - 6) || x > Math.max(38, maxX + 6) || z < -24 || z > 32) return false;

    const inBuildingX = x > minX && x < maxX;
    const inBuildingZ = z > -7.9 && z < 7.9;

    const inNorthPortal =
      (x > -8.65 && x < -6.05) ||
      (x > 6.05 && x < 8.65) ||
      (x > -22.9 && x < -20.1) ||
      (this.expandedWingIds.has('wing-2') && x > 33.2 && x < 38.8);
    const inSouthPortal =
      Math.abs(x) <= 3.3 ||
      (this.expandedWingIds.has('wing-4') && x > 33.2 && x < 38.8);

    if (inBuildingX && Math.abs(z - (-7.5)) < 0.46 && !inNorthPortal) return false;
    if (inBuildingX && Math.abs(z - 7.5) < 0.46 && !inSouthPortal) return false;
    if (inBuildingZ && (Math.abs(x - minX) < 0.52 || Math.abs(x - maxX) < 0.52)) return false;

    // Interior partition archways at x = -9, +9, +27 (if wing-1), -27 (if wing-3)
    // Visual opening spans z in [-2.3, +3.3] (width 5.6m); keep collision snug to the 0.5m pillars so doorways never snag!
    if (inBuildingZ) {
      const junctions = [-9, 9];
      if (this.expandedWingIds.has('wing-1')) junctions.push(27);
      if (this.expandedWingIds.has('wing-3')) junctions.push(-27);
      for (const px of junctions) {
        if (Math.abs(x - px) < 0.42 && (z < -2.22 || z > 3.22)) {
          return false;
        }
      }
    }
    return true;
  }

  _buildLighting() {
    // Balanced warm sunlit gallery daylight rig (calibrated so parquet wood, wainscoting & medallions read richly without washout!)
    const ambient = new THREE.AmbientLight(0xfff6e8, 0.84);
    this.scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xfffbf2, 0xb89e7c, 0.72);
    this.scene.add(hemi);

    // Warm sun directional light streaming through the skylights
    const sun = new THREE.DirectionalLight(0xfff1d6, 1.02);
    sun.position.set(16, 26, 18);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 80;
    sun.shadow.camera.left = -32;
    sun.shadow.camera.right = 32;
    sun.shadow.camera.top = 20;
    sun.shadow.camera.bottom = -20;
    this.scene.add(sun);

    // Warm gallery track lights subtly modulated by matrix.js
    const galleryBaseColors = {
      'gallery-1': 0xfff5e4,
      'gallery-2': 0xfff3de,
      'gallery-3': 0xf3efff,
    };

    for (const g of GALLERIES) {
      const point = new THREE.PointLight(galleryBaseColors[g.id] || 0xfff3de, 22, 26, 1.35);
      point.position.set(g.centerX, 6.2, 0);
      point.castShadow = false;
      this.scene.add(point);

      // Warm museum overhead wash
      const fill = new THREE.PointLight(0xfffaf2, 16, 22, 1.35);
      fill.position.set(g.centerX, 5.5, 3.6);
      this.scene.add(fill);

      this.galleryLights.set(g.id, { main: point, fill });
    }
  }

  _buildArchitecture() {
    const archGroup = new THREE.Group();
    archGroup.name = 'MuseumArchitecture';

    // Mook-paintable gallery plaster walls (warm Studio Sage with Venetian plaster texture)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xd8e0cf,
      roughness: 0.84,
      metalness: 0.02,
    });
    this.wallMat = wallMat;
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc29563,
      roughness: 0.30,
      metalness: 0.76,
    });
    const trimStoneMatInit = new THREE.MeshStandardMaterial({
      color: 0xe6ddd0,
      roughness: 0.62,
      metalness: 0.06,
    });

    // Build cohesive Beaux-Arts procedural PBR materials (herringbone parquet, travertine, Venetian plaster, door glass)
    this.archMats = createArchitectureMaterials(wallMat, brassMat, trimStoneMatInit);
    this.doorSystem = new MuseumDoorSystem(this.archMats);

    // Warm sunlit honey-oak herringbone parquet floor spanning all 3 galleries (54m x 15m)
    const floorGeo = new THREE.PlaneGeometry(54, 15);
    const floorMat = this.archMats.parquetMat;
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    archGroup.add(floor);

    // Architectural plaster ceiling with a TRUE OPEN ROTUNDA OCULUS over Gallery 2 (so looking up reveals the glass dome!)
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0xf7f2e8,
      roughness: 0.88,
      metalness: 0.02,
    });
    // Left ceiling (Gallery 1, x in [-27, -4.5]) & Right ceiling (Gallery 3, x in [+4.5, +27])
    const ceilLeft = new THREE.Mesh(new THREE.PlaneGeometry(22.5, 15), ceilingMat);
    ceilLeft.rotation.x = Math.PI / 2;
    ceilLeft.position.set(-15.75, 7.2, 0);
    archGroup.add(ceilLeft);
    const ceilRight = new THREE.Mesh(new THREE.PlaneGeometry(22.5, 15), ceilingMat);
    ceilRight.rotation.x = Math.PI / 2;
    ceilRight.position.set(15.75, 7.2, 0);
    archGroup.add(ceilRight);
    // North & south strips around the Gallery 2 open central oculus (x in [-4.5, +4.5], z outside [-4.5, +4.5])
    const ceilNorthBridge = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 3.0), ceilingMat);
    ceilNorthBridge.rotation.x = Math.PI / 2;
    ceilNorthBridge.position.set(0, 7.2, -6.0);
    archGroup.add(ceilNorthBridge);
    const ceilSouthBridge = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 3.0), ceilingMat);
    ceilSouthBridge.rotation.x = Math.PI / 2;
    ceilSouthBridge.position.set(0, 7.2, 6.0);
    archGroup.add(ceilSouthBridge);

    const skylightMat = new THREE.MeshBasicMaterial({ color: 0xfffcf5 });
    this._skylightMat = skylightMat;
    for (const gx of [-18, 18]) {
      const skyPanel = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 6.5), skylightMat);
      skyPanel.rotation.x = Math.PI / 2;
      skyPanel.position.set(gx, 7.16, 0.2);
      archGroup.add(skyPanel);
    }

    // Build full Beaux-Arts interior millwork (baseboards, wainscoting, crown cornices, fluted columns, archivolts, medallions, chandeliers)
    buildBeauxArtsInterior(archGroup, this.archMats);

    // Back wall (z = -7.5) with Cabin garden doorway at x = -21.5 & 2 Episode Wing portals at x = ±7.35
    const backWallFarLeft = new THREE.Mesh(new THREE.BoxGeometry(4.4, 7.2, 0.4), wallMat);
    backWallFarLeft.position.set(-25.0, 3.6, -7.5);
    backWallFarLeft.receiveShadow = true;
    archGroup.add(backWallFarLeft);

    const backWallMidLeft = new THREE.Mesh(new THREE.BoxGeometry(11.65, 7.2, 0.4), wallMat);
    backWallMidLeft.position.set(-14.375, 3.6, -7.5);
    backWallMidLeft.receiveShadow = true;
    archGroup.add(backWallMidLeft);

    // Oak & brass garden doorway leading straight out to Mook & Mush's Cabin
    const cabinDoorLintel = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.5, 0.46), wallMat);
    cabinDoorLintel.position.set(-21.5, 5.95, -7.5);
    archGroup.add(cabinDoorLintel);
    const cabinTrimTop = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.14, 0.54), brassMat);
    cabinTrimTop.position.set(-21.5, 4.72, -7.5);
    archGroup.add(cabinTrimTop);
    for (const jamb of [-1.28, 1.28]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.75, 0.52), brassMat);
      post.position.set(-21.5 + jamb, 2.375, -7.5);
      archGroup.add(post);
    }
    const cabinDoorSign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 0.65),
      new THREE.MeshBasicMaterial({
        map: makeCanvasLabel("↑ MOOK & MUSH'S CABIN", 'COZY HOME BEHIND THE MUSEUM', '#c93c45', 512, 140),
      })
    );
    cabinDoorSign.position.set(-21.5, 5.45, -7.24);
    archGroup.add(cabinDoorSign);

    const backWallCenter = new THREE.Mesh(new THREE.BoxGeometry(12.3, 7.2, 0.4), wallMat);
    backWallCenter.position.set(0, 3.6, -7.5);
    backWallCenter.receiveShadow = true;
    archGroup.add(backWallCenter);

    const backWallRight = new THREE.Mesh(new THREE.BoxGeometry(18.65, 7.2, 0.4), wallMat);
    backWallRight.position.set(17.875, 3.6, -7.5);
    backWallRight.receiveShadow = true;
    archGroup.add(backWallRight);

    const portalSignTex = makeCanvasLabel(
      '↑ EPISODES 1–17',
      'SEASON 1 EXHIBITION WING',
      '#b98e62',
      512,
      140
    );
    for (const px of [-7.35, 7.35]) {
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.2, 0.46), wallMat);
      lintel.position.set(px, 6.1, -7.5);
      archGroup.add(lintel);

      const trimTop = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.12, 0.52), brassMat);
      trimTop.position.set(px, 5.02, -7.5);
      archGroup.add(trimTop);

      for (const jamb of [-1.22, 1.22]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 5.05, 0.5), brassMat);
        post.position.set(px + jamb, 2.525, -7.5);
        archGroup.add(post);
      }

      const pSign = new THREE.Mesh(
        new THREE.PlaneGeometry(2.25, 0.62),
        new THREE.MeshBasicMaterial({ map: portalSignTex })
      );
      pSign.position.set(px, 5.65, -7.24);
      archGroup.add(pSign);
    }

    // Outer west & east walls (both can open into brass archways when Mook expands the museum!)
    this.westEndWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.2, 15), wallMat);
    this.westEndWall.position.set(-27, 3.6, 0);
    archGroup.add(this.westEndWall);

    this.eastEndWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.2, 15), wallMat);
    this.eastEndWall.position.set(27, 3.6, 0);
    archGroup.add(this.eastEndWall);
    this._archGroup = archGroup;
    this._brassMat = brassMat;
    this._floorMat = floorMat;
    this._ceilingMat = ceilingMat;

    // ── COMPLETE MONUMENTAL BUILDING EXTERIOR & GROUNDS ──
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xe6ddd0,
      roughness: 0.78,
      metalness: 0.05,
    });
    const trimStoneMat = new THREE.MeshStandardMaterial({
      color: 0xd9cdbc,
      roughness: 0.68,
      metalness: 0.08,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x9fdcf0,
      emissive: 0xdff4fc,
      emissiveIntensity: 0.35,
      roughness: 0.1,
      metalness: 0.2,
      transparent: true,
      opacity: 0.42,
    });
    this._trimStoneMat = trimStoneMat;
    this._glassMat = glassMat;
    const hedgeMat = new THREE.MeshStandardMaterial({
      color: 0x5ca14c,
      roughness: 0.88,
      metalness: 0.02,
    });

    // 1. Exterior Grounds & Plaza (Rich procedural sunlit meadow lawn + cobblestone entrance promenade!)
    const lawnCanvas = document.createElement('canvas');
    lawnCanvas.width = 512;
    lawnCanvas.height = 512;
    const lctx = lawnCanvas.getContext('2d');
    lctx.fillStyle = '#73b35a';
    lctx.fillRect(0, 0, 512, 512);
    // Subtle sunlit mowed lawn stripes + warm botanical grass speckle
    for (let s = 0; s < 16; s++) {
      lctx.fillStyle = s % 2 === 0 ? 'rgba(255, 250, 220, 0.06)' : 'rgba(38, 86, 36, 0.07)';
      lctx.fillRect(s * 32, 0, 32, 512);
    }
    for (let i = 0; i < 1600; i++) {
      const gx = (i * 197) % 512;
      const gy = (i * 313) % 512;
      lctx.fillStyle = i % 3 === 0 ? 'rgba(180, 215, 118, 0.18)' : 'rgba(54, 108, 46, 0.16)';
      lctx.fillRect(gx, gy, 3, 5);
    }
    const lawnTex = new THREE.CanvasTexture(lawnCanvas);
    lawnTex.colorSpace = THREE.SRGBColorSpace;
    lawnTex.wrapS = THREE.RepeatWrapping;
    lawnTex.wrapT = THREE.RepeatWrapping;
    lawnTex.repeat.set(14, 14);

    const grounds = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 220),
      new THREE.MeshStandardMaterial({ map: lawnTex, roughness: 0.94, metalness: 0.01 })
    );
    grounds.rotation.x = -Math.PI / 2;
    grounds.position.set(0, -0.04, 4);
    grounds.receiveShadow = true;
    archGroup.add(grounds);

    // Flagstone-textured entrance promenade & grand portico steps
    const walkCanvas = document.createElement('canvas');
    walkCanvas.width = 256;
    walkCanvas.height = 512;
    const wctx = walkCanvas.getContext('2d');
    wctx.fillStyle = '#cfc1ab';
    wctx.fillRect(0, 0, 256, 512);
    const paverTones = ['#e3d8c6', '#dad0be', '#e8dfd0', '#d3c5b0'];
    for (let r = 0; r < 16; r++) {
      const off = (r % 2) * 32;
      for (let c = -1; c < 5; c++) {
        wctx.fillStyle = paverTones[(r * 5 + c * 3 + 32) % paverTones.length];
        wctx.fillRect(c * 64 + off + 3, r * 32 + 3, 58, 26);
      }
    }
    const walkTex = new THREE.CanvasTexture(walkCanvas);
    walkTex.colorSpace = THREE.SRGBColorSpace;
    walkTex.wrapS = THREE.RepeatWrapping;
    walkTex.wrapT = THREE.RepeatWrapping;
    walkTex.repeat.set(2, 4);

    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 0.08, 25),
      new THREE.MeshStandardMaterial({ map: walkTex, roughness: 0.78, metalness: 0.04 })
    );
    walkway.position.set(0, -0.01, 20.0);
    walkway.receiveShadow = true;
    archGroup.add(walkway);

    // Grand entrance portico terrace steps
    for (let st = 0; st < 2; st++) {
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(11.4 + st * 0.8, 0.10, 0.65), trimStoneMat);
      stepMesh.position.set(0, 0.05 + (1 - st) * 0.06, 11.45 + st * 0.55);
      stepMesh.receiveShadow = true;
      archGroup.add(stepMesh);
    }

    for (const sx of [-4.65, 4.65]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 25), brassMat);
      curb.position.set(sx, 0.04, 20.0);
      archGroup.add(curb);
    }

    // Broad exterior foundation plinth cleanly BELOW interior parquet floor (y=0.00) so wood & medallions shine!
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(56.4, 0.24, 17.4), trimStoneMat);
    plinth.position.set(0, -0.15, 0);
    archGroup.add(plinth);

    // 2. Enclosed Front / South Facade (z = +7.5) with grand central portico opening (x in [-3.2, +3.2])
    const leftFacade = new THREE.Mesh(new THREE.BoxGeometry(23.8, 7.2, 0.55), stoneMat);
    leftFacade.position.set(-15.1, 3.6, 7.5);
    archGroup.add(leftFacade);

    const rightFacade = new THREE.Mesh(new THREE.BoxGeometry(23.8, 7.2, 0.55), stoneMat);
    rightFacade.position.set(15.1, 3.6, 7.5);
    archGroup.add(rightFacade);

    // Entrance lintel & brass archway above the central doorway
    const entryLintel = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.1, 0.65), trimStoneMat);
    entryLintel.position.set(0, 6.15, 7.5);
    archGroup.add(entryLintel);

    const entryBrassTrim = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.14, 0.72), brassMat);
    entryBrassTrim.position.set(0, 5.1, 7.5);
    archGroup.add(entryBrassTrim);

    // Grand Portico Roof, 6 Classical Columns & Entablature Sign
    const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.65, 4.2), trimStoneMat);
    porticoRoof.position.set(0, 7.55, 9.5);
    archGroup.add(porticoRoof);

    const porticoBrassEdge = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.14, 4.35), brassMat);
    porticoBrassEdge.position.set(0, 7.9, 9.5);
    archGroup.add(porticoBrassEdge);

    // Monumental Exterior Facade Sign ("THE MUSEUM · ON THE COUNCIL'S PLANET")
    const facadeSignTex = makeCanvasLabel(
      'THE MUSEUM',
      "ON THE COUNCIL'S PLANET · GEO_SPLAT & GEOV",
      '#b98e62',
      820,
      150
    );
    const facadeSign = new THREE.Mesh(
      new THREE.PlaneGeometry(8.4, 1.55),
      new THREE.MeshBasicMaterial({ map: facadeSignTex })
    );
    facadeSign.position.set(0, 6.45, 11.64);
    archGroup.add(facadeSign);

    const colGeo = new THREE.CylinderGeometry(0.32, 0.38, 7.2, 18);
    for (const cx of [-5.1, -3.5, 3.5, 5.1]) {
      const col = new THREE.Mesh(colGeo, trimStoneMat);
      col.position.set(cx, 3.6, 11.1);
      col.castShadow = true;
      archGroup.add(col);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.24, 0.9), brassMat);
      cap.position.set(cx, 7.12, 11.1);
      archGroup.add(cap);

      const base = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.26, 0.95), trimStoneMat);
      base.position.set(cx, 0.13, 11.1);
      archGroup.add(base);
    }

    // Clean symmetrical facade windows centered in Gallery 1 (-18) & Gallery 3 (+18) so flanking walls stay solid for art
    for (const wx of [-18, 18]) {
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3.8, 0.65), brassMat);
      winFrame.position.set(wx, 3.7, 7.5);
      archGroup.add(winFrame);

      const winGlass = new THREE.Mesh(new THREE.BoxGeometry(3.3, 3.5, 0.7), glassMat);
      winGlass.position.set(wx, 3.7, 7.5);
      archGroup.add(winGlass);
    }

    // 3. Stepped Roofline Parapet, Central Rotunda Skylight Dome & Clerestory Monitors
    const corniceFront = new THREE.Mesh(new THREE.BoxGeometry(55.2, 0.55, 0.9), trimStoneMat);
    corniceFront.position.set(0, 7.45, 7.6);
    archGroup.add(corniceFront);

    const corniceBack = new THREE.Mesh(new THREE.BoxGeometry(55.2, 0.55, 0.9), trimStoneMat);
    corniceBack.position.set(0, 7.45, -7.6);
    archGroup.add(corniceBack);

    const brassRoofBand = new THREE.Mesh(new THREE.BoxGeometry(55.4, 0.12, 15.6), brassMat);
    brassRoofBand.position.set(0, 7.75, 0);
    archGroup.add(brassRoofBand);

    // Central Rotunda Drum + Glass-and-Brass Dome crowning Gallery 2
    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(5.6, 5.8, 1.3, 32, 1, true),
      trimStoneMat
    );
    drum.position.set(0, 8.3, 0);
    archGroup.add(drum);

    const domeGlass = new THREE.Mesh(
      new THREE.SphereGeometry(5.55, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
      glassMat
    );
    domeGlass.position.set(0, 8.9, 0);
    archGroup.add(domeGlass);

    const domeRibs = new THREE.Mesh(
      new THREE.SphereGeometry(5.62, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
      new THREE.MeshBasicMaterial({ color: 0xb98e62, wireframe: true })
    );
    domeRibs.position.set(0, 8.9, 0);
    archGroup.add(domeRibs);

    // Clerestory skylight monitors over Gallery 1 (-18) & Gallery 3 (+18)
    for (const gx of [-18, 18]) {
      const monitor = new THREE.Mesh(new THREE.BoxGeometry(11.4, 1.1, 6.2), trimStoneMat);
      monitor.position.set(gx, 8.2, 0);
      archGroup.add(monitor);

      const monitorGlass = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.65, 6.35), glassMat);
      monitorGlass.position.set(gx, 8.25, 0);
      archGroup.add(monitorGlass);
    }

    // 4. Sculpted Classical Balustrade Hedges & Ornate Wrought-Iron Entrance Lanterns
    const darkIronMat = new THREE.MeshStandardMaterial({ color: 0x333842, roughness: 0.42, metalness: 0.72 });
    const glowLampMat = new THREE.MeshBasicMaterial({ color: 0xffefc4, toneMapped: false });
    const hedgeAccentMat = new THREE.MeshStandardMaterial({ color: 0x4b8546, roughness: 0.86 });

    for (const hx of [-15, 15]) {
      // Carved limestone planter wall + sculpted rounded boxwood hedge puffs + classical end finials
      const planterWall = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.42, 1.55), trimStoneMat);
      planterWall.position.set(hx, 0.21, 10.6);
      planterWall.receiveShadow = true;
      archGroup.add(planterWall);

      const hedgeCore = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.72, 1.15), hedgeMat);
      hedgeCore.position.set(hx, 0.76, 10.6);
      hedgeCore.castShadow = true;
      archGroup.add(hedgeCore);

      for (let hi = -5; hi <= 5; hi++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.54, 1), hi % 2 === 0 ? hedgeMat : hedgeAccentMat);
        puff.scale.set(1.15, 0.75, 0.95);
        puff.position.set(hx + hi * 1.2, 1.16 + (Math.abs(hi) % 2) * 0.08, 10.6);
        archGroup.add(puff);
      }

      for (const ex of [hx - 6.95, hx + 6.95]) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.05, 1.65), trimStoneMat);
        pier.position.set(ex, 0.525, 10.6);
        archGroup.add(pier);
        const urn = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), brassMat);
        urn.position.set(ex, 1.24, 10.6);
        archGroup.add(urn);
      }
    }

    // Ornate tall museum streetlamps lining the grand entrance promenade
    for (const lz of [13.5, 19.5, 25.5]) {
      for (const lx of [-5.25, 5.25]) {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.23, 0.44, 10), darkIronMat);
        base.position.set(lx, 0.22, lz);
        archGroup.add(base);

        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 2.55, 10), darkIronMat);
        post.position.set(lx, 1.68, lz);
        archGroup.add(post);

        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 6, 14), brassMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(lx, 2.94, lz);
        archGroup.add(ring);

        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), glowLampMat);
        bulb.position.set(lx, 3.16, lz);
        archGroup.add(bulb);

        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.16, 10), darkIronMat);
        cap.position.set(lx, 3.42, lz);
        archGroup.add(cap);
      }
    }

    // Warm exterior facade spotlight so the monumental building reads clearly from the grounds
    const facadeLight = new THREE.PointLight(0xf3e5d0, 42, 48, 1.3);
    facadeLight.position.set(0, 12.5, 21);
    archGroup.add(facadeLight);

    // Coffered ceiling beams overhead (NO vertical pilasters cutting through wall art!)
    for (const bx of [-22, -14, -4.5, 4.5, 14, 22]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.32, 14.8), trimStoneMat);
      beam.position.set(bx, 7.06, 0);
      archGroup.add(beam);
    }
    // Corner pilasters placed cleanly at room boundaries only (never overlapping paintings or doorways)
    for (const bx of [-26.6, -9.4, -8.6, 8.6, 9.4, 26.6]) {
      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.36, 7.2, 0.28), trimStoneMat);
      pilaster.position.set(bx, 3.6, -7.24);
      archGroup.add(pilaster);
    }

    // Subtle starfield sky dome over the Council's Planet
    const starPositions = [];
    for (let i = 0; i < 420; i++) {
      const theta = ((i * 73.13) % 360) * (Math.PI / 180);
      const phi = Math.acos(0.15 + ((i * 0.6180339887) % 0.85));
      const r = 95;
      starPositions.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xefe9e0, size: 0.45, transparent: true, opacity: 0.72 })
    );
    archGroup.add(stars);

    // Partition walls with brass-framed archways at x = -9 and x = +9
    for (const px of [-9, 9]) {
      const backPillar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7.2, 5.2), wallMat);
      backPillar.position.set(px, 3.6, -4.9);
      archGroup.add(backPillar);

      const frontPillar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7.2, 4.2), wallMat);
      frontPillar.position.set(px, 3.6, 5.4);
      archGroup.add(frontPillar);

      const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.0, 5.6), wallMat);
      lintel.position.set(px, 6.2, 0.5);
      archGroup.add(lintel);

      // Brushed brass doorway lintel trim
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 5.6), brassMat);
      strip.position.set(px, 5.18, 0.5);
      archGroup.add(strip);
    }

    // Register REAL working animated hinged double-leaf doors across the entire museum!
    this._addDoorwayPortal({
      id: 'door-g2-g1',
      parent: archGroup,
      axis: 'x',
      x: -9,
      z: 0.5,
      width: 5.0,
      height: 4.5,
      woodStyle: 'brass',
      sidePos: { preset: 'gallery-2', label: '→ 0100 · CHARACTER TOKENS', walkPos: new THREE.Vector3(-5.2, 0.04, 0.5), yaw: Math.PI / 2 },
      sideNeg: { preset: 'gallery-1', label: '← 1000 · GEOMETRY HALL', walkPos: new THREE.Vector3(-12.8, 0.04, 0.5), yaw: -Math.PI / 2 },
    });
    this._addDoorwayPortal({
      id: 'door-g2-g3',
      parent: archGroup,
      axis: 'x',
      x: 9,
      z: 0.5,
      width: 5.0,
      height: 4.5,
      woodStyle: 'brass',
      sidePos: { preset: 'gallery-3', label: '→ 0010 · EMERGENT MATRIX', walkPos: new THREE.Vector3(12.8, 0.04, 0.5), yaw: Math.PI / 2 },
      sideNeg: { preset: 'gallery-2', label: '← 0100 · CHARACTER TOKENS', walkPos: new THREE.Vector3(5.2, 0.04, 0.5), yaw: -Math.PI / 2 },
    });
    for (const px of [-7.35, 7.35]) {
      this._addDoorwayPortal({
        id: `door-episodes-${px < 0 ? 'w' : 'e'}`,
        parent: archGroup,
        axis: 'z',
        x: px,
        z: -7.5,
        width: 2.35,
        height: 4.4,
        woodStyle: 'brass',
        sidePos: { preset: 'gallery-2', label: '↓ 0100 · CHARACTER TOKENS', walkPos: new THREE.Vector3(px, 0.04, -4.6), yaw: 0 },
        sideNeg: { preset: 'episodes', label: '↑ SEASON 1 EPISODES WING', walkPos: new THREE.Vector3(px, 0.04, -10.8), yaw: Math.PI },
      });
    }
    this._addDoorwayPortal({
      id: 'door-cabin',
      parent: archGroup,
      axis: 'z',
      x: -21.5,
      z: -7.5,
      width: 2.42,
      height: 4.35,
      woodStyle: 'oak',
      sidePos: { preset: 'gallery-1', label: '↓ 1000 · GEOMETRY HALL', walkPos: new THREE.Vector3(-21.5, 0.04, -4.5), yaw: 0 },
      sideNeg: { preset: 'cabin', label: '↑ CABIN MEADOW TRAIL', walkPos: new THREE.Vector3(-21.8, 0.04, -10.8), yaw: Math.PI },
    });
    this._addDoorwayPortal({
      id: 'door-portico',
      parent: archGroup,
      axis: 'z',
      x: 0,
      z: 7.5,
      width: 5.8,
      height: 4.5,
      woodStyle: 'brass',
      sidePos: { preset: 'exterior', label: '↓ MUSEUM GROUNDS', walkPos: new THREE.Vector3(0, 0.04, 12.2), yaw: 0 },
      sideNeg: { preset: 'gallery-2', label: '↑ 0100 · CHARACTER TOKENS', walkPos: new THREE.Vector3(0, 0.04, 3.8), yaw: Math.PI },
    });

    // Gallery Header Plaques (matching bitmask style: 1000 / 0100 / 0010)
    const galleryMeta = {
      'gallery-1': { mask: '1000', accent: '#f3f0ea' },
      'gallery-2': { mask: '0100', accent: '#3faa4e' },
      'gallery-3': { mask: '0010', accent: '#2e5be6' },
    };

    for (const g of GALLERIES) {
      const meta = galleryMeta[g.id] || { mask: '0001', accent: '#b98e62' };
      const signTex = makeCanvasLabel(
        `${meta.mask} · ${g.shortName.toUpperCase()}`,
        g.title.split('—')[1]?.trim().toUpperCase() || '',
        meta.accent,
        680,
        140
      );
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(6.8, 1.25),
        new THREE.MeshBasicMaterial({ map: signTex })
      );
      // Raise Gallery 3's header cleanly above the Matrix Projection Screen bezel so zero overlap occurs!
      sign.position.set(g.centerX, g.id === 'gallery-3' ? 6.18 : 5.95, -7.22);
      archGroup.add(sign);

      // Warm brass ceiling track fixture
      const lightBar = new THREE.Mesh(new THREE.BoxGeometry(10, 0.08, 0.2), brassMat);
      lightBar.position.set(g.centerX, 7.12, -1.5);
      archGroup.add(lightBar);
    }

    // Real GeoV wall-painting mount group & original 3D sculptures group (populated live by museum-rig.js)
    this.wallPaintingsGroup = new THREE.Group();
    this.wallPaintingsGroup.name = 'RealGeoVPaintings';
    this.scene.add(this.wallPaintingsGroup);

    this.originalSculpturesGroup = new THREE.Group();
    this.originalSculpturesGroup.name = 'OriginalMuseumSculptures';
    this.scene.add(this.originalSculpturesGroup);
    this.originalSculptures = [];
    this.geoVPaintingRecords = [];
    this.salonScreenObstacles = [];

    // 3D HALO Card Showcase Wall (flanking the Gallery 3 Matrix Projection Wall)
    this.haloCardsGroup = new THREE.Group();
    this.haloCardsGroup.name = 'HaloCardShowcase';
    this.scene.add(this.haloCardsGroup);

    // 14 freestanding Beaux-Arts Grand Salon exhibition walls down the North Wing promenade
    // (gives ALL 54 original GeoV works eye-level hanging space with generous 4m+ walking aisles!)
    const salonZList = [-13.2, -20.0, -26.8, -33.6, -40.4, -47.2, -54.0];
    const salonScreenSlots = [];
    const salonWalnut = this.archMats?.walnutMat || new THREE.MeshStandardMaterial({ color: 0x5c4230, roughness: 0.56 });
    const salonStone = this.archMats?.travertineMat || trimStoneMat;
    for (const sz of salonZList) {
      for (const sx of [-4.6, 4.6]) {
        const sg = new THREE.Group();
        sg.position.set(sx, 0, sz);

        // Stepped travertine plinth & walnut baseboard
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 3.62), salonStone);
        foot.position.y = 0.12;
        foot.receiveShadow = true;
        sg.add(foot);

        // Paintable plaster exhibition body (3.46m wide x 3.95m tall)
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.85, 3.46), wallMat);
        panel.position.y = 2.16;
        panel.castShadow = true;
        panel.receiveShadow = true;
        sg.add(panel);

        // Walnut dado molding + brushed brass cornice cap
        const dado = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.10, 3.52), salonWalnut);
        dado.position.y = 0.92;
        sg.add(dado);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.12, 3.60), brassMat);
        cap.position.y = 4.14;
        sg.add(cap);

        archGroup.add(sg);

        // Clean obstacle circles along each 3.5m screen so Mook, Mush & Visitor walk around smoothly
        this.salonScreenObstacles.push(
          { x: sx, z: sz - 1.15, r: 0.62, kind: 'gallery screen' },
          { x: sx, z: sz, r: 0.62, kind: 'gallery screen' },
          { x: sx, z: sz + 1.15, r: 0.62, kind: 'gallery screen' }
        );

        // Inner promenade face + outer episode-aisle face (2 paintings per screen = 28 slots!)
        const inwardRot = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
        const outwardRot = -inwardRot;
        const inwardX = sx < 0 ? sx + 0.18 : sx - 0.18;
        const outwardX = sx < 0 ? sx - 0.18 : sx + 0.18;
        salonScreenSlots.push(
          { x: inwardX, y: 2.65, z: sz, rotY: inwardRot, maxW: 2.75, maxH: 1.95 },
          { x: outwardX, y: 2.65, z: sz, rotY: outwardRot, maxW: 2.75, maxH: 1.95 }
        );
      }
    }

    // ALL 54 guaranteed doorway-safe, window-safe, zero-overlap wall bays for Sean's original MMA_DATA collection!
    // (Outer west/east walls x = ±26.74 NEVER place art at z = 0.0 so Wing-1 & Wing-3 doorways stay 100% open!)
    this.wallPaintingSlots = [
      // 1–3: Gallery 2 back wall (center hero wall)
      { x: -4.4, y: 3.2, z: -7.22, rotY: 0 },
      { x: 0.0, y: 3.2, z: -7.22, rotY: 0 },
      { x: 4.4, y: 3.2, z: -7.22, rotY: 0 },
      // 4–7: Gallery 1 back wall (cleanly flanking Cabin doorway at x = -21.5!)
      { x: -24.8, y: 3.2, z: -7.22, rotY: 0, maxW: 2.25 },
      { x: -17.6, y: 3.2, z: -7.22, rotY: 0 },
      { x: -14.2, y: 3.2, z: -7.22, rotY: 0 },
      { x: -11.0, y: 3.2, z: -7.22, rotY: 0 },
      // 8–9: Gallery 1 outer west wall (ONLY solid spans outside West Atelier doorway z in [-2.1, +3.1]!)
      { x: -26.74, y: 3.2, z: -4.9, rotY: Math.PI / 2 },
      { x: -26.74, y: 3.2, z: 5.2, rotY: Math.PI / 2 },
      // 10–11: Gallery 3 outer east wall (ONLY solid spans outside East Rotunda doorway z in [-2.1, +3.1]!)
      { x: 26.74, y: 3.2, z: -4.9, rotY: -Math.PI / 2 },
      { x: 26.74, y: 3.2, z: 5.2, rotY: -Math.PI / 2 },
      // 12–15: Partition walls north pillars facing G1, G2, G3
      { x: -8.70, y: 3.2, z: -4.8, rotY: Math.PI / 2 },
      { x: 8.70, y: 3.2, z: -4.8, rotY: -Math.PI / 2 },
      { x: -9.30, y: 3.2, z: -4.8, rotY: -Math.PI / 2 },
      { x: 9.30, y: 3.2, z: -4.8, rotY: Math.PI / 2 },
      // 16–17: Partition walls south pillars facing G1 & G3
      { x: -9.30, y: 3.2, z: 5.2, rotY: -Math.PI / 2 },
      { x: 9.30, y: 3.2, z: 5.2, rotY: Math.PI / 2 },
      // 18–22: North Wing south return wall (facing -Z into Grand Salon, cleanly outside portals at x = ±7.35)
      { x: -12.0, y: 3.05, z: -7.76, rotY: Math.PI },
      { x: -3.5, y: 3.05, z: -7.76, rotY: Math.PI },
      { x: 0.0, y: 3.05, z: -7.76, rotY: Math.PI },
      { x: 3.5, y: 3.05, z: -7.76, rotY: Math.PI },
      { x: 12.0, y: 3.05, z: -7.76, rotY: Math.PI },
      // 23–26: North Wing Grand Apse wall flanking Episode 17 (z = -64.35, facing +Z south)
      { x: -11.4, y: 3.1, z: -64.35, rotY: 0 },
      { x: -7.6, y: 3.1, z: -64.35, rotY: 0 },
      { x: 7.6, y: 3.1, z: -64.35, rotY: 0 },
      { x: 11.4, y: 3.1, z: -64.35, rotY: 0 },
      // 27–54: 28 Grand Salon Double-Sided Beaux-Arts Exhibition Screen faces
      ...salonScreenSlots,
    ];

    // Dedicated zero-overlap wall slots exclusively for Mook's original Workshop paintings
    // (positioned cleanly between the centered front windows at x = ±18!)
    this.mookPaintingSlots = [
      { x: -8.70, y: 3.2, z: 5.2, rotY: Math.PI / 2 },
      { x: 8.70, y: 3.2, z: 5.2, rotY: -Math.PI / 2 },
      { x: -5.8, y: 3.2, z: 7.16, rotY: Math.PI },
      { x: 5.8, y: 3.2, z: 7.16, rotY: Math.PI },
      { x: -12.8, y: 3.2, z: 7.16, rotY: Math.PI },
      { x: 12.8, y: 3.2, z: 7.16, rotY: Math.PI },
      { x: -23.2, y: 3.2, z: 7.16, rotY: Math.PI },
      { x: 23.2, y: 3.2, z: 7.16, rotY: Math.PI },
    ];

    this.scene.add(archGroup);
  }

  /**
   * Hangs a real live-painted GeoV canvas (from museum-rig.js mmaTex) in a brass frame
   * with its archival paper museum plaque directly on the 3D gallery wall.
   */
  hangRealGeoVPainting({ id, title, by, kind, texture, aspect, index }) {
    const slot = this.wallPaintingSlots[index];
    if (!slot) return;

    const group = new THREE.Group();
    group.position.set(slot.x, slot.y, slot.z);
    group.rotation.y = slot.rotY;

    // Preserve true painting aspect ratio within the slot's gallery frame bay
    const maxW = slot.maxW || 2.75;
    const maxH = slot.maxH || 2.15;
    const safeAspect = Math.max(0.45, Math.min(2.6, aspect || 1.33));
    let w = maxW;
    let h = w / safeAspect;
    if (h > maxH) {
      h = maxH;
      w = h * safeAspect;
    }

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb98e62,
      roughness: 0.34,
      metalness: 0.76,
    });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.08), brassMat);
    group.add(frame);

    const canvasMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: texture })
    );
    canvasMesh.position.z = 0.05;
    group.add(canvasMesh);

    // Archival paper museum plaque beneath the frame (toneMapped: false for crisp ink contrast!)
    const sub = [by, kind].filter(Boolean).join(' · ').toUpperCase();
    const plaqueTex = makeCanvasLabel(title.slice(0, 32), sub.slice(0, 42), '#b98e62', 512, 112);
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.min(2.4, Math.max(1.4, w)), 0.38),
      new THREE.MeshBasicMaterial({ map: plaqueTex, toneMapped: false })
    );
    plaque.position.set(0, -(h / 2) - 0.32, 0.05);
    group.add(plaque);

    this.wallPaintingsGroup.add(group);
    const artId = `geov:${id}`;
    const nx = Math.sin(slot.rotY);
    const nz = Math.cos(slot.rotY);
    frame.userData = { artworkId: artId };
    canvasMesh.userData = { artworkId: artId };
    plaque.userData = { artworkId: artId };
    this.artworkClickables.push(frame, canvasMesh, plaque);

    this.artworkRegistry.set(artId, {
      artId,
      title,
      artist: by || 'GeoV Gallery',
      medium: kind || 'GeoV Painting',
      kind: 'geov-painting',
      zone: this._getZoneId(slot.x, slot.z),
      pos: new THREE.Vector3(slot.x, slot.y, slot.z),
      standPos: new THREE.Vector3(slot.x + nx * 1.9, 0.04, slot.z + nz * 1.9),
      lookAt: new THREE.Vector3(slot.x, slot.y, slot.z),
      group,
      badgeLocalPos: [Math.min(1.15, Math.max(0.68, w * 0.48)), -(h / 2) - 0.32, 0.075],
      badgeRotY: 0,
    });
    if (this._getLikesFn) {
      this._updateHeartBadgeForEntry(this.artworkRegistry.get(artId), this._getLikesFn(artId));
    }

    this.geoVPaintingRecords.push({
      id,
      artId,
      title,
      by,
      kind,
      x: slot.x,
      y: slot.y,
      z: slot.z,
      zone: this._getZoneId(slot.x, slot.z),
    });
  }

  /**
   * Mounts one of Sean's 7 original 3D sculptures restored from museum-rig.js (MMA_SCULPT)
   * at a curated, doorway-free museum display spot with stepped travertine plinth & brass plaque.
   */
  mountOriginalSculpture({ id, title, by, kind, sculpt, meshGroup, updateFn }) {
    if (!meshGroup) return;
    if (this.originalSculptures.some((s) => s.id === id)) return;

    const placements = {
      'seven-planets': { x: 0, y: 5.55, z: 0.2, rotY: 0, scale: 1.0, hanging: true, zone: 'gallery-2' },
      'red-blue-chair': { x: -18.0, y: 0, z: 4.55, rotY: Math.PI, scale: 1.38, plinthH: 0.22, plinthW: 1.45, r: 0.92, zone: 'gallery-1' },
      'the-cut': { x: -11.5, y: 0, z: 4.85, rotY: -0.45, scale: 1.75, plinthH: 0.92, plinthW: 1.08, r: 0.78, zone: 'gallery-1' },
      'a-toilet-made-well': { x: 18.0, y: 0, z: 4.65, rotY: Math.PI, scale: 1.32, plinthH: 0.36, plinthW: 1.38, r: 0.92, zone: 'gallery-3' },
      'robot-2017': { x: -2.85, y: 0, z: -10.5, rotY: 0.38, scale: 2.15, plinthH: 0.96, plinthW: 1.02, r: 0.76, zone: 'episodes' },
      doorstop: { x: 2.85, y: 0, z: -10.5, rotY: -0.38, scale: 1.9, plinthH: 0.96, plinthW: 1.02, r: 0.76, zone: 'episodes' },
      'mowersville-stone': { x: -10.5, y: 0, z: 18.6, rotY: 0.22, scale: 1.55, plinthH: 0.24, plinthW: 1.85, r: 1.05, zone: 'exterior' },
    };

    const p = placements[id];
    if (!p) return;

    const wrapper = new THREE.Group();
    wrapper.name = `OriginalSculpture_${id}`;
    wrapper.position.set(p.x, p.y, p.z);

    if (p.hanging) {
      meshGroup.scale.setScalar(p.scale);
      wrapper.add(meshGroup);
      const artId = `orig:${id}`;
      const hitSphere = new THREE.Mesh(new THREE.SphereGeometry(1.45, 10, 8), this._invisibleHitMat);
      hitSphere.position.set(0, -0.75, 0);
      hitSphere.userData = { artworkId: artId };
      wrapper.add(hitSphere);
      this.artworkClickables.push(hitSphere);
      this.originalSculpturesGroup.add(wrapper);
      this.artworkRegistry.set(artId, {
        artId,
        title,
        artist: by || 'The Council',
        medium: kind || 'Kinetic Mobile',
        kind: 'orig-sculpture',
        zone: p.zone,
        pos: new THREE.Vector3(p.x, p.y - 0.85, p.z),
        standPos: new THREE.Vector3(p.x, 0.04, p.z + 2.4),
        lookAt: new THREE.Vector3(p.x, p.y - 0.85, p.z),
        group: wrapper,
        badgeLocalPos: [0, -0.35, 0],
        badgeBillboard: true,
      });
      if (this._getLikesFn) {
        this._updateHeartBadgeForEntry(this.artworkRegistry.get(artId), this._getLikesFn(artId));
      }
      this.originalSculptures.push({
        id,
        artId,
        title,
        by,
        kind,
        sculpt,
        x: p.x,
        y: p.y - 1.1,
        z: p.z,
        r: 0,
        hanging: true,
        zone: p.zone,
        group: wrapper,
        updateFn: updateFn || null,
      });
      return;
    }

    const stoneMat = this.archMats?.travertineMat || new THREE.MeshStandardMaterial({ color: 0xf0e7d8, roughness: 0.56 });
    const brassMat = this._brassMat || new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.3, metalness: 0.76 });

    // Stepped museum plinth / dais
    const ph = p.plinthH || 0.85;
    const pw = p.plinthW || 1.25;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.16, 0.10, pw + 0.16), stoneMat);
    foot.position.y = 0.05;
    foot.receiveShadow = true;
    wrapper.add(foot);

    const body = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pw), stoneMat);
    body.position.y = ph * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    wrapper.add(body);

    const brassTrim = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.06, 0.04, pw + 0.06), brassMat);
    brassTrim.position.y = ph;
    wrapper.add(brassTrim);

    // Mount the original 3D sculpture cleanly atop the plinth
    meshGroup.scale.setScalar(p.scale);
    meshGroup.position.y = ph + 0.02;
    meshGroup.rotation.y = p.rotY;
    wrapper.add(meshGroup);

    // Crisp brass-framed front museum plaque (facing the primary viewing side)
    const sub = [by || 'THE COUNCIL', kind || 'SCULPTURE'].filter(Boolean).join(' · ').toUpperCase();
    const plaqueTex = makeCanvasLabel(title.slice(0, 28), sub.slice(0, 36), '#b98e62', 512, 128);
    const plaqueFaceZ = p.rotY === Math.PI ? -(pw * 0.5 + 0.035) : pw * 0.5 + 0.035;
    const plaqueRotY = p.rotY === Math.PI ? Math.PI : 0;
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.min(1.16, pw * 0.88), 0.30),
      new THREE.MeshBasicMaterial({ map: plaqueTex, toneMapped: false })
    );
    const plaqueY = Math.max(0.20, ph * 0.54);
    plaque.position.set(0, plaqueY, plaqueFaceZ);
    plaque.rotation.y = plaqueRotY;
    wrapper.add(plaque);

    this.originalSculpturesGroup.add(wrapper);
    const artId = `orig:${id}`;
    const sculptHit = new THREE.Mesh(new THREE.BoxGeometry(pw * 1.15, ph + 1.55, pw * 1.15), this._invisibleHitMat);
    sculptHit.position.y = (ph + 1.55) * 0.5;
    sculptHit.userData = { artworkId: artId };
    wrapper.add(sculptHit);
    body.userData = { artworkId: artId };
    plaque.userData = { artworkId: artId };
    this.artworkClickables.push(sculptHit, body, plaque);

    const viewDirZ = p.rotY === Math.PI ? -1 : 1;
    this.artworkRegistry.set(artId, {
      artId,
      title,
      artist: by || 'The Council',
      medium: kind || 'Original 3D Sculpture',
      kind: 'orig-sculpture',
      zone: p.zone,
      pos: new THREE.Vector3(p.x, ph + 0.65, p.z),
      standPos: new THREE.Vector3(p.x, 0.04, p.z + viewDirZ * 2.1),
      lookAt: new THREE.Vector3(p.x, ph + 0.65, p.z),
      group: wrapper,
      badgeLocalPos: [
        (p.rotY === Math.PI ? -1 : 1) * Math.min(0.56, pw * 0.44),
        plaqueY + 0.16,
        plaqueFaceZ + (p.rotY === Math.PI ? -0.02 : 0.02),
      ],
      badgeRotY: plaqueRotY,
    });
    if (this._getLikesFn) {
      this._updateHeartBadgeForEntry(this.artworkRegistry.get(artId), this._getLikesFn(artId));
    }

    this.originalSculptures.push({
      id,
      artId,
      title,
      by,
      kind,
      sculpt,
      x: p.x,
      y: ph + 0.65,
      z: p.z,
      r: p.r || 0.85,
      hanging: false,
      zone: p.zone,
      group: wrapper,
      updateFn: updateFn || null,
    });
  }

  /**
   * Mounts up to 8 live-rendered HALO cards in brass frames flanking the Gallery 3
   * Matrix Projection Wall (4 on the left bay, 4 on the right bay).
   */
  mountHaloCardShowcase(cardsWithTextures) {
    // Clear previous cards cleanly
    while (this.haloCardsGroup.children.length > 0) {
      const child = this.haloCardsGroup.children[0];
      this.haloCardsGroup.remove(child);
    }

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb98e62,
      roughness: 0.34,
      metalness: 0.78,
    });

    // 8 positions flanking the Gallery 3 Matrix wall (x = 18 ± 5.7..7.3, two rows)
    const slots = [
      { x: 11.4, y: 4.1, z: -7.18 },
      { x: 12.7, y: 4.1, z: -7.18 },
      { x: 11.4, y: 2.2, z: -7.18 },
      { x: 12.7, y: 2.2, z: -7.18 },
      { x: 23.3, y: 4.1, z: -7.18 },
      { x: 24.6, y: 4.1, z: -7.18 },
      { x: 23.3, y: 2.2, z: -7.18 },
      { x: 24.6, y: 2.2, z: -7.18 },
    ];

    cardsWithTextures.slice(0, slots.length).forEach(({ card, texture }, idx) => {
      if (!texture) return;
      const s = slots[idx];
      const g = new THREE.Group();
      g.position.set(s.x, s.y, s.z);

      const w = 1.05;
      const h = w * 1.4;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.06), brassMat);
      g.add(frame);

      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: texture })
      );
      face.position.z = 0.04;
      face.userData = { haloCardId: card.id };
      g.add(face);

      this.haloCardsGroup.add(g);
    });
  }

  _buildPedestals() {
    // Sculpted Beaux-Arts stepped travertine & brushed-brass museum pedestals (no crude plain cylinders!)
    const pedShaftGeo = new THREE.CylinderGeometry(0.62, 0.68, 0.86, 16);
    const pedFootGeo = new THREE.BoxGeometry(1.54, 0.16, 1.54);
    const pedCapGeo = new THREE.BoxGeometry(1.48, 0.13, 1.48);
    const pedMat = this.archMats?.travertineMat || new THREE.MeshStandardMaterial({
      color: 0xf0e7d8,
      roughness: 0.56,
      metalness: 0.06,
    });
    const pedTopBrassMat = this._brassMat || new THREE.MeshStandardMaterial({
      color: 0xc29563,
      roughness: 0.30,
      metalness: 0.76,
    });
    const ringGeo = new THREE.TorusGeometry(0.88, 0.042, 10, 36);

    for (const g of GALLERIES) {
      // 5 pedestals per gallery — arranged cleanly away from all doorways so corridors stay wide & snag-free!
      const slots =
        g.id === 'gallery-3'
          ? [
              { x: g.centerX - 4.4, z: -1.6 },
              { x: g.centerX, z: 0.5 },
              { x: g.centerX + 4.4, z: -1.6 },
              { x: g.centerX - 4.2, z: 3.3 },
              { x: g.centerX + 4.2, z: 3.3 },
            ]
          : [
              { x: g.centerX - 4.2, z: -3.4 },
              { x: g.centerX, z: -4.2 },
              { x: g.centerX + 4.2, z: -3.4 },
              { x: g.centerX - (g.id === 'gallery-2' ? 4.4 : 4.2), z: g.id === 'gallery-2' ? 1.5 : 2.9 },
              { x: g.centerX + (g.id === 'gallery-2' ? 4.4 : 4.2), z: g.id === 'gallery-2' ? 1.5 : 2.9 },
            ];

      slots.forEach((pos, idx) => {
        const key = `${g.id}:${idx}`;
        const group = new THREE.Group();
        group.position.set(pos.x, 0, pos.z);

        const foot = new THREE.Mesh(pedFootGeo, pedMat);
        foot.position.y = 0.08;
        foot.castShadow = true;
        foot.receiveShadow = true;
        group.add(foot);

        const base = new THREE.Mesh(pedShaftGeo, pedMat);
        base.position.y = 0.59;
        base.castShadow = true;
        base.receiveShadow = true;
        base.userData = { pedestalKey: key, galleryId: g.id, pedestalIndex: idx };
        group.add(base);
        this.clickableMeshes.push(base);

        const cap = new THREE.Mesh(pedCapGeo, pedMat);
        cap.position.y = 1.09;
        cap.castShadow = true;
        cap.receiveShadow = true;
        cap.userData = { pedestalKey: key, galleryId: g.id, pedestalIndex: idx };
        group.add(cap);
        this.clickableMeshes.push(cap);

        // Invisible sculpture-body hit cylinder atop the pedestal so clicking directly on any 3D GEO_SPLAT statue selects it!
        const statueHit = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.52, 10), this._invisibleHitMat);
        statueHit.position.y = 1.94;
        statueHit.userData = { pedestalKey: key, galleryId: g.id, pedestalIndex: idx };
        group.add(statueHit);
        this.clickableMeshes.push(statueHit);

        // Warm brass molding collars at base and capital
        const topTrim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.026, 8, 28), pedTopBrassMat);
        topTrim.rotation.x = Math.PI / 2;
        topTrim.position.y = 1.01;
        group.add(topTrim);
        const lowTrim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.024, 8, 28), pedTopBrassMat);
        lowTrim.rotation.x = Math.PI / 2;
        lowTrim.position.y = 0.17;
        group.add(lowTrim);

        // Alien Color status ring around pedestal base
        const ringMat = new THREE.MeshStandardMaterial({
          color: 0x00ffff,
          emissive: 0x00ffff,
          emissiveIntensity: 0.7,
          roughness: 0.2,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.06;
        group.add(ring);

        // Canon-lock white halo (shown only when locked === true)
        const lockHalo = new THREE.Mesh(
          new THREE.TorusGeometry(0.78, 0.03, 8, 36),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        lockHalo.rotation.x = Math.PI / 2;
        lockHalo.position.y = 1.18;
        lockHalo.visible = false;
        group.add(lockHalo);

        // Amber upkeep / dusty calibration ring (sits cleanly at top collar above the front plinth plaque!)
        const upkeepMat = new THREE.MeshBasicMaterial({ color: 0xffb300, transparent: true, opacity: 0.85 });
        const upkeepRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.032, 8, 32), upkeepMat);
        upkeepRing.rotation.x = Math.PI / 2;
        upkeepRing.position.y = 1.15;
        upkeepRing.visible = false;
        group.add(upkeepRing);

        this.scene.add(group);
        this.pedestals.set(key, {
          key,
          galleryId: g.id,
          pedestalIndex: idx,
          group,
          ringMat,
          lockHalo,
          upkeepRing,
          upkeepMat,
          repairFlash: 0,
          topPosition: new THREE.Vector3(pos.x, 1.25, pos.z),
          inspectPosition: new THREE.Vector3(pos.x, 2.35, pos.z + 2.3),
        });
      });
    }

    // Seed 2 real initial upkeep pedestals so Mook's Splat Brain immediately has museum maintenance to fix up!
    this.markPedestalNeedsFix('gallery-1:0');
    this.markPedestalNeedsFix('gallery-2:1');
  }

  markPedestalNeedsFix(key) {
    const ped = this.pedestals.get(key);
    if (!ped) return false;
    this.dustyPedestalKeys.add(key);
    if (ped.upkeepRing) ped.upkeepRing.visible = true;
    return true;
  }

  fixPedestal(key) {
    const ped = this.pedestals.get(key);
    if (!ped) return false;
    const wasDusty = this.dustyPedestalKeys.delete(key);
    if (ped.upkeepRing) ped.upkeepRing.visible = false;
    ped.repairFlash = 1.0;
    ped.ringMat.color.set('#00f5a0');
    ped.ringMat.emissive.set('#00f5a0');
    ped.ringMat.emissiveIntensity = 1.35;
    this.totalRepairs += 1;
    return wasDusty || true;
  }

  restorePedestalCare(care) {
    if (!Array.isArray(care?.dusty)) return;
    this.dustyPedestalKeys.clear();
    const dusty = new Set(care.dusty);
    for (const [key, pedestal] of this.pedestals) {
      const needsPolish = dusty.has(key);
      if (needsPolish) this.dustyPedestalKeys.add(key);
      if (pedestal.upkeepRing) pedestal.upkeepRing.visible = needsPolish;
    }
    this.totalRepairs = Math.max(0, Number(care.total) || 0);
  }

  /**
   * Computes real physical museum metrics fed directly into Mook's 3D Splat Brain sensors!
   */
  getMuseumOpsStatus(curator, life, workshop) {
    const exhibits = curator ? curator.getExhibits() : [];
    const totalPedestals = this.pedestals.size;
    const emptyPedestals = Math.max(0, totalPedestals - exhibits.length);
    const totalWallBays = this.mookPaintingSlots ? this.mookPaintingSlots.length : 0;
    const hungPaintings = this._mookHungBySlot ? this._mookHungBySlot.size : 0;
    const bareWallSlots = Math.max(0, totalWallBays - hungPaintings);
    const decorCount = life ? life.getState().decorCount || 0 : 0;
    const decorGaps = Math.max(0, 6 - decorCount);
    const dustyKeys = Array.from(this.dustyPedestalKeys).filter((k) => this.pedestals.has(k));
    const dustyCount = dustyKeys.length;
    const points = workshop ? workshop.getState().points : 0;
    const canExpand = Boolean(workshop && points >= 80 && workshop.getNextExpansionSpec());

    let nextDustyTarget = null;
    if (dustyKeys.length > 0) {
      const key = dustyKeys[0];
      const ped = this.pedestals.get(key);
      const ex = exhibits.find((e) => `${e.galleryId}:${e.pedestalIndex}` === key);
      if (ped) {
        nextDustyTarget = {
          key,
          galleryId: ped.galleryId,
          pedestalIndex: ped.pedestalIndex,
          exhibitName: ex ? ex.name : `Pedestal ${ped.pedestalIndex + 1} (${ped.galleryId})`,
          standPos: ped.inspectPosition.clone(),
          lookAt: ped.topPosition.clone(),
        };
      }
    }

    // Museum health (0–100%): drops with dusty/dim fixtures & bare decor, rises as Mook fixes & curates!
    const rawHealth = 100 - dustyCount * 14 - Math.min(18, bareWallSlots * 2) - Math.min(12, decorGaps * 2);
    const museumHealth = Math.max(25, Math.min(100, Math.round(rawHealth)));

    return {
      museumHealth,
      dustyCount,
      dustyKeys,
      nextDustyTarget,
      bareWallSlots,
      hungPaintings,
      totalWallBays,
      emptyPedestals,
      totalPedestals,
      decorGaps,
      canExpand,
      totalRepairs: this.totalRepairs,
    };
  }

  _buildMatrixProjectionWall() {
    const g3 = GALLERIES.find((g) => g.id === 'gallery-3');
    const frameGroup = new THREE.Group();
    frameGroup.position.set(g3.centerX, 3.05, -7.18);

    // Metallic frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(9.4, 4.8, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 })
    );
    frameGroup.add(frame);

    // Dynamic CanvasTexture screen
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(9.0, 4.4),
      new THREE.MeshBasicMaterial({ map: this.matrixTexture })
    );
    screen.position.z = 0.1;
    frameGroup.add(screen);

    this.scene.add(frameGroup);
  }

  /**
   * Builds each exhibit through the GEO_SPLAT node pipeline:
   *   .geo Handle -> Geo-to-Geo Node Tree -> Splat Point Cloud (zero polygons)
   */
  _createExhibitMesh(exhibit) {
    const root = new THREE.Group();
    root.userData = { exhibitId: exhibit.id };

    const bodyGroup = new THREE.Group();
    const handleDoc = exhibit.geoHandle || GEO_HANDLE_LIBRARY[exhibit.id] || GEO_HANDLE_LIBRARY['matrix-resonance'];
    const splatObj = evaluateGeoHandleToSplats(handleDoc, this.splatParams);

    splatObj.pointsMesh.visible = this.splatParams.renderMode !== 'handles';
    splatObj.handleOverlay.visible = this.splatParams.renderMode !== 'splats';
    bodyGroup.add(splatObj.pointsMesh);
    bodyGroup.add(splatObj.handleOverlay);
    root.add(bodyGroup);

    // Sleek museum brass-framed plinth plaque mounted cleanly ON THE FRONT OF THE PEDESTAL
    // (NEVER floats in mid-air over wall paintings or the Matrix projection screen!)
    const plaqueTex = makeCanvasLabel(
      exhibit.locked ? `🎬 ${exhibit.name}` : exhibit.name,
      `[${exhibit.stateCode}] ${getPaletteEntry(exhibit.stateCode).name.toUpperCase()} · ${splatObj.splatCount} PTS`,
      getPaletteEntry(exhibit.stateCode).hex,
      512,
      144
    );
    const labelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 0.34),
      new THREE.MeshBasicMaterial({ map: plaqueTex, toneMapped: false })
    );
    // Relative to ped.topPosition (y = 1.25): sits cleanly on the front face of the pedestal cap/shaft!
    labelMesh.position.set(0, -0.56, 0.74);
    root.add(labelMesh);

    const plaqueBacking = new THREE.Mesh(
      new THREE.BoxGeometry(1.24, 0.40, 0.04),
      this._brassMat || new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.34, metalness: 0.72 })
    );
    plaqueBacking.position.set(0, -0.56, 0.71);
    root.add(plaqueBacking);

    return {
      root,
      bodyGroup,
      splatObj,
      handleDoc,
      labelSprite: labelMesh,
      lastLabelSig: `${exhibit.name}|${exhibit.locked}|${exhibit.stateCode}|${splatObj.splatCount}`,
    };
  }

  /**
   * Live-updates GEO_SPLAT shader uniforms or rebuilds splats when density changes.
   */
  setSplatParams(partial, mook = null, mush = null) {
    const prevDensity = this.splatParams.density;
    const prevJitter = this.splatParams.sizeJitter;
    this.splatParams = { ...this.splatParams, ...partial };
    const needsRebuild =
      this.splatParams.density !== prevDensity || this.splatParams.sizeJitter !== prevJitter;

    for (const entry of this.exhibitMeshes.values()) {
      if (needsRebuild) {
        entry.bodyGroup.remove(entry.splatObj.pointsMesh);
        entry.bodyGroup.remove(entry.splatObj.handleOverlay);
        entry.splatObj.geometry.dispose();
        entry.splatObj.material.dispose();

        entry.splatObj = evaluateGeoHandleToSplats(entry.handleDoc, this.splatParams);
        entry.bodyGroup.add(entry.splatObj.pointsMesh);
        entry.bodyGroup.add(entry.splatObj.handleOverlay);
      }

      const u = entry.splatObj.material.uniforms;
      u.uSplatSize.value = this.splatParams.splatSize;
      u.uFuzz.value = this.splatParams.fuzz;
      u.uInkEdge.value = this.splatParams.inkEdge;

      entry.splatObj.pointsMesh.visible = this.splatParams.renderMode !== 'handles';
      entry.splatObj.handleOverlay.visible = this.splatParams.renderMode !== 'splats';
    }

    if (mook && typeof mook.setSplatParams === 'function') {
      mook.setSplatParams(this.splatParams, needsRebuild);
    }
    if (mush && typeof mush.setSplatParams === 'function') {
      mush.setSplatParams(this.splatParams, needsRebuild);
    }
    if (this.episodeWing) {
      this.episodeWing.setSplatParams(this.splatParams, needsRebuild);
    }
  }

  getSplatStats(mook = null) {
    let totalHandles = 0;
    let totalSplats = 0;
    for (const entry of this.exhibitMeshes.values()) {
      totalHandles += entry.splatObj.handleCount;
      totalSplats += entry.splatObj.splatCount;
    }
    if (this.episodeWing) {
      const epStats = this.episodeWing.getSplatStats();
      totalHandles += epStats.handles;
      totalSplats += epStats.splats;
    }
    if (mook && mook.splatObj) {
      totalHandles += mook.splatObj.handleCount;
      totalSplats += mook.splatObj.splatCount + (mook.headBrain?.splatCount || 0);
    }
    return { totalHandles, totalSplats, params: { ...this.splatParams } };
  }

  /**
   * Synchronizes all 3D exhibits and pedestal status rings with curator.js state.
   */
  syncExhibits(exhibits) {
    // Remove meshes for exhibits no longer in the manifest (e.g., reset or recycled sketch)
    const activeIds = new Set(exhibits.map((e) => e.id));
    for (const [id, entry] of this.exhibitMeshes.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.root);
        entry.splatObj.geometry.dispose();
        entry.splatObj.material.dispose();
        this.exhibitMeshes.delete(id);
      }
    }

    // Reset all pedestals to neutral first
    for (const ped of this.pedestals.values()) {
      ped.ringMat.color.set('#1e293b');
      ped.ringMat.emissive.set('#1e293b');
      ped.ringMat.emissiveIntensity = 0.2;
      ped.lockHalo.visible = false;
      ped.exhibitId = null;
    }

    for (const ex of exhibits) {
      let entry = this.exhibitMeshes.get(ex.id);
      if (!entry) {
        entry = this._createExhibitMesh(ex);
        this.exhibitMeshes.set(ex.id, entry);
        this.scene.add(entry.root);
      }

      const key = `${ex.galleryId}:${ex.pedestalIndex}`;
      const ped = this.pedestals.get(key);
      if (ped) {
        entry.root.position.copy(ped.topPosition);
        const palette = getPaletteEntry(ex.stateCode);
        ped.ringMat.color.set(palette.hex);
        ped.ringMat.emissive.set(palette.hex);
        ped.ringMat.emissiveIntensity = ex.locked ? 1.1 : 0.75;
        ped.lockHalo.visible = Boolean(ex.locked);
        ped.exhibitId = ex.id;

        const artId = `exhibit:${ex.id}`;
        this.artworkRegistry.set(artId, {
          artId,
          exhibitId: ex.id,
          title: ex.name,
          artist: ex.builtByMook ? "Mook's Workshop" : 'GEO_SPLAT Collection',
          medium: ex.builtByMook ? 'Mook 3D GEO_SPLAT Sculpture' : 'GEO_SPLAT Sculpture',
          kind: ex.builtByMook ? 'mook-sculpture' : 'exhibit',
          builtByMook: Boolean(ex.builtByMook),
          zone: ex.galleryId,
          pos: ped.topPosition.clone().add(new THREE.Vector3(0, 0.65, 0)),
          standPos: ped.inspectPosition.clone(),
          lookAt: ped.topPosition.clone().add(new THREE.Vector3(0, 0.6, 0)),
          group: entry.root,
          badgeLocalPos: [0.58, -0.36, 0.77],
          badgeRotY: 0,
        });
        if (this._getLikesFn) {
          this._updateHeartBadgeForEntry(this.artworkRegistry.get(artId), this._getLikesFn(artId));
        }
      }

      // Update billboard texture only if name/lock/state/splat count changed
      const sig = `${ex.name}|${ex.locked}|${ex.stateCode}|${entry.splatObj.splatCount}`;
      if (entry.lastLabelSig !== sig) {
        const palette = getPaletteEntry(ex.stateCode);
        const oldMap = entry.labelSprite.material.map;
        entry.labelSprite.material.map = makeCanvasLabel(
          ex.locked ? `🎬 ${ex.name}` : ex.name,
          `[${ex.stateCode}] ${palette.name.toUpperCase()} · ${entry.splatObj.splatCount} PTS`,
          palette.hex,
          512,
          144
        );
        entry.labelSprite.material.needsUpdate = true;
        if (oldMap) oldMap.dispose();
        entry.lastLabelSig = sig;
      }
    }
  }

  getExhibitInspectPositions(exhibit) {
    const key = `${exhibit.galleryId}:${exhibit.pedestalIndex}`;
    const ped = this.pedestals.get(key);
    if (!ped) {
      return {
        mookPos: new THREE.Vector3(0, 2.35, 1.5),
        lookAt: new THREE.Vector3(0, 1.8, -2),
      };
    }
    return {
      mookPos: ped.inspectPosition.clone(),
      lookAt: ped.topPosition.clone().add(new THREE.Vector3(0, 0.6, 0)),
    };
  }

  getGalleryCenterPosition(galleryId) {
    const g = GALLERIES.find((item) => item.id === galleryId);
    const x = g ? g.centerX : 0;
    return {
      mookPos: new THREE.Vector3(x, 2.35, 1.2),
      lookAt: new THREE.Vector3(x, 2.0, -5.0),
    };
  }

  setFirstPerson(enabled, visitor = null) {
    this.firstPerson = Boolean(enabled);
    if (this.firstPerson) {
      this.brainView = false;
      this._lastBrainHeadPos = null;
      this.controls.minDistance = 2.0;
    }
    this.controls.enabled = !this.firstPerson;
    if (this.firstPerson) {
      this.activePreset = 'first-person';
      this.cameraTransition = null;
      if (visitor) {
        this.fpYaw = visitor.currentYaw ?? Math.PI;
        this.fpPitch = -0.04;
        visitor.setFirstPersonHidden(true);
      }
    } else {
      if (visitor) visitor.setFirstPersonHidden(false);
      if (this.activePreset === 'first-person') {
        const vp = visitor ? visitor.getPosition() : new THREE.Vector3(0, 0.04, 4.1);
        const yaw = visitor?.currentYaw ?? Math.PI;
        this.camera.position.set(vp.x - Math.sin(yaw) * 4.4, 3.2, vp.z - Math.cos(yaw) * 4.4);
        this.controls.target.set(vp.x, 1.45, vp.z);
        this.controls.update();
        this.activePreset = 'visitor-follow';
      }
    }
  }

  /**
   * Zooms right into Mook's head with a view-dependent skull cutaway so you can
   * orbit around his living 3D GEO_SPLAT neural brain & helical mind noodles!
   */
  setBrainViewMode(enabled, mook = null, mush = null, target = 'mook') {
    this.brainView = Boolean(enabled);
    this.brainViewTarget = target === 'mush' ? 'mush' : 'mook';
    if (mook) mook.setBrainView(this.brainView && this.brainViewTarget === 'mook');
    if (mush && typeof mush.setBrainView === 'function') {
      mush.setBrainView(this.brainView && this.brainViewTarget === 'mush');
    }
    const subject = this.brainViewTarget === 'mush' && mush ? mush : mook;
    if (this.brainView && subject) {
      this.firstPerson = false;
      this.controls.enabled = true;
      this.controls.minDistance = 0.42;
      this.activePreset = 'brain-view';
      const headPos = subject.getHeadWorldPosition(new THREE.Vector3());
      const yaw = subject.currentYaw ?? 0;
      const fx = Math.sin(yaw);
      const fz = Math.cos(yaw);
      const rx = fz;
      const rz = -fx;
      const camDist = this.brainViewTarget === 'mush' ? 0.92 : 1.02;
      const framedLook = new THREE.Vector3(headPos.x + rx * 0.20, headPos.y - 0.02, headPos.z + rz * 0.20);
      const targetCam = new THREE.Vector3(
        framedLook.x + fx * camDist + rx * 0.14,
        headPos.y + 0.08,
        framedLook.z + fz * camDist + rz * 0.14
      );
      this.cameraTransition = {
        targetPos: targetCam,
        targetLook: framedLook,
      };
      this._lastBrainHeadPos = headPos.clone();
    } else {
      this.controls.minDistance = 2.0;
      this._lastBrainHeadPos = null;
      if (this.activePreset === 'brain-view') {
        this.setCameraPreset('gallery-2');
      }
    }
  }

  setCameraPreset(presetName) {
    this.firstPerson = false;
    this.brainView = false;
    this.brainViewTarget = 'mook'; // 'mook' | 'mush'
    this._lastBrainHeadPos = null;
    this.controls.minDistance = 2.0;
    this.controls.enabled = true;
    this.activePreset = presetName;
    if (presetName === 'follow-mook') {
      this.cameraTransition = null;
      return;
    }

    const presets = {
      exterior: { pos: new THREE.Vector3(0, 8.8, 31.5), target: new THREE.Vector3(0, 4.4, 4.5), walkPos: new THREE.Vector3(0, 0.04, 15.0), yaw: Math.PI },
      'gallery-1': { pos: new THREE.Vector3(-16.2, 3.85, 5.6), target: new THREE.Vector3(-18.8, 2.1, -4.4), walkPos: new THREE.Vector3(-18.0, 0.04, 2.2), yaw: Math.PI },
      'gallery-2': { pos: new THREE.Vector3(0, 4.0, 6.2), target: new THREE.Vector3(0, 2.0, -3.6), walkPos: new THREE.Vector3(0, 0.04, 2.2), yaw: Math.PI },
      'gallery-3': { pos: new THREE.Vector3(18.0, 3.65, 5.2), target: new THREE.Vector3(18.0, 2.65, -6.5), walkPos: new THREE.Vector3(18.0, 0.04, 2.2), yaw: Math.PI },
      workshop: { pos: new THREE.Vector3(-1.3, 2.8, 1.8), target: new THREE.Vector3(-5.1, 1.25, 4.9), walkPos: new THREE.Vector3(-3.0, 0.04, 3.2), yaw: -2.35 },
      halo: { pos: new THREE.Vector3(1.3, 2.8, 1.8), target: new THREE.Vector3(5.1, 1.15, 4.9), walkPos: new THREE.Vector3(3.0, 0.04, 3.2), yaw: 2.35 },
      cabin: { pos: new THREE.Vector3(-26.5, 3.15, -17.4), target: new THREE.Vector3(-26.5, 1.55, -28.0), walkPos: new THREE.Vector3(-24.8, 0.04, -22.2), yaw: -2.85 },
      episodes: { pos: new THREE.Vector3(0, 4.3, -8.8), target: new THREE.Vector3(0, 2.7, -30.0), walkPos: new THREE.Vector3(0, 0.04, -11.5), yaw: Math.PI },
    };

    if (!presets[presetName] && presetName.startsWith('wing-')) {
      const g = GALLERIES.find((item) => item.id === presetName);
      if (g) {
        const cz = g.centerZ || 0;
        presets[presetName] = {
          pos: new THREE.Vector3(g.centerX, 4.1, cz + 6.0),
          target: new THREE.Vector3(g.centerX, 2.0, cz - 3.2),
          walkPos: new THREE.Vector3(g.centerX, 0.04, cz + 2.2),
          yaw: Math.PI,
        };
      }
    }

    const p = presets[presetName];
    if (p) {
      // When teleporting across rooms (e.g. Gallery 2 -> Gallery 1 or Gallery 3), jump cleanly across
      // solid partition walls into the destination room with a brisk 1.4m settle glide instead of sliding through a gray wall!
      const dist = this.camera.position.distanceTo(p.pos);
      const fromZone = this._getZoneId(this.camera.position.x, this.camera.position.z);
      const toZone = this._getZoneId(p.pos.x, p.pos.z);
      if (dist > 9.5 && fromZone !== toZone) {
        const dir = p.pos.clone().sub(p.target).normalize();
        this.camera.position.copy(p.pos).addScaledVector(dir, 1.15);
        this.controls.target.copy(p.target);
        this.controls.update();
      }
      this.cameraTransition = {
        targetPos: p.pos.clone(),
        targetLook: p.target.clone(),
        fast: true,
      };
    }
    return p || null;
  }

  focusEpisode(epNum) {
    if (!this.episodeWing) return null;
    const bay = this.episodeWing.getBay(epNum);
    if (!bay) return null;
    this.firstPerson = false;
    this.controls.enabled = true;
    this.activePreset = 'episodes';
    this.cameraTransition = {
      targetPos: bay.camPos.clone(),
      targetLook: bay.camTarget.clone(),
    };
    return bay;
  }

  pickEpisodeBay(clientX, clientY) {
    if (!this.episodeWing) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, this.camera);
    const hits = raycaster.intersectObjects(this.episodeWing.clickableMeshes, false);
    if (hits.length === 0) return null;
    const { episodeNumber, episodeAction } = hits[0].object.userData;
    const bay = this.episodeWing.getBay(episodeNumber);
    return bay ? { bay, action: episodeAction } : null;
  }

  setWallColor(hex, immediate = false) {
    if (!this.wallMat) return;
    if (immediate) {
      this.wallMat.color.set(hex);
      this._targetWallColor = null;
    } else {
      this._targetWallColor = new THREE.Color(hex);
    }
  }

  pickHaloStation(clientX, clientY) {
    if (!this.haloStation) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, this.camera);
    const hits = raycaster.intersectObjects(this.haloStation.clickableMeshes, false);
    if (hits.length === 0) return null;
    return hits[0].object.userData.stationAction || null;
  }

  pickWorkshopAction(clientX, clientY) {
    if (!this.workshop) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, this.camera);
    const hits = raycaster.intersectObjects(this.workshop.clickableMeshes, false);
    if (hits.length === 0) return null;
    return hits[0].object.userData.workshopAction || null;
  }

  /**
   * Reserves the next dedicated zero-overlap wall bay for Mook's painting and returns
   * the exact floor position + look target so Mook physically walks over to hang it!
   */
  getNextMookPaintingTarget() {
    const slots = this.mookPaintingSlots || [];
    if (slots.length === 0) return null;
    const slotIdx = this._mookPaintingSlotCursor % slots.length;
    this._mookPaintingSlotCursor += 1;
    const slot = slots[slotIdx];
    // Compute outward wall normal from rotY so Mook stands 1.65m in front of the wall facing it
    const nx = Math.sin(slot.rotY);
    const nz = Math.cos(slot.rotY);
    return {
      slotIdx,
      slot,
      standPos: new THREE.Vector3(slot.x + nx * 1.65, 0.04, slot.z + nz * 1.65),
      lookAt: new THREE.Vector3(slot.x, slot.y, slot.z),
    };
  }

  _detachArtworkClickables(group) {
    if (!group) return;
    const toRemove = new Set();
    group.traverse((obj) => {
      if (obj.userData?.artworkId) toRemove.add(obj);
    });
    if (toRemove.size > 0) {
      this.artworkClickables = this.artworkClickables.filter((m) => !toRemove.has(m));
    }
    const oldArtId = group.userData?.mookArtId;
    if (oldArtId) {
      this._artworkHeartMeshes.delete(oldArtId);
      this.artworkRegistry.delete(oldArtId);
    }
  }

  _updateHeartBadgeForEntry(entry, likes = 0) {
    if (!entry || !entry.group) return;
    const count = Math.max(0, Math.round(Number(likes || 0)));
    const existing = this._artworkHeartMeshes.get(entry.artId);
    if (count <= 0) {
      if (existing) {
        existing.mesh.parent?.remove(existing.mesh);
        existing.mesh.material?.map?.dispose?.();
        existing.mesh.material?.dispose?.();
        this._artworkHeartMeshes.delete(entry.artId);
      }
      return;
    }
    if (existing && existing.likes === count) return;

    const tex = makeHeartBadgeTexture(count);
    if (existing) {
      const oldMap = existing.mesh.material.map;
      existing.mesh.material.map = tex;
      existing.mesh.material.needsUpdate = true;
      if (oldMap) oldMap.dispose();
      existing.likes = count;
      return;
    }

    let badgeMesh;
    if (entry.badgeBillboard) {
      badgeMesh = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, toneMapped: false }));
      badgeMesh.scale.set(0.42, 0.19, 1);
    } else {
      badgeMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.46, 0.21),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false })
      );
      badgeMesh.rotation.y = entry.badgeRotY || 0;
    }
    const [bx, by, bz] = entry.badgeLocalPos || [0.55, -0.35, 0.08];
    badgeMesh.position.set(bx, by, bz);
    badgeMesh.userData = { artworkId: entry.artId };
    entry.group.add(badgeMesh);
    this._artworkHeartMeshes.set(entry.artId, { mesh: badgeMesh, likes: count });
  }

  syncArtworkHeartBadges(getLikesFn) {
    if (typeof getLikesFn === 'function') {
      this._getLikesFn = getLikesFn;
    }
    if (!this._getLikesFn) return;
    for (const entry of this.artworkRegistry.values()) {
      this._updateHeartBadgeForEntry(entry, this._getLikesFn(entry.artId));
    }
  }

  spawnLikeHeartBurst(worldPos, count = 7) {
    if (!worldPos) return;
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this._heartParticleTex,
        transparent: true,
        opacity: 0.96,
        depthWrite: false,
        toneMapped: false,
      });
      const sp = new THREE.Sprite(mat);
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const spread = 0.22 + Math.random() * 0.36;
      sp.position.set(
        worldPos.x + Math.cos(ang) * spread,
        worldPos.y + 0.1 + Math.random() * 0.35,
        worldPos.z + Math.sin(ang) * spread
      );
      const baseScale = 0.22 + Math.random() * 0.14;
      sp.scale.set(baseScale, baseScale, 1);
      this.scene.add(sp);
      this._heartBurstParticles.push({
        sprite: sp,
        vx: Math.cos(ang) * (0.28 + Math.random() * 0.25),
        vy: 0.85 + Math.random() * 0.55,
        vz: Math.sin(ang) * (0.28 + Math.random() * 0.25),
        age: 0,
        maxAge: 1.35 + Math.random() * 0.45,
        baseScale,
      });
    }
  }

  getArtworkById(artId) {
    return this.artworkRegistry.get(artId) || null;
  }

  findArtworkByName(query, { exact = false } = {}) {
    if (exact) {
      const title = artworkTitleKey(query);
      if (!title) return null;
      const matches = [...this.artworkRegistry.values()].filter((entry) => artworkTitleKey(entry.title) === title);
      return matches.length === 1 ? matches[0] : null;
    }
    const q = String(query || '').trim().toLowerCase();
    if (!q) return null;
    let best = null;
    let bestScore = 0;
    for (const entry of this.artworkRegistry.values()) {
      const t = (entry.title || '').toLowerCase();
      if (!t) continue;
      let score = 0;
      if (t === q) score = 10;
      else if (t.includes(q)) score = 6 + q.length / Math.max(1, t.length);
      else if (q.includes(t) && t.length >= 4) score = 5;
      else {
        const words = q.split(/\s+/).filter((w) => w.length >= 3);
        for (const w of words) {
          if (t.includes(w)) score += 2;
        }
      }
      if (entry.kind === 'mook-painting' || entry.kind === 'mook-sculpture') score += 0.25;
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    }
    return bestScore >= 2 ? best : null;
  }

  /**
   * Hangs a freshly painted Mook workshop canvas at a specific wall slot (or next free slot).
   */
  hangMookPainting({ title, texture, aspect, styleMeta = null, artist = "Mook's Workshop" }, forcedSlotIdx = null) {
    const slots = this.mookPaintingSlots || [];
    if (slots.length === 0) return;

    const slotIdx = forcedSlotIdx !== null && forcedSlotIdx !== undefined
      ? forcedSlotIdx % slots.length
      : (this._mookPaintingSlotCursor++) % slots.length;
    const slot = slots[slotIdx];

    // Remove previous Mook painting in this slot if wrapping around so frames never overlap
    const prev = this._mookHungBySlot.get(slotIdx);
    if (prev) {
      this._detachArtworkClickables(prev);
      this.wallPaintingsGroup.remove(prev);
    }

    const slug = String(title || 'mook-study').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'study';
    const artId = `mook-paint:${slotIdx}:${slug}`;

    const group = new THREE.Group();
    group.position.set(slot.x, slot.y, slot.z);
    group.rotation.y = slot.rotY;
    group.userData = { mookArtId: artId };

    const w = 2.2;
    const h = w / Math.max(0.6, Math.min(2.0, aspect || 1.33));
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.08),
      this._brassMat || new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.34, metalness: 0.74 })
    );
    frame.userData = { artworkId: artId };
    group.add(frame);

    const canvasMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: texture })
    );
    canvasMesh.position.z = 0.05;
    canvasMesh.userData = { artworkId: artId };
    group.add(canvasMesh);

    const plaqueTex = makeCanvasLabel(title.slice(0, 28), `${artist.toUpperCase()} · ORIGINAL`, '#c29563', 512, 112);
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(2.0, 0.4),
      new THREE.MeshBasicMaterial({ map: plaqueTex })
    );
    plaque.position.set(0, -(h / 2) - 0.32, 0.05);
    plaque.userData = { artworkId: artId };
    group.add(plaque);

    this.artworkClickables.push(frame, canvasMesh, plaque);
    this.wallPaintingsGroup.add(group);
    this._mookHungBySlot.set(slotIdx, group);

    // Serialize painting canvas into compact JPEG dataUrl so Mook's progressive art stays saved across reloads & visitors!
    let dataUrl = null;
    try {
      const img = texture?.image;
      if (img && typeof img.toDataURL === 'function') {
        dataUrl = img.toDataURL('image/jpeg', 0.72);
      } else if (typeof img?.src === 'string' && img.src.startsWith('data:image')) {
        dataUrl = img.src;
      }
    } catch {
      // ignore tainted canvas
    }

    const nx = Math.sin(slot.rotY);
    const nz = Math.cos(slot.rotY);
    this.artworkRegistry.set(artId, {
      artId,
      slotIdx,
      title: String(title || 'Mook Study').slice(0, 40),
      artist,
      medium: artist === "Mush's Workshop" ? 'Mush Original Painting' : 'Mook Original Painting',
      kind: 'mook-painting',
      builtByMook: true,
      zone: this._getZoneId(slot.x, slot.z),
      pos: new THREE.Vector3(slot.x, slot.y, slot.z),
      standPos: new THREE.Vector3(slot.x + nx * 1.75, 0.04, slot.z + nz * 1.75),
      lookAt: new THREE.Vector3(slot.x, slot.y, slot.z),
      dataUrl,
      styleMeta: styleMeta || null,
      group,
      badgeLocalPos: [0.96, -(h / 2) - 0.32, 0.075],
      badgeRotY: 0,
    });
    if (this._getLikesFn) {
      this._updateHeartBadgeForEntry(this.artworkRegistry.get(artId), this._getLikesFn(artId));
    }

    if (dataUrl) {
      this._mookHungRecords.set(slotIdx, {
        slotIdx,
        artId,
        title: String(title || 'Mook Study').slice(0, 40),
        artist,
        aspect: aspect || 1.33,
        dataUrl,
        styleMeta: styleMeta || null,
        savedAt: Date.now(),
      });
      if (typeof this.onMookPaintingHung === 'function') {
        this.onMookPaintingHung(this.exportMookPaintings());
      }
      return this._mookHungRecords.get(slotIdx);
    }
  }

  exportMookPaintings() {
    return Array.from(this._mookHungRecords.values()).sort((a, b) => a.slotIdx - b.slotIdx);
  }

  restoreMookPaintings(records = []) {
    if (!Array.isArray(records) || records.length === 0) return 0;
    let count = 0;
    for (const rec of records) {
      if (!rec?.dataUrl || typeof rec.slotIdx !== 'number') continue;
      // Record synchronously before image decode finishes so export/sync never sees an empty window!
      const saved = {
        ...rec,
        slotIdx: rec.slotIdx,
        title: String(rec.title || 'Mook Study').slice(0, 40),
        aspect: rec.aspect || 1.33,
        dataUrl: rec.dataUrl,
        savedAt: rec.savedAt || Date.now(),
      };
      this._mookHungRecords.set(rec.slotIdx, saved);
      const img = new Image();
      img.onload = () => {
        if (this._mookHungRecords.get(rec.slotIdx) !== saved) return;
        const tex = new THREE.CanvasTexture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        const prevCb = this.onMookPaintingHung;
        this.onMookPaintingHung = null;
        this.hangMookPainting({ title: rec.title || 'Mook Study', texture: tex, aspect: rec.aspect || 1.33,
          artist: rec.artist, styleMeta: rec.styleMeta }, rec.slotIdx);
        this._mookHungRecords.get(rec.slotIdx).savedAt = saved.savedAt;
        this.onMookPaintingHung = prevCb;
      };
      img.src = rec.dataUrl;
      this._mookPaintingSlotCursor = Math.max(this._mookPaintingSlotCursor, rec.slotIdx + 1);
      count += 1;
    }
    return count;
  }

  /**
   * Displays an image the Visitor sent in chat on a crisp 3D brass-framed preview easel right beside Mook
   * so Mook visibly looks at the exact picture you shared!
   */
  showVisitorImageFrame(dataUrl, title = 'Visitor Image', mookPos = null, studyId = null) {
    if (!dataUrl) return;
    if (this.visitorPhotoGroup?.parent) {
      this.visitorPhotoGroup.parent.remove(this.visitorPhotoGroup);
    }
    const img = new Image();
    img.onload = () => {
      const tex = new THREE.CanvasTexture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      const aspect = Math.max(0.65, Math.min(1.85, (img.naturalWidth || 4) / Math.max(1, img.naturalHeight || 3)));
      const w = 1.45;
      const h = w / aspect;

      const grp = new THREE.Group();
      grp.name = 'VisitorSharedImageFrame';
      grp.userData = { studyId, studyTitle: title };
      const brass = this._brassMat || new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.3, metalness: 0.75 });
      const walnut = this.archMats?.walnutMat || new THREE.MeshStandardMaterial({ color: 0x5c4230, roughness: 0.55 });

      // Slender gallery display stand + brass frame
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 1.35, 10), walnut);
      post.position.y = 0.675;
      grp.add(post);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.06, 16), brass);
      foot.position.y = 0.03;
      grp.add(foot);

      const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, h + 0.14, 0.07), brass);
      frame.position.y = 1.62;
      grp.add(frame);

      const photo = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
      photo.position.set(0, 1.62, 0.042);
      grp.add(photo);

      const backPhoto = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
      backPhoto.rotation.y = Math.PI;
      backPhoto.position.set(0, 1.62, -0.042);
      grp.add(backPhoto);

      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(1.36, 0.30),
        new THREE.MeshBasicMaterial({ map: makeCanvasLabel(String(title || 'VISITOR IMAGE').slice(0, 22), 'SHARED WITH MOOK', '#00f5a0', 420, 96) })
      );
      plaque.position.set(0, 1.62 - h * 0.5 - 0.24, 0.045);
      grp.add(plaque);

      const ax = mookPos ? mookPos.x + 1.35 : 1.5;
      const az = mookPos ? mookPos.z - 0.75 : 1.4;
      const safe = this.resolveCharacterMove(mookPos?.x ?? 0, mookPos?.z ?? 2, ax, az, 0.45);
      grp.position.set(safe.x, 0.02, safe.z);
      if (mookPos) {
        grp.lookAt(mookPos.x, 0.02, mookPos.z);
      }

      this.visitorPhotoGroup = grp;
      this.scene.add(grp);
    };
    img.src = dataUrl;
  }

  /**
   * Live Building Editor: lets Mook customize museum floors, architectural trim, and skylight tone!
   */
  applyBuildingStyle({ floorHex, trimHex, skylightHex } = {}) {
    if (floorHex && this._floorMat) this._floorMat.color.set(floorHex);
    if (trimHex && this._brassMat) this._brassMat.color.set(trimHex);
    if (skylightHex && this._skylightMat) this._skylightMat.color.set(skylightHex);
  }

  /**
   * Picks an unobstructed artist plein-air spot in any room (or beside the Visitor) where Mook
   * can set down his portable wooden easel & paint what he actually sees!
   */
  pickPleinAirSpot(zoneId = 'gallery-2', nearPos = null, lookAtPos = null) {
    const zoneSpots = {
      'gallery-1': { x: -15.6, z: 3.4, lookX: -18.0, lookZ: -4.2, label: 'Gallery 1 (Geometry Hall)' },
      'gallery-2': { x: -2.4, z: 3.6, lookX: 0.0, lookZ: -4.2, label: 'Gallery 2 (Character Tokens)' },
      'gallery-3': { x: 15.6, z: 3.6, lookX: 18.0, lookZ: -6.8, label: 'Gallery 3 (Emergent Matrix)' },
      cabin: { x: -25.0, z: -21.8, lookX: -26.5, lookZ: -28.0, label: "Mook & Mush's Cabin Clearing" },
      episodes: { x: 0.0, z: -13.0, lookX: 0.0, lookZ: -24.0, label: 'Season 1 Episode Wing' },
      'wing-1': { x: 34.0, z: 3.2, lookX: 36.0, lookZ: 0.0, label: 'East Sculpture Rotunda' },
      'wing-2': { x: 34.0, z: -12.0, lookX: 36.0, lookZ: -18.0, label: 'North Botanical Conservatory' },
      'wing-3': { x: -34.0, z: 3.2, lookX: -36.0, lookZ: -3.0, label: 'West Atelier Loft' },
      'wing-4': { x: 34.0, z: 12.2, lookX: 36.0, lookZ: 16.0, label: 'South Colonnade Pavilion' },
    };

    if (nearPos) {
      const zId = this._getZoneId(nearPos.x, nearPos.z);
      const base = zoneSpots[zId] || zoneSpots['gallery-2'];
      const targetX = nearPos.x + 1.45;
      const targetZ = nearPos.z - 0.85;
      const safe = this.resolveCharacterMove(nearPos.x, nearPos.z, targetX, targetZ, 0.72);
      const lx = lookAtPos ? lookAtPos.x : base.lookX;
      const lz = lookAtPos ? lookAtPos.z : base.lookZ;
      // Orient easel canvas so its front (+Z in local easel coords) faces the artist standing in front of it!
      const yaw = Math.atan2(nearPos.x - safe.x, nearPos.z - safe.z);
      return {
        x: safe.x,
        z: safe.z,
        yaw,
        lookAt: new THREE.Vector3(lx, 1.7, lz),
        roomLabel: base.label,
        zoneId: zId,
      };
    }

    const chosen = zoneSpots[zoneId] || zoneSpots['gallery-2'];
    const safe = this.resolveCharacterMove(chosen.x, chosen.z, chosen.x, chosen.z, 0.65);
    const yaw = Math.atan2(safe.x - chosen.lookX, safe.z - chosen.lookZ);
    return {
      x: safe.x,
      z: safe.z,
      yaw,
      lookAt: new THREE.Vector3(chosen.lookX, 1.7, chosen.lookZ),
      roomLabel: chosen.label,
      zoneId,
    };
  }

  /**
   * Moves one of Mook's hung wall paintings to a fresh open wall bay (or another gallery) so he can curate & rearrange!
   */
  rearrangeMookPainting(preferredZone = null) {
    const slots = this.mookPaintingSlots || [];
    const hung = Array.from(this._mookHungRecords.values());
    if (hung.length === 0 || slots.length < 2) return null;

    const src = hung[Math.floor(Math.random() * hung.length)];
    const occupied = new Set(this._mookHungRecords.keys());
    const freeIndices = [];
    for (let i = 0; i < slots.length; i++) {
      if (i === src.slotIdx) continue;
      if (!occupied.has(i)) freeIndices.push(i);
    }
    let dstIdx = -1;
    if (preferredZone) {
      dstIdx = freeIndices.find((i) => this._getZoneId(slots[i].x, slots[i].z) === preferredZone) ?? -1;
    }
    if (dstIdx < 0) {
      dstIdx = freeIndices.length > 0 ? freeIndices[Math.floor(Math.random() * freeIndices.length)] : (src.slotIdx + 1) % slots.length;
    }

    const oldMesh = this._mookHungBySlot.get(src.slotIdx);
    if (oldMesh) {
      this._detachArtworkClickables(oldMesh);
      this.wallPaintingsGroup.remove(oldMesh);
      this._mookHungBySlot.delete(src.slotIdx);
    }
    this._mookHungRecords.delete(src.slotIdx);

    const movedRec = { ...src, slotIdx: dstIdx, savedAt: Date.now() };
    this.restoreMookPaintings([movedRec]);
    if (typeof this.onMookPaintingHung === 'function') {
      this.onMookPaintingHung(this.exportMookPaintings());
    }

    const dstSlot = slots[dstIdx];
    const nx = Math.sin(dstSlot.rotY);
    const nz = Math.cos(dstSlot.rotY);
    return {
      title: src.title,
      fromSlot: src.slotIdx,
      toSlot: dstIdx,
      toZone: this._getZoneId(dstSlot.x, dstSlot.z),
      standPos: new THREE.Vector3(dstSlot.x + nx * 1.65, 0.04, dstSlot.z + nz * 1.65),
      lookAt: new THREE.Vector3(dstSlot.x, dstSlot.y, dstSlot.z),
    };
  }

  /**
   * Lets Mook rearrange an existing bench or potted olive tree to a fresh scenic spot!
   */
  rearrangeBuildingDecor() {
    if (!this.decorItems || this.decorItems.length === 0) return null;
    const altSpots = [
      { x: -1.8, z: -0.9 },
      { x: 1.8, z: -0.9 },
      { x: -16.5, z: 2.2 },
      { x: 16.5, z: 2.2 },
      { x: -12.2, z: 5.5 },
      { x: 12.2, z: 5.5 },
      { x: 0.0, z: -1.1 },
    ];
    const item = this.decorItems[Math.floor(Math.random() * this.decorItems.length)];
    const pickSpot = altSpots.find((s) => Math.hypot(s.x - item.x, s.z - item.z) > 1.8) || altSpots[0];
    item.x = pickSpot.x;
    item.z = pickSpot.z;
    item.mesh.position.set(pickSpot.x, 0, pickSpot.z);
    const obsIdx = this.decorObstacles.findIndex((o) => o === item.obsRef);
    if (obsIdx >= 0) {
      this.decorObstacles[obsIdx].x = pickSpot.x;
      this.decorObstacles[obsIdx].z = pickSpot.z;
    }
    return {
      kind: item.kind,
      x: pickSpot.x,
      z: pickSpot.z,
      zone: this._getZoneId(pickSpot.x, pickSpot.z),
    };
  }

  /**
   * Lets Mook add cozy architectural decor (oak gallery benches & terracotta studio plants)
   * at curated non-overlapping spots around the museum!
   */
  addBuildingDecor(index) {
    const spots = [
      { kind: 'bench', x: 0, z: -1.1, rotY: 0, r: 0.95 },
      { kind: 'plant', x: -10.4, z: 5.8, rotY: 0, r: 0.65 },
      { kind: 'plant', x: 10.4, z: 5.8, rotY: 0, r: 0.65 },
      { kind: 'bench', x: -18, z: 0.4, rotY: 0, r: 0.95 },
      { kind: 'bench', x: 18, z: 2.75, rotY: 0, r: 0.95 },
      { kind: 'plant', x: -25.4, z: 5.8, rotY: 0, r: 0.65 },
    ];
    const spec = spots[index];
    if (!spec || this.decorObstacles.some((o) => Math.hypot(o.x - spec.x, o.z - spec.z) < 0.5)) return null;

    const oakMat = new THREE.MeshStandardMaterial({ color: 0xb68152, roughness: 0.68 });
    let meshGroup;
    if (spec.kind === 'bench') {
      const g = new THREE.Group();
      g.position.set(spec.x, 0, spec.z);
      g.rotation.y = spec.rotY;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 0.68), oakMat);
      seat.position.y = 0.52;
      seat.castShadow = true;
      g.add(seat);
      for (const lx of [-0.88, 0.88]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 0.58), this._brassMat || oakMat);
        leg.position.set(lx, 0.25, 0);
        g.add(leg);
      }
      this.decorGroup.add(g);
      meshGroup = g;
    } else {
      const g = new THREE.Group();
      g.position.set(spec.x, 0, spec.z);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.28, 0.56, 12), new THREE.MeshStandardMaterial({ color: 0xc97e63, roughness: 0.8 }));
      pot.position.y = 0.28;
      g.add(pot);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1.3, 8), oakMat);
      trunk.position.y = 1.1;
      g.add(trunk);
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72, 1), new THREE.MeshStandardMaterial({ color: 0x629b58, roughness: 0.85 }));
      crown.position.y = 1.95;
      g.add(crown);
      this.decorGroup.add(g);
      meshGroup = g;
    }
    const obsRef = { x: spec.x, z: spec.z, r: spec.r, kind: spec.kind === 'bench' ? 'bench' : 'olive tree' };
    this.decorObstacles.push(obsRef);
    this.decorItems.push({ mesh: meshGroup, kind: obsRef.kind, x: spec.x, z: spec.z, r: spec.r, obsRef });
    return spec;
  }

  /**
   * Builds a bespoke architectural expansion wing branching organically around the museum:
   *  - wing-1 (rotunda): Domed octagonal sculpture hall east of Gallery 3
   *  - wing-2 (conservatory): Botanical glasshouse branching north of the Rotunda
   *  - wing-3 (atelier): Timber-trussed artist loft branching west of Gallery 1
   *  - wing-4 (pavilion): Open-air classical colonnade & pergola branching south of the Rotunda
   */
  buildExpansionWing(spec) {
    if (!spec || this.expandedWingIds.has(spec.id)) return false;
    this.expandedWingIds.add(spec.id);

    const cx = spec.centerX;
    const cz = spec.centerZ || 0;
    const kind = spec.kind || 'rotunda';
    const wallMat = this.wallMat;
    const brassMat = this._brassMat;
    const stoneMat = this._trimStoneMat || new THREE.MeshStandardMaterial({ color: 0xd9cdbc, roughness: 0.68 });
    const glassMat = this._glassMat || new THREE.MeshStandardMaterial({ color: 0x9fdcf0, transparent: true, opacity: 0.38 });
    const oakMat = new THREE.MeshStandardMaterial({ color: 0xb68152, roughness: 0.72 });

    const addArchwayX = (px) => {
      const bp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7.2, 5.2), wallMat);
      bp.position.set(px, 3.6, -4.9);
      this.expansionGroup.add(bp);
      const fp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7.2, 4.2), wallMat);
      fp.position.set(px, 3.6, 5.4);
      this.expansionGroup.add(fp);
      const ln = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.0, 5.6), wallMat);
      ln.position.set(px, 6.2, 0.5);
      this.expansionGroup.add(ln);
      const tr = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 5.6), brassMat);
      tr.position.set(px, 5.18, 0.5);
      this.expansionGroup.add(tr);
    };

    const addArchwayZ = (pz, centerX) => {
      const lp = new THREE.Mesh(new THREE.BoxGeometry(6.4, 7.2, 0.5), wallMat);
      lp.position.set(centerX - 5.8, 3.6, pz);
      this.expansionGroup.add(lp);
      const rp = new THREE.Mesh(new THREE.BoxGeometry(6.4, 7.2, 0.5), wallMat);
      rp.position.set(centerX + 5.8, 3.6, pz);
      this.expansionGroup.add(rp);
      const ln = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.0, 0.5), wallMat);
      ln.position.set(centerX, 6.2, pz);
      this.expansionGroup.add(ln);
      const tr = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.12, 0.58), brassMat);
      tr.position.set(centerX, 5.18, pz);
      this.expansionGroup.add(tr);
    };

    const addPedestals = (slots) => {
      const pedGeo = new THREE.CylinderGeometry(0.72, 0.85, 1.15, 24);
      const pedMat = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.58, metalness: 0.06 });
      const ringGeo = new THREE.TorusGeometry(0.86, 0.045, 10, 36);
      slots.forEach((pos, idx) => {
        const key = `${spec.id}:${idx}`;
        const group = new THREE.Group();
        group.position.set(pos.x, 0, pos.z);
        const base = new THREE.Mesh(pedGeo, pedMat);
        base.position.y = 0.575;
        base.castShadow = true;
        base.receiveShadow = true;
        base.userData = { pedestalKey: key, galleryId: spec.id, pedestalIndex: idx };
        group.add(base);
        this.clickableMeshes.push(base);

        const statueHit = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.52, 10), this._invisibleHitMat);
        statueHit.position.y = 1.94;
        statueHit.userData = { pedestalKey: key, galleryId: spec.id, pedestalIndex: idx };
        group.add(statueHit);
        this.clickableMeshes.push(statueHit);

        const topTrim = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.024, 8, 32), brassMat);
        topTrim.rotation.x = Math.PI / 2;
        topTrim.position.y = 1.15;
        group.add(topTrim);

        const ringMat = new THREE.MeshStandardMaterial({ color: 0x00ffff, emissive: 0x00ffff, emissiveIntensity: 0.7, roughness: 0.2 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.06;
        group.add(ring);

        const lockHalo = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.03, 8, 36), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        lockHalo.rotation.x = Math.PI / 2;
        lockHalo.position.y = 1.18;
        lockHalo.visible = false;
        group.add(lockHalo);

        this.scene.add(group);
        this.pedestals.set(key, {
          key,
          galleryId: spec.id,
          pedestalIndex: idx,
          group,
          ringMat,
          lockHalo,
          topPosition: new THREE.Vector3(pos.x, 1.25, pos.z),
          inspectPosition: new THREE.Vector3(pos.x, 2.35, pos.z + 2.3),
        });
      });
    };

    const addPlanterTree = (tx, tz) => {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.62, 12), new THREE.MeshStandardMaterial({ color: 0xc97e63, roughness: 0.8 }));
      pot.position.set(tx, 0.31, tz);
      this.expansionGroup.add(pot);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 1.6, 8), oakMat);
      trunk.position.set(tx, 1.3, tz);
      this.expansionGroup.add(trunk);
      const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x629b58, roughness: 0.85 }));
      crown.position.set(tx, 2.35, tz);
      this.expansionGroup.add(crown);
    };

    if (kind === 'rotunda') {
      // WING A: East Domed Sculpture Rotunda (x = 36, z = 0)
      if (this.eastEndWall?.parent) this.eastEndWall.parent.remove(this.eastEndWall);
      addArchwayX(27);
      this._addDoorwayPortal({
        id: 'door-wing-1',
        parent: this.expansionGroup,
        axis: 'x',
        x: 27,
        z: 0.5,
        width: 5.2,
        height: 5.0,
        sidePos: { preset: 'wing-1', label: '→ EAST ROTUNDA', walkPos: new THREE.Vector3(31.5, 0.04, 0.5), yaw: Math.PI / 2 },
        sideNeg: { preset: 'gallery-3', label: '← 0010 · EMERGENT MATRIX', walkPos: new THREE.Vector3(22.5, 0.04, 0.5), yaw: -Math.PI / 2 },
      });

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 15), this._floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 0, 0);
      floor.receiveShadow = true;
      this.expansionGroup.add(floor);

      // Decorative brass floor medallion ring in center of Rotunda
      const medallion = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.85, 40), new THREE.MeshBasicMaterial({ color: 0xc29563, side: THREE.DoubleSide }));
      medallion.rotation.x = -Math.PI / 2;
      medallion.position.set(cx, 0.02, 0);
      this.expansionGroup.add(medallion);

      // Glass-and-brass overhead dome skylight!
      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(18, 15), this._ceilingMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, 7.2, 0);
      this.expansionGroup.add(ceil);

      const rotundaDome = new THREE.Mesh(new THREE.SphereGeometry(5.2, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), glassMat);
      rotundaDome.position.set(cx, 7.2, 0);
      this.expansionGroup.add(rotundaDome);
      const domeFrame = new THREE.Mesh(new THREE.SphereGeometry(5.26, 14, 7, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: 0xc29563, wireframe: true }));
      domeFrame.position.set(cx, 7.2, 0);
      this.expansionGroup.add(domeFrame);

      // North & south walls stored so Wing B (north) and Wing D (south) can open archways through them!
      this._rotundaNorthWall = new THREE.Mesh(new THREE.BoxGeometry(18, 7.2, 0.4), wallMat);
      this._rotundaNorthWall.position.set(cx, 3.6, -7.5);
      this.expansionGroup.add(this._rotundaNorthWall);

      this._rotundaSouthWall = new THREE.Mesh(new THREE.BoxGeometry(18, 7.2, 0.5), wallMat);
      this._rotundaSouthWall.position.set(cx, 3.6, 7.5);
      this.expansionGroup.add(this._rotundaSouthWall);

      const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.2, 15), wallMat);
      eastWall.position.set(cx + 9, 3.6, 0);
      this.expansionGroup.add(eastWall);

      // Chamfered architectural corner accents (making the room feel octagonal!)
      for (const [sx, sz, ry] of [[cx + 7.6, -6.1, -Math.PI / 4], [cx + 7.6, 6.1, Math.PI / 4]]) {
        const ch = new THREE.Mesh(new THREE.BoxGeometry(3.6, 7.2, 0.35), wallMat);
        ch.position.set(sx, 3.6, sz);
        ch.rotation.y = ry;
        this.expansionGroup.add(ch);
      }

      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(6.0, 1.25),
        new THREE.MeshBasicMaterial({ map: makeCanvasLabel('✦ EAST ROTUNDA', 'DOMED SCULPTURE HALL', '#c29563', 640, 134) })
      );
      sign.position.set(cx + 8.74, 5.85, 0);
      sign.rotation.y = -Math.PI / 2;
      this.expansionGroup.add(sign);

      const light = new THREE.PointLight(0xfff5e4, 22, 28, 1.3);
      light.position.set(cx, 6.4, 0);
      this.expansionGroup.add(light);

      addPedestals([
        { x: cx, z: 0 }, // Hero centerpiece under the glass dome!
        { x: cx - 4.4, z: -3.8 },
        { x: cx + 4.4, z: -3.4 },
        { x: cx + 4.4, z: 3.4 },
      ]);

      this.mookPaintingSlots.push(
        { x: cx + 8.72, y: 3.2, z: -2.4, rotY: -Math.PI / 2 },
        { x: cx + 8.72, y: 3.2, z: 2.4, rotY: -Math.PI / 2 },
        { x: cx - 4.4, y: 3.2, z: -7.22, rotY: 0 },
        { x: cx + 4.4, y: 3.2, z: 7.18, rotY: Math.PI }
      );
      this.eastBoundX = Math.max(this.eastBoundX, 45);
    } else if (kind === 'conservatory') {
      // WING B: North Botanical Glasshouse Conservatory (branching NORTH off Wing A at x = 36, z = -15.5)
      if (this._rotundaNorthWall?.parent) this._rotundaNorthWall.parent.remove(this._rotundaNorthWall);
      addArchwayZ(-7.5, cx);
      this._addDoorwayPortal({
        id: 'door-wing-2',
        parent: this.expansionGroup,
        axis: 'z',
        x: cx,
        z: -7.5,
        width: 5.0,
        height: 5.0,
        sidePos: { preset: 'wing-1', label: '↓ EAST ROTUNDA', walkPos: new THREE.Vector3(cx, 0.04, -4.0), yaw: 0 },
        sideNeg: { preset: 'wing-2', label: '↑ NORTH CONSERVATORY', walkPos: new THREE.Vector3(cx, 0.04, -11.0), yaw: Math.PI },
      });

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 15.6), new THREE.MeshStandardMaterial({ color: 0xddd4c2, roughness: 0.72 }));
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 0, cz);
      floor.receiveShadow = true;
      this.expansionGroup.add(floor);

      // Vaulted glass-and-brass conservatory roof
      const vault = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 7.6, 17.6, 18, 1, true, 0, Math.PI), glassMat);
      vault.rotation.z = Math.PI / 2;
      vault.position.set(cx, 5.2, cz);
      this.expansionGroup.add(vault);
      for (const rx of [cx - 6, cx, cx + 6]) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(7.62, 0.08, 8, 24, Math.PI), brassMat);
        rib.rotation.y = Math.PI / 2;
        rib.position.set(rx, 5.2, cz);
        this.expansionGroup.add(rib);
      }

      // Low conservatory walls + glass upper clerestory
      const northWall = new THREE.Mesh(new THREE.BoxGeometry(18, 5.4, 0.4), wallMat);
      northWall.position.set(cx, 2.7, cz - 7.6);
      this.expansionGroup.add(northWall);
      const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.4, 15.6), wallMat);
      westWall.position.set(cx - 8.8, 2.7, cz);
      this.expansionGroup.add(westWall);
      const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 5.4, 15.6), wallMat);
      eastWall.position.set(cx + 8.8, 2.7, cz);
      this.expansionGroup.add(eastWall);

      // 4 indoor studio olive trees in terracotta planters!
      addPlanterTree(cx - 7.2, cz - 6.0);
      addPlanterTree(cx + 7.2, cz - 6.0);
      addPlanterTree(cx - 7.2, cz + 5.6);
      addPlanterTree(cx + 7.2, cz + 5.6);

      // Cozy wooden garden bench
      const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.52, 0.72), oakMat);
      bench.position.set(cx, 0.26, cz);
      this.expansionGroup.add(bench);

      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(6.0, 1.25),
        new THREE.MeshBasicMaterial({ map: makeCanvasLabel('🌿 N. CONSERVATORY', 'BOTANICAL GLASSHOUSE', '#629b58', 640, 134) })
      );
      sign.position.set(cx, 4.6, cz - 7.34);
      this.expansionGroup.add(sign);

      const light = new THREE.PointLight(0xfff9ea, 22, 28, 1.3);
      light.position.set(cx, 6.0, cz);
      this.expansionGroup.add(light);

      addPedestals([
        { x: cx - 4.2, z: cz - 3.6 },
        { x: cx + 4.2, z: cz - 3.6 },
        { x: cx - 4.2, z: cz + 3.2 },
        { x: cx + 4.2, z: cz + 3.2 },
      ]);
      this.mookPaintingSlots.push(
        { x: cx - 3.4, y: 2.8, z: cz - 7.32, rotY: 0 },
        { x: cx + 3.4, y: 2.8, z: cz - 7.32, rotY: 0 },
        { x: cx - 8.52, y: 2.8, z: cz, rotY: Math.PI / 2 },
        { x: cx + 8.52, y: 2.8, z: cz, rotY: -Math.PI / 2 }
      );
    } else if (kind === 'atelier') {
      // WING C: West Timber-Truss Atelier Loft (branching WEST off Gallery 1 at x = -36, z = 0)
      if (this.westEndWall?.parent) this.westEndWall.parent.remove(this.westEndWall);
      addArchwayX(-27);
      this._addDoorwayPortal({
        id: 'door-wing-3',
        parent: this.expansionGroup,
        axis: 'x',
        x: -27,
        z: 0.5,
        width: 5.2,
        height: 5.0,
        sidePos: { preset: 'gallery-1', label: '→ 1000 · GEOMETRY HALL', walkPos: new THREE.Vector3(-22.5, 0.04, 0.5), yaw: Math.PI / 2 },
        sideNeg: { preset: 'wing-3', label: '← WEST ATELIER LOFT', walkPos: new THREE.Vector3(-31.5, 0.04, 0.5), yaw: -Math.PI / 2 },
      });

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 15), new THREE.MeshStandardMaterial({ color: 0xd9c2a3, roughness: 0.65 }));
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(cx, 0, 0);
      floor.receiveShadow = true;
      this.expansionGroup.add(floor);

      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(18, 15), this._ceilingMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(cx, 7.2, 0);
      this.expansionGroup.add(ceil);

      // Exposed oak timber roof trusses overhead
      for (const tx of [cx - 5.5, cx, cx + 5.5]) {
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 14.8), oakMat);
        beam.position.set(tx, 6.7, 0);
        this.expansionGroup.add(beam);
      }

      const northWall = new THREE.Mesh(new THREE.BoxGeometry(18, 7.2, 0.4), wallMat);
      northWall.position.set(cx, 3.6, -7.5);
      this.expansionGroup.add(northWall);
      const southWall = new THREE.Mesh(new THREE.BoxGeometry(18, 7.2, 0.5), wallMat);
      southWall.position.set(cx, 3.6, 7.5);
      this.expansionGroup.add(southWall);
      const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.2, 15), wallMat);
      westWall.position.set(cx - 9, 3.6, 0);
      this.expansionGroup.add(westWall);

      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(6.0, 1.25),
        new THREE.MeshBasicMaterial({ map: makeCanvasLabel('🎨 WEST ATELIER', 'TIMBER-TRUSS ART LOFT', '#b68152', 640, 134) })
      );
      sign.position.set(cx, 5.85, -7.24);
      this.expansionGroup.add(sign);

      const light = new THREE.PointLight(0xfff4e0, 22, 28, 1.3);
      light.position.set(cx, 6.2, 0);
      this.expansionGroup.add(light);

      addPedestals([
        { x: cx - 4.2, z: -3.2 },
        { x: cx + 4.2, z: -3.2 },
        { x: cx - 4.2, z: 2.6 },
        { x: cx + 4.2, z: 2.6 },
      ]);
      this.mookPaintingSlots.push(
        { x: cx - 4.2, y: 3.2, z: -7.22, rotY: 0 },
        { x: cx + 4.2, y: 3.2, z: -7.22, rotY: 0 },
        { x: cx - 8.72, y: 3.2, z: -2.4, rotY: Math.PI / 2 },
        { x: cx - 8.72, y: 3.2, z: 2.4, rotY: Math.PI / 2 },
        { x: cx - 4.2, y: 3.2, z: 7.18, rotY: Math.PI },
        { x: cx + 4.2, y: 3.2, z: 7.18, rotY: Math.PI }
      );
    } else {
      // WING D: South Open-Air Classical Colonnade Pavilion (branching SOUTH off Wing A at x = 36, z = +15.5)
      if (this._rotundaSouthWall?.parent) this._rotundaSouthWall.parent.remove(this._rotundaSouthWall);
      addArchwayZ(7.5, cx);
      this._addDoorwayPortal({
        id: 'door-wing-4',
        parent: this.expansionGroup,
        axis: 'z',
        x: cx,
        z: 7.5,
        width: 5.0,
        height: 5.0,
        sidePos: { preset: 'wing-4', label: '↓ SOUTH PAVILION', walkPos: new THREE.Vector3(cx, 0.04, 11.2), yaw: 0 },
        sideNeg: { preset: 'wing-1', label: '↑ EAST ROTUNDA', walkPos: new THREE.Vector3(cx, 0.04, 4.0), yaw: Math.PI },
      });

      const plaza = new THREE.Mesh(new THREE.BoxGeometry(18, 0.2, 15.6), stoneMat);
      plaza.position.set(cx, -0.08, cz);
      plaza.receiveShadow = true;
      this.expansionGroup.add(plaza);

      // Classical perimeter colonnade columns + overhead oak pergola sun-beams
      const colGeo = new THREE.CylinderGeometry(0.28, 0.34, 5.2, 14);
      for (const colX of [cx - 8.2, cx + 8.2]) {
        for (const colZ of [cz - 5.2, cz, cz + 5.2]) {
          const col = new THREE.Mesh(colGeo, stoneMat);
          col.position.set(colX, 2.6, colZ);
          this.expansionGroup.add(col);
        }
      }
      for (let pz = cz - 6.2; pz <= cz + 6.2; pz += 1.8) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.22, 0.28), oakMat);
        slat.position.set(cx, 5.35, pz);
        this.expansionGroup.add(slat);
      }

      addPlanterTree(cx - 7.0, cz + 6.0);
      addPlanterTree(cx + 7.0, cz + 6.0);

      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(6.0, 1.25),
        new THREE.MeshBasicMaterial({ map: makeCanvasLabel('☀ SOUTH PAVILION', 'OPEN-AIR SCULPTURE COLONNADE', '#d9ae5b', 640, 134) })
      );
      sign.position.set(cx, 5.4, cz + 6.5);
      sign.rotation.y = Math.PI;
      this.expansionGroup.add(sign);

      addPedestals([
        { x: cx, z: cz },
        { x: cx - 4.4, z: cz - 2.6 },
        { x: cx + 4.4, z: cz - 2.6 },
        { x: cx, z: cz + 4.2 },
      ]);
    }

    return true;
  }

  /**
   * Returns 2D circular collision obstacles (pedestals, workshop furniture, HALO table, cabin furniture, decor)
   * tagged with semantic `kind` so Mook's Visual Cortex (V1) sees & steers around them cleanly.
   */
  getObstacles() {
    const ep = this.workshop?.easelPos;
    const obs = [
      // Mook's Workshop furniture (portable easel tracks its live world position!)
      { x: -6.45, z: 4.15, r: 0.85, kind: 'workbench' },
      { x: -5.1, z: 4.75, r: 0.72, kind: 'turntable' },
      ...(ep && this.workshop?.easelGroup?.visible !== false ? [{ x: ep.x, z: ep.z, r: 0.68, kind: 'easel' }] : []),
      // HALO Game Station table
      { x: 5.1, z: 4.9, r: 1.15, kind: 'halo table' },
      // Cozy Living Cabin furniture (dynamically tracked from cabin.origin so relocating stays synced!)
      ...(this.cabin
        ? [
            { x: this.cabin.origin.x - 2.55, z: this.cabin.origin.z - 1.2, r: 1.05, kind: 'cabin bed' },
            { x: this.cabin.origin.x + 2.45, z: this.cabin.origin.z - 1.35, r: 1.0, kind: 'cabin nook' },
            { x: this.cabin.origin.x, z: this.cabin.origin.z - 2.7, r: 0.92, kind: 'hearth' },
            { x: this.cabin.origin.x, z: this.cabin.origin.z + 0.75, r: 0.68, kind: 'cabin table' },
            { x: this.cabin.origin.x - 3.12, z: this.cabin.origin.z + 1.38, r: 0.72, kind: 'study desk' },
            { x: this.cabin.origin.x + 3.32, z: this.cabin.origin.z + 1.05, r: 0.56, kind: 'bookshelf' },
          ]
        : []),
    ];
    for (const ped of this.pedestals.values()) {
      obs.push({ x: ped.topPosition.x, z: ped.topPosition.z, r: 1.0, kind: 'pedestal' });
    }
    for (const d of this.decorObstacles) {
      obs.push({ ...d, kind: d.kind || 'decor' });
    }
    for (const s of this.salonScreenObstacles || []) {
      obs.push(s);
    }
    for (const sc of this.originalSculptures || []) {
      if (!sc.hanging && sc.r > 0) {
        obs.push({ x: sc.x, z: sc.z, r: sc.r, kind: sc.title.toLowerCase() });
      }
    }
    return obs;
  }

  _getZoneId(x, z) {
    if (z < -7.5 && x < -16) return 'cabin';
    if (z < -7.5 && x >= -16 && x <= 16) return 'episodes';
    if (z < -7.2 && x > 27) return 'wing-2';
    if (z > 7.2 && x > 27) return 'wing-4';
    if (x < -27) return 'wing-3';
    if (x > 27) return 'wing-1';
    if (x < -9) return 'gallery-1';
    if (x > 9) return 'gallery-3';
    return 'gallery-2';
  }

  /**
   * Doorway-aware spatial path planner across all main galleries, Cozy Cabin, Episode Wing,
   * and all 4 branching Expansion Wings so Mook & Mush never walk blind into partition walls!
   */
  computeSmartPath(fromX, fromZ, toX, toZ, baseY = 0.04) {
    let destX = toX;
    let destZ = toZ;
    const obs = this.getObstacles();
    for (let pass = 0; pass < 2; pass++) {
      for (const o of obs) {
        const dx = destX - o.x;
        const dz = destZ - o.z;
        const d = Math.hypot(dx, dz);
        const safe = o.r + 0.56;
        if (d < safe) {
          const nx = d > 1e-3 ? dx / d : 0;
          const nz = d > 1e-3 ? dz / d : 1;
          destX = o.x + nx * safe;
          destZ = o.z + nz * safe;
        }
      }
    }

    const zFrom = this._getZoneId(fromX, fromZ);
    const zTo = this._getZoneId(destX, destZ);
    const pts = [];
    const pushPt = (x, z) => {
      const prev = pts[pts.length - 1];
      if (!prev || Math.hypot(prev.x - x, prev.z - z) > 0.6) {
        pts.push(new THREE.Vector3(x, baseY, z));
      }
    };

    if (zFrom !== zTo) {
      if (zFrom === 'cabin') {
        pushPt(-24.8, -21.5);
        pushPt(-23.2, -14.5);
        pushPt(-21.5, -9.2);
        pushPt(-21.5, -5.2);
        pushPt(-18.0, 0.8);
      } else if (zFrom === 'episodes') {
        const portalX = fromX < 0 ? -7.35 : 7.35;
        pushPt(portalX, -9.2);
        pushPt(portalX, -5.0);
        pushPt(portalX, 0.8);
      } else if (zFrom === 'wing-2') {
        pushPt(36.0, -9.0);
        pushPt(36.0, -5.0);
        pushPt(36.0, 0.8);
      } else if (zFrom === 'wing-4') {
        pushPt(36.0, 9.0);
        pushPt(36.0, 5.0);
        pushPt(36.0, 0.8);
      } else {
        pushPt(fromX, 0.8);
      }

      if (zTo === 'cabin') {
        pushPt(-18.0, 0.8);
        pushPt(-21.5, -4.8);
        pushPt(-21.5, -9.2);
        pushPt(-23.2, -14.5);
        pushPt(-24.8, -21.5);
      } else if (zTo === 'episodes') {
        const portalX = destX < 0 ? -7.35 : 7.35;
        pushPt(portalX, 0.8);
        pushPt(portalX, -5.0);
        pushPt(portalX, -9.2);
      } else if (zTo === 'wing-2') {
        pushPt(36.0, 0.8);
        pushPt(36.0, -5.0);
        pushPt(36.0, -9.0);
      } else if (zTo === 'wing-4') {
        pushPt(36.0, 0.8);
        pushPt(36.0, 5.0);
        pushPt(36.0, 9.0);
      } else {
        pushPt(destX, 0.8);
      }
    }

    pushPt(destX, destZ);
    return pts;
  }

  /**
   * Resolves a proposed 2D step against walls (_isWalkable), furniture/pedestal circles,
   * and optional companion separation so Mook & Mush steer cleanly with zero clipping.
   */
  resolveCharacterMove(curX, curZ, nextX, nextZ, radius = 0.44, otherPos = null) {
    let x = nextX;
    let z = nextZ;
    const obstacles = this.getObstacles();

    // Push out of circular furniture & pedestal obstacles (2 quick relaxation passes)
    for (let pass = 0; pass < 2; pass++) {
      for (const o of obstacles) {
        const dx = x - o.x;
        const dz = z - o.z;
        const dist = Math.hypot(dx, dz);
        const minDist = o.r + radius;
        if (dist < minDist) {
          const nx = dist > 1e-4 ? dx / dist : 1;
          const nz = dist > 1e-4 ? dz / dist : 0;
          x = o.x + nx * minDist;
          z = o.z + nz * minDist;
        }
      }
      if (otherPos) {
        const dx = x - otherPos.x;
        const dz = z - otherPos.z;
        const dist = Math.hypot(dx, dz);
        const minSep = radius + 0.44;
        if (dist > 1e-4 && dist < minSep) {
          const push = (minSep - dist) * 0.55;
          x += (dx / dist) * push;
          z += (dz / dist) * push;
        }
      }
    }

    // Wall sliding via _isWalkable + doorway funnel-assist so you NEVER snag on a jamb corner!
    if (this._isWalkable(x, z)) {
      return { x, z };
    }

    // Gentle doorway funnel-assist when pressing into a doorway edge
    const stepLen = Math.hypot(x - curX, z - curZ);
    if (stepLen > 1e-4) {
      // X-axis interior archways (x = -9, +9, ±27; centered at z = 0.5)
      const junctions = [-9, 9];
      if (this.expandedWingIds.has('wing-1')) junctions.push(27);
      if (this.expandedWingIds.has('wing-3')) junctions.push(-27);
      for (const px of junctions) {
        if (Math.abs(x - px) < 0.85 && z > -3.8 && z < 4.8) {
          const nudgeZ = curZ + Math.sign(0.5 - curZ) * Math.min(Math.abs(0.5 - curZ), stepLen * 1.15);
          if (this._isWalkable(x, nudgeZ)) return { x, z: nudgeZ };
          if (this._isWalkable(curX, nudgeZ)) return { x: curX, z: nudgeZ };
        }
      }
      // Z-axis portals (north z = -7.5, south z = +7.5)
      if (Math.abs(z - (-7.5)) < 0.85) {
        const portals = [-21.5, -7.35, 7.35];
        if (this.expandedWingIds.has('wing-2')) portals.push(36);
        for (const px of portals) {
          if (Math.abs(x - px) < 2.2) {
            const nudgeX = curX + Math.sign(px - curX) * Math.min(Math.abs(px - curX), stepLen * 1.15);
            if (this._isWalkable(nudgeX, z)) return { x: nudgeX, z };
            if (this._isWalkable(nudgeX, curZ)) return { x: nudgeX, z: curZ };
          }
        }
      }
      if (Math.abs(z - 7.5) < 0.85) {
        const portals = [0];
        if (this.expandedWingIds.has('wing-4')) portals.push(36);
        for (const px of portals) {
          if (Math.abs(x - px) < 4.0) {
            const nudgeX = curX + Math.sign(px - curX) * Math.min(Math.abs(px - curX), stepLen * 1.15);
            if (this._isWalkable(nudgeX, z)) return { x: nudgeX, z };
            if (this._isWalkable(nudgeX, curZ)) return { x: nudgeX, z: curZ };
          }
        }
      }
    }

    if (this._isWalkable(x, curZ)) {
      return { x, z: curZ };
    }
    if (this._isWalkable(curX, z)) {
      return { x: curX, z };
    }
    return { x: curX, z: curZ };
  }

  /**
   * Registers a REAL working animated double-leaf hinged door in the museum architecture.
   */
  _addDoorwayPortal(spec) {
    if (!this.doorSystem) return null;
    const door = this.doorSystem.addDoor(spec);
    return door;
  }

  /**
   * Raycasts against all working hinged doors and returns the destination on the FAR side
   * relative to the Visitor's current position.
   */
  pickDoorway(clientX, clientY, visitor = null) {
    if (!this.doorSystem?.clickableMeshes.length) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, this.camera);
    const hits = raycaster.intersectObjects(this.doorSystem.clickableMeshes, false);
    const hit = hits.find((h) => h.distance >= 0.55 && h.distance <= 30);
    if (!hit) return null;
    const door = hit.object.userData.workingDoor;
    if (!door) return null;
    const refPos = visitor ? visitor.getPosition() : this.camera.position;
    return this.doorSystem.resolveDestination(door, refPos);
  }

  /**
   * Unified TRUE nearest-hit raycaster across working doors, pedestals, workshop, HALO station, and episode bays.
   * Ensures a pedestal or episode bay BEHIND a closed/open doorway NEVER steals clicks meant for the door!
   */
  pickSceneInteraction(clientX, clientY, visitor = null) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, this.camera);

    const candidates = [];
    const collect = (meshes, kind) => {
      if (!meshes || meshes.length === 0) return;
      const hits = raycaster.intersectObjects(meshes, false);
      for (const h of hits) {
        if (h.distance >= 0.5 && h.distance <= 32) {
          candidates.push({ kind, distance: h.distance, object: h.object, point: h.point });
          break;
        }
      }
    };

    collect(this.doorSystem?.clickableMeshes, 'door');
    collect(this.clickableMeshes, 'pedestal');
    collect(this.artworkClickables, 'artwork');
    collect(this.workshop?.clickableMeshes, 'workshop');
    collect(this.haloStation?.clickableMeshes, 'halo');
    collect(this.episodeWing?.clickableMeshes, 'episode');

    if (candidates.length === 0) return null;
    candidates.sort((a, b) => a.distance - b.distance);
    const best = candidates[0];

    if (best.kind === 'door') {
      const door = best.object.userData.workingDoor;
      const refPos = visitor ? visitor.getPosition() : this.camera.position;
      return { kind: 'door', ...this.doorSystem.resolveDestination(door, refPos) };
    }
    if (best.kind === 'pedestal') {
      const ped = this.pedestals.get(best.object.userData.pedestalKey) || null;
      return ped ? { kind: 'pedestal', ped } : null;
    }
    if (best.kind === 'artwork') {
      const artId = best.object.userData.artworkId;
      const artwork = this.artworkRegistry.get(artId) || null;
      return artwork ? { kind: 'artwork', artwork } : null;
    }
    if (best.kind === 'workshop') {
      return { kind: 'workshop', action: best.object.userData.workshopAction };
    }
    if (best.kind === 'halo') {
      return { kind: 'halo', action: best.object.userData.stationAction };
    }
    if (best.kind === 'episode') {
      const bay = this.episodeWing?.getBay(best.object.userData.episodeNumber);
      return bay ? { kind: 'episode', bay, action: best.object.userData.episodeAction } : null;
    }
    return null;
  }

  setHoveredDoorway(door) {
    this.doorSystem?.setHoveredDoor(door);
  }

  getDoorStates() {
    return this.doorSystem ? this.doorSystem.getDoorSummary() : [];
  }

  walkFirstPersonTo(targetPos, targetYaw = null) {
    if (!targetPos) return;
    this.fpWalkTarget = {
      pos: targetPos.clone(),
      yaw: targetYaw,
    };
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => this.keys.clear());
  }

  pickPedestal(clientX, clientY) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, this.camera);
    const hits = raycaster.intersectObjects(this.clickableMeshes, false);
    if (hits.length === 0) return null;
    const { pedestalKey } = hits[0].object.userData;
    return this.pedestals.get(pedestalKey) || null;
  }

  handleResize() {
    const w = this.container.clientWidth;
    const h = Math.max(1, this.container.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  update(dt, elapsedTime, mook, matrixUpdated, visitor = null, mush = null) {
    if (matrixUpdated) {
      this.matrixTexture.needsUpdate = true;
    }

    // Mook ALWAYS stays visible & autonomous in his own body!
    if (mook) {
      mook.avatarPivot.visible = true;
    }

    // Tick canon exterior animations (GEO Y_LOOP monolith, swaying banners, waving flags)
    if (this.canonGrounds) {
      this.canonGrounds.update(elapsedTime);
    }

    // Tick Season 1 Episode Wing GEO_SPLAT sculptures
    if (this.episodeWing) {
      this.episodeWing.update(elapsedTime);
    }

    // Animate celebratory 3D floating hearts when visitors like an artwork!
    if (this._heartBurstParticles.length > 0) {
      for (let i = this._heartBurstParticles.length - 1; i >= 0; i--) {
        const p = this._heartBurstParticles[i];
        p.age += dt;
        if (p.age >= p.maxAge) {
          this.scene.remove(p.sprite);
          p.sprite.material.dispose();
          this._heartBurstParticles.splice(i, 1);
          continue;
        }
        const t = p.age / p.maxAge;
        p.sprite.position.x += p.vx * dt + Math.sin(elapsedTime * 7 + i) * 0.14 * dt;
        p.sprite.position.y += p.vy * dt * (1 - t * 0.35);
        p.sprite.position.z += p.vz * dt;
        const sc = p.baseScale * (0.85 + Math.sin(t * Math.PI) * 0.45);
        p.sprite.scale.set(sc, sc, 1);
        p.sprite.material.opacity = Math.max(0, 1 - t * t);
      }
    }

    // Animate original kinetic sculptures (e.g. Calder-style "Seven Planets (a mobile)")
    for (const sc of this.originalSculptures || []) {
      if (typeof sc.updateFn === 'function') {
        sc.updateFn(elapsedTime);
      }
    }

    // Animate ALL real hinged double doors smoothly around Visitor, Mook, and Mush!
    if (this.doorSystem) {
      this.doorSystem.update(dt, [
        visitor?.group.position,
        mook?.group.position,
        mush?.group.position,
      ]);
    }

    // Gentle rotation & shader time update on GEO_SPLAT exhibits
    for (const entry of this.exhibitMeshes.values()) {
      entry.bodyGroup.rotation.y = elapsedTime * 0.42;
      entry.splatObj.material.uniforms.uTime.value = elapsedTime;
    }

    // Modulate gallery lights subtly from live matrix weights
    for (const [galleryId, lights] of this.galleryLights.entries()) {
      const mod = this.matrix.getGalleryModulation(galleryId);
      const targetTint = new THREE.Color(mod.hex);
      lights.main.color.lerp(targetTint, Math.min(1, dt * 1.5));
      lights.main.intensity = 12 + mod.energy * 12;
    }

    // Animate dusty upkeep beacons & freshly repaired emerald flashes; gently spawn new upkeep tasks over time
    this._upkeepSpawnAccum += dt;
    if (this._upkeepSpawnAccum >= 52 && this.dustyPedestalKeys.size < 4) {
      this._upkeepSpawnAccum = 0;
      const cleanKeys = Array.from(this.pedestals.keys()).filter((k) => !this.dustyPedestalKeys.has(k));
      if (cleanKeys.length > 0) {
        const pickKey = cleanKeys[Math.floor(Math.random() * cleanKeys.length)];
        this.markPedestalNeedsFix(pickKey);
      }
    }
    for (const ped of this.pedestals.values()) {
      if (ped.upkeepRing && ped.upkeepRing.visible) {
        const pulse = 0.55 + Math.sin(elapsedTime * 5.2 + ped.pedestalIndex) * 0.4;
        ped.upkeepRing.position.y = 1.18 + Math.sin(elapsedTime * 2.4) * 0.05;
        if (ped.upkeepMat) ped.upkeepMat.opacity = pulse;
      }
      if (ped.repairFlash > 0) {
        ped.repairFlash = Math.max(0, ped.repairFlash - dt * 0.9);
        ped.ringMat.emissiveIntensity = 0.75 + ped.repairFlash * 0.9;
      }
    }

    const resolveVisitorMove = (cx, cz, nx, nz, r, otherPos) => this.resolveCharacterMove(cx, cz, nx, nz, r, otherPos);

    // 1st-Person VISITOR Mode (V key): YOU look through YOUR Visitor's eyes while Mook lives independently!
    if (this.firstPerson && visitor) {
      visitor.setFirstPersonHidden(true);

      if (this.keys.has('ArrowLeft')) this.fpYaw += 1.95 * dt;
      if (this.keys.has('ArrowRight')) this.fpYaw -= 1.95 * dt;

      const fx = Math.sin(this.fpYaw);
      const fz = Math.cos(this.fpYaw);
      const rx = -fz;
      const rz = fx;

      let fwdIn = this.touchMove?.forward ?? 0;
      let strafeIn = this.touchMove?.strafe ?? 0;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwdIn += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwdIn -= 1;
      if (this.keys.has('KeyD')) strafeIn += 1;
      if (this.keys.has('KeyA')) strafeIn -= 1;

      const isShift = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
      const moveX = fx * fwdIn + rx * strafeIn;
      const moveZ = fz * fwdIn + rz * strafeIn;
      if (fwdIn !== 0 || strafeIn !== 0) {
        this.fpWalkTarget = null;
      }

      visitor.update(
        dt,
        elapsedTime,
        { moveX, moveZ, sprinting: isShift, manualYaw: (fwdIn !== 0 || strafeIn !== 0) ? this.fpYaw : null },
        resolveVisitorMove,
        mook?.group.position || null
      );

      // If Visitor is auto-walking through a clicked door, align 1st-person yaw smoothly along travel direction
      if (visitor.waypoints.length > 0 && fwdIn === 0 && strafeIn === 0) {
        let diff = visitor.currentYaw - this.fpYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.fpYaw += diff * Math.min(1, dt * 6.5);
      }

      const vp = visitor.group.position;
      const eyeBob = visitor.isMoving ? Math.abs(Math.sin(elapsedTime * 10)) * 0.05 : 0;
      const eyeY = vp.y + 1.56 + eyeBob;
      this.camera.position.set(vp.x, eyeY, vp.z);

      const cosP = Math.cos(this.fpPitch);
      const lfx = Math.sin(this.fpYaw);
      const lfz = Math.cos(this.fpYaw);
      const lookX = vp.x + lfx * cosP * 5.0;
      const lookY = eyeY + Math.sin(this.fpPitch) * 5.0;
      const lookZ = vp.z + lfz * cosP * 5.0;
      this.camera.lookAt(lookX, lookY, lookZ);
      this.controls.target.set(lookX, lookY, lookZ);

      if (this.workshop) this.workshop.update(dt, elapsedTime);
      if (this.haloStation) this.haloStation.update(dt);
      if (this.cabin) this.cabin.update(elapsedTime);
      if (this._targetWallColor && this.wallMat) {
        this.wallMat.color.lerp(this._targetWallColor, Math.min(1, dt * 3.2));
      }
      this.renderer.render(this.scene, this.camera);
      return;
    }

    // 3rd-Person VISITOR Mode (default): WASD walks your Visitor Avatar smoothly & camera glides along!
    if (visitor) {
      visitor.setFirstPersonHidden(false);
      const forward = new THREE.Vector3();
      this.camera.getWorldDirection(forward);
      forward.y = 0;
      if (forward.lengthSq() < 1e-4) forward.set(0, 0, -1);
      forward.normalize();
      const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

      let fwdIn = this.touchMove?.forward ?? 0;
      let strafeIn = this.touchMove?.strafe ?? 0;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) fwdIn += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) fwdIn -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) strafeIn += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) strafeIn -= 1;

      const prevX = visitor.group.position.x;
      const prevZ = visitor.group.position.z;
      const moveX = forward.x * fwdIn + right.x * strafeIn;
      const moveZ = forward.z * fwdIn + right.z * strafeIn;
      const isShift = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

      visitor.update(
        dt,
        elapsedTime,
        { moveX, moveZ, sprinting: isShift },
        resolveVisitorMove,
        mook?.group.position || null
      );

      const dx = visitor.group.position.x - prevX;
      const dz = visitor.group.position.z - prevZ;
      if ((Math.abs(dx) > 1e-4 || Math.abs(dz) > 1e-4) && !this.brainView) {
        if (fwdIn !== 0 || strafeIn !== 0) {
          this.cameraTransition = null;
          if (this.activePreset === 'follow-mook') this.activePreset = 'visitor-follow';
        }
        // Shift camera & orbit target seamlessly with the Visitor as they walk through doors and rooms!
        if (!this.cameraTransition && this.activePreset !== 'follow-mook') {
          this.camera.position.x += dx;
          this.camera.position.z += dz;
          this.controls.target.x += dx;
          this.controls.target.z += dz;
        }
      }
    }

    // Brain Cutaway Close-Up Mode: smoothly frames Mook's skull OR Mush's cap in the open left-center beside #panel-brain!
    const brainSubject = this.brainViewTarget === 'mush' && mush ? mush : mook;
    if (this.brainView && brainSubject) {
      const headPos = brainSubject.getHeadWorldPosition(new THREE.Vector3());
      if (this.cameraTransition) {
        const yaw = brainSubject.currentYaw ?? 0;
        const fx = Math.sin(yaw);
        const fz = Math.cos(yaw);
        const rx = fz;
        const rz = -fx;
        const camDist = this.brainViewTarget === 'mush' ? 0.92 : 1.02;
        this.cameraTransition.targetLook.set(headPos.x + rx * 0.20, headPos.y - 0.02, headPos.z + rz * 0.20);
        this.cameraTransition.targetPos.set(
          this.cameraTransition.targetLook.x + fx * camDist + rx * 0.14,
          headPos.y + 0.08,
          this.cameraTransition.targetLook.z + fz * camDist + rz * 0.14
        );
        const alpha = Math.min(1, dt * 5.2);
        this.camera.position.lerp(this.cameraTransition.targetPos, alpha);
        this.controls.target.lerp(this.cameraTransition.targetLook, alpha);
        if (this.camera.position.distanceTo(this.cameraTransition.targetPos) < 0.06) {
          this.cameraTransition = null;
        }
      } else if (this._lastBrainHeadPos) {
        const shift = headPos.clone().sub(this._lastBrainHeadPos);
        this.camera.position.add(shift);
        this.controls.target.add(shift);
      }
      this._lastBrainHeadPos = headPos.clone();
    } else if (this.activePreset === 'follow-mook' && mook) {
      const mp = mook.getPosition();
      const desiredCam = new THREE.Vector3(mp.x, mp.y + 1.45, mp.z + 4.8);
      this.camera.position.lerp(desiredCam, Math.min(1, dt * 3.5));
      this.controls.target.lerp(mp, Math.min(1, dt * 5.0));
    } else if (this.cameraTransition) {
      const rate = this.cameraTransition.fast ? 8.5 : 4.2;
      const alpha = Math.min(1, dt * rate);
      this.camera.position.lerp(this.cameraTransition.targetPos, alpha);
      this.controls.target.lerp(this.cameraTransition.targetLook, alpha);
      if (
        this.camera.position.distanceTo(this.cameraTransition.targetPos) < 0.08 &&
        this.controls.target.distanceTo(this.cameraTransition.targetLook) < 0.08
      ) {
        this.camera.position.copy(this.cameraTransition.targetPos);
        this.controls.target.copy(this.cameraTransition.targetLook);
        this.cameraTransition = null;
      }
    }

    if (this.workshop) {
      this.workshop.update(dt, elapsedTime);
    }
    if (this.haloStation) {
      this.haloStation.update(dt);
    }
    if (this.cabin) {
      this.cabin.update(elapsedTime);
    }
    if (this._targetWallColor && this.wallMat) {
      this.wallMat.color.lerp(this._targetWallColor, Math.min(1, dt * 3.2));
    }

    this.controls.update();
    // Prevent 3rd-person zoom-out from clipping behind the south interior wall beam while viewing inside Galleries 1–3!
    if (
      !this.firstPerson &&
      !this.brainView &&
      this.activePreset !== 'exterior' &&
      this.controls.target.z > -7.2 &&
      this.controls.target.z < 6.8 &&
      Math.abs(this.controls.target.x) < 26.5 &&
      this.camera.position.z > 6.72 &&
      this.camera.position.z < 12.0
    ) {
      this.camera.position.z = 6.72;
    }
    this.renderer.render(this.scene, this.camera);
  }
}
