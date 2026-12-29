import { useEffect, useRef, useState } from "react";
import { calm } from "../lib/cast";

const hash = (a, b, c) => { let n = Math.imul(a, 73856093) ^ Math.imul(b, 19349663) ^ Math.imul(c, 83492791); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n ^= n >>> 16; return (n >>> 0) / 4294967296; };
const GROW = 0.34; // seconds for one square to turn over

// One big painting. Rub it and the next one comes through in squares, big ones and little ones, the way Mook paints them.
// Tap it and the whole picture turns over from where you touched. Left alone, a patch turns by itself now and then.
export default function RubPainting({ paintings, onShow }) {
  const canvasRef = useRef(null), nextRef = useRef(null), at = useRef(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current, g = canvas.getContext("2d");
    if (!g) return;
    const still = calm(), now = () => performance.now() / 1000, pictures = new Map();
    let W = 0, H = 0, base = null, over = null, cells = [], live = [], left = 0, raf = 0, near = false, visible = false, dead = false, last = null, idle = now(), finishing = false, dirty = true;

    const load = (i) => {
      const p = paintings[i % paintings.length], src = window.innerWidth > 760 ? p.big : p.src;
      if (!pictures.has(src)) pictures.set(src, new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; }));
      return pictures.get(src);
    };
    const fit = (im) => { // cover, a little above the middle
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const k = Math.max(W / im.width, H / im.height), w = im.width * k, h = im.height * k;
      c.getContext("2d").drawImage(im, (W - w) / 2, (H - h) * 0.45, w, h); return c;
    };
    const cut = () => { // squares inside squares: each big one is left whole, or split in four, and split again
      cells = []; const big = Math.max(56, Math.round(Math.max(W / 15, H / 9)));
      const split = (x, y, s, d) => {
        if (x >= W || y >= H) return;
        if (d < 2 && hash(x | 0, y | 0, d + at.current * 7) < (d ? 0.62 : 0.86)) { const q = s / 2; split(x, y, q, d + 1); split(x + q, y, q, d + 1); split(x, y + q, q, d + 1); split(x + q, y + q, q, d + 1); }
        else cells.push({ x, y, s, t: null });
      };
      for (let y = 0; y < H; y += big) for (let x = 0; x < W; x += big) split(x, y, big, 0);
      left = cells.length; live = []; finishing = false;
    };
    const turn = (c, t) => { if (c.t == null) { c.t = t; live.push(c); left--; } };
    const spread = (x, y, r, speed) => { const t = now(); for (const c of cells) { const d = Math.hypot(c.x + c.s / 2 - x, c.y + c.s / 2 - y); if (d < r) turn(c, t + d / speed); } kick(); };
    const finish = (x, y) => { if (!over || finishing) return; finishing = true; spread(x, y, 1e9, Math.max(W, H) * 1.5); };

    const setUp = async () => {
      const ratio = Math.min(1.5, window.devicePixelRatio || 1), r = canvas.getBoundingClientRect();
      const w = Math.round(r.width * ratio), h = Math.round(r.height * ratio);
      if (!w || !h || (w === W && h === H)) return;
      W = canvas.width = w; H = canvas.height = h; over = null;
      const [a, b] = await Promise.all([load(at.current), load(at.current + 1)]);
      if (dead || w !== W || h !== H) return;
      base = fit(a); over = fit(b); cut(); dirty = true; canvas.dataset.ready = "true"; kick();
    };
    const advance = async () => {
      const i = at.current = (at.current + 1) % paintings.length; setShown(i); onShow?.(i);
      base = over; over = null; cells = []; live = [];
      const im = await load(i + 1); if (dead) return;
      over = fit(im); cut(); idle = now();
    };
    const frame = () => {
      raf = 0; if (dead || !visible || !base) return;
      const t = now();
      if (!still && over && !live.length && !finishing && t - idle > 4.5) { idle = t; const r = Math.min(W, H) * (0.1 + 0.08 * Math.random()); spread(W * (0.35 + 0.6 * Math.random()), H * (0.15 + 0.7 * Math.random()), r, r * 2); }
      if (live.length || dirty) {
        const keep = [], bg = base.getContext("2d");
        for (const c of live) if (t - c.t >= GROW) bg.drawImage(over, c.x, c.y, c.s, c.s, c.x, c.y, c.s, c.s); else keep.push(c);
        live = keep; g.drawImage(base, 0, 0); dirty = false;
        g.lineWidth = Math.max(1.5, W / 700); g.strokeStyle = "#211e24";
        for (const c of live) {
          if (t < c.t) continue;
          const k = (t - c.t) / GROW, e = 1 + 1.9 * Math.pow(k - 1, 3) + 0.9 * Math.pow(k - 1, 2), s = Math.max(1, c.s * e), o = (c.s - s) / 2;
          const sx = Math.max(0, c.x + o), sy = Math.max(0, c.y + o), sw = Math.min(W - sx, s), sh = Math.min(H - sy, s);
          if (sw > 0 && sh > 0) g.drawImage(over, sx, sy, sw, sh, sx, sy, sw, sh);
          g.strokeRect(c.x + o, c.y + o, s, s);
        }
        if (!live.length && !left && over) advance();
      }
      raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && visible && !dead) raf = requestAnimationFrame(frame); };
    const place = (e) => { const r = canvas.getBoundingClientRect(), k = W / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k, k]; };
    const rub = (e) => {
      if (!over || still) return;
      const [x, y, k] = place(e), n = last ? Math.min(12, Math.ceil(Math.hypot(x - last[0], y - last[1]) / (30 * k))) : 1;
      for (let i = 1; i <= n; i++) spread(last ? last[0] + (x - last[0]) * i / n : x, last ? last[1] + (y - last[1]) * i / n : y, 58 * k, 420 * k);
      last = [x, y]; idle = now();
      if (left < cells.length * 0.35) finish(x, y);
    };
    const leave = () => { last = null; };
    const tap = (e) => {
      if (!over) return;
      if (still) { base = over; dirty = true; advance().then(() => { dirty = true; kick(); }); return; }
      const [x, y] = e.currentTarget === canvas ? place(e) : [W / 2, H / 2]; finish(x, y);
    };
    const ro = new ResizeObserver(() => { if (near) setUp(); }); ro.observe(canvas);
    const soon = new IntersectionObserver(([en]) => { if (en.isIntersecting && !near) { near = true; setUp(); soon.disconnect(); } }, { rootMargin: "600px" }); soon.observe(canvas);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; idle = now() - 3; kick(); }, { threshold: 0.15 }); io.observe(canvas);
    const next = nextRef.current;
    canvas.addEventListener("pointermove", rub); canvas.addEventListener("pointerleave", leave); canvas.addEventListener("click", tap); next.addEventListener("click", tap);
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); soon.disconnect(); io.disconnect(); canvas.removeEventListener("pointermove", rub); canvas.removeEventListener("pointerleave", leave); canvas.removeEventListener("click", tap); next.removeEventListener("click", tap); };
  }, [paintings]);

  return <div className="rub">
    <canvas ref={canvasRef} role="img" aria-label={`Painting: ${paintings[shown].alt}`} style={{ backgroundImage: `url(${paintings[0].src})` }} />
    <button type="button" className="button rub-next" ref={nextRef}>Next painting</button>
  </div>;
}
