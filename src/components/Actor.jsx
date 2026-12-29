import { useEffect, useRef } from "react";
import { calm, loadCast } from "../lib/cast";
import * as HOME from "../lib/actors";
import * as TOWN from "../lib/actors2";

// One live character on a see-through stage. Who they are and how they behave is in src/lib/actors.js (Home) and
// actors2.js (everywhere else); this file only gives them a canvas, a clock and the pointer. `data` is handed to them, and
// `onSay` hears back when something happens. It draws while it is on screen, at most 30 times a second, and holds
// still when the visitor asks for less motion. The whole stage is one button, so a tap, a click or Enter all reach them.
export default function Actor({ who, label, className = "", data, onSay }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const pokeRef = useRef(null);
  const props = useRef({}); props.current = { data, onSay };

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    let raf = 0, visible = false, dead = false, last = 0, brain = null, early = null;
    const reduce = calm(), now = () => performance.now() / 1000;
    const s = { W: 0, H: 0, t: now(), dt: 0, reduce, wrap, get data() { return props.current.data; }, emit: (v) => props.current.onSay?.(v), P: { x: null, y: null, vx: 0, v: 0, t: -9, down: false, dragged: 0 } };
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
      if (P.down) P.dragged = Math.max(P.dragged, Math.abs(p.x - P.x0));
      P.x = p.x; P.y = p.y; P.t = t;
    };
    const onDown = (e) => { const p = place(e); Object.assign(s.P, { x: p.x, y: p.y, x0: p.x, vx: 0, v: 0, t: now(), down: true, dragged: 0 }); };
    const onUp = () => { s.P.down = false; };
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
      if (!brain) { early = e.nativeEvent ? { detail: e.detail, clientX: e.clientX, clientY: e.clientY } : null; return; } // tapped before they'd arrived: they hear it when they do
      const p = e.detail === 0 ? null : place(e); // Enter or Space has no place
      if (p) { s.P.x = p.x; s.P.y = p.y; }
      s.t = now(); brain.poke(s, p); kick();
    };

    size();
    const ro = new ResizeObserver(() => { size(); kick(); }); ro.observe(wrap);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !brain && !dead) loadCast(who in TOWN).then(R => { if (dead) return; brain = (TOWN[who] || HOME[who])(R); wrap.dataset.ready = "true"; kick(); if (early) { const e = early; early = null; setTimeout(() => { if (!dead) pokeRef.current(e); }, 250); } }).catch(() => {});
      kick();
    }, { rootMargin: "80px" });
    io.observe(wrap);
    window.addEventListener("pointermove", onMove, { passive: true }); window.addEventListener("pointerup", onUp); window.addEventListener("pointercancel", onUp); wrap.addEventListener("pointerdown", onDown);
    return () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); window.removeEventListener("pointercancel", onUp); wrap.removeEventListener("pointerdown", onDown); };
  }, [who]);

  return <button type="button" className={`actor actor-${who} ${className}`} ref={wrapRef} aria-label={label} onClick={(e) => pokeRef.current?.(e)}><canvas ref={canvasRef} aria-hidden="true" /></button>;
}
