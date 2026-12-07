import { continuityMode } from './continuity.js';

export const STUDIO_RELEASE = import.meta.env?.VITE_MUSEUM_STUDIO_RELEASE === 'true';
export const LIVING_RELEASE = import.meta.env?.VITE_MUSEUM_LIVING_RELEASE === 'true';

export function museumStorageKey(key, studio = STUDIO_RELEASE) {
  return studio ? `meadow_studio_v1:${key}` : key;
}

export const museumStorage = {
  getItem(key) {
    return globalThis.localStorage.getItem(continuityMode ? `museum_continuity:${key}` : museumStorageKey(key));
  },
  setItem(key, value) {
    globalThis.localStorage.setItem(continuityMode ? `museum_continuity:${key}` : museumStorageKey(key), value);
  },
};
