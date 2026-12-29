import { useState } from "react";
import { Link } from "react-router-dom";
import Actor from "../components/Actor";
import ContactLinks from "../components/ContactLinks";
import PageTitle from "../components/PageTitle";
import TownHead from "../components/TownHead";
import { episodes } from "../content/episodes";
import { HIRE } from "../content/shop";
import { usePageTitle } from "../lib/usePageTitle";

const WORK = [
  { to: "/episodes", image: "/images/show/ep-room-for-everyone.jpg", title: "Mook and Mush", line: `The cartoon. ${episodes.length} uploads and counting.` },
  { to: "/films", image: "/images/films/long-division.jpg", title: "Long Division", line: "A ten-episode season." },
  { to: "/films", image: "/images/films/nothing-comes-after-nine.jpg", title: "Nothing Comes After Nine", line: "One story, and every number has its own way of being drawn." },
];

export default function Hire() {
  usePageTitle("Work with Mook", "Sean “Mook” DiMarco is an animator and creative technologist. Need something animated? Write to him.");
  const [look, setLook] = useState("Marker"), { offer } = HIRE;
  return <div className="hire">
    <TownHead className="town-hire" title={<PageTitle text="Work with Mook" act="look" />} stage={<><Actor who="looks" label="Mook, walking. Draw him another way" onSay={setLook} /><p className="stage-note" aria-live="polite"><b>{look}</b> Tap him for another look.</p></>}>
      <p className="town-lead">Mook is an animator and creative technologist. Need something animated? Write to him.</p>
      <ContactLinks />
    </TownHead>
    {offer && <section className="wrap offer" aria-labelledby="offer-title"><h2 id="offer-title">{offer.title}</h2><ul>{offer.points.map(([a, b]) => <li key={a}><b>{a}</b>{b}</li>)}</ul><p>{offer.note}</p></section>}
    <section className="wrap hire-work" aria-labelledby="work-title"><h2 id="work-title">What he’s made</h2><p className="band-line">He produces, Claude is the production team, and all of it is made in GeoV Studio, the animation tool he built.</p>
      <div className="hire-grid">{WORK.map(item => <Link key={item.title} to={item.to}><img src={item.image} alt="" width="1280" height="720" loading="lazy" /><h3>{item.title}</h3><p>{item.line}</p></Link>)}</div>
      <Link className="text-link" to="/breakdowns">See how it gets made</Link>
    </section>
  </div>;
}
