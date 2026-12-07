import { publicMuseumState } from './archive-state.js';

const PAINTINGS_STORAGE_KEY = 'mook_museum_v01_paintings_v1';
const SYNC_URL_STORAGE_KEY = 'mook_museum_v01_shared_sync_url';
const DEFAULT_SHARED_ARCHIVE_URL = 'https://mook-museum-sync.sfdimarco.workers.dev/state';

export class ProgressiveMuseumArchive {
  constructor({ museum, curator, life, workshop, mook, localOnly = false }) {
    this.museum = museum;
    this.curator = curator;
    this.life = life;
    this.workshop = workshop;
    this.mook = mook;
    this.localOnly = localOnly;
    this.syncUrl = localOnly ? '' : this._loadSyncUrl();
    this.lastStatus = 'Local museum active.';
    this.onStatusChange = null;
  }

  _loadSyncUrl() {
    const defaultUrl = globalThis.location?.hostname === 'sfdimarco.github.io' ? DEFAULT_SHARED_ARCHIVE_URL : '';
    try {
      return localStorage.getItem(SYNC_URL_STORAGE_KEY) ?? defaultUrl;
    } catch {
      return defaultUrl;
    }
  }

  setSyncUrl(value) {
    if (this.localOnly) {
      this._setStatus('This rehearsal uses a local archive.');
      return false;
    }
    const url = value.trim();
    if (url) {
      try {
        const parsed = new URL(url);
        if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(parsed.hostname))) {
          throw new Error('Unsupported archive URL');
        }
        if (parsed.username || parsed.password) throw new Error('Credentials in archive URL');
      } catch {
        this._setStatus('Enter a public HTTPS archive URL or leave it blank.');
        return false;
      }
    }
    this.syncUrl = url;
    try {
      localStorage.setItem(SYNC_URL_STORAGE_KEY, url);
    } catch {
      // The setting is still available for this visit.
    }
    if (!url) this._setStatus('Local museum active.');
    return true;
  }

  _setStatus(message) {
    this.lastStatus = message;
    this.onStatusChange?.(message);
  }

  saveLocalPaintings(records = this.museum.exportMookPaintings()) {
    try {
      localStorage.setItem(PAINTINGS_STORAGE_KEY, JSON.stringify(records.slice(-16)));
    } catch {
      try {
        localStorage.setItem(PAINTINGS_STORAGE_KEY, JSON.stringify(records.slice(-8)));
      } catch {
        // Keep the paintings active in this visit if storage is full or unavailable.
      }
    }
  }

  loadLocalPaintings() {
    try {
      const records = JSON.parse(localStorage.getItem(PAINTINGS_STORAGE_KEY));
      return Array.isArray(records) ? records : [];
    } catch {
      return [];
    }
  }

  buildSnapshot() {
    const exhibits = this.curator?.getState().exhibits ?? [];
    const life = this.life?.getState() ?? {};
    const workshop = this.workshop?.getState() ?? {};
    return publicMuseumState({
      updatedAt: new Date().toISOString(),
      paintings: this.museum.exportMookPaintings(),
      exhibits: exhibits.filter((exhibit) => exhibit.builtByMook || exhibit.locked),
      building: {
        wallColorId: life.wallColorId,
        floorStyleId: life.floorStyleId,
        trimStyleId: life.trimStyleId,
        skylightStyleId: life.skylightStyleId,
        decorCount: life.decorCount,
        expansionCount: workshop.expansionCount,
      },
      artFeedback: this.mook?.headBrain?.exportArtFeedback?.(),
    });
  }

  async initAndRestore(options) {
    const paintings = this.loadLocalPaintings();
    if (paintings.length) this.museum.restoreMookPaintings(paintings);

    const baseline = await this._read('./museum-state.json');
    if (baseline) this._mergeSnapshot(baseline, options);
    await this.pullNow(options);
  }

  async pullNow(options) {
    if (this.localOnly) return false;
    const url = this.syncUrl;
    if (!url) return false;
    const snapshot = await this._read(url);
    if (url !== this.syncUrl) return false;
    if (!snapshot) {
      this._setStatus('Shared collection unavailable. Your local museum is active.');
      return false;
    }
    this._mergeSnapshot(snapshot, options);
    this._setStatus('Shared collection loaded. Your activity saves in this browser.');
    return true;
  }

  async _read(url) {
    try {
      const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(7000) });
      if (!response.ok) return null;
      const snapshot = await response.json();
      if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) return null;
      return publicMuseumState(snapshot);
    } catch {
      return null;
    }
  }

  _mergeSnapshot(snapshot, { onExpandWing } = {}) {
    const { building, paintings, exhibits, artFeedback } = snapshot;
    const expansions = this.workshop?.getState().expansionCount ?? 0;
    for (let index = expansions; index < building.expansionCount; index++) onExpandWing?.(index);
    const decor = this.life?.getState().decorCount ?? 0;
    for (let index = decor; index < building.decorCount; index++) this.museum.addBuildingDecor(index);

    const occupied = new Set(this.museum.exportMookPaintings().map((painting) => painting.slotIdx));
    const newPaintings = paintings.filter((painting) => !occupied.has(painting.slotIdx));
    if (newPaintings.length) this.museum.restoreMookPaintings(newPaintings);

    this.curator?.restoreArchiveExhibits(exhibits);
    const brain = this.mook?.headBrain;
    if (Object.keys(artFeedback).length && brain?.mergeSharedArtFeedback(artFeedback)) {
      this.museum.syncArtworkHeartBadges((id) => brain.getArtworkFeedback(id).likes);
    }
  }

  downloadSnapshot() {
    const blob = new Blob([JSON.stringify(this.buildSnapshot(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'museum-state.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    this._setStatus('Collection downloaded. Review the artwork and titles before publishing.');
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

