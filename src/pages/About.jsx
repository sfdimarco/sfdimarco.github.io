import { useState } from "react";
import { Link } from "react-router-dom";
import Actor from "../components/Actor";
import PageTitle from "../components/PageTitle";
import ContactLinks from "../components/ContactLinks";
import { episodes, watchUrl } from "../content/episodes";
import { ABOUT_IN_HIS_WORDS, CHANNEL_URL, GEOV_URL, GEO_RUNTIME_URL, SHOW_TITLE } from "../content/show";
import { usePageTitle } from "../lib/usePageTitle";

// the remaster is episode one again, so it is not counted twice
const episodeCount = episodes.filter(episode => !episode.id.endsWith("-remaster")).length;

export default function About() {
  usePageTitle("About");
  const [who, setWho] = useState("Mook");
  return <div className="wrap page about-page">
    <header className="page-heading"><h1><PageTitle text="Sean “Mook” DiMarco" act="spin" most={92} /></h1><p>Animator & creative technologist</p><ContactLinks /></header>
    <section className="about-layout" aria-label="About Mook">
      <div className="about-copy"><p>I’m Sean “Mook” DiMarco, an animator and creative technologist making <em>{SHOW_TITLE}</em>.</p><p>I think of myself as the producer, and Claude as an agentic production team and partner. Together we make the show in GeoV Studio, the animation tool I built, and the workflow gets a little better with every episode.</p>{ABOUT_IN_HIS_WORDS && <p>{ABOUT_IN_HIS_WORDS}</p>}<div className="actions"><a className="button" href={episodes[0] ? watchUrl(episodes[0].videoId) : CHANNEL_URL} target="_blank" rel="noreferrer">Watch the latest episode</a><Link className="text-link" to="/breakdowns/how-an-episode-gets-made">How an episode gets made</Link></div></div>
      <figure className="about-art"><img src="/images/show/title-2020.jpg" alt="Sean’s 2020 drawing of Mook and Mush above the neighbourhoods of Mowersville" width="1400" height="1082" /><figcaption>The world began in drawings. Original title art, 2020.</figcaption></figure>
    </section>
    <section className="about-show" aria-labelledby="makes-title"><h2 id="makes-title">What Mook makes</h2><ul className="make-list">
      <li><a href={GEOV_URL}>GeoV Studio</a><span>An animation studio that runs in your browser.</span></li>
      <li><Link to="/episodes">Mook and Mush</Link><span>The cartoon. {episodeCount} episodes on YouTube.</span></li>
      <li><Link to="/films">Films</Link><span>Long Division, Carry the One and the short films, free to watch.</span></li>
      <li><Link to="/halo">HALO</Link><span>The card game from the show, in playtest.</span></li>
      <li><a href={GEO_RUNTIME_URL}>geo-runtime</a><span>A small animation engine in Rust and WebAssembly.</span></li>
    </ul></section>
    <section className="about-show about-town" aria-labelledby="town-title"><div className="turn-spot"><Actor who="turntable" onSay={setWho} label="A turntable with somebody from the show on it. Drag to spin them, tap for the next one" /><p className="stage-note" aria-live="polite"><b>{who}</b> Drag to spin, tap for the next one.</p></div><div><h2 id="town-title">Welcome to Mowersville</h2><p>On the small planet Dwarf, Mook and his friends are finding their place in the world. A mysterious deck of cards turns ordinary neighbourhood disputes into holographic space battles—and points toward a much bigger adventure.</p><p>The show grows out of original drawings, writing, and a custom animation pipeline. This site is its ongoing notebook: finished cartoons, episode explanations, and a look at the creative and technical decisions behind them.</p></div></section>
  </div>;
}
