import { useEffect, useRef, useState } from "react";

const pauseOthers = (event) => {
  for (const video of document.querySelectorAll("video")) if (video !== event.currentTarget) video.pause();
};

// Plays a film from a file on this site. Looks like YouTubeEmbed until it is pressed; nothing but the picture loads before that.
// `cue` starts it from outside: raise the number and it loads `files` and plays.
export default function FilmPlayer({ title, image, files, cue = 0, onEnded, eager = false }) {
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
      {!started && <button className="video-poster" onClick={play} aria-label={`Play ${title}`}>
        <img src={image} alt="" loading={eager ? "eager" : "lazy"} />
        <span className="play-button" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M12 7 L26 16 L12 25 Z" /></svg></span>
      </button>}
      {failed && <p className="film-failed" role="alert">This film didn’t load. <a href={files[files.length - 1].src}>Open it by itself</a></p>}
    </div>
  );
}
