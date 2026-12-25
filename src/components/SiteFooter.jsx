import { Link } from "react-router-dom";
import { CHANNEL_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, MUSEUM_URL } from "../content/show";

export default function SiteFooter() {
  return <footer className="site-footer wrap">
    <p>A cartoon by Sean “Mook” DiMarco, made with Claude in GeoV Studio.</p>
    <nav aria-label="Footer">
      <div><a href={`mailto:${EMAIL}`}>Email</a><a href={CHANNEL_URL} target="_blank" rel="noreferrer">YouTube</a><a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a><a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a></div>
      <div><a href={MUSEUM_URL}>Live Museum</a><Link to="/faulty-tolerance">Faulty Tolerance</Link><Link to="/first-road">First Road</Link></div>
    </nav>
  </footer>;
}
