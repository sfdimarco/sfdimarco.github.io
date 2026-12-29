import { useEffect, useRef } from "react";
import { calm, loadCast } from "../lib/cast";
import * as ACTORS from "../lib/actors";

// One live character on a see-through stage. Who they are and how they behave is in src/lib/actors.js; this file only
// gives them a canvas, a clock and the pointer. It draws while it is on screen, at most 30 times a second, and holds
// still when the visitor asks for less motion. The whole stage is one button, so a tap, a click or Enter all reach them.
export default function Actor({ who, label, className = "" }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const pokeRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    let raf = 0, visible = false, dead = false, last = 0, brain = null;
    const reduce = calm(), now = () => performance.now() / 1000;
    const s = { W: 0, H: 0, t: now(), dt: 0, reduce, wrap, P: { x: null, y: null, vx: 0, v: 0, t: -9 } };
    let dpr = 1;
    const size = () => {
      s.W = wrap.clientWidth; s.H = wrap.clientHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(s.W * dpr); canvas.height = Math.round(s.H * dpr);
    };
    const place = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e) => {
      if (!visible) return;
      const p = place(e), t = now(), dt = Math.max(0.008, t - s.P.t), P = s.P;
      if (P.x != null && dt < 0.3) { P.vx = P.vx * 0.5 + (p.x - P.x) / dt * 0.5; P.v = Math.hypot(p.x - P.x, p.y - P.y) / dt; } else { P.vx = 0; P.v = 0; }
      P.x = p.x; P.y = p.y; P.t = t;
    };
    const draw = () => {
      const g = canvas.getContext("2d");
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, s.W, s.H);
      try { brain.frame(g, s); } catch (err) { console.warn("[actor]", who, err); dead = true; }
    };
    const tick = (ms) => {
      raf = 0;
      if (dead || !visible || !brain) return;
      if (ms - last >= 31) {
        s.t = now(); s.dt = Math.min(0.1, last ? (ms - last) / 1000 : 0.033); last = ms;
        if (s.t - s.P.t > 0.09) { s.P.v = 0; s.P.vx = 0; }
        draw();
      }
      if (!reduce) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf && brain && visible && !dead) { last = 0; raf = requestAnimationFrame(tick); } };
    pokeRef.current = (e) => {
      if (!brain) return;
      const p = e.detail === 0 ? null : place(e); // Enter or Space has no place
      if (p) { s.P.x = p.x; s.P.y = p.y; }
      s.t = now(); brain.poke(s, p); kick();
    };

    size();
    const ro = new ResizeObserver(() => { size(); kick(); }); ro.observe(wrap);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !brain && !dead) loadCast().then(R => { if (dead) return; brain = ACTORS[who](R); wrap.dataset.ready = "true"; kick(); }).catch(() => {});
      kick();
    }, { rootMargin: "80px" });
    io.observe(wrap);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, [who]);

  return <button type="button" className={`actor actor-${who} ${className}`} ref={wrapRef} aria-label={label} onClick={(e) => pokeRef.current?.(e)}><canvas ref={canvasRef} aria-hidden="true" /></button>;
}
