import { Link } from "react-router-dom";
import HaloFan from "./HaloFan";
import { HarborIllustration } from "../pages/FirstRoad";

// A row of big picture cards; the whole card is the link. Data: src/content/work.js.
export default function PictureCards({ cards }) {
  return <div className="picture-cards">{cards.map(card => {
    const inside = <>
      <div className="card-art">{card.art === "halo" ? <HaloFan label={card.alt} /> : card.art === "harbor" ? <HarborIllustration /> : <img src={card.image} alt={card.alt} width="1280" height="720" loading="lazy" />}</div>
      <h3>{card.title}{card.tag && <> <span className="card-tag">{card.tag}</span></>}</h3>
      <p>{card.line}</p>
    </>;
    return card.to
      ? <Link className="picture-card" key={card.title} to={card.to}>{inside}</Link>
      : <a className="picture-card" key={card.title} href={card.href}>{inside}</a>;
  })}</div>;
}
