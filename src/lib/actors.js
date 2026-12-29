// Who lives on the home page, and what each of them is like. Every drawing is the show's own rig and every step, hop and
// kickflip is the show's own motion (public/mush/cast.js). This file only decides what they do next.
// Each actor: (R) => ({ frame(g, s), poke(s, p) }). s = the stage: { W, H, t, dt, reduce, P: the pointer }.
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const mix = (a, b, k) => a + (b - a) * k;

// PUFF is shy. He sneaks up while you hold still, freezes when you move, and bolts if you come close.
export function puff(R) {
  const S = { x: null, mode: "idle", t0: 0, dir: -1, walked: 0, yaw: -0.4, plan: null };
  const go = (mode, t, more) => Object.assign(S, { mode, t0: t }, more);
  const bolt = (s, dir, h) => {
    const room = dir > 0 ? s.W - h * 0.6 - S.x : S.x - h * 0.6;
    if (room < h * 0.5) return go("shy", s.t);
    const len = 0.85, n = Math.max(1, Math.min(Math.round(Math.min(room, s.W * 0.4) / (len * h)), Math.floor(room / (len * h)) || 1));
    go("bolt", s.t, { dir, plan: { t0: s.t, x0: S.x, dir, h, rate: 2.3, len: Math.min(len, room / h), hopH: 0.2, n } });
  };
  const size = (s) => s.H * 0.7;
  return {
    poke(s, p) {
      const h = size(s);
      if (S.mode === "jump") return;
      if (!p || Math.abs(p.x - S.x) < h * 0.6) go("jump", s.t, { dir: S.x > s.W / 2 ? -1 : 1 });
      else go("sneak", s.t, { dir: Math.sign(p.x - S.x) });
    },
    frame(g, s) {
      const { t, P } = s, h = size(s), y = s.H - 3, C = { h, t, seed: 4, y }, age = t - S.t0;
      if (S.x == null) S.x = s.W * 0.72;
      S.x = clamp(S.x, h * 0.5, Math.max(h * 0.5, s.W - h * 0.5));
      const d = P.x == null ? 0 : P.x - S.x, side = Math.sign(d) || 1;
      const around = P.x != null && P.y > -h * 2 && P.y < s.H + h * 2.5;
      const close = around && Math.abs(d) < h * 1.1 && P.y < s.H + h * 0.4, moving = P.v > 90;
      const look = around ? [clamp(d / 260, -0.45, 0.45), clamp((P.y - (y - h * 0.6)) / 260, -0.55, 0.5)] : undefined;
      let yaw = around ? side * 0.45 : -0.4;
      if (s.reduce) { Object.assign(C, R.mmoPuffIdle(0, {})); }
      else if (S.mode === "idle") {
        Object.assign(C, R.mmoPuffIdle(t, {})); if (look) C.look = look;
        if (close && moving) bolt(s, -side, h);
        else if (around && !moving && t - P.t > 0.8 && age > 1 && Math.abs(d) > h * 0.8 && P.x > 0 && P.x < s.W) go("sneak", t, { dir: side });
      } else if (S.mode === "sneak") {
        const step = h * 0.62 * s.dt; S.walked += step; S.x += S.dir * step; yaw = S.dir * 1.15;
        const w = R.mmoPuffWalk(S.walked, { h });
        Object.assign(C, { pose: w.pose, feet: w.feet, lift: w.lift, sy: w.sy, sx: w.sx, lean: S.dir * w.lean, bowWilt: w.bowWilt, tilt: w.tilt, look: [S.dir * 0.4, -0.1] });
        if (moving && age > 0.3) go("caught", t, { pose: C });
        else if (Math.abs(d) < h * 0.7 || Math.sign(d) !== S.dir) go("idle", t);
      } else if (S.mode === "caught") { // one leg still up: he was never moving
        const q = S.pose; yaw = S.dir * 0.7;
        Object.assign(C, { pose: q.pose, feet: q.feet, lift: q.lift, lean: q.lean, look: [age < 0.5 ? 0 : -S.dir * 0.4, -0.6], mouth: "o" });
        if (close && moving && age > 0.15) bolt(s, -side, h);
        else if (age > 1.1 && !moving) go(Math.abs(d) > h ? "sneak" : "idle", t, { dir: side });
      } else if (S.mode === "bolt") {
        const m = R.mmoPuffHop(t, S.plan); S.x = m.x; yaw = S.dir * 1.1;
        Object.assign(C, { pose: m.pose, ph: m.ph, hopH: m.hopH, lean: m.lean });
        if (m.n >= S.plan.n) { S.x = clamp(S.x, h * 0.5, s.W - h * 0.5); go(S.x < h * 0.9 || S.x > s.W - h * 0.9 ? "shy" : "idle", t); }
      } else if (S.mode === "shy") { // nowhere left to run
        Object.assign(C, { pose: "droop", droop: ease(age / 0.25) * (1 - ease((age - 1.6) / 0.3)), lid: 0.35 });
        if (age > 2) go("idle", t);
      } else if (S.mode === "jump") {
        const k = age / 0.75; Object.assign(C, { pose: "hop", ph: clamp(k, 0, 0.999), hopH: 0.24 });
        yaw = S.yaw = S.dir * 0.6 + S.dir * Math.PI * 2 * ease((k - 0.26) / 0.48);
        if (k >= 1) { S.yaw = S.dir * 0.6; bolt(s, S.dir, h); }
      }
      if (S.mode !== "jump") S.yaw += (yaw - S.yaw) * 0.3;
      C.x = S.x; C.yaw = S.yaw;
      s.wrap.dataset.mode = S.mode; s.wrap.dataset.x = Math.round(S.x);
      R.puffDraw(g, C);
    },
  };
}

// FINLEY is easy-going. Her hair and her skirt catch the wind when you sweep past, and she waves back.
export function finley(R) {
  const S = { hx: 0, hv: 0, yaw: -0.3, wave: -9, look: [0, 0], gust: 0 };
  return {
    poke(s) { S.wave = s.t; },
    frame(g, s) {
      const { t, P, dt } = s, h = s.H * 0.9, x = s.W / 2, y = s.H - 6;
      const near = P.x != null && P.y > -60 && P.y < s.H + 60 && P.x > -140 && P.x < s.W + 140;
      const wind = near ? clamp(P.vx / 1500, -1, 1) : 0;
      S.gust = Math.max(Math.abs(wind), S.gust - dt * 0.9);
      S.hv += ((wind * 1.1 - S.hx) * 60 - S.hv * 6) * dt; S.hx = clamp(S.hx + S.hv * dt, -0.9, 0.9);
      const d = P.x == null ? -0.4 : clamp((P.x - x) / 420, -1, 1);
      S.yaw += (d * 0.75 - S.yaw) * 0.07;
      const I = R.mmoFinleyIdle(s.reduce ? 0 : t, {}), a = t - S.wave, k = ease(a / 0.25) * (1 - ease((a - 1.7) / 0.35));
      const wave = { R: [0.62 + 0.16 * Math.sin(a * 13), -0.66, 0.22, { spread: 1.4 }], L: R.FN_POSE.rest.L };
      const side = Math.cos(S.yaw);
      R.finleyDraw(g, { ...I, x, y, h, t: s.reduce ? 0 : t, seed: 1, yaw: S.yaw, pose: k > 0.001 ? R.fnPoseMix("rest", wave, k) : "rest",
        eyes: { look: P.x == null ? I.eyes.look : [clamp(d * 1.2, -0.8, 0.8), clamp((P.y - s.H * 0.25) / 400, -0.5, 0.6)], lid: S.gust > 0.5 ? 0.35 : 0, wide: k * 0.6 },
        mouth: { shape: S.gust > 0.6 ? "o" : "smile", open: 0.4 }, headTurn: I.headTurn + d * 0.2,
        hair: { lag: [I.hair.lag[0] + S.hx * side, I.hair.lag[1] - 0.12 * Math.abs(S.hx), 0], spin: I.hair.spin + S.hx * 0.35, lift: Math.abs(S.hx) * 0.4 },
        skirt: { lag: [S.hx * 0.05 * side, 0] } });
      s.wrap.dataset.mode = k > 0.5 ? "wave" : S.gust > 0.3 ? "wind" : "idle";
    },
  };
}

// LEO sleeps on one leg with his eyes open, the way storks do. One poke and he wobbles. Two and he's up.
export function leo(R) {
  const S = { mode: "sleep", t0: -99, a: 0, v: 0, pokes: [], arms: R.LEO_ARMS.limp };
  const toArms = (name, k) => {
    const T = R.LEO_ARMS[name], f = (s) => [0, 1, 2].map(i => mix(S.arms[s][i], T[s][i], k)).concat(T[s][3]);
    S.arms = { R: f("R"), L: f("L") }; return S.arms;
  };
  return {
    poke(s, p) {
      const dir = p && p.x < s.W / 2 ? 1 : -1;
      S.pokes = S.pokes.filter(q => s.t - q < 4).concat(s.t);
      S.v += dir * 1.5;
      if (S.mode === "sleep" && S.pokes.length > 1) { S.mode = "up"; S.t0 = s.t; S.v = dir * 0.9; }
      else if (S.mode === "up" && s.t - S.t0 > 0.8) S.t0 = s.t - 0.8;
    },
    frame(g, s) {
      const { P, dt } = s, t = s.reduce ? 1 : s.t, h = s.H * 0.92, x = s.W / 2, y = s.H - 8, age = s.t - S.t0;
      S.v += (-S.a * 26 - S.v * 2.4) * dt; S.a = clamp(S.a + S.v * dt, -0.24, 0.24);
      const C = { x: 0, y: 0, h, t, seed: 6, yaw: 0, apron: undefined };
      const d = P.x == null ? 0 : clamp((P.x - x) / 400, -1, 1), look = [d * 0.12, P.y == null ? -0.06 : clamp((P.y - s.H * 0.35) / 2600, -0.12, 0.12)];
      if (S.mode === "sleep" || s.reduce) {
        const b = 0.5 - 0.5 * Math.cos(t * 2 * Math.PI / 4.2);
        Object.assign(C, { pose: "sleep", arms: toArms("limp", 0.12), breath: b, mouth: { shape: "o", open: 0.25 + 0.6 * b } });
      } else {
        const up = Math.exp(-age * 6) * Math.cos(age * 20);
        Object.assign(C, { pose: "stand", sy: 1 + 0.07 * up * (age < 1 ? 1 : 0), yaw: d * 0.45, look });
        if (age < 0.8) { C.arms = toArms("shrug", 0.45); C.mouth = { shape: "o", open: 0.9 }; }
        else if (age < 3.4) { C.arms = toArms("wave", 0.3); C.arms = { R: C.arms.R, L: [C.arms.L[0] + 0.16 * Math.sin(age * 9), C.arms.L[1], C.arms.L[2], C.arms.L[3]] }; C.mouth = { shape: "grin", open: 0.5 }; }
        else if (age < 5.6) { C.arms = toArms("rest", 0.2); C.mouth = "smile"; }
        else if (age < 7) { C.arms = toArms("yawn", 0.18); C.mouth = { shape: "open", open: 0.9 * Math.sin(Math.PI * clamp((age - 5.6) / 1.4, 0, 1)) }; C.lid = 0.4; }
        else { S.mode = "sleep"; S.pokes = []; C.pose = "sleep"; C.arms = toArms("limp", 0.1); C.mouth = "o"; }
      }
      g.save(); g.translate(x, y); g.rotate(S.a); R.leoDraw(g, C); g.restore();
      s.wrap.dataset.mode = S.mode;
    },
  };
}

// MOOK skates past the bottom of the page. Tap and he does a kickflip.
export function mook(R) {
  let run = null, asked = false, shown = "ride";
  const PUSH = 0.78, FLIP = 1.36, GAP = 1.75;
  const start = (s, dir, h) => { run = { t0: s.t, x0: dir > 0 ? -h * 0.5 : s.W + h * 0.5, dir, h, script: Array.from({ length: 14 }, (_, i) => ["push", 0.5 + i * GAP]) }; };
  const flip = (s) => {
    const tau = s.t - run.t0;
    if (run.script.some(([m, a]) => m === "flip" && tau < a + FLIP)) return;
    const busy = run.script.find(([m, a]) => m === "push" && tau >= a - 0.05 && tau < a + PUSH), at = busy ? busy[1] + PUSH : tau + 0.02;
    run.script = run.script.filter(([, a]) => a < at).concat([["flip", at]], Array.from({ length: 10 }, (_, i) => ["push", at + FLIP + 0.25 + i * GAP]));
  };
  return {
    poke() { asked = true; },
    frame(g, s) {
      const h = Math.min(s.H * 0.56, 230), y = s.H - 12;
      if (s.reduce) { R.mmoSkateDraw(g, R.mmoMookSkate(0.6, { h, x0: s.W * 0.6, y, vb: 0 })); return; }
      if (!run || run.h !== h) { const first = !run; start(s, run ? run.dir : 1, h); if (first) run.x0 = s.W * 0.12; }
      if (asked) { asked = false; flip(s); }
      const m = R.mmoMookSkate(s.t, { ...run, y, toon: true });
      if (run.dir > 0 ? m.x > s.W + h * 0.6 : m.x < -h * 0.6) { start(s, -run.dir, h); return; }
      R.mmoSkateDraw(g, m);
      shown = m.move; s.wrap.dataset.mode = shown; s.wrap.dataset.x = Math.round(m.x);
    },
  };
}
