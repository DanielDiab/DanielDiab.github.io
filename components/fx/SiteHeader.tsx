"use client";

import { useEffect, useState } from "react";
import type { Texts } from "@/lib/i18n/types";
import { scrollMotion } from "@/lib/motion";

// The guide for the scroll story: the chapters in order, the one you're in, and how far along you are.
// The 3D room sits between Community and Contact as an extra: it has no number, and this bar steps aside in it.

const CHAPTERS = [
  { id: "about", n: "01", key: "about" },
  { id: "selected-work", n: "02", key: "work" },
  { id: "ask", n: "03", key: "ask" },
  { id: "skills", n: "04", key: "skills" },
  { id: "path", n: "05", key: "path" },
  { id: "chapter", n: "06", key: "community" },
  { id: "hello", n: "07", key: "contact" },
] as const;

type Props = { /** the EN / ES button */ lang: React.ReactNode; t: Texts["home"]["header"]; email: string; mail: string; resume: string; acts: { email: string; resume: string } };

export default function SiteHeader({ lang, t, email, mail, resume, acts }: Props) {
  const [active, setActive] = useState<string>("about");
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  // the phone's chapter menu; the desktop never shows it
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      setSolid(y > 40);
      const max = document.documentElement.scrollHeight - vh;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
      let current: string = "about";
      for (const c of CHAPTERS) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < vh * 0.45) current = c.id;
      }
      setActive(current);
      const room = document.getElementById("exhibition")?.getBoundingClientRect();
      setHidden(!!room && room.top < vh * 0.35 && room.bottom > vh * 0.5);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!menu) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [menu]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: scrollMotion() });
    history.replaceState(null, "", id === "about" ? window.location.pathname : `#${id}`);
  };

  const idx = CHAPTERS.findIndex((c) => c.id === active);

  return (
    <header className={`sh${solid ? " solid" : ""}${hidden ? " away" : ""}`}>
      <a href="#about" className="wordmark sh-mark" onClick={(e) => go(e, "about")}>Daniel Diab</a>
      <nav className="sh-nav" aria-label={t.label}>
        {CHAPTERS.slice(1).map((c) => (
          <a key={c.id} href={`#${c.id}`} className={active === c.id ? "on" : ""} aria-current={active === c.id ? "true" : undefined} onClick={(e) => go(e, c.id)}>
            <span className="num">{c.n}</span>{t.chapters[c.key]}
          </a>
        ))}
      </nav>
      {lang}
      <button type="button" className="sh-now num" aria-expanded={menu} aria-controls="sh-menu" onClick={() => setMenu((m) => !m)}>
        <span>{CHAPTERS[idx].n}</span><span className="sh-of"> / {CHAPTERS[CHAPTERS.length - 1].n}</span> <b>{t.chapters[CHAPTERS[idx].key]}</b>
        <i aria-hidden="true" className={menu ? "x" : ""} />
        <em className="sr">{menu ? t.close : t.open}</em>
      </button>
      <a className="sh-cta sh-cv" href={resume} download>{acts.resume}</a>
      <a className="sh-cta" href={mail}>{acts.email}</a>
      <span className="sh-bar" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div id="sh-menu" className={`sh-menu${menu ? " open" : ""}`} inert={!menu}>
        <nav aria-label={t.label}>
          <ol>
            {CHAPTERS.map((c, i) => (
              <li key={c.id} style={{ "--i": i } as React.CSSProperties}>
                <a href={`#${c.id}`} className={active === c.id ? "on" : ""} aria-current={active === c.id ? "true" : undefined} onClick={(e) => go(e, c.id)}>
                  <span className="num">{c.n}</span><b className="display">{t.chapters[c.key]}</b>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="sh-menu-acts">
          <a className="btn sh-menu-mail" href={mail}>{email}</a>
          <a className="btn btn-light sh-menu-cv" href={resume} download>{acts.resume}</a>
        </div>
      </div>
    </header>
  );
}
