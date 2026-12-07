/**
 * src/mush.js
 * Mush — Mook's Living GEO_SPLAT Mushroom Companion.
 * Ports the companion behavior from museum-rig.js (mushStep):
 *   follow · idle · wander (hop over to admire a painting/pedestal) · look · sleep
 */

import * as THREE from 'three';
import { evaluateGeoHandleToSplats, GEO_HANDLE_LIBRARY } from './geosplat.js';
import { MushHeadBrain } from './mush-brain-splats.js';

export class MushCompanion {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'MushCompanion';
    this.group.position.set(-1.15, 0.02, 2.55);

    this.mode = 'idle'; // 'follow' | 'idle' | 'wander' | 'look' | 'sleep' | 'activity'
    this.modeTimer = 0;
    this.wanderTarget = null;
    this.activityWaypoints = [];
    this.activityLook = null;
    this.pathBuilder = null;
    this._stuckTimer = 0;
    this._lastProgressPos = new THREE.Vector3(-1.15, 0.02, 2.55);
    this._evadeTimer = 0;
    this._evadeDir = new THREE.Vector2(0, 1);
    this._avoidSide = 0;
    this._waypointElapsed = 0;
    this.currentYaw = 0;
    this.hopPhase = 0;
    this.celebrateTimer = 0;
    this.greetTimer = 0;
    this.isSleeping = false;
    this.haloPlayTimer = 0;
    this.eurekaTimer = 0;
    this.brainViewEnabled = false;
    this.brainReveal = 0;
    this.speed = 5.6;

    this.splatParams = {
      density: 1850,
      splatSize: 0.068,
      sizeJitter: 0.22,
      fuzz: 0.005,
      inkEdge: 0.34,
      renderMode: 'splats',
    };

    this.avatarPivot = new THREE.Group();
    // Canonical 1:1 proportion from castbo_mush.py (~1.18m next to Mook's ~2.0m)
    this.avatarPivot.scale.setScalar(1.0);
    this.splatObj = evaluateGeoHandleToSplats(GEO_HANDLE_LIBRARY.mush, this.splatParams);
    this.avatarPivot.add(this.splatObj.pointsMesh);
    this.avatarPivot.add(this.splatObj.handleOverlay);

    // Living 3D GEO_SPLAT Mycelial Brain physically mounted INSIDE Mush's mushroom cap!
    this.headBrain = new MushHeadBrain();
    this.avatarPivot.add(this.headBrain.group);

    this.group.add(this.avatarPivot);
  }

  setBrainView(enabled) {
    this.brainViewEnabled = Boolean(enabled);
  }

  triggerEureka(duration = 2.4) {
    this.eurekaTimer = Math.max(this.eurekaTimer, duration);
  }

  startHaloPlay(duration = 1.6) {
    this.haloPlayTimer = Math.max(this.haloPlayTimer, duration);
    this.headBrain?.fireNode('mush-halo', 1.25);
  }

  getHeadWorldPosition(out = new THREE.Vector3()) {
    this.group.updateMatrixWorld(true);
    if (this.headBrain?.group) {
      return this.headBrain.group.getWorldPosition(out);
    }
    return out.set(this.group.position.x, this.group.position.y + 0.86, this.group.position.z);
  }

  setSplatParams(params, rebuild = false) {
    this.splatParams = { ...this.splatParams, ...params };
    if (rebuild) {
      this.avatarPivot.remove(this.splatObj.pointsMesh);
      this.avatarPivot.remove(this.splatObj.handleOverlay);
      this.splatObj.geometry.dispose();
      this.splatObj.material.dispose();
      this.splatObj = evaluateGeoHandleToSplats(GEO_HANDLE_LIBRARY.mush, this.splatParams);
      this.avatarPivot.add(this.splatObj.pointsMesh);
      this.avatarPivot.add(this.splatObj.handleOverlay);
    }
    const u = this.splatObj.material.uniforms;
    u.uSplatSize.value = this.splatParams.splatSize;
    u.uFuzz.value = this.splatParams.fuzz;
    u.uInkEdge.value = this.splatParams.inkEdge;
    this.splatObj.pointsMesh.visible = this.splatParams.renderMode !== 'handles';
    this.splatObj.handleOverlay.visible = this.splatParams.renderMode !== 'splats';
  }

  _setMode(next) {
    this.mode = next;
    this.modeTimer = 0;
  }

  /**
   * Gives Mush independent agency to hop anywhere (HALO table, Workshop, Cozy Cabin, etc.).
   */
  goTo(targetPos, lookAtPos = null, holdMode = 'activity') {
    const pos = this.group.position;
    if (this.pathBuilder) {
      const built = this.pathBuilder(pos.x, pos.z, targetPos.x, targetPos.z, 0.02);
      this.activityWaypoints = built.map((v) => ({ x: v.x, z: v.z }));
    } else {
      const inCabinNow = pos.z < -7.6;
      const goingToCabin = targetPos.z < -7.6;

      this.activityWaypoints = [];
      if (inCabinNow && !goingToCabin) {
        this.activityWaypoints.push({ x: -24.8, z: -21.5 });
        this.activityWaypoints.push({ x: -23.2, z: -14.5 });
        this.activityWaypoints.push({ x: -21.5, z: -7.5 });
        this.activityWaypoints.push({ x: -18.0, z: 1.2 });
        if (Math.abs(-18.0 - targetPos.x) >= 8.5) {
          this.activityWaypoints.push({ x: targetPos.x, z: 1.2 });
        }
      } else if (!inCabinNow && goingToCabin) {
        if (pos.x > -9.2) {
          this.activityWaypoints.push({ x: pos.x, z: 1.2 });
          this.activityWaypoints.push({ x: -18.0, z: 1.2 });
        }
        this.activityWaypoints.push({ x: -21.5, z: -4.5 });
        this.activityWaypoints.push({ x: -21.5, z: -9.2 });
        this.activityWaypoints.push({ x: -23.2, z: -14.5 });
        this.activityWaypoints.push({ x: -24.8, z: -21.5 });
      } else if (!inCabinNow && !goingToCabin && Math.abs(pos.x - targetPos.x) >= 8.5) {
        this.activityWaypoints.push({ x: pos.x, z: 1.2 });
        this.activityWaypoints.push({ x: targetPos.x, z: 1.2 });
      }
      this.activityWaypoints.push({ x: targetPos.x, z: targetPos.z });
    }
    this._stuckTimer = 0;
    this._waypointElapsed = 0;
    this._evadeTimer = 0;
    this._avoidSide = 0;
    this._lastProgressPos.copy(pos);
    this.activityLook = lookAtPos ? lookAtPos.clone() : null;
    this._setMode(holdMode);
  }

  celebrate(duration = 1.2) {
    this.celebrateTimer = duration;
  }

  greetVisitor(duration = 1.25) {
    this.greetTimer = Math.max(this.greetTimer, duration);
    this.headBrain?.fireNode?.('mush-banter', 1.15);
  }

  setSleeping(sleeping, { nookPos = null, wakePos = null } = {}) {
    this.isSleeping = Boolean(sleeping);
    this.headBrain?.setSleeping?.(this.isSleeping);
    if (this.isSleeping) {
      this.activityWaypoints = [];
      this._setMode('sleep');
      if (nookPos) {
        this.group.position.set(nookPos.x, nookPos.y, nookPos.z);
      }
    } else {
      if (wakePos) {
        this.group.position.set(wakePos.x, 0.02, wakePos.z);
      } else {
        this.group.position.y = 0.02;
      }
      this._setMode('idle');
      this.greetVisitor(1.1);
    }
  }

  _stepToward(targetX, targetZ, dt, moveResolver = null, mookPos = null, visionSteer = null) {
    const pos = this.group.position;
    // Corridor archway routing if crossing between galleries (x = -9, +9, +27, -27)
    const sameRoom = Math.abs(pos.x - targetX) < 8.5;
    let gx = targetX;
    let gz = targetZ;
    if (!sameRoom && Math.abs(pos.z - 0.8) > 0.7) {
      gx = pos.x;
      gz = 0.8;
    } else if (!sameRoom) {
      gz = 0.8;
    }

    const dx = gx - pos.x;
    const dz = gz - pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.22) return false;

    let dirX = dx / dist;
    let dirZ = dz / dist;
    if (visionSteer) {
      const s = visionSteer(pos.x, pos.z, gx, gz, mookPos, 0, 0.42);
      if (s && (s.dirX !== 0 || s.dirZ !== 0)) {
        dirX = s.dirX;
        dirZ = s.dirZ;
      }
    }

    const step = Math.min(dist, this.speed * dt);
    const propX = pos.x + dirX * step;
    const propZ = pos.z + dirZ * step;
    if (moveResolver) {
      const res = moveResolver(pos.x, pos.z, propX, propZ, 0.42, mookPos);
      pos.x = res.x;
      pos.z = res.z;
    } else {
      pos.x = propX;
      pos.z = propZ;
    }

    const desiredYaw = Math.atan2(dirX, dirZ);
    let diff = desiredYaw - this.currentYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.currentYaw += diff * Math.min(1, dt * 7.0);
    return true;
  }

  update(dt, elapsedTime, mook, moveResolver = null, visionSteer = null, studioPose = null) {
    this.modeTimer += dt;
    const mp = mook.group.position;
    const pos = this.group.position;
    const distToMook = Math.hypot(mp.x - pos.x, mp.z - pos.z);

    let moving = false;

    if (this.isSleeping) {
      // Curled up peacefully on Mush's mushroom nook cushion — slow cozy breathing!
      this.mode = 'sleep';
    } else if (this.mode === 'activity') {
      if (this.activityWaypoints.length > 0) {
        const wp = this.activityWaypoints[0];
        const dx = wp.x - pos.x;
        const dz = wp.z - pos.z;
        const dist = Math.hypot(dx, dz);
        const isFinal = this.activityWaypoints.length === 1;
        const arriveR = isFinal ? 0.36 : 0.68;
        this._waypointElapsed += dt;
        if (dist < arriveR || (this._waypointElapsed > 6.5 && dist < 1.8)) {
          this.activityWaypoints.shift();
          this._stuckTimer = 0;
          this._waypointElapsed = 0;
          this._evadeTimer = 0;
          this._avoidSide = 0;
          this._lastProgressPos.copy(pos);
        } else {
          moving = true;
          let dirX = dx / dist;
          let dirZ = dz / dist;
          if (this._evadeTimer > 0) {
            this._evadeTimer = Math.max(0, this._evadeTimer - dt);
            dirX = this._evadeDir.x;
            dirZ = this._evadeDir.y;
          } else if (visionSteer) {
            const s = visionSteer(pos.x, pos.z, wp.x, wp.z, mp, this._avoidSide, 0.42);
            if (s && (s.dirX !== 0 || s.dirZ !== 0)) {
              dirX = s.dirX;
              dirZ = s.dirZ;
              if (s.chosenSide !== 0) this._avoidSide = s.chosenSide;
            }
          }
          const step = Math.min(dist, this.speed * dt);
          const propX = pos.x + dirX * step;
          const propZ = pos.z + dirZ * step;
          if (moveResolver) {
            const res = moveResolver(pos.x, pos.z, propX, propZ, 0.42, mp);
            pos.x = res.x;
            pos.z = res.z;
          } else {
            pos.x = propX;
            pos.z = propZ;
          }

          // Anti-stuck side-step so Mush never gets wedged on a pedestal or archway
          this._stuckTimer += dt;
          if (this._stuckTimer >= 0.5) {
            const moved = Math.hypot(pos.x - this._lastProgressPos.x, pos.z - this._lastProgressPos.z);
            this._lastProgressPos.copy(pos);
            this._stuckTimer = 0;
            if (moved < 0.1) {
              this._avoidSide = this._avoidSide === 0 ? 1 : -this._avoidSide;
              const goalAngle = Math.atan2(dx, dz);
              const evadeAngle = goalAngle + this._avoidSide * 1.48;
              this._evadeDir.set(Math.sin(evadeAngle), Math.cos(evadeAngle));
              this._evadeTimer = 0.65;
              if (this._waypointElapsed > 5.5) {
                this.activityWaypoints.shift();
                this._waypointElapsed = 0;
              }
            }
          }

          const desiredYaw = Math.atan2(dirX, dirZ);
          let diff = desiredYaw - this.currentYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.currentYaw += diff * Math.min(1, dt * 7.5);
        }
        // Reset arrival hold timer while still en route so Mush never drops out of 'activity' mid-walk!
        this.modeTimer = 0;
      } else {
        if (this.activityLook) {
          const desiredYaw = Math.atan2(this.activityLook.x - pos.x, this.activityLook.z - pos.z);
          let diff = desiredYaw - this.currentYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          this.currentYaw += diff * Math.min(1, dt * 5.0);
        }
        if (this.modeTimer > 14.0) {
          this._setMode(pos.z < -22.5 ? 'sleep' : 'idle');
        }
      }
    } else {
      // Companion state machine with collision-safe free roaming
      if (distToMook > 7.5 && this.mode !== 'follow' && pos.z > -7.2 && mp.z > -7.2) {
        this._setMode('follow');
      }

      if (this.mode === 'follow') {
        const goalX = mp.x - 1.15;
        const goalZ = mp.z + 0.55;
        moving = this._stepToward(goalX, goalZ, dt, moveResolver, mp, visionSteer);
        if (distToMook < 1.95 && this.modeTimer > 0.8) {
          this._setMode('idle');
        }
      } else if (this.mode === 'idle') {
        if (distToMook > 4.6 && pos.z > -7.2 && mp.z > -7.2) {
          this._setMode('follow');
        } else if (this.modeTimer > 4.0) {
          const angle = (elapsedTime * 1.9) % (Math.PI * 2);
          const insideCabin = pos.z < -22.5 && pos.x < -21.5;
          const wx = insideCabin
            ? Math.max(-29.2, Math.min(-23.8, pos.x + Math.cos(angle) * 1.6))
            : Math.max(-34, Math.min(40, pos.x + Math.cos(angle) * 3.4));
          const wz = insideCabin
            ? Math.max(-30.1, Math.min(-25.4, pos.z + Math.sin(angle) * 1.3))
            : pos.z < -7.6
              ? Math.max(-25.5, Math.min(-10.5, pos.z + Math.sin(angle) * 1.8))
              : Math.max(-5.2, Math.min(5.2, pos.z + Math.sin(angle) * 2.6));
          this.wanderTarget = { x: wx, z: wz };
          this._setMode(insideCabin && Math.random() < 0.45 ? 'sleep' : 'wander');
        }
        const desiredYaw = Math.atan2(mp.x - pos.x, mp.z - pos.z);
        let diff = desiredYaw - this.currentYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.currentYaw += diff * Math.min(1, dt * 4.0);
      } else if (this.mode === 'wander') {
        if (this.wanderTarget) {
          moving = this._stepToward(this.wanderTarget.x, this.wanderTarget.z, dt, moveResolver, mp, visionSteer);
        }
        if (!moving || this.modeTimer > 5.5) {
          this._setMode('look');
        }
      } else if (this.mode === 'look') {
        const desiredYaw = Math.PI;
        let diff = desiredYaw - this.currentYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.currentYaw += diff * Math.min(1, dt * 3.5);

        if (this.modeTimer > 4.2) {
          this._setMode(distToMook < 4.5 ? 'sleep' : 'follow');
        }
      } else if (this.mode === 'sleep') {
        const restDur = pos.z < -22.5 ? 16.0 : 9.0;
        if (this.modeTimer > restDur) {
          this._setMode('idle');
        }
      }
    }

    // Expressive Volume-Preserving Flour-Sack Animations — driven directly by Mush's 3D Mycelial Splat Brain!
    const mMotor = this.headBrain ? this.headBrain.getBodyMotorState() : { hopEnergy: 0.4, tacticalFocus: 0.3, banterPulse: 0.2 };
    let extraYaw = 0;
    if (this.celebrateTimer > 0) {
      this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
      const t = 1 - this.celebrateTimer / 1.2;
      const jump = Math.sin(t * Math.PI);
      const sy = 1 + jump * 0.28 - (1 - jump) * 0.1;
      const sxz = 1 / Math.sqrt(Math.max(0.7, sy));
      this.avatarPivot.position.y = jump * 0.36;
      this.avatarPivot.scale.set(sxz, sy, sxz);
      this.avatarPivot.rotation.set(0, this.currentYaw + t * Math.PI * 2, Math.sin(t * Math.PI * 4) * 0.12);
    } else if (this.greetTimer > 0) {
      // Friendly double-hop welcome wiggle!
      this.greetTimer = Math.max(0, this.greetTimer - dt);
      const wave = Math.abs(Math.sin(elapsedTime * 11));
      const sy = 0.94 + wave * 0.22;
      const sxz = 1 / Math.sqrt(Math.max(0.75, sy));
      this.avatarPivot.position.y = wave * 0.22;
      this.avatarPivot.scale.set(sxz, sy, sxz);
      this.avatarPivot.rotation.set(-0.05, this.currentYaw + Math.sin(elapsedTime * 8) * 0.22, Math.sin(elapsedTime * 12) * 0.14);
    } else if (this.haloPlayTimer > 0) {
      // Tactical HALO card-slap lean driven by halo-tactician lobe!
      this.haloPlayTimer = Math.max(0, this.haloPlayTimer - dt);
      const slap = Math.sin(elapsedTime * 11) * 0.14;
      const sy = 1 + Math.abs(slap) * 0.55;
      const sxz = 1 / Math.sqrt(sy);
      this.avatarPivot.position.y = Math.max(0, slap) * 0.6;
      this.avatarPivot.scale.set(sxz, sy, sxz);
      this.avatarPivot.rotation.set(0.14 + slap, this.currentYaw, Math.cos(elapsedTime * 8) * 0.08);
    } else if (moving) {
      this.hopPhase += dt * (9.5 + mMotor.hopEnergy * 4.5);
      const rawSin = Math.sin(this.hopPhase);
      const hop = Math.max(0, rawSin) * (0.18 + mMotor.hopEnergy * 0.12);
      // Anticipation squash at ground contact, stretch at apex!
      const sy = rawSin >= 0 ? 1 + hop * 0.48 : 0.90 + (1 + rawSin) * 0.08;
      const sxz = 1 / Math.sqrt(Math.max(0.75, sy));
      this.avatarPivot.position.y = hop;
      this.avatarPivot.scale.set(sxz, sy, sxz);
      this.avatarPivot.rotation.set(0.08, this.currentYaw, Math.cos(this.hopPhase) * 0.09);
    } else if (this.mode === 'sleep') {
      const sy = 0.84 + Math.sin(elapsedTime * 1.6) * 0.03;
      const sxz = 1 / Math.sqrt(sy);
      this.avatarPivot.position.y = 0;
      this.avatarPivot.scale.set(sxz, sy, sxz);
      this.avatarPivot.rotation.set(0, this.currentYaw, 0.07);
    } else if (this.mode === 'look') {
      const sy = 1 + Math.sin(elapsedTime * 2.4) * 0.025;
      const sxz = 1 / Math.sqrt(sy);
      this.avatarPivot.position.y = 0;
      this.avatarPivot.scale.set(sxz, sy, sxz);
      this.avatarPivot.rotation.set(-0.04, this.currentYaw, Math.sin(elapsedTime * 1.5) * 0.09);
    } else {
      const sy = 1 + Math.sin(elapsedTime * (2.2 + mMotor.banterPulse * 2.4)) * (0.02 + mMotor.banterPulse * 0.025);
      const sxz = 1 / Math.sqrt(sy);
      extraYaw = Math.sin(elapsedTime * 1.1) * (0.12 + mMotor.tacticalFocus * 0.12);
      this.avatarPivot.position.y = 0;
      this.avatarPivot.scale.set(sxz, sy, sxz);
      this.avatarPivot.rotation.set(0, this.currentYaw + extraYaw, 0);
    }

    if (studioPose && !moving && !this.isSleeping) {
      const { think, lift, press, phase } = studioPose;
      const squash = 1 + lift * 0.14 - press * 0.15 - think * 0.025;
      const width = 1 / Math.sqrt(squash);
      const weight = Math.min(1, lift + press);
      this.avatarPivot.scale.x = this.avatarPivot.scale.x * (1 - weight) + width * weight;
      this.avatarPivot.scale.y = this.avatarPivot.scale.y * (1 - weight) + squash * weight;
      this.avatarPivot.scale.z = this.avatarPivot.scale.z * (1 - weight) + width * weight;
      this.avatarPivot.position.y = this.avatarPivot.position.y * (1 - weight) + lift * 0.075;
      this.avatarPivot.rotation.x += press * 0.24 - lift * 0.11;
      this.avatarPivot.rotation.z += think * 0.16;
      if (phase === 'hold') this.avatarPivot.rotation.set(0.24, studioPose.yaw, 0);
    }

    // Update Mush's 3D Mycelial Splat Brain + cap cutaway reveal!
    if (this.eurekaTimer > 0) this.eurekaTimer = Math.max(0, this.eurekaTimer - dt);
    const targetReveal = this.brainViewEnabled ? 1.0 : this.eurekaTimer > 0 ? Math.min(0.68, this.eurekaTimer * 0.45) : 0.0;
    this.brainReveal += (targetReveal - this.brainReveal) * Math.min(1, dt * 5.5);
    if (this.headBrain) {
      this.headBrain.update(dt, elapsedTime, this.brainReveal);
      if (this.splatObj) this.splatObj.brainSplatCount = this.headBrain.splatCount;
    }

    if (this.splatObj) {
      const u = this.splatObj.material.uniforms;
      u.uTime.value = elapsedTime;
      if (u.uShellCutaway) u.uShellCutaway.value = this.brainReveal;
    }
  }
}
