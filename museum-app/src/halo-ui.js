/**
 * src/halo-ui.js
 * Canonical HALO ALIQUID NIHIL Playtest Table UI for Mook's Museum.
 *
 * Faithfully renders the sfdimarco.github.io/#/halo experience inside #panel-halo-match:
 *  - Round Onyx Moon 7-Planet Orbit SVG (click any planet orb to focus it)
 *  - 3-Lane Colored Duel Grid (Lane 1 Red · Lane 2 Blue · Lane 3 Gold) with 3x3 squares per side
 *  - 7 Interactive Planet Rings (ECON, IND, SCI, FOOD, POP, REL, POL)
 *  - Real HaloCards artwork in fanned hand & cropped grid squares + Geo-Node type glyphs
 *  - Live Fight Outcome Previews (YOU WIN / BOTH GO / YOURS IS LOST), Gang Attacks, Ring Picker
 *  - 7 Ways to Win Progress Tracker, Mush Coach Tips, Big-Moment Banner, Guard & Result Modals
 *  - Live Mook & Mush Splat Brain Telemetry Strip (W-L, learned weights, real-time PFC reasoning)
 */

import { E, B, BG, PICKS, C, RINGS, DECKS, HALO_DECK_CHOICES, HALO_TABLES } from './halo-engine.js';

const RSHORT = ['ECON', 'IND', 'SCI', 'FOOD', 'POP', 'REL', 'POL'];
const CMDCOL = {
  barbarossa: '#ef5350',
  bloom: '#ff9800',
  arch: '#66bb6a',
  titania: '#f48fb1',
  capone: '#b0bec5',
  doria: '#f5f5f5',
  rabbit: '#b388ff',
  librarycard: '#8d6e63',
  leocmd: '#26c6da',
  ft_foreman: '#26c6da',
  ft_keeper: '#90a4ae',
};
const SLOTS = {
  1: [3],
  2: [2, 5],
  3: [1, 3, 6],
  4: [1, 2, 5, 6],
  5: [1, 2, 3, 5, 6],
  6: [1, 2, 3, 4, 5, 6],
};
const ROADS = {
  table: ['TABLE', 'knock planets out: the last one lit wins', '#ef5350'],
  econ: ['ECON', 'bank ECON and buy the win; needs ECONOMY ring lit', '#f6c744'],
  science: ['SCIENCE', 'build the great machine (Core middle + 8 Parts); needs SCIENCE ring lit', '#26c6da'],
  religion: ['RELIGION', `CONVERT enemy front units onto your grid; hold ${PICKS.relConv} converts with RELIGION lit`, '#c58af9'],
  food: ['FOOD', 'grow rings back and bring in the harvest; needs FOOD ring lit', '#8bc34a'],
  pop: ['CROWD', 'fill all 9 squares with your crowd; needs POPULATION ring lit', '#ff9800'],
  politics: ['TREATY', `seal peace pacts with rivals; hold ${PICKS.polWin} (1 in duel) with POLITICS lit`, '#90a4ae'],
};
const RINGTIP = [
  'ECONOMY: income cards pay, and you may buy the win, only while this is lit.',
  'INDUSTRY: battle road ring — knock all rival rings dark or knock out their commander.',
  'SCIENCE: science cards grow, and the great machine can be finished, only while this is lit.',
  'FOOD: every turn one of your rings grows back while this is lit is one harvest.',
  'POPULATION: a crowd on all 9 squares wins only while this is lit.',
  `RELIGION: hold ${PICKS.relConv} converted units at start of your turn with this lit to win.`,
  `POLITICS: hold peace pact treaties (${PICKS.polWin}, or 1 in duel) at start of your turn with this lit to win.`,
];
const WAYTIP = {
  table: '<b>TABLE</b><br>Knock every rival planet out: all 7 rings dark, or commander knocked out. Last planet lit wins.',
  econ: '<b>BUY THE WIN</b><br>Bank ECON (carries between turns) and pay the price in one go while your Economy ring is lit.',
  food: '<b>THE HARVEST</b><br>Every turn one of your rings grows back while your Food ring is lit is 1 harvest. Reach 5 and hold Food to your next turn.',
  pop: '<b>THE CROWD</b><br>Fill all 9 squares with units & crowd structures (Burgage) and hold to your next turn with Population lit.',
  politics: `<b>THE TREATY</b><br>Seal peace pacts with Envoys. Rivals must pay ${PICKS.tearCost} ECON or hurt you past the grid to break it.`,
  science: '<b>THE GREAT MACHINE</b><br>Core in your middle square + Parts on the other 8 squares while Science ring is lit.',
  religion: `<b>CONVERSION</b><br>Play Road to Damascus on enemy front units (D ≤ Faith) and hold ${PICKS.relConv} converts with Religion lit.`,
};

const FAM = {
  unit: [0b0111],
  structure: [0b1100],
  action: [0b1000],
  trap: [0b1001],
  commander: [0b1111],
};
const QUAD = [
  [8, 0, 0],
  [4, 1, 0],
  [2, 1, 1],
  [1, 0, 1],
];

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : '');

function geoNode(mask, d, x, y, s) {
  let o = '';
  for (const [b, qx, qy] of QUAD) {
    if (mask & b) {
      o += d > 1
        ? geoNode(mask, d - 1, x + (qx * s) / 2, y + (qy * s) / 2, s / 2)
        : `<rect x="${x + (qx * s) / 2}" y="${y + (qy * s) / 2}" width="${s / 2}" height="${s / 2}"/>`;
    }
  }
  return o;
}
function glyph(type) {
  const mask = (FAM[type] && FAM[type][0]) || 0b0111;
  return `<svg class="halo-geo" viewBox="-0.5 -0.5 9 9" width="12" height="12"><rect width="8" height="8" fill="none" stroke="currentColor" stroke-width=".7"/>${geoNode(mask, 2, 0, 0, 8)}</svg>`;
}

export class HaloTableUI {
  constructor({ container, engine, haloGallery, onStateChanged = null }) {
    this.container = container;
    this.engine = engine;
    this.haloGallery = haloGallery;
    this.onStateChanged = onStateChanged;

    this._artMap = null;
    this._artMemo = {};
    this._lastBannerSeq = 0;
    this._boundClick = (ev) => this._handleClick(ev);
    this._boundChange = (ev) => this._handleChange(ev);
    this._boundKeydown = (ev) => {
      if (ev.key === 'Escape' && this.engine.sel && !this.container.closest('.hidden')) {
        this.engine.sel = null;
        this.render();
      }
    };

    this.container.addEventListener('click', this._boundClick);
    this.container.addEventListener('change', this._boundChange);
    document.addEventListener('keydown', this._boundKeydown);
  }

  _artOf(id) {
    if (!this._artMap && window.HALO_CARD_DATA?.cards) {
      this._artMap = Object.fromEntries(window.HALO_CARD_DATA.cards.map((c) => [c.id, c]));
    }
    if (!this._artMap) return null;
    return this._artMap[String(id || '').replace(/_b$/, '')] || null;
  }

  _faceURL(id) {
    const c = this._artOf(id);
    if (!c || typeof window.HaloCards === 'undefined') return '';
    const k = `f:${c.id}`;
    if (this._artMemo[k] !== undefined) return this._artMemo[k];
    try {
      const cv = window.HaloCards.render(c, { w: 104, dpr: 1.5, finish: 'plain' });
      this._artMemo[k] = cv.toDataURL('image/jpeg', 0.86);
      return this._artMemo[k];
    } catch {
      this._artMemo[k] = '';
      return '';
    }
  }

  _picURL(id) {
    const c = this._artOf(id);
    if (!c || typeof window.HaloCards === 'undefined') return '';
    const k = `p:${c.id}`;
    if (this._artMemo[k] !== undefined) return this._artMemo[k];
    try {
      const src = window.HaloCards.render(c, { w: 240, dpr: 1, finish: 'plain' });
      const cut = document.createElement('canvas');
      cut.width = 196;
      cut.height = 156;
      cut.getContext('2d').drawImage(src, 22, 46, 196, 156, 0, 0, 196, 156);
      this._artMemo[k] = cut.toDataURL('image/jpeg', 0.8);
      return this._artMemo[k];
    } catch {
      this._artMemo[k] = '';
      return '';
    }
  }

  _colOf(p) {
    return CMDCOL[p.cmd.id] || '#7ff3ff';
  }

  _relOf(S, viewSeat, p) {
    const me = S.players[viewSeat];
    if (p.id === viewSeat) return 'me';
    return p.team === me.team ? 'ally' : 'enemy';
  }

  _treatyNames(S, p) {
    return S.players
      .filter((q) => q.id !== p.id && ((p.seals || []).includes(q.id) || (q.seals || []).includes(p.id)))
      .map((q) => q.name);
  }

  _cardText(S, id) {
    const c = C[id];
    if (!c) return '';
    const cfg = S.cfg;
    if (c.type === 'trap') return `TRAP. Set face down on a square. It ${E.TRIG[c.trig]}.`;
    if (c.type === 'action') {
      const base =
        c.fx === 'barrage'
          ? `Knock out one enemy front card with D ${cfg.barrageD} or less`
          : c.fx === 'siege'
            ? `Knock out one enemy front card with D ${cfg.siegeD} or more`
            : cap(E.FX[c.fx] || c.what || '');
      return `ACTION. ${base}.`;
    }
    if (c.type === 'commander') {
      return `COMMANDER · A ${c.A} · D ${c.D}. Lose them and you are out.<br>Big move (once a game): ${esc(E.BIG[c.big] || 'none')}.`;
    }
    let t = `${c.type === 'structure' ? 'STRUCTURE (blocks lane; does not attack).' : 'UNIT.'} A ${c.A} · D ${c.D} · DEV ${c.dev || 0}.`;
    if (c.move === 'smite') t += '<br>PAPAL SMITE: after 1 full turn on grid, put out any enemy ring.';
    if (c.income && (c.lib || cfg.roseV1)) t += `<br>Pays +${c.income} ECON at start of turn.`;
    if (c.tags.includes('runner')) t += '<br>Runner: may attack ANY empty enemy lane.';
    if (c.tags.includes('anylane')) t += '<br>Reach: may attack any lane of any enemy.';
    if (c.tags.includes('flank')) t += '<br>FLANK: may attack its own lane OR an adjacent lane.';
    if (c.tags.includes('volley')) t += '<br>VOLLEY: fires from ANY row straight across its lane.';
    if (c.tags.includes('pierce')) t += '<br>PIERCE: may hit the card BEHIND the enemy front card.';
    if (c.tags.includes('part') || c.tags.includes('core')) t += '<br>Great Machine: Core in middle + 8 Parts wins.';
    if (c.tags.includes('grav')) t += '<br>LUCY + IKAROS + GW150914 in a line fuse into THE GRAV DRIVE (A7/D7).';
    if (c.tags.includes('wild')) t += '<br>WILD: stands in for any 1 missing card in a combo line.';
    return t;
  }

  _handInfo(S, curL, id) {
    const me = S.players[this.engine.viewSeat];
    const mine = this.engine.isHumanTurn();
    let t = `<b>${esc(C[id].name)}</b> · costs ${E.costOf(S, id, me)} ECON<br>${this._cardText(S, id)}`;
    if (mine && !curL.some((m) => m.t === 'play' && m.card === id)) {
      const peace = S.turnNo <= S.cfg.peace * S.players.length;
      const fx = C[id].fx;
      const reason =
        E.costOf(S, id, me) > me.econ
          ? `You have ${me.econ} ECON — not enough.`
          : C[id].type !== 'action'
            ? 'Your 3×3 grid is full.'
            : peace && ['barrage', 'takeover', 'pollen', 'siege', 'convert', 'envoy', 'smash', 'sigil'].includes(fx)
              ? 'Not during Peace Round (Round 1).'
              : 'No legal target right now.';
      t += `<br><span class="ht-err">${reason}</span>`;
    }
    return t;
  }

  _cellInfo(S, p, c) {
    if (c.down && p.id !== this.engine.human) {
      return `<b>Face-down trap</b> (${esc(p.name)})<br>Could be BURROW (attacker falls in), Brumation (blocks ring hit + freezes fronts), or THE HARBOUR BOOM (stops past-the-grid move).`;
    }
    const cd = C[c.card];
    let t = `<b>${esc(cd.name)}</b> · ${esc(p.name)}${c.down ? ' · face down (only you see it)' : ''}<br>${this._cardText(S, c.card)}`;
    if (!c.down) {
      t += `<br>Current: <b>A ${E.atk(S, p, c)} · D ${E.Dof(c)}</b>${c.dmg ? ` (hurt ${c.dmg})` : ''}${c.frozen ? ' · frozen' : ''}${c.up ? ` · grown +${c.up}` : ''}`;
    }
    return t;
  }

  _cmdInfo(S, p) {
    const c = C[p.cmd.id];
    return `<b>${esc(c.name)}</b> · Commander of ${esc(p.name)} (${p.cmd.where})<br>${this._cardText(S, p.cmd.id)}${p.cmd.used ? '<br><span class="ht-err">Big move already used.</span>' : ''}`;
  }

  _ringInfo(S, p, k) {
    return `<b>${cap(RINGS[k])} ring</b> · ${esc(p.name)} · ${p.rings[k] ? 'LIT' : 'DARK'}<br>${RINGTIP[k]}<br>Each lit ring feeds +1 card &amp; +1 ECON/turn (min ${S.cfg.floorEcon || 2} ECON).`;
  }

  _ringPickHtml(S, curT, pid) {
    const ks = Object.keys(curT)
      .filter((k) => k.startsWith(`r:${pid}:`))
      .map((k) => +k.split(':')[2]);
    if (!ks.length) return '';
    return `<b>Pick a ring of ${esc(S.players[pid].name)} to put out</b><div class="ht-rpick">${ks
      .map((k) => `<button type="button" class="ht-btn ht-primary" data-ha="ring" data-pid="${pid}" data-k="${k}">${cap(RINGS[k])}</button>`)
      .join('')}</div><div class="ht-small">Empty lane hit! Put out the ring that powers their win road (or Economy to slow them down).</div>`;
  }

  _hint(S, curT, curL) {
    const sel = this.engine.sel;
    if (!sel) return '';
    if (sel.k === 'hand') {
      const c = C[sel.card];
      if (curT.now) return 'Click PLAY IT in the inspector panel to cast this action.';
      if (c.type === 'trap') return 'Click any glowing green square on your 3×3 grid to set this trap face down.';
      if (c.type === 'action') return 'Click a glowing green target (card, ring, or planet).';
      return 'Click any glowing green square on your 3×3 grid to place this card.';
    }
    if (sel.k === 'cmd') return 'Click a glowing square on your grid to deploy your Commander (caution: lose them & you are OUT!).';
    if (sel.k === 'big') return curT.now ? 'Click USE IT in the inspector panel.' : 'Click a glowing green target or enemy ring chip for your BIG MOVE!';
    if (sel.k === 'smite') return 'Click a glowing enemy ring chip to smite it.';
    if (sel.k === 'atk') {
      return sel.lanes.length > 1
        ? 'Attacking TOGETHER: click a glowing enemy card to combine A!'
        : 'Click a glowing enemy card to clash (A vs D), click a striped EMPTY lane (or glowing ring chip) to put out a ring, or click another front card to attack TOGETHER.';
    }
    return '';
  }

  _coachHtml(S, curL, canAtk, canVol) {
    if (!this.engine.coachOn || !S || S.result) return '';
    const say = (t, sub) => `<div class="ht-coach"><b class="ht-mush">🍄 Mush Coach:</b> ${t}${sub ? `<div class="ht-small">${sub}</div>` : ''}</div>`;
    if (this.engine.mode === 'mook-vs-mush') {
      const cur = S.players[S.cur];
      return say(
        `Live Splat Brain match! Watching <b>${esc(cur.name)}</b> evaluate all 3 lanes &amp; 7 rings.`,
        'Hit "🧑 vs 🤖" anytime to take a seat and play Mook yourself!'
      );
    }
    if (!this.engine.isHumanTurn()) {
      return say(`<b>${esc(S.players[S.cur].name)}</b> is thinking…`, 'Watch the lanes flash — or click Skip to jump right to your turn.');
    }
    const me = S.players[this.engine.human];
    const N = S.players.length;
    const peace = S.turnNo <= S.cfg.peace * N;
    if (peace) {
      return say('Peace round (Round 1). Nobody attacks yet.', 'Click a gold-edged card in your hand, then click a FRONT row square to block all 3 lanes!');
    }
    const open = [0, 1, 2].filter((l) => !E.front(me, l));
    const canPlayFront = curL.some((m) => m.t === 'play' && m.sq !== undefined && Math.floor(m.sq / 3) === 0);
    if (open.length && canPlayFront) {
      return say(
        open.length === 1 ? `Lane ${open[0] + 1} is open! Fill it.` : `Lanes ${open.map((l) => l + 1).join(' & ')} are open! Fill them.`,
        'An empty lane lets Mook walk straight through and extinguish your rings.'
      );
    }
    if (canAtk.size || canVol.size) {
      return say(
        'Gold-edged front cards are ready to attack!',
        'Click your front card, then click Mook’s card (A vs D; higher stays, tie loses both) — or hit an empty lane to put out a ring!'
      );
    }
    if (S.cfg.econWin && me.econ >= E.winPrice(S, me) * 0.65) {
      return say(`${me.econ} ECON banked! At ${E.winPrice(S, me)} you can BUY THE WIN.`, 'Guard your Economy ring!');
    }
    return say('All set? Click END TURN.', 'Your lit rings feed you +1 card & +1 ECON next turn, and DEV grows back dark rings.');
  }

  _waysHtml(S, viewSeat) {
    const me = S.players[viewSeat];
    const riv = S.players.filter((q) => !q.out && q.team !== me.team);
    const cfg = S.cfg;
    const allRiv = S.players.filter((q) => q.team !== me.team).length;
    const machineCount = (p) => p.grid.filter((c, i) => c && !c.down && C[c.card].tags.includes(i === 4 ? 'core' : 'part')).length;
    const row = (k, label, val, frac, note, warn) =>
      `<div class="ht-way ${warn ? 'warn' : ''}" data-ha="way" data-k="${k}">
        <span class="ht-rtag" style="background:${ROADS[k][2]}">${label}</span>
        <span class="ht-wbar"><i style="width:${Math.round(Math.max(0, Math.min(1, frac)) * 100)}%;background:${ROADS[k][2]}"></i></span>
        <span class="ht-wval">${val}</span>
        ${note ? `<span class="ht-wnote">${note}</span>` : ''}
      </div>`;

    let h = `<div class="ht-ways-title"><b>${me.id === this.engine.human ? 'YOUR' : `${esc(me.name).toUpperCase()}'S`} 7 WAYS TO WIN</b></div>`;
    h += row('table', 'TABLE', `${allRiv - riv.length}/${allRiv} rivals out`, allRiv ? (allRiv - riv.length) / allRiv : 0);
    if (cfg.econWin) {
      const price = E.winPrice(S, me);
      h += row('econ', 'ECON', `${me.econ}/${price}`, me.econ / price, !me.rings[0] ? 'Economy ring DARK' : '', !me.rings[0]);
    }
    if (cfg.techWin) {
      const mc = machineCount(me);
      h += row('science', 'MACHINE', `${mc}/9`, mc / 9, !me.rings[2] ? 'Science ring DARK' : '', !me.rings[2]);
    }
    if (cfg.harvestWin) {
      h += row('food', 'HARVEST', `${me.harvest || 0}/${cfg.harvestWin}`, (me.harvest || 0) / cfg.harvestWin, !me.rings[3] ? 'Food ring DARK' : '', !me.rings[3]);
    }
    if (cfg.crowdWin) {
      const cr = E.crowd(me);
      h += row('pop', 'CROWD', `${cr}/${cfg.crowdWin}`, cr / cfg.crowdWin, !me.rings[4] ? 'Pop ring DARK' : '', !me.rings[4]);
    }
    if (cfg.polWin) {
      const need = Math.min(riv.length || 1, cfg.polWin);
      const t = E.treaties(S, me);
      h += row('politics', 'TREATY', `${t}/${need}`, need ? t / need : 0, !me.rings[6] ? 'Politics ring DARK' : '', !me.rings[6]);
    }
    if (cfg.relConv) {
      const cv = E.converts(me);
      h += row('religion', 'CONVERT', `${cv}/${cfg.relConv} · F${E.faithOf(me)}`, cv / cfg.relConv, !me.rings[5] ? 'Religion ring DARK' : '', !me.rings[5]);
    }

    const threats = [];
    for (const q of riv) {
      const price = E.winPrice(S, q);
      if (cfg.econWin && q.econ >= price * 0.5 && q.rings[0]) threats.push(`${esc(q.name)} has ${q.econ}/${price} ECON — cut Economy ring!`);
      if (cfg.techWin && machineCount(q) >= 6) threats.push(`${esc(q.name)} Machine ${machineCount(q)}/9 — break a Part or Science ring!`);
      if (cfg.harvestWin && (q.harvest || 0) >= cfg.harvestWin - 1 && q.rings[3]) threats.push(`${esc(q.name)} Harvest ${q.harvest}/${cfg.harvestWin} — cut Food ring!`);
      if (cfg.crowdWin && E.crowd(q) >= cfg.crowdWin && q.rings[4]) threats.push(`${esc(q.name)} Crowd FULL — knock one out!`);
      if (cfg.polWin && E.sealedAll(S, q) && q.rings[6]) threats.push(`${esc(q.name)} holds Treaties — hurt them or cut Politics!`);
      if (cfg.relConv && q.rings[5] && E.converts(q) >= cfg.relConv - 1) threats.push(`${esc(q.name)} has ${E.converts(q)}/${cfg.relConv} converts — cut Religion!`);
    }
    return {
      html: `<div class="ht-ways">${h}${threats.map((t) => `<div class="ht-threat">⚠ ${t}</div>`).join('')}</div>`,
      threats,
    };
  }

  _moonHtml(S, viewSeat, focusId, curT, fl) {
    const N = S.players.length;
    const seat = {};
    seat[0] = S.players[viewSeat];
    for (let k = 1; k < N; k++) seat[SLOTS[N - 1][k - 1]] = S.players[(viewSeat + k) % N];
    const seatAngle = (slot) => Math.PI / 2 + (slot * 2 * Math.PI) / 7;
    const seams = [0, 1, 2, 3, 4, 5, 6]
      .map((k) => {
        const a = seatAngle(k) + Math.PI / 7;
        return `<line x1="0" y1="0" x2="${(196 * Math.cos(a)).toFixed(1)}" y2="${(196 * Math.sin(a)).toFixed(1)}"/>`;
      })
      .join('');
    const lights = Array.from({ length: 35 }, (_, k) => {
      const a = (k / 35) * 2 * Math.PI;
      return `<circle cx="${(190 * Math.cos(a)).toFixed(1)}" cy="${(190 * Math.sin(a)).toFixed(1)}" r="2"/>`;
    }).join('');
    const targetsOn = (pid) => Object.keys(curT).some((k) => k.split(':')[1] === String(pid));

    const orbs = [0, 1, 2, 3, 4, 5, 6]
      .map((slot) => {
        const p = seat[slot];
        const a = seatAngle(slot);
        const x = 50 + 40 * Math.cos(a);
        const y = 50 + 40 * Math.sin(a);
        if (!p) {
          return `<div class="ht-orb nihil" style="left:${x}%;top:${y}%">
            <svg viewBox="-30 -30 60 60"><circle r="7" fill="none" stroke="#7ff3ff" stroke-width=".8" stroke-dasharray="1.5 1.5"/>${[0, 1, 2, 3, 4, 5, 6]
              .map((k) => `<ellipse rx="${10 + k * 2.5}" ry="${(10 + k * 2.5) * 0.4}" fill="none" stroke="#7ff3ff" stroke-opacity=".28" stroke-width=".6" stroke-dasharray="1 3"/>`)
              .join('')}</svg>
            <span class="ht-on">nihil</span>
          </div>`;
        }
        const rel = this._relOf(S, viewSeat, p);
        const col = this._colOf(p);
        const litN = E.lit(p);
        const cls = [
          'ht-orb',
          rel,
          p.out ? 'out' : '',
          !S.result && S.cur === p.id ? 'turn' : '',
          curT[`p:${p.id}`] ? 'target' : targetsOn(p.id) && p.id !== viewSeat ? 'hot' : '',
          p.id === focusId ? 'focus' : '',
        ].join(' ');
        const tag = p.id === this.engine.human ? 'YOU' : p.isMook ? 'MOOK' : p.isMush ? 'MUSH' : rel === 'ally' ? 'team' : 'rival';
        return `<button type="button" class="${cls}" style="left:${x}%;top:${y}%;--c:${col}" data-ha="orb" data-pid="${p.id}" title="${esc(p.name)}: ${litN}/7 rings">
          <svg viewBox="-30 -30 60 60">
            <circle r="8" fill="${p.out ? '#2a3140' : col}"/>
            ${p.rings
              .map(
                (on, k) =>
                  `<ellipse rx="${11 + k * 2.5}" ry="${(11 + k * 2.5) * 0.4}" fill="none" stroke="${on ? col : '#3a4254'}" stroke-width="${on ? 1.5 : 0.7}" ${on ? '' : 'stroke-dasharray="2 2"'} ${fl[`r:${p.id}:${k}`] ? 'class="ht-hfl"' : ''}/>`
              )
              .join('')}
          </svg>
          <span class="ht-on">${esc(p.name)}</span>
          <span class="ht-ol">${tag} · ${p.out ? 'OUT' : `${litN}/7`}</span>
        </button>`;
      })
      .join('');

    return `<div class="ht-moon">
      <svg class="ht-moonbg" viewBox="-200 -200 400 400" aria-hidden="true">
        <defs><radialGradient id="htSunG"><stop offset="0" stop-color="#fff7c2"/><stop offset=".55" stop-color="#f6c744"/><stop offset="1" stop-color="#ef6c00"/></radialGradient></defs>
        <circle r="198" fill="#0d1017" stroke="#b08d57" stroke-width="4"/>
        <g class="ht-seams">${seams}</g>
        <circle r="160" class="ht-orbit"/><circle r="116" class="ht-orbit faint"/><circle r="72" class="ht-orbit faint"/>
        <g class="ht-rim">${lights}</g>
        <circle r="30" fill="url(#htSunG)"/>
      </svg>
      ${orbs}
    </div>`;
  }

  _cellHtml(S, p, sq, curL, curT, canAtk, canVol, fl) {
    const c = p.grid[sq];
    const key = `c:${p.id}:${sq}`;
    const cls = ['ht-cell'];
    let inner = '';
    const isHumanSide = p.id === this.engine.human;
    const sel = this.engine.sel;

    if (curT[key]) cls.push('target');
    if (fl[key]) cls.push(`fl-${fl[key]}`);
    if (!c && curT[`o:${p.id}:${sq % 3}`]) cls.push('open');

    if (c && c.down) {
      cls.push('down');
      inner = `<div class="ht-nm">${glyph('trap')} ${isHumanSide ? esc(C[c.card].name) : 'Face down'}</div><div class="ht-st">TRAP</div>`;
    } else if (c) {
      const cd = C[c.card];
      const f = E.front(p, sq % 3);
      const isFront = Boolean(f && f.sq === sq);
      cls.push(cd.type, isFront ? 'front' : 'covered');
      if (c.isCmd) cls.push('iscmd');
      if (isHumanSide && isFront && canAtk.has(sq % 3)) cls.push('ready');
      if (isHumanSide && (canVol.has(sq) || curL.some((m) => m.t === 'smite' && m.sq === sq))) cls.push('ready');
      if (
        sel &&
        isHumanSide &&
        ((sel.k === 'atk' && (sel.sq !== undefined ? sel.sq === sq : isFront && sel.lanes.includes(sq % 3))) ||
          (sel.k === 'smite' && sel.sq === sq))
      ) {
        cls.push('sel');
      }
      const st = [
        c.convert !== undefined ? '✝ conv' : '',
        canVol.has(sq) && isHumanSide ? 'VOLLEY' : '',
        c.frozen ? 'frozen' : '',
        c.dmg ? `-${c.dmg}D` : '',
        c.up ? `+${c.up}` : '',
        cd.move === 'smite' ? ((c.charge || 0) >= 2 ? 'SMITE!' : 'chg') : '',
      ]
        .filter(Boolean)
        .join(' · ');
      inner = `<div class="ht-nm">${glyph(c.isCmd ? 'commander' : cd.type)} ${esc(cd.name)}</div>${st ? `<div class="ht-st">${st}</div>` : ''}<div class="ht-ad"><span>A ${E.atk(S, p, c)}</span><span>D ${E.Dof(c)}</span></div>`;
    }

    const pic = c && !c.down ? this._picURL(c.card) : '';
    if (c && !isHumanSide && sel && sel.k === 'atk' && curT[key]) {
      const o = this.engine.getOutcome(curT[key]);
      if (o) inner += `<div class="ht-oc ${o.k}">${o.cmd ? '⚠ ' : ''}${o.tag}</div>`;
    }
    if (!c && curT[`o:${p.id}:${sq % 3}`]) inner = '<div class="ht-openl">EMPTY<br>click</div>';
    return `<div class="${cls.join(' ')}${pic ? ' pic' : ''}" data-ha="cell" data-pid="${p.id}" data-sq="${sq}"${pic ? ` style="--pic:url(${pic})"` : ''}>${inner}</div>`;
  }

  _sideHeadHtml(S, p, viewSeat, curL, curT, fl) {
    const rel = this._relOf(S, viewSeat, p);
    const cmd = C[p.cmd.id];
    const ringsOpen = Object.keys(curT).some((k) => k.startsWith(`r:${p.id}:`));
    const badges = [
      p.out ? 'OUT' : '',
      p.canopy ? '☂ CANOPY' : '',
      p.pink ? '♥ MOOD: PINK' : '',
      p.league ? '⚔ HOLY LEAGUE' : '',
      p.parlay !== null && p.parlay !== undefined ? `PARLAY` : '',
      !p.out && E.capped(S, p) ? 'HALO HOLDS' : '',
      E.converts(p) ? `✝ ${E.converts(p)}` : '',
    ]
      .filter(Boolean)
      .map((b) => `<span class="ht-badge">${b}</span>`)
      .join('');
    const pacts = this._treatyNames(S, p)
      .map((n) => `<span class="ht-badge pact">🤝 ${esc(n)}</span>`)
      .join('');

    const rings = p.rings
      .map(
        (on, k) =>
          `<span class="ht-ring ${on ? 'on' : 'off'} ${curT[`r:${p.id}:${k}`] ? 'target' : ''} ${fl[`r:${p.id}:${k}`] ? 'fl-ring' : ''}" data-ha="ring" data-pid="${p.id}" data-k="${k}">${RSHORT[k]}</span>`
      )
      .join('');

    const usableCmd = p.id === this.engine.human && this.engine.isHumanTurn() && curL.some((m) => m.t === 'deploy');
    const roleLabel = p.id === this.engine.human ? 'YOU' : p.isMook ? '🤖 MOOK AI' : p.isMush ? '🍄 MUSH AI' : rel === 'ally' ? 'TEAM' : 'RIVAL';

    return `<div class="ht-shead ${rel} ${!S.result && S.cur === p.id ? 'turn' : ''} ${p.out ? 'out' : ''} ${curT[`p:${p.id}`] ? 'target' : ''}" data-ha="planet" data-pid="${p.id}" style="--c:${this._colOf(p)}">
      <div class="ht-ph">
        <b>${esc(p.name)}</b>
        <span class="ht-tag">${roleLabel}</span>
        ${badges}${pacts}
        <span class="ht-meta">ECON <b>${p.econ}</b> · Hand ${p.hand.length} · Deck ${p.deck.length} · Growth ${p.devPool}/${S.cfg.devStep}${S.cfg.harvestWin && p.harvest ? ` · Harvest ${p.harvest}/${S.cfg.harvestWin}` : ''}</span>
      </div>
      ${ringsOpen ? '<div class="ht-rcap">▼ Click a glowing ring to put it out</div>' : ''}
      <div class="ht-rings ${ringsOpen ? 'pickme' : ''}">${rings}</div>
      <div class="ht-cmd ${usableCmd ? 'usable' : ''} ${this.engine.sel?.k === 'cmd' && p.id === this.engine.human ? 'sel' : ''}" data-ha="cmd" data-pid="${p.id}">
        ${glyph('commander')} <b>${esc(cmd.name)}</b> · A ${cmd.A} / D ${cmd.D} · ${p.cmd.where} · ${cmd.big === 'none' ? 'no big move' : `${cmd.big.toUpperCase()} (${p.cmd.used ? 'used' : 'ready'})`}
      </div>
    </div>`;
  }

  _resultText(S) {
    const r = S.result;
    const refSeat = this.engine.human >= 0 ? this.engine.human : this.engine.mookSeat;
    const mt = S.players[refSeat]?.team;
    const teams = new Set(S.players.map((p) => p.team)).size < S.players.length;
    if (r.type === 'win') {
      const mine = r.team === mt;
      const who = S.players.filter((p) => p.team === r.team).map((p) => p.name).join(' + ');
      const howDesc =
        {
          religion: ' by converting the table.',
          tech: ' by finishing the Great Machine.',
          econ: ' by buying the win (ECON).',
          food: ' by bringing in the Harvest.',
          pop: ' by filling the planet with a Crowd.',
          politics: ' by holding Peace Treaties.',
        }[r.how] || ': the last planet lit.';
      const headline =
        this.engine.human >= 0
          ? mine
            ? teams
              ? 'YOUR TEAM WINS!'
              : 'YOU WIN!'
            : `${who.toUpperCase()} WINS!`
          : `${who.toUpperCase()} WINS!`;
      return [headline, `${who} wins${howDesc}`];
    }
    return (
      {
        stalemate: ['STALEMATE', 'A peaceful draw — both planets level.'],
        amiable: ['HANDSHAKE', 'An amiable draw.'],
        bothLose: ['BOTH LOSE', 'Both planets went dark on the same frame!'],
        limit: ['TURN LIMIT', 'Match reached the safety turn cap.'],
      }[r.type] || ['GAME OVER', 'Match concluded.']
    );
  }

  render(snap = this.engine.getSnapshot()) {
    if (!this.container) return;
    if (!snap || !snap.S) {
      this.engine.startMatch({ mode: this.engine.mode || 'mook-vs-mush', table: this.engine.table || 'duel' });
      return;
    }

    const { S, viewSeat, human, sel, ask, info, err, fl, news, mookThought, mushThought, mookStats, mushStats } = snap;
    const mine = this.engine.isHumanTurn();
    const curL = this.engine.getLegal();
    const canAtk = new Set();
    const canVol = new Set();
    if (mine) {
      for (const m of curL) {
        if (m.t === 'attack') {
          if (m.sq !== undefined) canVol.add(m.sq);
          else canAtk.add(m.lane);
        }
        if (m.t === 'gang') {
          for (const ch of m.lanes) canAtk.add(+ch);
        }
      }
    }
    const curT = mine ? this.engine.getTargets(sel, curL) : {};

    // Pick focus opponent (top of duel mat)
    const me = S.players[viewSeat];
    const others = S.players.filter((p) => p.id !== viewSeat);
    const targetsOn = (pid) => Object.keys(curT).some((k) => k.split(':')[1] === String(pid));
    if (sel && Object.keys(curT).length && !targetsOn(this.engine.focus)) {
      const t = others.find((p) => targetsOn(p.id) && !p.out);
      if (t) this.engine.focus = t.id;
    }
    if (this.engine.focus === null || !S.players[this.engine.focus] || this.engine.focus === viewSeat || S.players[this.engine.focus].out) {
      const r = others.find((p) => !p.out && p.team !== me.team) || others.find((p) => !p.out) || others[0];
      this.engine.focus = r ? r.id : null;
    }
    const them = this.engine.focus !== null ? S.players[this.engine.focus] : null;

    const N = S.players.length;
    const peace = S.turnNo <= S.cfg.peace * N;
    const cur = S.players[S.cur];
    const whoText = S.result
      ? 'GAME OVER'
      : mine
        ? 'YOUR TURN'
        : `${esc(cur.name).toUpperCase()}'S TURN…`;

    // Danger banner if human has open lane on low rings
    let dangerHtml = '';
    if (!S.result && human >= 0 && !me.out && !peace) {
      const litN = E.lit(me);
      const open = [0, 1, 2].filter((l) => !E.front(me, l) && others.some((q) => !q.out && q.team !== me.team && E.front(q, l)));
      if (open.length && litN <= Math.max(2, open.length)) {
        dangerHtml = `<div class="ht-danger">⚠ ${litN === 1 ? 'LAST RING' : `${litN} RINGS LEFT`} · Lane ${open.map((l) => l + 1).join(' & ')} open!</div>`;
      }
    }

    const waysRes = this._waysHtml(S, viewSeat);

    // Duel grid (rival back->mid->front, lane bar, player front->mid->back)
    const rowHtml = (p, r) =>
      `<div class="ht-rl">${['FRONT', 'mid', 'back'][r]}</div>` + [0, 1, 2].map((l) => this._cellHtml(S, p, r * 3 + l, curL, curT, canAtk, canVol, fl)).join('');
    const theirsGrid =
      them && !them.out
        ? [2, 1, 0].map((r) => rowHtml(them, r)).join('')
        : `<div class="ht-rl"></div><div class="ht-gone" style="grid-column:2 / 5">${them ? `${esc(them.name)} is OUT` : 'No rival left'}</div>`;
    const mineGrid = me.out
      ? `<div class="ht-rl"></div><div class="ht-gone" style="grid-column:2 / 5">${esc(me.name)} is OUT</div>`
      : [0, 1, 2].map((r) => rowHtml(me, r)).join('');
    const midLanes = `<div class="ht-rl"></div>${[1, 2, 3].map((n) => `<div class="ht-ln l${n}">▲ LANE ${n} ▼</div>`).join('')}`;

    // Fanned hand of bottom seat (interactive for human, viewable live for Mook in AI mode!)
    const hn = me.hand.length;
    const handHtml = me.hand
      .map((id, i) => {
        const cd = C[id];
        const can = mine && curL.some((m) => m.t === 'play' && m.card === id);
        const rot = ((i - (hn - 1) / 2) * 1.9).toFixed(1);
        const dy = (Math.abs(i - (hn - 1) / 2) * 1.6).toFixed(0);
        const fan = `--r:${rot}deg;--y:${dy}px`;
        const isSel = sel && sel.k === 'hand' && sel.i === i;
        const face = this._faceURL(id);
        const cost = E.costOf(S, id, me);
        if (face) {
          return `<div class="ht-hc art ${cd.type} ${can ? 'can' : mine ? 'cant' : 'view'} ${isSel ? 'sel' : ''}" style="${fan}" data-ha="hand" data-i="${i}" title="${esc(cd.name)} (${cost} ECON)">
            <img src="${face}" alt="${esc(cd.name)}" draggable="false"/>
            <div class="ht-cost">${cost}</div>
          </div>`;
        }
        return `<div class="ht-hc ${cd.type} ${can ? 'can' : mine ? 'cant' : 'view'} ${isSel ? 'sel' : ''}" style="${fan}" data-ha="hand" data-i="${i}">
          <div class="ht-cost">${cost}</div>
          <div class="ht-nm">${glyph(cd.type)} ${esc(cd.name)}</div>
          <div class="ht-ty">${cd.type === 'trap' ? 'TRAP' : cd.type === 'action' ? 'ACTION' : `A ${cd.A} · D ${cd.D}<br>DEV ${cd.dev || 0}`}</div>
        </div>`;
      })
      .join('');

    const bigOK = mine && curL.some((m) => m.t === 'big');
    const buyOK = mine && curL.some((m) => m.t === 'buywin');
    const bigLabel = C[me.cmd.id].big === 'none' ? 'NO BIG MOVE' : C[me.cmd.id].big.toUpperCase();
    const nowBtn = curT.now ? `<div style="margin-top:8px"><button type="button" class="ht-btn ht-primary" data-ha="now">${sel?.k === 'big' ? 'USE BIG MOVE' : 'PLAY CARD NOW'}</button></div>` : '';

    const defaultHow = `<b>How Canonical HALO Plays</b>
      <ul class="ht-how">
        <li><b>Gold edge</b> = usable now. Click a card in hand → click a <b>green square</b> on your 3×3 grid.</li>
        <li>Your <b>FRONT</b> card in each lane clashes straight across (<b>A vs D</b>; higher stays, tie loses both).</li>
        <li><b>Empty rival lane?</b> Put out 1 of their 7 rings! (Max ${S.cfg.ringCap || 2} rings lost per round.)</li>
        <li>Unspent <b>ECON</b> banks toward <b>${E.winPrice(S, me)}</b>. <b>DEV</b> relights dark rings (${me.devPool}/${S.cfg.devStep}).</li>
      </ul>`;

    // Splat Brain Live Panel
    const ms = mookStats || { wins: 0, losses: 0, aggressionW: 1, defenseW: 1, econW: 1 };
    const mushS = mushStats || { wins: 0, losses: 0, aggressionW: 0.92, defenseW: 1.18, econW: 1.1 };
    const brainStripHtml = `<div class="ht-brain-card">
      <div class="ht-brain-row">
        <span class="ht-brain-who">🧠 MOOK SPLAT AI <b>${ms.wins}W-${ms.losses}L</b></span>
        <span class="ht-brain-w">ATK ${ms.aggressionW} · DEF ${ms.defenseW} · ECO ${ms.econW}</span>
      </div>
      <div class="ht-brain-thought">"${esc(mookThought)}"</div>
      ${
        snap.mushSeat >= 0
          ? `<div class="ht-brain-row mush">
              <span class="ht-brain-who">🍄 MUSH MYCELIAL AI <b>${mushS.wins}W-${mushS.losses}L</b></span>
              <span class="ht-brain-w">ATK ${mushS.aggressionW} · DEF ${mushS.defenseW} · ECO ${mushS.econW}</span>
            </div>
            <div class="ht-brain-thought mush">"${esc(mushThought)}"</div>`
          : ''
      }
    </div>`;

    // Every move list (collapsible helper for Visitor)
    const mvGroups = [
      ['Attack', (m) => m.t === 'attack' || m.t === 'gang' || m.t === 'smite'],
      ['Play a card', (m) => m.t === 'play'],
      ['Big move / Win / Treaty', (m) => m.t === 'big' || m.t === 'tear' || m.t === 'buywin' || m.t === 'accept'],
      ['Commander', (m) => m.t === 'deploy'],
      ['End Turn', (m) => m.t === 'end'],
    ];
    const mvListHtml = mine
      ? `<details class="ht-details" ${this.engine.showAllMoves ? 'open' : ''} data-ha="allmoves">
          <summary>Every legal move (${curL.length})</summary>
          <div class="ht-mv-wrap">${mvGroups
            .map(([gName, fn]) => {
              const xs = curL.map((m, idx) => [m, idx]).filter(([m]) => fn(m));
              if (!xs.length) return '';
              return `<div class="ht-mvg">${gName} (${xs.length})</div>${xs
                .map(([m, idx]) => {
                  const oc = this.engine.getOutcome(m);
                  return `<button type="button" class="ht-mv ${oc ? oc.k : ''}" data-ha="mv" data-i="${idx}">${esc(E.describe(S, m))}${oc ? ` · ${oc.tag}` : ''}</button>`;
                })
                .join('')}`;
            })
            .join('')}</div>
        </details>`
      : '';

    // Overlays (guard, pending clash, game over)
    let ovHtml = '';
    if (ask) {
      ovHtml = `<div class="ht-ov"><div class="ht-ovb">
        <h3>${esc(ask.g[0])}</h3>
        <p>${esc(ask.g[1])}</p>
        <div class="ht-btns"><button type="button" class="ht-btn ht-primary" data-ha="askno">No, go back</button><button type="button" class="ht-btn" data-ha="askyes">${esc(ask.g[2])}</button></div>
      </div></div>`;
    } else if (this.engine.isHumanPending()) {
      ovHtml = `<div class="ht-ov"><div class="ht-ovb">
        <h3>SAME-FRAME ANSWER?</h3>
        <p>${esc((news[news.length - 1] || '').replace(/^t\d+ /, ''))}</p>
        <div class="ht-mv-wrap">${curL.map((m, idx) => `<button type="button" class="ht-mv" data-ha="mv" data-i="${idx}">${esc(E.describe(S, m))}</button>`).join('')}</div>
      </div></div>`;
    } else if (S.result && !this.engine.hideResult) {
      const [rh, rs] = this._resultText(S);
      ovHtml = `<div class="ht-ov"><div class="ht-ovb">
        <h3>${esc(rh)}</h3>
        <p>${esc(rs)}</p>
        <p class="ht-small">${Math.ceil(S.turnNo / N)} rounds · seed ${snap.match.seed}</p>
        ${ms.lastLesson ? `<p class="ht-learned">🧠 ${esc(ms.lastLesson)}</p>` : ''}
        <div class="ht-btns">
          <button type="button" class="ht-btn ht-primary" data-ha="new">NEW MATCH</button>
          <button type="button" class="ht-btn" data-ha="look">Inspect final board</button>
        </div>
      </div></div>`;
    }

    // Banner trigger
    let bannerHtml = '';
    if (snap.lastBanner && snap.lastBanner.seq !== this._lastBannerSeq) {
      this._lastBannerSeq = snap.lastBanner.seq;
      bannerHtml = `<div class="ht-banner show ${esc(snap.lastBanner.kind || '')}">${esc(snap.lastBanner.text)}</div>`;
    }

    const deckSelectorHtml =
      snap.mode === 'visitor-vs-mook'
        ? `<select class="ht-select" data-ha="pdeck" title="Choose your HALO deck">${HALO_DECK_CHOICES.map(
            (d) => `<option value="${d.key}" ${d.key === snap.playerDeck ? 'selected' : ''}>${esc(d.label)}</option>`
          ).join('')}</select>`
        : '';

    this.container.innerHTML = `
      <div class="ht-shell">
        <div class="ht-controls-bar">
          <div class="ht-ctrl-group">
            <button type="button" class="ht-pill ${snap.mode === 'mook-vs-mush' ? 'active' : ''}" data-ha="mode-ai">🤖 Mook vs 🍄 Mush</button>
            <button type="button" class="ht-pill ${snap.mode === 'visitor-vs-mook' ? 'active' : ''}" data-ha="mode-vs">🧑 Play vs 🤖 Mook</button>
            <span class="ht-sep"></span>
            ${Object.entries(HALO_TABLES)
              .map(([k, t]) => `<button type="button" class="ht-pill sm ${snap.table === k ? 'active' : ''}" data-ha="table" data-k="${k}">${t.label}</button>`)
              .join('')}
            ${deckSelectorHtml}
          </div>
          <div class="ht-ctrl-group">
            ${
              snap.mode === 'mook-vs-mush'
                ? `<button type="button" class="ht-pill sm ${snap.autoPlay ? 'active' : ''}" data-ha="toggle-auto">${snap.autoPlay ? '⏸ Live' : '▶ Resume'}</button>
                   <button type="button" class="ht-pill sm" data-ha="step-act" ${S.result ? 'disabled' : ''}>▶ Step</button>`
                : `<button type="button" class="ht-pill sm" data-ha="skip" ${!S.result && !mine && !this.engine.isHumanPending() ? '' : 'disabled'}>⏭ Skip</button>`
            }
            <button type="button" class="ht-pill sm" data-ha="speed">⚡ ${snap.speed >= 1250 ? 'Slow' : snap.speed >= 600 ? 'Norm' : 'Fast'}</button>
            <button type="button" class="ht-pill sm ${snap.coachOn ? 'active' : ''}" data-ha="coach">🍄 Coach</button>
            <button type="button" class="ht-pill sm" data-ha="mute">${snap.muted ? '🔇' : '🔊'}</button>
            <button type="button" class="ht-pill sm" data-ha="new">↻ New</button>
            ${S.result && this.engine.hideResult ? '<button type="button" class="ht-pill sm active" data-ha="unlook">🏆 Result</button>' : ''}
          </div>
        </div>

        <div class="ht-bar">
          <div class="ht-who ${mine ? 'mine' : ''}">${whoText}</div>
          <div class="ht-econ">ECON ${me.econ}${S.cfg.econWin ? ` <span class="ht-small">/ ${E.winPrice(S, me)}</span>` : ''}</div>
          <div class="ht-round">R${Math.ceil(S.turnNo / N)}</div>
          ${peace && !S.result ? '<div class="ht-peace">PEACE ROUND · build your front row</div>' : ''}
          ${dangerHtml}
          ${!S.result ? waysRes.threats.slice(0, 1).map((t) => `<div class="ht-danger rival">⚠ ${t}</div>`).join('') : ''}
          <div class="ht-news">
            ${err ? `<div class="ht-err">${esc(err)}</div>` : ''}
            ${mine && sel ? `<div class="ht-hint">${this._hint(S, curT, curL)}</div>` : ''}
            ${news
              .filter((l) => !/^(t\d+ )?RESULT/.test(l))
              .slice(-2)
              .map((l) => `<div>${esc(l.replace(/^t\d+ /, ''))}</div>`)
              .join('')}
          </div>
        </div>

        <div class="ht-grid-layout">
          <div class="ht-col-moon">
            ${this._moonHtml(S, viewSeat, this.engine.focus, curT, fl)}
            ${brainStripHtml}
          </div>

          <div class="ht-col-duel">
            <div class="ht-duel">
              ${them ? this._sideHeadHtml(S, them, viewSeat, curL, curT, fl) : ''}
              <div class="ht-dgrid">
                <div class="ht-lanes3" aria-hidden="true"><i class="lb1"></i><i class="lb2"></i><i class="lb3"></i></div>
                ${theirsGrid}
                ${midLanes}
                ${mineGrid}
              </div>
              ${this._sideHeadHtml(S, me, viewSeat, curL, curT, fl)}
            </div>

            <div class="ht-handw">
              <div class="ht-btns">
                ${
                  human >= 0
                    ? `<button type="button" class="ht-btn ${mine ? 'ht-primary' : ''}" data-ha="end" ${mine ? '' : 'disabled'}>${me.out ? 'YOU ARE OUT' : 'END TURN'}</button>
                       <button type="button" class="ht-btn" data-ha="big" ${bigOK ? '' : 'disabled'}>BIG MOVE: ${bigLabel}</button>
                       ${buyOK ? `<button type="button" class="ht-btn ht-primary" data-ha="buy">BUY THE WIN (${E.winPrice(S, me)} ECON)</button>` : ''}
                       ${
                         mine
                           ? curL
                               .filter((m) => m.t === 'tear')
                               .map((m) => `<button type="button" class="ht-btn" data-ha="tear" data-pid="${m.tp}">Tear treaty (${S.cfg.tearCost} ECON)</button>`)
                               .join('')
                           : ''
                       }`
                    : ''
                }
                <span class="ht-handt ${S.cfg.handCap && me.hand.length >= S.cfg.handCap ? 'full' : ''}">
                  ${human >= 0 ? 'YOUR HAND' : `${esc(me.name).toUpperCase()}'S HAND`} (${me.hand.length}/${S.cfg.handCap || '∞'})
                </span>
              </div>
              <div class="ht-hand fan">${handHtml || '<span class="ht-small">(empty hand)</span>'}</div>
            </div>
          </div>

          <div class="ht-col-side">
            ${this._coachHtml(S, curL, canAtk, canVol)}
            <div class="ht-info">${info || defaultHow}${nowBtn}</div>
            ${waysRes.html}
            ${mvListHtml}
            <details class="ht-details">
              <summary>Play-by-play log (${S.log.length})</summary>
              <div class="ht-log">${S.log
                .slice(-50)
                .reverse()
                .map((l) => `<div>${esc(l)}</div>`)
                .join('')}</div>
            </details>
          </div>
        </div>
        ${bannerHtml}
        ${ovHtml}
      </div>
    `;

    // Clear one-shot flashes so subsequent UI interactions don't replay old flashes
    this.engine.fl = {};
  }

  _goMove(m) {
    const g = this.engine.getGuardText(m);
    if (!g) {
      this.engine.applyMove(m);
      this.onStateChanged?.();
      return;
    }
    this.engine.ask = { m, g };
    this.render();
  }

  _handleChange(ev) {
    const el = ev.target.closest('[data-ha]');
    if (!el) return;
    if (el.dataset.ha === 'pdeck') {
      this.engine.audio.unlock();
      this.engine.setPlayerDeck(el.value);
    }
  }

  _handleClick(ev) {
    const el = ev.target.closest('[data-ha]');
    if (!el) return;
    this.engine.audio.unlock();
    const a = el.dataset.ha;
    const S = this.engine.S;
    const pid = Number(el.dataset.pid);

    if (a === 'mode-ai') {
      this.engine.startMatch({ mode: 'mook-vs-mush', table: this.engine.table, autoPlay: true });
      return;
    }
    if (a === 'mode-vs') {
      this.engine.startMatch({ mode: 'visitor-vs-mook', table: this.engine.table, playerDeck: this.engine.playerDeck, autoPlay: false });
      return;
    }
    if (a === 'table') {
      this.engine.setTable(el.dataset.k);
      return;
    }
    if (a === 'toggle-auto') {
      this.engine.setAutoPlay(!this.engine.autoPlay);
      return;
    }
    if (a === 'step-act') {
      this.engine.stepAction();
      return;
    }
    if (a === 'skip') {
      this.engine.skipToHumanTurn();
      this.onStateChanged?.();
      return;
    }
    if (a === 'speed') {
      this.engine.cycleSpeed();
      return;
    }
    if (a === 'coach') {
      this.engine.toggleCoach();
      return;
    }
    if (a === 'mute') {
      this.engine.toggleMute();
      return;
    }
    if (a === 'new') {
      this.engine.startMatch({ mode: this.engine.mode, table: this.engine.table, playerDeck: this.engine.playerDeck });
      return;
    }
    if (a === 'look' || a === 'unlook') {
      this.engine.hideResult = a === 'look';
      this.render();
      return;
    }
    if (a === 'allmoves') {
      if (ev.target.tagName === 'SUMMARY') {
        ev.preventDefault();
        this.engine.showAllMoves = !this.engine.showAllMoves;
        this.render();
      }
      return;
    }
    if (!S) return;

    if (a === 'askno') {
      this.engine.ask = null;
      this.render();
      return;
    }
    if (a === 'askyes') {
      const k = this.engine.ask;
      this.engine.ask = null;
      if (k?.m) {
        this.engine.applyMove(k.m);
        this.onStateChanged?.();
      } else {
        this.render();
      }
      return;
    }
    if (this.engine.ask) return;

    const mine = this.engine.isHumanTurn();
    const curL = this.engine.getLegal();
    const curT = mine ? this.engine.getTargets(this.engine.sel, curL) : {};
    const ringsOpenOn = (id) => Object.keys(curT).some((k) => k.startsWith(`r:${id}:`));

    if (a === 'mv') {
      const m = curL[Number(el.dataset.i)];
      if (m) this._goMove(m);
      return;
    }
    if (a === 'way') {
      this.engine.info = WAYTIP[el.dataset.k] || '';
      this.render();
      return;
    }
    if (a === 'orb') {
      if (curT[`p:${pid}`]) return this._goMove(curT[`p:${pid}`]);
      if (pid !== this.engine.viewSeat) this.engine.focus = pid;
      if (this.engine.sel && ringsOpenOn(pid)) this.engine.info = this._ringPickHtml(S, curT, pid);
      this.render();
      return;
    }
    if (a === 'planet') {
      if (curT[`p:${pid}`]) return this._goMove(curT[`p:${pid}`]);
      if (this.engine.sel && ringsOpenOn(pid)) {
        this.engine.info = this._ringPickHtml(S, curT, pid);
        this.render();
      }
      return;
    }
    if (a === 'ring') {
      const k = Number(el.dataset.k);
      const m = curT[`r:${pid}:${k}`];
      if (m) return this._goMove(m);
      if (curT[`p:${pid}`]) return this._goMove(curT[`p:${pid}`]);
      this.engine.info = this._ringInfo(S, S.players[pid], k);
      this.render();
      return;
    }
    if (a === 'cmd') {
      if (curT[`p:${pid}`]) return this._goMove(curT[`p:${pid}`]);
      this.engine.info = this._cmdInfo(S, S.players[pid]);
      if (pid === this.engine.human && mine && curL.some((m) => m.t === 'deploy')) {
        this.engine.sel = this.engine.sel?.k === 'cmd' ? null : { k: 'cmd' };
      } else {
        this.engine.sel = null;
      }
      this.render();
      return;
    }
    if (a === 'cell') {
      const sq = Number(el.dataset.sq);
      if (curT[`c:${pid}:${sq}`]) return this._goMove(curT[`c:${pid}:${sq}`]);
      const p = S.players[pid];
      const c = p.grid[sq];
      if (pid === this.engine.human && mine && c && !c.down) {
        if (curL.some((m) => m.t === 'smite' && m.sq === sq)) {
          this.engine.sel = { k: 'smite', sq };
          this.engine.info = this._cellInfo(S, p, c);
          this.render();
          return;
        }
        const lane = sq % 3;
        const f = E.front(p, lane);
        if (f && f.sq !== sq && curL.some((m) => m.t === 'attack' && m.sq === sq)) {
          this.engine.sel = this.engine.sel?.k === 'atk' && this.engine.sel.sq === sq ? null : { k: 'atk', lanes: [lane], sq };
          this.engine.info = this._cellInfo(S, p, c);
          this.render();
          return;
        }
        const canAtkLane = curL.some((m) => (m.t === 'attack' && m.sq === undefined && m.lane === lane) || (m.t === 'gang' && m.lanes.includes(String(lane))));
        if (f && f.sq === sq && canAtkLane) {
          if (this.engine.sel?.k === 'atk' && this.engine.sel.sq === undefined) {
            let ls = this.engine.sel.lanes.includes(lane)
              ? this.engine.sel.lanes.filter((x) => x !== lane)
              : this.engine.sel.lanes.concat(lane).sort();
            if (ls.length > 1 && !curL.some((m) => m.t === 'gang' && m.lanes === ls.join(''))) ls = [lane];
            this.engine.sel = ls.length ? { k: 'atk', lanes: ls } : null;
          } else {
            this.engine.sel = { k: 'atk', lanes: [lane] };
          }
          this.engine.info = this._cellInfo(S, p, c);
          this.render();
          return;
        }
      }
      if (curT[`p:${pid}`]) return this._goMove(curT[`p:${pid}`]);
      if (c) this.engine.info = this._cellInfo(S, p, c);
      else if (curT[`o:${pid}:${sq % 3}`] || (this.engine.sel && ringsOpenOn(pid))) this.engine.info = this._ringPickHtml(S, curT, pid);
      else this.engine.sel = null;
      this.render();
      return;
    }
    if (a === 'hand') {
      const i = Number(el.dataset.i);
      const id = S.players[this.engine.viewSeat].hand[i];
      if (!id) return;
      this.engine.info = this._handInfo(S, curL, id);
      if (mine && curL.some((m) => m.t === 'play' && m.card === id)) {
        this.engine.sel = this.engine.sel?.k === 'hand' && this.engine.sel.i === i ? null : { k: 'hand', i, card: id };
      } else {
        this.engine.sel = null;
      }
      this.render();
      return;
    }
    if (!mine) return;
    if (a === 'end') {
      this.engine.applyMove({ t: 'end' });
      this.onStateChanged?.();
      return;
    }
    if (a === 'buy') {
      this.engine.applyMove({ t: 'buywin' });
      this.onStateChanged?.();
      return;
    }
    if (a === 'tear') {
      const m = curL.find((x) => x.t === 'tear' && x.tp === pid);
      if (m) {
        this.engine.applyMove(m);
        this.onStateChanged?.();
      }
      return;
    }
    if (a === 'big') {
      this.engine.sel = { k: 'big' };
      this.engine.info = this._cmdInfo(S, S.players[this.engine.human]);
      const nextT = this.engine.getTargets(this.engine.sel, curL);
      const focusP = this.engine.focus !== null ? S.players[this.engine.focus] : null;
      if (focusP && Object.keys(nextT).some((k) => k.startsWith(`r:${focusP.id}:`))) {
        this.engine.info = this._ringPickHtml(S, nextT, focusP.id);
      }
      this.render();
      return;
    }
    if (a === 'now' && curT.now) {
      this._goMove(curT.now);
    }
  }
}
