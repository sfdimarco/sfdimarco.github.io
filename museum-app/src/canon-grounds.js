/**
 * src/canon-grounds.js
 * Sunlit Beaux-Arts Museum Sculpture Garden & Council's Planet Exterior Grounds,
 * honoring every landmark from mmaPlanetDress() and mmaMuseumPlanet() in museum-rig.js:
 *  - Procedural sunlit gradient Sky Dome, warm sun glow, drifting clouds & rolling horizon hills
 *  - Travertine & cobblestone Cross-Axis Plaza linking the Grand Portico, Council's Ring & GEO's Pool
 *  - 4 swaying bitmask facade banners (1000, 0100, 0010, 0001)
 *  - Animated GEO Quadtree Monolith (Y_LOOP recursive quadrants ticking live) in beveled granite frame
 *  - "PLEASE DO NOT EAT THE RECTANGLES" carved forecourt plaque
 *  - GEO's Dusk Reflecting Pool with tiered brass water fountain, animated ripples, lily pads & slatted benches
 *  - The Council's Ring (13 chamfered SYN-digit standing stones + central stone hearth compass)
 *  - The Bus Stop (with no bus) — timber-and-glass waiting shelter, bench & schedule
 *  - 8 waving SYN-digit flags + layered blooming Quadtree flower beds
 *  - Sculpted multi-canopy Cherry Blossom, Autumn Maple, Cypress & spotted Toadstool Mushroom trees
 *  - Distant stylized Mowersville WFC cottage cluster nestled on the east meadow ridge
 */

import * as THREE from 'three';

const MM_DIG = {
  0: '#10A6B8',
  1: '#D7263D',
  2: '#2455D3',
  3: '#F2C230',
  4: '#2FA84F',
  5: '#F08A2A',
  6: '#8A4BD6',
  7: '#F06AA8',
  8: '#F3EFE6',
  9: '#221C29',
};

function makeSignTexture(lines, { bg = '#fbf6ec', fg = '#241a16', border = '#b98e62', w = 512, h = 192 } = {}) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, w - 10, h - 10);

  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const step = h / (lines.length + 1);
  lines.forEach((line, i) => {
    ctx.font = `800 ${lines.length === 1 ? 74 : lines.length === 2 ? 36 : 26}px ui-monospace, "SF Mono", Menlo, monospace`;
    ctx.fillText(line, w / 2, step * (i + 1), w - 32);
  });

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSkyDomeTexture() {
  const cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = 512;
  const ctx = cv.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#4d8ec4');
  grad.addColorStop(0.28, '#87c1e6');
  grad.addColorStop(0.46, '#cfe5f3');
  grad.addColorStop(0.54, '#f7ebd9');
  grad.addColorStop(0.62, '#e8dcc7');
  grad.addColorStop(1.0, '#8db976');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft warm Council's Planet sunlit glow band near horizon
  const sunGrad = ctx.createRadialGradient(340, 215, 8, 340, 215, 115);
  sunGrad.addColorStop(0, 'rgba(255, 250, 224, 0.95)');
  sunGrad.addColorStop(0.25, 'rgba(255, 232, 180, 0.48)');
  sunGrad.addColorStop(1, 'rgba(255, 232, 180, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCobblePlazaTexture() {
  const cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = 512;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#c8baa4';
  ctx.fillRect(0, 0, 512, 512);

  const tones = ['#dfd4c2', '#d5c7b2', '#e5dbc9', '#cec0aa', '#d9ccb8'];
  const rows = 12;
  const cols = 8;
  const rh = 512 / rows;
  const cw = 512 / cols;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      ctx.fillStyle = tones[(r * 7 + c * 11 + 100) % tones.length];
      ctx.fillRect(c * cw + offset + 3, r * rh + 3, cw - 6, rh - 6);
      ctx.strokeStyle = 'rgba(110, 92, 72, 0.22)';
      ctx.lineWidth = 2;
      ctx.strokeRect(c * cw + offset + 3, r * rh + 3, cw - 6, rh - 6);
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 3);
  return tex;
}

export class CanonMuseumGrounds {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'CanonMuseumGrounds';

    this.swayBanners = [];
    this.waveFlags = [];
    this.clouds = [];
    this.waterRipples = [];
    this.fountainJets = [];

    // Animated GEO Quadtree Monolith canvas (Y_LOOP)
    this.monolithCanvas = document.createElement('canvas');
    this.monolithCanvas.width = 512;
    this.monolithCanvas.height = 512;
    this.monolithCtx = this.monolithCanvas.getContext('2d');
    this.monolithTex = new THREE.CanvasTexture(this.monolithCanvas);
    this.monolithTex.colorSpace = THREE.SRGBColorSpace;
    this._lastMonolithStep = -1;

    this._buildAll();
    this._drawMonolith(0);
  }

  _buildAll() {
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.30, metalness: 0.78 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe2d8c8, roughness: 0.74, metalness: 0.06 });
    const warmStoneMat = new THREE.MeshStandardMaterial({ color: 0xd1c3ae, roughness: 0.78, metalness: 0.05 });
    const darkIronMat = new THREE.MeshStandardMaterial({ color: 0x333842, roughness: 0.42, metalness: 0.72 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8f6342, roughness: 0.72 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x5c3e29, roughness: 0.8 });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xffefc4, toneMapped: false });

    // 0. SUNLIT COUNCIL'S PLANET SKY DOME, DRIFTING CLOUDS & ROLLING HORIZON HILLS
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(185, 32, 20),
      new THREE.MeshBasicMaterial({ map: makeSkyDomeTexture(), side: THREE.BackSide, fog: false, toneMapped: false })
    );
    skyDome.position.set(0, 6, -14);
    this.group.add(skyDome);

    // Stylized sunlit clouds drifting gently across the upper sky
    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xfffaf2, transparent: true, opacity: 0.84, fog: false });
    const cloudSpecs = [
      [-42, 34, -36, 1.3], [28, 38, -48, 1.5], [56, 32, 18, 1.2],
      [-55, 36, 26, 1.4], [4, 40, 58, 1.6], [-22, 33, 62, 1.1],
    ];
    for (const [cx, cy, cz, sc] of cloudSpecs) {
      const cg = new THREE.Group();
      cg.position.set(cx, cy, cz);
      for (const [ox, oy, oz, r] of [[0, 0, 0, 5.2], [-4.5, -0.6, 0.8, 3.8], [4.8, -0.5, -0.6, 4.1], [1.2, 1.4, -0.4, 3.6]]) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r * sc, 12, 8), cloudMat);
        puff.scale.set(1.3, 0.58, 0.9);
        puff.position.set(ox * sc, oy * sc, oz * sc);
        cg.add(puff);
      }
      this.group.add(cg);
      this.clouds.push({ group: cg, baseX: cx, speed: 0.35 + (Math.abs(cz) % 5) * 0.08 });
    }

    // Layered rolling meadow hills & distant lavender-sage ridges ringing the far horizon
    // (centered on the full estate (0, -14) at r >= 104m so ZERO hill can ever clip ANY gallery, wing, Episode Wing, or Cabin!)
    const nearHillMat = new THREE.MeshStandardMaterial({ color: 0x6ea858, roughness: 0.94 });
    const midHillMat = new THREE.MeshStandardMaterial({ color: 0x6c9c72, roughness: 0.96 });
    const farRidgeMat = new THREE.MeshStandardMaterial({ color: 0x8ea6b5, roughness: 0.98 });
    const hillCount = 28;
    for (let i = 0; i < hillCount; i++) {
      const a = (i / hillCount) * Math.PI * 2;
      const distX = 104 + (i % 3) * 14;
      const distZ = 106 + (i % 3) * 14;
      const rad = 18 + (i % 3) * 3.5;
      const hScale = 0.28 + (i % 3) * 0.11;
      const hill = new THREE.Mesh(
        new THREE.SphereGeometry(rad, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
        i % 3 === 0 ? nearHillMat : i % 3 === 1 ? midHillMat : farRidgeMat
      );
      hill.scale.set(1.25, hScale, 1.15);
      hill.position.set(Math.cos(a) * distX, -0.35, -14 + Math.sin(a) * distZ);
      this.group.add(hill);
    }

    // 0b. COBBLESTONE CROSS-AXIS SCULPTURE PLAZA (honoring GEO's Cross-Axis Forecourt in museum-rig.js!)
    const cobbleMat = new THREE.MeshStandardMaterial({
      map: makeCobblePlazaTexture(),
      roughness: 0.80,
      metalness: 0.04,
    });
    // East-West grand sculpture garden avenue (x in [-24, +24], z = 18.4)
    const crossAve = new THREE.Mesh(new THREE.BoxGeometry(46, 0.07, 4.4), cobbleMat);
    crossAve.position.set(0, -0.015, 18.4);
    crossAve.receiveShadow = true;
    this.group.add(crossAve);

    for (const cz of [16.15, 20.65]) {
      const curbL = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.11, 0.14), warmStoneMat);
      curbL.position.set(-13.8, 0.02, cz);
      this.group.add(curbL);
      const curbR = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.11, 0.14), warmStoneMat);
      curbR.position.set(13.8, 0.02, cz);
      this.group.add(curbR);
    }

    // Circular cobblestone compass terrace where North-South promenade meets East-West avenue (x = 0, z = 18.4)
    const compassDisc = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.8, 0.09, 36), stoneMat);
    compassDisc.position.set(0, 0.0, 18.4);
    compassDisc.receiveShadow = true;
    this.group.add(compassDisc);
    const compassBrass = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.055, 8, 48), brassMat);
    compassBrass.rotation.x = Math.PI / 2;
    compassBrass.position.set(0, 0.05, 18.4);
    this.group.add(compassBrass);

    // 1. FOUR SWAYING BITMASK GALLERY BANNERS on the south facade (z = +7.92)
    const banners = [
      { mask: '1000', dig: 8, x: 7.4 },
      { mask: '0100', dig: 4, x: 10.2 },
      { mask: '0010', dig: 2, x: 13.0 },
      { mask: '0001', dig: 1, x: 15.8 },
    ];
    banners.forEach((b, i) => {
      const col = MM_DIG[b.dig];
      const fg = b.dig === 8 ? '#3a3040' : '#fff8f0';
      const tex = makeSignTexture([b.mask], { bg: col, fg, border: '#120c16', w: 256, h: 480 });

      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.3, 10), brassMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(b.x, 5.45, 7.95);
      this.group.add(rod);

      const cloth = new THREE.Mesh(
        new THREE.PlaneGeometry(2.0, 3.8),
        new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.65 })
      );
      cloth.position.set(b.x, 3.55, 7.98);
      this.group.add(cloth);
      this.swayBanners.push({ mesh: cloth, phase: i * 1.1 });
    });

    // 2. FORECOURT CARVED STONE PLANTERS & LAYERED TOPIARY URNS flanking the grand entrance steps
    for (const sx of [-6.4, 6.4]) {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.20, 1.36), warmStoneMat);
      plinth.position.set(sx, 0.10, 11.2);
      this.group.add(plinth);
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.62, 1.12), stoneMat);
      box.position.set(sx, 0.50, 11.2);
      box.castShadow = true;
      this.group.add(box);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.12, 1.26), brassMat);
      rim.position.set(sx, 0.85, 11.2);
      this.group.add(rim);

      // Sculpted tiered boxwood topiary + floral trim
      const bush1 = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.62, 1),
        new THREE.MeshStandardMaterial({ color: 0x4b8048, roughness: 0.84 })
      );
      bush1.position.set(sx, 1.26, 11.2);
      bush1.castShadow = true;
      this.group.add(bush1);
      const bush2 = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.38, 1),
        new THREE.MeshStandardMaterial({ color: 0x5d9656, roughness: 0.82 })
      );
      bush2.position.set(sx, 1.88, 11.2);
      this.group.add(bush2);
    }

    // 3. "PLEASE DO NOT EAT THE RECTANGLES" CARVED FORECOURT SIGN (x = -10.5, z = 14.5)
    const eatFoot = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.20, 0.65), warmStoneMat);
    eatFoot.position.set(-10.5, 0.10, 14.5);
    this.group.add(eatFoot);
    const eatBoard = new THREE.Mesh(new THREE.BoxGeometry(3.35, 1.48, 0.28), stoneMat);
    eatBoard.position.set(-10.5, 0.92, 14.5);
    eatBoard.castShadow = true;
    this.group.add(eatBoard);

    const eatTex = makeSignTexture(['PLEASE DO NOT', 'EAT THE RECTANGLES'], {
      bg: '#fbf6ec',
      fg: '#332219',
      border: '#b98e62',
      w: 512,
      h: 224,
    });
    const eatFace = new THREE.Mesh(
      new THREE.PlaneGeometry(3.16, 1.30),
      new THREE.MeshBasicMaterial({ map: eatTex, toneMapped: false })
    );
    eatFace.position.set(-10.5, 0.94, 14.66);
    this.group.add(eatFace);

    // 4. ANIMATED GEO QUADTREE MONOLITH in the East Forecourt (x = +10.5, z = 15.0)
    const monStep = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.22, 1.9), warmStoneMat);
    monStep.position.set(10.5, 0.11, 15.0);
    this.group.add(monStep);
    const monPlinth = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.72, 1.2), stoneMat);
    monPlinth.position.set(10.5, 0.56, 15.0);
    monPlinth.castShadow = true;
    this.group.add(monPlinth);

    const monBody = new THREE.Mesh(
      new THREE.BoxGeometry(4.36, 4.36, 0.40),
      new THREE.MeshStandardMaterial({ color: 0x1a1420, roughness: 0.40, metalness: 0.35 })
    );
    monBody.position.set(10.5, 3.08, 15.0);
    monBody.castShadow = true;
    this.group.add(monBody);

    const monBrass = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.10, 0.48), brassMat);
    monBrass.position.set(10.5, 5.30, 15.0);
    this.group.add(monBrass);

    const monScreenFront = new THREE.Mesh(
      new THREE.PlaneGeometry(4.0, 4.0),
      new THREE.MeshBasicMaterial({ map: this.monolithTex, toneMapped: false })
    );
    monScreenFront.position.set(10.5, 3.08, 15.22);
    this.group.add(monScreenFront);

    const monScreenBack = monScreenFront.clone();
    monScreenBack.rotation.y = Math.PI;
    monScreenBack.position.set(10.5, 3.08, 14.78);
    this.group.add(monScreenBack);

    // 5. GEO'S DUSK REFLECTING POOL & TIERED BRASS WATER FOUNTAIN (x = +10.5, z = 22.8)
    const poolBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.16, 4.6), warmStoneMat);
    poolBase.position.set(10.5, 0.08, 22.8);
    this.group.add(poolBase);

    // Carved stone coping walls forming a real basin around the shimmering water
    const wallN = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.36, 0.34), stoneMat);
    wallN.position.set(10.5, 0.26, 20.72);
    this.group.add(wallN);
    const wallS = wallN.clone();
    wallS.position.z = 24.88;
    this.group.add(wallS);
    const wallW = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 4.5), stoneMat);
    wallW.position.set(7.27, 0.26, 22.8);
    this.group.add(wallW);
    const wallE = wallW.clone();
    wallE.position.x = 13.73;
    this.group.add(wallE);

    const poolWater = new THREE.Mesh(
      new THREE.PlaneGeometry(6.14, 3.84),
      new THREE.MeshStandardMaterial({
        color: 0x4f7e9e,
        emissive: 0x263f59,
        emissiveIntensity: 0.38,
        roughness: 0.07,
        metalness: 0.72,
      })
    );
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(10.5, 0.32, 22.8);
    this.group.add(poolWater);

    // Dusk rose reflection sheen + animated concentric water ripples
    const duskBand = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 1.25),
      new THREE.MeshBasicMaterial({ color: 0xdf9ea8, transparent: true, opacity: 0.34 })
    );
    duskBand.rotation.x = -Math.PI / 2;
    duskBand.position.set(10.5, 0.33, 22.1);
    this.group.add(duskBand);

    for (let ri = 0; ri < 3; ri++) {
      const ripple = new THREE.Mesh(
        new THREE.TorusGeometry(0.55 + ri * 0.42, 0.018, 6, 32),
        new THREE.MeshBasicMaterial({ color: 0xe4f5ff, transparent: true, opacity: 0.55 })
      );
      ripple.rotation.x = Math.PI / 2;
      ripple.position.set(10.5, 0.34, 22.8);
      this.group.add(ripple);
      this.waterRipples.push({ mesh: ripple, phase: ri * 2.1 });
    }

    // Tiered brass sculpture fountain rising from the center of GEO's Dusk Pool
    const fPed = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.65, 16), stoneMat);
    fPed.position.set(10.5, 0.52, 22.8);
    this.group.add(fPed);
    const fBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.24, 0.22, 20), brassMat);
    fBowl.position.set(10.5, 0.92, 22.8);
    this.group.add(fBowl);
    const fSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.55, 12), brassMat);
    fSpire.position.set(10.5, 1.24, 22.8);
    this.group.add(fSpire);

    // Animated glistening water beads arcing out of the brass fountain spire
    const dropMat = new THREE.MeshBasicMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.85, toneMapped: false });
    for (let j = 0; j < 8; j++) {
      const ang = (j / 8) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), dropMat);
      this.group.add(bead);
      this.fountainJets.push({ mesh: bead, ang, phase: j * 0.38 });
    }

    // Floating botanical lily pads on the water
    const padMat = new THREE.MeshStandardMaterial({ color: 0x458b4e, roughness: 0.72 });
    for (const [lx, lz, lr] of [[8.3, 21.8, 0.26], [8.8, 22.2, 0.19], [12.5, 23.7, 0.28], [12.0, 23.9, 0.18]]) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(lr, lr, 0.02, 14), padMat);
      pad.position.set(lx, 0.335, lz);
      this.group.add(pad);
    }

    // Slatted oak-and-iron park benches with backrests & armrests!
    const addBench = (bx, bz, rotY = 0) => {
      const bg = new THREE.Group();
      bg.position.set(bx, 0, bz);
      bg.rotation.y = rotY;
      // Seat slats
      for (const sz of [-0.14, 0.04, 0.22]) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.055, 0.14), woodMat);
        slat.position.set(0, 0.46, sz);
        slat.castShadow = true;
        bg.add(slat);
      }
      // Angled backrest slats
      for (const by of [0.68, 0.86]) {
        const back = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.13, 0.05), woodMat);
        back.position.set(0, by, -0.25);
        back.rotation.x = -0.18;
        bg.add(back);
      }
      // Wrought-iron legs & curved armrests
      for (const lx of [-0.88, 0.88]) {
        const legF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.08), darkIronMat);
        legF.position.set(lx, 0.23, 0.20);
        bg.add(legF);
        const legB = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 0.08), darkIronMat);
        legB.position.set(lx, 0.46, -0.22);
        bg.add(legB);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.50), darkIronMat);
        arm.position.set(lx, 0.64, 0.0);
        bg.add(arm);
      }
      this.group.add(bg);
    };
    addBench(5.8, 22.8, Math.PI / 2);
    addBench(15.2, 22.8, -Math.PI / 2);
    addBench(-12.6, 24.4, 0);

    // 6. THE BUS STOP WITH NO BUS — TIMBER & GLASS SHELTER + SCHEDULE (x = -10.5, z = 24.4)
    const shelter = new THREE.Group();
    shelter.position.set(-12.6, 0, 24.6);
    const sBase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.10, 1.8), stoneMat);
    sBase.position.y = 0.05;
    shelter.add(sBase);
    for (const [px, pz] of [[-1.45, -0.72], [1.45, -0.72], [-1.45, 0.72], [1.45, 0.72]]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.55, 0.11), darkWoodMat);
      post.position.set(px, 1.32, pz);
      shelter.add(post);
    }
    const sBackGlass = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 2.1, 0.05),
      new THREE.MeshStandardMaterial({ color: 0xbfe7f5, transparent: true, opacity: 0.35, roughness: 0.12 })
    );
    sBackGlass.position.set(0, 1.35, -0.72);
    shelter.add(sBackGlass);
    const sRoof = new THREE.Mesh(new THREE.BoxGeometry(3.75, 0.14, 2.15), darkWoodMat);
    sRoof.position.set(0, 2.66, 0);
    sRoof.rotation.x = 0.10;
    sRoof.castShadow = true;
    shelter.add(sRoof);
    const schedTex = makeSignTexture(['BUS SCHEDULE', 'NEXT BUS: NEVER', 'ENJOY THE MUSEUM'], {
      bg: '#fbf6ec',
      fg: '#2a1f1c',
      border: '#2455D3',
      w: 384,
      h: 220,
    });
    const sched = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.56),
      new THREE.MeshBasicMaterial({ map: schedTex, toneMapped: false })
    );
    sched.position.set(0.82, 1.55, -0.68);
    shelter.add(sched);
    this.group.add(shelter);

    const busPole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 2.95, 8), darkIronMat);
    busPole.position.set(-10.1, 1.48, 24.4);
    this.group.add(busPole);
    const busTex = makeSignTexture(['BUS'], { bg: MM_DIG[2], fg: '#fff8f0', border: '#120c16', w: 256, h: 160 });
    const busSign = new THREE.Mesh(
      new THREE.BoxGeometry(1.08, 0.70, 0.09),
      new THREE.MeshBasicMaterial({ map: busTex, toneMapped: false })
    );
    busSign.position.set(-10.1, 2.60, 24.4);
    this.group.add(busSign);

    // 7. THE COUNCIL'S RING — 13 CHAMFERED STANDING STONES & STONE COMPASS DAIS (cx = -22, cz = 18.4)
    const ringDigs = [1, 2, 4, 5, 6, 7, 8, 0, 9, 1, 2, 4, 6];
    const ringOuter = new THREE.Mesh(new THREE.CylinderGeometry(6.1, 6.4, 0.12, 36), warmStoneMat);
    ringOuter.position.set(-22, 0.04, 18.4);
    ringOuter.receiveShadow = true;
    this.group.add(ringOuter);
    const ringPad = new THREE.Mesh(
      new THREE.CylinderGeometry(5.5, 5.65, 0.10, 36),
      new THREE.MeshStandardMaterial({ color: 0x302739, roughness: 0.84 })
    );
    ringPad.position.set(-22, 0.08, 18.4);
    this.group.add(ringPad);

    // Center brass astrolabe altar inside The Council's Ring
    const altarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.85, 0.45, 16), stoneMat);
    altarBase.position.set(-22, 0.30, 18.4);
    this.group.add(altarBase);
    const altarRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 10, 28), brassMat);
    altarRing.position.set(-22, 1.05, 18.4);
    altarRing.rotation.x = 0.45;
    this.group.add(altarRing);

    ringDigs.forEach((dig, i) => {
      const a = ((i + 0.5) / 13) * Math.PI * 2;
      const sx = -22 + Math.cos(a) * 4.85;
      const sz = 18.4 + Math.sin(a) * 4.85;
      const h = 1.75 + ((i * 37) % 10) * 0.09;

      const sFoot = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.22, 0.62), warmStoneMat);
      sFoot.position.set(sx, 0.20, sz);
      sFoot.lookAt(-22, 0.20, 18.4);
      this.group.add(sFoot);

      const stone = new THREE.Mesh(new THREE.BoxGeometry(0.76, h, 0.44), stoneMat);
      stone.position.set(sx, 0.22 + h / 2, sz);
      stone.lookAt(-22, 0.22 + h / 2, 18.4);
      stone.castShadow = true;
      this.group.add(stone);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(0.80, 0.14, 0.48),
        new THREE.MeshBasicMaterial({ color: MM_DIG[dig], toneMapped: false })
      );
      cap.position.set(sx, 0.22 + h + 0.07, sz);
      cap.lookAt(-22, 0.22 + h + 0.07, 18.4);
      this.group.add(cap);
    });

    // 8. EIGHT WAVING SYN-DIGIT FLAGS WITH BRASS FINIALS lining the courtyard flanks
    const flags = [
      [-17.2, 12.6, 8], [-17.2, 15.8, 2], [-17.2, 21.2, 4], [-17.2, 24.8, 1],
      [17.2, 12.6, 0], [17.2, 15.8, 5], [17.2, 21.2, 7], [17.2, 24.8, 6],
    ];
    flags.forEach(([fx, fz, dig], i) => {
      const fBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.35, 10), stoneMat);
      fBase.position.set(fx, 0.175, fz);
      this.group.add(fBase);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 6.2, 8), darkIronMat);
      pole.position.set(fx, 3.15, fz);
      this.group.add(pole);
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), brassMat);
      finial.position.set(fx, 6.32, fz);
      this.group.add(finial);

      const flagMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.75, 0.96, 6, 1),
        new THREE.MeshStandardMaterial({ color: MM_DIG[dig], side: THREE.DoubleSide, roughness: 0.6 })
      );
      flagMesh.position.set(fx + 0.9, 5.60, fz);
      this.group.add(flagMesh);
      this.waveFlags.push({ mesh: flagMesh, phase: i * 0.9 });
    });

    // 9. ORNATE WROUGHT-IRON MUSEUM STREETLAMPS along the Cross-Axis Sculpture Avenue
    for (const [lx, lz] of [[-14.8, 16.0], [-14.8, 20.8], [14.8, 16.0], [14.8, 20.8], [-6.2, 27.6], [6.2, 27.6]]) {
      const lg = new THREE.Group();
      lg.position.set(lx, 0, lz);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.45, 10), darkIronMat);
      ped.position.y = 0.225;
      lg.add(ped);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 3.1, 10), darkIronMat);
      shaft.position.y = 1.95;
      lg.add(shaft);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 6, 14), brassMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 3.45;
      lg.add(collar);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), lampGlowMat);
      globe.position.y = 3.68;
      lg.add(globe);
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.16, 10), darkIronMat);
      hood.position.y = 3.94;
      lg.add(hood);
      this.group.add(lg);
    }

    // 10. LUSH RAISED QUADTREE FLOWER BEDS (limestone border + mulch + boxwoods + SYN-colored flowers!)
    const bedSpots = [[-13.8, 13.6], [13.8, 11.4], [-22.0, 26.8], [21.5, 22.8]];
    const flowerCols = [0xf2c230, 0xf06aa8, 0x2455d3, 0xf08a2a, 0xfff6e8, 0x8a4bd6];
    const bushMatA = new THREE.MeshStandardMaterial({ color: 0x457d44, roughness: 0.86 });
    const bushMatB = new THREE.MeshStandardMaterial({ color: 0x5c9652, roughness: 0.84 });
    for (const [bx, bz] of bedSpots) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, 3.2), stoneMat);
      curb.position.set(bx, 0.12, bz);
      this.group.add(curb);
      const soil = new THREE.Mesh(
        new THREE.BoxGeometry(4.0, 0.26, 2.8),
        new THREE.MeshStandardMaterial({ color: 0x4b382c, roughness: 0.96 })
      );
      soil.position.set(bx, 0.13, bz);
      this.group.add(soil);
      for (let k = 0; k < 10; k++) {
        const fx = bx - 1.55 + (k % 5) * 0.78;
        const fz = bz - 0.65 + Math.floor(k / 5) * 1.3;
        const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), k % 2 === 0 ? bushMatA : bushMatB);
        tuft.position.set(fx, 0.36, fz);
        this.group.add(tuft);
        const bloom = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 8, 6),
          new THREE.MeshStandardMaterial({ color: flowerCols[k % flowerCols.length], roughness: 0.72 })
        );
        bloom.position.set(fx + ((k % 3) - 1) * 0.08, 0.62, fz);
        this.group.add(bloom);
      }
    }

    // 11. SCULPTED ORGANIC MULTI-CANOPY TREES & STORYBOOK SPOTTED MUSHROOMS (zero plain lollipop spheres!)
    const trees = [
      [-26, 10.5, 'cherry'], [-31, 17.5, 'maple'], [-28, 26.5, 'mush'], [-19, 29.5, 'cypress'],
      [25, 10.5, 'maple'], [29, 18.2, 'cherry'], [25, 26.5, 'mush'], [19, 29.5, 'cypress'],
      [-12, 30.5, 'mush'], [12, 30.5, 'cherry'], [-34, 24, 'cypress'], [33, 25, 'cypress'],
      [-35, 11, 'cherry'], [34, 12, 'maple'],
    ];
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c4131, roughness: 0.90 });
    const stalkMat = new THREE.MeshStandardMaterial({ color: 0xf0e4cf, roughness: 0.84 });
    const gillMat = new THREE.MeshStandardMaterial({ color: 0xd9c7ad, roughness: 0.90 });
    const spotMat = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.80 });
    const mossMat = new THREE.MeshStandardMaterial({ color: 0x548c4c, roughness: 0.90 });

    const palettes = {
      cherry: [0xf2a7c0, 0xf7c1d4, 0xe589a8],
      maple: [0xdc6230, 0xec8a36, 0xc44828],
      cypress: [0x356441, 0x42784b, 0x2a5236],
      mush: [0xd7263d],
    };

    trees.forEach(([tx, tz, kind], idx) => {
      const tg = new THREE.Group();
      tg.position.set(tx, 0, tz);
      tg.rotation.y = idx * 1.15;

      if (kind === 'mush') {
        // Storybook giant Council's Planet toadstool with curved root base, cream stalk, underside gills & raised cream spots!
        const moss = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.14, 12), mossMat);
        moss.position.y = 0.07;
        tg.add(moss);
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.50, 2.75, 14), stalkMat);
        stalk.position.y = 1.45;
        stalk.castShadow = true;
        tg.add(stalk);
        const collar = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.08, 8, 16), stalkMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.y = 2.15;
        tg.add(collar);
        const gills = new THREE.Mesh(new THREE.CylinderGeometry(1.92, 0.36, 0.24, 18), gillMat);
        gills.position.y = 2.72;
        tg.add(gills);
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(2.08, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
          new THREE.MeshStandardMaterial({ color: 0xd7263d, roughness: 0.72 })
        );
        cap.position.y = 2.74;
        cap.castShadow = true;
        tg.add(cap);
        // Iconic raised cream spots on the mushroom cap
        for (let sp = 0; sp < 9; sp++) {
          const sa = (sp / 9) * Math.PI * 2 + 0.3;
          const elev = sp % 2 === 0 ? 0.45 : 0.92;
          const sr = Math.sin(elev) * 2.02;
          const sy = 2.74 + Math.cos(elev) * 2.02;
          const spot = new THREE.Mesh(new THREE.SphereGeometry(sp % 2 === 0 ? 0.28 : 0.22, 10, 8), spotMat);
          spot.scale.set(1, 0.45, 1);
          spot.position.set(Math.cos(sa) * sr, sy, Math.sin(sa) * sr);
          spot.lookAt(0, 2.74, 0);
          tg.add(spot);
        }
      } else if (kind === 'cypress') {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.30, 2.4, 8), barkMat);
        trunk.position.y = 1.2;
        tg.add(trunk);
        const cols = palettes.cypress;
        for (let t = 0; t < 4; t++) {
          const cone = new THREE.Mesh(
            new THREE.ConeGeometry(1.75 - t * 0.32, 2.3 - t * 0.22, 9),
            new THREE.MeshStandardMaterial({ color: cols[t % cols.length], roughness: 0.86 })
          );
          cone.position.y = 2.4 + t * 1.15;
          cone.castShadow = true;
          tg.add(cone);
        }
      } else {
        // Organic branching trunk + 6 overlapping multi-tone blossom/foliage clusters + scattered ground petals
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.36, 3.3, 10), barkMat);
        trunk.position.y = 1.65;
        trunk.castShadow = true;
        tg.add(trunk);
        // Sculpted angled limbs reaching into the crown
        for (const [bx, bz, rx, rz] of [[-0.55, 0.3, 0.25, 0.55], [0.55, -0.25, -0.2, -0.52], [0.1, 0.5, 0.5, -0.1]]) {
          const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 1.65, 7), barkMat);
          limb.position.set(bx, 3.1, bz);
          limb.rotation.set(rx, 0, rz);
          tg.add(limb);
        }
        const cols = palettes[kind];
        const puffs = [
          [0, 4.45, 0, 1.55],
          [-1.25, 3.85, 0.55, 1.15],
          [1.20, 3.95, -0.45, 1.20],
          [0.35, 3.75, 1.15, 1.05],
          [-0.45, 3.90, -1.10, 1.08],
          [0.15, 5.25, 0.15, 1.02],
        ];
        puffs.forEach(([px, py, pz, pr], pi) => {
          const puff = new THREE.Mesh(
            new THREE.DodecahedronGeometry(pr, 1),
            new THREE.MeshStandardMaterial({ color: cols[pi % cols.length], roughness: 0.82 })
          );
          puff.scale.set(1.12, 0.82, 1.08);
          puff.position.set(px, py, pz);
          puff.castShadow = true;
          tg.add(puff);
        });
        // Fallen cherry blossom petals or autumn leaves scattered softly beneath the tree!
        const petalMat = new THREE.MeshBasicMaterial({ color: cols[1], transparent: true, opacity: 0.72 });
        for (let p = 0; p < 7; p++) {
          const pa = (p / 7) * Math.PI * 2 + idx;
          const pd = 0.85 + (p % 3) * 0.55;
          const petal = new THREE.Mesh(new THREE.CircleGeometry(0.22 + (p % 2) * 0.1, 7), petalMat);
          petal.rotation.x = -Math.PI / 2;
          petal.position.set(Math.cos(pa) * pd, 0.025, Math.sin(pa) * pd);
          tg.add(petal);
        }
      }
      this.group.add(tg);
    });

    // 12. DISTANT STYLIZED WFC MOWERSVILLE COTTAGES along the East Meadow Ridge (honoring mmaPlanetVillage!)
    const cottageSpecs = [
      { x: 42, z: 26, w: 4.4, d: 3.6, h: 3.0, wall: 0xf2e8d8, roof: 0xc25444, rot: -0.45 },
      { x: 49, z: 18, w: 3.8, d: 3.2, h: 2.8, wall: 0xe6decb, roof: 0x3b6998, rot: -0.75 },
      { x: 46, z: 34, w: 5.0, d: 3.4, h: 3.2, wall: 0xefe5d6, roof: 0x8f5b3a, rot: -0.25 },
      { x: -45, z: 30, w: 4.2, d: 3.4, h: 3.0, wall: 0xf0e4d4, roof: 0x4f7d58, rot: 0.52 },
    ];
    for (const ct of cottageSpecs) {
      const cg = new THREE.Group();
      cg.position.set(ct.x, 0, ct.z);
      cg.rotation.y = ct.rot;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(ct.w, ct.h, ct.d),
        new THREE.MeshStandardMaterial({ color: ct.wall, roughness: 0.86 })
      );
      body.position.y = ct.h * 0.5;
      cg.add(body);
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(ct.w, ct.d) * 0.78, 2.2, 4),
        new THREE.MeshStandardMaterial({ color: ct.roof, roughness: 0.78 })
      );
      roof.position.y = ct.h + 1.1;
      roof.rotation.y = Math.PI / 4;
      cg.add(roof);
      const chim = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.4, 0.55), warmStoneMat);
      chim.position.set(ct.w * 0.25, ct.h + 1.4, -0.3);
      cg.add(chim);
      // Warm glowing cottage windows
      for (const wx of [-ct.w * 0.24, ct.w * 0.24]) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.85), lampGlowMat);
        win.position.set(wx, ct.h * 0.55, ct.d * 0.5 + 0.03);
        cg.add(win);
      }
      this.group.add(cg);
    }
  }

  /**
   * Draws GEO's Forecourt Monolith live Y_LOOP recursive quadtree (TL -> TR -> BR -> BL).
   */
  _drawMonolith(step) {
    const ctx = this.monolithCtx;
    const S = 512;
    const Y_LOOP = [8, 4, 2, 1];
    const digByBit = { 8: MM_DIG[8], 4: MM_DIG[4], 2: MM_DIG[2], 1: MM_DIG[1] };

    ctx.fillStyle = MM_DIG[9];
    ctx.fillRect(0, 0, S, S);

    const drawQuad = (qx, qy, qs, depth, tk) => {
      if (depth > 2) return;
      const activeMask = Y_LOOP[(tk + depth) % 4];
      const hs = qs / 2;
      const cells = [
        [8, 0, 0], // TL
        [4, 1, 0], // TR
        [2, 1, 1], // BR
        [1, 0, 1], // BL
      ];
      for (const [bit, cx, cy] of cells) {
        const ax = qx + cx * hs;
        const ay = qy + cy * hs;
        const on = (activeMask & bit) !== 0;
        if (on) {
          ctx.fillStyle = digByBit[bit];
          ctx.globalAlpha = depth === 0 ? 0.35 : depth === 1 ? 0.65 : 0.92;
          ctx.fillRect(ax + 4, ay + 4, hs - 8, hs - 8);
          ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = '#efe9e0';
        ctx.lineWidth = Math.max(1.5, 4 - depth);
        ctx.strokeRect(ax + 3, ay + 3, hs - 6, hs - 6);
        if (on && depth < 2) {
          drawQuad(ax, ay, hs, depth + 1, tk + 1);
        }
      }
    };

    drawQuad(12, 12, S - 24, 0, step);
    this.monolithTex.needsUpdate = true;
  }

  update(elapsedTime) {
    // Tick GEO's Forecourt Monolith Y_LOOP (1.6 beats/sec, matching museum-rig.js line 49262)
    const step = Math.floor(elapsedTime * 1.6);
    if (step !== this._lastMonolithStep) {
      this._lastMonolithStep = step;
      this._drawMonolith(step);
    }

    // Gentle breeze on facade banners & courtyard flags
    for (const b of this.swayBanners) {
      b.mesh.rotation.x = Math.sin(elapsedTime * 1.2 + b.phase) * 0.05;
    }
    for (const f of this.waveFlags) {
      f.mesh.rotation.y = Math.sin(elapsedTime * 2.4 + f.phase) * 0.16;
    }

    // Slow sunlit cloud drift
    for (const c of this.clouds) {
      c.group.position.x = c.baseX + Math.sin(elapsedTime * 0.04 * c.speed) * 14;
    }

    // Expanding concentric water ripples + arcing fountain drops in GEO's Dusk Pool
    for (const r of this.waterRipples) {
      const cyc = ((elapsedTime * 0.42 + r.phase) % 1);
      r.mesh.scale.setScalar(0.45 + cyc * 1.65);
      r.mesh.material.opacity = (1 - cyc) * 0.52;
    }
    for (const j of this.fountainJets) {
      const u = ((elapsedTime * 1.15 + j.phase) % 1);
      const rad = 0.12 + u * 0.92;
      const y = 1.50 + Math.sin(u * Math.PI) * 0.62 - u * u * 1.16;
      j.mesh.position.set(10.5 + Math.cos(j.ang) * rad, Math.max(0.36, y), 22.8 + Math.sin(j.ang) * rad);
    }
  }
}
