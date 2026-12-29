import { useEffect, useRef, useState } from "react";
import HaloCard from "./HaloCard";
import { BY_ID } from "../lib/haloBinder";
import "../pages/Halo.css";

// Three real HALO cards on the table. Turn one over, turn it back, and it's another card.
const PILES = [["kickflip", "rabbit", "ratking", "snooze"], ["barbarossa", "titania", "capone", "bloom"], ["toadstool", "arch", "pirateship", "doria"]];

function Pile({ ids }) {
  const [turns, setTurns] = useState(0);
  const at = Math.floor((turns + 1) / 2) % ids.length, back = turns % 2 === 1; // the card changes while its back is up
  const id = ids[at];
  return <button type="button" className="halo-pile" onClick={() => setTurns(n => n + 1)} aria-label={back ? "A HALO card, face down. Turn it over" : `${BY_ID[id]?.name}, a HALO card. Turn it over`}>
    <span className="halo-turn" style={{ transform: `rotateY(${turns * 180}deg)` }}><span className="halo-side"><HaloCard id={id} /></span><span className="halo-side halo-under"><HaloCard id={id} state="back" /></span></span>
  </button>;
}

export default function HaloTable() {
  const ref = useRef(null);
  const [near, setNear] = useState(false); // the card art (two scripts) loads only when the table is close to the screen
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") { setNear(true); return; }
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "500px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div className="halo-table" ref={ref}>{near && PILES.map(ids => <Pile key={ids[0]} ids={ids} />)}</div>;
}
