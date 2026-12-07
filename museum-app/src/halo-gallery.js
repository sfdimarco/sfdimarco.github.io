/**
 * src/halo-gallery.js
 * Loads ALL HALO cards (./halo-cards/halo-card-data.js + ./halo-cards/halo-cards.js),
 * renders real HaloCards canvases onto 3D museum card stands, and drives the
 * interactive HALO Binder drawer across all 17 decks (including Kip's & Lo's).
 */

import * as THREE from 'three';

function loadScriptOnce(src, checkGlobal) {
  return new Promise((resolve, reject) => {
    if (checkGlobal()) return resolve(true);
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve(true);
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

export class HaloCardGallery {
  constructor() {
    this.ready = false;
    this.data = null;
    this.renderer = null;
    this.cards = [];
  }

  async init() {
    try {
      await loadScriptOnce('./halo-cards/halo-card-data.js', () => Boolean(window.HALO_CARD_DATA));
      await loadScriptOnce('./halo-cards/halo-cards.js', () => Boolean(window.HaloCards));
      this.data = window.HALO_CARD_DATA;
      this.renderer = window.HaloCards;
      this.cards = Array.isArray(this.data?.cards) ? this.data.cards : [];
      this.ready = Boolean(this.data && this.renderer && this.cards.length > 0);
      return this.ready;
    } catch (err) {
      console.warn('HALO cards unavailable:', err);
      return false;
    }
  }

  getDeckOptions() {
    if (!this.data) return [];
    const order = this.data.deckOrder || Object.keys(this.data.deckNames || {});
    return order.map((id) => ({
      id,
      name: this.data.deckNames?.[id] || id,
      count: this.cards.filter((c) => c.deck === id).length,
    }));
  }

  filterCards(deckId = 'all', query = '') {
    const q = String(query || '').trim().toLowerCase();
    return this.cards.filter((c) => {
      if (deckId && deckId !== 'all' && c.deck !== deckId) return false;
      if (!q) return true;
      return (
        (c.name || '').toLowerCase().includes(q) ||
        (c.type || '').toLowerCase().includes(q) ||
        (c.flavor || '').toLowerCase().includes(q) ||
        (c.deck || '').toLowerCase().includes(q)
      );
    });
  }

  renderCardCanvas(card, width = 220, finish = 'laminate') {
    if (!this.renderer || !card) return null;
    try {
      const h = Math.round(width * 1.4);
      const cv = document.createElement('canvas');
      cv.width = width;
      cv.height = h;
      const g = cv.getContext('2d');
      this.renderer.draw(g, card, 0, 0, width, { finish, t: 0 });
      return cv;
    } catch (err) {
      console.warn('HaloCards.draw failed:', card.id, err);
      return null;
    }
  }

  renderCardTexture(card, width = 260) {
    const cv = this.renderCardCanvas(card, width, 'laminate');
    if (!cv) return null;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }

  /**
   * Returns 8 featured cards (highlighting Mook, Mush, Kip, Lo, and commanders)
   * for the 3D HALO Card Showcase Wall in Gallery 3.
   */
  getFeaturedCards(deckId = 'all', limit = 8) {
    if (deckId && deckId !== 'all') {
      return this.filterCards(deckId).slice(0, limit);
    }
    const preferredDecks = ['mook', 'mush', 'ftKip', 'ftLo', 'finley', 'bronconius', 'rose', 'tortimer'];
    const picks = [];
    for (const d of preferredDecks) {
      const found = this.cards.find((c) => c.deck === d && !picks.includes(c));
      if (found) picks.push(found);
      if (picks.length >= limit) break;
    }
    for (const c of this.cards) {
      if (picks.length >= limit) break;
      if (!picks.includes(c)) picks.push(c);
    }
    return picks;
  }
}
