/**
 * src/halo-engine.js
 * Canonical HALO ALIQUID NIHIL Real-Time Match Engine — Powered by Mook's & Mush's Splat Brains!
 *
 * Uses the EXACT canonical rules engine (`src/halo-core.js` from sfdimarco.github.io/#/halo):
 *  - 7 Rings per planet (Economy, Industry, Science, Food, Population, Religion, Politics)
 *  - 3x3 Lane Grid (3 colored lanes: Lane 1 Red, Lane 2 Blue, Lane 3 Gold; FRONT / mid / back)
 *  - 159+ canonical cards, Commanders & once-per-game Big Moves, Traps, 3-in-a-line Fusion Combos
 *  - All 7 Ways to Win (Table, Economy 50 ECON, Science Machine, Food Harvest, Population Crowd, Religion Convert, Politics Treaty)
 *  - Supports BOTH:
 *     1. `mook-vs-mush`: Mook's Splat Brain vs Mush's Mycelial Splat Brain playing full canonical matches live!
 *     2. `visitor-vs-mook`: Visitor plays directly against Mook's Splat Brain (1v1 Duel, 3v3 Team, or 4-Planet FFA)!
 */

import { E, B, BG, PICKS, REBAL, C, RINGS, DECKS, COMBOS } from './halo-core.js';

export const HALO_GOAL_POINTS = 7; // 7 lit planet rings
export const HALO_START_SHIELD = 7;

export const HALO_DECK_CHOICES = [
  { key: 'mush', label: 'Mush · Queen Bloom (Food)' },
  { key: 'mook', label: 'Mook · Barbarossa (Table)' },
  { key: 'finley', label: 'Finley · Joanna Arch (Treaty/Econ)' },
  { key: 'bronconius', label: 'Bronconius · Doria (Religion)' },
  { key: 'rose', label: 'Rose · Titania (Science)' },
  { key: 'gil', label: 'Gil · Flip Capone (Crowd)' },
  { key: 'fhat', label: 'The Fhat · Rabbit (Table/Runners)' },
  { key: 'tortimer', label: 'Tortimer · Library Card (Food)' },
  { key: 'leo', label: 'Leo · Face-Down Cmd (Table)' },
  { key: 'ftKip', label: 'Kip · Bench Light (Science)' },
  { key: 'ftLo', label: 'Lo · Waymarks (Treaty)' },
];

export const HALO_TABLES = {
  duel: { label: '1 ON 1', desc: 'You against one planet.' },
  team: { label: '3 ON 3', desc: 'Two teams of three alternating round the sun.' },
  ffa4: { label: 'FFA · 4', desc: 'Four planets. Everyone for themselves.' },
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : '');

// Subtle synthesized WebAudio table sound effects (same palette as canonical HALO playtest)
class HaloAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }
  unlock() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch {
      this.ctx = null;
    }
  }
  tone(f0, f1, dur, type = 'sine', vol = 0.08, when = 0) {
    if (!this.ctx || this.muted) return;
    try {
      const t = this.ctx.currentTime + when;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(this.ctx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch {
      // ignore audio lock errors
    }
  }
  play(kind) {
    if (this.muted || !this.ctx) return;
    if (kind === 'play') this.tone(520, 660, 0.09, 'triangle', 0.06);
    else if (kind === 'hit') {
      this.tone(180, 50, 0.2, 'sawtooth', 0.1);
      this.tone(90, 40, 0.22, 'square', 0.05);
    } else if (kind === 'ring') this.tone(680, 130, 0.5, 'sine', 0.12);
    else if (kind === 'up') {
      this.tone(330, 660, 0.22, 'sine', 0.08);
      this.tone(495, 990, 0.25, 'sine', 0.06, 0.08);
    } else if (kind === 'trap') {
      this.tone(880, 220, 0.16, 'square', 0.07);
      this.tone(220, 880, 0.24, 'triangle', 0.07, 0.12);
    } else if (kind === 'big') {
      [196, 247, 294, 392].forEach((f, i) => this.tone(f, f * 1.01, 0.65, 'sawtooth', 0.05, i * 0.06));
    } else if (kind === 'out') {
      [392, 330, 262, 196].forEach((f, i) => this.tone(f, f * 0.98, 0.4, 'triangle', 0.08, i * 0.12));
    } else if (kind === 'win') {
      [262, 330, 392, 523, 659, 784].forEach((f, i) => this.tone(f, f, 0.36, 'triangle', 0.08, i * 0.09));
    } else if (kind === 'lose') {
      [330, 294, 247, 196].forEach((f, i) => this.tone(f, f * 0.97, 0.48, 'sine', 0.08, i * 0.16));
    }
  }
}

export class HaloLiveMatchEngine {
  constructor({ haloGallery, mook, mush, haloStation, life, workshop, onMatchEvent = null }) {
    this.haloGallery = haloGallery;
    this.mook = mook;
    this.mush = mush;
    this.haloStation = haloStation;
    this.life = life;
    this.workshop = workshop;
    this.onMatchEvent = onMatchEvent;

    this.listeners = new Set();
    this.audio = new HaloAudio();

    // Modes & config
    this.mode = 'mook-vs-mush'; // 'mook-vs-mush' | 'visitor-vs-mook'
    this.table = 'duel'; // 'duel' | 'team' | 'ffa4'
    this.playerDeck = 'mush';
    this.oppDeck = 'mook';
    this.autoPlay = true;
    this.speed = 820; // ms between live AI actions
    this.coachOn = true;
    try {
      if (localStorage.getItem('halo-coach') === 'off') this.coachOn = false;
    } catch {
      // ignore storage restrictions
    }

    // Canonical engine state
    this.match = null;
    this.S = null;
    this.human = -1; // -1 when watching AI vs AI; 0 when Visitor plays
    this.viewSeat = 0; // seat drawn at bottom of duel grid
    this.focus = 1; // rival seat drawn at top of duel grid
    this.mookSeat = 0;
    this.mushSeat = 1;

    // UI transient state
    this.sel = null;
    this.ask = null;
    this.info = '';
    this.err = '';
    this.fl = {};
    this.news = [];
    this.lastBanner = null;
    this.bannerSeq = 0;
    this.hideResult = false;
    this.showAllMoves = false;

    // Brain telemetry & per-match learning trackers
    this.mookThought = 'Scanning my opening hand and the 3 colored lanes with PFC...';
    this.mushThought = 'Growing spore bulwarks on the Food road inside my cap...';
    this._matchRecorded = false;
    this._seatTrack = {};
    this._lastCardBySeat = {};
    this._tickAccum = 0;
    this._holdTimer = 0;
  }

  // Compatibility getter used by debug tools & main.js
  get state() {
    if (!this.S) return null;
    return {
      mode: this.mode,
      table: this.table,
      active: !this.S.result,
      finished: Boolean(this.S.result),
      turnNo: this.S.turnNo,
      round: Math.ceil(this.S.turnNo / Math.max(1, this.S.players.length)),
      result: this.S.result,
      S: this.S,
    };
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) fn(snap);
  }

  _buildPlayers({ mode, table, playerDeck, oppDeck }) {
    const pickUnique = (preferred, used) => {
      for (const k of preferred) {
        if (DECKS[k] && !used.has(k)) {
          used.add(k);
          return k;
        }
      }
      for (const k of Object.keys(DECKS)) {
        if (!DECKS[k].kit && !used.has(k)) {
          used.add(k);
          return k;
        }
      }
      return 'bronconius';
    };

    if (mode === 'visitor-vs-mook') {
      const pDeck = DECKS[playerDeck] ? playerDeck : 'mush';
      const mDeck = DECKS[oppDeck] ? oppDeck : 'mook';
      if (table === 'duel') {
        return {
          players: [
            { name: 'You', team: 'A', deck: pDeck, isHuman: true },
            { name: 'Mook', team: 'B', deck: mDeck, isMook: true },
          ],
          human: 0,
          viewSeat: 0,
          mookSeat: 1,
          mushSeat: -1,
        };
      }
      if (table === 'team') {
        const used = new Set([pDeck, mDeck]);
        const s2 = pDeck === 'mush' ? pickUnique(['finley', 'rose', 'tortimer'], used) : 'mush';
        used.add(s2);
        const s3 = pickUnique(['bronconius', 'gil', 'leo'], used);
        const s4 = pickUnique(['finley', 'rose', 'ftKip', 'tortimer'], used);
        const s5 = pickUnique(['gil', 'fhat', 'leo', 'bronconius'], used);
        const list = [
          { name: 'You', team: 'P', deck: pDeck, isHuman: true },
          { name: 'Mook', team: 'S', deck: mDeck, isMook: true },
          { name: s2 === 'mush' ? 'Mush' : DECKS[s2].who, team: 'P', deck: s2, isMush: s2 === 'mush' },
          { name: DECKS[s3].who, team: 'S', deck: s3 },
          { name: DECKS[s4].who, team: 'P', deck: s4 },
          { name: DECKS[s5].who, team: 'S', deck: s5 },
        ];
        return {
          players: list,
          human: 0,
          viewSeat: 0,
          mookSeat: 1,
          mushSeat: list.findIndex((p) => p.isMush),
        };
      }
      // ffa4
      const used = new Set([pDeck, mDeck]);
      const s2 = used.has('mush') ? pickUnique(['finley', 'rose'], used) : 'mush';
      used.add(s2);
      const s3 = pickUnique(['bronconius', 'gil', 'tortimer'], used);
      const list = [
        { name: 'You', team: 'A', deck: pDeck, isHuman: true },
        { name: 'Mook', team: 'B', deck: mDeck, isMook: true },
        { name: s2 === 'mush' ? 'Mush' : DECKS[s2].who, team: 'C', deck: s2, isMush: s2 === 'mush' },
        { name: DECKS[s3].who, team: 'D', deck: s3 },
      ];
      return {
        players: list,
        human: 0,
        viewSeat: 0,
        mookSeat: 1,
        mushSeat: list.findIndex((p) => p.isMush),
      };
    }

    // mode === 'mook-vs-mush'
    if (table === 'team') {
      const list = [
        { name: 'Mook', team: 'P', deck: 'mook', isMook: true },
        { name: 'Bronconius', team: 'S', deck: 'bronconius' },
        { name: 'Mush', team: 'P', deck: 'mush', isMush: true },
        { name: 'Rose', team: 'S', deck: 'rose' },
        { name: 'Finley', team: 'P', deck: 'finley' },
        { name: 'Gil', team: 'S', deck: 'gil' },
      ];
      return { players: list, human: -1, viewSeat: 0, mookSeat: 0, mushSeat: 2 };
    }
    if (table === 'ffa4') {
      const list = [
        { name: 'Mook', team: 'A', deck: 'mook', isMook: true },
        { name: 'Mush', team: 'B', deck: 'mush', isMush: true },
        { name: 'Bronconius', team: 'C', deck: 'bronconius' },
        { name: 'Gil', team: 'D', deck: 'gil' },
      ];
      return { players: list, human: -1, viewSeat: 0, mookSeat: 0, mushSeat: 1 };
    }
    // duel
    const list = [
      { name: 'Mook', team: 'A', deck: 'mook', isMook: true },
      { name: 'Mush', team: 'B', deck: 'mush', isMush: true },
    ];
    return { players: list, human: -1, viewSeat: 0, mookSeat: 0, mushSeat: 1 };
  }

  startMatch({
    mode = this.mode,
    table = this.table,
    playerDeck = this.playerDeck,
    oppDeck = this.oppDeck,
    autoPlay = null,
  } = {}) {
    this.mode = mode === 'visitor-vs-mook' ? 'visitor-vs-mook' : 'mook-vs-mush';
    this.table = HALO_TABLES[table] ? table : 'duel';
    if (playerDeck && DECKS[playerDeck]) this.playerDeck = playerDeck;
    if (oppDeck && DECKS[oppDeck]) this.oppDeck = oppDeck;
    this.autoPlay = autoPlay !== null ? Boolean(autoPlay) : this.mode === 'mook-vs-mush';

    const setup = this._buildPlayers({
      mode: this.mode,
      table: this.table,
      playerDeck: this.playerDeck,
      oppDeck: this.oppDeck,
    });
    this.human = setup.human;
    this.viewSeat = setup.viewSeat;
    this.mookSeat = setup.mookSeat;
    this.mushSeat = setup.mushSeat;

    const modeKey = this.table === 'team' ? 'team' : this.table === 'duel' ? 'duel' : 'ffa';
    const cfg = Object.assign({}, PICKS, PICKS.MODES[modeKey]);
    delete cfg.MODES;

    const seed = Math.floor(Math.random() * 1e9);
    this.match = E.newMatch(seed, setup.players, cfg);
    this.S = E.start(this.match);

    // Attach identity flags onto canonical player records
    this.S.players.forEach((p, idx) => {
      p.isMook = Boolean(setup.players[idx].isMook);
      p.isMush = Boolean(setup.players[idx].isMush);
      p.isHuman = Boolean(setup.players[idx].isHuman);
    });

    this.sel = null;
    this.ask = null;
    this.info = '';
    this.err = '';
    this.fl = {};
    this.news = this.S.log.slice();
    this.lastBanner = null;
    this.hideResult = false;
    this._matchRecorded = false;
    this._tickAccum = 0;
    this._holdTimer = 0;

    // Pick initial focus rival
    const me = this.S.players[this.viewSeat];
    const firstRival = this.S.players.find((q) => q.id !== me.id && q.team !== me.team) || this.S.players[1] || null;
    this.focus = firstRival ? firstRival.id : null;

    this._seatTrack = {};
    this._lastCardBySeat = {};
    for (const p of this.S.players) {
      this._seatTrack[p.id] = { playedCards: [], stancesUsed: { attack: 0, fortify: 0, econ: 0 } };
      this._lastCardBySeat[p.id] = p.hand[0] ? C[p.hand[0]] : C[p.cmd.id];
    }

    const mookP = this.S.players[this.mookSeat];
    this.mookThought = mookP
      ? `Dealt ${mookP.hand.length} cards (${mookP.econ} ECON, 7/7 rings lit) · Commander ${C[mookP.cmd.id].name} on shoulder!`
      : 'Ready at the HALO table!';
    const mushP = this.mushSeat >= 0 ? this.S.players[this.mushSeat] : null;
    this.mushThought = mushP
      ? `${C[mushP.cmd.id].name} ready on the Food road (${mushP.econ} ECON) — watching all 3 lanes.`
      : `Coaching you from the sidelines! Put cards in your FRONT row on Peace Round.`;

    // Walk Mook & Mush to the 3D HALO Table in Gallery 2
    if (this.haloStation && this.mook) {
      const pos = this.haloStation.getPlayerPositions();
      this.mook.setState(3);
      this.mook.moveTo(pos.mookStand, pos.tableCenter, () => this.mook.startHaloPlay(1.8));
      if (this.mush && this.mushSeat >= 0) {
        this.mush.goTo(pos.mushStand, pos.tableCenter, 'activity');
      }
      this._sync3DTable();
    }

    this._emit();
    return this.getSnapshot();
  }

  setTable(table) {
    if (!HALO_TABLES[table]) return;
    this.startMatch({ mode: this.mode, table, playerDeck: this.playerDeck, oppDeck: this.oppDeck });
  }

  setPlayerDeck(deckKey) {
    if (!DECKS[deckKey]) return;
    this.playerDeck = deckKey;
    if (this.mode === 'visitor-vs-mook') {
      this.startMatch({ mode: 'visitor-vs-mook', table: this.table, playerDeck: deckKey, oppDeck: this.oppDeck });
    } else {
      this._emit();
    }
  }

  setAutoPlay(on) {
    this.autoPlay = Boolean(on);
    this._tickAccum = 0;
    this._emit();
  }

  cycleSpeed() {
    this.speed = this.speed >= 1250 ? 820 : this.speed >= 600 ? 280 : 1400;
    this._emit();
  }

  toggleCoach() {
    this.coachOn = !this.coachOn;
    try {
      localStorage.setItem('halo-coach', this.coachOn ? 'on' : 'off');
    } catch {
      // ignore
    }
    this._emit();
  }

  toggleMute() {
    this.audio.muted = !this.audio.muted;
    this._emit();
  }

  isHumanTurn() {
    return Boolean(this.S && !this.S.result && !this.S.pending && this.human >= 0 && E.toMove(this.S) === this.human);
  }

  isHumanPending() {
    return Boolean(this.S && !this.S.result && this.S.pending && this.human >= 0 && this.S.pending.responder === this.human);
  }

  getLegal() {
    if (!this.S || this.S.result) return [];
    if (this.human >= 0 && E.toMove(this.S) === this.human) return E.legal(this.S);
    return [];
  }

  getTargets(sel = this.sel, legalList = null) {
    const T = {};
    if (!sel || !this.S || this.human < 0) return T;
    const L = legalList || this.getLegal();
    const add = (k, m) => {
      if (!T[k]) T[k] = m;
    };
    const put = (m) => {
      if (m.fsq !== undefined) add(`c:${m.tp}:${m.fsq}`, m);
      else if (m.sq !== undefined && m.t !== 'smite') add(`c:${m.t === 'play' && m.tp !== undefined ? m.tp : this.human}:${m.sq}`, m);
      else if (m.lane !== undefined && m.t === 'play') {
        const f = E.front(this.S.players[m.tp], m.lane);
        if (f) add(`c:${m.tp}:${f.sq}`, m);
      } else if (m.ring !== undefined) add(`r:${m.tp}:${m.ring}`, m);
      else if (m.tp !== undefined) add(`p:${m.tp}`, m);
      else T.now = m;
    };
    if (sel.k === 'hand') L.filter((m) => m.t === 'play' && m.card === sel.card).forEach(put);
    if (sel.k === 'cmd') L.filter((m) => m.t === 'deploy').forEach(put);
    if (sel.k === 'big') L.filter((m) => m.t === 'big').forEach(put);
    if (sel.k === 'smite') L.filter((m) => m.t === 'smite' && m.sq === sel.sq).forEach(put);
    if (sel.k === 'atk') {
      const many = sel.lanes.length > 1;
      const key = sel.lanes.join('');
      for (const m of L) {
        if (!(many ? m.t === 'gang' && m.lanes === key : m.t === 'attack' && m.lane === sel.lanes[0] && m.sq === sel.sq)) continue;
        if (m.ring !== undefined) {
          add(`r:${m.tp}:${m.ring}`, m);
          T[`o:${m.tp}:${m.at}`] = 1;
        } else if (m.t === 'gang') {
          const f = E.front(this.S.players[m.tp], m.at);
          if (f) add(`c:${m.tp}:${f.sq}`, m);
        } else {
          const d = E.defenderOf(this.S.players[m.tp], m);
          if (d) add(`c:${m.tp}:${d.sq}`, m);
        }
      }
    }
    return T;
  }

  getOutcome(m) {
    if (!this.S || this.human < 0 || !m || (m.t !== 'attack' && m.t !== 'gang') || m.ring !== undefined) return null;
    const me = this.S.players[this.human];
    const q = this.S.players[m.tp];
    const mine = m.t === 'gang' ? m.lanes.split('').map((l) => E.front(me, +l)) : [E.attackerOf(me, m)];
    const d = m.t === 'gang' ? E.front(q, m.at) : E.defenderOf(q, m);
    if (!d || mine.some((f) => !f)) return null;
    const cmd = mine.some((f) => f.cell.isCmd);
    const n = mine.length > 1;
    if (d.cell.down) return { k: 'down', cmd, tag: '?', txt: 'face down: if it is a trap, what attacks it can be lost' };
    const A = mine.reduce((s, f) => s + E.atk(this.S, me, f.cell), 0);
    const D = E.Dof(d.cell);
    if (A > D) return { k: 'win', cmd: false, tag: 'YOU WIN', txt: `A ${A} beats D ${D}: theirs is knocked out` };
    if (A === D) return { k: 'tie', cmd, tag: 'BOTH GO', txt: `A ${A} ties D ${D}: BOTH are knocked out` };
    return {
      k: 'lose',
      cmd,
      tag: n ? 'YOURS ARE LOST' : 'YOURS IS LOST',
      txt: `A ${A} is under D ${D}: ${n ? 'your cards are' : 'your card is'} knocked out${this.S.cfg.dmgStays ? ', theirs is hurt' : ''}`,
    };
  }

  getGuardText(m) {
    if (!this.S || this.human < 0 || !m) return null;
    const me = this.S.players[this.human];
    const cn = C[me.cmd.id].name;
    if (m.t === 'deploy') {
      return [
        `PUT ${cn.toUpperCase()} ON THE GRID?`,
        `At your shoulder nobody can touch ${cn}. On the grid ${cn} can fight (A ${C[me.cmd.id].A} · D ${C[me.cmd.id].D}), and can be attacked. If ${cn} is knocked out, you are OUT of the game.`,
        'Put them on the grid',
      ];
    }
    if (m.t === 'offer') {
      return ['OFFER A HANDSHAKE?', 'A handshake is a draw: if your rival shakes, the game ends and nobody wins.', 'Offer the draw'];
    }
    const o = this.getOutcome(m);
    if (o && o.cmd) {
      return [
        `${cn.toUpperCase()} WILL BE LOST`,
        `${cn} is your commander. ${o.k === 'down' ? `That card is face down. If it is a trap, ${cn} falls in` : cap(o.txt)}. Lose your commander and you are OUT of the game.`,
        'Attack anyway',
      ];
    }
    return null;
  }

  _snapForDiff() {
    if (!this.S) return [];
    return this.S.players.map((p) => ({
      g: p.grid.map((c) => (c ? `${c.uid}${c.down ? 'd' : ''}:${c.dmg || 0}` : '')),
      r: p.rings.slice(),
    }));
  }

  _diffFrom(before) {
    this.fl = {};
    if (!this.S || !before.length) return;
    this.S.players.forEach((p, i) => {
      p.grid.forEach((c, sq) => {
        const now = c ? `${c.uid}${c.down ? 'd' : ''}:${c.dmg || 0}` : '';
        if (now !== before[i]?.g[sq]) this.fl[`c:${i}:${sq}`] = c ? 'in' : 'gone';
      });
      p.rings.forEach((on, k) => {
        if (on !== before[i]?.r[k]) this.fl[`r:${i}:${k}`] = 1;
      });
    });
  }

  _parseMoments(lines, quiet = false) {
    let big = null;
    let snd = null;
    for (const raw of lines) {
      const l = raw.replace(/^t\d+ /, '');
      let m;
      if (l.startsWith('RESULT')) continue;
      if (/^SAME FRAME/.test(l)) {
        big = ['SAME FRAME!', 'bad'];
        snd = 'big';
      } else if ((m = l.match(/^(.+?): ([A-Z][A-Z :]{3,})$/))) {
        big = [`${m[2]}!`, 'gold'];
        snd = 'big';
      } else if ((m = l.match(/flips: (.+?)(?:\.| stops |$)/))) {
        big = [`${m[1].toUpperCase()}!`, 'trap'];
        snd = 'trap';
      } else if (/is OUT|goes quiet: OUT/.test(l)) {
        const who = (l.match(/^(.+?)'s/) || [])[1] || 'PLANET';
        big = [`${who.toUpperCase()} IS OUT`, 'bad'];
        snd = 'out';
      } else if (/HOLDS ENOUGH TREATIES/.test(l)) {
        const who = (l.match(/^(.+?) HOLDS/) || [])[1] || 'RIVAL';
        big = [`${who.toUpperCase()} HOLDS TREATIES`, 'bad'];
        snd = 'big';
      } else if (/tears up the treaty/.test(l)) {
        if (!big) big = ['TREATY TORN UP', 'trap'];
        snd = snd || 'hit';
      } else if (/CROWD FILLS THE GRID/.test(l)) {
        const who = (l.match(/^(.+?)'s/) || [])[1] || 'RIVAL';
        big = [`${who.toUpperCase()}'S CROWD FILLS GRID`, 'bad'];
        snd = 'big';
      } else if (/HARVEST IS IN/.test(l)) {
        const who = (l.match(/^(.+?)'s/) || [])[1] || 'RIVAL';
        big = [`${who.toUpperCase()}'S HARVEST IS IN`, 'bad'];
        snd = 'big';
      } else if (/CONVERTING THE TABLE/.test(l)) {
        const who = (l.match(/^(.+?) is/) || [])[1] || 'RIVAL';
        big = [`${who.toUpperCase()} CONVERTING`, 'bad'];
        snd = 'big';
      } else if (/fuse into/.test(l)) {
        const made = (l.match(/fuse into (.+)$/) || [])[1] || 'COMBO';
        big = [made.toUpperCase(), 'gold'];
        snd = 'big';
      } else if (/is back in/.test(l)) {
        const who = (l.match(/^(.+?) is/) || [])[1] || 'PLANET';
        big = [`${who.toUpperCase()} IS BACK IN`, 'gold'];
        snd = 'up';
      } else if (/halo holds/.test(l)) {
        if (!big) big = ['THE HALO HOLDS', 'trap'];
        snd = snd || 'trap';
      } else if (/goes dark/.test(l)) snd = snd && snd !== 'hit' && snd !== 'play' ? snd : 'ring';
      else if (/relight/.test(l)) snd = snd || 'up';
      else if (/attack|knocks out|breaks/.test(l)) snd = snd || 'hit';
      else if (/plays|sets a card|puts/.test(l)) snd = snd || 'play';
    }
    if (this.S?.result) {
      const refSeat = this.human >= 0 ? this.human : this.mookSeat;
      const mine = this.S.result.type === 'win' && this.S.result.team === this.S.players[refSeat]?.team;
      if (!quiet) this.audio.play(mine ? 'win' : 'lose');
      return;
    }
    if (snd && !quiet) this.audio.play(snd);
    if (big) {
      this.bannerSeq += 1;
      this.lastBanner = { text: big[0], kind: big[1], seq: this.bannerSeq };
      this._holdTimer = 0.75;
    }
  }

  _trackAction(pid, a) {
    const tr = this._seatTrack[pid];
    if (!tr || !a) return;
    if (a.t === 'play' && a.card && C[a.card]) {
      const cd = C[a.card];
      tr.playedCards.push({ id: E.baseId(a.card), name: cd.name });
      this._lastCardBySeat[pid] = cd;
      if (cd.income || cd.fx === 'gain2' || cd.fx === 'gain3' || cd.fx === 'supply') tr.stancesUsed.econ += 1;
      else if (cd.type === 'structure' || cd.type === 'trap' || ['relight', 'spring', 'seed', 'absorb', 'testudo', 'snooze'].includes(cd.fx)) {
        tr.stancesUsed.fortify += 1;
      } else {
        tr.stancesUsed.attack += 1;
      }
    } else if (a.t === 'attack' || a.t === 'gang' || a.t === 'smite' || (a.t === 'big' && ['broadside', 'audit', 'holyleague'].includes(a.big))) {
      tr.stancesUsed.attack += 1;
    } else if (a.t === 'big' && ['canopy', 'moodpink', 'parlay'].includes(a.big)) {
      tr.stancesUsed.fortify += 1;
    } else if (a.t === 'buywin') {
      tr.stancesUsed.econ += 3;
    }
  }

  /**
   * Real Splat Brain tactical evaluation over canonical E.legal(S)!
   * Combines canonical HALO bots.js evaluation with Mook's / Mush's learned Splat Brain weights!
   */
  _pickBrainMove(pid) {
    const S = this.S;
    const p = S.players[pid];
    const isMook = Boolean(p?.isMook);
    const isMush = Boolean(p?.isMush);

    let style = B.STYLES[['raider', 'gardener', 'sharp'][pid % 3]];
    let brainBias = null;

    if (isMook || isMush) {
      const stats = isMook
        ? this.mook?.headBrain?.getHaloStats?.() || { aggressionW: 1.0, defenseW: 1.0, econW: 1.0, cardWeights: {} }
        : this.mush?.headBrain?.getHaloStats?.() || { aggressionW: 0.92, defenseW: 1.18, econW: 1.1, cardWeights: {} };
      const atkW = stats.aggressionW ?? (isMush ? 0.92 : 1.0);
      const defW = stats.defenseW ?? (isMush ? 1.18 : 1.0);
      const ecoW = stats.econW ?? (isMush ? 1.1 : 1.0);
      const cw = stats.cardWeights || {};

      style = {
        aggro: clamp((isMush ? 0.55 : 0.95) * atkW, 0.35, 1.85),
        grow: clamp((isMush ? 0.9 : 0.28) * defW, 0.08, 1.4),
        focus: clamp((isMush ? 0.35 : 0.7) * atkW, 0.15, 1.6),
        bold: atkW >= 1.18,
        spite: atkW >= 1.05,
      };

      brainBias = (st, a, me) => {
        const selfP = st.players[me];
        let b = 0;
        if (a.t === 'play' && a.card) {
          const base = E.baseId(a.card);
          const cd = C[a.card];
          const cardW = cw[base] ?? 1.0;
          b += (cardW - 1.0) * 2.6;
          if (cd.type === 'structure' || cd.type === 'trap') {
            b += (defW - 1.0) * 2.0;
            if (a.sq !== undefined && !E.front(selfP, a.sq % 3)) b += 0.9 * defW;
          } else if (cd.income || cd.fx === 'gain2' || cd.fx === 'gain3') {
            b += (ecoW - 1.0) * 2.4;
          } else if (cd.type === 'unit') {
            b += (atkW - 1.0) * 1.4;
            if (a.sq !== undefined && Math.floor(a.sq / 3) === 0 && !E.front(selfP, a.sq % 3)) {
              b += 1.1 * Math.max(atkW, defW);
            }
          }
        } else if (a.t === 'attack' || a.t === 'gang') {
          b += (atkW - 1.0) * 2.2;
          if (a.ring !== undefined) b += (atkW - 1.0) * 1.6;
        } else if (a.t === 'big') {
          b += a.tp !== undefined ? (atkW - 1.0) * 1.8 : (defW - 1.0) * 1.8;
        }
        return b;
      };
    }

    const move = B.pick(S, style, Math.random, brainBias);

    // Explain the move in Mook's or Mush's real voice & pulse their 3D Splat Brains!
    const reason = this._describeBrainChoice(p, move);
    if (isMook) {
      this.mookThought = reason;
      if (this.mook?.headBrain) {
        this.mook.headBrain.nodeActivations[2] = Math.max(this.mook.headBrain.nodeActivations[2] || 0, 1.1);
        this.mook.headBrain.nodeActivations[6] = Math.max(this.mook.headBrain.nodeActivations[6] || 0, 0.95);
      }
      if (move.t !== 'end') this.mook?.startHaloPlay?.(0.9);
    } else if (isMush) {
      this.mushThought = reason;
      if (this.mush?.headBrain) {
        this.mush.headBrain.fireNode?.('halo-tactician', 1.15);
        this.mush.headBrain.fireNode?.('mush-halo', 1.0);
      }
    }

    return move;
  }

  _describeBrainChoice(p, a) {
    if (!a || !this.S) return 'Reading the 3 lanes...';
    const sqName = (sq) => `${['FRONT', 'mid', 'back'][Math.floor(sq / 3)]} Lane ${(sq % 3) + 1}`;
    if (a.t === 'end') {
      const litN = E.lit(p);
      return `Ending turn — banking ${p.econ} ECON & growing DEV (${p.devPool}/${this.S.cfg.devStep}) with ${litN}/7 rings lit.`;
    }
    if (a.t === 'buywin') return `Banking paid off — paying ${E.winPrice(this.S, p)} ECON to BUY THE WIN!`;
    if (a.t === 'play') {
      const cd = C[a.card];
      if (cd.type === 'trap') return `Setting a face-down trap on ${sqName(a.sq)} (${E.costOf(this.S, a.card, p)} ECON)...`;
      if (cd.type !== 'action') {
        return `Playing ${cd.name} (A${cd.A}/D${cd.D}) at ${sqName(a.sq)} for ${E.costOf(this.S, a.card, p)} ECON.`;
      }
      const target = a.tp !== undefined ? ` on ${this.S.players[a.tp].name}` : '';
      const ring = a.ring !== undefined ? ` (${RINGS[a.ring].toUpperCase()} ring)` : '';
      return `Casting ${cd.name}${target}${ring}!`;
    }
    if (a.t === 'attack') {
      const f = E.attackerOf(p, a);
      const q = this.S.players[a.tp];
      const cname = f ? C[f.cell.card].name : `Lane ${a.lane + 1}`;
      if (a.ring !== undefined) {
        return `${cname} sprints through ${q.name}'s open Lane ${a.at + 1} — putting out their ${RINGS[a.ring].toUpperCase()} ring!`;
      }
      const d = E.defenderOf(q, a);
      return `${cname} clashes in Lane ${a.at + 1} against ${q.name}'s ${d && !d.cell.down ? C[d.cell.card].name : 'face-down card'}!`;
    }
    if (a.t === 'gang') {
      const q = this.S.players[a.tp];
      return `Ganging up Lanes ${a.lanes.split('').map((l) => +l + 1).join('+')} against ${q.name}'s Lane ${a.at + 1}!`;
    }
    if (a.t === 'big') return `Firing Commander BIG MOVE: ${a.big.toUpperCase()}!`;
    if (a.t === 'smite') return `Calling PAPAL SMITE on ${this.S.players[a.tp].name}'s ${RINGS[a.ring].toUpperCase()} ring!`;
    if (a.t === 'deploy') return `Deploying Commander ${C[p.cmd.id].name} onto ${sqName(a.sq)}!`;
    if (a.t === 'tear') return `Paying ${this.S.cfg.tearCost} ECON to tear up ${this.S.players[a.tp].name}'s treaty!`;
    return E.describe(this.S, a);
  }

  /**
   * Applies any legal canonical move (human or AI), updates flashes, 3D table, audio, and Splat Brain learning!
   */
  applyMove(a, { quiet = false, skipEmit = false } = {}) {
    if (!this.S || this.S.result) return false;
    this.err = '';
    this.ask = null;
    const actorPid = E.toMove(this.S);
    const before = this._snapForDiff();
    const n = this.S.log.length;
    try {
      E.apply(this.S, a);
    } catch (e) {
      this.err = e.message;
      if (!skipEmit) this._emit();
      return false;
    }
    this.match.moves.push(a);
    this._trackAction(actorPid, a);
    this.sel = null;
    this.info = '';
    this.news = this.S.log.slice(n);
    this._diffFrom(before);
    this._parseMoments(this.news, quiet);
    this._sync3DTable();

    if (this.S.result && !this._matchRecorded) {
      this._finishAndLearn();
    }

    if (!skipEmit) this._emit();
    return true;
  }

  _finishAndLearn() {
    this._matchRecorded = true;
    const res = this.S.result;
    const howMap = {
      religion: 'Religion conversion',
      tech: 'the Great Machine',
      econ: 'buying the win (ECON)',
      food: 'bringing in the Harvest',
      pop: 'filling the grid Crowd',
      politics: 'holding Peace Treaties',
    };
    const howTxt = howMap[res.how] || 'last planet lit';
    const mookP = this.mookSeat >= 0 ? this.S.players[this.mookSeat] : null;
    const mushP = this.mushSeat >= 0 ? this.S.players[this.mushSeat] : null;

    const mookWon = Boolean(mookP && res.type === 'win' && res.team === mookP.team);
    const mushWon = Boolean(mushP && res.type === 'win' && res.team === mushP.team);
    const isDraw = res.type !== 'win';

    const oppName = this.mode === 'visitor-vs-mook' ? 'Visitor' : mushP ? mushP.name : 'Rivals';
    const mookTrack = mookP ? this._seatTrack[mookP.id] : { playedCards: [], stancesUsed: {} };
    const mushTrack = mushP ? this._seatTrack[mushP.id] : { playedCards: [], stancesUsed: {} };

    let mookLearned = null;
    if (mookP && this.mook?.headBrain?.learnFromHaloMatch) {
      mookLearned = this.mook.headBrain.learnFromHaloMatch({
        won: mookWon,
        drew: isDraw,
        opponent: oppName,
        playedCards: mookTrack.playedCards,
        stancesUsed: mookTrack.stancesUsed,
        summary: `${mookWon ? 'Won' : isDraw ? 'Drew' : 'Lost'} via ${howTxt} (${E.lit(mookP)}/7 rings)`,
      });
    }

    let mushLearned = null;
    if (mushP && this.mush?.headBrain?.learnFromHaloMatch) {
      mushLearned = this.mush.headBrain.learnFromHaloMatch({
        won: mushWon,
        drew: isDraw,
        opponent: mookP ? mookP.name : 'Rivals',
        playedCards: mushTrack.playedCards,
        stancesUsed: mushTrack.stancesUsed,
        summary: `${mushWon ? 'Won' : isDraw ? 'Drew' : 'Lost'} via ${howTxt} (${E.lit(mushP)}/7 rings)`,
      });
    }

    if (this.life && !isDraw) {
      if (mookWon) this.life.recordHaloWin('mook');
      else if (mushWon) this.life.recordHaloWin('mush');
      this.life.adjustMood('both', 12, 'Finished canonical HALO match');
    }
    if (mookWon) this.mook?.celebrate?.(1.3);
    else if (mushWon) this.mush?.celebrate?.(1.3);
    if (this.workshop?.addPoints) this.workshop.addPoints(mookWon ? 16 : 8);

    const winners = res.type === 'win'
      ? this.S.players.filter((p) => p.team === res.team).map((p) => p.name).join(' + ')
      : null;
    const summaryLine = winners
      ? `🏆 ${winners} won canonical HALO by ${howTxt} (${Math.ceil(this.S.turnNo / this.S.players.length)} rounds)!`
      : `🤝 Canonical HALO ended in ${res.type} (${Math.ceil(this.S.turnNo / this.S.players.length)} rounds).`;

    if (typeof this.onMatchEvent === 'function') {
      this.onMatchEvent({
        type: 'match-finished',
        mode: this.mode,
        winner: mookWon ? 'p1' : isDraw ? 'draw' : 'p2',
        summaryLine,
        mookLearned,
        mushLearned,
      });
    }
  }

  /**
   * Executes ONE canonical action for whichever AI seat is to move (or 1 suggested action if forced).
   */
  stepAction() {
    if (!this.S || this.S.result) return false;
    const pid = E.toMove(this.S);
    const move = this._pickBrainMove(pid);
    if (!move) return false;
    return this.applyMove(move);
  }

  /**
   * Backwards-compatible helper: plays one FULL turn for the active AI player (all cards/attacks up to end turn).
   */
  playRound() {
    if (!this.S || this.S.result) return null;
    const startCur = E.toMove(this.S);
    let safety = 0;
    while (this.S && !this.S.result && E.toMove(this.S) === startCur && safety++ < 28) {
      const move = this._pickBrainMove(E.toMove(this.S));
      if (!move) break;
      const isLast = move.t === 'end';
      this.applyMove(move, { quiet: !isLast, skipEmit: !isLast });
      if (isLast) break;
    }
    this._emit();
    return this.getSnapshot();
  }

  /**
   * Canonical "Skip to my turn" — resolves all rival/bot turns rapidly until it's the Visitor's turn again.
   */
  skipToHumanTurn() {
    if (!this.S || this.S.result || this.human < 0) return;
    const before = this._snapForDiff();
    const n = this.S.log.length;
    let k = 0;
    while (!this.S.result && E.toMove(this.S) !== this.human && k++ < 600) {
      const pid = E.toMove(this.S);
      const a = this._pickBrainMove(pid);
      if (!a) break;
      try {
        E.apply(this.S, a);
        this.match.moves.push(a);
        this._trackAction(pid, a);
      } catch {
        break;
      }
    }
    this.news = this.S.log.slice(n).slice(-8);
    this._diffFrom(before);
    this._parseMoments(
      this.S.log.slice(n).filter((l) => /OUT|CONVERTING|HARVEST IS IN|CROWD FILLS|HOLDS ENOUGH TREATIES|RESULT/.test(l)),
      true
    );
    const did = this.S.log
      .slice(n)
      .filter((l) => !/^(t\d+ )?RESULT/.test(l))
      .map((l) => l.replace(/^t\d+ /, ''));
    if (did.length) {
      this.info = `<b>While bots played</b><div class="halo-skipped">${did.slice(-16).map((l) => `<div>${l}</div>`).join('')}</div>`;
    }
    this._sync3DTable();
    if (this.S.result && !this._matchRecorded) {
      this._finishAndLearn();
    }
    this._emit();
  }

  _sync3DTable() {
    if (!this.haloStation || !this.S) return;
    const pBottom = this.S.players[this.viewSeat] || this.S.players[0];
    const pTop = (this.focus !== null && this.S.players[this.focus]) || this.S.players[1] || this.S.players[0];
    const findArtCard = (cd) => {
      if (!cd || !this.haloGallery?.ready) return cd;
      const base = E.baseId(cd.id);
      return this.haloGallery.cards.find((x) => x.id === base) || cd;
    };
    const mCard = findArtCard(this._lastCardBySeat[pBottom.id] || C[pBottom.cmd.id]);
    const oCard = findArtCard(this._lastCardBySeat[pTop.id] || C[pTop.cmd.id]);
    this.haloStation.updateMatchTable({
      mookCard: mCard,
      oppCard: oCard,
      mookHalo: E.lit(pBottom),
      mookShield: pBottom.econ,
      oppName: pTop.name,
      oppHalo: E.lit(pTop),
      oppShield: pTop.econ,
      round: Math.ceil(this.S.turnNo / Math.max(1, this.S.players.length)),
      haloGallery: this.haloGallery,
      canonicalState: {
        turnNo: this.S.turnNo,
        curName: this.S.players[this.S.cur]?.name || '',
        bottom: {
          name: pBottom.name,
          rings: pBottom.rings.slice(),
          econ: pBottom.econ,
          grid: pBottom.grid.map((c) => (c ? { name: C[c.card].name, A: E.atk(this.S, pBottom, c), D: E.Dof(c), down: Boolean(c.down) } : null)),
        },
        top: {
          name: pTop.name,
          rings: pTop.rings.slice(),
          econ: pTop.econ,
          grid: pTop.grid.map((c) => (c ? { name: C[c.card].name, A: E.atk(this.S, pTop, c), D: E.Dof(c), down: Boolean(c.down) } : null)),
        },
      },
    });
  }

  /**
   * Called every animation frame from main.js!
   * - In `mook-vs-mush` (autoPlay): steps Mook & Mush canonical moves live!
   * - In `visitor-vs-mook`: automatically steps Mook's (and other bots') moves live whenever it's not the Visitor's turn!
   */
  update(dt) {
    if (!this.S || this.S.result) return;
    if (this._holdTimer > 0) {
      this._holdTimer = Math.max(0, this._holdTimer - dt);
      return;
    }

    const shouldBotStep =
      (this.mode === 'mook-vs-mush' && this.autoPlay) ||
      (this.mode === 'visitor-vs-mook' && !this.isHumanTurn() && !this.isHumanPending());

    if (!shouldBotStep) return;

    this._tickAccum += dt;
    const intervalSec = Math.max(0.22, this.speed / 1000);
    if (this._tickAccum >= intervalSec) {
      this._tickAccum = 0;
      this.stepAction();
    }
  }

  getSnapshot() {
    if (!this.S) {
      return {
        active: false,
        mode: this.mode,
        table: this.table,
        playerDeck: this.playerDeck,
        autoPlay: this.autoPlay,
        speed: this.speed,
        coachOn: this.coachOn,
        muted: this.audio.muted,
        mookStats: this.mook?.headBrain?.getHaloStats?.() || null,
        mushStats: this.mush?.headBrain?.getHaloStats?.() || null,
      };
    }
    return {
      active: !this.S.result,
      finished: Boolean(this.S.result),
      mode: this.mode,
      table: this.table,
      playerDeck: this.playerDeck,
      autoPlay: this.autoPlay,
      speed: this.speed,
      coachOn: this.coachOn,
      muted: this.audio.muted,
      S: this.S,
      match: this.match,
      human: this.human,
      viewSeat: this.viewSeat,
      focus: this.focus,
      mookSeat: this.mookSeat,
      mushSeat: this.mushSeat,
      sel: this.sel,
      ask: this.ask,
      info: this.info,
      err: this.err,
      fl: this.fl,
      news: this.news,
      lastBanner: this.lastBanner,
      hideResult: this.hideResult,
      showAllMoves: this.showAllMoves,
      mookThought: this.mookThought,
      mushThought: this.mushThought,
      mookStats: this.mook?.headBrain?.getHaloStats?.() || null,
      mushStats: this.mush?.headBrain?.getHaloStats?.() || null,
    };
  }
}

export { E, B, BG, PICKS, REBAL, C, RINGS, DECKS, COMBOS };
import { museumStorage as localStorage } from './museum-storage.js';

