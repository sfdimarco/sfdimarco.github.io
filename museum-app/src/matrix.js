/**
 * src/matrix.js
 * Bounded N×N All-to-All Temporal Weight Matrix.
 * Represents every museum node (3 gallery zones + all exhibits), propagates bounded
 * relational weights in [-1, 1], drives Gallery 3's live CanvasTexture projection wall,
 * and outputs per-gallery lighting modulation metrics.
 */

import { ALIEN_PALETTE, getPaletteEntry } from './curator.js';

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export class TemporalWeightMatrix {
  constructor(galleries, exhibits) {
    this.nodes = [];
    this.indexById = new Map();
    this.weights = [];
    this.nodeStates = [];
    this.nodeEnergy = [];
    this.time = 0;
    this.history = [];

    this._initNodes(galleries, exhibits);

    // Offscreen 2D canvas used by Gallery 3 THREE.CanvasTexture
    this.canvas = document.createElement('canvas');
    this.canvas.width = 640;
    this.canvas.height = 512;
    this.ctx = this.canvas.getContext('2d');
    this._lastDraw = 0;

    this.renderCanvas();
  }

  _initNodes(galleries, exhibits) {
    this.nodes = [
      ...galleries.map((g, i) => ({
        id: g.id,
        label: `G${i + 1}`,
        fullName: g.shortName,
        kind: 'gallery',
      })),
      ...exhibits.map((ex) => ({
        id: ex.id,
        label: ex.name.slice(0, 6).toUpperCase(),
        fullName: ex.name,
        kind: 'exhibit',
      })),
    ];

    this.indexById.clear();
    this.nodes.forEach((n, idx) => this.indexById.set(n.id, idx));

    const N = this.nodes.length;
    this.weights = Array.from({ length: N }, (_, i) =>
      Array.from({ length: N }, (_, j) => {
        if (i === j) return 0.75;
        // Deterministic initial coupling
        const seed = Math.sin((i + 1) * 1.7 + (j + 1) * 2.3) * 0.35;
        return clamp(seed, -0.8, 0.8);
      })
    );

    this.nodeStates = this.nodes.map((n, i) => {
      if (n.kind === 'gallery') return i === 0 ? 2 : i === 1 ? 7 : 6;
      const ex = exhibits.find((e) => e.id === n.id);
      return ex ? ex.stateCode : 0;
    });

    this.nodeEnergy = this.nodes.map(() => 0.35);

    // Couple each exhibit strongly to its home gallery
    exhibits.forEach((ex) => {
      this.coupleNodeToGallery(ex.id, ex.galleryId, 0.55);
    });
  }

  syncExhibits(exhibits) {
    for (const ex of exhibits) {
      const idx = this.indexById.get(ex.id);
      if (idx !== undefined) {
        this.nodeStates[idx] = ex.stateCode;
      }
    }
  }

  /**
   * Dynamically registers a newly built exhibit into the bounded N×N temporal weight matrix.
   */
  addNode(exhibit) {
    if (!exhibit || this.indexById.has(exhibit.id)) return;
    const newIdx = this.nodes.length;
    this.nodes.push({
      id: exhibit.id,
      label: exhibit.name.slice(0, 6).toUpperCase(),
      fullName: exhibit.name,
      kind: 'exhibit',
    });
    this.indexById.set(exhibit.id, newIdx);
    this.nodeStates.push(exhibit.stateCode ?? 6);
    this.nodeEnergy.push(0.75);

    // Extend existing rows and add new row
    for (let i = 0; i < newIdx; i++) {
      const w = clamp(Math.sin((i + 1) * 1.9 + newIdx) * 0.3, -0.8, 0.8);
      this.weights[i].push(w);
    }
    const newRow = [];
    for (let j = 0; j < newIdx; j++) {
      newRow.push(this.weights[j][newIdx]);
    }
    newRow.push(0.8);
    this.weights.push(newRow);

    this.coupleNodeToGallery(exhibit.id, exhibit.galleryId, 0.6);
    this.pulseNode(exhibit.id, 0.45, exhibit.stateCode ?? 6);
  }

  coupleNodeToGallery(exhibitId, galleryId, strength = 0.3, lockedIds = new Set()) {
    const i = this.indexById.get(exhibitId);
    const j = this.indexById.get(galleryId);
    if (i === undefined || j === undefined) return;
    if (lockedIds.has(exhibitId)) return;

    this.weights[i][j] = clamp(this.weights[i][j] + strength, -1, 1);
    this.weights[j][i] = clamp(this.weights[j][i] + strength, -1, 1);
    this.nodeEnergy[i] = clamp(this.nodeEnergy[i] + Math.abs(strength) * 0.5, 0, 1);
    this.nodeEnergy[j] = clamp(this.nodeEnergy[j] + Math.abs(strength) * 0.4, 0, 1);
  }

  /**
   * Updates one node and propagates bounded damped coupling across all other nodes.
   */
  pulseNode(nodeId, intensity = 0.4, stateCode = null, lockedIds = new Set()) {
    const idx = this.indexById.get(nodeId);
    if (idx === undefined) return false;

    const N = this.nodes.length;
    if (stateCode !== null && !lockedIds.has(nodeId)) {
      this.nodeStates[idx] = stateCode;
    }

    this.nodeEnergy[idx] = clamp(this.nodeEnergy[idx] + Math.abs(intensity), 0, 1);

    // Bounded all-to-all propagation (tanh keeps every cell strictly in [-1, 1])
    for (let j = 0; j < N; j++) {
      if (j === idx) {
        this.weights[idx][idx] = clamp(this.weights[idx][idx] + intensity * 0.25, 0.1, 1);
        continue;
      }
      const targetId = this.nodes[j].id;
      const resistance = lockedIds.has(targetId) ? 0.08 : 0.42;
      const delta = intensity * resistance * Math.cos((idx - j) * 0.65);
      this.weights[idx][j] = Math.tanh(this.weights[idx][j] + delta);
      this.weights[j][idx] = Math.tanh(this.weights[j][idx] + delta * 0.85);
      this.nodeEnergy[j] = clamp(this.nodeEnergy[j] + Math.abs(delta) * 0.35, 0, 1);
    }
    return true;
  }

  /**
   * Advances bounded temporal oscillation & gentle equilibrium decay.
   */
  step(dt, exhibits = []) {
    this.time += dt;
    const lockedIds = new Set(exhibits.filter((e) => e.locked).map((e) => e.id));
    this.syncExhibits(exhibits);

    const N = this.nodes.length;
    let totalEnergy = 0;

    for (let i = 0; i < N; i++) {
      const isLocked = lockedIds.has(this.nodes[i].id);
      // Gentle decay toward baseline 0.28
      const baseline = isLocked ? 0.5 : 0.28;
      this.nodeEnergy[i] += (baseline - this.nodeEnergy[i]) * Math.min(1, dt * 0.45);
      totalEnergy += this.nodeEnergy[i];

      for (let j = i + 1; j < N; j++) {
        const jLocked = lockedIds.has(this.nodes[j].id);
        const driftScale = isLocked || jLocked ? 0.004 : 0.022;
        const wave = Math.sin(this.time * 0.6 + i * 0.9 + j * 1.1) * driftScale * dt;
        const w = clamp(this.weights[i][j] * (1 - 0.03 * dt) + wave, -1, 1);
        this.weights[i][j] = w;
        this.weights[j][i] = w;
      }
    }

    const avgEnergy = totalEnergy / Math.max(1, N);
    if (this.history.length === 0 || this.time - this._lastDraw > 0.08) {
      this.history.push(avgEnergy);
      if (this.history.length > 72) this.history.shift();
      this.renderCanvas(lockedIds);
      this._lastDraw = this.time;
      return true; // signal CanvasTexture needsUpdate
    }
    return false;
  }

  /**
   * Returns per-gallery lighting modulation derived from live matrix weights.
   */
  getGalleryModulation(galleryId) {
    const idx = this.indexById.get(galleryId);
    if (idx === undefined) {
      return { energy: 0.3, hex: '#00FFFF', stateCode: 0 };
    }
    const row = this.weights[idx];
    let strongestJ = idx;
    let maxAbs = 0;
    let sum = 0;
    for (let j = 0; j < row.length; j++) {
      if (j === idx) continue;
      const a = Math.abs(row[j]);
      sum += a;
      if (a > maxAbs) {
        maxAbs = a;
        strongestJ = j;
      }
    }
    const energy = clamp(this.nodeEnergy[idx] * 0.65 + (sum / Math.max(1, row.length - 1)) * 0.5, 0.15, 1);
    const dominantState = this.nodeStates[strongestJ] ?? 6;
    return {
      energy,
      stateCode: dominantState,
      hex: getPaletteEntry(dominantState).hex,
    };
  }

  getCanvas() {
    return this.canvas;
  }

  renderCanvas(lockedIds = new Set()) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const N = this.nodes.length;

    // Background
    ctx.fillStyle = '#06080f';
    ctx.fillRect(0, 0, W, H);

    // Header
    ctx.fillStyle = '#00FFFF';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('EMERGENT TEMPORAL WEIGHT MATRIX  [N×N BOUNDED]', 20, 28);
    ctx.fillStyle = '#8b9bb4';
    ctx.font = '12px monospace';
    ctx.fillText(`NODES: ${N}   T=${this.time.toFixed(1)}s   COUPLING: [-1.0, +1.0]`, 20, 46);

    // Matrix grid geometry (adaptive label stride so even 30+ nodes render cleanly with zero overlapping text!)
    const leftPad = 88;
    const topPad = 86;
    const gridSize = 324;
    const cell = gridSize / N;
    const labelStep = N > 22 ? 3 : N > 13 ? 2 : 1;

    for (let i = 0; i < N; i++) {
      const nodeI = this.nodes[i];
      const y = topPad + i * cell;
      const showLabel = i % labelStep === 0 || i < 3 || lockedIds.has(nodeI.id);

      if (showLabel) {
        // Row label
        const stateI = this.nodeStates[i] ?? 0;
        ctx.fillStyle = getPaletteEntry(stateI).hex;
        ctx.font = N > 18 ? 'bold 9.5px monospace' : 'bold 11px monospace';
        ctx.textAlign = 'right';
        const prefix = lockedIds.has(nodeI.id) ? '🎬 ' : '';
        ctx.fillText(`${prefix}${nodeI.label.slice(0, 8)}`, leftPad - 8, y + Math.max(8, cell * 0.7));

        // Column label
        ctx.save();
        ctx.translate(leftPad + i * cell + cell * 0.5, topPad - 8);
        ctx.rotate(-Math.PI / 4);
        ctx.textAlign = 'left';
        ctx.fillText(nodeI.label.slice(0, 7), 0, 0);
        ctx.restore();
      }

      for (let j = 0; j < N; j++) {
        const x = leftPad + j * cell;
        const w = this.weights[i][j];
        const absW = Math.abs(w);
        const paletteHex = getPaletteEntry(this.nodeStates[j] ?? 0).hex;

        // Cell fill tinted by target node's Alien Color and weight magnitude
        ctx.fillStyle = '#0d1220';
        ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);

        ctx.globalAlpha = 0.14 + absW * 0.78;
        ctx.fillStyle = w >= 0 ? paletteHex : '#FF0000';
        ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
        ctx.globalAlpha = 1;

        // Numeric weight readout for clarity
        ctx.fillStyle = absW > 0.55 ? '#04060a' : '#dbe7ff';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(w.toFixed(1), x + cell * 0.5, y + cell * 0.62);
      }
    }

    // Right-side Node Energy Bars
    const barX = leftPad + gridSize + 24;
    const barW = W - barX - 24;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9db2ce';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('NODE RESONANCE', barX, topPad - 6);

    for (let i = 0; i < N; i++) {
      const y = topPad + i * cell + 4;
      const h = Math.max(8, cell - 10);
      const energy = this.nodeEnergy[i];
      const hex = getPaletteEntry(this.nodeStates[i] ?? 0).hex;

      ctx.fillStyle = '#111827';
      ctx.fillRect(barX, y, barW, h);
      ctx.fillStyle = hex;
      ctx.fillRect(barX, y, barW * clamp(energy, 0, 1), h);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '10px monospace';
      ctx.fillText(`${this.nodes[i].label} [${this.nodeStates[i]}]`, barX + 4, y + h - 3);
    }

    // Bottom Temporal Waveform Strip
    const waveX = 20;
    const waveY = 428;
    const waveW = W - 40;
    const waveH = 66;
    ctx.fillStyle = '#0a0f1d';
    ctx.fillRect(waveX, waveY, waveW, waveH);
    ctx.strokeStyle = '#1e293b';
    ctx.strokeRect(waveX, waveY, waveW, waveH);

    if (this.history.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = ALIEN_PALETTE[6].hex;
      ctx.lineWidth = 2;
      this.history.forEach((val, idx) => {
        const px = waveX + (idx / (this.history.length - 1)) * waveW;
        const py = waveY + waveH - 8 - clamp(val, 0, 1) * (waveH - 16);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    ctx.fillStyle = '#8b9bb4';
    ctx.font = '10px monospace';
    ctx.fillText('TEMPORAL COHERENCE TRACE', waveX + 8, waveY + 14);
  }
}
