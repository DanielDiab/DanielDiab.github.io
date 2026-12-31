"use client";

import { useEffect, useState } from "react";

// A case study's lead picture that can play a short recording of the product. The recording is an animated
// WebP, so it needs nothing beyond the images the site already allows, and it only downloads when asked for.
// It never starts by itself, and the same button stops it. Without script the still stays.

type Shot = { src: string; w: number; h: number; alt: string };

export default function Tour({ image, tour, caption, t }: { t: { stop: string; loading: string; failed: string }; image: Shot; tour: { src: string; alt: string; label: string }; caption?: string }) {
  const [state, setState] = useState<"still" | "loading" | "playing" | "failed">("still");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (state !== "loading") return;
    const i = new Image();
    i.onload = () => setState("playing");
    i.onerror = () => setState("failed");
    i.src = tour.src;
    return () => { i.onload = i.onerror = null; };
  }, [state, tour.src]);

  const on = state === "playing" || state === "loading";
  return (
    <>
      <div className="tour-pic">
        <img src={state === "playing" ? tour.src : image.src} width={image.w} height={image.h} alt={state === "playing" ? tour.alt : image.alt} fetchPriority="high" />
      </div>
      <div className="tour-bar field-bone">
        {ready && (
          <button type="button" className="btn btn-ink" onClick={() => setState(on ? "still" : "loading")}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{on ? <rect x="6" y="6" width="12" height="12" fill="currentColor" /> : <path d="M7 4.5v15L20 12z" fill="currentColor" />}</svg>
            {state === "playing" ? t.stop : state === "loading" ? t.loading : tour.label}
          </button>
        )}
        <p>{caption}{state === "failed" && ` ${t.failed}`}</p>
      </div>
    </>
  );
}
