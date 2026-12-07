/**
 * src/visitor.js
 * Generic Museum Visitor Avatar controlled by the player (3rd-person or 1st-person V-mode).
 * Built with the same GEO_SPLAT felt-dot pipeline so the Visitor belongs natively in the museum
 * while staying visually distinct from Mook (red/teal) and Mush (white/green) — and letting Mook
 * stay 100% autonomous so he can see, greet, follow, and talk directly with YOU!
 */

import * as THREE from 'three';
import { evaluateGeoHandleToSplats, SHAPE } from './geosplat.js';

function buildVisitorPartHandle(id, solids, limbs = []) {
  return { id, seed: id.length * 9173 + 42, solids, limbs };
}

export class VisitorEntity {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'MuseumVisitor';
    // Start clearly visible in Gallery 2 beside Mook & Mush right on initial load!
    this.group.position.set(1.45, 0.04, 2.35);

    this.currentYaw = Math.PI; // facing -Z into Gallery 2
    this.walkPhase = 0;
    this.isMoving = false;
    this.waypoints = [];
    this.finalYaw = null;
    this.onArrive = null;
    this.walkSpeed = 5.4;
    this.sprintSpeed = 8.4;

    this.splatParams = {
      density: 1850,
      splatSize: 0.056,
      sizeJitter: 0.14,
      fuzz: 0.0025,
      inkEdge: 0.24,
      renderMode: 'splats',
    };

    this._buildAvatar();
  }

  _buildAvatar() {
    this.avatarPivot = new THREE.Group();
    this.group.add(this.avatarPivot);

    // Anatomical pivots matching Mook's scale (~1.68m tall friendly gallery guest)
    this.hipsPivot = new THREE.Group();
    this.hipsPivot.position.set(0, 0.78, 0);
    this.avatarPivot.add(this.hipsPivot);

    this.torsoPivot = new THREE.Group();
    this.hipsPivot.add(this.torsoPivot);

    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 0.56, 0);
    this.torsoPivot.add(this.headPivot);

    this.armLPivot = new THREE.Group();
    this.armLPivot.position.set(-0.24, 0.44, 0);
    this.torsoPivot.add(this.armLPivot);

    this.armRPivot = new THREE.Group();
    this.armRPivot.position.set(0.24, 0.44, 0);
    this.torsoPivot.add(this.armRPivot);

    this.legLPivot = new THREE.Group();
    this.legLPivot.position.set(-0.11, 0, 0);
    this.hipsPivot.add(this.legLPivot);

    this.legRPivot = new THREE.Group();
    this.legRPivot.position.set(0.11, 0, 0);
    this.hipsPivot.add(this.legRPivot);

    this._partSplats = [];

    const addPart = (pivot, handle) => {
      const sp = evaluateGeoHandleToSplats(handle, this.splatParams);
      pivot.add(sp.group || sp.pointsMesh);
      this._partSplats.push(sp);
    };

    // Neutral slate-indigo museum trench coat + cream scarf (cleanly below chin!) + brass visitor pass
    addPart(
      this.torsoPivot,
      buildVisitorPartHandle('visitor-torso', [
        { pos: [0, 0.21, 0], size: [0.22, 0.33, 0.17], shape: SHAPE.BELL, col: '#4a5568', col2: '#353e4e', fine: 1.4 },
        { pos: [0, 0.44, 0.01], size: [0.15, 0.055, 0.15], shape: SHAPE.CYL, col: '#efe7d6', col2: '#dfd2bc', fine: 1.5 },
        // Warm brass museum visitor pass badge on left chest
        { pos: [-0.09, 0.31, 0.165], size: [0.05, 0.064, 0.016], shape: SHAPE.BOX, col: '#d4a359', col2: '#f2d08b', noink: true, fine: 1.6 },
      ])
    );

    // Friendly generic gallery guest head (smooth warm cream matte tone, crisp eyes, clean knit cap)
    addPart(
      this.headPivot,
      buildVisitorPartHandle('visitor-head', [
        { pos: [0, 0.18, 0], size: [0.175, 0.185, 0.175], shape: SHAPE.BALL, col: '#f2e6d5', col2: '#e6d6bf', noink: true, fine: 2.0 },
        // Clean knit beanie sitting high above forehead so zero dark speckles fall on the face
        { pos: [0, 0.31, -0.025], size: [0.178, 0.095, 0.18], shape: SHAPE.BALL, col: '#313c4f', col2: '#465670', fine: 1.6 },
        // Minimal friendly eyes facing +Z
        { pos: [-0.062, 0.18, 0.168], size: [0.024, 0.028, 0.014], shape: SHAPE.BALL, col: '#18141c', col2: '#18141c', noink: true, fine: 2.0 },
        { pos: [0.062, 0.18, 0.168], size: [0.024, 0.028, 0.014], shape: SHAPE.BALL, col: '#18141c', col2: '#18141c', noink: true, fine: 2.0 },
      ])
    );

    // Sleeves & hands
    addPart(
      this.armLPivot,
      buildVisitorPartHandle('visitor-armL', [], [
        { points: [[0, 0, 0], [-0.04, -0.24, 0.03], [-0.03, -0.44, 0.06]], rads: [0.062, 0.052, 0.046], col: '#4a5568', col2: '#efe4d4', fine: 1.3 },
      ])
    );
    addPart(
      this.armRPivot,
      buildVisitorPartHandle('visitor-armR', [], [
        { points: [[0, 0, 0], [0.04, -0.24, 0.03], [0.03, -0.44, 0.06]], rads: [0.062, 0.052, 0.046], col: '#4a5568', col2: '#efe4d4', fine: 1.3 },
      ])
    );

    // Trousers & gallery sneakers
    addPart(
      this.legLPivot,
      buildVisitorPartHandle('visitor-legL', [
        { pos: [0, -0.70, 0.04], size: [0.068, 0.05, 0.11], shape: SHAPE.BOX, col: '#e8e0d2', col2: '#c29563', fine: 1.4 },
      ], [
        { points: [[0, 0, 0], [0, -0.36, 0], [0, -0.66, 0]], rads: [0.068, 0.058, 0.05], col: '#2c323e', fine: 1.2 },
      ])
    );
    addPart(
      this.legRPivot,
      buildVisitorPartHandle('visitor-legR', [
        { pos: [0, -0.70, 0.04], size: [0.068, 0.05, 0.11], shape: SHAPE.BOX, col: '#e8e0d2', col2: '#c29563', fine: 1.4 },
      ], [
        { points: [[0, 0, 0], [0, -0.36, 0], [0, -0.66, 0]], rads: [0.068, 0.058, 0.05], col: '#2c323e', fine: 1.2 },
      ])
    );

    // Subtle brass floor locator ring under the Visitor so you can always spot yourself cleanly
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.36, 0.44, 32),
      new THREE.MeshBasicMaterial({ color: 0xe6c387, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.025;
    this.floorRing = ring;
    this.group.add(ring);

    this.avatarPivot.rotation.y = this.currentYaw;
  }

  getPosition() {
    return this.group.position;
  }

  setFirstPersonHidden(hidden) {
    this.avatarPivot.visible = !hidden;
    if (this.floorRing) this.floorRing.visible = !hidden;
  }

  teleportTo(x, z, yaw = null) {
    this.waypoints = [];
    this.finalYaw = null;
    this.onArrive = null;
    this.group.position.set(x, 0.04, z);
    if (yaw !== null && yaw !== undefined) {
      this.currentYaw = yaw;
      this.avatarPivot.rotation.y = yaw;
    }
  }

  walkPath(points, finalYaw = null, onArrive = null) {
    this.waypoints = (points || []).map((p) => (p.clone ? p.clone() : new THREE.Vector3(p.x, 0.04, p.z)));
    this.finalYaw = finalYaw;
    this.onArrive = onArrive;
  }

  /**
   * Moves the Visitor via manual WASD vector `(moveX, moveZ)` OR active click-to-walk waypoints,
   * resolved cleanly against museum walls, doorways, pedestals, Mook, and Mush.
   */
  update(dt, elapsedTime, { moveX = 0, moveZ = 0, sprinting = false, manualYaw = null } = {}, moveResolver = null, otherPos = null) {
    let moving = false;
    const speed = (sprinting ? this.sprintSpeed : this.walkSpeed) * dt;

    if (Math.hypot(moveX, moveZ) > 1e-4) {
      // Manual keyboard input cancels click-to-walk immediately
      this.waypoints = [];
      this.onArrive = null;
      const len = Math.hypot(moveX, moveZ);
      const nx = this.group.position.x + moveX * speed / Math.max(1, len);
      const nz = this.group.position.z + moveZ * speed / Math.max(1, len);
      if (moveResolver) {
        const res = moveResolver(this.group.position.x, this.group.position.z, nx, nz, 0.42, otherPos);
        this.group.position.x = res.x;
        this.group.position.z = res.z;
      } else {
        this.group.position.x = nx;
        this.group.position.z = nz;
      }
      const desiredYaw = manualYaw !== null ? manualYaw : Math.atan2(moveX, moveZ);
      this._lerpYaw(desiredYaw, dt * 11);
      moving = true;
    } else if (this.waypoints.length > 0) {
      const wp = this.waypoints[0];
      const dx = wp.x - this.group.position.x;
      const dz = wp.z - this.group.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.34) {
        this.group.position.x = wp.x;
        this.group.position.z = wp.z;
        this.waypoints.shift();
        if (this.waypoints.length === 0) {
          if (this.finalYaw !== null) this.currentYaw = this.finalYaw;
          if (this.onArrive) {
            const cb = this.onArrive;
            this.onArrive = null;
            cb();
          }
        }
      } else {
        const step = Math.min(dist, 6.8 * dt);
        const nx = this.group.position.x + (dx / dist) * step;
        const nz = this.group.position.z + (dz / dist) * step;
        if (moveResolver) {
          const res = moveResolver(this.group.position.x, this.group.position.z, nx, nz, 0.40, otherPos);
          // Guard against getting stalled if a door just swung open
          if (Math.hypot(res.x - this.group.position.x, res.z - this.group.position.z) < 0.002 && dist > 0.4) {
            this.waypoints.shift();
          } else {
            this.group.position.x = res.x;
            this.group.position.z = res.z;
          }
        } else {
          this.group.position.x = nx;
          this.group.position.z = nz;
        }
        this._lerpYaw(Math.atan2(dx, dz), dt * 9.5);
        moving = true;
      }
    } else if (manualYaw !== null) {
      this._lerpYaw(manualYaw, dt * 14);
    }

    this.isMoving = moving;
    this.avatarPivot.rotation.y = this.currentYaw;

    // Smooth walk cycle animation
    if (moving) {
      this.walkPhase += dt * (sprinting ? 12.5 : 8.8);
      const swing = Math.sin(this.walkPhase);
      this.legLPivot.rotation.x = swing * 0.55;
      this.legRPivot.rotation.x = -swing * 0.55;
      this.armLPivot.rotation.x = -swing * 0.38;
      this.armRPivot.rotation.x = swing * 0.38;
      this.hipsPivot.position.y = 0.78 + Math.abs(Math.sin(this.walkPhase)) * 0.045;
    } else {
      const relax = Math.min(1, dt * 8);
      this.legLPivot.rotation.x *= 1 - relax;
      this.legRPivot.rotation.x *= 1 - relax;
      this.armLPivot.rotation.x *= 1 - relax;
      this.armRPivot.rotation.x *= 1 - relax;
      this.hipsPivot.position.y = 0.78 + Math.sin(elapsedTime * 2.2) * 0.012;
    }

    // Update splat shader time
    for (const sp of this._partSplats) {
      if (sp.material?.uniforms?.uTime) sp.material.uniforms.uTime.value = elapsedTime;
    }
  }

  _lerpYaw(target, factor) {
    let diff = target - this.currentYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.currentYaw += diff * Math.min(1, factor);
  }
}
