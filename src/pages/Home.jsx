import { Link } from "react-router-dom";
import HaloLettering from "../components/HaloLettering";
import YouTubeEmbed from "../components/YouTubeEmbed";
import PictureCards from "../components/PictureCards";
import PostList from "../components/PostList";
import Loop from "../components/Loop";
import MushYard from "../components/MushYard";
import FaultyDoorway from "../components/FaultyDoorway";
import ContactLinks from "../components/ContactLinks";
import { episodes, watchUrl } from "../content/episodes";
import { breakdowns } from "../content/breakdowns";
import { FILMS, SEASON } from "../content/films";
import { FILM_LEAD, GAMES, HOME_BREAKDOWNS, PAINTINGS } from "../content/work";
import { CHANNEL_URL, GEOV_URL, GEOV_STUDIO_URL, SHOP_URL } from "../content/show";
import { formatDate } from "../lib/formatDate";
import { usePageTitle } from "../lib/usePageTitle";

export default function Home() {
  usePageTitle();
  const latest = episodes[0];
  return <>
    <section className="home-hero wrap">
      <div className="show-intro">
        <h1 className="show-title"><span className="title-intro">The MisAdventures of</span><HaloLettering text="Mook and Mush" cap={66} animate /><span className="sr-only">:</span><span className="title-sub">or; Eat the Rectangle <span>with Finley and Puff</span></span></h1>
        <p className="show-byline">A cartoon by <Link to="/about">Sean “Mook” DiMarco</Link>, animator and creative technologist.</p>
        <p className="intro-copy">Mook, Mush, Finley and Puff live on the little planet Dwarf, where a deck of cards can turn any argument into a space battle.</p>
      </div>
      <div className="latest-feature">
        <p className="feature-label">Latest cartoon</p>
        {latest ? <><YouTubeEmbed videoId={latest.videoId} title={latest.title} eager /><div className="feature-copy"><time dateTime={latest.publishedAt}>{formatDate(latest.publishedAt)}</time><h2>{latest.title}</h2><p>{latest.description}</p><div className="actions"><a className="button button-yellow" href={watchUrl(latest.videoId)} target="_blank" rel="noreferrer">Watch on YouTube</a><Link className="text-link" to="/episodes">All episodes</Link></div></div></> : <div className="feature-copy"><p>Find the cartoons on YouTube.</p><a href={CHANNEL_URL}>Visit the channel</a></div>}
      </div>
    </section>
    <section className="home-section wrap" aria-labelledby="films-title">
      <div className="section-heading"><div><h2 id="films-title">Films</h2><p>Grown from Mook’s paintings, made with Claude.</p></div><Link className="text-link" to="/films">All films</Link></div>
      <div className="film-lead">
        <Loop name={FILM_LEAD.clip} alt={FILM_LEAD.alt} />
        <div><p className="film-length">{FILM_LEAD.length}</p><h3>{FILM_LEAD.title}</h3><p>{FILM_LEAD.line}</p><div className="actions"><Link className="button button-yellow" to="/films">Watch it free</Link></div></div>
      </div>
      <div className="film-cards">{[SEASON, ...FILMS].map(film => <Link className="picture-card" key={film.id} to="/films"><div className="card-art"><img src={film.image} alt="" width="1280" height="720" loading="lazy" /></div><h3>{film.title}</h3></Link>)}</div>
    </section>
    <section className="mush-section wrap" aria-labelledby="mush-title">
      <MushYard />
      <div className="mush-copy">
        <h2 id="mush-title">GeoV Studio</h2>
        <p>The animation tool Mook built. This Mush is live in your browser, on the same rig as the show. Tap anywhere and he’ll come and find it. Poke him if you dare.</p>
        <div className="actions"><a className="button button-yellow" href={GEOV_STUDIO_URL}>Make a cartoon, free</a><a className="text-link" href={GEOV_URL}>See what it does</a></div>
      </div>
    </section>
    <section className="home-section wrap" aria-labelledby="paintings-title">
      <div className="section-heading"><div><h2 id="paintings-title">Paintings</h2><p>Painted by hand. Some of them end up in the films.</p></div><a className="text-link" href={SHOP_URL} target="_blank" rel="noreferrer">Prints on Redbubble</a></div>
      <ul className="painting-wall">{PAINTINGS.map(painting => <li key={painting.src}><img src={painting.src} alt={painting.alt} width="720" height="900" loading="lazy" /></li>)}</ul>
    </section>
    <section className="home-section wrap" aria-labelledby="journal-title">
      <div className="section-heading"><div><h2 id="journal-title">Breakdowns</h2><p>How a drawing becomes a shot.</p></div><Link className="text-link" to="/breakdowns">All breakdowns</Link></div>
      <PostList posts={HOME_BREAKDOWNS.map(slug => breakdowns.find(post => post.slug === slug)).filter(Boolean)} />
    </section>
    <section aria-labelledby="games-title">
      <div className="home-section wrap">
        <div className="section-heading"><h2 id="games-title">Games and other worlds</h2></div>
        <div className="game-cards"><PictureCards cards={GAMES} /></div>
      </div>
      <FaultyDoorway />
    </section>
    <section className="channel-banner wrap" aria-labelledby="hello-title">
      <h2 id="hello-title">Work with Mook</h2>
      <p>Need something animated? Write to Mook. Questions and notes on the show are welcome too.</p>
      <ContactLinks />
    </section>
  </>;
}
