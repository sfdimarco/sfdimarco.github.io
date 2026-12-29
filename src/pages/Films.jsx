import { useRef, useState } from "react";
import FilmPlayer from "../components/FilmPlayer";
import { FILMS, SEASON } from "../content/films";
import { usePageTitle } from "../lib/usePageTitle";

function Season() {
  const top = useRef(null);
  // `cue` goes up each time an episode is asked for, so picking the same one again restarts it
  const [now, setNow] = useState({ at: 0, cue: 0 });
  const episode = SEASON.episodes[now.at];
  const show = (at) => setNow(({ cue }) => ({ at, cue: cue + 1 }));
  const pick = (at) => { show(at); top.current.scrollIntoView({ block: "start" }); };
  return <section className="season" aria-labelledby="season-title">
    <div className="season-stage" ref={top}>
      <FilmPlayer title={`${SEASON.title}, episode ${now.at + 1}: ${episode.title}`} image={now.cue ? episode.image : SEASON.image} files={episode.files} cue={now.cue} eager
        onEnded={() => { if (now.at < SEASON.episodes.length - 1) show(now.at + 1); }} />
      <p className="season-now" aria-live="polite"><b>{now.at + 1}. {episode.title}</b> {episode.line}</p>
    </div>
    <div className="season-copy"><p className="film-length">{SEASON.length}</p><h2 id="season-title">{SEASON.title}</h2><p>{SEASON.description}</p></div>
    <ol className="season-episodes">{SEASON.episodes.map((item, i) => <li key={item.title}>
      <button onClick={() => pick(i)} aria-pressed={i === now.at} aria-label={`Play episode ${i + 1}, ${item.title}`}>
        <img src={item.image} alt="" width="640" height="360" loading="lazy" />
        <span className="season-name"><b>{i + 1}. {item.title}</b><span>{item.length}</span></span>
      </button>
    </li>)}</ol>
  </section>;
}

export default function Films() {
  usePageTitle("Films");
  return <div className="wrap page">
    <header className="page-heading"><h1>Films</h1><p>Music, no voices. Turn the sound on.</p></header>
    <Season />
    <div className="film-list">{FILMS.map(film => <article className="film" id={`film-${film.id}`} key={film.id}>
      <FilmPlayer title={film.title} image={film.image} files={film.files} />
      <div className="film-copy"><p className="film-length">{film.length}{film.flashing && <span className="card-tag">FLASHING PICTURES</span>}</p><h2>{film.title}</h2><p>{film.description}</p></div>
    </article>)}</div>
  </div>;
}
