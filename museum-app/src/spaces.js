/**
 * src/spaces.js
 * 1. HaloGameStation — Dedicated 3D HALO Card Game Table in Gallery 2 where Mook & Mush
 *    play live HALO rounds (boosting both of their moods!).
 * 2. CozyLivingCabin — Mook & Mush's warm timber home cabin behind Gallery 1, connected by
 *    a stepping-stone garden path, complete with Mook's split-quilt bed, Mush's mushroom
 *    nook, flickering stone hearth, tea table, and bookshelf.
 */

import * as THREE from 'three';

function makeSignTexture(title, subtitle, accent = '#2e5be6') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 140;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f1e5';
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, c.width, 16);

  ctx.strokeStyle = '#1c1a21';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, c.width - 8, c.height - 8);

  ctx.fillStyle = '#1c1a21';
  ctx.font = 'bold 32px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText(title, 24, 68);

  ctx.fillStyle = '#5a4a3a';
  ctx.font = '600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText(subtitle, 24, 108);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFallbackHaloCardTexture(name, statA, statD, accentHex) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 358;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f1e5';
  ctx.fillRect(0, 0, 256, 358);
  ctx.fillStyle = accentHex;
  ctx.fillRect(14, 14, 228, 175);
  ctx.strokeStyle = '#1c1a21';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 338);
  ctx.fillStyle = '#fdfcf5';
  ctx.beginPath();
  ctx.arc(128, 100, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1c1a21';
  ctx.font = 'bold 24px ui-monospace, monospace';
  ctx.fillText(name.slice(0, 16), 22, 234);
  ctx.font = 'bold 26px ui-monospace, monospace';
  ctx.fillStyle = '#c93c45';
  ctx.fillText(`A:${statA}`, 24, 298);
  ctx.fillStyle = '#2e5be6';
  ctx.fillText(`D:${statD}`, 144, 298);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class HaloGameStation {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'HaloGameStation';
    // Gallery 2 front-right lounge, symmetrically opposite Mook's Workshop
    this.origin = new THREE.Vector3(5.1, 0, 4.9);
    this.group.position.copy(this.origin);
    this.group.rotation.y = -0.52;

    this.clickableMeshes = [];
    this.cardAnim = 0;
    this._buildStation();
  }

  _buildStation() {
    const oakMat = new THREE.MeshStandardMaterial({ color: 0xc59766, roughness: 0.62, metalness: 0.05 });
    const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x8f663e, roughness: 0.7 });
    const feltMat = new THREE.MeshStandardMaterial({ color: 0x3b7a57, roughness: 0.92 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.3, metalness: 0.72 });

    // Cozy lounge rug
    const rug = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 32),
      new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.95 })
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.y = 0.02;
    rug.receiveShadow = true;
    this.group.add(rug);

    // Round oak HALO game table
    const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.38, 0.82, 16), darkOakMat);
    tableLeg.position.y = 0.41;
    tableLeg.castShadow = true;
    this.group.add(tableLeg);

    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.08, 32), oakMat);
    tableTop.position.y = 0.84;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    tableTop.userData = { stationAction: 'play-halo' };
    this.group.add(tableTop);
    this.clickableMeshes.push(tableTop);

    // Dark onyx playmat + brass rim (upgraded to live canonical HALO 3-lane 3x3 board texture!)
    this.boardCanvas = document.createElement('canvas');
    this.boardCanvas.width = 512;
    this.boardCanvas.height = 512;
    this.boardTexture = new THREE.CanvasTexture(this.boardCanvas);
    this.boardTexture.colorSpace = THREE.SRGBColorSpace;
    this._drawCanonicalBoardMat(null);

    const playmat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.90, 0.90, 0.02, 32),
      [
        feltMat,
        new THREE.MeshStandardMaterial({ map: this.boardTexture, roughness: 0.72, metalness: 0.12 }),
        feltMat,
      ]
    );
    playmat.position.y = 0.89;
    playmat.userData = { stationAction: 'play-halo' };
    this.group.add(playmat);
    this.clickableMeshes.push(playmat);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.024, 8, 36), brassMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.88;
    this.group.add(rim);

    // Two cozy stools (Mook's left stool, Mush's right stool)
    for (const [sx, col] of [[-1.35, 0xc93c45], [1.35, 0x3b79e0]]) {
      const stoolLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.16, 0.48, 12), darkOakMat);
      stoolLeg.position.set(sx, 0.24, 0);
      this.group.add(stoolLeg);
      const cushion = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.26, 0.10, 18),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 })
      );
      cushion.position.set(sx, 0.52, 0);
      this.group.add(cushion);
    }

    // Center HALO card deck stack
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.10, 0.30),
      new THREE.MeshStandardMaterial({ color: 0x223f95, roughness: 0.5 })
    );
    deck.position.set(0, 0.95, -0.35);
    deck.userData = { stationAction: 'play-halo' };
    this.group.add(deck);
    this.clickableMeshes.push(deck);

    // Two live dealt HALO card planes (Mook's card on left, Mush's card on right)
    this.mookCardMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.38, 0.52),
      new THREE.MeshBasicMaterial({
        map: makeFallbackHaloCardTexture('MOOK SPARK', 5, 4, '#c93c45'),
        side: THREE.DoubleSide,
      })
    );
    this.mookCardMesh.rotation.x = -Math.PI / 2;
    this.mookCardMesh.rotation.z = 0.12;
    this.mookCardMesh.position.set(-0.34, 0.915, 0.16);
    this.mookCardMesh.userData = { stationAction: 'play-halo' };
    this.group.add(this.mookCardMesh);
    this.clickableMeshes.push(this.mookCardMesh);

    this.mushCardMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.38, 0.52),
      new THREE.MeshBasicMaterial({
        map: makeFallbackHaloCardTexture('MUSH SPORE', 4, 5, '#3b79e0'),
        side: THREE.DoubleSide,
      })
    );
    this.mushCardMesh.rotation.x = -Math.PI / 2;
    this.mushCardMesh.rotation.z = -0.12;
    this.mushCardMesh.position.set(0.34, 0.915, 0.16);
    this.mushCardMesh.userData = { stationAction: 'play-halo' };
    this.group.add(this.mushCardMesh);
    this.clickableMeshes.push(this.mushCardMesh);

    // Standing HALO Station scoreboard sign
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 8), brassMat);
    post.position.set(1.3, 0.78, -0.95);
    this.group.add(post);

    this.scoreSign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.36, 0.38),
      new THREE.MeshBasicMaterial({ map: makeSignTexture('HALO GAME STATION', 'CLICK TO PLAY A ROUND', '#2e5be6') })
    );
    this.scoreSign.position.set(1.3, 1.62, -0.92);
    this.scoreSign.userData = { stationAction: 'play-halo' };
    this.group.add(this.scoreSign);
    this.clickableMeshes.push(this.scoreSign);
  }

  getPlayerPositions() {
    const rot = this.group.rotation.y;
    const up = new THREE.Vector3(0, 1, 0);
    const mookStand = new THREE.Vector3(-1.1, 0, 1.05).applyAxisAngle(up, rot).add(this.origin);
    const mushStand = new THREE.Vector3(1.1, 0, 1.05).applyAxisAngle(up, rot).add(this.origin);
    const tableCenter = new THREE.Vector3(0, 0.95, 0).applyAxisAngle(up, rot).add(this.origin);
    return { mookStand, mushStand, tableCenter };
  }

  /**
   * Plays a live round of HALO cards between Mook and Mush, dealing real HALO cards
   * onto the 3D table and updating the scoreboard.
   */
  playRound(haloGallery, life) {
    let mookCard = { name: 'Kip Bench Light', A: 4 + Math.floor(Math.random() * 5), D: 3 + Math.floor(Math.random() * 5) };
    let mushCard = { name: 'Lo Waymarker', A: 4 + Math.floor(Math.random() * 5), D: 3 + Math.floor(Math.random() * 5) };
    let mookTex = null;
    let mushTex = null;

    if (haloGallery && haloGallery.ready && haloGallery.cards.length >= 2) {
      const pool = haloGallery.cards;
      const i1 = Math.floor(Math.random() * pool.length);
      let i2 = Math.floor(Math.random() * pool.length);
      if (i2 === i1) i2 = (i1 + 1) % pool.length;
      mookCard = pool[i1];
      mushCard = pool[i2];
      mookTex = haloGallery.renderCardTexture(mookCard, 256);
      mushTex = haloGallery.renderCardTexture(mushCard, 256);
    } else {
      mookTex = makeFallbackHaloCardTexture(mookCard.name, mookCard.A, mookCard.D, '#c93c45');
      mushTex = makeFallbackHaloCardTexture(mushCard.name, mushCard.A, mushCard.D, '#3b79e0');
    }

    if (mookTex) {
      this.mookCardMesh.material.map = mookTex;
      this.mookCardMesh.material.needsUpdate = true;
    }
    if (mushTex) {
      this.mushCardMesh.material.map = mushTex;
      this.mushCardMesh.material.needsUpdate = true;
    }
    this.cardAnim = 0.05;

    const mookPower = (Number(mookCard.A) || 3) + (Number(mookCard.D) || 3) + Math.floor(Math.random() * 3);
    const mushPower = (Number(mushCard.A) || 3) + (Number(mushCard.D) || 3) + Math.floor(Math.random() * 3);
    const winner = mookPower >= mushPower ? 'mook' : 'mush';

    if (life) {
      life.recordHaloWin(winner);
      life.adjustMood('both', 16, 'Playing HALO');
      const st = life.getState();
      this.scoreSign.material.map = makeSignTexture(
        'HALO GAME STATION',
        `MOOK ${st.haloWinsMook} · MUSH ${st.haloWinsMush}`,
        winner === 'mook' ? '#c93c45' : '#3b79e0'
      );
      this.scoreSign.material.needsUpdate = true;
    }

    return {
      winner,
      mookCardName: mookCard.name,
      mushCardName: mushCard.name,
      mookPower,
      mushPower,
    };
  }

  _drawCanonicalBoardMat(canonicalState) {
    const cv = this.boardCanvas;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    const W = cv.width;
    const H = cv.height;
    const cx = W / 2;
    const cy = H / 2;

    // Deep onyx moon tabletop background
    const bg = ctx.createRadialGradient(cx, cy, 14, cx, cy, W * 0.5);
    bg.addColorStop(0, '#182133');
    bg.addColorStop(0.75, '#0d111a');
    bg.addColorStop(1, '#080b11');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Gold orbit rim + faint orbital rings
    ctx.strokeStyle = 'rgba(176,141,87,0.75)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, W * 0.47, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(127,243,255,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, W * 0.39, 0, Math.PI * 2);
    ctx.stroke();

    // 3 colored lane backdrops (Lane 1 Red · Lane 2 Blue · Lane 3 Yellow)
    const laneCols = ['rgba(229,57,53,0.22)', 'rgba(21,101,192,0.24)', 'rgba(249,168,37,0.22)'];
    const gridX = 118;
    const gridW = 276;
    const colW = gridW / 3;
    for (let l = 0; l < 3; l++) {
      ctx.fillStyle = laneCols[l];
      ctx.fillRect(gridX + l * colW + 4, 108, colW - 8, 296);
    }

    // Center lane header divider
    const laneSolid = ['#e53935', '#1565c0', '#f9a825'];
    for (let l = 0; l < 3; l++) {
      ctx.fillStyle = laneSolid[l];
      ctx.fillRect(gridX + l * colW + 6, cy - 11, colW - 12, 22);
      ctx.fillStyle = l === 2 ? '#111' : '#fff';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`L${l + 1}`, gridX + l * colW + colW / 2, cy);
    }

    const drawSide = (sideData, isTop) => {
      const rings = sideData?.rings || [true, true, true, true, true, true, true];
      const grid = sideData?.grid || Array(9).fill(null);
      const ringY = isTop ? 82 : H - 82;
      for (let k = 0; k < 7; k++) {
        const rx = 148 + k * 36;
        ctx.beginPath();
        ctx.arc(rx, ringY, 10, 0, Math.PI * 2);
        ctx.fillStyle = rings[k] ? '#f6c744' : '#202838';
        ctx.fill();
        ctx.strokeStyle = rings[k] ? '#fff8d6' : '#4a566d';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      for (let r = 0; r < 3; r++) {
        const drawRow = isTop ? 2 - r : r;
        const cellY = isTop ? 114 + drawRow * 42 : cy + 18 + drawRow * 42;
        for (let l = 0; l < 3; l++) {
          const c = grid[r * 3 + l];
          const x = gridX + l * colW + 8;
          const w = colW - 16;
          const h = 36;
          ctx.fillStyle = c ? (c.down ? '#3b3b3b' : '#223352') : 'rgba(14,19,29,0.78)';
          ctx.fillRect(x, cellY, w, h);
          ctx.strokeStyle = c ? (r === 0 ? '#f6c744' : '#7f8aa3') : '#2c3547';
          ctx.lineWidth = r === 0 && c ? 2.5 : 1.2;
          ctx.strokeRect(x, cellY, w, h);
          if (c) {
            ctx.fillStyle = '#eef1f6';
            ctx.font = 'bold 10px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(c.down ? 'TRAP' : String(c.name || '').slice(0, 9), x + w / 2, cellY + 13);
            if (!c.down) {
              ctx.fillStyle = '#ffd43b';
              ctx.font = 'bold 11px monospace';
              ctx.fillText(`A${c.A} D${c.D}`, x + w / 2, cellY + 28);
            }
          }
        }
      }
    };

    drawSide(canonicalState?.top, true);
    drawSide(canonicalState?.bottom, false);
    if (this.boardTexture) this.boardTexture.needsUpdate = true;
  }

  /**
   * Updates the 3D HALO table cards, live 3x3 7-ring tabletop mat & scoreboard during real-time HaloLiveMatchEngine turns!
   */
  updateMatchTable({ mookCard, oppCard, mookHalo = 7, mookShield = 7, oppName = 'MUSH', oppHalo = 7, oppShield = 7, round = 1, haloGallery = null, canonicalState = null }) {
    if (canonicalState) {
      this._drawCanonicalBoardMat(canonicalState);
    }
    const renderTex = (card, accent) => {
      if (!card) return null;
      if (haloGallery?.ready) {
        const t = haloGallery.renderCardTexture(card, 256);
        if (t) return t;
      }
      return makeFallbackHaloCardTexture(card.name || 'HALO', card.A || 4, card.D || 4, accent);
    };
    const t1 = renderTex(mookCard, '#c93c45');
    const t2 = renderTex(oppCard, '#3b79e0');
    if (t1) {
      const old = this.mookCardMesh.material.map;
      this.mookCardMesh.material.map = t1;
      this.mookCardMesh.material.needsUpdate = true;
      if (old) old.dispose?.();
    }
    if (t2) {
      const old = this.mushCardMesh.material.map;
      this.mushCardMesh.material.map = t2;
      this.mushCardMesh.material.needsUpdate = true;
      if (old) old.dispose?.();
    }
    this.cardAnim = 0.05;
    const oldSign = this.scoreSign.material.map;
    this.scoreSign.material.map = makeSignTexture(
      `HALO LIVE · R${round}`,
      `RINGS ${mookHalo}/7 (${mookShield}E) · ${String(oppName).slice(0, 6)} ${oppHalo}/7 (${oppShield}E)`,
      mookHalo >= oppHalo ? '#c93c45' : '#3b79e0'
    );
    this.scoreSign.material.needsUpdate = true;
    if (oldSign) oldSign.dispose?.();
  }

  update(dt) {
    if (this.cardAnim > 0 && this.cardAnim < 1) {
      this.cardAnim = Math.min(1, this.cardAnim + dt * 1.6);
      const lift = Math.sin(this.cardAnim * Math.PI) * 0.16;
      this.mookCardMesh.position.y = 0.915 + lift;
      this.mushCardMesh.position.y = 0.915 + lift;
    } else {
      this.mookCardMesh.position.y = 0.915;
      this.mushCardMesh.position.y = 0.915;
    }
  }
}

export class CozyLivingCabin {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'CozyLivingCabin';
    // Nestled far back in a spacious sunlit northwest meadow clearing — 16+ meters behind Gallery 1!
    this.origin = new THREE.Vector3(-26.5, 0, -28.0);
    this.group.position.copy(this.origin);

    this.fireLight = null;
    this.emberMesh = null;
    this.innerFlameMesh = null;
    this.orreryGroup = null;
    this.steamWisps = [];
    this.fireflies = [];
    this._buildCabin();
  }

  _buildCabin() {
    const timberMat = new THREE.MeshStandardMaterial({ color: 0xb68152, roughness: 0.78 });
    const darkTimberMat = new THREE.MeshStandardMaterial({ color: 0x6f472a, roughness: 0.82 });
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xd7b68a, roughness: 0.72 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xa79e93, roughness: 0.88 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xf6f1e5, roughness: 0.86 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29563, roughness: 0.32, metalness: 0.72 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x4b7d48, roughness: 0.86 });
    const blossomMat = new THREE.MeshStandardMaterial({ color: 0xeca3be, roughness: 0.84 });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x356241, roughness: 0.88 });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe9b5, toneMapped: false });

    // 1. Scenic S-curve stepping-stone garden trail from Gallery 1 back doorway (world -21.5, -7.8 -> local +5.0, +20.2)
    //    winding gracefully across the sunlit meadow clearing to the Cabin porch steps (local 0.0, +4.8)!
    const stepCount = 16;
    for (let i = 0; i < stepCount; i++) {
      const t = i / (stepCount - 1);
      const sx = 5.0 * (1 - t) + Math.sin(t * Math.PI * 1.4) * 1.05;
      const sz = 20.0 * (1 - t) + 4.9 * t;
      const r = 0.56 + ((i * 19) % 5) * 0.04;
      const stone = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.06, 0.07, 10), stoneMat);
      stone.position.set(sx, 0.025, sz);
      stone.rotation.y = i * 0.7;
      stone.receiveShadow = true;
      this.group.add(stone);

      // Warm brass garden path lanterns & wildflower tufts along the winding trail
      if (i === 2 || i === 6 || i === 10 || i === 14) {
        const side = i % 4 === 2 ? -1.45 : 1.45;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 1.05, 8), darkTimberMat);
        post.position.set(sx + side, 0.52, sz);
        this.group.add(post);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 8), brassMat);
        cap.position.set(sx + side, 1.18, sz);
        this.group.add(cap);
        const globe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), lampGlowMat);
        globe.position.set(sx + side, 1.08, sz);
        this.group.add(globe);
      }
      if (i % 3 === 1) {
        for (const side of [-1.5, 1.5]) {
          const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), foliageMat);
          bush.position.set(sx + side, 0.24, sz + 0.35);
          this.group.add(bush);
          const bloom = new THREE.Mesh(
            new THREE.SphereGeometry(0.13, 8, 6),
            new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xf2c230 : 0xf06aa8, roughness: 0.8 })
          );
          bloom.position.set(sx + side + 0.12, 0.44, sz + 0.32);
          this.group.add(bloom);
        }
      }
    }

    // Charming wooden garden arbor archway midway along the meadow path (gives depth looking out from Gallery 1!)
    const arbor = new THREE.Group();
    arbor.position.set(3.2, 0, 12.6);
    arbor.rotation.y = -0.32;
    for (const ax of [-1.45, 1.45]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.1, 8), darkTimberMat);
      p.position.set(ax, 1.55, 0);
      arbor.add(p);
    }
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 0.48), darkTimberMat);
    topBar.position.set(0, 3.12, 0);
    arbor.add(topBar);
    for (let k = -3; k <= 3; k++) {
      const vine = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), k % 2 === 0 ? foliageMat : blossomMat);
      vine.position.set(k * 0.45, 3.32 + (Math.abs(k) % 2) * 0.12, (k % 2) * 0.12);
      arbor.add(vine);
    }
    this.group.add(arbor);

    // Subtle sunlit clearing stone apron & firewood stack beside the Cabin
    const clearingApron = new THREE.Mesh(
      new THREE.CircleGeometry(6.8, 32),
      new THREE.MeshStandardMaterial({ color: 0x73b059, roughness: 0.94 })
    );
    clearingApron.rotation.x = -Math.PI / 2;
    clearingApron.position.set(0, 0.01, 0.6);
    clearingApron.receiveShadow = true;
    this.group.add(clearingApron);

    // Sculpted woodland trees framing the spacious Cabin clearing (pine + layered cherry blossoms)
    const clearingTrees = [
      { x: -6.2, z: -2.8, kind: 'pine' },
      { x: -5.4, z: 3.4, kind: 'cherry' },
      { x: 6.2, z: -2.5, kind: 'pine' },
      { x: 0.2, z: -6.2, kind: 'pine' },
      { x: -2.8, z: -5.8, kind: 'cherry' },
    ];
    for (const tr of clearingTrees) {
      const tg = new THREE.Group();
      tg.position.set(tr.x, 0, tr.z);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.8, 8), darkTimberMat);
      trunk.position.y = 1.4;
      tg.add(trunk);
      if (tr.kind === 'pine') {
        for (let tier = 0; tier < 3; tier++) {
          const cone = new THREE.Mesh(new THREE.ConeGeometry(1.75 - tier * 0.36, 2.2 - tier * 0.2, 8), pineMat);
          cone.position.y = 2.6 + tier * 1.25;
          cone.castShadow = true;
          tg.add(cone);
        }
      } else {
        for (const [ox, oy, oz, rad] of [[0, 3.7, 0, 1.35], [-0.95, 3.3, 0.45, 0.95], [0.9, 3.35, -0.35, 1.0], [0.15, 4.35, 0.3, 0.88]]) {
          const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 1), blossomMat);
          puff.position.set(ox, oy, oz);
          puff.castShadow = true;
          tg.add(puff);
        }
      }
      this.group.add(tg);
    }

    // Stacked firewood rack along the west cabin wall
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.85, 7), timberMat);
        log.rotation.z = Math.PI / 2;
        log.position.set(-4.35, 0.14 + row * 0.17, -0.8 + col * 0.22);
        this.group.add(log);
      }
    }

    // 2. Cabin Deck & Floor (7.8m wide x 6.6m deep)
    const floor = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.18, 6.6), floorMat);
    floor.position.set(0, 0.09, 0);
    floor.receiveShadow = true;
    this.group.add(floor);

    // Front porch extension
    const porch = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.14, 1.4), darkTimberMat);
    porch.position.set(0, 0.07, 3.85);
    porch.receiveShadow = true;
    this.group.add(porch);

    // Warm woven cabin rug
    const rug = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 3.0),
      new THREE.MeshStandardMaterial({ color: 0xe6d4b5, roughness: 0.94 })
    );
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.19, 0.3);
    this.group.add(rug);

    // 3. Log Walls (back, left, right, and wide-open front doorway wall facing +Z)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.8, 4.6, 0.28), timberMat);
    backWall.position.set(0, 2.35, -3.16);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    this.group.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.4, 6.4), timberMat);
    leftWall.position.set(-3.76, 1.8, 0);
    leftWall.castShadow = true;
    this.group.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.4, 6.4), timberMat);
    rightWall.position.set(3.76, 1.8, 0);
    rightWall.castShadow = true;
    this.group.add(rightWall);

    // Front porch posts + wide welcoming open entrance so you can see right into their cozy home
    for (const px of [-3.65, -1.65, 1.65, 3.65]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.4, 10), darkTimberMat);
      post.position.set(px, 1.8, 3.25);
      this.group.add(post);
    }
    const frontBeam = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.32, 0.34), darkTimberMat);
    frontBeam.position.set(0, 3.55, 3.25);
    this.group.add(frontBeam);

    // Pitched cedar roof with bright skylight opening
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 8.2), darkTimberMat);
    roofL.position.set(-2.05, 4.35, 0.4);
    roofL.rotation.z = 0.34;
    this.group.add(roofL);

    const roofR = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 8.2), darkTimberMat);
    roofR.position.set(2.05, 4.35, 0.4);
    roofR.rotation.z = -0.34;
    this.group.add(roofR);

    // Porch sign: "MOOK & MUSH'S CABIN" (positioned cleanly below top HUD)
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 0.68),
      new THREE.MeshBasicMaterial({ map: makeSignTexture("MOOK & MUSH'S CABIN", 'HOME BEHIND THE MUSEUM', '#c93c45') })
    );
    sign.position.set(0, 3.12, 3.44);
    this.group.add(sign);

    // 4. Warm Stone Fireplace / Hearth (back center with oak mantel, stone base, dark firebox & glowing flame!)
    const hearth = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.9, 0.65), stoneMat);
    hearth.position.set(0, 1.55, -2.72);
    this.group.add(hearth);

    const hearthBase = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 1.02), stoneMat);
    hearthBase.position.set(0, 0.24, -2.52);
    this.group.add(hearthBase);

    const mantel = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.16, 0.88), darkTimberMat);
    mantel.position.set(0, 1.38, -2.52);
    this.group.add(mantel);

    const firebox = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 0.94, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x160f0d, roughness: 0.98 })
    );
    firebox.position.set(0, 0.78, -2.32);
    this.group.add(firebox);

    // Charred firewood logs + vivid layered hearth flames positioned cleanly IN FRONT of the firebox!
    for (const [lx, ry] of [[-0.14, 0.35], [0.14, -0.35]]) {
      const flog = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.065, 0.56, 7), darkTimberMat);
      flog.rotation.z = Math.PI / 2;
      flog.rotation.y = ry;
      flog.position.set(lx, 0.39, -2.14);
      this.group.add(flog);
    }

    this.emberMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.26, 0.56, 7),
      new THREE.MeshBasicMaterial({ color: 0xff7b1c, toneMapped: false })
    );
    this.emberMesh.position.set(0, 0.66, -2.12);
    this.group.add(this.emberMesh);

    this.innerFlameMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.38, 6),
      new THREE.MeshBasicMaterial({ color: 0xffe46b, toneMapped: false })
    );
    this.innerFlameMesh.position.set(0, 0.60, -2.06);
    this.group.add(this.innerFlameMesh);

    this.fireLight = new THREE.PointLight(0xffaa55, 10, 12, 1.4);
    this.fireLight.position.set(0, 1.2, -1.8);
    this.group.add(this.fireLight);

    // 5. Mook's Bed (left side, iconic RED / TEAL split quilt!)
    const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 2.2), darkTimberMat);
    bedFrame.position.set(-2.55, 0.36, -1.2);
    this.group.add(bedFrame);

    const quiltRed = new THREE.Mesh(
      new THREE.BoxGeometry(0.74, 0.24, 1.95),
      new THREE.MeshStandardMaterial({ color: 0xc93c45, roughness: 0.85 })
    );
    quiltRed.position.set(-2.92, 0.64, -1.08);
    this.group.add(quiltRed);

    const quiltTeal = new THREE.Mesh(
      new THREE.BoxGeometry(0.74, 0.24, 1.95),
      new THREE.MeshStandardMaterial({ color: 0x2f9fbc, roughness: 0.85 })
    );
    quiltTeal.position.set(-2.18, 0.64, -1.08);
    this.group.add(quiltTeal);

    const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 0.42), creamMat);
    pillow.position.set(-2.55, 0.72, -1.96);
    this.group.add(pillow);

    // 6. Mush's Cozy Mushroom Nook (right side, plush blue/pink-red cushion bed!)
    const mushNookBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.05, 0.26, 24),
      new THREE.MeshStandardMaterial({ color: 0x3b79e0, roughness: 0.88 })
    );
    mushNookBase.position.set(2.45, 0.31, -1.35);
    this.group.add(mushNookBase);

    const mushNookTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 0.82, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: 0xe8506a, roughness: 0.88 })
    );
    mushNookTop.position.set(2.45, 0.48, -1.35);
    this.group.add(mushNookTop);

    // 7. Cozy Tea Table with Mook's & Mush's Mugs (center-front of cabin)
    const teaTop = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.07, 20), timberMat);
    teaTop.position.set(0, 0.72, 0.75);
    this.group.add(teaTop);
    const teaLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 0.54, 12), darkTimberMat);
    teaLeg.position.set(0, 0.44, 0.75);
    this.group.add(teaLeg);

    const mugMook = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.05, 0.11, 10),
      new THREE.MeshStandardMaterial({ color: 0xc93c45, roughness: 0.3 })
    );
    mugMook.position.set(-0.2, 0.81, 0.72);
    this.group.add(mugMook);

    const mugMush = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.05, 0.11, 10),
      new THREE.MeshStandardMaterial({ color: 0x3b79e0, roughness: 0.3 })
    );
    mugMush.position.set(0.2, 0.81, 0.78);
    this.group.add(mugMush);

    // Gleaming copper kettle + plate of toasted strawberry Pop-Tarts (Mook's canonical favorite!)
    const kettleMat = new THREE.MeshStandardMaterial({ color: 0xd07a49, roughness: 0.28, metalness: 0.78 });
    const kettle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), kettleMat);
    kettle.scale.set(1.0, 0.78, 1.0);
    kettle.position.set(-0.02, 0.82, 0.50);
    this.group.add(kettle);
    const kettleLid = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.04, 10), brassMat);
    kettleLid.position.set(-0.02, 0.91, 0.50);
    this.group.add(kettleLid);

    const snackPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.025, 16), creamMat);
    snackPlate.position.set(0.02, 0.765, 0.94);
    this.group.add(snackPlate);
    for (const [px, py, rz] of [[-0.04, 0.79, 0.14], [0.05, 0.805, -0.22]]) {
      const tart = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.024, 0.16),
        new THREE.MeshStandardMaterial({ color: 0xdfb27c, roughness: 0.8 })
      );
      tart.position.set(px, py, 0.94);
      tart.rotation.y = rz;
      this.group.add(tart);
      const icing = new THREE.Mesh(
        new THREE.BoxGeometry(0.095, 0.012, 0.13),
        new THREE.MeshStandardMaterial({ color: 0xf7bfd4, roughness: 0.55 })
      );
      icing.position.set(px, py + 0.015, 0.94);
      icing.rotation.y = rz;
      this.group.add(icing);
    }

    // Rising gentle steam wisps above Mook's & Mush's warm mugs
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xfff8ec, transparent: true, opacity: 0.45, depthWrite: false });
    for (const [mx, mz, idx] of [[-0.2, 0.72, 0], [0.2, 0.78, 1], [-0.02, 0.50, 2]]) {
      for (let w = 0; w < 2; w++) {
        const wisp = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), steamMat);
        wisp.position.set(mx, 0.92 + w * 0.12, mz);
        wisp.userData = { baseX: mx, baseZ: mz, phase: idx * 2.1 + w * 3.1 };
        this.group.add(wisp);
        this.steamWisps.push(wisp);
      }
    }

    // 8. Framed Mook & Mush Best-Friends Keepsake Portrait above the Fireplace Mantel!
    const portraitCanvas = document.createElement('canvas');
    portraitCanvas.width = 256;
    portraitCanvas.height = 192;
    const pctx = portraitCanvas.getContext('2d');
    const skyG = pctx.createLinearGradient(0, 0, 0, 192);
    skyG.addColorStop(0, '#ffe3b3');
    skyG.addColorStop(1, '#bfe3f7');
    pctx.fillStyle = skyG;
    pctx.fillRect(0, 0, 256, 192);
    // Two binary Furud suns in the sky
    pctx.fillStyle = '#ffd24d';
    pctx.beginPath(); pctx.arc(62, 42, 16, 0, Math.PI * 2); pctx.fill();
    pctx.fillStyle = '#fff5c2';
    pctx.beginPath(); pctx.arc(92, 34, 9, 0, Math.PI * 2); pctx.fill();
    // Meadow hill
    pctx.fillStyle = '#73b059';
    pctx.fillRect(0, 136, 256, 56);
    // Mook silhouette (iconic split red/teal!)
    pctx.fillStyle = '#c93c45'; pctx.fillRect(74, 84, 22, 54);
    pctx.fillStyle = '#2f9fbc'; pctx.fillRect(96, 84, 22, 54);
    pctx.fillStyle = '#c93c45'; pctx.beginPath(); pctx.arc(96, 66, 20, Math.PI / 2, Math.PI * 1.5); pctx.fill();
    pctx.fillStyle = '#2f9fbc'; pctx.beginPath(); pctx.arc(96, 66, 20, -Math.PI / 2, Math.PI / 2); pctx.fill();
    // Mush silhouette (white cap + cozy blue/pink suit)
    pctx.fillStyle = '#f8f5ef'; pctx.beginPath(); pctx.arc(166, 102, 22, Math.PI, 0); pctx.fill();
    pctx.fillStyle = '#e8506a'; pctx.beginPath(); pctx.arc(158, 92, 5, 0, Math.PI * 2); pctx.fill();
    pctx.beginPath(); pctx.arc(174, 94, 4, 0, Math.PI * 2); pctx.fill();
    pctx.fillStyle = '#3b79e0'; pctx.fillRect(154, 104, 24, 34);
    // Warm caption
    pctx.fillStyle = '#3b2417';
    pctx.font = 'bold 14px Georgia, serif';
    pctx.textAlign = 'center';
    pctx.fillText('Mook & Mush · Home', 128, 174);
    const portraitTex = new THREE.CanvasTexture(portraitCanvas);
    portraitTex.colorSpace = THREE.SRGBColorSpace;
    const portraitFrame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.88, 0.06), brassMat);
    portraitFrame.position.set(0, 2.02, -2.35);
    this.group.add(portraitFrame);
    const portraitArt = new THREE.Mesh(
      new THREE.PlaneGeometry(1.04, 0.76),
      new THREE.MeshBasicMaterial({ map: portraitTex })
    );
    portraitArt.position.set(0, 2.02, -2.315);
    this.group.add(portraitArt);

    // 9. Study Nook & Bookshelf along the East Wall (Mook's Red Book, Art Monographs, Sketchpad & Furud Binary Orrery!)
    const shelfGroup = new THREE.Group();
    shelfGroup.position.set(3.32, 0.18, 1.05);
    const shelfBack = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.95, 1.65), darkTimberMat);
    shelfBack.position.set(0.16, 0.98, 0);
    shelfGroup.add(shelfBack);
    for (const sz of [-0.80, 0.80]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.44, 1.95, 0.06), darkTimberMat);
      side.position.set(-0.02, 0.98, sz);
      shelfGroup.add(side);
    }
    const shelfTop = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 1.66), darkTimberMat);
    shelfTop.position.set(-0.02, 1.96, 0);
    shelfGroup.add(shelfTop);
    const bookColors = [0xc93c45, 0x2f9fbc, 0xf2c230, 0x7c5bc4, 0x4b9e6a, 0xe87a5d, 0x3b79e0];
    for (let tier = 0; tier < 3; tier++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.05, 1.58), timberMat);
      plank.position.set(-0.02, 0.42 + tier * 0.54, 0);
      shelfGroup.add(plank);
      for (let b = 0; b < 6; b++) {
        const bh = 0.28 + ((tier * 5 + b * 3) % 4) * 0.04;
        const book = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, bh, 0.14),
          new THREE.MeshStandardMaterial({ color: bookColors[(tier * 3 + b) % bookColors.length], roughness: 0.72 })
        );
        book.position.set(-0.08, 0.45 + tier * 0.54 + bh / 2, -0.58 + b * 0.22);
        shelfGroup.add(book);
      }
    }
    this.group.add(shelfGroup);

    // Study Desk tucked cleanly beside Mook's Bed along West Wall (x = -3.12, z = 1.35) with Sketchpad, Lamp & Furud Orrery
    const deskGroup = new THREE.Group();
    deskGroup.position.set(-3.12, 0.18, 1.38);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.07, 1.48), timberMat);
    deskTop.position.set(0, 0.78, 0);
    deskGroup.add(deskTop);
    for (const [lx, lz] of [[-0.34, -0.64], [0.34, -0.64], [-0.34, 0.64], [0.34, 0.64]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.76, 8), darkTimberMat);
      leg.position.set(lx, 0.38, lz);
      deskGroup.add(leg);
    }
    // Open Red Book / Study Sketchpad on desk
    const openBook = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.42), creamMat);
    openBook.position.set(0.05, 0.83, 0.12);
    deskGroup.add(openBook);
    const redCover = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.015, 0.45),
      new THREE.MeshStandardMaterial({ color: 0xb72c38, roughness: 0.65 })
    );
    redCover.position.set(0.05, 0.82, 0.12);
    deskGroup.add(redCover);
    // Warm brass reading lamp
    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 0.38, 8), brassMat);
    lampStem.position.set(-0.18, 0.99, -0.45);
    deskGroup.add(lampStem);
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), lampGlowMat);
    lampBulb.position.set(-0.12, 1.16, -0.45);
    deskGroup.add(lampBulb);
    // Miniature animated Furud Binary-Star Orrery (calms Mook's mind noodles while studying!)
    this.orreryGroup = new THREE.Group();
    this.orreryGroup.position.set(0.02, 1.02, -0.35);
    const orrBase = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 12), brassMat);
    orrBase.position.y = -0.18;
    this.orreryGroup.add(orrBase);
    const orrArm = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.24, 6), brassMat);
    orrArm.rotation.z = Math.PI / 2;
    this.orreryGroup.add(orrArm);
    const sunA = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd24d, toneMapped: false }));
    sunA.position.x = -0.11;
    this.orreryGroup.add(sunA);
    const sunB = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), new THREE.MeshBasicMaterial({ color: 0x7ff3ff, toneMapped: false }));
    sunB.position.x = 0.11;
    this.orreryGroup.add(sunB);
    deskGroup.add(this.orreryGroup);
    this.group.add(deskGroup);

    // 10. Mush's Cozy Spore Nightlight right beside Mush's Cushion Nook
    const sporeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.34, 8), creamMat);
    sporeStem.position.set(3.22, 0.36, -2.18);
    this.group.add(sporeStem);
    const sporeCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6),
      new THREE.MeshBasicMaterial({ color: 0xffb3e6, toneMapped: false })
    );
    sporeCap.position.set(3.22, 0.52, -2.18);
    this.group.add(sporeCap);

    // 11. Potted Indoor Ferns + Porch Bench + Warm Fairy String Lights across the Eaves!
    const terraMat = new THREE.MeshStandardMaterial({ color: 0xc46b4b, roughness: 0.82 });
    for (const [px, pz] of [[-2.6, 3.65], [2.6, 3.65]]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.34, 10), terraMat);
      pot.position.set(px, 0.31, pz);
      this.group.add(pot);
      for (let f = 0; f < 4; f++) {
        const frond = new THREE.Mesh(new THREE.DodecahedronGeometry(0.20, 0), foliageMat);
        const a = (f / 4) * Math.PI * 2;
        frond.position.set(px + Math.cos(a) * 0.14, 0.56 + (f % 2) * 0.08, pz + Math.sin(a) * 0.14);
        this.group.add(frond);
      }
    }

    // Cozy Porch Bench on the east porch overlooking the cherry blossom meadow
    const benchSeat = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.08, 0.46), timberMat);
    benchSeat.position.set(2.58, 0.52, 4.18);
    this.group.add(benchSeat);
    for (const bx of [1.96, 3.20]) {
      const bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.42), darkTimberMat);
      bLeg.position.set(bx, 0.30, 4.18);
      this.group.add(bLeg);
    }

    // Warm golden string fairy lights draped across the front cabin beam
    const bulbCols = [0xffe7a3, 0xffc99e, 0xd4f7ff, 0xffd2ee];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const fx = -3.4 + t * 6.8;
      const sag = Math.sin(t * Math.PI) * 0.28;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 8, 6),
        new THREE.MeshBasicMaterial({ color: bulbCols[i % bulbCols.length], toneMapped: false })
      );
      bulb.position.set(fx, 3.36 - sag, 3.36);
      this.group.add(bulb);
    }

    // Gentle golden Komorebi firefly motes drifting softly in the cabin clearing & around the garden arbor!
    const flyMat = new THREE.MeshBasicMaterial({ color: 0xffe985, toneMapped: false });
    for (let i = 0; i < 14; i++) {
      const fly = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), flyMat);
      const ang = (i / 14) * Math.PI * 2;
      const rad = 2.8 + (i % 4) * 1.45;
      const bx = Math.cos(ang) * rad;
      const bz = 5.4 + Math.sin(ang) * 3.8 + (i % 3) * 2.2;
      const by = 0.85 + (i % 5) * 0.42;
      fly.position.set(bx, by, bz);
      fly.userData = { bx, by, bz, phase: i * 1.37, speed: 0.65 + (i % 4) * 0.2 };
      this.group.add(fly);
      this.fireflies.push(fly);
    }

    // Warm overhead cabin lantern + soft twilight-indigo dream glow when Mook & Mush sleep!
    this.cabinFill = new THREE.PointLight(0xfff1d6, 9.5, 15, 1.35);
    this.cabinFill.position.set(0, 3.1, 0.8);
    this.group.add(this.cabinFill);

    this.dreamLight = new THREE.PointLight(0x6b7cff, 0, 14, 1.3);
    this.dreamLight.position.set(0, 2.7, -1.1);
    this.group.add(this.dreamLight);
    this.dreamAmbienceTarget = 0;
    this.dreamAmbienceCur = 0;
    this.dreamIsRem = false;

    // Little brass porch lanterns
    for (const lx of [-1.65, 1.65]) {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), brassMat);
      lantern.position.set(lx, 2.75, 3.32);
      this.group.add(lantern);
    }
  }

  setDreamAmbience(level = 0, isRem = false) {
    this.dreamAmbienceTarget = Math.max(0, Math.min(1, Number(level) || 0));
    this.dreamIsRem = Boolean(isRem);
  }

  getCabinSpots() {
    return {
      mookHome: new THREE.Vector3(this.origin.x - 1.1, 0.04, this.origin.z + 1.05),
      mushHome: new THREE.Vector3(this.origin.x + 1.55, 0.02, this.origin.z - 0.15),
      mookBedEdge: new THREE.Vector3(this.origin.x - 1.35, 0.04, this.origin.z - 0.75),
      mookBedSpot: new THREE.Vector3(this.origin.x - 2.55, 0.04, this.origin.z - 1.05),
      mushNookEdge: new THREE.Vector3(this.origin.x + 1.45, 0.02, this.origin.z - 0.55),
      mushNookSpot: new THREE.Vector3(this.origin.x + 2.45, 0.54, this.origin.z - 1.35),
      studySpot: new THREE.Vector3(this.origin.x - 1.95, 0.04, this.origin.z + 1.38),
      studyLook: new THREE.Vector3(this.origin.x - 3.12, 1.05, this.origin.z + 1.38),
      hearthLook: new THREE.Vector3(this.origin.x, 1.15, this.origin.z - 2.4),
      doorEntry: new THREE.Vector3(-21.5, 0.04, -7.5),
    };
  }

  update(elapsedTime) {
    if (this.fireLight && this.emberMesh) {
      const flicker = 0.85 + Math.sin(elapsedTime * 7.3) * 0.12 + Math.sin(elapsedTime * 13.1) * 0.06;
      this.fireLight.intensity = 10.5 * flicker;
      this.emberMesh.scale.set(0.95 + flicker * 0.08, 0.88 + flicker * 0.18, 0.95 + flicker * 0.08);
      if (this.innerFlameMesh) {
        this.innerFlameMesh.scale.set(0.92 + flicker * 0.08, 0.85 + flicker * 0.22, 0.92 + flicker * 0.08);
      }
    }
    if (this.dreamLight && this.cabinFill) {
      this.dreamAmbienceCur += (this.dreamAmbienceTarget - this.dreamAmbienceCur) * 0.06;
      const pulse = 0.85 + 0.15 * Math.sin(elapsedTime * (this.dreamIsRem ? 2.4 : 1.0));
      this.dreamLight.color.setHex(this.dreamIsRem ? 0xc07bff : 0x5c82ff);
      this.dreamLight.intensity = this.dreamAmbienceCur * 11.5 * pulse;
      this.cabinFill.intensity = 9.5 * (1 - this.dreamAmbienceCur * 0.55);
    }
    if (this.orreryGroup) {
      this.orreryGroup.rotation.y = elapsedTime * 0.9;
    }
    for (const w of this.steamWisps) {
      const t = (elapsedTime * 0.55 + w.userData.phase) % 1;
      w.position.y = 0.9 + t * 0.38;
      w.position.x = w.userData.baseX + Math.sin(elapsedTime * 2.2 + w.userData.phase) * 0.03;
      w.scale.setScalar(0.75 + Math.sin(t * Math.PI) * 0.55);
    }
    for (const f of this.fireflies) {
      const p = f.userData.phase;
      const sp = f.userData.speed;
      f.position.x = f.userData.bx + Math.sin(elapsedTime * sp + p) * 0.48;
      f.position.y = f.userData.by + Math.sin(elapsedTime * (sp * 1.4) + p * 1.7) * 0.28;
      f.position.z = f.userData.bz + Math.cos(elapsedTime * (sp * 0.9) + p) * 0.42;
      f.scale.setScalar(0.65 + 0.45 * (0.5 + 0.5 * Math.sin(elapsedTime * 3.1 + p)));
    }
  }
}
