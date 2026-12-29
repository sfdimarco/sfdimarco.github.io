import { useEffect, useRef, useState } from "react";

const calm = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// A short silent clip that loops while it is on screen. Files: public/clips/<name>.mp4 and .jpg (its first picture).
// It loads when it comes near, has its own pause button, and waits for a press when the visitor asks for less motion.
// `wide` names a bigger copy for big screens.
export default function Loop({ name, wide, alt }) {
  const ref = useRef(null);
  const held = useRef(false); // the visitor pressed pause
  const [playing, setPlaying] = useState(false);
  const [src] = useState(() => `/clips/${wide && window.innerWidth > 1000 ? wide : name}.mp4`);
  const poster = `/clips/${name}.jpg`;

  useEffect(() => {
    held.current = calm();
    if (!("IntersectionObserver" in window)) return;
    const watch = new IntersectionObserver(([entry]) => {
      const video = ref.current;
      if (!video) return;
      if (entry.isIntersecting && !held.current) video.play()?.catch(() => {});
      else video.pause();
    }, { threshold: 0.35 });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [name]);

  const toggle = () => {
    held.current = !ref.current.paused;
    if (held.current) ref.current.pause();
    else ref.current.play()?.catch(() => {});
  };

  return <div className="loop">
    <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" aria-label={alt} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <button onClick={toggle} aria-label={playing ? "Pause the clip" : "Play the clip"}><svg viewBox="0 0 32 32" aria-hidden="true"><path d={playing ? "M9 7h5v18H9z M18 7h5v18h-5z" : "M12 7 L26 16 L12 25 Z"} /></svg></button>
  </div>;
}
