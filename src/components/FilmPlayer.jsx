import { useEffect, useRef, useState } from "react";

const pauseOthers = (event) => {
  for (const video of document.querySelectorAll("video")) if (video !== event.currentTarget) video.pause();
  for (const frame of document.querySelectorAll(".film-player iframe")) if (frame !== event.currentTarget) tell(frame, { event: "command", func: "pauseVideo", args: [] });
};
const YOUTUBE = "https://www.youtube-nocookie.com";
const tell = (frame, message) => frame.contentWindow?.postMessage(JSON.stringify(message), YOUTUBE);

export default function FilmPlayer({ youtube, ...film }) {
  return youtube ? <YouTubeFilm videoId={youtube} {...film} /> : <FileFilm {...film} />;
}

function Poster({ title, image, eager, onClick }) {
  return <button className="video-poster" onClick={onClick} aria-label={`Play ${title}`}>
    <img src={image} alt="" loading={eager ? "eager" : "lazy"} />
    <span className="play-button" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M12 7 L26 16 L12 25 Z" /></svg></span>
  </button>;
}

// The same player for a film on YouTube. YouTube reports back by message, which is how the next episode knows when to start.
function YouTubeFilm({ videoId, title, image, cue = 0, onEnded, eager = false }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const ended = useRef(onEnded);
  ended.current = onEnded;
  useEffect(() => { if (cue) setStarted(true); }, [cue]);
  useEffect(() => {
    if (!started) return;
    let done = false;
    const hear = (event) => {
      if (event.origin !== YOUTUBE || event.source !== ref.current?.contentWindow) return;
      let state;
      try { const { info } = JSON.parse(event.data); state = info?.playerState ?? info; } catch { return; }
      if (state === 1) { done = false; pauseOthers({ currentTarget: ref.current }); }
      if (state === 0 && !done) { done = true; ended.current?.(); }
    };
    window.addEventListener("message", hear);
    return () => window.removeEventListener("message", hear);
  }, [started, videoId, cue]);
  return (
    <div className="video-player film-player">
      {started ? <iframe ref={ref} key={`${videoId} ${cue}`} src={`${YOUTUBE}/embed/${videoId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
        title={title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
        onLoad={() => tell(ref.current, { event: "listening", id: videoId })} />
        : <Poster title={title} image={image} eager={eager} onClick={() => setStarted(true)} />}
    </div>
  );
}

// Plays a film from a file on this site. Looks like YouTubeEmbed until it is pressed; nothing but the picture loads before that.
// `cue` starts it from outside: raise the number and it loads `files` and plays.
function FileFilm({ title, image, files, cue = 0, onEnded, eager = false }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  const play = () => {
    setStarted(true);
    ref.current.play()?.catch(() => {}); // refused by the browser: the controls are showing, so it can be pressed again
  };
  useEffect(() => {
    if (!cue) return;
    setFailed(false);
    ref.current.load();
    play();
  }, [cue, files]);

  return (
    <div className="video-player film-player">
      <video ref={ref} poster={started ? image : undefined} controls={started} playsInline preload="none" aria-label={title} tabIndex={started ? 0 : -1} onPlay={pauseOthers} onEnded={onEnded}>
        {files.map((file, i) => <source key={file.src} src={file.src} type={file.type} onError={i === files.length - 1 ? () => setFailed(true) : undefined} />)}
      </video>
      {!started && <Poster title={title} image={image} eager={eager} onClick={play} />}
      {failed && <p className="film-failed" role="alert">This film didn’t load. <a href={files[files.length - 1].src}>Open it by itself</a></p>}
    </div>
  );
}
