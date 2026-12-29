import { Link } from "react-router-dom";
import Shelf from "./Shelf";
import { CHANNEL_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from "../content/show";

export default function SiteFooter() {
  return <footer className="site-foot"><div className="wrap"><Shelf /></div><div className="site-footer wrap">
    <p>A cartoon by Sean “Mook” DiMarco, made with Claude in GeoV Studio.</p>
    <nav aria-label="Footer">
      <div><a href={`mailto:${EMAIL}`}>Email</a><a href={CHANNEL_URL} target="_blank" rel="noreferrer">YouTube</a><a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a></div>
      <div><Link to="/faulty-tolerance">Faulty Tolerance</Link><Link to="/first-road">First Road</Link></div>
    </nav>
  </div></footer>;
}
