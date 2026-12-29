// The show's own rigs, loaded once, the first time a character comes near the screen. cast.js is the main crew and the
// shared pens; cast2.js is everybody else, and only the pages that need them ask for it.
const waiting = {};
function script(src) {
  if (!waiting[src]) waiting[src] = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = resolve;
    s.onerror = () => { delete waiting[src]; reject(new Error(src)); };
    document.head.appendChild(s);
  });
  return waiting[src];
}
export async function loadCast(everybody) {
  if (!window.MushRig) await script("/mush/cast.js");
  if (everybody && !window.MushRig.tortimerDraw) await script("/mush/cast2.js");
  return window.MushRig;
}
export const calm = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
