import { useEffect, useRef } from "react";
import { c7UText, c7UWidth } from "../lib/haloHand";
import { calm } from "../lib/cast";

const INK = "#211e24", RED = "#EB6D83", BLUE = "#6092DB", KEY = [RED, BLUE, "#e0b400", "#3fa45a", "#e07b2c", "#c96f97", "#8a5fc0"];
const PAD = 0.14, TALL = 1.5;
const half = (a, b) => (g, W) => { const c = g.createLinearGradient(0, 0, W, 0); for (const [at, q] of [[0, a], [0.5, a], [0.5, b], [1, b]]) c.addColorStop(at, q); return c; };
const bars = (g, W, i) => { const c = g.createLinearGradient(0, 0, W, 0); for (let k = 0; k < 7; k++) { c.addColorStop(k / 7, KEY[(k + i) % 7]); c.addColorStop((k + 1) / 7, KEY[(k + i) % 7]); } return c; };
const plain = (col) => () => col;
// What a touched letter turns into, by page.
const COATS = {
  tag: [half(RED, BLUE), half(BLUE, RED)], tune: [bars], pop: [plain(RED), plain(BLUE)], ink: [plain(BLUE)], spin: [half(BLUE, RED), half(RED, BLUE)],
  beam: [plain("#7fe9f5"), half(RED, "#7fe9f5")], look: [plain(BLUE), bars, half(RED, BLUE), plain(RED)], fall: [half(RED, BLUE), half(BLUE, RED)],
};

// A page's name in Mook's hand, and every page's letters have their own habit (`act`, see src/styles/town.css):
// tag: they hang like price tags · tune: they lose the channel · pop: they fold up like a pop-up book · ink: they show the lines
// they're built on · spin: they turn round · look: each is drawn another way · fall: they drop off and climb back ·
// beam: they flicker like a hologram.
export default function PageTitle({ text, act, most = 104, color = INK }) {
  const ref = useRef(null);
  const drawn = text.replace(/[“”]/g, "''");
  const wide = (s) => [...s].reduce((w, ch) => w + (ch === " " ? 0.36 : c7UWidth(ch, 1) + 2 * PAD - 0.22), 0) + 0.3;
  const em = wide(drawn), word = Math.max(...drawn.split(" ").map(wide));
  useEffect(() => {
    const root = ref.current, letters = [...root.querySelectorAll("canvas")].map((canvas, i) => ({ canvas, i, coat: 0 }));
    if (typeof Path2D === "undefined" || !letters[0]?.canvas.getContext?.("2d")) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2), still = calm(), coats = [plain(color), ...COATS[act]];
    let cap = 0, visible = true;
    const paint = (L, t) => {
      const g = L.canvas.getContext("2d"), ch = L.canvas.dataset.letter, w = c7UWidth(ch, cap), W = w + 2 * PAD * cap, built = act === "ink" && L.coat;
      L.canvas.width = Math.ceil(W * scale); L.canvas.height = Math.ceil(TALL * cap * scale); g.scale(scale, scale);
      if (built) { g.strokeStyle = "rgba(96,146,219,.75)"; g.lineWidth = 1.5; for (const y of [0.24, 0.74, 1.24]) { g.beginPath(); g.moveTo(0, y * cap); g.lineTo(W, y * cap); g.stroke(); } g.setLineDash([4, 4]); g.beginPath(); g.ellipse(W / 2, 0.74 * cap, w * 0.42, cap * 0.5, 0, 0, 7); g.stroke(); g.setLineDash([]); }
      c7UText(g, ch, PAD * cap, 1.24 * cap, cap, { col: coats[L.coat](g, W, L.i), seed: 17 + L.i * 3, t, whim: 0.9, nib: built ? 0.34 : 1 });
    };
    const all = (t) => letters.forEach(L => paint(L, t));
    const size = () => { const next = parseFloat(getComputedStyle(root).fontSize); if (next && next !== cap) { cap = next; all(0); root.dataset.ready = "true"; } };
    const touch = (e) => {
      const L = letters.find(l => l.canvas === e.target);
      if (!L || L.canvas.classList.contains("touched")) return;
      L.coat = (L.coat + 1) % coats.length; paint(L, 0);
      if (still) return;
      L.canvas.classList.add("touched");
    };
    const land = (e) => { if (e.animationName.startsWith("pt-")) e.target.classList.remove("touched"); };
    size();
    const ro = new ResizeObserver(size); ro.observe(root);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }); io.observe(root);
    const timer = still ? 0 : setInterval(() => { if (visible && !document.hidden) all(performance.now() / 1000); }, 134);
    root.addEventListener("pointerover", touch); root.addEventListener("pointerdown", touch); root.addEventListener("animationend", land);
    return () => { ro.disconnect(); io.disconnect(); clearInterval(timer); root.removeEventListener("pointerover", touch); root.removeEventListener("pointerdown", touch); root.removeEventListener("animationend", land); };
  }, [text, act, color]);
  let n = 0;
  return <span className={`page-title page-title-${act}`} ref={ref} style={{ "--em": em, "--word": word, "--most": `${most}px` }}>
    <span className="jump-fallback">{text}</span>
    <span aria-hidden="true">{drawn.split(" ").map((bit, w) => <span className="pt-word" key={w}>{[...bit].map((ch, i) => <canvas key={i} data-letter={ch} style={{ width: `${c7UWidth(ch, 100) / 100 + 2 * PAD}em`, height: `${TALL}em`, "--n": n++ }} />)}</span>)}</span>
  </span>;
}
