import { Link } from "react-router-dom";
import HaloLettering from "../components/HaloLettering";
import YouTubeEmbed from "../components/YouTubeEmbed";
import PictureCards from "../components/PictureCards";
import PostList from "../components/PostList";
import MushYard from "../components/MushYard";
import FaultyDoorway from "../components/FaultyDoorway";
import ContactLinks from "../components/ContactLinks";
import { HarborIllustration } from "./FirstRoad";
import { episodes, watchUrl } from "../content/episodes";
import { breakdowns } from "../content/breakdowns";
import { FILMS, SEASON } from "../content/films";
import { WORKING_ON, MORE_WORK } from "../content/work";
import { CHANNEL_URL, GEOV_URL, GEOV_ARTICLE, MUSEUM_URL } from "../content/show";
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
    <section className="home-section wrap" aria-labelledby="now-title">
      <div className="section-heading"><h2 id="now-title">Working on now</h2></div>
      <PictureCards cards={WORKING_ON} />
      {MORE_WORK.length > 0 && <PictureCards cards={MORE_WORK} />}
    </section>
    <section className="home-section wrap" aria-labelledby="films-title">
      <div className="section-heading"><h2 id="films-title">New films</h2><Link className="text-link" to="/films">All films</Link></div>
      <div className="film-cards">{[SEASON, ...FILMS].map(film => <Link className="picture-card" key={film.id} to="/films"><div className="card-art"><img src={film.image} alt="" width="1280" height="720" loading="lazy" /></div><h3>{film.title}</h3></Link>)}</div>
    </section>
    <section className="mush-section wrap" aria-labelledby="mush-title">
      <MushYard />
      <div className="mush-copy">
        <h2 id="mush-title">Say hi to Mush.</h2>
        <p>He’s animated in code, live in your browser, by the same rig as the show. Mook draws the characters; Claude animates them in GeoV Studio. Point or tap anywhere and he’ll come and find it. Poke him if you dare.</p>
        <div className="actions"><a className="button button-yellow" href={GEOV_URL}>Made in GeoV Studio</a><Link className="text-link" to={GEOV_ARTICLE}>What’s GeoV Studio?</Link></div>
      </div>
    </section>
    <section className="home-section wrap" aria-labelledby="journal-title">
      <div className="section-heading"><div><h2 id="journal-title">Inside the show</h2><p>Drawings, episode notes, and how the cartoons get made.</p></div><Link className="text-link" to="/breakdowns">All breakdowns</Link></div>
      <PostList posts={breakdowns.slice(0, 3)} />
    </section>
    <section aria-labelledby="more-title">
      <div className="home-section wrap">
        <div className="section-heading"><h2 id="more-title">More from Mook</h2></div>
        <div className="more-cards">
          <article className="more-card">
            <div className="card-art"><img src="/museum/poster.jpg" alt="Mook walking through a room of the Live Museum, pictures on the walls" width="1280" height="720" loading="lazy" /></div>
            <h3>Live Museum</h3>
            <p>Follow Mook, Mush and five friends through West Garden. Chat with the artists, visit Moon Spring and play the stories they turn into cards at the Halo Factory.</p>
            <div className="actions"><a className="button" href={MUSEUM_URL}>Enter West Garden</a><a className="text-link" href={MUSEUM_URL + "#shop"}>Preview Garden Goods</a></div>
          </article>
          <article className="more-card">
            <div className="card-art"><HarborIllustration /></div>
            <h3>First Road <span className="card-tag">IN DEV</span></h3>
            <p>A playable RPG. Set out with a familiar and get to know the towns that keep the road alive.</p>
            <div className="actions"><Link className="button" to="/first-road">Visit First Road</Link></div>
          </article>
        </div>
      </div>
      <FaultyDoorway />
    </section>
    <section className="channel-banner wrap" aria-labelledby="hello-title">
      <h2 id="hello-title">Say hello</h2>
      <p>For work, questions or notes on the show, write to Mook.</p>
      <ContactLinks />
    </section>
  </>;
}
