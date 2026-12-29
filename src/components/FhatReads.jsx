import { useEffect, useRef } from "react";
import Actor from "./Actor";

// The Fhat walks along the bottom of the window as you read, and gets to the end when you do.
export default function FhatReads() {
  const rail = useRef(null), spot = useRef({ at: 0 });
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0; const el = rail.current?.parentElement; if (!el) return;
      const r = el.getBoundingClientRect(), room = r.height - window.innerHeight * 0.8;
      spot.current.at = Math.max(0, Math.min(1, room > 0 ? (window.innerHeight * 0.1 - r.top) / room : 1));
      rail.current.style.setProperty("--at", spot.current.at);
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure(); window.addEventListener("scroll", ask, { passive: true }); window.addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", ask); window.removeEventListener("resize", ask); };
  }, []);
  return <div className="fhat-rail" ref={rail}><Actor who="fhat" data={spot.current} label="The Fhat, reading along with you. Bother it" /></div>;
}
