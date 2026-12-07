/**
 * src/geosplat.js
 * Real-time WebGL port of Mook's GEO_SPLAT pipeline (handle_solve/splat_lib.py):
 *   .geo Handle (solids + limbs) -> Geo-to-Geo Node Tree -> Splat Point Cloud (zero polygons)
 *
 * Implements:
 *  - Solids: ball (0), box (1), cyl (2), bell (3), dish/bowl (4), ring (5)
 *  - Limbs: resampled edge chains with radial distribution & round joints
 *  - Split colour (col / col2 on ux < 0) + optional denim twill fleck
 *  - Live GPU ShaderMaterial: camera-facing ink rim (ink_rim), circular splat discs,
 *    size jitter, fuzz offset, and Alien Color state tinting
 *  - Optional Handle Debug Overlay so you can inspect the source .geo handle points & edges
 */

import * as THREE from 'three';

export const SHAPE = Object.freeze({
  BALL: 0,
  BOX: 1,
  CYL: 2,
  BELL: 3,
  DISH: 4,
  RING: 5,
  PEAR: 6,
});

const RING_K = 2.4;
const BELL_TOP = 0.82;

// Exact Blender (X left, -Y forward, Z up) -> Three.js (X left, Y up, Z forward) coordinate helper
function b2t(bx, by, bz, s = 1.85) {
  return [bx * s, bz * s, -by * s];
}

function evalPearProfile(profile, yNorm) {
  // profile: [[y, rx, rz], ...] sorted ascending by y
  const y0 = profile[0][0];
  const y1 = profile[profile.length - 1][0];
  const y = y0 + (y1 - y0) * yNorm;
  for (let i = 0; i < profile.length - 1; i++) {
    const [ya, rxa, rza] = profile[i];
    const [yb, rxb, rzb] = profile[i + 1];
    if (y >= ya && y <= yb) {
      let t = (y - ya) / Math.max(1e-5, yb - ya);
      if (i >= profile.length - 4) t = t * t * (3 - 2 * t);
      return [y, rxa + (rxb - rxa) * t, rza + (rzb - rza) * t];
    }
  }
  const last = profile[profile.length - 1];
  return [last[0], last[1], last[2]];
}

// Deterministic PRNG (Mulberry32) so every .geo handle produces a reproducible splat cloud
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function solidSurfaceArea(shape, sx, sy, sz) {
  const ab = sx * sy;
  const ac = sx * sz;
  const bc = sy * sz;
  const pairs = ab + ac + bc;
  const rbar = Math.sqrt(Math.max(1e-6, ab));
  const cylSide = 4 * Math.PI * rbar * sz;
  const cylCaps = 2 * Math.PI * ab;

  switch (shape) {
    case SHAPE.BALL:
      return (4 * Math.PI / 3) * pairs;
    case SHAPE.BOX:
      return 8 * pairs;
    case SHAPE.CYL:
      return cylSide + cylCaps;
    case SHAPE.BELL:
      return cylSide * 0.925;
    case SHAPE.DISH:
      return (2 * Math.PI / 3) * pairs;
    case SHAPE.RING:
      return Math.PI * ab * (RING_K * RING_K - 1);
    default:
      return (4 * Math.PI / 3) * pairs;
  }
}

/**
 * Samples one point & surface normal on the unit shape, matching splat_lib.py Box 3.
 */
function sampleUnitSolid(shape, sx, sy, sz, rand) {
  const rx = rand() * 2 - 1;
  const ry = rand() * 2 - 1;
  const rz = rand() * 2 - 1;
  const qx = rand();
  const qy = rand();
  const qz = rand();

  const sgx = rx < 0 ? -1 : 1;
  const sgy = ry < 0 ? -1 : 1;
  const sgz = rz < 0 ? -1 : 1;
  const th = qy * Math.PI * 2;
  const cs = Math.cos(th);
  const sn = Math.sin(th);

  let ux = 0;
  let uy = 0;
  let uz = 0;
  let nx = 0;
  let ny = 1;
  let nz = 0;

  if (shape === SHAPE.BALL || shape === SHAPE.DISH) {
    const len = Math.hypot(rx, ry, rz) || 1;
    ux = rx / len;
    uy = ry / len;
    uz = rz / len;
    if (shape === SHAPE.DISH) {
      uy = -Math.abs(uy); // bowl lower half (Y-up in Three.js)
    }
    const invLen = Math.hypot(ux / Math.max(1e-4, sx), uy / Math.max(1e-4, sy), uz / Math.max(1e-4, sz)) || 1;
    nx = (ux / Math.max(1e-4, sx)) / invLen;
    ny = (uy / Math.max(1e-4, sy)) / invLen;
    nz = (uz / Math.max(1e-4, sz)) / invLen;
    if (shape === SHAPE.DISH) {
      nx = -nx;
      ny = -ny;
      nz = -nz;
    }
  } else if (shape === SHAPE.BOX) {
    const bc = sy * sz;
    const ac = sx * sz;
    const ab = sx * sy;
    const tt = qx * (bc + ac + ab);
    if (tt < bc) {
      ux = sgx;
      uy = ry;
      uz = rz;
      nx = sgx;
      ny = 0;
      nz = 0;
    } else if (tt < bc + ac) {
      ux = rx;
      uy = sgy;
      uz = rz;
      nx = 0;
      ny = sgy;
      nz = 0;
    } else {
      ux = rx;
      uy = ry;
      uz = sgz;
      nx = 0;
      ny = 0;
      nz = sgz;
    }
  } else if (shape === SHAPE.CYL) {
    // Y-up cylinder in Three.js
    const onSide = qx < (sy * 2) / (sy * 2 + Math.sqrt(Math.max(1e-6, sx * sz)));
    if (onSide) {
      ux = cs;
      uy = ry;
      uz = sn;
      nx = cs;
      ny = 0;
      nz = sn;
    } else {
      const rho = Math.sqrt(qz);
      ux = rho * cs;
      uy = sgy;
      uz = rho * sn;
      nx = 0;
      ny = sgy;
      nz = 0;
    }
  } else if (shape === SHAPE.BELL) {
    // Narrower toward the top (+Y)
    const f = 1.0 + ((ry + 1.0) * (BELL_TOP - 1.0)) * 0.5;
    ux = f * cs;
    uy = ry;
    uz = f * sn;
    nx = cs;
    ny = 0.15;
    nz = sn;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl;
    ny /= nl;
    nz /= nl;
  } else if (shape === SHAPE.RING) {
    const rr = Math.sqrt(qz * (RING_K * RING_K - 1) + 1);
    ux = rr * cs;
    uy = 0;
    uz = rr * sn;
    nx = 0;
    ny = 1;
    nz = 0;
  }

  return { ux, uy, uz, nx, ny, nz };
}

/**
 * Shared GPU ShaderMaterial for GEO_SPLAT points.
 * Evaluates camera-facing ink rim live every frame, plus fuzz displacement and circular discs.
 */
export function createGeoSplatMaterial(params) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSplatSize: { value: params.splatSize },
      uFuzz: { value: params.fuzz },
      uInkEdge: { value: params.inkEdge },
      uInkColor: { value: new THREE.Color('#1c1a21') },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uTintColor: { value: new THREE.Color('#ffffff') },
      uTintStrength: { value: 0.0 },
      uShellCutaway: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aNormal;
      attribute vec3 aColor;
      attribute float aJitter;
      attribute float aFuzzSeed;
      attribute float aNoInk;
      attribute float aIsShell;

      uniform float uSplatSize;
      uniform float uFuzz;
      uniform float uInkEdge;
      uniform vec3 uInkColor;
      uniform float uPixelRatio;
      uniform float uTime;
      uniform float uPulse;
      uniform vec3 uTintColor;
      uniform float uTintStrength;
      uniform float uShellCutaway;

      varying vec3 vColor;
      varying float vIsInk;
      varying float vDiscard;

      void main() {
        vec3 nrm = normalize(aNormal);

        // Optional breathing / audio-reactive pulse + surface fuzz along normal
        float breath = uPulse > 0.001
          ? sin(uTime * 5.0 + position.x * 6.0 + position.y * 7.0) * uPulse * 0.045
          : 0.0;
        vec3 displaced = position + nrm * (aFuzzSeed * uFuzz + breath);

        vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
        vec3 worldNormal = normalize(mat3(modelMatrix) * nrm);
        vec3 viewDir = normalize(cameraPosition - worldPos.xyz);

        // splat_lib.py ink_rim(): splats on the turning silhouette edge become dark marker ink
        float facing = abs(dot(worldNormal, viewDir));
        float frontFacing = dot(worldNormal, viewDir);
        float isInk = (aNoInk < 0.5 && facing < uInkEdge) ? 1.0 : 0.0;
        vIsInk = isInk;

        // View-dependent skull cutaway for Brain View: opens a crystal window on the front-facing
        // skull shell while preserving the iconic red/teal rim, ink outline, eyes, nose, and hair!
        float cutWindow = 0.0;
        if (uShellCutaway > 0.02 && aIsShell > 0.5) {
          float cutThreshold = mix(1.05, 0.24, uShellCutaway);
          if (frontFacing > cutThreshold) {
            // Keep sparse gossamer stipple near the rim edge so the cranium feels sculptural
            float edgeBand = smoothstep(cutThreshold, cutThreshold + 0.16, frontFacing);
            if (edgeBand > 0.32 || fract(aFuzzSeed * 17.31 + position.y * 19.7) < edgeBand * 0.92) {
              cutWindow = 1.0;
            }
          }
        }
        vDiscard = cutWindow;

        vec3 baseCol = mix(aColor, uTintColor, uTintStrength);

        // Tactile handle_solve matte-paint / felt shading: warm key + soft sky fill + micro stipple grain
        vec3 keyDir = normalize(vec3(0.45, 0.72, 0.52));
        float keyDiff = clamp(dot(worldNormal, keyDir), 0.0, 1.0);
        float hemi = clamp(worldNormal.y * 0.5 + 0.5, 0.0, 1.0);
        float shade = 0.68 + 0.24 * keyDiff + 0.14 * hemi;
        // Subtle per-splat tonal stipple (matches handle_solve Cycles painterly nap)
        float grain = 1.0 + aFuzzSeed * 0.055;
        vec3 litCol = min(baseCol * shade * grain, vec3(1.0));

        vColor = mix(litCol, uInkColor, isInk);

        vec4 mvPosition = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPosition;

        float dist = max(0.45, -mvPosition.z);
        float inkBoost = isInk > 0.5 ? 1.18 : 1.0;
        float shellScale = (uShellCutaway > 0.02 && aIsShell > 0.5 && frontFacing > 0.15)
          ? mix(1.0, 0.72, uShellCutaway)
          : 1.0;
        gl_PointSize = cutWindow > 0.5
          ? 0.0
          : clamp((uSplatSize * aJitter * inkBoost * shellScale * uPixelRatio * 560.0) / dist, 1.8, 28.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vIsInk;
      varying float vDiscard;

      void main() {
        if (vDiscard > 0.5) discard;
        vec2 cxy = 2.0 * gl_PointCoord - 1.0;
        float r2 = dot(cxy, cxy);
        if (r2 > 1.0) discard;
        // Subtle tactile shading across each splat disc so overlapping splats feel like felt/clay dabbing
        float dab = vIsInk > 0.5 ? 1.0 : (1.0 - r2 * 0.06);
        gl_FragColor = vec4(vColor * dab, 1.0);
      }
    `,
    transparent: false,
    depthWrite: true,
  });
}

/**
 * Evaluates a .geo Handle document through the GEO_SPLAT node tree:
 *   Handle -> { pointsMesh, handleOverlay, stats }
 */
export function evaluateGeoHandleToSplats(handleDoc, params) {
  const rand = mulberry32(handleDoc.seed || 1337);
  const density = params.density ?? 1600;
  const sizeJitter = params.sizeJitter ?? 0.25;

  const positions = [];
  const normals = [];
  const colors = [];
  const jitters = [];
  const fuzzSeeds = [];
  const noInks = [];
  const isShells = [];

  const tmpColA = new THREE.Color();
  const tmpColB = new THREE.Color();
  const quat = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const vPos = new THREE.Vector3();
  const vNrm = new THREE.Vector3();
  const zAxis = new THREE.Vector3(0, 0, 1);
  const dirVec = new THREE.Vector3();

  // --- 1. SOLIDS ---
  const solids = handleDoc.solids || [];
  for (const s of solids) {
    const [px, py, pz] = s.pos || [0, 0, 0];
    const [sx, sy, sz] = s.size || [0.25, 0.25, 0.25];
    if (s.dir) {
      dirVec.set(s.dir[0], s.dir[1], s.dir[2]).normalize();
      quat.setFromUnitVectors(zAxis, dirVec);
    } else {
      const [rx, ry, rz] = s.rot || [0, 0, 0];
      euler.set(rx, ry, rz);
      quat.setFromEuler(euler);
    }

    const shape = s.shape ?? SHAPE.BALL;
    const fine = s.fine ?? 1.0;
    const sizeScale = s.splatScale ?? 1.0;
    const noInk = s.noink ? 1.0 : 0.0;
    const isShell = s.shell ? 1.0 : 0.0;
    const denim = s.denim ? 1.0 : 0.0;

    tmpColA.set(s.col || '#00FFFF');
    tmpColB.set(s.col2 || s.col || '#00FFFF');

    if (shape === SHAPE.PEAR && s.profile) {
      const prof = s.profile;
      const yMin = prof[0][0];
      const yMax = prof[prof.length - 1][0];
      const hSpan = Math.max(0.05, yMax - yMin);
      const maxR = prof.reduce((m, p) => Math.max(m, p[1], p[2]), 0.1);
      const area = Math.PI * 2 * maxR * 0.72 * hSpan;
      const count = Math.max(120, Math.min(6000, Math.round(area * density * fine)));

      for (let i = 0; i < count; i++) {
        // Weighted toward wider regions so coverage is even
        const yNorm = rand();
        const [yy, rx, rz] = evalPearProfile(prof, yNorm);
        if (rx < 0.005) continue;
        const th = rand() * Math.PI * 2;
        const cs = Math.cos(th);
        const sn = Math.sin(th);
        const lx = rx * cs;
        const lz = rz * sn;
        // Approximate outward normal via finite difference
        const [, rx2] = evalPearProfile(prof, Math.min(1, yNorm + 0.02));
        const slope = (rx - rx2) / Math.max(0.005, hSpan * 0.02);
        vNrm.set(cs / Math.max(0.01, rx), slope, sn / Math.max(0.01, rz)).normalize().applyQuaternion(quat);
        vPos.set(lx, yy, lz).applyQuaternion(quat);

        positions.push(px + vPos.x, py + vPos.y, pz + vPos.z);
        normals.push(vNrm.x, vNrm.y, vNrm.z);

        const c = lx < 0 ? tmpColA : tmpColB;
        colors.push(c.r, c.g, c.b);
        jitters.push(((1 - sizeJitter + rand() * sizeJitter) / Math.sqrt(Math.max(0.3, fine))) * sizeScale);
        fuzzSeeds.push(rand() * 2 - 1);
        noInks.push(noInk);
        isShells.push(isShell);
      }
      continue;
    }

    const area = solidSurfaceArea(shape, sx, sy, sz);
    const count = Math.max(48, Math.min(5500, Math.round(area * density * fine)));
    const cutout = s.cutout || null;
    let cutDir = null;
    if (cutout) {
      cutDir = new THREE.Vector3(cutout.dir[0], cutout.dir[1], cutout.dir[2]).normalize();
    }

    for (let i = 0; i < count; i++) {
      const { ux, uy, uz, nx, ny, nz } = sampleUnitSolid(shape, sx, sy, sz, rand);

      // Optional window cutout (e.g. Mush's white pressure-suit hood open around his face)
      if (cutout) {
        const dotCut = ux * cutDir.x + uy * cutDir.y + uz * cutDir.z;
        if (dotCut > cutout.cosAngle || (cutout.minY !== undefined && uy < cutout.minY)) {
          continue;
        }
      }

      vPos.set(ux * sx, uy * sy, uz * sz).applyQuaternion(quat);
      vNrm.set(nx, ny, nz).applyQuaternion(quat).normalize();

      positions.push(px + vPos.x, py + vPos.y, pz + vPos.z);
      normals.push(vNrm.x, vNrm.y, vNrm.z);

      // Split colour across X half (splat_lib.py Box 4)
      const c = ux < 0 ? tmpColA : tmpColB;
      let r = c.r;
      let g = c.g;
      let b = c.b;
      if (denim > 0.5) {
        const fleck = rand() < 0.35 ? 0.22 : 0.04;
        r = r * (1 - fleck) + fleck;
        g = g * (1 - fleck) + fleck;
        b = b * (1 - fleck) + fleck;
      }
      colors.push(r, g, b);
      jitters.push(((1 - sizeJitter + rand() * sizeJitter) / Math.sqrt(Math.max(0.3, fine))) * sizeScale);
      fuzzSeeds.push(rand() * 2 - 1);
      noInks.push(noInk);
      isShells.push(isShell);
    }
  }

  // --- 2. LIMBS (handle edges -> resampled curve -> points around thickness, supports tapered rads & closed loops) ---
  const limbs = handleDoc.limbs || [];
  const stepLen = 1 / Math.sqrt(Math.max(120, density * 1.5));
  const upVec = new THREE.Vector3(0, 1, 0);
  const altVec = new THREE.Vector3(1, 0, 0);

  for (const limb of limbs) {
    const pts = (limb.points || [limb.from, limb.mid, limb.to].filter(Boolean)).map(
      (p) => new THREE.Vector3(p[0], p[1], p[2])
    );
    if (pts.length < 2) continue;

    const closed = Boolean(limb.closed);
    const curve =
      pts.length >= 3
        ? new THREE.CatmullRomCurve3(pts, closed)
        : new THREE.LineCurve3(pts[0], pts[1]);

    const len = curve.getLength();
    const steps = Math.max(8, Math.min(110, Math.ceil(len / Math.max(0.012, stepLen))));
    const baseRad = limb.rad ?? 0.045;
    const rads = Array.isArray(limb.rads) && limb.rads.length >= 2 ? limb.rads : null;
    const fine = limb.fine ?? 1.0;
    const sizeScale = limb.splatScale ?? 1.0;

    tmpColA.set(limb.col || '#00FFFF');
    tmpColB.set(limb.col2 || limb.col || '#00FFFF');
    const noInk = limb.noink ? 1.0 : 0.0;
    const denim = limb.denim ? 1.0 : 0.0;

    for (let sIdx = 0; sIdx <= steps; sIdx++) {
      const t = sIdx / steps;
      let rad = baseRad;
      if (rads) {
        const ft = t * (rads.length - 1);
        const idx = Math.min(rads.length - 2, Math.floor(ft));
        const frac = ft - idx;
        rad = rads[idx] + (rads[idx + 1] - rads[idx]) * frac;
      }
      const ringCount = Math.max(6, Math.min(36, Math.round(2 * Math.PI * rad * stepLen * density * fine * 2.1)));
      const center = curve.getPoint(t);
      const tangent = curve.getTangent(t).normalize();
      const ref = Math.abs(tangent.dot(upVec)) > 0.92 ? altVec : upVec;
      const normal = new THREE.Vector3().crossVectors(tangent, ref).normalize();
      const binormal = new THREE.Vector3().crossVectors(tangent, normal).normalize();

      for (let k = 0; k < ringCount; k++) {
        const ang = rand() * Math.PI * 2;
        const slide = (rand() - 0.5) * stepLen;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);

        const rdx = normal.x * cs + binormal.x * sn;
        const rdy = normal.y * cs + binormal.y * sn;
        const rdz = normal.z * cs + binormal.z * sn;

        positions.push(
          center.x + rdx * rad + tangent.x * slide,
          center.y + rdy * rad + tangent.y * slide,
          center.z + rdz * rad + tangent.z * slide
        );
        normals.push(rdx, rdy, rdz);

        let r = tmpColA.r;
        let g = tmpColA.g;
        let b = tmpColA.b;
        if (denim > 0.5) {
          const twill = Math.sin(ang * 24 + t * len * 120);
          const fleck = twill < 0 ? 0.25 : 0.05;
          r = r * (1 - fleck) + fleck;
          g = g * (1 - fleck) + fleck;
          b = b * (1 - fleck) + fleck;
        }
        colors.push(r, g, b);
        jitters.push((1 - sizeJitter + rand() * sizeJitter) * sizeScale);
        fuzzSeeds.push(rand() * 2 - 1);
        noInks.push(noInk);
        isShells.push(0.0);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('aNormal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('aJitter', new THREE.Float32BufferAttribute(jitters, 1));
  geometry.setAttribute('aFuzzSeed', new THREE.Float32BufferAttribute(fuzzSeeds, 1));
  geometry.setAttribute('aNoInk', new THREE.Float32BufferAttribute(noInks, 1));
  geometry.setAttribute('aIsShell', new THREE.Float32BufferAttribute(isShells, 1));
  geometry.computeBoundingSphere();

  const material = createGeoSplatMaterial(params);
  const pointsMesh = new THREE.Points(geometry, material);
  pointsMesh.name = `GeoSplat_${handleDoc.id}`;

  // --- 3. HANDLE DEBUG OVERLAY (shows the source .geo handle nodes & limb edges) ---
  const handleOverlay = new THREE.Group();
  handleOverlay.name = `GeoHandle_${handleDoc.id}`;
  handleOverlay.visible = params.renderMode !== 'splats';

  const nodeGeo = new THREE.OctahedronGeometry(0.045, 0);
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, wireframe: true });

  for (const s of solids) {
    const [px, py, pz] = s.pos || [0, 0, 0];
    const marker = new THREE.Mesh(nodeGeo, nodeMat);
    marker.position.set(px, py, pz);
    handleOverlay.add(marker);
  }

  const edgeMat = new THREE.LineBasicMaterial({ color: 0xffff00 });
  for (const limb of limbs) {
    const pts = (limb.points || [limb.from, limb.mid, limb.to].filter(Boolean)).map(
      (p) => new THREE.Vector3(p[0], p[1], p[2])
    );
    if (pts.length >= 2) {
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      handleOverlay.add(new THREE.Line(lineGeo, edgeMat));
    }
  }

  return {
    pointsMesh,
    material,
    geometry,
    handleOverlay,
    splatCount: positions.length / 3,
    handleCount: solids.length + limbs.length,
  };
}

/**
 * Builds canonical Mook (castbo_mook.py M2 + mook_m2_sheet.png) split into articulated
 * anatomical parts (head, torso, armR, armL, legR, legL), each in LOCAL pivot coordinates
 * so Mook's arms, legs, torso, and head animate with real joint rotations!
 */
export function buildRiggedMookParts() {
  const S = 1.85;
  const RED = '#c93c45';
  const TEAL = '#2f9fbc';
  const HOODIE_RED = '#df8e96';
  const HOODIE_TEAL = '#8ccad9';
  const INK = '#1c1a21';
  const CREAM = '#fdfcf5';
  const YEL = '#e8c531';
  const GREY = '#8d9ba0';
  const ZIP = '#6e472b';

  // Local coordinate helper relative to a Blender-space joint pivot (px, py, pz)
  const rel = (bx, by, bz, pivot) => b2t(bx - pivot[0], by - pivot[1], bz - pivot[2], S);

  // Anatomical joint pivots (in Blender meters, then converted to Three.js via b2t)
  const PIVOTS = {
    torso: [0, 0, 0.43],        // hips/waist pivot (Three y = 0.795)
    head: [0, 0, 0.80],         // neck pivot (Three y = 1.48)
    armR: [-0.152, 0.0, 0.742], // right shoulder pivot
    armL: [0.152, 0.0, 0.742],  // left shoulder pivot
    legR: [-0.05, 0.0, 0.43],   // right hip pivot
    legL: [0.05, 0.0, 0.43],    // left hip pivot
  };

  // --- 1. HEAD (relative to neck pivot) ---
  const headSolids = [];
  const headLimbs = [];
  const hc = [0, 0, 0.945];
  const r = 0.142;
  headSolids.push({
    pos: rel(0, 0, 0.945, PIVOTS.head),
    size: [r * S, r * S, r * S],
    shape: SHAPE.BALL,
    col: RED,
    col2: TEAL,
    fine: 1.8,
    shell: true,
  });

  const eyeK = (r / 0.15) * 1.12;
  for (const s of [-1, 1]) {
    const ex = s * 0.060;
    const ez = 0.024;
    const ey = -Math.sqrt(Math.max(1e-6, r * r - ex * ex - ez * ez));
    const nx = ex / r;
    const ny = ey / r;
    const nz = ez / r;
    const dir = [nx, nz, -ny];
    const at = (off) => rel(hc[0] + nx * (r + off), hc[1] + ny * (r + off), hc[2] + nz * (r + off), PIVOTS.head);
    headSolids.push(
      { pos: at(0.0025), size: [0.047 * eyeK * S, 0.047 * eyeK * S, 0.007], dir, shape: SHAPE.BALL, col: INK, col2: INK, noink: true, fine: 2.2 },
      { pos: at(0.005), size: [0.040 * eyeK * S, 0.040 * eyeK * S, 0.018], dir, shape: SHAPE.BALL, col: CREAM, col2: CREAM, noink: true, fine: 2.4 },
      { pos: at(0.015), size: [0.013 * eyeK * S, 0.013 * eyeK * S, 0.010], dir, shape: SHAPE.BALL, col: INK, col2: INK, noink: true, fine: 2.4 }
    );
  }
  headLimbs.push({
    points: [
      rel(-0.004, -r + 0.014, hc[2] - 0.008, PIVOTS.head),
      rel(-0.005, -r - 0.014, hc[2] - 0.020, PIVOTS.head),
      rel(-0.006, -r - 0.036, hc[2] - 0.036, PIVOTS.head),
    ],
    rads: [0.020 * S, 0.0115 * S, 0.0042 * S],
    col: RED,
    fine: 1.8,
  });
  const mnLen = Math.hypot(-0.07, -0.86, -0.5);
  const mnx = -0.07 / mnLen;
  const mny = -0.86 / mnLen;
  const mnz = -0.5 / mnLen;
  headSolids.push({
    pos: rel(hc[0] + mnx * (r + 0.002), hc[1] + mny * (r + 0.002), hc[2] + mnz * (r + 0.002), PIVOTS.head),
    size: [0.015 * S, 0.009 * S, 0.009],
    dir: [mnx, mnz, -mny],
    shape: SHAPE.BALL,
    col: INK,
    col2: INK,
    noink: true,
    fine: 2.2,
  });
  for (let i = 0; i < 3; i++) {
    const x = i * 0.02;
    headLimbs.push({
      points: [
        rel(x, -0.02, hc[2] + r - 0.008, PIVOTS.head),
        rel(x + 0.006, -0.02, hc[2] + r + 0.028, PIVOTS.head),
        rel(x + 0.02, -0.02, hc[2] + r + 0.052, PIVOTS.head),
      ],
      rads: [0.0048 * S, 0.0045 * S, 0.0038 * S],
      col: INK,
      noink: true,
      fine: 1.6,
    });
  }

  // --- 2. TORSO (hoodie, collar, hood, tee V-neck, pocket, zip, drawstrings, hips) ---
  const torsoSolids = [
    { pos: rel(0, 0.018, 0.795, PIVOTS.torso), size: [0.148 * S, 0.048 * S, 0.118 * S], shape: SHAPE.BALL, col: HOODIE_TEAL, col2: HOODIE_RED, fine: 1.4 },
    { pos: rel(0, 0.125, 0.775, PIVOTS.torso), size: [0.125 * S, 0.092 * S, 0.105 * S], shape: SHAPE.BALL, col: HOODIE_TEAL, col2: HOODIE_RED, fine: 1.4 },
    { pos: rel(0, -0.075, 0.725, PIVOTS.torso), size: [0.046 * S, 0.062 * S, 0.026 * S], shape: SHAPE.BALL, col: CREAM, col2: CREAM, noink: true, fine: 1.8 },
    { pos: rel(0, 0, 0.60, PIVOTS.torso), size: [0.132 * S, 0.190 * S, 0.092 * S], shape: SHAPE.BELL, col: HOODIE_RED, col2: HOODIE_TEAL, fine: 1.7 },
    { pos: rel(-0.046, -0.091, 0.515, PIVOTS.torso), size: [0.044 * S, 0.056 * S, 0.014 * S], shape: SHAPE.BOX, col: HOODIE_TEAL, col2: HOODIE_TEAL, fine: 1.5 },
    { pos: rel(0.046, -0.091, 0.515, PIVOTS.torso), size: [0.044 * S, 0.056 * S, 0.014 * S], shape: SHAPE.BOX, col: HOODIE_RED, col2: HOODIE_RED, fine: 1.5 },
    { pos: rel(-0.044, -0.098, 0.658, PIVOTS.torso), size: [0.012 * S, 0.012 * S, 0.012 * S], shape: SHAPE.BALL, col: YEL, col2: YEL, noink: true, fine: 2.0 },
    { pos: rel(0.044, -0.098, 0.658, PIVOTS.torso), size: [0.012 * S, 0.012 * S, 0.012 * S], shape: SHAPE.BALL, col: YEL, col2: YEL, noink: true, fine: 2.0 },
    { pos: rel(0, 0, 0.43, PIVOTS.torso), size: [0.085 * S, 0.040 * S, 0.068 * S], shape: SHAPE.BALL, col: GREY, col2: GREY, denim: 1, fine: 1.3 },
  ];
  const torsoLimbs = [
    { points: [rel(0, -0.088, 0.70, PIVOTS.torso), rel(0, -0.098, 0.425, PIVOTS.torso)], rad: 0.0045 * S, col: ZIP, noink: true, fine: 1.5 },
    { points: [rel(-0.040, -0.082, 0.775, PIVOTS.torso), rel(-0.044, -0.094, 0.675, PIVOTS.torso)], rad: 0.0038 * S, col: INK, noink: true, fine: 1.4 },
    { points: [rel(0.040, -0.082, 0.775, PIVOTS.torso), rel(0.044, -0.094, 0.675, PIVOTS.torso)], rad: 0.0038 * S, col: INK, noink: true, fine: 1.4 },
  ];

  // --- 3. ARMS (each relative to its shoulder pivot, including sleeve, cuff, palm & M2 fingers!) ---
  const buildArm = (s, pivot) => {
    const sleeveCol = s < 0 ? TEAL : RED;
    const skinCol = s < 0 ? RED : TEAL;
    const sho = [s * 0.152, 0.0, 0.742];
    const elb = [s * 0.172, 0.022, 0.562];
    const wri = [s * 0.166, -0.005, 0.397];
    const solids = [
      { pos: rel(wri[0], wri[1], wri[2] - 0.036, pivot), size: [0.016 * S, 0.034 * S, 0.031 * S], shape: SHAPE.BALL, col: skinCol, col2: skinCol, fine: 1.8 },
    ];
    const limbs = [
      { points: [rel(...sho, pivot), rel(...elb, pivot), rel(wri[0], wri[1], wri[2] + 0.012, pivot)], rads: [0.041 * S, 0.036 * S, 0.029 * S], col: sleeveCol, fine: 1.5 },
      { points: [rel(wri[0], wri[1], wri[2] + 0.015, pivot), rel(wri[0], wri[1], wri[2] - 0.012, pivot)], rad: 0.032 * S, col: RED, fine: 1.6 },
    ];
    const fGap = 0.0215;
    const fRad = 0.0108 * S;
    for (let k = -1; k <= 1; k++) {
      const fy = wri[1] + k * fGap;
      limbs.push({
        points: [
          rel(wri[0], fy, wri[2] - 0.062, pivot),
          rel(wri[0] - s * 0.008, fy + k * fGap * 0.25, wri[2] - 0.105, pivot),
          rel(wri[0] - s * 0.024, fy + k * fGap * 0.5, wri[2] - 0.140, pivot),
        ],
        rads: [fRad, fRad, fRad * 0.88],
        col: skinCol,
        fine: 1.6,
      });
    }
    limbs.push({
      points: [
        rel(wri[0], wri[1] - 0.030, wri[2] - 0.024, pivot),
        rel(wri[0] - s * 0.006, wri[1] - 0.052, wri[2] - 0.052, pivot),
        rel(wri[0] - s * 0.016, wri[1] - 0.068, wri[2] - 0.072, pivot),
      ],
      rads: [fRad * 1.05, fRad, fRad * 0.88],
      col: skinCol,
      fine: 1.6,
    });
    return { id: s < 0 ? 'mook-armR' : 'mook-armL', seed: s < 0 ? 103 : 104, solids, limbs };
  };

  // --- 4. LEGS (each relative to its hip pivot, including grey denim jeans, cuff & low sneaker!) ---
  const buildLeg = (s, pivot) => {
    const shoeCol = s < 0 ? TEAL : RED;
    const solids = [
      { pos: rel(s * 0.05, 0, 0.068, pivot), size: [0.027 * S, 0.022 * S, 0.027 * S], shape: SHAPE.CYL, col: GREY, col2: GREY, denim: 1, fine: 1.5 },
      { pos: rel(s * 0.05, -0.034, 0.022, pivot), size: [0.036 * S, 0.022 * S, 0.078 * S], shape: SHAPE.BALL, col: shoeCol, col2: shoeCol, fine: 1.7 },
    ];
    const limbs = [
      {
        points: [rel(s * 0.05, 0, 0.43, pivot), rel(s * 0.05, -0.010, 0.235, pivot), rel(s * 0.05, 0, 0.045, pivot)],
        rads: [0.021 * S, 0.019 * S, 0.018 * S],
        col: GREY,
        denim: 1,
        fine: 1.6,
      },
    ];
    return { id: s < 0 ? 'mook-legR' : 'mook-legL', seed: s < 0 ? 105 : 106, solids, limbs };
  };

  return {
    pivots: {
      torso: b2t(...PIVOTS.torso, S),
      head: b2t(...PIVOTS.head, S),
      armR: b2t(...PIVOTS.armR, S),
      armL: b2t(...PIVOTS.armL, S),
      legR: b2t(...PIVOTS.legR, S),
      legL: b2t(...PIVOTS.legL, S),
    },
    parts: {
      head: { id: 'mook-head', seed: 101, solids: headSolids, limbs: headLimbs },
      torso: { id: 'mook-torso', seed: 102, solids: torsoSolids, limbs: torsoLimbs },
      armR: buildArm(-1, PIVOTS.armR),
      armL: buildArm(1, PIVOTS.armL),
      legR: buildLeg(-1, PIVOTS.legR),
      legL: buildLeg(1, PIVOTS.legL),
    },
  };
}

/**
 * Builds canonical Mook (castbo_mook.py M2 + mook_m2_sheet.png) in Three.js Y-up (+Z forward).
 * Exact dimensions scaled by S = 1.85 from Blender meters (~2.0m museum height).
 */
function buildMookHandle() {
  const S = 1.85;
  const RED = '#c93c45';
  const TEAL = '#2f9fbc';
  const HOODIE_RED = '#df8e96';
  const HOODIE_TEAL = '#8ccad9';
  const INK = '#1c1a21';
  const CREAM = '#fdfcf5';
  const YEL = '#e8c531';
  const GREY = '#8d9ba0';
  const ZIP = '#6e472b';

  const solids = [];
  const limbs = [];

  // Head (Blender head_c = (0, 0, 0.945), head_r = 0.142)
  const hc = [0, 0, 0.945];
  const r = 0.142;
  solids.push({
    pos: b2t(0, 0, 0.945, S),
    size: [r * S, r * S, r * S],
    shape: SHAPE.BALL,
    col: RED,
    col2: TEAL,
    fine: 1.8,
  });

  // Eyes (cast.py face(): eye=(0.060, 0.024), eye_k=1.12)
  const eyeK = (r / 0.15) * 1.12;
  for (const s of [-1, 1]) {
    const ex = s * 0.060;
    const ez = 0.024;
    const ey = -Math.sqrt(Math.max(1e-6, r * r - ex * ex - ez * ez));
    const nx = ex / r;
    const ny = ey / r;
    const nz = ez / r;
    const dir = [nx, nz, -ny];
    const at = (off) => b2t(hc[0] + nx * (r + off), hc[1] + ny * (r + off), hc[2] + nz * (r + off), S);

    // Dark ink eye ring
    solids.push({
      pos: at(0.0025),
      size: [0.047 * eyeK * S, 0.047 * eyeK * S, 0.007],
      dir,
      shape: SHAPE.BALL,
      col: INK,
      col2: INK,
      noink: true,
      fine: 2.2,
    });
    // Cream eye dome
    solids.push({
      pos: at(0.005),
      size: [0.040 * eyeK * S, 0.040 * eyeK * S, 0.018],
      dir,
      shape: SHAPE.BALL,
      col: CREAM,
      col2: CREAM,
      noink: true,
      fine: 2.4,
    });
    // Crisp dark pupil
    solids.push({
      pos: at(0.015),
      size: [0.013 * eyeK * S, 0.013 * eyeK * S, 0.010],
      dir,
      shape: SHAPE.BALL,
      col: INK,
      col2: INK,
      noink: true,
      fine: 2.4,
    });
  }

  // Red pointed beak nose (castbo_mook.py M2: base on center split, pointing forward & slightly down)
  limbs.push({
    points: [
      b2t(-0.004, -r + 0.014, hc[2] - 0.008, S),
      b2t(-0.005, -r - 0.014, hc[2] - 0.020, S),
      b2t(-0.006, -r - 0.036, hc[2] - 0.036, S),
    ],
    rads: [0.020 * S, 0.0115 * S, 0.0042 * S],
    col: RED,
    fine: 1.8,
  });

  // Small dark open oval mouth under nose (castbo_mook.py line 69)
  const mnLen = Math.hypot(-0.07, -0.86, -0.5);
  const mnx = -0.07 / mnLen;
  const mny = -0.86 / mnLen;
  const mnz = -0.5 / mnLen;
  solids.push({
    pos: b2t(hc[0] + mnx * (r + 0.002), hc[1] + mny * (r + 0.002), hc[2] + mnz * (r + 0.002), S),
    size: [0.015 * S, 0.009 * S, 0.009],
    dir: [mnx, mnz, -mny],
    shape: SHAPE.BALL,
    col: INK,
    col2: INK,
    noink: true,
    fine: 2.2,
  });

  // 3 curved dark ink hair strands on top of head (castbo_mook.py lines 74-77)
  for (let i = 0; i < 3; i++) {
    const x = i * 0.02;
    limbs.push({
      points: [
        b2t(x, -0.02, hc[2] + r - 0.008, S),
        b2t(x + 0.006, -0.02, hc[2] + r + 0.028, S),
        b2t(x + 0.02, -0.02, hc[2] + r + 0.052, S),
      ],
      rads: [0.0048 * S, 0.0045 * S, 0.0038 * S],
      col: INK,
      noink: true,
      fine: 1.6,
    });
  }

  // Hood collar & folded hood resting behind head (swapped HOODIE_TEAL / HOODIE_RED)
  solids.push({
    pos: b2t(0, 0.018, 0.795, S),
    size: [0.148 * S, 0.048 * S, 0.118 * S],
    shape: SHAPE.BALL,
    col: HOODIE_TEAL,
    col2: HOODIE_RED,
    fine: 1.4,
  });
  solids.push({
    pos: b2t(0, 0.125, 0.775, S),
    size: [0.125 * S, 0.092 * S, 0.105 * S],
    shape: SHAPE.BALL,
    col: HOODIE_TEAL,
    col2: HOODIE_RED,
    fine: 1.4,
  });

  // Open cream T-shirt V-neck showing at upper chest (mook_m2_sheet.png)
  solids.push({
    pos: b2t(0, -0.075, 0.725, S),
    size: [0.046 * S, 0.062 * S, 0.026 * S],
    shape: SHAPE.BALL,
    col: CREAM,
    col2: CREAM,
    noink: true,
    fine: 1.8,
  });

  // Hoodie body (bell shape, split HOODIE_RED right / HOODIE_TEAL left)
  solids.push({
    pos: b2t(0, 0, 0.60, S),
    size: [0.132 * S, 0.190 * S, 0.092 * S],
    shape: SHAPE.BELL,
    col: HOODIE_RED,
    col2: HOODIE_TEAL,
    fine: 1.7,
  });

  // Front hoodie pocket (swapped HOODIE_TEAL on -x / HOODIE_RED on +x)
  solids.push({
    pos: b2t(-0.046, -0.091, 0.515, S),
    size: [0.044 * S, 0.056 * S, 0.014 * S],
    shape: SHAPE.BOX,
    col: HOODIE_TEAL,
    col2: HOODIE_TEAL,
    fine: 1.5,
  });
  solids.push({
    pos: b2t(0.046, -0.091, 0.515, S),
    size: [0.044 * S, 0.056 * S, 0.014 * S],
    shape: SHAPE.BOX,
    col: HOODIE_RED,
    col2: HOODIE_RED,
    fine: 1.5,
  });

  // Center front zipper + black drawstrings with yellow beads
  limbs.push({
    points: [b2t(0, -0.088, 0.70, S), b2t(0, -0.098, 0.425, S)],
    rad: 0.0045 * S,
    col: ZIP,
    noink: true,
    fine: 1.5,
  });
  for (const s of [-1, 1]) {
    limbs.push({
      points: [b2t(s * 0.040, -0.082, 0.775, S), b2t(s * 0.044, -0.094, 0.675, S)],
      rad: 0.0038 * S,
      col: INK,
      noink: true,
      fine: 1.4,
    });
    solids.push({
      pos: b2t(s * 0.044, -0.098, 0.658, S),
      size: [0.012 * S, 0.012 * S, 0.012 * S],
      shape: SHAPE.BALL,
      col: YEL,
      col2: YEL,
      noink: true,
      fine: 2.0,
    });
  }

  // Hips (grey denim)
  solids.push({
    pos: b2t(0, 0, 0.43, S),
    size: [0.085 * S, 0.040 * S, 0.068 * S],
    shape: SHAPE.BALL,
    col: GREY,
    col2: GREY,
    denim: 1,
    fine: 1.3,
  });

  // Arms, ribbed cuffs, and real M2 hands (palm + 3 fanned curled fingers + thumb)
  for (const s of [-1, 1]) {
    const sleeveCol = s < 0 ? TEAL : RED;
    const skinCol = s < 0 ? RED : TEAL;
    const sho = [s * 0.152, 0.0, 0.742];
    const elb = [s * 0.172, 0.022, 0.562];
    const wri = [s * 0.166, -0.005, 0.397];

    // Sleeve
    limbs.push({
      points: [b2t(...sho, S), b2t(...elb, S), b2t(wri[0], wri[1], wri[2] + 0.012, S)],
      rads: [0.041 * S, 0.036 * S, 0.029 * S],
      col: sleeveCol,
      fine: 1.5,
    });
    // Ribbed cuff (red accent cuff per mook_m2_sheet.png)
    limbs.push({
      points: [b2t(wri[0], wri[1], wri[2] + 0.015, S), b2t(wri[0], wri[1], wri[2] - 0.012, S)],
      rad: 0.032 * S,
      col: RED,
      fine: 1.6,
    });

    // Palm (wider & longer M2 palm)
    solids.push({
      pos: b2t(wri[0], wri[1], wri[2] - 0.036, S),
      size: [0.016 * S, 0.034 * S, 0.031 * S],
      shape: SHAPE.BALL,
      col: skinCol,
      col2: skinCol,
      fine: 1.8,
    });

    // 3 fanned, slightly curled fingers + thumb (castbo_mook.py M2)
    const fGap = 0.0215;
    const fRad = 0.0108 * S;
    for (let k = -1; k <= 1; k++) {
      const fy = wri[1] + k * fGap;
      const a = [wri[0], fy, wri[2] - 0.062];
      const b = [wri[0] - s * 0.008, fy + k * fGap * 0.25, wri[2] - 0.105];
      const c = [wri[0] - s * 0.024, fy + k * fGap * 0.5, wri[2] - 0.140];
      limbs.push({
        points: [b2t(...a, S), b2t(...b, S), b2t(...c, S)],
        rads: [fRad, fRad, fRad * 0.88],
        col: skinCol,
        fine: 1.6,
      });
    }
    // Thumb pointing slightly forward
    limbs.push({
      points: [
        b2t(wri[0], wri[1] - 0.030, wri[2] - 0.024, S),
        b2t(wri[0] - s * 0.006, wri[1] - 0.052, wri[2] - 0.052, S),
        b2t(wri[0] - s * 0.016, wri[1] - 0.068, wri[2] - 0.072, S),
      ],
      rads: [fRad * 1.05, fRad, fRad * 0.88],
      col: skinCol,
      fine: 1.6,
    });
  }

  // Thin straight grey denim jeans + turned-up ankle cuffs + low round sneakers (castbo_mook.py M2)
  for (const s of [-1, 1]) {
    const shoeCol = s < 0 ? TEAL : RED;
    limbs.push({
      points: [
        b2t(s * 0.05, 0, 0.43, S),
        b2t(s * 0.05, -0.010, 0.235, S),
        b2t(s * 0.05, 0, 0.045, S),
      ],
      rads: [0.021 * S, 0.019 * S, 0.018 * S],
      col: GREY,
      denim: 1,
      fine: 1.6,
    });
    // Ankle cuff
    solids.push({
      pos: b2t(s * 0.05, 0, 0.068, S),
      size: [0.027 * S, 0.022 * S, 0.027 * S],
      shape: SHAPE.CYL,
      col: GREY,
      col2: GREY,
      denim: 1,
      fine: 1.5,
    });
    // Low round sneaker, sole flat on floor (shoe_size=(0.036, 0.078, 0.022), shoe_at=(0, -0.034, -0.023))
    solids.push({
      pos: b2t(s * 0.05, -0.034, 0.022, S),
      size: [0.036 * S, 0.022 * S, 0.078 * S],
      shape: SHAPE.BALL,
      col: shoeCol,
      col2: shoeCol,
      fine: 1.7,
    });
  }

  return { id: 'mook', seed: 101, solids, limbs };
}

/**
 * Builds canonical Mush v4 (castbo_mush.py + mush_living.py + mush_fn.py + mushtest/p1_front.png):
 *  - Blue (-x) | Pink-Red (+x) split flour-sack PEAR pressure suit
 *  - 3 yellow buttons on right front, yellow triangle pull, 5 horizontal ink lacing ticks
 *  - Bell sleeves with swapped mitts & swapped booties peeking out under the hem
 *  - Cream mushroom face ball with warm tan craters, BIG pink right eye & SMALL blue left eye,
 *    curved 'c' ink nose, small mouth
 *  - Soft white pressure-suit hood with open face window, thick white visor rim ring, & radio antenna
 * Exact scale S = 1.85 so Mush (~1.18m) stands at canonical proportion next to Mook (~2.0m).
 */
function buildMushHandle() {
  const S = 1.85;
  const MU_BLUE = '#3b79e0';
  const MU_RED = '#e8506a';
  const MU_FACE = '#f6ebcb';
  const MU_SPOT = '#d8be82';
  const MU_WHITE = '#fafafa';
  const MU_BTN = '#f2c230';
  const MU_EYE_BIG = '#f7c2cb';
  const MU_EYE_SMALL = '#bad0f4';
  const INK = '#1c1a21';

  const solids = [];
  const limbs = [];

  const RH = 0.16;
  const hc = [0, 0, 2.9 * RH]; // (0, 0, 0.464)
  const r = 0.135;

  // 1. Cream mushroom face ball (cap) — shell: true enables cap cutaway to reveal Mush's 3D Mycelial Splat Brain!
  solids.push({
    pos: b2t(hc[0], hc[1], hc[2], S),
    size: [r * S, r * S, r * S],
    shape: SHAPE.BALL,
    col: MU_FACE,
    col2: MU_FACE,
    fine: 2.0,
    shell: true,
  });

  // Helper: point & outward normal on front of face sphere (cast._front)
  const frontFace = (x, z, out = 0.002) => {
    const y = -Math.sqrt(Math.max(1e-6, r * r - x * x - z * z));
    const nx = x / r;
    const ny = y / r;
    const nz = z / r;
    return {
      pos: b2t(hc[0] + x + nx * out, hc[1] + y + ny * out, hc[2] + z + nz * out, S),
      dir: [nx, nz, -ny],
    };
  };

  // 2. Tan mushroom craters/spots on face (cast.py line 311)
  const craters = [
    [-0.07, 0.07, 0.017], [0.0, 0.09, 0.015], [0.065, 0.065, 0.018],
    [0.09, -0.01, 0.014], [-0.095, 0.0, 0.012], [-0.075, -0.06, 0.016],
    [-0.015, -0.085, 0.015], [0.05, -0.08, 0.013], [0.02, 0.055, 0.011],
  ];
  for (const [cx, cz, cr] of craters) {
    const { pos, dir } = frontFace(cx, cz, 0.0025);
    solids.push({
      pos,
      size: [cr * S, cr * S, 0.006],
      dir,
      shape: SHAPE.BALL,
      col: MU_SPOT,
      col2: MU_SPOT,
      noink: true,
      fine: 1.8,
    });
  }

  // 3. Asymmetric eyes: BIG pastel pink on his right (-x), SMALL pastel blue on his left (+x)
  const eyeSpecs = [
    { ex: -0.047, ez: 0.013, er: 0.043, fill: MU_EYE_BIG },
    { ex: 0.040, ez: 0.027, er: 0.024, fill: MU_EYE_SMALL },
  ];
  for (const { ex, ez, er, fill } of eyeSpecs) {
    const ey = -Math.sqrt(Math.max(1e-6, r * r - ex * ex - ez * ez));
    const nx = ex / r;
    const ny = ey / r;
    const nz = ez / r;
    const dir = [nx, nz, -ny];
    const at = (off) => b2t(hc[0] + nx * (r + off), hc[1] + ny * (r + off), hc[2] + nz * (r + off), S);
    const k = er / 0.046;

    // Dark ink eye ring
    solids.push({
      pos: at(0.003),
      size: [er * S, er * S, 0.006],
      dir,
      shape: SHAPE.BALL,
      col: INK,
      col2: INK,
      noink: true,
      fine: 2.3,
    });
    // Colored eye dome
    solids.push({
      pos: at(0.005),
      size: [er * 0.85 * S, er * 0.85 * S, 0.014 * k],
      dir,
      shape: SHAPE.BALL,
      col: fill,
      col2: fill,
      noink: true,
      fine: 2.4,
    });
    // Small dark pupil
    solids.push({
      pos: at(0.006 + 0.012 * k),
      size: [0.0065 * S, 0.0065 * S, 0.008],
      dir,
      shape: SHAPE.BALL,
      col: INK,
      col2: INK,
      noink: true,
      fine: 2.5,
    });
  }

  // Curved 'c' ink nose & small mouth (cast.py lines 322-325)
  limbs.push({
    points: [
      frontFace(-0.004, 0.006, 0.004).pos,
      frontFace(-0.014, -0.006, 0.004).pos,
      frontFace(-0.004, -0.018, 0.004).pos,
    ],
    rad: 0.0038 * S,
    col: INK,
    noink: true,
    fine: 1.8,
  });
  const mLen = Math.hypot(0.25, -0.85, -0.45);
  const mnx = 0.25 / mLen;
  const mny = -0.85 / mLen;
  const mnz = -0.45 / mLen;
  solids.push({
    pos: b2t(hc[0] + mnx * (r + 0.002), hc[1] + mny * (r + 0.002), hc[2] + mnz * (r + 0.002), S),
    size: [0.017 * S, 0.0045 * S, 0.007],
    dir: [mnx, mnz, -mny],
    shape: SHAPE.BALL,
    col: INK,
    col2: INK,
    noink: true,
    fine: 2.0,
  });

  // 4. Soft white pressure-suit hood with open face window + thick white visor rim (mush_living.py)
  const hr = RH;
  const hb = 0.02; // sits 2 cm behind cap center
  const Hc = [hc[0], hc[1] + hb, hc[2]];
  const vt = (10 * Math.PI) / 180;
  const va = (56 * Math.PI) / 180;
  // Visor opening axis in Three.js: Blender (0, -cos(vt), sin(vt)) -> Three (0, sin(vt), cos(vt))
  const vdThree = [0, Math.sin(vt), Math.cos(vt)];
  const cw = Math.cos(va);

  solids.push({
    pos: b2t(Hc[0], Hc[1], Hc[2], S),
    size: [hr * S, hr * S, hr * S],
    shape: SHAPE.BALL,
    col: MU_WHITE,
    col2: MU_WHITE,
    cutout: { dir: vdThree, cosAngle: cw - 0.02, minY: -0.78 },
    fine: 2.1,
  });

  // Thick white visor rim ring (closed loop around face window)
  const Rr = (hr + 0.007) * S;
  const ringCenter = new THREE.Vector3(...b2t(Hc[0], Hc[1], Hc[2], S)).addScaledVector(
    new THREE.Vector3(...vdThree),
    Rr * cw
  );
  const ringRad = Rr * Math.sin(va);
  const vdVec = new THREE.Vector3(...vdThree).normalize();
  const uVec = new THREE.Vector3(1, 0, 0);
  const wVec = new THREE.Vector3().crossVectors(vdVec, uVec).normalize();
  const rimPts = [];
  const rimN = 28;
  for (let k = 0; k < rimN; k++) {
    const a = (k / rimN) * Math.PI * 2;
    const pt = ringCenter
      .clone()
      .addScaledVector(uVec, Math.cos(a) * ringRad)
      .addScaledVector(wVec, Math.sin(a) * ringRad);
    rimPts.push([pt.x, pt.y, pt.z]);
  }
  limbs.push({
    points: rimPts,
    closed: true,
    rad: 0.0125 * S,
    col: MU_WHITE,
    fine: 1.8,
  });

  // 5. Radio antenna on his right (-x, 41 deg off top): red base, ink stalk, blue ball
  const antAng = (41 * Math.PI) / 180;
  const ad = [-Math.sin(antAng), 0, Math.cos(antAng)];
  const au = 0.956 * RH;
  const antAt = (k) => b2t(Hc[0] + ad[0] * k * au, Hc[1] + ad[1] * k * au, Hc[2] + ad[2] * k * au, S);
  limbs.push({ points: [antAt(0.93), antAt(1.07)], rad: 0.017 * S, col: MU_RED, fine: 1.8 });
  limbs.push({ points: [antAt(1.07), antAt(1.26)], rad: 0.0045 * S, col: INK, noink: true, fine: 1.6 });
  solids.push({
    pos: antAt(1.37),
    size: [0.145 * au * S, 0.145 * au * S, 0.145 * au * S],
    shape: SHAPE.BALL,
    col: MU_BLUE,
    col2: MU_BLUE,
    fine: 2.0,
  });

  // 6. Flour-sack PEAR suit (castbo_mush.py PEAR profile, split BLUE right / PINK-RED left)
  const PEAR_RAW = [
    [0.012, 0.194], [0.05, 0.205], [0.10, 0.202], [0.16, 0.188],
    [0.22, 0.163], [0.27, 0.137], [0.31, 0.111], [0.345, 0.079],
    [0.365, 0.047], [0.374, 0.0],
  ];
  const pearProfile = PEAR_RAW.map(([z, rx]) => [z * S, rx * S, rx * 0.80 * S]);
  solids.push({
    pos: [0, 0, 0],
    size: [0.205 * S, 0.374 * S, 0.164 * S],
    shape: SHAPE.PEAR,
    profile: pearProfile,
    col: MU_BLUE,
    col2: MU_RED,
    fine: 2.2,
  });

  // Helper: point on the front of Mush's pear suit at height bz & azimuth az (0 = front, - = his right)
  const pearAt = (az, bz, out = 0.007) => {
    const [, rxS, rzS] = evalPearProfile(pearProfile, (bz - 0.012) / (0.374 - 0.012));
    const rx = rxS / S;
    const ry = rzS / S;
    const bx = rx * Math.sin(az);
    const by = -ry * Math.cos(az);
    const nx = Math.sin(az);
    const ny = -Math.cos(az);
    return {
      pos: b2t(bx + nx * out, by + ny * out, bz, S),
      dir: [nx, 0.15, -ny],
    };
  };

  // 7. Three yellow buttons down his right (blue) front
  const buttons = [
    [0.262, 0.0185],
    [0.196, 0.0165],
    [0.128, 0.0155],
  ];
  for (const [bz, br] of buttons) {
    const [, rxS] = evalPearProfile(pearProfile, (bz - 0.012) / (0.374 - 0.012));
    const rx = Math.max(0.05, rxS / S);
    const az = Math.asin(Math.max(-0.92, -0.068 / rx));
    const { pos, dir } = pearAt(az, bz, 0.008);
    solids.push({
      pos,
      size: [br * S, br * S, 0.009],
      dir,
      shape: SHAPE.BALL,
      col: MU_BTN,
      col2: MU_BTN,
      fine: 2.2,
    });
  }

  // Yellow triangle pull at top of center seam (castbo_mush.py line 150)
  for (let row = 0; row < 5; row++) {
    const t = row / 4;
    const hw = 0.025 * (1 - t) + 0.003;
    const bz = 0.292 + t * 0.026;
    const { pos: pL } = pearAt(-hw / 0.12, bz, 0.009);
    const { pos: pR } = pearAt(hw / 0.12, bz, 0.009);
    limbs.push({ points: [pL, pR], rad: 0.0045 * S, col: MU_BTN, noink: true, fine: 1.8 });
  }

  // 5 horizontal dark ink lacing ticks across the center seam
  for (const bz of [0.255, 0.205, 0.155, 0.105, 0.058]) {
    const [, rxS] = evalPearProfile(pearProfile, (bz - 0.012) / (0.374 - 0.012));
    const rx = Math.max(0.05, rxS / S);
    const da = 0.016 / rx;
    const { pos: a } = pearAt(-da, bz, 0.007);
    const { pos: b } = pearAt(da, bz, 0.007);
    limbs.push({ points: [a, b], rad: 0.0032 * S, col: INK, noink: true, fine: 1.7 });
  }

  // 8. Bell sleeves & swapped mitts + swapped booties peeking under the hem
  for (const s of [-1, 1]) {
    const sleeveCol = s < 0 ? MU_BLUE : MU_RED;
    const mittCol = s < 0 ? MU_RED : MU_BLUE;
    const bootCol = s < 0 ? MU_RED : MU_BLUE;

    const sho = [s * 0.125, 0.0, 0.315];
    const elb = [s * 0.168, 0.005, 0.275];
    const wri = [s * 0.192, -0.006, 0.232];

    limbs.push({
      points: [b2t(...sho, S), b2t(...elb, S), b2t(...wri, S)],
      rads: [0.024 * S, 0.030 * S, 0.042 * S],
      col: sleeveCol,
      fine: 1.7,
    });
    // Swapped round mitt
    solids.push({
      pos: b2t(wri[0] + s * 0.022, wri[1] - 0.004, wri[2] - 0.016, S),
      size: [0.033 * S, 0.032 * S, 0.028 * S],
      shape: SHAPE.BALL,
      col: mittCol,
      col2: mittCol,
      fine: 1.8,
    });
    // Swapped bootie peeking out under the flour-sack hem
    solids.push({
      pos: b2t(s * 0.088, -0.052, 0.024, S),
      size: [0.042 * S, 0.028 * S, 0.068 * S],
      shape: SHAPE.BALL,
      col: bootCol,
      col2: bootCol,
      fine: 1.8,
    });
  }

  return { id: 'mush', seed: 202, solids, limbs };
}

/**
 * Built-in .geo Handle definitions for v0.1 exhibits, Mook, and Mush.
 * Every exhibit is authored as compact .geo handles (no raw polygon meshes stored).
 */
export const GEO_HANDLE_LIBRARY = Object.freeze({
  mook: buildMookHandle(),
  mush: buildMushHandle(),

  'tv-girl': {
    id: 'tv-girl',
    seed: 303,
    solids: [
      // Retro CRT Head (box)
      { pos: [0, 0.86, 0], size: [0.42, 0.34, 0.30], shape: SHAPE.BOX, col: '#3B4A62', col2: '#2A3548', fine: 1.2 },
      // Glowing Screen Face
      { pos: [0, 0.86, 0.31], size: [0.33, 0.24, 0.02], shape: SHAPE.BOX, col: '#FF69B4', col2: '#00FFFF', noink: true, fine: 1.5 },
      // Torso (bell dress)
      { pos: [0, 0.34, 0], size: [0.28, 0.32, 0.24], shape: SHAPE.BELL, col: '#FF69B4', col2: '#8000FF', fine: 1.1 },
    ],
    limbs: [
      // Rabbit-ear antennas
      { points: [[-0.12, 1.18, 0], [-0.34, 1.54, 0]], rad: 0.02, col: '#E2E8F0' },
      { points: [[0.12, 1.18, 0], [0.34, 1.54, 0]], rad: 0.02, col: '#E2E8F0' },
      // Legs in denim
      { points: [[-0.12, 0.06, 0], [-0.12, -0.02, 0]], rad: 0.055, col: '#2E5BE6', denim: 1 },
      { points: [[0.12, 0.06, 0], [0.12, -0.02, 0]], rad: 0.055, col: '#2E5BE6', denim: 1 },
    ],
  },

  'otis-red-whiskers': {
    id: 'otis-red-whiskers',
    seed: 404,
    solids: [
      // Feline head
      { pos: [0, 0.82, 0], size: [0.38, 0.34, 0.34], shape: SHAPE.BALL, col: '#1F2430', col2: '#2B3140', fine: 1.3 },
      // Left & Right Ears (bell cones)
      { pos: [-0.24, 1.16, 0], size: [0.12, 0.16, 0.12], rot: [0, 0, 0.25], shape: SHAPE.BELL, col: '#FF69B4', col2: '#1F2430', fine: 1.1 },
      { pos: [0.24, 1.16, 0], size: [0.12, 0.16, 0.12], rot: [0, 0, -0.25], shape: SHAPE.BELL, col: '#1F2430', col2: '#FF69B4', fine: 1.1 },
      // Yellow eyes
      { pos: [-0.13, 0.88, 0.30], size: [0.065, 0.065, 0.05], shape: SHAPE.BALL, col: '#FFFF00', col2: '#FFFF00', noink: true, fine: 1.5 },
      { pos: [0.13, 0.88, 0.30], size: [0.065, 0.065, 0.05], shape: SHAPE.BALL, col: '#FFFF00', col2: '#FFFF00', noink: true, fine: 1.5 },
      // Archivist body
      { pos: [0, 0.34, 0], size: [0.26, 0.32, 0.24], shape: SHAPE.CYL, col: '#2A3142', col2: '#1F2430', fine: 1.0 },
    ],
    limbs: [
      // Crimson Red Whiskers
      { points: [[-0.22, 0.78, 0.24], [-0.66, 0.84, 0.28]], rad: 0.022, col: '#FF0000', noink: true },
      { points: [[-0.22, 0.72, 0.24], [-0.64, 0.66, 0.28]], rad: 0.022, col: '#FF0000', noink: true },
      { points: [[0.22, 0.78, 0.24], [0.66, 0.84, 0.28]], rad: 0.022, col: '#FF0000', noink: true },
      { points: [[0.22, 0.72, 0.24], [0.64, 0.66, 0.28]], rad: 0.022, col: '#FF0000', noink: true },
      // Curled tail
      { points: [[0, 0.18, -0.22], [0.24, 0.32, -0.44], [0.36, 0.58, -0.34]], rad: 0.045, col: '#1F2430' },
    ],
  },

  kip: {
    id: 'kip',
    seed: 414,
    solids: [
      // Kip (Faulty Tolerance · Bench Light): brass workshop lantern head + glowing core + apron torso
      { pos: [0, 0.96, 0], size: [0.28, 0.28, 0.28], shape: SHAPE.BALL, col: '#b98e62', col2: '#e8c531', fine: 1.3 },
      // Glowing lantern face / eyes
      { pos: [-0.09, 0.99, 0.25], size: [0.055, 0.055, 0.025], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.5 },
      { pos: [0.09, 0.99, 0.25], size: [0.055, 0.055, 0.025], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.5 },
      { pos: [-0.09, 0.99, 0.272], size: [0.024, 0.024, 0.015], shape: SHAPE.BALL, col: '#120c16', col2: '#120c16', noink: true, fine: 1.5 },
      { pos: [0.09, 0.99, 0.272], size: [0.024, 0.024, 0.015], shape: SHAPE.BALL, col: '#120c16', col2: '#120c16', noink: true, fine: 1.5 },
      // Brass lamp shade hat
      { pos: [0, 1.24, 0], size: [0.36, 0.12, 0.36], shape: SHAPE.BELL, col: '#b98e62', col2: '#ef6c00', fine: 1.1 },
      // Workshop bench jacket (cyan/brass split)
      { pos: [0, 0.46, 0], size: [0.26, 0.32, 0.20], shape: SHAPE.BOX, col: '#27d3e8', col2: '#b98e62', fine: 1.1 },
    ],
    limbs: [
      // Hinged bench-light arms
      { points: [[-0.26, 0.64, 0], [-0.42, 0.42, 0.14]], rad: 0.045, col: '#b98e62' },
      { points: [[0.26, 0.64, 0], [0.42, 0.42, 0.14]], rad: 0.045, col: '#27d3e8' },
      // Work denim legs
      { points: [[-0.10, 0.22, 0], [-0.10, 0.02, 0]], rad: 0.052, col: '#22356b', denim: 1 },
      { points: [[0.10, 0.22, 0], [0.10, 0.02, 0]], rad: 0.052, col: '#22356b', denim: 1 },
    ],
  },

  lo: {
    id: 'lo',
    seed: 424,
    solids: [
      // Lo (Faulty Tolerance · Waymarks): trail waymarker hood + teal/indigo cloak + brass compass halo
      { pos: [0, 0.96, 0], size: [0.26, 0.27, 0.26], shape: SHAPE.BALL, col: '#2e5be6', col2: '#3faa4e', fine: 1.3 },
      // Waymark eyes
      { pos: [-0.085, 0.99, 0.24], size: [0.052, 0.052, 0.024], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.5 },
      { pos: [0.085, 0.99, 0.24], size: [0.052, 0.052, 0.024], shape: SHAPE.BALL, col: '#fdfcf5', col2: '#fdfcf5', noink: true, fine: 1.5 },
      { pos: [-0.085, 0.99, 0.262], size: [0.024, 0.024, 0.015], shape: SHAPE.BALL, col: '#120c16', col2: '#120c16', noink: true, fine: 1.5 },
      { pos: [0.085, 0.99, 0.262], size: [0.024, 0.024, 0.015], shape: SHAPE.BALL, col: '#120c16', col2: '#120c16', noink: true, fine: 1.5 },
      // Waymarks traveler cloak (bell)
      { pos: [0, 0.44, 0], size: [0.28, 0.36, 0.24], shape: SHAPE.BELL, col: '#2e5be6', col2: '#3faa4e', fine: 1.2 },
      // Brass compass ring
      { pos: [0, 0.64, 0], size: [0.24, 0.24, 0.24], rot: [0.45, 0.2, 0.2], shape: SHAPE.RING, col: '#b98e62', col2: '#27d3e8', fine: 0.9 },
    ],
    limbs: [
      // Waymarker staff
      { points: [[0.34, 0.02, 0.10], [0.34, 1.36, 0.10]], rad: 0.024, col: '#b98e62' },
      // Cloak arms
      { points: [[-0.24, 0.66, 0], [-0.36, 0.44, 0.10]], rad: 0.044, col: '#2e5be6' },
      { points: [[0.24, 0.66, 0], [0.34, 0.56, 0.10]], rad: 0.044, col: '#3faa4e' },
    ],
  },

  'quadtree-lattice': {
    id: 'quadtree-lattice',
    seed: 505,
    solids: [
      { pos: [0, 0.72, 0], size: [0.48, 0.48, 0.48], shape: SHAPE.BOX, col: '#FFFFFF', col2: '#00FFFF', fine: 0.9 },
      { pos: [0.24, 0.96, 0.24], size: [0.22, 0.22, 0.22], shape: SHAPE.BOX, col: '#0000FF', col2: '#00FFFF', fine: 1.0 },
      { pos: [-0.24, 0.48, -0.24], size: [0.22, 0.22, 0.22], shape: SHAPE.BOX, col: '#00FFFF', col2: '#FFFFFF', fine: 1.0 },
    ],
    limbs: [
      { points: [[-0.48, 0.72, 0], [0.48, 0.72, 0]], rad: 0.025, col: '#FFFFFF' },
      { points: [[0, 0.24, 0], [0, 1.20, 0]], rad: 0.025, col: '#00FFFF' },
    ],
  },

  'z-order-morton': {
    id: 'z-order-morton',
    seed: 606,
    solids: [
      { pos: [0, 0.72, 0], size: [0.16, 0.16, 0.16], shape: SHAPE.BALL, col: '#0000FF', col2: '#00FFFF', fine: 1.0 },
    ],
    limbs: [
      {
        points: [
          [-0.42, 0.32, -0.32],
          [0.42, 0.32, -0.32],
          [-0.42, 0.72, 0.0],
          [0.42, 0.72, 0.0],
          [-0.42, 1.12, 0.32],
          [0.42, 1.12, 0.32],
        ],
        rad: 0.048,
        col: '#2E5BE6',
        fine: 1.2,
      },
    ],
  },

  'poly-wireframe': {
    id: 'poly-wireframe',
    seed: 707,
    solids: [
      { pos: [0, 0.74, 0], size: [0.46, 0.46, 0.46], shape: SHAPE.BALL, col: '#00FF00', col2: '#00FFFF', fine: 0.95 },
      { pos: [0, 0.74, 0], size: [0.24, 0.24, 0.24], rot: [0.7, 0.4, 0], shape: SHAPE.RING, col: '#00FF00', col2: '#FFFF00', fine: 0.8 },
    ],
    limbs: [],
  },

  'matrix-resonance': {
    id: 'matrix-resonance',
    seed: 808,
    solids: [
      { pos: [0, 0.78, 0], size: [0.34, 0.34, 0.34], shape: SHAPE.BALL, col: '#8000FF', col2: '#00FFFF', fine: 1.1 },
      { pos: [0, 0.78, 0], size: [0.28, 0.28, 0.28], rot: [0.4, 0, 0.4], shape: SHAPE.RING, col: '#8000FF', col2: '#FF69B4', fine: 0.85 },
      { pos: [0, 0.78, 0], size: [0.28, 0.28, 0.28], rot: [-0.4, 0.8, 0], shape: SHAPE.RING, col: '#00FFFF', col2: '#8000FF', fine: 0.85 },
    ],
    limbs: [
      { points: [[0, 0.15, 0], [0, 1.38, 0]], rad: 0.03, col: '#8000FF' },
    ],
  },
});
