/**
 * src/mook.js
 * Mook — The Autonomous Museum Curator in his real handle-splat avatar (ported from cast.py).
 * Renders via GEO_SPLAT (zero polygons on the character body), turns smoothly toward
 * the user or inspected exhibit, displays his live 0–9 Alien Color curator ring,
 * routes cleanly through gallery archways, and pulses in sync with speech output.
 */

import * as THREE from 'three';
import { getPaletteEntry } from './curator.js';
import { buildRiggedMookParts, evaluateGeoHandleToSplats } from './geosplat.js';
import { MookHeadBrain } from './mook-brain-splats.js';

export class MookEntity {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'MookCurator';
    this.group.position.set(0, 0.05, 2.2);

    this.stateCode = 0;
    this.targetColor = new THREE.Color(getPaletteEntry(0).hex);
    this.currentColor = new THREE.Color(getPaletteEntry(0).hex);

    // Speech-reactive pulse state
    this.speechPulse = 0;
    this.speechTargetPulse = 0;
    this.isSpeaking = false;

    // Movement / Visual-Cortex pathing & anti-stuck state
    this.waypoints = [];
    this.lookTarget = new THREE.Vector3(0, 1.5, 6);
    this.onArriveCallback = null;
    this.pathBuilder = null;
    this.moveSpeed = 5.4;
    this.baseY = 0.04;
    this.currentYaw = 0;
    this._avoidSide = 0;
    this._stuckTimer = 0;
    this._waypointElapsed = 0;
    this._lastProgressPos = new THREE.Vector3(0, 0.05, 2.2);
    this._evadeTimer = 0;
    this._evadeDir = new THREE.Vector2(0, 1);
    this._avoidThoughtCooldown = 0;

    // Live creative gestures, celebrations & show-canon physical tics
    this.paintingTimer = 0;
    this.eatTimer = 0;
    this.brushAim = new THREE.Vector3();
    this.brushRest = new THREE.Vector3(-0.02, -0.69, 0.46).normalize();
    this.brushRotation = new THREE.Quaternion();
    this.brushAngles = new THREE.Euler();
    this.easelBrushTimer = 0;
    this.sculptTimer = 0;
    this.fixTimer = 0;
    this.haloPlayTimer = 0;
    this.celebrateTimer = 0;
    this.waveTimer = 0;
    this.cozyRestTimer = 0;
    this.isSleeping = false;
    this.dreamStage = 'awake';
    this.dreamMotesGroup = null;
    this.dreamMotes = [];
    this.broochFidgetTimer = 0;
    this.eurekaTimer = 0;
    this.bodyMotorState = null;
    this.brainViewEnabled = false;
    this.brainReveal = 0;
    this.rollerGroup = null;
    this.rollerHeadMat = null;
    this.brushGroup = null;
    this.brushTipMat = null;
    this.malletGroup = null;
    this.fixerGroup = null;
    this.broochMesh = null;
    this.walkPhase = 0;

    this._buildAvatar();
  }

  _buildAvatar() {
    // 1. Articulated Rigged Mook M2 Skeleton (each body part is its own GEO_SPLAT cloud on anatomical pivots!)
    this.splatParams = {
      density: 1850,
      splatSize: 0.068,
      sizeJitter: 0.22,
      fuzz: 0.005,
      inkEdge: 0.34,
      renderMode: 'splats',
    };
    this.avatarPivot = new THREE.Group();
    this.rigDef = buildRiggedMookParts();
    this.partSplats = {};

    const p = this.rigDef.pivots;
    this.hipsPivot = new THREE.Group();
    this.hipsPivot.position.set(p.torso[0], p.torso[1], p.torso[2]);
    this.avatarPivot.add(this.hipsPivot);

    this.torsoPivot = new THREE.Group();
    this.hipsPivot.add(this.torsoPivot);

    this.headPivot = new THREE.Group();
    this.headPivot.position.set(p.head[0] - p.torso[0], p.head[1] - p.torso[1], p.head[2] - p.torso[2]);
    this.torsoPivot.add(this.headPivot);

    this.armRPivot = new THREE.Group();
    this.armRPivot.position.set(p.armR[0] - p.torso[0], p.armR[1] - p.torso[1], p.armR[2] - p.torso[2]);
    this.torsoPivot.add(this.armRPivot);

    this.armLPivot = new THREE.Group();
    this.armLPivot.position.set(p.armL[0] - p.torso[0], p.armL[1] - p.torso[1], p.armL[2] - p.torso[2]);
    this.torsoPivot.add(this.armLPivot);

    this.legRPivot = new THREE.Group();
    this.legRPivot.position.set(p.legR[0] - p.torso[0], p.legR[1] - p.torso[1], p.legR[2] - p.torso[2]);
    this.hipsPivot.add(this.legRPivot);

    this.legLPivot = new THREE.Group();
    this.legLPivot.position.set(p.legL[0] - p.torso[0], p.legL[1] - p.torso[1], p.legL[2] - p.torso[2]);
    this.hipsPivot.add(this.legLPivot);

    this._mountRigSplats();
    this.group.add(this.avatarPivot);

    // 1b. Living, Growing 3D GEO_SPLAT Neural Brain physically mounted INSIDE Mook's head!
    this.headBrain = new MookHeadBrain();
    this.headPivot.add(this.headBrain.group);

    // 1c. Mother's Silver Rectilinear Infinitas Brooch (pinned near Mook's hoodie chest — spins when fidgeting!)
    this.broochGroup = new THREE.Group();
    this.broochGroup.position.set(0.0, 0.36, 0.195);
    const broochMat = new THREE.MeshStandardMaterial({
      color: 0xe6f6ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.2,
    });
    const sqA = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.044, 0.008), broochMat);
    const sqB = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.044, 0.008), broochMat);
    sqB.rotation.z = Math.PI / 4;
    this.broochGroup.add(sqA, sqB);
    this.broochSqA = sqA;
    this.broochSqB = sqB;
    this.torsoPivot.add(this.broochGroup);

    // 2. Soft gallery light carried by Mook
    this.light = new THREE.PointLight(this.currentColor.getHex(), 2.2, 10, 1.6);
    this.light.position.set(0, 1.6, 0.5);
    this.group.add(this.light);

    // 3. Tools mounted directly in Mook's rigged RIGHT HAND (local to armRPivot, wrist is at y = -0.64)
    this.handSocketR = new THREE.Group();
    this.handSocketR.position.set(-0.02, -0.66, 0.04);
    this.armRPivot.add(this.handSocketR);

    // Paint roller
    this.rollerGroup = new THREE.Group();
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.54, 8),
      new THREE.MeshStandardMaterial({ color: 0x8f663e, roughness: 0.7 })
    );
    handle.rotation.x = Math.PI * 0.45;
    handle.position.set(0, 0, 0.22);
    this.rollerGroup.add(handle);
    this.rollerHeadMat = new THREE.MeshStandardMaterial({ color: 0x8fa888, roughness: 0.55 });
    const rollerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.30, 12), this.rollerHeadMat);
    rollerHead.rotation.z = Math.PI / 2;
    rollerHead.position.set(0, 0.06, 0.48);
    this.rollerGroup.add(rollerHead);
    this.rollerGroup.visible = false;
    this.handSocketR.add(this.rollerGroup);

    // Artist's Paintbrush
    this.brushGroup = new THREE.Group();
    const bStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.018, 0.44, 8),
      new THREE.MeshStandardMaterial({ color: 0xb68152, roughness: 0.65 })
    );
    bStick.rotation.x = Math.PI * 0.48;
    bStick.position.set(0, -0.02, 0.18);
    this.brushGroup.add(bStick);
    this.brushTipMat = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.4 });
    const bTip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.10, 8), this.brushTipMat);
    bTip.rotation.x = Math.PI * 0.48;
    bTip.position.set(0, -0.03, 0.42);
    this.brushGroup.add(bTip);
    this.brushGroup.visible = false;
    this.handSocketR.add(this.brushGroup);

    this.snackGroup = new THREE.Group();
    const pastry = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.042),
      new THREE.MeshStandardMaterial({ color: 0xc68b53, roughness: 0.92 }));
    pastry.position.set(0, -0.01, 0.13);
    this.snackGroup.add(pastry);
    this.snackIcing = new THREE.Mesh(new THREE.BoxGeometry(0.151, 0.103, 0.009),
      new THREE.MeshStandardMaterial({ color: 0xffc5ce, roughness: 0.82 }));
    this.snackIcing.position.set(0, -0.01, 0.154);
    this.snackGroup.add(this.snackIcing);
    for (const [x, y] of [[-0.048, 0.018], [0.023, 0.008], [-0.01, -0.03], [0.053, -0.034]]) {
      const sprinkle = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4),
        new THREE.MeshBasicMaterial({ color: 0xdb405d }));
      sprinkle.position.set(x, y, 0.16);
      this.snackIcing.add(sprinkle);
      sprinkle.position.sub(this.snackIcing.position);
    }
    this.snackGroup.visible = false;
    this.handSocketR.add(this.snackGroup);

    // Sculpting Mallet
    this.malletGroup = new THREE.Group();
    const mStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.018, 0.36, 8),
      new THREE.MeshStandardMaterial({ color: 0x8f663e, roughness: 0.72 })
    );
    mStick.rotation.x = Math.PI * 0.45;
    mStick.position.set(0, 0, 0.15);
    this.malletGroup.add(mStick);
    const mHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.14, 10),
      new THREE.MeshStandardMaterial({ color: 0xc59766, roughness: 0.68 })
    );
    mHead.rotation.z = Math.PI / 2;
    mHead.position.set(0, 0.02, 0.32);
    this.malletGroup.add(mHead);
    this.malletGroup.visible = false;
    this.handSocketR.add(this.malletGroup);

    // Museum Upkeep / Polishing & Calibration Wand
    this.fixerGroup = new THREE.Group();
    const fShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.016, 0.42, 8),
      new THREE.MeshStandardMaterial({ color: 0xb98e62, metalness: 0.7, roughness: 0.3 })
    );
    fShaft.rotation.x = Math.PI * 0.46;
    fShaft.position.set(0, 0, 0.18);
    this.fixerGroup.add(fShaft);
    const fTip = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.055, 0),
      new THREE.MeshStandardMaterial({ color: 0x00f5a0, emissive: 0x00f5a0, emissiveIntensity: 0.75, roughness: 0.25 })
    );
    fTip.position.set(0, 0.02, 0.40);
    this.fixerGroup.add(fTip);
    this.fixerGroup.visible = false;
    this.handSocketR.add(this.fixerGroup);

    // Compact folded wooden plein-air easel & canvas tucked under Mook's left arm when moving his studio!
    this.carriedEaselGroup = new THREE.Group();
    const ceWood = new THREE.MeshStandardMaterial({ color: 0x8f663e, roughness: 0.72 });
    const ceLeg1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.96, 0.04), ceWood);
    ceLeg1.position.set(0.06, -0.18, 0.08);
    ceLeg1.rotation.x = 0.25;
    this.carriedEaselGroup.add(ceLeg1);
    const ceCanvas = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.56, 0.44),
      new THREE.MeshStandardMaterial({ color: 0xf6f1e5, roughness: 0.85 })
    );
    ceCanvas.position.set(0.08, -0.22, 0.14);
    this.carriedEaselGroup.add(ceCanvas);
    const ceFrame = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.60, 0.48), new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.4, metalness: 0.5 }));
    ceFrame.position.set(0.075, -0.22, 0.14);
    this.carriedEaselGroup.add(ceFrame);
    this.carriedEaselGroup.visible = false;
    this.armLPivot.add(this.carriedEaselGroup);

    // Floating soft glowing dream splat motes that rise gently above Mook while dreaming in bed!
    this.dreamMotesGroup = new THREE.Group();
    this.dreamMotesGroup.visible = false;
    for (let i = 0; i < 6; i++) {
      const mote = new THREE.Mesh(
        new THREE.SphereGeometry(0.055 + (i % 3) * 0.018, 8, 8),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x7c9eff : 0xd08cff, transparent: true, opacity: 0.78, toneMapped: false })
      );
      mote.userData = { phase: i * 1.15, offsetX: (i - 2.5) * 0.16, offsetZ: ((i % 3) - 1) * 0.14 };
      this.dreamMotesGroup.add(mote);
      this.dreamMotes.push(mote);
    }
    this.group.add(this.dreamMotesGroup);
  }

  setCarryingEasel(carrying) {
    if (this.carriedEaselGroup) {
      this.carriedEaselGroup.visible = Boolean(carrying);
    }
  }

  _mountRigSplats() {
    const map = {
      head: this.headPivot,
      torso: this.torsoPivot,
      armR: this.armRPivot,
      armL: this.armLPivot,
      legR: this.legRPivot,
      legL: this.legLPivot,
    };
    let totalHandles = 0;
    let totalSplats = 0;
    for (const [key, pivot] of Object.entries(map)) {
      if (this.partSplats[key]) {
        pivot.remove(this.partSplats[key].pointsMesh);
        pivot.remove(this.partSplats[key].handleOverlay);
        this.partSplats[key].geometry.dispose();
        this.partSplats[key].material.dispose();
      }
      const obj = evaluateGeoHandleToSplats(this.rigDef.parts[key], this.splatParams);
      obj.material.uniforms.uTintStrength.value = 0.0;
      pivot.add(obj.pointsMesh);
      pivot.add(obj.handleOverlay);
      this.partSplats[key] = obj;
      totalHandles += obj.handleCount;
      totalSplats += obj.splatCount;
    }
    this.splatObj = { handleCount: totalHandles, splatCount: totalSplats };
  }

  startWallPainting(colorHex, duration = 2.8) {
    if (this.rollerHeadMat) this.rollerHeadMat.color.set(colorHex);
    this.paintingTimer = duration;
    this.easelBrushTimer = 0;
    this.sculptTimer = 0;
    if (this.rollerGroup) this.rollerGroup.visible = true;
  }

  startEaselPainting(colorHex = '#f2c230', duration = 2.4) {
    if (this.brushTipMat) this.brushTipMat.color.set(colorHex);
    this.easelBrushTimer = duration;
    this.paintingTimer = 0;
    this.sculptTimer = 0;
    if (this.brushGroup) this.brushGroup.visible = true;
  }

  startEating(foodId) {
    this.eatTimer = 1.9;
    this.snackIcing.visible = foodId === 'poptart';
  }

  startSculpting(duration = 2.4) {
    this.sculptTimer = duration;
    this.paintingTimer = 0;
    this.easelBrushTimer = 0;
    this.fixTimer = 0;
    if (this.malletGroup) this.malletGroup.visible = true;
  }

  startFixing(duration = 2.2) {
    this.fixTimer = duration;
    this.paintingTimer = 0;
    this.easelBrushTimer = 0;
    this.sculptTimer = 0;
    if (this.fixerGroup) this.fixerGroup.visible = true;
  }

  startHaloPlay(duration = 1.65) {
    this.haloPlayTimer = Math.max(this.haloPlayTimer, duration);
    this.paintingTimer = 0;
    this.easelBrushTimer = 0;
    this.sculptTimer = 0;
    this.fixTimer = 0;
    this.headBrain?.fireNode('act-halo', 1.25);
  }

  isBusy() {
    return (
      this.isSleeping ||
      this.waypoints.length > 0 ||
      this.paintingTimer > 0 ||
      this.easelBrushTimer > 0 ||
      this.easelStrokeActive ||
      this.eatTimer > 0 ||
      this.sculptTimer > 0 ||
      this.fixTimer > 0 ||
      this.haloPlayTimer > 0 ||
      this.broochFidgetTimer > 0 ||
      this.celebrateTimer > 0
    );
  }

  setSleeping(sleeping, { bedPos = null, wakePos = null, stage = 'nrem' } = {}) {
    this.isSleeping = Boolean(sleeping);
    this.dreamStage = this.isSleeping ? stage : 'awake';
    if (this.isSleeping) {
      this.waypoints = [];
      this.onArriveCallback = null;
      this.paintingTimer = 0;
      this.easelBrushTimer = 0;
      this.sculptTimer = 0;
      this.fixTimer = 0;
      this.haloPlayTimer = 0;
      this.broochFidgetTimer = 0;
      if (bedPos) {
        this.group.position.set(bedPos.x, this.baseY, bedPos.z);
        this.currentYaw = 0;
      }
      if (this.dreamMotesGroup) this.dreamMotesGroup.visible = true;
    } else {
      if (this.dreamMotesGroup) this.dreamMotesGroup.visible = false;
      if (wakePos) {
        this.group.position.set(wakePos.x, this.baseY, wakePos.z);
      }
      this.avatarPivot.rotation.set(0, this.currentYaw, 0);
      this.avatarPivot.position.set(0, 0, 0);
    }
  }

  setDreamStage(stage) {
    this.dreamStage = stage || 'nrem';
  }

  celebrate(duration = 1.2) {
    this.celebrateTimer = duration;
  }

  startWave(duration = 1.65) {
    this.waveTimer = Math.max(this.waveTimer, duration);
  }

  startCozyRest(duration = 6.5) {
    this.cozyRestTimer = Math.max(this.cozyRestTimer, duration);
  }

  /**
   * Red Book canon gesture: Mook fidgets with his mother's silver rectilinear-infinitas brooch
   * (one square spinning into two) and looks at a grounding crack on the floor to calm his chartreuse mind noodles.
   */
  startBroochFidget(duration = 3.2) {
    this.broochFidgetTimer = duration;
    this.paintingTimer = 0;
    this.easelBrushTimer = 0;
    this.sculptTimer = 0;
    this.headBrain?.fireNode('brooch-core', 1.15, "Rotating Mom's silver brooch — one square into two, calming my mind noodles.");
  }

  triggerEureka(duration = 2.6) {
    this.eurekaTimer = Math.max(this.eurekaTimer, duration);
  }

  setBrainView(enabled) {
    this.brainViewEnabled = Boolean(enabled);
  }

  getHeadWorldPosition(out = new THREE.Vector3()) {
    this.group.updateMatrixWorld(true);
    if (this.headBrain?.group) {
      return this.headBrain.group.getWorldPosition(out);
    }
    return out.set(this.group.position.x, this.group.position.y + 1.75, this.group.position.z);
  }

  setSplatParams(params, rebuild = false) {
    this.splatParams = { ...this.splatParams, ...params };
    if (rebuild) {
      this._mountRigSplats();
    }
    for (const obj of Object.values(this.partSplats)) {
      const u = obj.material.uniforms;
      u.uSplatSize.value = this.splatParams.splatSize;
      u.uFuzz.value = this.splatParams.fuzz;
      u.uInkEdge.value = this.splatParams.inkEdge;
      obj.pointsMesh.visible = this.splatParams.renderMode !== 'handles';
      obj.handleOverlay.visible = this.splatParams.renderMode !== 'splats';
    }
  }

  setState(stateCode) {
    const entry = getPaletteEntry(stateCode);
    this.stateCode = entry.code;
    this.targetColor.set(entry.hex);
  }

  setSpeechPulse(amplitude, speaking = null) {
    this.speechTargetPulse = Math.max(0, Math.min(1.5, amplitude));
    if (speaking !== null) {
      this.isSpeaking = speaking;
    }
  }

  moveTo(targetPos, lookAtPos = null, onArrive = null) {
    const dest = targetPos.clone();
    dest.y = this.baseY;

    const cx = this.group.position.x;
    const cz = this.group.position.z;

    if (this.pathBuilder) {
      this.waypoints = this.pathBuilder(cx, cz, dest.x, dest.z, this.baseY);
    } else {
      const inCabinNow = cz < -7.6;
      const goingToCabin = dest.z < -7.6;
      this.waypoints = [];
      if (inCabinNow && !goingToCabin) {
        this.waypoints.push(new THREE.Vector3(-21.5, this.baseY, -7.5));
        this.waypoints.push(new THREE.Vector3(-18.0, this.baseY, 1.2));
        if (Math.abs(-18.0 - dest.x) >= 8.5) {
          this.waypoints.push(new THREE.Vector3(dest.x, this.baseY, 1.2));
        }
      } else if (!inCabinNow && goingToCabin) {
        if (cx > -9.2) {
          this.waypoints.push(new THREE.Vector3(cx, this.baseY, 1.2));
          this.waypoints.push(new THREE.Vector3(-18.0, this.baseY, 1.2));
        }
        this.waypoints.push(new THREE.Vector3(-21.5, this.baseY, -4.5));
        this.waypoints.push(new THREE.Vector3(-21.5, this.baseY, -9.2));
      } else if (!inCabinNow && !goingToCabin) {
        const sameRoom = Math.abs(cx - dest.x) < 8.5;
        if (!sameRoom) {
          this.waypoints.push(new THREE.Vector3(cx, this.baseY, 1.2));
          this.waypoints.push(new THREE.Vector3(dest.x, this.baseY, 1.2));
        }
      }
      this.waypoints.push(dest);
    }

    this._stuckTimer = 0;
    this._waypointElapsed = 0;
    this._evadeTimer = 0;
    this._avoidSide = 0;
    this._lastProgressPos.copy(this.group.position);

    if (lookAtPos) {
      this.lookTarget.copy(lookAtPos);
    }
    this.onArriveCallback = onArrive;
  }

  lookAt(pos) {
    if (pos) this.lookTarget.copy(pos);
  }

  getPosition() {
    // Return torso-height position for camera follow targeting
    return new THREE.Vector3(this.group.position.x, this.group.position.y + 1.35, this.group.position.z);
  }

  update(dt, elapsedTime, fallbackLookTarget = null, moveResolver = null, otherPos = null, drawCursor = null, visionSteer = null, studioPose = null) {
    // 1. Smoothly lerp Mook's subtle ambient light
    const lerpAlpha = Math.min(1, dt * 4.5);
    this.currentColor.lerp(this.targetColor, lerpAlpha);
    const emissiveColor =
      this.stateCode === 9 ? new THREE.Color('#221133') : this.currentColor;

    this.light.color.copy(emissiveColor);

    // 2. Speech pulse smoothing
    this.speechPulse += (this.speechTargetPulse - this.speechPulse) * Math.min(1, dt * 14);
    if (!this.isSpeaking) {
      this.speechTargetPulse *= Math.max(0, 1 - dt * 6);
    }

    this.light.intensity = 2.0 + this.speechPulse * 1.6;
    if (this._avoidThoughtCooldown > 0) this._avoidThoughtCooldown = Math.max(0, this._avoidThoughtCooldown - dt);

    // 3. Visual-Cortex-Guided Waypoint Pathing + Zero-Stuck Reflex!
    let isWalking = false;
    let walkDirX = 0;
    let walkDirZ = 0;

    if (this.waypoints.length > 0) {
      const next = this.waypoints[0];
      const dx = next.x - this.group.position.x;
      const dz = next.z - this.group.position.z;
      const dist = Math.hypot(dx, dz);
      const isFinalWp = this.waypoints.length === 1;
      const arriveRadius = isFinalWp ? 0.34 : 0.62;
      this._waypointElapsed += dt;

      if (dist < arriveRadius || (this._waypointElapsed > 9.0 && dist < 1.8)) {
        this.waypoints.shift();
        this._stuckTimer = 0;
        this._waypointElapsed = 0;
        this._evadeTimer = 0;
        this._avoidSide = 0;
        this._lastProgressPos.copy(this.group.position);
        if (this.waypoints.length === 0 && this.onArriveCallback) {
          const cb = this.onArriveCallback;
          this.onArriveCallback = null;
          cb();
        }
      } else {
        isWalking = true;
        let dirX = dx / dist;
        let dirZ = dz / dist;

        // Ask Mook's Visual Cortex (V1) to steer cleanly around pedestals, benches, trees, walls, and Mush!
        if (this._evadeTimer > 0) {
          this._evadeTimer = Math.max(0, this._evadeTimer - dt);
          dirX = this._evadeDir.x;
          dirZ = this._evadeDir.y;
        } else if (visionSteer) {
          const steer = visionSteer(this.group.position.x, this.group.position.z, next.x, next.z, otherPos, this._avoidSide);
          if (steer && (steer.dirX !== 0 || steer.dirZ !== 0)) {
            dirX = steer.dirX;
            dirZ = steer.dirZ;
            if (steer.chosenSide !== 0) this._avoidSide = steer.chosenSide;
            if (steer.steeringMode !== 'CLEAR' && this._avoidThoughtCooldown <= 0 && this.headBrain) {
              this._avoidThoughtCooldown = 8.5;
              this.headBrain.fireNode('visual-v1', 1.15, `Visual V1 steering around ${steer.nearestKind} (${steer.steerOffsetDeg > 0 ? '+' : ''}${steer.steerOffsetDeg}°)`);
              if (this.headBrain.innerVoiceTimer <= 0.4) {
                this.headBrain.triggerInnerVoice(
                  `Visual V1 caught a ${steer.nearestKind} right in my path — curving ${steer.chosenSide > 0 ? 'left' : 'right'} through the open gap!`,
                  'BROCA ↔ VISUAL V1 · STEERING',
                  4.5
                );
              }
            }
          }
        }

        walkDirX = dirX;
        walkDirZ = dirZ;
        // Splat Brain Gait Drive controls Mook's actual walking speed!
        const brainGait = this.headBrain ? this.headBrain.getBodyMotorState().gaitDrive : 0.6;
        const neuralSpeed = this.moveSpeed * (0.72 + brainGait * 0.45);
        const step = Math.min(dist, neuralSpeed * dt);
        const propX = this.group.position.x + dirX * step;
        const propZ = this.group.position.z + dirZ * step;
        if (moveResolver) {
          const res = moveResolver(this.group.position.x, this.group.position.z, propX, propZ, 0.46, otherPos);
          this.group.position.x = res.x;
          this.group.position.z = res.z;
        } else {
          this.group.position.x = propX;
          this.group.position.z = propZ;
        }

        // Anti-stuck reflex monitor: if Mook ever makes < 0.08m progress in 0.55s, V1 immediately executes a clean side-step!
        this._stuckTimer += dt;
        if (this._stuckTimer >= 0.55) {
          const moved = Math.hypot(
            this.group.position.x - this._lastProgressPos.x,
            this.group.position.z - this._lastProgressPos.z
          );
          this._lastProgressPos.copy(this.group.position);
          this._stuckTimer = 0;

          if (moved < 0.11) {
            this._avoidSide = this._avoidSide === 0 ? 1 : -this._avoidSide;
            // Pick a crisp 85° tangent side-step around the blockage
            const goalAngle = Math.atan2(dx, dz);
            const evadeAngle = goalAngle + this._avoidSide * 1.48;
            this._evadeDir.set(Math.sin(evadeAngle), Math.cos(evadeAngle));
            this._evadeTimer = 0.72;
            this.headBrain?.fireNode('visual-v1', 1.25, 'V1 unstuck reflex — stepping around obstacle!');
            if (this._waypointElapsed > 6.5) {
              // Skip truly unreachable tight waypoint cleanly so Mook never stalls
              this.waypoints.shift();
              this._waypointElapsed = 0;
              if (this.waypoints.length === 0 && this.onArriveCallback) {
                const cb = this.onArriveCallback;
                this.onArriveCallback = null;
                cb();
              }
            }
          }
        }
      }
    }

    // 4. Smoothly turn Mook's avatar to face his live visual steering direction or look target
    let yawDiff = 0;
    if (isWalking && (walkDirX !== 0 || walkDirZ !== 0)) {
      const desiredYaw = Math.atan2(walkDirX, walkDirZ);
      yawDiff = desiredYaw - this.currentYaw;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      this.currentYaw += yawDiff * Math.min(1, dt * 8.0);
    } else {
      const faceTarget = this.lookTarget || fallbackLookTarget;
      if (faceTarget) {
        const desiredYaw = Math.atan2(
          faceTarget.x - this.group.position.x,
          faceTarget.z - this.group.position.z
        );
        yawDiff = desiredYaw - this.currentYaw;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        this.currentYaw += yawDiff * Math.min(1, dt * 6.5);
      }
    }

    // 5. Real Articulated Whole-Body Kinematics — DIRECTLY CONTROLLED BY MOOK'S 3D SPLAT BRAIN!
    const motor = this.headBrain
      ? this.headBrain.getBodyMotorState()
      : { gaitDrive: 0.5, rightHandDrive: 0.4, leftHandDrive: 0.3, headGazeDrive: 0.45, postureDrive: 0.7, brocaGestureDrive: 0.25, surpriseRecoil: 0 };
    this.bodyMotorState = motor;

    let extraYaw = 0;
    let bodyY = 0;
    let torsoX = 0;
    let torsoZ = 0;
    let headX = 0;
    let headY = 0;
    let headZ = 0;
    let armRX = 0;
    let armRZ = 0;
    let armRY = 0;
    let armLX = 0;
    let armLZ = 0;
    let legRX = 0;
    let legLX = 0;

    const liveDrawing = Boolean(drawCursor?.isDrawing && !isWalking);
    this.easelStrokeActive = liveDrawing;
    this.eatTimer = Math.max(0, this.eatTimer - dt);
    this.snackGroup.visible = this.eatTimer > 0.68 && !this.isSleeping && !isWalking;

    if (this.isSleeping) {
      // True restorative sleep pose — lying peacefully on Mook's red/teal cabin quilt!
      const isRem = this.dreamStage === 'rem';
      const slowBreath = Math.sin(elapsedTime * 1.15);
      torsoX = 0.02 + slowBreath * 0.02;
      headX = 0.06;
      headY = isRem ? Math.sin(elapsedTime * 2.1) * 0.09 : Math.sin(elapsedTime * 0.5) * 0.03;
      headZ = 0.05;
      armRX = -0.32 + slowBreath * 0.03;
      armLX = -0.28 - slowBreath * 0.03;
      armRZ = -0.18;
      armLZ = 0.18;
      legRX = 0.05;
      legLX = -0.04;

      // Recline avatar horizontally onto bed surface (pillow toward -Z, feet toward +Z)
      const targetPivotX = Math.PI * 0.48;
      const targetPivotY = 0.90 + slowBreath * 0.015;
      const targetPivotZ = -0.82;
      this.avatarPivot.rotation.x += (targetPivotX - this.avatarPivot.rotation.x) * Math.min(1, dt * 6);
      this.avatarPivot.rotation.y += (0 - this.avatarPivot.rotation.y) * Math.min(1, dt * 6);
      this.avatarPivot.rotation.z += (0 - this.avatarPivot.rotation.z) * Math.min(1, dt * 6);
      this.avatarPivot.position.y += (targetPivotY - this.avatarPivot.position.y) * Math.min(1, dt * 6);
      this.avatarPivot.position.z += (targetPivotZ - this.avatarPivot.position.z) * Math.min(1, dt * 6);

      // Animate floating dream splat motes above Mook's resting head!
      if (this.dreamMotesGroup) {
        this.dreamMotesGroup.visible = true;
        for (let i = 0; i < this.dreamMotes.length; i++) {
          const m = this.dreamMotes[i];
          const t = (elapsedTime * (isRem ? 0.42 : 0.24) + m.userData.phase) % 1;
          m.position.set(
            m.userData.offsetX + Math.sin(elapsedTime * 1.5 + m.userData.phase) * 0.12,
            1.15 + t * 1.25,
            -0.65 + m.userData.offsetZ + Math.cos(elapsedTime * 1.2 + m.userData.phase) * 0.10
          );
          m.scale.setScalar(0.55 + Math.sin(t * Math.PI) * (isRem ? 0.95 : 0.55));
          m.material.color.setHex(isRem ? (i % 3 === 0 ? 0xffd43b : i % 3 === 1 ? 0xc47bff : 0x38d9ff) : 0x6b92ff);
          m.material.opacity = Math.sin(t * Math.PI) * (isRem ? 0.92 : 0.65);
        }
      }
    } else if (this.celebrateTimer > 0) {
      // Joyful jump with BOTH arms raised waving & legs kicking!
      this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
      const t = 1 - this.celebrateTimer / 1.2;
      const jump = Math.sin(t * Math.PI);
      bodyY = jump * 0.42;
      extraYaw = t * Math.PI * 2;
      armRX = -2.55 + Math.sin(elapsedTime * 18) * 0.25;
      armLX = -2.55 - Math.sin(elapsedTime * 18) * 0.25;
      armRZ = -0.35;
      armLZ = 0.35;
      legRX = Math.sin(t * Math.PI * 2) * 0.45;
      legLX = -legRX;
      headX = -0.18;
    } else if (this.waveTimer > 0) {
      // Warm friendly greeting wave with right hand + happy nod!
      this.waveTimer = Math.max(0, this.waveTimer - dt);
      const sw = Math.sin(elapsedTime * 11.5);
      armRX = -2.35 + sw * 0.14;
      armRZ = -0.32 + sw * 0.24;
      armLX = -0.18;
      armLZ = 0.12;
      torsoZ = -0.06;
      headX = -0.08 + Math.sin(elapsedTime * 5.2) * 0.06;
      headZ = 0.10;
      bodyY = Math.abs(sw) * 0.024;
    } else if (this.haloPlayTimer > 0) {
      // Real-time HALO Table Play: left hand holds card fan, right hand slaps tactical card onto felt!
      this.haloPlayTimer = Math.max(0, this.haloPlayTimer - dt);
      const slap = Math.sin(elapsedTime * 10.5);
      armRX = -1.28 + slap * (0.28 + motor.rightHandDrive * 0.25);
      armRZ = -0.16;
      armLX = -0.92 + Math.sin(elapsedTime * 4.2) * 0.08;
      armLZ = 0.28;
      torsoX = 0.14;
      headX = 0.22;
      headY = Math.sin(elapsedTime * 3.1) * 0.16;
      bodyY = Math.max(0, slap) * 0.035;
    } else if (this.eatTimer > 0 && !isWalking) {
      const elapsed = 1.9 - this.eatTimer;
      const lift = THREE.MathUtils.smoothstep(elapsed, 0.1, 0.86)
        * (1 - THREE.MathUtils.smoothstep(elapsed, 1.22, 1.74));
      const chew = Math.sin(elapsed * 23) * THREE.MathUtils.smoothstep(elapsed, 1.14, 1.35);
      armRX = -0.52 - 1.56 * lift;
      armRZ = -0.17 + lift * 0.48;
      headX = lift * (0.22 + chew * 0.045);
      headZ = -0.08 * lift;
      torsoX = lift * 0.06;
      armLX = -0.42 - lift * 0.15;
    } else if (this.paintingTimer > 0) {
      // Wall rolling: Right arm reaches high & sweeps up/down with the paint roller!
      this.paintingTimer = Math.max(0, this.paintingTimer - dt);
      const sweep = Math.sin(elapsedTime * (7.5 + motor.rightHandDrive * 2.5));
      armRX = -1.75 + sweep * (0.45 + motor.rightHandDrive * 0.2);
      armRZ = -0.15;
      armLX = -0.35;
      armLZ = 0.18;
      torsoX = 0.08;
      headX = -0.12 + sweep * 0.12;
      bodyY = Math.abs(sweep) * 0.04;
      if (this.rollerGroup) this.rollerGroup.visible = this.paintingTimer > 0;
    } else if (this.easelBrushTimer > 0 || liveDrawing) {
      // Live Easel Drawing: Right arm physically tracks the exact (u, v) stroke being drawn on the canvas!
      if (this.easelBrushTimer > 0) this.easelBrushTimer = Math.max(0, this.easelBrushTimer - dt);
      const u = drawCursor?.isDrawing ? (drawCursor.u - 0.5) * 2 : Math.sin(elapsedTime * 9) * 0.6;
      const v = drawCursor?.isDrawing ? (0.5 - drawCursor.v) * 2 : Math.cos(elapsedTime * 7) * 0.5;
      if (drawCursor?.strokeColor && this.brushTipMat) {
        this.brushTipMat.color.set(drawCursor.strokeColor);
      }
      armRX = -1.38 - v * (0.42 + motor.rightHandDrive * 0.15);
      armRZ = -0.12 + u * 0.45;
      if (drawCursor?.target) {
        this.brushAim.copy(drawCursor.target);
        this.torsoPivot.worldToLocal(this.brushAim).sub(this.armRPivot.position).normalize();
        this.brushRotation.setFromUnitVectors(this.brushRest, this.brushAim);
        this.brushAngles.setFromQuaternion(this.brushRotation);
        armRX = THREE.MathUtils.clamp(this.brushAngles.x, -2.55, 0.25);
        armRY = THREE.MathUtils.clamp(this.brushAngles.y, -0.7, 0.7);
        armRZ = THREE.MathUtils.clamp(this.brushAngles.z, -0.92, 0.92);
      }
      armLX = -0.52;
      armLZ = 0.22;
      torsoX = 0.08;
      headY = -u * 0.28;
      headX = -v * 0.18;
      headZ = Math.sin(elapsedTime * 2.5) * 0.07;
      if (this.brushGroup) this.brushGroup.visible = this.easelBrushTimer > 0 || liveDrawing;
    } else if (this.fixTimer > 0) {
      // Fixing up / polishing / calibrating a pedestal or gallery fixture with both rigged arms!
      this.fixTimer = Math.max(0, this.fixTimer - dt);
      const buff = Math.sin(elapsedTime * 11.5);
      const circle = Math.cos(elapsedTime * 11.5);
      armRX = -1.25 + buff * 0.28;
      armRZ = -0.18 + circle * 0.26;
      armLX = -0.82 - buff * 0.14;
      armLZ = 0.22;
      torsoX = 0.14;
      headX = 0.12;
      headY = circle * 0.12;
      if (this.fixerGroup) this.fixerGroup.visible = this.fixTimer > 0;
    } else if (this.sculptTimer > 0) {
      // Sculpting at Turntable: Left arm steadies, right arm taps with mallet!
      this.sculptTimer = Math.max(0, this.sculptTimer - dt);
      const tap = Math.abs(Math.sin(elapsedTime * (10 + motor.rightHandDrive * 4)));
      armRX = -1.15 - tap * (0.42 + motor.rightHandDrive * 0.16);
      armRZ = -0.15;
      armLX = -0.95;
      armLZ = 0.25;
      torsoX = 0.10;
      headX = 0.16;
      if (this.malletGroup) this.malletGroup.visible = this.sculptTimer > 0;
    } else if (this.broochFidgetTimer > 0) {
      // Red Book canon grounding: hands raised gently turning Mom's silver brooch, eyes on floor crack
      this.broochFidgetTimer = Math.max(0, this.broochFidgetTimer - dt);
      const spin = Math.sin(elapsedTime * 5.2);
      armRX = -0.95 + spin * 0.08;
      armRZ = 0.28;
      armLX = -0.92 - spin * 0.08;
      armLZ = -0.28;
      torsoX = 0.06;
      headX = 0.26;
      headZ = Math.sin(elapsedTime * 1.9) * 0.09;
      bodyY = Math.sin(elapsedTime * 2.4) * 0.015;
    } else if (isWalking) {
      // REAL articulated walk cycle — stride cadence & swing driven live by Splat Brain gaitDrive!
      this.walkPhase += dt * (8.2 + motor.gaitDrive * 4.2);
      const swing = Math.sin(this.walkPhase);
      const amp = 0.48 + motor.gaitDrive * 0.24;
      legRX = swing * amp;
      legLX = -swing * amp;
      armRX = -swing * (amp * 0.78);
      armLX = swing * (amp * 0.78);
      armRZ = -0.08;
      armLZ = 0.08;
      bodyY = Math.abs(swing) * (0.055 + motor.gaitDrive * 0.032);
      torsoX = 0.04 + motor.gaitDrive * 0.04;
      torsoZ = swing * 0.04;
      headY = -swing * 0.06;
    } else {
      // Whole-body Splat Brain Idle / Cozy Hearth Rest / Thinking / Speaking posture:
      const inCabinHome = this.group.position.z < -22.5 && this.group.position.x < -21.5;
      if (this.cozyRestTimer > 0) this.cozyRestTimer = Math.max(0, this.cozyRestTimer - dt);
      if (this.cozyRestTimer > 0 || inCabinHome) {
        // Warm, unhurried hearthside rest posture — deep calm breath, soft gaze between fire & Mush
        const calmBreath = Math.sin(elapsedTime * 1.35);
        bodyY = calmBreath * 0.016;
        torsoX = 0.05;
        torsoZ = Math.sin(elapsedTime * 0.7) * 0.035;
        armRX = -0.45 + Math.sin(elapsedTime * 1.4) * 0.07;
        armLX = -0.35 - Math.sin(elapsedTime * 1.3) * 0.06;
        armRZ = -0.10;
        armLZ = 0.10;
        headY = Math.sin(elapsedTime * 0.55) * 0.22;
        headX = 0.06 + calmBreath * 0.04;
        headZ = Math.sin(elapsedTime * 0.85) * 0.05;
      } else {
        // Broca inner voice gestures his hands, Visual V1 scans his head, Amygdala/Thalamus shape posture!
        const breath = Math.sin(elapsedTime * (1.8 + motor.postureDrive * 0.9));
        bodyY = breath * (0.012 + motor.postureDrive * 0.008);
        torsoX = (0.55 - motor.postureDrive) * 0.14 + (motor.headGazeDrive > 0.65 ? 0.05 : 0);
        const gestureAmp = this.isSpeaking ? 0.85 : motor.brocaGestureDrive * 0.65;
        armRX = -gestureAmp * 0.58 + Math.sin(elapsedTime * (2.2 + motor.rightHandDrive * 4.5)) * (0.06 + gestureAmp * 0.16);
        armLX = -gestureAmp * 0.36 - Math.sin(elapsedTime * (2.0 + motor.leftHandDrive * 4.0)) * (0.05 + gestureAmp * 0.13);
        armRZ = -0.06 - breath * 0.02 - gestureAmp * 0.08;
        armLZ = 0.06 + breath * 0.02 + gestureAmp * 0.08;
        headY = Math.sin(elapsedTime * (0.65 + motor.headGazeDrive * 0.55)) * (0.16 + motor.headGazeDrive * 0.18);
        headZ = Math.sin(elapsedTime * 1.1) * (0.04 + motor.headGazeDrive * 0.06);
        headX = (0.5 - motor.postureDrive) * 0.08;
      }
    }

    // Real physical double-take recoil when Mook catches a Prediction Error (Anticipation -> Resolution surprise!)
    if (motor.surpriseRecoil > 0.05) {
      const sr = motor.surpriseRecoil;
      headX -= sr * 0.24;
      headZ += Math.sin(elapsedTime * 18) * sr * 0.14;
      torsoX -= sr * 0.10;
      armRX = Math.min(armRX, -0.75 * sr);
      armLX = Math.min(armLX, -0.55 * sr);
    }

    const holdContact = studioPose?.phase === 'hold' && !isWalking && !this.isSleeping;
    if (studioPose && !isWalking && !this.isSleeping) {
      const { think, lift, press, medium } = studioPose;
      headX += think * 0.17;
      headZ += think * 0.12;
      torsoX += think * 0.06;
      if (medium === 'sculpt' || medium === 'paint' && !liveDrawing) {
        const weight = Math.min(1, lift + press);
        const paint = medium === 'paint';
        armRX += (-1.40 - lift * (paint ? 0.33 : 0.86) - armRX) * weight;
        armRZ += ((paint ? -0.30 : -0.14) + lift * 0.12 - armRZ) * weight;
        armLX += (-0.64 - armLX) * weight;
        armLZ += (0.24 - armLZ) * weight;
        torsoX += (press * 0.20 - lift * 0.08 - torsoX) * weight;
        torsoZ *= 1 - weight;
        headX += (press * 0.22 - headX) * weight;
        headY *= 1 - weight;
        headZ *= 1 - weight;
        bodyY = bodyY * (1 - weight) - press * 0.029;
      }
      if (holdContact) {
        legRX = 0;
        legLX = 0;
        extraYaw = 0;
      }
    }

    if (this.paintingTimer <= 0 && this.rollerGroup) this.rollerGroup.visible = false;
    if (this.easelBrushTimer <= 0 && !liveDrawing && this.brushGroup) this.brushGroup.visible = false;
    if (this.sculptTimer <= 0 && this.malletGroup) this.malletGroup.visible = false;
    if (this.fixTimer <= 0 && this.fixerGroup) this.fixerGroup.visible = false;

    // Smoothly blend joint rotations so transitions between walk -> paint -> sculpt -> idle feel fluid!
    const blend = holdContact ? 1 : Math.min(1, dt * 12);
    const lerp = (a, b) => a + (b - a) * blend;
    this.torsoPivot.rotation.x = lerp(this.torsoPivot.rotation.x, torsoX);
    this.torsoPivot.rotation.z = lerp(this.torsoPivot.rotation.z, torsoZ);
    this.headPivot.rotation.x = lerp(this.headPivot.rotation.x, headX);
    this.headPivot.rotation.y = lerp(this.headPivot.rotation.y, headY);
    this.headPivot.rotation.z = lerp(this.headPivot.rotation.z, headZ);
    this.armRPivot.rotation.x = lerp(this.armRPivot.rotation.x, armRX);
    this.armRPivot.rotation.z = lerp(this.armRPivot.rotation.z, armRZ);
    this.armRPivot.rotation.y = lerp(this.armRPivot.rotation.y, armRY);
    this.armLPivot.rotation.x = lerp(this.armLPivot.rotation.x, armLX);
    this.armLPivot.rotation.z = lerp(this.armLPivot.rotation.z, armLZ);
    this.legRPivot.rotation.x = lerp(this.legRPivot.rotation.x, legRX);
    this.legLPivot.rotation.x = lerp(this.legLPivot.rotation.x, legLX);

    if (!this.isSleeping) {
      this.avatarPivot.position.y = bodyY;
      this.avatarPivot.position.z += (0 - this.avatarPivot.position.z) * Math.min(1, dt * 8);
      this.avatarPivot.rotation.set(0, holdContact ? studioPose.yaw : this.currentYaw + extraYaw, 0);
      if (this.dreamMotesGroup) this.dreamMotesGroup.visible = false;
    }

    // 6. Sync GEO_SPLAT shader uniforms across all rigged parts + Living Head Brain!
    if (this.eurekaTimer > 0) {
      this.eurekaTimer = Math.max(0, this.eurekaTimer - dt);
    }
    const targetReveal = this.brainViewEnabled
      ? 1.0
      : this.eurekaTimer > 0
        ? Math.min(0.68, this.eurekaTimer * 0.45)
        : 0.0;
    this.brainReveal += (targetReveal - this.brainReveal) * Math.min(1, dt * 5.5);

    if (this.broochSqA && this.broochSqB) {
      const spinRate = this.broochFidgetTimer > 0 ? 4.2 : 0.45;
      this.broochSqA.rotation.z += dt * spinRate;
      this.broochSqB.rotation.z -= dt * spinRate * 0.7;
    }

    if (this.headBrain) {
      this.headBrain.update(dt, elapsedTime, this.brainReveal);
      if (this.splatObj) {
        this.splatObj.brainSplatCount = this.headBrain.splatCount;
      }
    }

    for (const [key, obj] of Object.entries(this.partSplats)) {
      const u = obj.material.uniforms;
      u.uTime.value = elapsedTime;
      u.uPulse.value = 0.04 + this.speechPulse * 0.55;
      u.uTintColor.value.copy(emissiveColor);
      if (u.uShellCutaway) {
        u.uShellCutaway.value = key === 'head' ? this.brainReveal : 0.0;
      }
    }
  }
}
