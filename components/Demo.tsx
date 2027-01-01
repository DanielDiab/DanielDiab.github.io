"use client";

import { useEffect, useRef, useState } from "react";

// A case study's lead picture that can play a real video, with the browser's controls to pause and go back.
// Until someone presses the button the page only has the still: the video element doesn't exist, so nothing of it
// downloads. Like the tour (Tour.tsx) it never starts by itself, and without script the still stays.

type Props = {
  video: { src: string; w: number; h: number; poster: string; label: string; alt: string; still: string; scenes: string[]; note: string };
  t: { title: string; pause: string; failed: string };
};

export default function Demo({ video, t }: Props) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => setReady(true), []);

  const press = () => {
    const v = ref.current;
    if (!v) { setFailed(false); setOpen(true); }
    else if (v.paused) v.play().catch(() => {}); // a failed load is told by onError
    else v.pause();
  };
  const fail = () => { setOpen(false); setPlaying(false); setFailed(true); };

  return (
    <section className="demo field-bone" aria-label={t.title}>
      <div className="demo-pic">
        {open ? (
          <video
            ref={ref} src={video.src} poster={video.poster} width={video.w} height={video.h} aria-label={video.alt}
            controls autoPlay muted playsInline
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={fail}
          />
        ) : (
          <img src={video.poster} width={video.w} height={video.h} alt={video.still} fetchPriority="high" />
        )}
      </div>
      <div className="demo-act">
        {ready && (
          <button type="button" className="btn btn-ink" onClick={press}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M7 4.5v15L20 12z"} fill="currentColor" /></svg>
            {playing ? t.pause : video.label}
          </button>
        )}
        <p role="status">{failed && t.failed}</p>
      </div>
      <div className="demo-text">
        <ol>{video.scenes.map((s) => <li key={s}>{s}</li>)}</ol>
        <p>{video.note}</p>
      </div>
    </section>
  );
}
