import { Link, NavLink } from "react-router-dom";
import HaloLettering from "./HaloLettering";
import { GEOV_URL } from "../content/show";

// Seven short items, so the bar stays at two rows on a phone. Shop is a price tag. Everything else is on Home and in the footer.
export default function Nav() {
  return (
    <header className="site-header">
      <div className="nav-inner wrap">
        <Link className="site-mark" to="/" aria-label="Mook and Mush home"><HaloLettering text="Mook & Mush" cap={21} /></Link>
        <nav aria-label="Main navigation">
          <NavLink to="/episodes">Episodes</NavLink>
          <NavLink to="/films">Films</NavLink>
          <a href={GEOV_URL}>GeoV Studio</a>
          <NavLink to="/halo" className="halo-nav">HALO <span className="halo-nav-status">PLAYTEST</span></NavLink>
          <NavLink to="/shop" className="tag-nav">Shop</NavLink>
          <NavLink to="/breakdowns">Breakdowns</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </div>
    </header>
  );
}
