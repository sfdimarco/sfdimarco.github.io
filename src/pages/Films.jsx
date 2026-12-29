import { useRef, useState } from "react";
import FilmPlayer from "../components/FilmPlayer";
import FilmsHead from "../components/FilmsHead";
import { FILMS, SEASONS } from "../content/films";
import { usePageTitle } from "../lib/usePageTitle";

function Season({ season, eager }) {
  const top = useRef(null);
  // `cue` goes up each time an episode is asked for, so picking the same one again restarts it
  const [now, setNow] = useState({ at: 0, cue: 0 });
  const episode = season.episodes[now.at];
  const show = (at) => setNow(({ cue }) => ({ at, cue: cue + 1 }));
  const pick = (at) => { show(at); top.current.scrollIntoView({ block: "start" }); };
  return <section className="season" id={season.id} aria-labelledby={`${season.id}-title`}>
    <div className="season-stage" ref={top}>
      <FilmPlayer title={`${season.title}, episode ${episode.number}: ${episode.title}`} image={now.cue ? episode.image : season.image} files={episode.files} youtube={episode.youtube} cue={now.cue} eager={eager}
        onEnded={() => { if (now.at < season.episodes.length - 1) show(now.at + 1); }} />
      <p className="season-now" aria-live="polite"><b>{episode.number}. {episode.title}</b> {episode.line}</p>
    </div>
    <div className="season-copy"><p className="film-length">{season.length}{season.flashing && <span className="card-tag">FLASHING PICTURES</span>}</p><h2 id={`${season.id}-title`}>{season.title}</h2><p>{season.description}</p>{season.note && <p className="season-note">{season.note}</p>}</div>
    <ol className="season-episodes">{season.episodes.map((item, i) => <li key={item.title}>
      <button onClick={() => pick(i)} aria-pressed={i === now.at} aria-label={`Play episode ${item.number}, ${item.title}`}>
        <img src={item.image} alt="" width="640" height="360" loading="lazy" />
        <span className="season-name"><b>{item.number}. {item.title}</b><span>{item.length}</span></span>
      </button>
    </li>)}</ol>
  </section>;
}

export default function Films() {
  usePageTitle("Films");
  return <><FilmsHead /><div className="wrap page">
    {SEASONS.map((season, i) => <Season season={season} eager={!i} key={season.id} />)}
    <div className="film-list">{FILMS.map(film => <article className="film" id={`film-${film.id}`} key={film.id}>
      <FilmPlayer title={film.title} image={film.image} files={film.files} youtube={film.youtube} />
      <div className="film-copy"><p className="film-length">{film.length}{film.flashing && <span className="card-tag">FLASHING PICTURES</span>}</p><h2>{film.title}</h2><p>{film.description}</p></div>
    </article>)}</div>
  </div></>;
}
