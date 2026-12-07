/**
 * src/museum-architecture.js
 * Grand Beaux-Arts Sunlit Fine-Art Museum Architecture & Working Animated Hinged Doors.
 *
 * Replaces flat untextured box walls and empty cutouts with:
 *  - Procedural herringbone honey-oak parquet & veined travertine stone textures
 *  - Venetian plaster wall grain + 3-part architectural millwork (baseboards, wainscoting, dado rail, crown cornice)
 *  - Fluted columns with plinths & brass capitals, curved archivolts with keystones
 *  - True open Gallery 2 rotunda oculus dome & coffered recessed skylights over Galleries 1 & 3
 *  - Hanging warm-brass museum pendant chandeliers & art picture-lights
 *  - REAL working double-leaf glazed brass-and-oak hinged doors that swing smoothly open on proximity or click
 */

import * as THREE from 'three';

function makeParquetTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Rich oiled honey-walnut herringbone parquet (reads clearly and warmly under sunlit gallery skylights!)
  ctx.fillStyle = '#9e7448';
  ctx.fillRect(0, 0, 512, 512);

  const plankW = 64;
  const plankH = 20;
  const shades = ['#b48758', '#9c6f43', '#c09567', '#8c6038', '#aa7e50'];
  for (let row = 0; row < 26; row++) {
    for (let col = 0; col < 8; col++) {
      const x = col * plankW + ((row % 2) * plankW) / 2;
      const y = row * plankH;
      const shade = shades[(row * 7 + col * 3) % shades.length];
      ctx.fillStyle = shade;
      ctx.fillRect(x - plankW / 2, y, plankW - 1, plankH - 1);

      // Warm oak wood grain fibers
      ctx.strokeStyle = 'rgba(56, 34, 14, 0.30)';
      ctx.lineWidth = 1.2;
      for (let g = 0; g < 3; g++) {
        const gy = y + 4 + g * 5;
        ctx.beginPath();
        ctx.moveTo(x - plankW / 2 + 2, gy);
        ctx.lineTo(x + plankW / 2 - 2, gy + ((col + g) % 2 ? 1.5 : -1.5));
        ctx.stroke();
      }

      // Crisp dark oiled plank joints
      ctx.strokeStyle = 'rgba(42, 24, 10, 0.58)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - plankW / 2 + 0.5, y + 0.5, plankW - 1, plankH - 1);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 3.2);
  return tex;
}

function makePlasterTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f3ee';
  ctx.fillRect(0, 0, 256, 256);

  // Warm subtle Venetian plaster trowel clouds (neutral light so wallMat.color tints accurately!)
  for (let i = 0; i < 420; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    const r = 10 + (i % 24);
    const v = 236 + (i % 18);
    ctx.fillStyle = `rgba(${v}, ${v - 2}, ${v - 5}, 0.16)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

function makeTravertineTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ece3d5';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle horizontal travertine mineral veins
  for (let y = 0; y < 256; y += 3) {
    const alpha = 0.04 + ((y * 19) % 10) * 0.012;
    ctx.fillStyle = y % 6 === 0 ? `rgba(176, 152, 122, ${alpha})` : `rgba(255, 250, 242, ${alpha})`;
    ctx.fillRect(0, y, 256, 2);
  }
  // Ashlar stone joints
  ctx.strokeStyle = 'rgba(130, 110, 88, 0.22)';
  ctx.lineWidth = 1.5;
  for (let row = 0; row < 4; row++) {
    const y = row * 64;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    const ox = (row % 2) * 64;
    for (let col = 0; col < 2; col++) {
      ctx.beginPath();
      ctx.moveTo(ox + col * 128, y);
      ctx.lineTo(ox + col * 128, y + 64);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function makeTerrazzoMedallionTexture(style = 'rotunda') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const cx = 256;
  const cy = 256;

  ctx.clearRect(0, 0, 512, 512);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 246, 0, Math.PI * 2);
  ctx.clip();

  // Cream terrazzo stone disc
  ctx.fillStyle = style === 'matrix' ? '#24202c' : '#efe7da';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle terrazzo mineral chips
  const chips = style === 'matrix'
    ? ['#3c3550', '#5b4d78', '#c29563', '#2e5be6']
    : ['#d8cbb8', '#c8b59b', '#c29563', '#e5dac9', '#9eb09b'];
  for (let i = 0; i < 240; i++) {
    const a = i * 2.39996;
    const r = Math.sqrt(i / 240) * 238;
    ctx.fillStyle = chips[i % chips.length];
    ctx.globalAlpha = 0.45;
    ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4 + (i % 5), 3 + (i % 4));
  }
  ctx.globalAlpha = 1;

  // Inlaid brushed-brass rings
  ctx.strokeStyle = '#c29563';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 236, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 214, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 98, 0, Math.PI * 2);
  ctx.stroke();

  if (style === 'rotunda') {
    // 8-point Beaux-Arts compass star
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * 98, cy + Math.sin(ang) * 98);
      ctx.lineTo(cx + Math.cos(ang) * 214, cy + Math.sin(ang) * 214);
      ctx.stroke();
    }
    ctx.fillStyle = '#c29563';
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fill();
  } else if (style === 'geometry') {
    // Inscribed golden square + octagon
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-145, -145, 290, 290);
    ctx.rotate(Math.PI / 4);
    ctx.strokeRect(-102, -102, 204, 204);
    ctx.restore();
  } else {
    // Matrix coordinate concentric rings & grid
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.42)';
    ctx.lineWidth = 2.5;
    for (let g = -180; g <= 180; g += 60) {
      ctx.beginPath();
      ctx.moveTo(cx + g, cy - 200);
      ctx.lineTo(cx + g, cy + 200);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 200, cy + g);
      ctx.lineTo(cx + 200, cy + g);
      ctx.stroke();
    }
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArchitectureMaterials(wallMat, brassMat, trimStoneMat) {
  const parquetTex = makeParquetTexture();
  const plasterTex = makePlasterTexture();
  const travertineTex = makeTravertineTexture();

  // Enrich the Mook-paintable wall material with Venetian plaster micro-texture
  wallMat.map = plasterTex;
  wallMat.bumpMap = plasterTex;
  wallMat.bumpScale = 0.015;
  wallMat.roughness = 0.84;
  wallMat.needsUpdate = true;

  const parquetMat = new THREE.MeshStandardMaterial({
    map: parquetTex,
    color: 0xdcc4a4,
    roughness: 0.78,
    metalness: 0.04,
  });

  const travertineMat = new THREE.MeshStandardMaterial({
    map: travertineTex,
    color: 0xf0e7d8,
    roughness: 0.58,
    metalness: 0.05,
  });

  const wainscotMat = new THREE.MeshStandardMaterial({
    color: 0xe6dccb,
    roughness: 0.66,
    metalness: 0.04,
  });

  const walnutMat = new THREE.MeshStandardMaterial({
    color: 0x5c4230,
    roughness: 0.52,
    metalness: 0.1,
  });

  const doorGlassMat = new THREE.MeshStandardMaterial({
    color: 0xd9f1fa,
    emissive: 0xfff8ec,
    emissiveIntensity: 0.12,
    roughness: 0.08,
    metalness: 0.18,
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide,
  });

  const globeLampMat = new THREE.MeshStandardMaterial({
    color: 0xfff7e2,
    emissive: 0xffdf9e,
    emissiveIntensity: 1.1,
    roughness: 0.25,
  });

  if (trimStoneMat) {
    trimStoneMat.map = travertineTex;
    trimStoneMat.needsUpdate = true;
  }

  return {
    parquetMat,
    travertineMat,
    wainscotMat,
    walnutMat,
    brassMat,
    doorGlassMat,
    globeLampMat,
  };
}

/**
 * Adds fluted architectural columns, wainscoting, baseboards, crown cornices,
 * arched doorways with keystones, open Gallery 2 skylight oculus, floor medallions,
 * and hanging brass museum pendant chandeliers across Galleries 1, 2, and 3.
 */
export function buildBeauxArtsInterior(archGroup, mats) {
  const { travertineMat, wainscotMat, walnutMat, brassMat, globeLampMat } = mats;
  const g = new THREE.Group();
  g.name = 'BeauxArtsArchitecturalMillwork';

  // 1. Inlaid Terrazzo & Brass Gallery Floor Medallions
  const medConfigs = [
    { x: -18, z: 0.2, r: 3.1, style: 'geometry' },
    { x: 0, z: 0.2, r: 3.4, style: 'rotunda' },
    { x: 18, z: 0.2, r: 3.1, style: 'matrix' },
  ];
  for (const mc of medConfigs) {
    const med = new THREE.Mesh(
      new THREE.CircleGeometry(mc.r, 48),
      new THREE.MeshStandardMaterial({
        map: makeTerrazzoMedallionTexture(mc.style),
        transparent: true,
        roughness: 0.36,
        metalness: 0.14,
      })
    );
    med.rotation.x = -Math.PI / 2;
    med.position.set(mc.x, 0.014, mc.z);
    med.receiveShadow = true;
    g.add(med);
  }

  // Travertine stone perimeter border strips along north & south walls
  const borderN = new THREE.Mesh(new THREE.PlaneGeometry(53.4, 0.9), travertineMat);
  borderN.rotation.x = -Math.PI / 2;
  borderN.position.set(0, 0.012, -6.85);
  borderN.receiveShadow = true;
  g.add(borderN);

  const borderS = new THREE.Mesh(new THREE.PlaneGeometry(53.4, 0.9), travertineMat);
  borderS.rotation.x = -Math.PI / 2;
  borderS.position.set(0, 0.012, 6.85);
  borderS.receiveShadow = true;
  g.add(borderS);

  // 2. Three-Part Wall Millwork (Walnut Baseboard + Recessed Wainscoting + Dado Rail + Crown Cornice)
  const addWallMillworkSpanZ = (xStart, xEnd, zFace, normalZ) => {
    const len = Math.abs(xEnd - xStart);
    if (len < 0.4) return;
    const cx = (xStart + xEnd) * 0.5;
    const nz = normalZ;

    // Stepped walnut baseboard
    const base = new THREE.Mesh(new THREE.BoxGeometry(len, 0.26, 0.08), walnutMat);
    base.position.set(cx, 0.13, zFace + nz * 0.04);
    g.add(base);

    // Lower wainscot band (0.26m..1.16m)
    const wain = new THREE.Mesh(new THREE.BoxGeometry(len, 0.88, 0.05), wainscotMat);
    wain.position.set(cx, 0.70, zFace + nz * 0.025);
    wain.receiveShadow = true;
    g.add(wain);

    // Wainscot recessed picture-frame moldings every ~2.6m
    const panelCount = Math.max(1, Math.floor(len / 2.6));
    const pSpan = len / panelCount;
    for (let i = 0; i < panelCount; i++) {
      const px = xStart + (i + 0.5) * pSpan;
      const pw = Math.max(0.4, pSpan - 0.46);
      const frameTop = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.04, 0.03), travertineMat);
      frameTop.position.set(px, 1.02, zFace + nz * 0.058);
      g.add(frameTop);
      const frameBot = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.04, 0.03), travertineMat);
      frameBot.position.set(px, 0.38, zFace + nz * 0.058);
      g.add(frameBot);
    }

    // Dado chair rail + slim brass accent line
    const dado = new THREE.Mesh(new THREE.BoxGeometry(len, 0.09, 0.11), travertineMat);
    dado.position.set(cx, 1.18, zFace + nz * 0.055);
    g.add(dado);

    // Multi-stepped Crown Cornice at ceiling junction (y = 6.90..7.18)
    const crownLower = new THREE.Mesh(new THREE.BoxGeometry(len, 0.14, 0.18), travertineMat);
    crownLower.position.set(cx, 6.94, zFace + nz * 0.09);
    g.add(crownLower);
    const crownUpper = new THREE.Mesh(new THREE.BoxGeometry(len, 0.16, 0.28), travertineMat);
    crownUpper.position.set(cx, 7.10, zFace + nz * 0.14);
    g.add(crownUpper);
    const crownBrass = new THREE.Mesh(new THREE.BoxGeometry(len, 0.04, 0.20), brassMat);
    crownBrass.position.set(cx, 6.86, zFace + nz * 0.10);
    g.add(crownBrass);
  };

  // North back wall spans (z = -7.30, facing +Z), respecting Cabin (-21.5) & Episode (±7.35) doorways!
  addWallMillworkSpanZ(-26.8, -22.8, -7.30, 1);
  addWallMillworkSpanZ(-20.2, -8.6, -7.30, 1);
  addWallMillworkSpanZ(-6.1, 6.1, -7.30, 1);
  addWallMillworkSpanZ(8.6, 26.8, -7.30, 1);

  // South front wall spans (z = +7.22, facing -Z), respecting central portico (-3.2..+3.2)
  addWallMillworkSpanZ(-26.8, -3.3, 7.22, -1);
  addWallMillworkSpanZ(3.3, 26.8, 7.22, -1);

  // 3. Fluted Beaux-Arts Columns framing the gallery arches & corners
  const buildColumn = (x, z, radius = 0.26, height = 7.05) => {
    const col = new THREE.Group();
    col.position.set(x, 0, z);

    // Stepped square plinth
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.7, 0.34, radius * 2.7), travertineMat);
    plinth.position.y = 0.17;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    col.add(plinth);

    // Torus base molding
    const baseRing = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.06, 0.045, 8, 20), brassMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.38;
    col.add(baseRing);

    // Fluted-faceted shaft (16-sided classical drum)
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.88, radius * 0.98, height - 0.84, 16),
      travertineMat
    );
    shaft.position.y = 0.38 + (height - 0.84) * 0.5;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    col.add(shaft);

    // Brass neck ring + flared Corinthian-inspired capital abacus
    const neckRing = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.94, 0.04, 8, 20), brassMat);
    neckRing.rotation.x = Math.PI / 2;
    neckRing.position.y = height - 0.46;
    col.add(neckRing);

    const capBell = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.24, radius * 0.90, 0.28, 16),
      travertineMat
    );
    capBell.position.y = height - 0.28;
    col.add(capBell);

    const abacus = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.75, 0.16, radius * 2.75), travertineMat);
    abacus.position.y = height - 0.08;
    col.add(abacus);

    g.add(col);
  };

  // Columns framing the left & right partition archways (both faces) and grand rotunda corners
  for (const cx of [-8.55, -9.45, 8.55, 9.45]) {
    buildColumn(cx, -2.35, 0.24, 7.0);
    buildColumn(cx, 3.35, 0.24, 7.0);
  }
  // Rotunda corner columns inside Gallery 2
  for (const [cx, cz] of [
    [-8.2, -6.7],
    [8.2, -6.7],
    [-8.2, 6.7],
    [8.2, 6.7],
    [-26.2, -6.7],
    [-26.2, 6.7],
    [26.2, -6.7],
    [26.2, 6.7],
  ]) {
    buildColumn(cx, cz, 0.25, 7.0);
  }

  // 4. Sculpted Curved Archivolts + Brass Keystones crowning the main archways & portals
  const addCurvedArchTrim = ({ x, z, radius, axis, lintelY }) => {
    const archGrp = new THREE.Group();
    archGrp.position.set(x, lintelY, z);
    if (axis === 'x') archGrp.rotation.y = Math.PI / 2;

    // Curved stone archivolt ring (upper half-arch)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.14, 10, 28, Math.PI), travertineMat);
    ring.position.set(0, -0.05, 0);
    archGrp.add(ring);

    const brassInner = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.12, 0.04, 8, 28, Math.PI), brassMat);
    brassInner.position.set(0, -0.05, 0);
    archGrp.add(brassInner);

    // Sculpted trapezoidal keystone at top center of the arch
    const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.62), brassMat);
    keystone.position.set(0, radius - 0.02, 0);
    archGrp.add(keystone);

    g.add(archGrp);
  };

  addCurvedArchTrim({ x: -9, z: 0.5, radius: 2.65, axis: 'x', lintelY: 4.35 });
  addCurvedArchTrim({ x: 9, z: 0.5, radius: 2.65, axis: 'x', lintelY: 4.35 });
  addCurvedArchTrim({ x: -7.35, z: -7.45, radius: 1.24, axis: 'z', lintelY: 4.55 });
  addCurvedArchTrim({ x: 7.35, z: -7.45, radius: 1.24, axis: 'z', lintelY: 4.55 });
  addCurvedArchTrim({ x: -21.5, z: -7.45, radius: 1.30, axis: 'z', lintelY: 4.30 });
  addCurvedArchTrim({ x: 0, z: 7.45, radius: 3.15, axis: 'z', lintelY: 4.20 });

  // 5. Interior Open Rotunda Skylight Oculus (Gallery 2) & Coffered Skylight Mullions (Galleries 1 & 3)
  // Ringing the central rotunda ceiling opening with a gilded drum & radial brass skylight ribs!
  const oculusRing = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.24, 12, 48), travertineMat);
  oculusRing.rotation.x = Math.PI / 2;
  oculusRing.position.set(0, 7.12, 0);
  g.add(oculusRing);

  const oculusBrass = new THREE.Mesh(new THREE.TorusGeometry(4.25, 0.07, 10, 48), brassMat);
  oculusBrass.rotation.x = Math.PI / 2;
  oculusBrass.position.set(0, 7.06, 0);
  g.add(oculusBrass);

  // Coffered brass skylight frames over Gallery 1 (-18) & Gallery 3 (+18)
  for (const gx of [-18, 18]) {
    const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 6.6), walnutMat);
    frameL.position.set(gx - 5.7, 7.06, 0.2);
    g.add(frameL);
    const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 6.6), walnutMat);
    frameR.position.set(gx + 5.7, 7.06, 0.2);
    g.add(frameR);
    for (const mz of [-3.0, 0.2, 3.4]) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.16, 0.14), brassMat);
      mullion.position.set(gx, 7.08, mz);
      g.add(mullion);
    }
    for (const mx of [-2.8, 0, 2.8]) {
      const cross = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 6.5), brassMat);
      cross.position.set(gx + mx, 7.08, 0.2);
      g.add(cross);
    }
  }

  // 6. Hanging Warm-Brass Museum Chandelier Pendants in each gallery
  const addPendantChandelier = (x, z, dropY = 5.55) => {
    const p = new THREE.Group();
    p.position.set(x, 0, z);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 7.18 - dropY, 8), brassMat);
    rod.position.y = dropY + (7.18 - dropY) * 0.5;
    p.add(rod);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.045, 10, 32), brassMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = dropY;
    p.add(ring);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const gx = Math.cos(a) * 0.92;
      const gz = Math.sin(a) * 0.92;
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), globeLampMat);
      globe.position.set(gx, dropY - 0.14, gz);
      p.add(globe);
    }
    g.add(p);
  };

  addPendantChandelier(-18, 0.2, 5.6);
  addPendantChandelier(0, 0.2, 5.75);
  addPendantChandelier(18, 0.2, 5.6);

  // 7. Slim Brass Picture Lights above hero wall painting slots
  const pictureLightXs = [-17.6, -14.2, -11.0, -4.4, 0, 4.4];
  for (const px of pictureLightXs) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.36), brassMat);
    arm.position.set(px, 4.65, -7.12);
    g.add(arm);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.35, 10), brassMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(px, 4.65, -6.94);
    g.add(bar);
  }

  archGroup.add(g);
  return g;
}

/**
 * Real Working Double-Leaf Hinged Museum Doors.
 * Every doorway has two articulated oak/brass/glass door leaves on true hinge pivots:
 *  - Automatically swings smoothly open away from Visitor, Mook, or Mush on approach
 *  - Opens wide on click and returns exact walk-through waypoints across the threshold
 *  - Tracks live open/closed states for Mook's Brain situational awareness
 */
export class MuseumDoorSystem {
  constructor(mats) {
    this.mats = mats;
    this.doors = [];
    this.clickableMeshes = [];
    this._hoveredDoor = null;
  }

  addDoor({ id, parent, axis, x, z, width, height, sidePos, sideNeg, woodStyle = 'brass' }) {
    const { walnutMat, brassMat, doorGlassMat } = this.mats;
    const frameMat = woodStyle === 'oak' ? walnutMat : brassMat;
    const panelMat = woodStyle === 'oak' ? walnutMat : new THREE.MeshStandardMaterial({ color: 0x3b2c26, roughness: 0.48, metalness: 0.25 });

    const root = new THREE.Group();
    root.name = `WorkingDoor_${id}`;
    root.position.set(x, 0, z);
    if (axis === 'x') root.rotation.y = Math.PI / 2;

    const leafW = Math.max(0.75, width * 0.49);
    const leafH = Math.min(height, 4.15);
    const leafT = 0.075;

    const buildLeaf = (sideSign) => {
      // Hinge pivot sits at the outer jamb (sideSign = -1 -> left jamb, +1 -> right jamb)
      const pivot = new THREE.Group();
      pivot.position.set(sideSign * (width * 0.5), 0, 0);

      const innerOffset = -sideSign * (leafW * 0.5);

      // Outer brass/walnut perimeter stiles & rails
      const bottomPanel = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.04, 1.12, leafT), panelMat);
      bottomPanel.position.set(innerOffset, 0.58, 0);
      bottomPanel.castShadow = true;
      pivot.add(bottomPanel);

      const topRail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.04, 0.16, leafT), frameMat);
      topRail.position.set(innerOffset, leafH - 0.08, 0);
      pivot.add(topRail);

      const midRail = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.04, 0.12, leafT), frameMat);
      midRail.position.set(innerOffset, 1.18, 0);
      pivot.add(midRail);

      const hingeStile = new THREE.Mesh(new THREE.BoxGeometry(0.12, leafH, leafT), frameMat);
      hingeStile.position.set(-sideSign * 0.06, leafH * 0.5, 0);
      pivot.add(hingeStile);

      const lockStile = new THREE.Mesh(new THREE.BoxGeometry(0.12, leafH, leafT), frameMat);
      lockStile.position.set(-sideSign * (leafW - 0.06), leafH * 0.5, 0);
      pivot.add(lockStile);

      // Translucent glazed glass lite + slender brass French muntin crossbars
      const glassH = leafH - 1.38;
      const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(leafW - 0.24, glassH), doorGlassMat);
      glassPane.position.set(innerOffset, 1.24 + glassH * 0.5, 0);
      pivot.add(glassPane);

      const vMuntin = new THREE.Mesh(new THREE.BoxGeometry(0.035, glassH, 0.03), brassMat);
      vMuntin.position.set(innerOffset, 1.24 + glassH * 0.5, 0);
      pivot.add(vMuntin);

      for (const frac of [0.33, 0.66]) {
        const hMuntin = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.22, 0.035, 0.03), brassMat);
        hMuntin.position.set(innerOffset, 1.24 + glassH * frac, 0);
        pivot.add(hMuntin);
      }

      // Sculpted brass push/pull door handles on BOTH faces of the leaf
      const handleX = -sideSign * (leafW - 0.20);
      for (const zDir of [-1, 1]) {
        const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 8), brassMat);
        handleBar.position.set(handleX, 1.18, zDir * 0.085);
        pivot.add(handleBar);
        for (const hy of [1.01, 1.35]) {
          const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.07, 6), brassMat);
          stand.rotation.x = Math.PI / 2;
          stand.position.set(handleX, hy, zDir * 0.05);
          pivot.add(stand);
        }
      }

      // Clickable bounding plane mounted onto the leaf so clicking anywhere on the leaf hits it cleanly
      const hitMesh = new THREE.Mesh(
        new THREE.BoxGeometry(leafW, leafH, 0.22),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
      );
      hitMesh.position.set(innerOffset, leafH * 0.5, 0);
      pivot.add(hitMesh);

      return { pivot, hitMesh, sideSign };
    };

    const leftLeaf = buildLeaf(-1);
    const rightLeaf = buildLeaf(1);
    root.add(leftLeaf.pivot);
    root.add(rightLeaf.pivot);

    // Subtle warm-brass inlaid floor threshold strip (brightens on hover!)
    const thresholdMat = new THREE.MeshBasicMaterial({
      color: 0xc29563,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const threshold = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(1.6, width - 0.2), 0.72), thresholdMat);
    threshold.rotation.x = -Math.PI / 2;
    threshold.position.set(0, 0.019, 0);
    root.add(threshold);

    // Full-aperture transparent portal catcher (so even when the doors are swung wide open, clicking the open doorway still walks you through!)
    const apertureMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide })
    );
    apertureMesh.position.set(0, height * 0.5, 0);
    root.add(apertureMesh);

    const doorRecord = {
      id,
      axis,
      x,
      z,
      width,
      height,
      sidePos,
      sideNeg,
      root,
      leftLeaf,
      rightLeaf,
      thresholdMat,
      openAmount: 0,
      targetOpen: 0,
      swingDir: 1, // +1 or -1: swings away from approaching person
      manualHoldTimer: 0,
    };

    leftLeaf.hitMesh.userData = { workingDoor: doorRecord };
    rightLeaf.hitMesh.userData = { workingDoor: doorRecord };
    apertureMesh.userData = { workingDoor: doorRecord };
    this.clickableMeshes.push(leftLeaf.hitMesh, rightLeaf.hitMesh, apertureMesh);

    (parent || null)?.add(root);
    this.doors.push(doorRecord);
    return doorRecord;
  }

  /**
   * Computes which side of a door is the FAR side relative to `refPos`, and opens the door away from `refPos`.
   */
  resolveDestination(door, refPos) {
    if (!door) return null;
    const isNegSide = door.axis === 'x' ? refPos.x <= door.x : refPos.z <= door.z;
    const dest = isNegSide ? door.sidePos : door.sideNeg;
    return {
      door,
      ...dest,
      swingDir: isNegSide ? 1 : -1,
    };
  }

  openDoor(door, refPos = null, holdSeconds = 4.2) {
    if (!door) return;
    if (refPos) {
      const isNegSide = door.axis === 'x' ? refPos.x <= door.x : refPos.z <= door.z;
      door.swingDir = isNegSide ? 1 : -1;
    }
    door.manualHoldTimer = Math.max(door.manualHoldTimer, holdSeconds);
    door.targetOpen = 1.0;
  }

  setHoveredDoor(door) {
    if (this._hoveredDoor === door) return;
    if (this._hoveredDoor?.thresholdMat) {
      this._hoveredDoor.thresholdMat.opacity = 0.42;
      this._hoveredDoor.thresholdMat.color.setHex(0xc29563);
    }
    this._hoveredDoor = door || null;
    if (this._hoveredDoor?.thresholdMat) {
      this._hoveredDoor.thresholdMat.opacity = 0.88;
      this._hoveredDoor.thresholdMat.color.setHex(0xffe082);
    }
  }

  /**
   * Animates all hinged double doors smoothly based on proximity to Visitor, Mook, and Mush,
   * plus any click-triggered manual hold timer.
   */
  update(dt, actors = []) {
    const maxAngle = 1.72; // ~98 degrees wide open!
    for (const d of this.doors) {
      if (d.manualHoldTimer > 0) {
        d.manualHoldTimer = Math.max(0, d.manualHoldTimer - dt);
      }

      let nearestDist = Infinity;
      let nearestActor = null;
      for (const a of actors) {
        if (!a) continue;
        const dist = Math.hypot(a.x - d.x, a.z - d.z);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearestActor = a;
        }
      }

      const proximityOpen = nearestDist < 3.45;
      if (proximityOpen && nearestActor && d.openAmount < 0.15) {
        const isNegSide = d.axis === 'x' ? nearestActor.x <= d.x : nearestActor.z <= d.z;
        d.swingDir = isNegSide ? 1 : -1;
      }

      d.targetOpen = proximityOpen || d.manualHoldTimer > 0 ? 1.0 : 0.0;
      const speed = d.targetOpen > d.openAmount ? 5.8 : 2.8;
      d.openAmount += (d.targetOpen - d.openAmount) * Math.min(1, dt * speed);
      if (Math.abs(d.openAmount - d.targetOpen) < 0.005) d.openAmount = d.targetOpen;

      const angle = d.openAmount * maxAngle * d.swingDir;
      // Left leaf swings outward (-angle), right leaf swings symmetrically (+angle)
      d.leftLeaf.pivot.rotation.y = -angle;
      d.rightLeaf.pivot.rotation.y = angle;
    }
  }

  getDoorSummary() {
    return this.doors.map((d) => ({
      id: d.id,
      x: d.x,
      z: d.z,
      isOpen: d.openAmount > 0.35,
      openAmount: Number(d.openAmount.toFixed(2)),
      leadsPos: d.sidePos?.label || '',
      leadsNeg: d.sideNeg?.label || '',
    }));
  }
}
