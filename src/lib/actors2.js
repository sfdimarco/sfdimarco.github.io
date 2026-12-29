// The rest of the town: who lives on every page that isn't Home. Same rules as actors.js, plus two more things an actor can
// use: s.data (whatever the page hands it) and s.emit(value) (tells the page what just happened, so words can follow).
// The drawings are the show's own rigs (public/mush/cast2.js).
import { c7UText } from "./haloHand";
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const mix = (a, b, k) => a + (b - a) * k;
const armMix = (A, B, k) => { const f = (s) => [0, 1, 2].map(i => mix(A[s][i], B[s][i], k)).concat(k < 0.5 ? A[s][3] : B[s][3]); return { R: f("R"), L: f("L") }; };
const gaze = (s, x, y, far = 320) => s.P.x == null ? null : [clamp((s.P.x - x) / far, -0.8, 0.8), clamp((s.P.y - y) / far, -0.5, 0.6)];
// is the pen loaded with ink, or with a colour?
const inky = (c) => { const m = /^#(..)(..)(..)/.exec(c); return !!m && parseInt(m[1], 16) + parseInt(m[2], 16) + parseInt(m[3], 16) < 130; };
const rnd = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

// TORTIMER keeps the shop. Left alone he nods off over the counter. Ask him and he wakes, lifts one finger, and picks a painting.
export function tortimer(R) {
  const S = { mode: "read", t0: -99, stir: null, yaw: 0.25, k: 0 };
  return {
    poke(s) { S.mode = "pick"; S.t0 = s.t; S.stir = s.t; s.emit("pick"); },
    frame(g, s) {
      const { t, P } = s, h = Math.min(s.H * 1.3, s.W * 1.15), x = s.W * 0.46, y = s.H + h * 0.3, age = t - S.t0;
      if (S.stir == null) S.stir = t;
      if (P.v > 40 && P.y > -80 && P.y < s.H + 200) S.stir = t;
      const quiet = t - S.stir, doze = s.reduce ? 0 : ease((quiet - 7) / 2.2), look = gaze(s, x, s.H * 0.3) || [0.2, 0.2];
      if (S.mode === "pick" && age > 3) S.mode = "read";
      S.k += ((S.mode === "pick" ? 1 : 0) - S.k) * (s.reduce ? 1 : 0.22);
      S.yaw += ((S.mode === "pick" ? 0.35 : doze > 0.5 ? 0.12 : clamp(look[0], -0.5, 0.6)) - S.yaw) * 0.08;
      const snore = Math.sin(t * 1.5);
      R.tortimerDraw(g, { x, y, h, t: s.reduce ? 0 : t, seed: 5, yaw: S.yaw, pose: armMix(R.TT_POSE.cane, R.TT_POSE.riddle, S.k),
        eyes: { look: S.mode === "pick" ? [0.7, 0.1] : look, lid: mix(mix(0.38, 1, doze), 0.1, S.k) }, blink: doze > 0.9 ? 1 : 0,
        nod: doze * (0.16 + 0.05 * snore), mouth: S.mode === "pick" ? (age < 0.5 ? "o" : "smile") : doze > 0.6 ? "o" : "line",
        sy: 1 + 0.006 * Math.sin(t * 1.9) });
      if (doze > 0.95) for (let i = 0; i < 3; i++) { const u = (t * 0.35 + i / 3) % 1; g.globalAlpha = Math.sin(u * Math.PI); c7UText(g, "Z", x + h * 0.16 + u * 26, s.H * 0.16 + 20 - u * 40, 11 + u * 9, { seed: i, t }); } 
      g.globalAlpha = 1;
      s.wrap.dataset.mode = S.mode === "pick" ? "pick" : doze > 0.9 ? "doze" : "awake";
    },
  };
}

// BARBAROSSA guards the jar. Come near it and he steps in the way. Tap and a square drops in, and that he likes.
export function barbarossa(R) {
  const S = { x: null, ph: 0, block: 0, t0: -99, mode: "stand", squares: [], n: 0, seen: 0, shut: 0 };
  const KEY = ["#56D2DF", "#EB6D83", "#6092DB", "#FFF03C", "#69C27E", "#F2994E", "#CF7B98", "#9970C4"];
  const STOP = { L: [1.7, 0.7, 2.6, { front: 1, spread: 1.2 }], R: [0.95, 4.05, 0.5, { fist: 0.25 }] };
  return {
    poke(s) { S.t0 = s.t; S.mode = "glad"; S.squares.push({ t: s.t, c: KEY[(S.n + 1) % 8], dx: rnd(S.n) - 0.5, a: rnd(S.n + 9) - 0.5 }); S.n++; if (S.squares.length > 34) S.squares.splice(0, 1); s.emit(S.n); },
    frame(g, s) {
      const { t, P, dt } = s, h = s.H * 0.93, y = s.H - 6, jx = Math.min(s.W * 0.7, s.W / 2 + h * 0.42), jw = h * 0.2, jh = h * 0.36, home = Math.max(h * 0.24, jx - h * 0.44);
      if (S.x == null) S.x = home;
      const age = t - S.t0; if (S.mode === "glad" && age > 2.1) S.mode = "stand";
      const near = P.x != null && t - P.t < 2.2 && Math.hypot(P.x - jx, P.y - (y - jh * 0.6)) < h * 0.42 && S.mode !== "glad";
      if (near) S.seen += dt; else S.seen = 0;
      const want = near && S.seen < 2.4 ? jx - h * 0.12 : home, d = want - S.x, step = s.reduce ? 0 : clamp(d, -h * 0.9 * dt, h * 0.9 * dt);
      S.x += step; S.ph += Math.abs(step) / (h * 0.22);
      const moving = Math.abs(d) > 2 && !s.reduce;
      S.block += ((near && S.seen < 2.4 && !moving ? 1 : 0) - S.block) * 0.25;
      const jar = () => {
        const ink = "#211e24", L = jx - jw / 2, T = y - jh;
        g.lineJoin = g.lineCap = "round"; g.lineWidth = Math.max(2.4, h * 0.012); g.strokeStyle = ink; g.fillStyle = "rgba(255,255,255,.72)";
        const body = new Path2D(); body.moveTo(L + jw * 0.16, T); body.lineTo(L + jw * 0.16, T + jh * 0.08); body.bezierCurveTo(L - jw * 0.1, T + jh * 0.2, L - jw * 0.02, T + jh * 0.3, L, T + jh * 0.5); body.lineTo(L + jw * 0.03, y - 5); body.quadraticCurveTo(L + jw * 0.05, y, L + jw * 0.14, y); body.lineTo(L + jw * 0.86, y); body.quadraticCurveTo(L + jw * 0.96, y, L + jw * 0.97, y - 5); body.lineTo(L + jw, T + jh * 0.5); body.bezierCurveTo(L + jw * 1.02, T + jh * 0.3, L + jw * 1.1, T + jh * 0.2, L + jw * 0.84, T + jh * 0.08); body.lineTo(L + jw * 0.84, T); body.closePath();
        g.fill(body);
        const q = jw * 0.19;
        S.squares.forEach((c, i) => {
          const k = clamp((t - c.t) / 0.5, 0, 1), row = Math.floor(i / 4), sx = jx + ((i % 4) - 1.5) * q * 1.12 + c.dx * q * 0.3, sy = y - q * 0.7 - row * q * 0.86, fy = mix(T - jh * 0.9, sy, k * k), b = k >= 1 ? Math.abs(Math.sin((t - c.t - 0.5) * 14)) * Math.exp(-(t - c.t - 0.5) * 9) * q * 0.7 : 0;
          g.save(); g.translate(sx, fy - b); g.rotate(c.a * 0.5 + (1 - k) * 3); g.fillStyle = c.c; g.lineWidth = Math.max(1.5, h * 0.006); g.fillRect(-q / 2, -q / 2, q, q); g.strokeRect(-q / 2, -q / 2, q, q); g.restore();
        });
        g.lineWidth = Math.max(2.4, h * 0.012); g.stroke(body);
        g.strokeStyle = "#fff"; g.lineWidth = Math.max(2, h * 0.009); g.beginPath(); g.moveTo(L + jw * 0.86, T + jh * 0.34); g.lineTo(L + jw * 0.87, T + jh * 0.66); g.stroke();
        g.save(); g.translate(jx, T + jh * 0.24); g.rotate(-0.05); g.fillStyle = "#FFF03C"; g.strokeStyle = ink; g.lineWidth = Math.max(1.8, h * 0.007); g.fillRect(-jw * 0.4, -jh * 0.09, jw * 0.8, jh * 0.18); g.strokeRect(-jw * 0.4, -jh * 0.09, jw * 0.8, jh * 0.18); c7UText(g, "TIPS", 0, jh * 0.05, jh * 0.1, { align: "center", seed: 3, t: s.reduce ? 0 : t }); g.restore();
      };
      const laugh = S.mode === "glad" ? Math.exp(-age * 1.4) : 0, front = S.x > jx - h * 0.3;
      if (front) jar();
      const look = near ? gaze(s, S.x, y - h * 0.85, 200) : S.mode === "glad" ? [0.6, 0.5] : gaze(s, S.x, y - h * 0.85) || [0.5, 0.4];
      const pose = S.mode === "glad" ? (age < 1.1 ? R.BB_POSE.belly : R.BB_POSE.peace) : S.block > 0.02 ? armMix(R.BB_POSE.rest, STOP, S.block) : near ? R.BB_POSE.rest : R.BB_POSE.mug;
      R.barbarossaDraw(g, { x: S.x, y, h, t: s.reduce ? 0 : t, seed: 9, yaw: moving ? Math.sign(d) * 0.75 : S.mode === "glad" ? 0.15 : 0.3 - 0.3 * S.block, pose,
        eyes: { look }, mouth: { shape: S.mode === "glad" ? "grin" : near ? (S.seen < 0.5 ? "o" : "line") : "smile" }, blink: 0,
        sy: 1 + laugh * 0.035 * Math.sin(age * 22), lean: moving ? Math.sin(S.ph * Math.PI * 2) * 0.05 : 0, walk: moving ? { ph: S.ph } : undefined });
      if (!front) jar();
      s.wrap.dataset.mode = S.mode === "glad" ? "glad" : near ? "guard" : "stand";
    },
  };
}

// TV GURL has every episode on. Tap and she flips the channel. s.data is a list of pictures; she says which one is on.
export function tvgurl(R) {
  const S = { x: null, ch: -1, t0: -99, ph: 0, pics: [] };
  const flip = (s) => { if (!s.data?.length) return; S.ch = (S.ch + 1) % s.data.length; S.t0 = s.t; if (!S.pics[S.ch]) { const im = new Image(); im.src = s.data[S.ch]; S.pics[S.ch] = im; } s.emit(S.ch); };
  return {
    poke: flip,
    frame(g, s) {
      const { t, P, dt } = s, h = Math.min(s.H * 0.86, s.W * 0.98), y = s.H - 5, edge = h * 0.62, far = h * 0.8;
      if (S.x == null) S.x = clamp(s.W * 0.46, edge, Math.max(edge, s.W - far));
      const here = P.x != null && P.y > -30 && P.y < s.H + 30, d = here && t - S.t0 > 1.5 ? P.x - S.x : 0;
      const go = Math.abs(d) > h * 0.5 && !s.reduce ? Math.sign(d) * h * 0.55 * dt : 0;
      S.x = clamp(S.x + go, edge, Math.max(edge, s.W - far)); S.ph += Math.abs(go) / (h * 0.34);
      const age = t - S.t0, snow = age < 0.34, jolt = age < 0.5 ? Math.exp(-age * 9) * Math.sin(age * 34) : 0, im = S.pics[S.ch];
      const picture = (q, x0, y0, w, hh) => {
        if (snow || (S.ch >= 0 && !im?.complete)) { for (let i = 0; i < 90; i++) { q.fillStyle = ["#fff", "#211e24", "#9FAFB4", "#F4ADBA"][Math.floor(rnd(i + Math.floor(t * 24) * 91) * 4)]; q.fillRect(x0 + (i % 10) * w / 10, y0 + Math.floor(i / 10) * hh / 9, w / 10 + 1, hh / 9 + 1); } return; }
        const k = Math.max(w / im.naturalWidth, hh / im.naturalHeight), W = im.naturalWidth * k, H = im.naturalHeight * k; q.drawImage(im, x0 + (w - W) / 2, y0 + (hh - H) / 2, W, H);
        q.fillStyle = "rgba(255,255,255,.13)"; q.fillRect(x0, y0 + ((t * 0.3) % 1.2 - 0.1) * hh, w, hh * 0.07);
      };
      const ok = snow || (im && (!im.complete || im.naturalWidth));
      R.tvDraw(g, { x: S.x, y, h, t: s.reduce ? 0 : t, seed: 2, flip: go > 0 ? -1 : 1, walk: go ? { ph: S.ph, amt: 1 } : null, lean: jolt * 0.05, sy: 1 + jolt * 0.06,
        screen: S.ch >= 0 && ok ? picture : { mode: "face", expr: "smile", look: gaze(s, S.x, y - h * 0.5) || [0, 0] }, buttons: (i) => age < 0.4 && i === S.ch % 4 });
      s.wrap.dataset.mode = go ? "walk" : snow ? "snow" : "on";
    },
  };
}

// SMITE FORCE have the good seats. They're watching. Make a fuss behind them and they turn round.
export function smite(R) {
  const row = [["bronconiusDraw", 1.12, 0.06], ["roseDraw", 1, 0], ["gilDraw", 0.86, 0.12]], S = { look: [0, 0, 0], until: [-9, -9, -9], shh: -9, last: -9 };
  const shush = (s, i) => { S.until[i] = s.t + 1.8; S.shh = s.t; S.who = i; };
  return {
    poke(s, p) { const i = p && S.x0 ? clamp(Math.round((p.x - S.x0) / S.gap), 0, 2) : 1; shush(s, i); setTimeout(() => { S.until = S.until.map(() => performance.now() / 1000 + 1.5); }, 420); },
    frame(g, s) {
      const { t, P } = s, wide = s.W > 760, H = Math.min(s.H, wide ? 300 : 200), top = s.H - H, gap = Math.min(H * 0.92, s.W / 3.2), x0 = s.W * (wide ? 0.7 : 0.5) - gap, seat = H * 0.36;
      S.x0 = x0; S.gap = gap;
      if (P.v > 1500 && P.y > -20 && P.y < s.H + 20 && t - S.last > 3.2) { S.last = t; shush(s, clamp(Math.round((P.x - x0) / gap), 0, 2)); }
      row.forEach(([rig, k, up], i) => {
        const on = t < S.until[i]; S.look[i] += ((on ? 1 : 0) - S.look[i]) * (s.reduce ? 1 : 0.24);
        const x = x0 + i * gap, h = gap * 1.42 * k, yaw = Math.PI * (1 - S.look[i]) * (i === 2 ? -1 : 1) + 0.1 * S.look[i], laugh = Math.sin(t * 1.1 + i * 2) > 0.93 ? Math.sin(t * 20) * 0.012 : 0;
        const y = s.H - seat * 0.55 + h * (0.52 - up), C = { x, y, h, t: s.reduce ? 0 : t, seed: 6 + i, yaw, sy: 1 + laugh, lean: 0.02 * Math.sin(t * 0.7 + i) };
        if (i === 0) Object.assign(C, { brows: 1, mouth: "line", look: [0, 0.1] });
        if (i === 1) Object.assign(C, { mouth: "line", lick: on ? ease(Math.sin(clamp((S.until[1] - t) / 1.4, 0, 1) * Math.PI)) : 0 });
        if (i === 2) Object.assign(C, { pose: "clutch", worry: 1 });
        R[rig](g, C);
      });
      // the seats, over their backs
      g.lineJoin = "round"; g.strokeStyle = "#000"; g.lineWidth = Math.max(2.4, H * 0.016);
      for (let i = -Math.ceil(x0 / gap) - 1; x0 + i * gap < s.W + gap; i++) { const x = x0 + i * gap, w = gap * 0.9; g.fillStyle = i >= 0 && i < 3 ? "#8f2f45" : "#6d2436"; const q = new Path2D(); q.moveTo(x - w / 2, s.H + 8); q.lineTo(x - w / 2, s.H - seat * 0.72); q.quadraticCurveTo(x - w / 2, s.H - seat, x - w * 0.34, s.H - seat); q.lineTo(x + w * 0.34, s.H - seat); q.quadraticCurveTo(x + w / 2, s.H - seat, x + w / 2, s.H - seat * 0.72); q.lineTo(x + w / 2, s.H + 8); q.closePath(); g.fill(q); g.stroke(q); }
      const a = t - S.shh; if (a < 1.7) { const x = x0 + S.who * gap; g.globalAlpha = 1 - ease((a - 1.3) / 0.4); c7UText(g, "SHHH", clamp(x + gap * 0.5, 70, s.W - 70), top + H * 0.24 - 6 * Math.sin(Math.min(1, a * 4) * Math.PI), H * 0.15, { align: "center", col: "#FFEDED", t, seed: 5 }); g.globalAlpha = 1; }
      s.wrap.dataset.mode = S.look.some(k => k > 0.5) ? "shh" : "watching";
    },
  };
}

// THE HOLOGRAMS from the game. s.data is a list of commanders; a tap folds one up and calls the next.
export function hologram(R) {
  const S = { i: 0, t0: null, swap: null };
  return {
    poke(s) { if (S.swap == null) S.swap = s.t; },
    frame(g, s) {
      const { t, P } = s, n = s.data?.length || 1, h = Math.min(s.H * 0.68, s.W * 0.72), x = s.W / 2, y = s.H * 0.86;
      if (S.t0 == null) S.t0 = t;
      if (S.swap != null && t - S.swap > 0.35) { S.swap = null; S.i = (S.i + 1) % n; S.t0 = t; s.emit(S.i); }
      const on = s.reduce ? 1 : clamp((t - S.t0) / 0.9, 0, 1), blip = S.swap != null ? clamp((t - S.swap) / 0.35, 0, 1) : 0, d = P.x == null ? 0 : clamp((P.x - x) / 300, -0.8, 0.8);
      g.save(); g.translate(x, y + 6); g.scale(1, 0.24); for (const [r, a] of [[0.44, 0.9], [0.36, 0.45], [0.26, 0.7]]) { g.beginPath(); g.arc(0, 0, h * r * (1 + 0.012 * Math.sin(t * 3 + r * 9)), 0, 7); g.strokeStyle = `rgba(102,240,255,${a})`; g.lineWidth = 3; g.stroke(); } g.restore();
      const beam = g.createLinearGradient(0, y, 0, y - h); beam.addColorStop(0, "rgba(16,166,184,.42)"); beam.addColorStop(1, "rgba(16,166,184,0)"); g.fillStyle = beam; g.beginPath(); g.moveTo(x - h * 0.26, y + 5); g.lineTo(x + h * 0.26, y + 5); g.lineTo(x + h * 0.52, y - h); g.lineTo(x - h * 0.52, y - h); g.fill();
      if (blip < 1) R.holoDraw(g, { x, y, h, who: s.data?.[S.i] || "barbarossa", t: s.reduce ? 1 : t, yaw: d, gaze: [d, P.y == null ? 0 : clamp((P.y - s.H * 0.3) / 400, -0.5, 0.5)], hover: s.reduce ? 0 : 0.7, on, blip, glitch: P.v > 1800 ? 0.7 : 0, lw: 0.9 });
      s.wrap.dataset.mode = S.swap != null ? "out" : on < 1 ? "in" : "on"; s.wrap.dataset.who = s.data?.[S.i];
    },
  };
}

// DRAW THEM: a character is a few hundred marks. Slide along and watch them go down, one at a time, in the order the pen makes them.
export function marks(R) {
  const who = [["Fianna", (g, C) => R.fiannaDraw(g, { ...C, pose: "hips", expr: "smirk", fhat: true, yaw: 0.3 }), 0.74], ["Barbarossa", (g, C) => R.barbarossaDraw(g, { ...C, pose: "peace", yaw: 0.25, eyes: {}, mouth: { shape: "grin" } }), 0.94], ["Tortimer", (g, C) => R.tortimerDraw(g, { ...C, pose: "read", yaw: 0.35, eyes: { look: [-0.2, 0.5] }, mouth: "line" }), 0.92], ["Otis", (g, C) => R.otisDraw(g, { ...C, yaw: 0.6, wag: 0 }), 0.72]];
  const S = { i: 0, k: 0, total: [], t0: null, own: 0 };
  return {
    poke(s) { if (s.P.dragged > 8) return; S.i = (S.i + 1) % who.length; S.t0 = s.t; S.own = 0; },
    frame(g, s) {
      const { t, P } = s, [name, draw, size] = who[S.i], h = s.H * size, C = { x: s.W / 2, y: s.H - 26, h, t: 1.05, seed: 4 };
      if (S.t0 == null) S.t0 = t;
      const count = (limit) => {
        let n = 0; const cls = Object.getPrototypeOf(g), last = [];
        for (const op of ["fill", "stroke"]) g[op] = function (...a) { n++; if (n <= limit) { cls[op].apply(g, a); if (n === limit && limit < (S.total[S.i] || 0)) { last.push(1); g.save(); g.strokeStyle = "#EB6D83"; g.lineWidth = Math.max(3, g.lineWidth * 0.5); g.globalAlpha = 0.9; a[0] instanceof Path2D ? cls.stroke.call(g, a[0]) : cls.stroke.call(g); g.restore(); } } };
        try { draw(g, C); } finally { delete g.fill; delete g.stroke; }
        return n;
      };
      if (!S.total[S.i]) S.total[S.i] = count(0);
      const N = S.total[S.i], over = P.x != null && P.x > 0 && P.x < s.W && P.y > 0 && P.y < s.H;
      if (over && P.v > 0) S.own = t;
      const age = t - S.t0;
      if (s.reduce) S.k = 1; else if (t - S.own < 4 && over) S.k += (clamp((P.x - s.W * 0.08) / (s.W * 0.84), 0, 1) - S.k) * 0.35; else S.k = clamp(age / 7 > 1.6 ? (S.t0 = t, 0) : age / 7, 0, 1);
      const n = Math.round(S.k * N); count(n);
      g.fillStyle = "#211e24"; g.fillRect(s.W * 0.08, s.H - 10, s.W * 0.84, 2.5); g.fillStyle = "#EB6D83"; g.beginPath(); g.arc(s.W * (0.08 + 0.84 * S.k), s.H - 9, 8, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = "#211e24"; g.stroke();
      if (S.said !== `${S.i}:${n}`) { S.said = `${S.i}:${n}`; s.emit({ name, n, total: N }); }
      s.wrap.dataset.mode = name;
    },
  };
}

// THE FHAT reads along. It walks as far as you've read, grumbling, and hops when you bother it. s.data.at is 0 to 1.
export function fhat(R) {
  const S = { at: 0, ph: 0, dir: 1, hop: -9, still: 0 };
  return {
    poke(s) { S.hop = s.t; },
    frame(g, s) {
      const to = s.data?.at || 0, d = to - S.at, a = s.t - S.hop, k = a < 0.6 ? Math.sin(Math.PI * a / 0.6) : 0; S.at = to;
      const go = Math.abs(d) > 0.0004; if (go) { S.dir = Math.sign(d); S.ph += Math.min(0.08, Math.abs(d) * 26); S.still = s.t; }
      const walking = s.t - S.still < 0.2 && !s.reduce;
      R.fhatDraw(g, { x: s.W / 2, y: s.H - 5, h: s.H * 0.72, t: s.reduce ? 0 : s.t, seed: 3, yaw: walking ? S.dir * 0.85 : 0.2, walk: walking ? { ph: S.ph, stride: 0.4 } : null, hop: k * 1.1, squash: a > 0.55 && a < 0.75 ? -0.14 : 0, eyes: { look: gaze(s, s.W / 2, s.H / 2) || [0, 0] } });
      s.wrap.dataset.mode = walking ? "walk" : k ? "hop" : "stand";
    },
  };
}

// THE TURNTABLE: an animator's turnaround sheet you can spin. Drag to turn them, tap for the next one along.
export function turntable(R) {
  const eyes = (s, x, y) => ({ look: gaze(s, x, y) || [0, 0] });
  const CAST = [
    ["Mook", 0.8, (g, C) => R.mookDraw(g, { ...C, ...R.mmoMookIdle(C.t, { h: C.h }), pose: "rest" })], ["Mush", 0.52, (g, C) => R.mushDraw(g, C)],
    ["Finley", 0.86, (g, C) => R.finleyDraw(g, { ...C, pose: "rest", colours: "aug" })], ["Puff", 0.5, (g, C) => R.puffDraw(g, C)],
    ["Fianna and the Fhat", 0.72, (g, C) => R.fiannaDraw(g, { ...C, pose: "hips", expr: "cool", fhat: true })], ["Tortimer", 0.92, (g, C) => R.tortimerDraw(g, { ...C, pose: "cane", eyes: {}, mouth: "smile" })],
    ["Leo", 0.88, (g, C) => R.leoDraw(g, { ...C, pose: "stand", arms: R.LEO_ARMS.rest, mouth: "smile" })], ["Barbarossa", 0.95, (g, C) => R.barbarossaDraw(g, { ...C, pose: "mug", eyes: {}, mouth: { shape: "smile" } })], ["Otis", 0.62, (g, C) => R.otisDraw(g, { ...C, wag: 1 })],
    ["Bronconius", 0.86, (g, C) => R.bronconiusDraw(g, { ...C })], ["Rose", 0.8, (g, C) => R.roseDraw(g, { ...C, mouth: "smile" })], ["Gil", 0.62, (g, C) => R.gilDraw(g, { ...C })],
  ];
  const S = { i: 0, yaw: -0.35, v: 0, t0: -9, held: false, spun: 0 };
  return {
    poke(s) { if (s.P.dragged > 8) return; S.i = (S.i + 1) % CAST.length; S.t0 = s.t; s.emit(CAST[S.i][0]); },
    frame(g, s) {
      const { t, P, dt } = s, [, size, draw] = CAST[S.i], x = s.W / 2, y = s.H * 0.875, h = Math.min(s.H * 0.8, s.W * 1.05) * size, age = t - S.t0;
      if (P.down) { const v = clamp(P.vx / (s.W * 0.28), -14, 14); S.v = P.v ? v : S.v * 0.5; S.held = true; S.spun = t; }
      else { S.v *= Math.exp(-dt * 0.9); if (!s.reduce && t - S.spun > 3) S.v += (0.45 - S.v) * dt; }
      S.yaw += S.v * dt; const yaw = Math.atan2(Math.sin(S.yaw), Math.cos(S.yaw));
      const rx = Math.min(s.W * 0.42, s.H * 0.5), ry = rx * 0.2;
      g.lineWidth = 3; g.strokeStyle = "#211e24"; g.fillStyle = "#6092DB"; g.beginPath(); g.ellipse(x, y + 12, rx, ry, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#FFF03C"; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); g.stroke();
      for (let i = 0; i < 8; i++) { const a = -S.yaw + i * Math.PI / 4 + Math.PI / 2, c = Math.cos(a), n = Math.sin(a), q = i ? 0.86 : 0.74; g.lineWidth = i ? 2.5 : 5; g.beginPath(); g.moveTo(x + c * rx * q, y + n * ry * q); g.lineTo(x + c * rx * 0.97, y + n * ry * 0.97); g.stroke(); }
      const pop = age < 0.5 ? Math.exp(-age * 8) * Math.cos(age * 26) : 0, dizzy = clamp(Math.abs(S.v) / 9, 0, 1);
      draw(g, { x, y: y + 2, h, t: s.reduce ? 0 : t, seed: 4, yaw, eyes: Math.cos(yaw) > 0.2 ? { ...eyes(s, x, y - h * 0.8), lid: dizzy * 0.5 } : {}, sy: 1 - 0.16 * pop, sx: 1 + 0.1 * pop });
      s.wrap.dataset.mode = CAST[S.i][0]; s.wrap.dataset.yaw = yaw.toFixed(2);
    },
  };
}

// FIVE WAYS TO DRAW HIM: one walk, five looks. A tap redraws Mook in the next one.
export function looks(R) {
  const LOOKS = [
    ["Marker", "#FFEDED"], ["Blueprint", "#23488f"], ["Neon", "#120f1f"], ["Cut paper", "#d9a066"], ["Little squares", "#F6E7C8"],
  ];
  const S = { i: 0, t0: -9, d: 0, tiny: null }, GLOW = ["#ff5d8f", "#4fd8ff", "#fff03c", "#7dffb2"];
  return {
    poke(s) { S.i = (S.i + 1) % LOOKS.length; S.t0 = s.t; s.emit(LOOKS[S.i][0]); },
    frame(g, s) {
      const { t, dt } = s, [name, bg] = LOOKS[S.i], h = Math.min(s.H * 0.8, s.W * 0.95), x = s.W / 2, y = s.H - s.H * 0.09, u = clamp((t - S.t0) / 0.45, 0, 1), was = LOOKS[(S.i + LOOKS.length - 1) % LOOKS.length][1];
      S.d += s.reduce ? 0 : h * 0.42 * dt;
      g.fillStyle = S.t0 < 0 || u >= 1 ? bg : was; g.fillRect(0, 0, s.W, s.H);
      if (u < 1) { g.fillStyle = bg; g.beginPath(); g.arc(x, y - h * 0.4, ease(u) * Math.hypot(s.W, s.H), 0, 7); g.fill(); }
      if (name === "Blueprint") { g.strokeStyle = "rgba(255,255,255,.17)"; g.lineWidth = 1; g.beginPath(); for (let q = 20; q < s.W; q += 28) { g.moveTo(q, 0); g.lineTo(q, s.H); } for (let q = 12; q < s.H; q += 28) { g.moveTo(0, q); g.lineTo(s.W, q); } g.stroke(); }
      const w = R.mmoMookWalk(S.d, { h }), C = { ...w, x, y, h, t: s.reduce ? 0 : t, seed: 1, yaw: 0.72, hose: 1.6, noodle: 0.6 };
      const cls = Object.getPrototypeOf(g), patch = (o) => { let n = 0; for (const op of ["fill", "stroke"]) g[op] = function (...a) { n++; g.save(); if (o[op](n) !== false) cls[op].apply(g, a); g.restore(); }; try { R.mookDraw(g, C); } finally { delete g.fill; delete g.stroke; } };
      const cut = () => { g.shadowColor = "rgba(60,30,10,.5)"; g.shadowBlur = 5; g.shadowOffsetX = 5; g.shadowOffsetY = 7; };
      if (name === "Marker") R.mookDraw(g, C);
      else if (name === "Blueprint") patch({ fill: () => { g.fillStyle = "#23488f"; }, stroke: () => { if (!inky(g.strokeStyle)) g.strokeStyle = "#23488f"; else { if (g.lineWidth < h * 0.02) g.lineWidth *= 0.62; g.strokeStyle = "#eaf4ff"; } } });
      else if (name === "Neon") patch({ fill: () => { g.fillStyle = "#120f1f"; }, stroke: (n) => { if (!inky(g.strokeStyle)) { g.strokeStyle = "#120f1f"; return; } g.strokeStyle = GLOW[Math.floor(n / 7) % 4]; g.shadowColor = g.strokeStyle; g.shadowBlur = 16; if (g.lineWidth < h * 0.02) g.lineWidth *= 0.7; } });
      else if (name === "Cut paper") patch({ fill: cut, stroke: () => inky(g.strokeStyle) ? false : cut() });
      else {
        const q = Math.max(6, Math.round(h / 44)), W = Math.ceil(s.W / q), H = Math.ceil(s.H / q); if (!S.tiny) S.tiny = document.createElement("canvas");
        if (S.tiny.width !== W || S.tiny.height !== H) { S.tiny.width = W; S.tiny.height = H; }
        const k = S.tiny.getContext("2d", { willReadFrequently: true }); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, W, H); k.scale(1 / q, 1 / q); R.mookDraw(k, { ...C, lw: 1.5, wob: 0 });
        const px = k.getImageData(0, 0, W, H).data;
        for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const o = (j * W + i) * 4; if (px[o + 3] < 110) continue; const r = rnd(i * 7.3 + j * 31.7); g.fillStyle = `rgb(${px[o]},${px[o + 1]},${px[o + 2]})`; g.fillRect(i * q + r * 1.6, j * q + (1 - r) * 1.6, q - 1.8, q - 1.8); }
      }
      s.wrap.dataset.mode = name;
    },
  };
}

// OTIS is out looking for the page you wanted. He comes when you call.
export function otis(R) {
  const S = { x: null, dir: 1, ph: 0, to: null, zoom: -9, wait: 0 };
  return {
    poke(s, p) { S.to = p ? p.x : s.W * rnd(s.t); S.zoom = s.t; },
    frame(g, s) {
      const { t, dt } = s, h = Math.min(s.H * 0.72, s.W * 0.5), y = s.H - 6, edge = h * 0.7;
      if (S.x == null) { S.x = s.W * 0.3; S.wait = t + 1.2; }
      if (S.to == null && t > S.wait) S.to = edge + rnd(Math.floor(t * 3)) * (s.W - edge * 2);
      const fast = t - S.zoom < 2.5, d = S.to == null ? 0 : clamp(S.to, edge, s.W - edge) - S.x, go = s.reduce ? 0 : clamp(d, -h * dt * (fast ? 2.6 : 0.6), h * dt * (fast ? 2.6 : 0.6));
      if (S.to != null && Math.abs(d) < 3) { S.to = null; S.wait = t + 1.6 + rnd(t) * 2; }
      if (go) { S.dir = Math.sign(go); S.ph += Math.abs(go) / (h * 0.42); }
      S.x += go; const hop = go ? Math.abs(Math.sin(S.ph * Math.PI)) : 0;
      R.otisDraw(g, { x: S.x, y: y - hop * h * 0.09, h, t: s.reduce ? 0 : t, seed: 2, yaw: go ? S.dir * 1.05 : 0.35 * S.dir, wag: fast ? 2.4 : 1, lean: go ? Math.cos(S.ph * Math.PI * 2) * 0.05 : 0, screen: { expr: fast ? "happy" : go ? "smile" : "wide" }, zoom: fast ? 1 : 0 });
      s.wrap.dataset.mode = go ? (fast ? "zoom" : "trot") : "sniff";
    },
  };
}
