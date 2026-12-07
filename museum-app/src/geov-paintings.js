/**
 * src/geov-paintings.js
 * Loads Sean's real GeoV painter & sculpture engine (./museum-rig.js) and restores
 * ALL 54 live-painted works AND ALL 7 original 3D sculptures from MMA_DATA / MMA_SCULPT:
 *  - 54 original paintings, drawings, prints, tapestries & friezes (1 per frame @ 60fps)
 *  - 6 standing 3D sculptures extracted directly from MMA_SCULPT polygon faces:
 *      A Toilet, Made Well · The Red | Blue Chair · The Mowersville Stone ·
 *      Robot · Doorstop · The Cut (Möbius crystal)
 *  - 1 live animated hanging Calder-style 3D mobile:
 *      Seven Planets (a mobile) — AlMajoria, Champignon, Geconia, Arch, Konigsberg, Rat King & Blank
 */

import * as THREE from 'three';

function ensureMuseumRigGlobals() {
  if (typeof window === 'undefined') return;
  window.__B10 = true;
  window.__W10TEXT = true;
  window.__S9NODESK = true;
  window.__E10N = true;
  window.__s7Sol = null;
  window.__s7cSol = null;
  window.__E8N = true;
  window.__S9TF = {};
  window.__G9ONLY = null;
  window.__G9NOPL = false;
  window.A4 = window.A4 || { T0: 0, L: [] };
  window.__A4W = window.__A4W || {};
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (window.MuseumRig) return resolve(window.MuseumRig);
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve(window.MuseumRig);
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

function makeMaterialForSculptFace(matName, colHex) {
  const defaultColors = {
    mmaPorcelain: '#f4f2ee',
    mmaGranite: '#4e4954',
    mmaPlinth: '#ddd6c8',
    mmaPolished: '#c89a62',
    mmaChrome: '#aeb4be',
    mmaCrystal: '#bceeff',
    mmaFlat: '#d8d0c4',
  };
  const hex = colHex || defaultColors[matName] || '#dfd8cc';
  const color = new THREE.Color(hex);

  if (matName === 'mmaPorcelain') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.11,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });
  }
  if (matName === 'mmaPolished' || matName === 'mmaChrome') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.16,
      metalness: 0.86,
      side: THREE.DoubleSide,
    });
  }
  if (matName === 'mmaCrystal') {
    return new THREE.MeshStandardMaterial({
      color,
      emissive: new THREE.Color('#38a3c7'),
      emissiveIntensity: 0.22,
      roughness: 0.12,
      metalness: 0.28,
      transparent: true,
      opacity: 0.84,
      side: THREE.DoubleSide,
    });
  }
  if (matName === 'mmaGranite') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.80,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
  }
  if (matName === 'mmaPlinth') {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.68,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
  }
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.56,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
}

/**
 * Converts a raw list of museum-rig.js m8Draw polygon faces ({ v: [[x,y,z],...], mat, col, o })
 * into a clean, smooth-lit Three.js Group with outward-oriented normals.
 */
function buildThreeGroupFromRigFaces(faces) {
  const group = new THREE.Group();
  const buckets = new Map(); // key = `${mat}|${col}` -> number[] positions

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const norm = new THREE.Vector3();
  const centroid = new THREE.Vector3();
  const outDir = new THREE.Vector3();

  for (const f of faces) {
    if (!f || !Array.isArray(f.v) || f.v.length < 3) continue;
    const matKey = f.mat || 'mmaFlat';
    const colKey = typeof f.col === 'string' ? f.col : '';
    const key = `${matKey}|${colKey}`;
    let posArr = buckets.get(key);
    if (!posArr) {
      posArr = [];
      buckets.set(key, posArr);
    }

    // Orient polygon winding outward relative to f.o if provided
    let verts = f.v;
    if (Array.isArray(f.o) && f.o.length === 3) {
      a.set(verts[0][0], verts[0][1], verts[0][2]);
      b.set(verts[1][0], verts[1][1], verts[1][2]);
      c.set(verts[2][0], verts[2][1], verts[2][2]);
      ab.subVectors(b, a);
      ac.subVectors(c, a);
      norm.crossVectors(ab, ac);
      centroid.set(0, 0, 0);
      for (const p of verts) centroid.set(centroid.x + p[0], centroid.y + p[1], centroid.z + p[2]);
      centroid.multiplyScalar(1 / verts.length);
      outDir.set(centroid.x - f.o[0], centroid.y - f.o[1], centroid.z - f.o[2]);
      if (norm.dot(outDir) < 0) {
        verts = verts.slice().reverse();
      }
    }

    // Fan-triangulate convex / loft / quad faces
    const p0 = verts[0];
    for (let i = 1; i < verts.length - 1; i++) {
      const p1 = verts[i];
      const p2 = verts[i + 1];
      if (!p0 || !p1 || !p2) continue;
      posArr.push(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2]);
    }
  }

  for (const [key, posArr] of buckets.entries()) {
    if (posArr.length < 9) continue;
    const [matName, colHex] = key.split('|');
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, makeMaterialForSculptFace(matName, colHex || null));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // Normalize bottom of sculpture cleanly to y = 0
  const box = new THREE.Box3().setFromObject(group);
  if (isFinite(box.min.y)) {
    group.position.y -= box.min.y;
  }

  const wrapper = new THREE.Group();
  wrapper.add(group);
  return wrapper;
}

/**
 * Builds the live animated Calder-style hanging mobile "Seven Planets (a mobile)"
 * directly matching MMA_SCULPT.mobile & MMA_PLANETS in museum-rig.js.
 */
function buildSevenPlanetsMobile() {
  const planets = [
    ['AlMajoria', '#d7263d'],
    ['Champignon', '#f07a1a'],
    ['Geconia', '#ee6aa7'],
    ['Arch', '#2fa84f'],
    ['Konigsberg', '#b8a8e0'],
    ['Rat King', '#8a8a96'],
    ['blank', null],
  ];

  const root = new THREE.Group();
  root.name = 'Sculpture_SevenPlanetsMobile';

  const wireMat = new THREE.MeshStandardMaterial({ color: 0x26202c, roughness: 0.35, metalness: 0.72 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.28, metalness: 0.84 });

  // Ceiling drop stem & glowing Sun hub
  const topDrop = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.35, 8), wireMat);
  topDrop.position.y = 0.675;
  root.add(topDrop);

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 20, 16),
    new THREE.MeshStandardMaterial({
      color: 0xfff0e4,
      emissive: 0xffd7a8,
      emissiveIntensity: 0.65,
      roughness: 0.25,
    })
  );
  sun.position.y = 0.1;
  root.add(sun);

  const makePlanetOrb = (name, col, r) => {
    const g = new THREE.Group();
    if (!col) {
      // "blank" — cyan wireframe orb + equatorial ring
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(r, 14, 10),
        new THREE.MeshBasicMaterial({ color: 0x3fc4d4, wireframe: true })
      );
      g.add(orb);
      const eq = new THREE.Mesh(
        new THREE.TorusGeometry(r * 1.35, 0.014, 8, 28),
        new THREE.MeshBasicMaterial({ color: 0x3fc4d4 })
      );
      eq.rotation.x = Math.PI / 2.3;
      g.add(eq);
      return g;
    }
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(r, 20, 16),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(col), roughness: 0.32, metalness: 0.14 })
    );
    g.add(orb);
    if (name === 'AlMajoria' || name === 'Konigsberg') {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 1.48, 0.012, 8, 28), brassMat);
      ring.rotation.x = Math.PI / 2.4;
      ring.rotation.y = name === 'AlMajoria' ? 0.35 : -0.4;
      g.add(ring);
    }
    return g;
  };

  // Nested cascading balanced arms (exact topology of MMA_SCULPT.mobile)
  const pivots = [];
  let parent = root;
  let curLen = 1.65;
  for (let lvl = 0; lvl < 6; lvl++) {
    const pivot = new THREE.Group();
    pivot.position.y = lvl === 0 ? 0 : -0.34;
    parent.add(pivot);
    pivots.push({ pivot, lvl });

    const k = 0.38;
    const armLeft = -curLen * k;
    const armRight = curLen * (1 - k);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, curLen, 8), brassMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.x = (armLeft + armRight) * 0.5;
    pivot.add(rod);

    // Planet drop at left end
    const dropA = 0.24 + 0.08 * lvl;
    const wireA = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, dropA, 6), wireMat);
    wireA.position.set(armLeft, -dropA * 0.5, 0);
    pivot.add(wireA);

    const [pName, pCol] = planets[lvl];
    const orbA = makePlanetOrb(pName, pCol, 0.18 - lvl * 0.014);
    orbA.position.set(armLeft, -dropA - 0.14, 0);
    pivot.add(orbA);

    if (lvl === 5) {
      // Final 7th planet ("blank") hangs from right end of lowest arm
      const dropB = 0.28;
      const wireB = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, dropB, 6), wireMat);
      wireB.position.set(armRight, -dropB * 0.5, 0);
      pivot.add(wireB);
      const [bName, bCol] = planets[6];
      const orbB = makePlanetOrb(bName, bCol, 0.14);
      orbB.position.set(armRight, -dropB - 0.14, 0);
      pivot.add(orbB);
    } else {
      const nextWire = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 6), wireMat);
      nextWire.position.set(armRight, -0.17, 0);
      pivot.add(nextWire);
      const nextAnchor = new THREE.Group();
      nextAnchor.position.set(armRight, 0, 0);
      pivot.add(nextAnchor);
      parent = nextAnchor;
      curLen *= 0.82;
    }
  }

  const updateFn = (elapsed) => {
    for (const { pivot, lvl } of pivots) {
      const dir = lvl % 2 === 0 ? 1 : -1;
      pivot.rotation.y = dir * elapsed * 0.22 * (1 + lvl * 0.32) + lvl * 1.7;
    }
  };

  return { meshGroup: root, updateFn };
}

/**
 * Extracts all 7 original 3D sculptures from ./museum-rig.js (MMA_SCULPT) as live Three.js Groups.
 */
function extractOriginalSculptures(rig) {
  const out = [];
  let sculptSpecs = [];
  try {
    sculptSpecs = rig.run(
      null,
      0,
      `MMA_DATA.pieces.filter(p => p.sculpt).map(p => ({ id: p.id, title: p.title, kind: p.kind, sculpt: p.sculpt, by: (MW.label ? MW.label(p.id).by : (p.artist || 'THE COUNCIL')), size: p.size }))`
    );
  } catch (err) {
    console.warn('Could not read MMA_DATA sculptures:', err);
    return out;
  }

  for (const spec of sculptSpecs) {
    if (spec.sculpt === 'mobile') {
      const { meshGroup, updateFn } = buildSevenPlanetsMobile();
      out.push({ ...spec, meshGroup, updateFn });
      continue;
    }

    try {
      const faces = rig.run(
        null,
        0,
        `(function() {
          const _origDraw = m8Draw;
          const _origPlaque = typeof mmaDrawPlaque === 'function' ? mmaDrawPlaque : null;
          const _origYdPt = typeof ydPt === 'function' ? ydPt : null;
          const captured = [];
          m8Draw = function(g, C, F) { if (Array.isArray(F)) captured.push(...F); return []; };
          if (_origPlaque) mmaDrawPlaque = function() {};
          if (_origYdPt) ydPt = function() { return null; };
          try {
            const pc = MMA_DATA.pieces.find(p => p.id === ${JSON.stringify(spec.id)});
            if (pc && MMA_SCULPT[pc.sculpt]) {
              const cv = document.createElement('canvas');
              cv.width = 64; cv.height = 64;
              const dummyCtx = cv.getContext('2d');
              const dummyCam = { x: 0, y: 1.2, z: 3.0, yaw: 0, pitch: 0, fov: 60 };
              const opts = pc.sculpt === 'toilet' ? { plinth: false, lid: 0.14, n: 40 } : {};
              MMA_SCULPT[pc.sculpt](dummyCtx, dummyCam, null, 0, pc, { stand: [0, 0], y0: 0, rot: 0, scale: 1 }, opts);
            }
          } finally {
            m8Draw = _origDraw;
            if (_origPlaque) mmaDrawPlaque = _origPlaque;
            if (_origYdPt) ydPt = _origYdPt;
          }
          return captured;
        })()`
      );

      if (Array.isArray(faces) && faces.length > 0) {
        const meshGroup = buildThreeGroupFromRigFaces(faces);

        // Attach the genuine painted Mowersville Stone inscription right onto the stone's front face!
        if (spec.id === 'mowersville-stone') {
          try {
            const stCv = rig.run(null, 0, `mmaTex("mowersville-stone", 512)`);
            if (stCv && stCv.width > 0) {
              const stTex = new THREE.CanvasTexture(stCv);
              stTex.colorSpace = THREE.SRGBColorSpace;
              const W = spec.size?.[0] || 0.72;
              const H = spec.size?.[1] || 1.12;
              const plate = new THREE.Mesh(
                new THREE.PlaneGeometry(W * 0.88, H * 0.84),
                new THREE.MeshBasicMaterial({ map: stTex, transparent: true, opacity: 0.96 })
              );
              plate.position.set(0, 0.24 + H * 0.46, 0.148);
              meshGroup.add(plate);
            }
          } catch {
            // stone geometry still renders cleanly
          }
        }

        out.push({ ...spec, meshGroup, updateFn: null });
      }
    } catch (err) {
      console.warn('Original sculpture extract skipped:', spec.id, err);
    }
  }
  return out;
}

/**
 * Loads ./museum-rig.js, mounts ALL 7 original 3D sculptures, and progressively paints
 * ALL 54 real GeoV paintings (1 per frame so WebGL stays 60fps).
 */
export async function streamRealGeoVPaintings({ maxCount = 60, texLong = 448, onPainted, onSculpted, onStatus } = {}) {
  ensureMuseumRigGlobals();
  onStatus?.('Loading original GeoV collection & 3D sculptures (museum-rig.js)…');

  let rig;
  try {
    rig = await loadScript('./museum-rig.js');
  } catch (err) {
    onStatus?.(`GeoV rig offline (${err.message})`);
    return 0;
  }

  if (!rig || !rig.MW) {
    onStatus?.('GeoV rig unavailable');
    return 0;
  }

  // 1. Restore all 7 original 3D sculptures immediately
  if (typeof onSculpted === 'function') {
    const sculptures = extractOriginalSculptures(rig);
    for (const sc of sculptures) {
      onSculpted(sc);
    }
    if (sculptures.length > 0) {
      onStatus?.(`Restored ${sculptures.length} original 3D sculptures from The Council's Collection`);
    }
  }

  // 2. Stream ALL original GeoV paintings (1 per animation frame for silky 60fps load)
  const MW = rig.MW;
  const allIds = MW.hangList ? MW.hangList() : [];
  const ids = allIds.slice(0, maxCount);
  let idx = 0;

  return new Promise((resolve) => {
    const paintNext = () => {
      if (idx >= ids.length) {
        onStatus?.(`Hung all ${ids.length} original live-painted GeoV works from The Council's Collection`);
        resolve(ids.length);
        return;
      }

      const id = ids[idx];
      const currentIdx = idx;
      idx += 1;

      try {
        const label = MW.label ? MW.label(id) : { title: id, by: 'THE COUNCIL', kind: 'painting' };
        const cv = rig.run(null, 0, `mmaTex(${JSON.stringify(id)}, ${texLong})`);
        if (cv && cv.width > 0 && cv.height > 0) {
          const texture = new THREE.CanvasTexture(cv);
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.minFilter = THREE.LinearFilter;
          texture.needsUpdate = true;

          onPainted?.({
            id,
            title: label.title || id,
            by: label.by || '',
            kind: label.kind || '',
            texture,
            aspect: cv.width / Math.max(1, cv.height),
            index: currentIdx,
            total: ids.length,
          });
        }
      } catch (err) {
        console.warn('GeoV paint skipped:', id, err);
      }

      requestAnimationFrame(paintNext);
    };

    requestAnimationFrame(paintNext);
  });
}
