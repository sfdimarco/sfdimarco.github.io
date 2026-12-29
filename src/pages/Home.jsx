import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import JumpTitle from "../components/JumpTitle";
import HaloLettering from "../components/HaloLettering";
import HaloTable from "../components/HaloTable";
import YouTubeEmbed from "../components/YouTubeEmbed";
import RubPainting from "../components/RubPainting";
import Loop from "../components/Loop";
import MushYard from "../components/MushYard";
import Actor from "../components/Actor";
import FaultyDoorway from "../components/FaultyDoorway";
import ContactLinks from "../components/ContactLinks";
import { HarborIllustration } from "./FirstRoad";
import { episodes, watchUrl } from "../content/episodes";
import { breakdowns } from "../content/breakdowns";
import { FILMS, SEASONS } from "../content/films";
import { FILM_LEAD, HALO_COUNT, HOME_BREAKDOWNS, PAINTINGS } from "../content/work";
import { GEOV_URL, GEOV_STUDIO_URL } from "../content/show";
import { printOf } from "../content/shop";
import { usePageTitle } from "../lib/usePageTitle";

const PAPER = "#FFEDED";

// Each section is a wide band, and somebody lives on it. The top edge of a band is the ground for whoever stands above it.
export default function Home() {
  usePageTitle();
  const hello = useRef(null);
  const [painting, setPainting] = useState(0), print = printOf(PAINTINGS[painting].print);
  const latest = episodes[0];
  const toHello = () => { hello.current.scrollIntoView({ behavior: "smooth", block: "start" }); hello.current.focus({ preventScroll: true }); };
  return <div className="home">
    <section className="stage-hero">
      <div className="wrap">
        <h1 className="stage-title"><span className="title-intro">The MisAdventures of</span><JumpTitle text="Mook and Mush" /></h1>
        <div className="stage-row">
          <div className="stage-words">
            <p className="stage-byline">A cartoon by <Link to="/about">Sean “Mook” DiMarco</Link>, animator and creative technologist.</p>
            <h2><span>New episode</span>{latest.title}</h2>
            <p>{latest.description}</p>
            <div className="actions"><a className="button button-yellow" href={watchUrl(latest.videoId)} target="_blank" rel="noreferrer">Watch on YouTube</a><Link className="text-link" to="/episodes">All episodes</Link><button type="button" className="text-link link-button" onClick={toHello}>Work with Mook</button></div>
          </div>
          <div className="stage-screen"><YouTubeEmbed videoId={latest.videoId} title={latest.title} eager /></div>
        </div>
      </div>
      <MushYard />
    </section>

    <section className="band band-night" aria-labelledby="films-title">
      <div className="film-stage">
        <Loop name={FILM_LEAD.clip} wide={FILM_LEAD.wide} alt={FILM_LEAD.alt} />
        <div className="film-stage-words wrap">
          <h2 id="films-title"><HaloLettering text="Films" cap={84} color={PAPER} /></h2>
          <div className="film-stage-lead"><h3>{FILM_LEAD.title}</h3><p>{FILM_LEAD.line}</p><div className="actions"><Link className="button button-yellow" to="/films">Watch it free</Link><Link className="text-link" to="/films">All films</Link></div></div>
        </div>
      </div>
      <div className="wrap film-strip">{[...SEASONS, ...FILMS].filter(film => film.title !== FILM_LEAD.title).map(film => <Link key={film.id} to="/films"><img src={film.image} alt="" width="1280" height="720" loading="lazy" /><h3>{film.title}</h3></Link>)}</div>
      <p className="wrap whisper">Puff comes closer when you hold still.</p>
      <Actor who="puff" label="Puff. Say hello" />
    </section>

    <section className="band band-paint" aria-labelledby="paintings-title">
      <RubPainting paintings={PAINTINGS} onShow={setPainting} />
      <div className="paint-label"><h2 id="paintings-title"><HaloLettering text="Paintings" cap={60} /></h2><p>Painted by hand. Rub this one and the next comes through.</p>{print && <a className="text-link" href={print.url} target="_blank" rel="noreferrer">Take {print.name} home</a>}<Link className="text-link" to="/shop">{print ? "All the prints" : "Prints in the shop"}</Link></div>
    </section>

    <section className="band band-yellow" aria-labelledby="geov-title">
      <div className="wrap geov-row">
        <Actor who="finley" label="Finley. Wave to her" />
        <div>
          <h2 id="geov-title"><HaloLettering text="GeoV Studio" cap={72} /></h2>
          <p>Everyone moving on this page is live: the show’s own characters, drawn in your browser. GeoV Studio is the animation tool Mook built to make them move.</p>
          <div className="actions"><a className="button" href={GEOV_STUDIO_URL}>Make a cartoon, free</a><a className="text-link" href={GEOV_URL}>See what it does</a></div>
        </div>
      </div>
    </section>

    <section className="band" aria-labelledby="journal-title">
      <div className="wrap breakdown-row">
        <div>
          <h2 id="journal-title"><HaloLettering text="Breakdowns" cap={72} /></h2>
          <p className="band-line">How a drawing becomes a shot. <Link className="text-link" to="/breakdowns">All breakdowns</Link></p>
          <div className="breakdown-wall">{HOME_BREAKDOWNS.map(([slug, picture]) => [breakdowns.find(post => post.slug === slug), picture]).filter(([post]) => post).map(([post, picture]) => <Link key={post.slug} to={`/breakdowns/${post.slug}`}><img src={picture || post.image} alt="" width="1280" height="720" loading="lazy" /><h3>{post.title}</h3></Link>)}</div>
        </div>
        <div className="leo-spot"><Actor who="leo" label="Leo, asleep on one leg with his eyes open. Poke him" /><p className="whisper">Leo sleeps with his eyes open. Poke him twice.</p></div>
      </div>
    </section>

    <section className="band band-table" aria-labelledby="games-title">
      <div className="wrap table-row">
        <div><h2 id="games-title"><HaloLettering text="HALO" cap={84} color={PAPER} /></h2><p>The card game from the show. {HALO_COUNT} cards, and you can playtest it in your browser. Go on, turn these over.</p><div className="actions"><Link className="button button-yellow" to="/halo">Play HALO</Link></div></div>
        <HaloTable />
      </div>
      <Link className="wrap road-row" to="/first-road"><div className="road-art"><HarborIllustration /></div><div><h3>First Road <span className="card-tag">IN DEV</span></h3><p>A playable RPG. Set out with a familiar and get to know the towns that keep the road alive.</p></div></Link>
      <FaultyDoorway />
    </section>

    <section className="band band-rose" aria-labelledby="hello-title" ref={hello} tabIndex={-1}>
      <div className="wrap hello-words">
        <h2 id="hello-title"><HaloLettering text="Work with Mook" cap={84} /></h2>
        <p>Need something animated? Write to Mook. Questions and notes on the show are welcome too.</p>
        <ContactLinks />
      </div>
      <Actor who="mook" label="Mook on his skateboard. Ask for a kickflip" />
    </section>
  </div>;
}
