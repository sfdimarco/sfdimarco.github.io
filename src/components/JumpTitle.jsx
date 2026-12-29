import { useEffect, useRef } from "react";
import { c7UText, c7UWidth } from "../lib/haloHand";
import { calm } from "../lib/cast";

const INK = "#211e24", RED = "#EB6D83", BLUE = "#6092DB";
const COATS = [[INK, INK], [RED, BLUE], [BLUE, RED]]; // each hop puts on the next coat: split down the middle, like the cast
const PAD = 0.14, TALL = 1.5; // room round a letter, in capital heights

// The show's lettering, one letter at a time. Touch a letter and it hops and changes its coat.
export default function JumpTitle({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current, letters = [...root.querySelectorAll("canvas")].map((canvas, i) => ({ canvas, i, coat: 0 }));
    if (typeof Path2D === "undefined" || !letters[0].canvas.getContext?.("2d")) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2), still = calm();
    let cap = 0, visible = true, timer = 0;
    const paint = (L, t) => {
      const g = L.canvas.getContext("2d"), ch = L.canvas.dataset.letter, w = c7UWidth(ch, cap), W = w + 2 * PAD * cap;
      L.canvas.width = Math.ceil(W * scale); L.canvas.height = Math.ceil(TALL * cap * scale);
      g.scale(scale, scale);
      const [a, b] = COATS[L.coat];
      let col = a;
      if (a !== b) { col = g.createLinearGradient(0, 0, W, 0); for (const [at, c] of [[0, a], [0.5, a], [0.5, b], [1, b]]) col.addColorStop(at, c); }
      c7UText(g, ch, PAD * cap, 1.24 * cap, cap, { col, seed: 17 + L.i * 3, t, whim: 0.9 });
    };
    const all = (t) => letters.forEach(L => paint(L, t));
    const size = () => { const next = parseFloat(getComputedStyle(root).fontSize); if (next && next !== cap) { cap = next; all(0); root.dataset.ready = "true"; } };
    const hop = (e) => {
      const L = letters.find(l => l.canvas === e.target);
      if (!L || L.canvas.classList.contains("hop")) return;
      L.coat = (L.coat + 1) % COATS.length; paint(L, 0);
      if (!still) L.canvas.classList.add("hop");
    };
    const land = (e) => e.target.classList.remove("hop");
    size();
    const ro = new ResizeObserver(size); ro.observe(root);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }); io.observe(root);
    if (!still) timer = setInterval(() => { if (visible && !document.hidden) all(performance.now() / 1000); }, 134); // the ink boils, like the show's
    root.addEventListener("pointerover", hop); root.addEventListener("pointerdown", hop); root.addEventListener("animationend", land);
    return () => { ro.disconnect(); io.disconnect(); clearInterval(timer); root.removeEventListener("pointerover", hop); root.removeEventListener("pointerdown", hop); root.removeEventListener("animationend", land); };
  }, [text]);
  return <span className="jump-title" ref={ref}>
    <span className="jump-fallback">{text}</span>
    <span aria-hidden="true">{text.split(" ").map((word, w) => <span className="jump-word" key={w}>{[...word].map((ch, i) => <canvas key={i} data-letter={ch} style={{ width: `${c7UWidth(ch, 100) / 100 + 2 * PAD}em`, height: `${TALL}em` }} />)}</span>)}</span>
  </span>;
}
