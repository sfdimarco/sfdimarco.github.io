/**
 * src/voice.js
 * Web Speech API Synthesis + Audio-Reactive Geometry Pulse callbacks
 * with persistent voice/pitch/rate preferences in localStorage.
 */

const VOICE_STORAGE_KEY = 'mook_museum_v01_voice';

export class MookVoice {
  constructor({ onPulse } = {}) {
    this.onPulse = onPulse || (() => {});
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.voices = [];
    this.config = this._loadConfig();
    this._pulseTimer = null;

    if (this.supported) {
      this._refreshVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        this._refreshVoices();
      };
    }
  }

  _loadConfig() {
    try {
      const raw = localStorage.getItem(VOICE_STORAGE_KEY);
      if (raw) {
        return {
          enabled: true,
          voiceURI: '',
          pitch: 0.85,
          rate: 1.0,
          ...JSON.parse(raw),
        };
      }
    } catch {
      // ignore
    }
    return { enabled: true, voiceURI: '', pitch: 0.85, rate: 1.0 };
  }

  saveConfig(partial) {
    this.config = { ...this.config, ...partial };
    try {
      localStorage.setItem(VOICE_STORAGE_KEY, JSON.stringify(this.config));
    } catch {
      // ignore
    }
  }

  getConfig() {
    return { ...this.config };
  }

  _refreshVoices() {
    if (!this.supported) return;
    this.voices = window.speechSynthesis.getVoices() || [];
    if (this.onVoicesReady) {
      this.onVoicesReady(this.voices);
    }
  }

  getVoices() {
    if (this.supported && this.voices.length === 0) {
      this.voices = window.speechSynthesis.getVoices() || [];
    }
    return this.voices;
  }

  stop() {
    if (this._pulseTimer) {
      clearInterval(this._pulseTimer);
      this._pulseTimer = null;
    }
    if (this.supported) {
      window.speechSynthesis.cancel();
    }
    this.onPulse(0, false);
  }

  speak(text) {
    if (!text) return;
    this.stop();

    // Even if muted or unsupported, give Mook a short visual pulse so dialogue feels alive
    if (!this.config.enabled || !this.supported) {
      this.onPulse(0.75, true);
      setTimeout(() => this.onPulse(0, false), Math.min(2200, Math.max(600, text.length * 25)));
      return;
    }

    // Strip emoji/markdown symbols for cleaner speech synthesis
    const spokenText = text.replace(/[🎬\[\]#*`]/g, '').replace(/\s+/g, ' ').trim();
    if (!spokenText) return;

    const utter = new SpeechSynthesisUtterance(spokenText);
    utter.pitch = Number(this.config.pitch) || 0.85;
    utter.rate = Number(this.config.rate) || 1.0;

    if (this.config.voiceURI) {
      const match = this.getVoices().find((v) => v.voiceURI === this.config.voiceURI);
      if (match) utter.voice = match;
    }

    utter.onstart = () => {
      this.onPulse(0.85, true);
      // Fallback rhythmic pulse for voices that don't fire onboundary frequently
      let tick = 0;
      this._pulseTimer = setInterval(() => {
        tick += 1;
        this.onPulse(0.45 + (tick % 3) * 0.28, true);
      }, 140);
    };

    utter.onboundary = () => {
      this.onPulse(1.15, true);
    };

    utter.onend = () => {
      if (this._pulseTimer) {
        clearInterval(this._pulseTimer);
        this._pulseTimer = null;
      }
      this.onPulse(0, false);
    };

    utter.onerror = () => {
      if (this._pulseTimer) {
        clearInterval(this._pulseTimer);
        this._pulseTimer = null;
      }
      this.onPulse(0, false);
    };

    window.speechSynthesis.speak(utter);
  }
}
import { museumStorage as localStorage } from './museum-storage.js';

