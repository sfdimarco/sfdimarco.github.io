import { useEffect, useRef, useState } from "react";
import HaloCard from "./HaloCard";
import "../pages/Halo.css";

const CARDS = ["kickflip", "barbarossa", "toadstool"];

// Three real HALO cards, fanned. The card art (two scripts) loads only when the picture is close to the screen.
export default function HaloFan({ label }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") { setNear(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "400px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div className="halo-fan" ref={ref} role="img" aria-label={label}>
    {near && CARDS.map(id => <HaloCard key={id} id={id} />)}
  </div>;
}
