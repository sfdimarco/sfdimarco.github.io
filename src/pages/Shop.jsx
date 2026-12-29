import { useState } from "react";
import Actor from "../components/Actor";
import HaloLettering from "../components/HaloLettering";
import PageTitle from "../components/PageTitle";
import { MORE_SHOPS, PATREON, PATTERNS, PRINTS, REDBUBBLE } from "../content/shop";
import { usePageTitle } from "../lib/usePageTitle";

function Wall({ pieces, className = "", children }) {
  return <ul className={`wall ${className}`}>{pieces.map(p => <li key={p.id}><a href={p.url} target="_blank" rel="noreferrer">
    <span className="frame"><img src={p.image} alt="" width="480" height="600" loading="lazy" /></span><b>{p.name}</b>
  </a></li>)}{children}</ul>;
}

// Tortimer keeps the counter, Barbarossa keeps the jar. What's for sale is in src/content/shop.js.
export default function Shop() {
  usePageTitle("Shop", "Prints and more from Sean “Mook” DiMarco’s watercolor squares, on Redbubble.");
  const [pick, setPick] = useState(0);
  const chosen = PRINTS[pick];
  return <div className="shop">
    <header className="town shop-front"><div className="wrap shop-row">
      <div className="town-words"><h1><PageTitle text="The Shop" act="tag" /></h1><p>Mook’s paintings, on prints, pillows, phone cases and more. Redbubble makes each one when you order it.</p><div className="actions"><a className="button" href={REDBUBBLE.url} target="_blank" rel="noreferrer">See the whole shop</a></div><p className="whisper">Can’t choose? Ask Tortimer.</p></div>
      <div className="counter-stage"><Actor who="tortimer" label="Tortimer, who keeps the shop. Ask him to pick a painting" onSay={() => setPick(i => (i + 1) % PRINTS.length)} /></div>
      <div className="easel" key={chosen.id}><a className="frame" href={chosen.url} target="_blank" rel="noreferrer" aria-label={`${chosen.name}, on Redbubble`}><img src={chosen.image} alt="" width="480" height="600" /></a><p aria-live="polite"><b>{chosen.name}</b><a className="text-link" href={chosen.url} target="_blank" rel="noreferrer">Take it home</a></p></div>
    </div><div className="counter" aria-hidden="true" /></header>

    <section className="wrap shop-wall" aria-labelledby="wall-title"><h2 id="wall-title"><HaloLettering text="Paintings" cap={60} /></h2><p className="band-line">Tap one to see everything it comes on.</p><Wall pieces={PRINTS}><li className="wall-more"><a href={REDBUBBLE.url} target="_blank" rel="noreferrer"><HaloLettering text="See them all" cap={44} /><span>{PRINTS.length + PATTERNS.length} designs on Redbubble</span></a></li></Wall></section>
    <section className="wrap shop-wall" aria-labelledby="patterns-title"><h2 id="patterns-title"><HaloLettering text="Patterns" cap={60} /></h2><p className="band-line">These come from a pattern generator built out of those paintings.</p><Wall pieces={PATTERNS} className="wall-small" /></section>
    {MORE_SHOPS.length > 0 && <section className="wrap shop-wall" aria-labelledby="more-title"><h2 id="more-title"><HaloLettering text="More places" cap={60} /></h2><ul className="wall">{MORE_SHOPS.map(p => <li key={p.url}><a href={p.url} target="_blank" rel="noreferrer">{p.image && <span className="frame"><img src={p.image} alt="" loading="lazy" /></span>}<b>{p.name}</b>{p.line}</a></li>)}</ul></section>}

    <section className="band band-jar" aria-labelledby="jar-title"><div className="wrap jar-row">
      <Actor who="barbarossa" label="Barbarossa, guarding the tip jar. Drop a square in" />
      <div><h2 id="jar-title"><HaloLettering text="The tip jar" cap={72} /></h2><p>Barbarossa is minding this one. The real one is on Patreon.</p><p>{PATREON.paid || PATREON.now}</p><div className="actions"><a className="button button-yellow" href={PATREON.url} target="_blank" rel="noreferrer">{PATREON.button}</a></div></div>
    </div></section>
  </div>;
}
