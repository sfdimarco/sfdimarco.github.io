import { useRef, useState } from "react";
import Actor from "../components/Actor";
import PageTitle from "../components/PageTitle";
import TownHead from "../components/TownHead";
import YouTubeEmbed from "../components/YouTubeEmbed";
import { episodes, watchUrl } from "../content/episodes";
import { CHANNEL_URL } from "../content/show";
import { formatDate } from "../lib/formatDate";
import { usePageTitle } from "../lib/usePageTitle";

const PICTURES = episodes.map(episode => `https://i.ytimg.com/vi/${episode.videoId}/mqdefault.jpg`);

export default function Episodes() {
  usePageTitle("Episodes");
  const [on, setOn] = useState(null), rows = useRef([]);
  const goTo = () => { const row = rows.current[on]; row.scrollIntoView({ block: "start" }); row.focus({ preventScroll: true }); };
  return <>
    <TownHead className="town-episodes" title={<PageTitle text="Episodes" act="tune" most={132} />} stage={<Actor who="tvgurl" data={PICTURES} onSay={setOn} label="TV Gurl. Change the channel" />}>
      <p className="town-lead">The cartoons, newest first. Watch here or on YouTube.</p>
      <p className="now-on" aria-live="polite">{on === null ? "Tap TV Gurl to flip the channel." : <><b>Channel {episodes.length - on}: {episodes[on].title}</b> <button type="button" className="text-link link-button" onClick={goTo}>Watch this one</button></>}</p>
    </TownHead>
    <div className="wrap page">
      <div className="episode-list">{episodes.map((episode, i) => <article className="episode-row" key={episode.id} ref={el => { rows.current[i] = el; }} tabIndex={-1}>
        <YouTubeEmbed videoId={episode.videoId} title={episode.title} eager={i === 0} />
        <div className="episode-copy"><time dateTime={episode.publishedAt}>{formatDate(episode.publishedAt)}</time><h2>{episode.title}</h2><p>{episode.description}</p><a className="text-link" href={watchUrl(episode.videoId)} target="_blank" rel="noreferrer">Watch on YouTube<span className="sr-only">: {episode.title}</span></a></div>
      </article>)}</div>
      <a className="button" href={CHANNEL_URL} target="_blank" rel="noreferrer">Follow the channel</a>
    </div>
  </>;
}
