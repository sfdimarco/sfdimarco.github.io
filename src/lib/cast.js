// The show's own rigs (public/mush/cast.js), loaded once, the first time a character comes near the screen.
let castPromise = null;
export function loadCast() {
  if (window.MushRig) return Promise.resolve(window.MushRig);
  if (!castPromise) castPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "/mush/cast.js"; s.async = true;
    s.onload = () => resolve(window.MushRig);
    s.onerror = () => { castPromise = null; reject(new Error("cast")); };
    document.head.appendChild(s);
  });
  return castPromise;
}
export const calm = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
