/**
 * src/episode-wing.js
 * The Season 1 Episode Pavilion (North Wing, Episodes 1–17) for The Museum · Mook & Mush.
 *
 * Connects directly behind the main museum back wall (z = -7.5 to z = -64.5, x in [-15, +15]):
 *  - West Aisle (x = -14.7 wall, x = -10.0 pedestals): Episodes 1–8
 *  - East Aisle (x = +14.7 wall, x = +10.0 pedestals): Episodes 9–16
 *  - North Grand Apse Finale (x = 0, z = -59.5 / -64.2): Episode 17 — THE CLOUD SHEEP
 *
 * Every exhibition bay includes:
 *  - Framed 16:9 HD episode keyframe (./episodes/epXX.jpg)
 *  - Archival paper museum plaque with wrapped curatorial synopsis & cast
 *  - Pedestal with Alien Color status ring & bespoke GEO_SPLAT 3D sculpture
 */

import * as THREE from 'three';
import { EPISODES_1_17 } from './episodes-data.js';
import { evaluateGeoHandleToSplats } from './geosplat.js';
import { getPaletteEntry } from './curator.js';

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = text.split(/\s+/);
  let line = '';
  let lineCount = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line.slice(0, -1)}…`, x, y);
        return;
      }
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, y);
  }
}

function makeBannerTexture(title, subtitle, accentHex = '#b98e62', w = 1024, h = 192) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#efe9e0';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 18, h);
  ctx.fillRect(w - 18, 0, 18, h);

  ctx.strokeStyle = 'rgba(18, 12, 22, 0.24)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, w - 8, h - 8);

  ctx.fillStyle = '#120c16';
  ctx.textAlign = 'center';
  ctx.font = 'bold 46px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText(title, w / 2, h * 0.48);

  ctx.fillStyle = 'rgba(18, 12, 22, 0.72)';
  ctx.font = '600 22px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText(subtitle, w / 2, h * 0.78);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeEpisodePlaqueTexture(ep) {
  const w = 1024;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Archival paper museum plaque
  ctx.fillStyle = '#efe9e0';
  ctx.fillRect(0, 0, w, h);

  // Left Alien Color accent bar
  ctx.fillStyle = ep.accentHex || '#b98e62';
  ctx.fillRect(0, 0, 20, h);

  // Brass border
  ctx.strokeStyle = 'rgba(18, 12, 22, 0.22)';
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, w - 6, h - 6);

  // Episode tag & runtime
  const epTag = `EPISODE ${String(ep.ep).padStart(2, '0')} · ${ep.runtime} · ${ep.location.toUpperCase()}`;
  ctx.fillStyle = '#7a5230';
  ctx.font = '700 20px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(epTag.slice(0, 68), 40, 44);

  // Main Title
  ctx.fillStyle = '#120c16';
  ctx.font = 'bold 38px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText(`${ep.title}  —  ${ep.subtitle}`.slice(0, 46), 40, 92);

  // Divider line
  ctx.fillStyle = 'rgba(185, 142, 98, 0.55)';
  ctx.fillRect(40, 108, w - 80, 2);

  // Wrapped curatorial synopsis
  ctx.fillStyle = '#261d2e';
  ctx.font = '500 22px system-ui, -apple-system, Segoe UI, sans-serif';
  wrapText(ctx, ep.synopsis, 40, 142, w - 80, 30, 3);

  // Footer artifact + cast line
  ctx.fillStyle = 'rgba(18, 12, 22, 0.68)';
  ctx.font = '600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  const footer = `ARTIFACT: ${ep.artifactTitle.toUpperCase()}  ·  CAST: ${ep.characters.slice(0, 5).join(', ')}`;
  ctx.fillText(footer.slice(0, 86), 40, 272);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloatingTagTexture(ep, splatCount) {
  const w = 512;
  const h = 136;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#efe9e0';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = ep.accentHex || '#b98e62';
  ctx.fillRect(0, 0, 14, h);

  ctx.strokeStyle = 'rgba(18, 12, 22, 0.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  ctx.fillStyle = '#120c16';
  ctx.font = 'bold 28px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`EP.${String(ep.ep).padStart(2, '0')} · ${ep.title}`.slice(0, 26), 26, 56);

  ctx.fillStyle = 'rgba(18, 12, 22, 0.72)';
  ctx.font = '600 17px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
  ctx.fillText(`${ep.artifactTitle.slice(0, 26).toUpperCase()} · ${splatCount} PTS`, 26, 102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class EpisodeExhibitionWing {
  constructor(splatParams) {
    this.group = new THREE.Group();
    this.group.name = 'Season1EpisodeWing';

    this.splatParams = {
      ...splatParams,
      density: Math.min(splatParams.density || 1100, 800),
    };

    this.bays = new Map(); // epNum -> bay record
    this.clickableMeshes = [];
    this.textureLoader = new THREE.TextureLoader();

    this._buildArchitecture();
    this._buildAllBays();
  }

  _buildArchitecture() {
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x201828,
      roughness: 0.74,
      metalness: 0.14,
    });
    const trimStoneMat = new THREE.MeshStandardMaterial({
      color: 0x352a3f,
      roughness: 0.65,
      metalness: 0.16,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb98e62,
      roughness: 0.32,
      metalness: 0.78,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x27d3e8,
      emissive: 0x162b3a,
      emissiveIntensity: 0.4,
      roughness: 0.15,
      metalness: 0.35,
      transparent: true,
      opacity: 0.35,
    });

    const wingLen = 57.2; // z = -7.5 to z = -64.7
    const wingCenterZ = -36.1;
    const wingW = 30.0; // x = -15 to +15

    // Floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(wingW, wingLen),
      new THREE.MeshStandardMaterial({ color: 0x18121f, roughness: 0.48, metalness: 0.24 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0.002, wingCenterZ);
    floor.receiveShadow = true;
    this.group.add(floor);

    // Central museum carpet runner leading to Ep. 17 Grand Apse
    const runner = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, wingLen - 3.5),
      new THREE.MeshStandardMaterial({ color: 0x2c172b, roughness: 0.85, metalness: 0.05 })
    );
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(0, 0.012, wingCenterZ - 0.4);
    this.group.add(runner);

    for (const rx of [-2.85, 2.85]) {
      const brassStrip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, wingLen - 3.5), brassMat);
      brassStrip.position.set(rx, 0.015, wingCenterZ - 0.4);
      this.group.add(brassStrip);
    }

    // Ceiling
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(wingW, wingLen),
      new THREE.MeshStandardMaterial({ color: 0x120c16, roughness: 0.9, metalness: 0.1 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 7.3, wingCenterZ);
    this.group.add(ceiling);

    // Skylight spine running down the center of the roof
    const skylight = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.4, wingLen - 6), glassMat);
    skylight.position.set(0, 7.45, wingCenterZ);
    this.group.add(skylight);

    // West, East, and North Apse walls (dark cinema interior)
    const westWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.3, wingLen), wallMat);
    westWall.position.set(-15.0, 3.65, wingCenterZ);
    this.group.add(westWall);

    const eastWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.3, wingLen), wallMat);
    eastWall.position.set(15.0, 3.65, wingCenterZ);
    this.group.add(eastWall);

    const northWall = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.5, 7.3, 0.5), wallMat);
    northWall.position.set(0, 3.65, -64.7);
    this.group.add(northWall);

    // Sunlit Beaux-Arts limestone exterior cladding & roofline cornice wrapping the North Wing
    // (so viewing from the Cabin clearing or grounds shows cohesive museum stonework instead of a black wall!)
    const extStoneMat = new THREE.MeshStandardMaterial({ color: 0xe6ddd0, roughness: 0.78, metalness: 0.05 });
    const extTrimMat = new THREE.MeshStandardMaterial({ color: 0xd6c8b6, roughness: 0.68, metalness: 0.08 });
    for (const sx of [-15.28, 15.28]) {
      const extSide = new THREE.Mesh(new THREE.BoxGeometry(0.16, 7.45, wingLen + 0.4), extStoneMat);
      extSide.position.set(sx, 3.72, wingCenterZ);
      this.group.add(extSide);
      const extCornice = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.42, wingLen + 0.8), extTrimMat);
      extCornice.position.set(sx, 7.52, wingCenterZ);
      this.group.add(extCornice);
    }
    const extBack = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.75, 7.45, 0.18), extStoneMat);
    extBack.position.set(0, 3.72, -65.02);
    this.group.add(extBack);
    const extRoof = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.6, 0.18, wingLen + 0.4), extTrimMat);
    extRoof.position.set(0, 7.42, wingCenterZ);
    this.group.add(extRoof);

    // Brass wainscot rails along West, East, and North walls
    const westRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, wingLen - 0.5), brassMat);
    westRail.position.set(-14.74, 1.12, wingCenterZ);
    this.group.add(westRail);

    const eastRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, wingLen - 0.5), brassMat);
    eastRail.position.set(14.74, 1.12, wingCenterZ);
    this.group.add(eastRail);

    const northRail = new THREE.Mesh(new THREE.BoxGeometry(wingW - 0.5, 0.08, 0.12), brassMat);
    northRail.position.set(0, 1.12, -64.4);
    this.group.add(northRail);

    // Architectural pilasters & coffered ceiling beams separating each bay
    for (let i = 0; i <= 8; i++) {
      const bz = -9.7 - i * 6.2;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(wingW - 0.4, 0.34, 0.38), trimStoneMat);
      beam.position.set(0, 7.12, bz);
      this.group.add(beam);

      for (const sx of [-14.72, 14.72]) {
        const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.3, 0.42), trimStoneMat);
        pilaster.position.set(sx, 3.65, bz);
        this.group.add(pilaster);
      }
    }

    // Entrance Header Sign inside the North Wing (facing North as you enter from Gallery 2)
    const headerTex = makeBannerTexture(
      'SEASON 1 EXHIBITION · EPISODES 1–17',
      'THE MISADVENTURES OF MOOK & MUSH · CLICK ANY BAY TO INSPECT OR WATCH',
      '#b98e62',
      1152,
      192
    );
    const headerSign = new THREE.Mesh(
      new THREE.PlaneGeometry(11.0, 1.8),
      new THREE.MeshBasicMaterial({ map: headerTex })
    );
    headerSign.position.set(0, 5.9, -8.05);
    headerSign.rotation.y = Math.PI; // visible looking back toward South
    this.group.add(headerSign);

    const entryArchSign = new THREE.Mesh(
      new THREE.PlaneGeometry(9.6, 1.6),
      new THREE.MeshBasicMaterial({ map: headerTex })
    );
    entryArchSign.position.set(0, 5.85, -10.2);
    this.group.add(entryArchSign);

    // Warm evenly spaced gallery overhead lights (efficient light count)
    const lightZPositions = [-14, -26, -38, -50, -60];
    lightZPositions.forEach((lz, idx) => {
      const isFinale = idx === lightZPositions.length - 1;
      const light = new THREE.PointLight(
        isFinale ? 0xe0f2fe : 0xf7e8d4,
        isFinale ? 28 : 22,
        28,
        1.45
      );
      light.position.set(0, 6.2, lz);
      this.group.add(light);
    });
  }

  _buildAllBays() {
    const pedGeo = new THREE.CylinderGeometry(0.72, 0.85, 1.15, 24);
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.62,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb98e62,
      roughness: 0.32,
      metalness: 0.78,
    });
    const ringGeo = new THREE.TorusGeometry(0.86, 0.045, 10, 36);

    EPISODES_1_17.forEach((ep) => {
      const isFinale = ep.ep === 17;
      const isWest = ep.ep <= 8;
      const rowIdx = isWest ? ep.ep - 1 : ep.ep - 9;
      const bayZ = isFinale ? -59.6 : -12.8 - rowIdx * 6.2;

      const bayGroup = new THREE.Group();
      bayGroup.name = `EpisodeBay_${ep.ep}`;

      // 1. Pedestal & GEO_SPLAT Sculpture
      const pedX = isFinale ? 0 : isWest ? -9.8 : 9.8;
      const pedZ = bayZ;

      const pedGroup = new THREE.Group();
      pedGroup.position.set(pedX, 0, pedZ);

      if (isFinale) {
        // Grand Finale Dais
        const dais = new THREE.Mesh(
          new THREE.CylinderGeometry(2.3, 2.5, 0.24, 36),
          new THREE.MeshStandardMaterial({ color: 0x2b2233, roughness: 0.5, metalness: 0.3 })
        );
        dais.position.y = 0.12;
        pedGroup.add(dais);

        const daisTrim = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.045, 10, 48), brassMat);
        daisTrim.rotation.x = Math.PI / 2;
        daisTrim.position.y = 0.24;
        pedGroup.add(daisTrim);
      }

      const base = new THREE.Mesh(pedGeo, pedMat);
      base.position.y = isFinale ? 0.82 : 0.575;
      base.castShadow = true;
      base.receiveShadow = true;
      base.userData = { episodeNumber: ep.ep, episodeAction: 'inspect' };
      pedGroup.add(base);
      this.clickableMeshes.push(base);

      // Alien Color glowing status ring
      const palette = getPaletteEntry(ep.stateCode);
      const ringColor = new THREE.Color(ep.accentHex || palette.hex);
      const ringMat = new THREE.MeshStandardMaterial({
        color: ringColor,
        emissive: ringColor,
        emissiveIntensity: isFinale ? 1.15 : 0.78,
        roughness: 0.2,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = isFinale ? 0.30 : 0.06;
      pedGroup.add(ring);

      // Brass collar on top of pedestal
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.025, 8, 32), brassMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = isFinale ? 1.39 : 1.15;
      pedGroup.add(collar);

      // Bespoke GEO_SPLAT 3D Sculpture
      const bodyGroup = new THREE.Group();
      const topY = isFinale ? 1.48 : 1.24;
      bodyGroup.position.set(0, topY, 0);
      if (isFinale) {
        bodyGroup.scale.setScalar(1.25);
      }

      const splatObj = evaluateGeoHandleToSplats(ep.geoHandle, this.splatParams);
      splatObj.pointsMesh.visible = this.splatParams.renderMode !== 'handles';
      splatObj.handleOverlay.visible = this.splatParams.renderMode !== 'splats';
      bodyGroup.add(splatObj.pointsMesh);
      bodyGroup.add(splatObj.handleOverlay);
      pedGroup.add(bodyGroup);

      // Floating nameplate sprite above sculpture
      const tagSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: makeFloatingTagTexture(ep, splatObj.splatCount),
          transparent: true,
        })
      );
      tagSprite.scale.set(isFinale ? 2.2 : 1.85, isFinale ? 0.58 : 0.49, 1);
      tagSprite.position.set(0, topY + (isFinale ? 2.15 : 1.82), 0);
      pedGroup.add(tagSprite);

      bayGroup.add(pedGroup);

      // 2. Framed 16:9 HD Episode Keyframe Poster + Archival Wall Plaque
      const wallGroup = new THREE.Group();
      if (isFinale) {
        wallGroup.position.set(0, 0, -64.32);
        wallGroup.rotation.y = 0;
      } else if (isWest) {
        wallGroup.position.set(-14.68, 0, bayZ);
        wallGroup.rotation.y = Math.PI / 2;
      } else {
        wallGroup.position.set(14.68, 0, bayZ);
        wallGroup.rotation.y = -Math.PI / 2;
      }

      const posterW = isFinale ? 5.2 : 3.36;
      const posterH = posterW * (9 / 16);
      const posterY = isFinale ? 4.4 : 4.2;

      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(posterW + 0.18, posterH + 0.18, 0.08),
        brassMat
      );
      frame.position.set(0, posterY, 0);
      wallGroup.add(frame);

      const thumbTex = this.textureLoader.load(ep.thumbnail);
      thumbTex.colorSpace = THREE.SRGBColorSpace;
      const posterMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(posterW, posterH),
        new THREE.MeshBasicMaterial({ map: thumbTex })
      );
      posterMesh.position.set(0, posterY, 0.055);
      posterMesh.userData = { episodeNumber: ep.ep, episodeAction: 'watch' };
      wallGroup.add(posterMesh);
      this.clickableMeshes.push(posterMesh);

      // Archival Curatorial Wall Plaque underneath the poster
      const plaqueW = isFinale ? 5.2 : 3.45;
      const plaqueH = plaqueW * (300 / 1024);
      const plaqueY = posterY - posterH / 2 - plaqueH / 2 - 0.28;
      const plaqueTex = makeEpisodePlaqueTexture(ep);
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(plaqueW, plaqueH),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaqueMesh.position.set(0, plaqueY, 0.045);
      plaqueMesh.userData = { episodeNumber: ep.ep, episodeAction: 'watch' };
      wallGroup.add(plaqueMesh);
      this.clickableMeshes.push(plaqueMesh);

      bayGroup.add(wallGroup);
      this.group.add(bayGroup);

      // Precompute ideal camera & Mook inspection positions
      let camPos;
      let camTarget;
      let mookPos;
      if (isFinale) {
        camPos = new THREE.Vector3(0, 3.6, -52.8);
        camTarget = new THREE.Vector3(0, 2.7, -61.8);
        mookPos = new THREE.Vector3(-2.6, 2.35, -56.5);
      } else if (isWest) {
        camPos = new THREE.Vector3(-4.2, 3.1, bayZ + 0.6);
        camTarget = new THREE.Vector3(-12.5, 2.6, bayZ);
        mookPos = new THREE.Vector3(-7.0, 2.35, bayZ + 1.1);
      } else {
        camPos = new THREE.Vector3(4.2, 3.1, bayZ + 0.6);
        camTarget = new THREE.Vector3(12.5, 2.6, bayZ);
        mookPos = new THREE.Vector3(7.0, 2.35, bayZ + 1.1);
      }

      this.bays.set(ep.ep, {
        ep,
        bayGroup,
        pedGroup,
        bodyGroup,
        splatObj,
        ringMat,
        camPos,
        camTarget,
        mookPos,
        lookAt: new THREE.Vector3(pedX, topY + 0.55, pedZ),
      });
    });
  }

  getBay(epNum) {
    return this.bays.get(Number(epNum)) || null;
  }

  setSplatParams(params, needsRebuild = false) {
    this.splatParams = {
      ...params,
      density: Math.min(params.density || 1100, 800),
    };

    for (const bay of this.bays.values()) {
      if (needsRebuild) {
        bay.bodyGroup.remove(bay.splatObj.pointsMesh);
        bay.bodyGroup.remove(bay.splatObj.handleOverlay);
        bay.splatObj.geometry.dispose();
        bay.splatObj.material.dispose();

        bay.splatObj = evaluateGeoHandleToSplats(bay.ep.geoHandle, this.splatParams);
        bay.bodyGroup.add(bay.splatObj.pointsMesh);
        bay.bodyGroup.add(bay.splatObj.handleOverlay);
      }

      const u = bay.splatObj.material.uniforms;
      u.uSplatSize.value = this.splatParams.splatSize;
      u.uFuzz.value = this.splatParams.fuzz;
      u.uInkEdge.value = this.splatParams.inkEdge;

      bay.splatObj.pointsMesh.visible = this.splatParams.renderMode !== 'handles';
      bay.splatObj.handleOverlay.visible = this.splatParams.renderMode !== 'splats';
    }
  }

  getSplatStats() {
    let handles = 0;
    let splats = 0;
    for (const bay of this.bays.values()) {
      handles += bay.splatObj.handleCount;
      splats += bay.splatObj.splatCount;
    }
    return { handles, splats };
  }

  update(elapsedTime) {
    for (const bay of this.bays.values()) {
      bay.bodyGroup.rotation.y = elapsedTime * 0.38 + bay.ep.ep * 0.4;
      bay.splatObj.material.uniforms.uTime.value = elapsedTime;
    }
  }
}
