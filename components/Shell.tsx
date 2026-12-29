"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Exhibit } from "./Exhibition";
import PathLabel from "./PathLabel";
import RoomBoundary from "./RoomBoundary";
import { STILLS, STILL_BG } from "./Stills";
import InEnglish from "./InEnglish";
import PageLink from "./PageLink";
import type { Project } from "@/lib/content";
import { captionOf, fill } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locales";
import type { Texts } from "@/lib/i18n/types";
import { track } from "@/lib/analytics";
import { scrollMotion } from "@/lib/motion";

// The exhibition room, an extra near the end of the home page: six monitors, and a panel that slides in
// over them. The hash names the open panel, so links like /#charter open straight to it.

// Three.js only loads when the room comes near the screen; the Work chapter carries the content.
const Exhibition = dynamic(() => import("./Exhibition"), { ssr: false });

const PLACES = ["about", "selected-work", "ask", "skills", "path", "experience", "freelance", "certifications", "ieeextreme", "chapter", "talks", "exhibition", "hello"];
// Older links named panels that are now chapters of the page.
const MOVED: Record<string, string> = { "what-i-do": "ask", contact: "hello" };
// Where the room's own links lead when it can't run: the same projects are on the page.
const WITHOUT_ROOM = "selected-work";

function BogotaClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { timeZone: "America/Bogota", hour: "2-digit", minute: "2-digit" }));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return <time className="num" suppressHydrationWarning>{t || "--:--"}</time>;
}

function ProjectPanel({ locale, inEnglish, t, drawings, p, i, total, go }: { locale: Locale; inEnglish: string; t: Texts["home"]["room"]; drawings: Texts["home"]["drawings"]; p: Project; i: number; total: number; go: (d: number) => void }) {
  const Still = STILLS[p.slug];
  // a case without a version in this language shows what the home page knows, and links to the English one
  const story = p.story;
  const shots: NonNullable<Project["image"]>[] = [...(p.image ? [p.image] : []), ...(p.story?.gallery ?? [])];
  return (
    <article className="pp">
      {i < total && <p className="pp-count num">{fill(t.count, { i: String(i + 1).padStart(2, "0"), n: String(total).padStart(2, "0") })}</p>}
      <h2 className="display pp-name">{p.name}</h2>
      <p className="pp-kind">{p.kind}</p>
      <p className="pp-sum">{p.summary}</p>
      <dl className="pp-facts">
        <div><dt>{t.where}</dt><dd>{p.context}</dd></div>
        <div><dt>{t.when}</dt><dd className="num">{p.period}</dd></div>
        <div><dt>{t.status}</dt><dd>{p.status}</dd></div>
        {p.link && <div><dt>{t.link}</dt><dd><a href={p.link.href}><PathLabel text={p.link.label} /></a></dd></div>}
      </dl>
      <div className="pp-shots">
        {shots.length > 0
          ? shots.map((s) => (
              <figure key={s.src}>
                <img src={s.src} width={s.w} height={s.h} alt={s.alt} loading="lazy" />
                <figcaption>{captionOf(s)}</figcaption>
              </figure>
            ))
          : Still && <figure className="pp-still" style={{ background: STILL_BG[p.slug] }}><Still t={drawings} /></figure>}
      </div>
      {story && (
        <>
          <h3 className="pp-h">{t.problem}</h3>
          <p className="pp-text">{story.problem}</p>
          <h3 className="pp-h">{t.built}</h3>
          <ul className="pp-built">
            {story.built.map((b) => <li key={b.title}><b>{b.title}</b><span>{b.body}</span></li>)}
          </ul>
          {story.decision && (
            <div className="pp-call">
              <h3>{story.decision.title}</h3>
              <p>{story.decision.body}</p>
              {story.lesson && <p className="pp-lesson"><b>{t.change}</b> {story.lesson}</p>}
            </div>
          )}
          <h3 className="pp-h">{t.results}</h3>
          <ul className="pp-results">{story.results.map((r) => <li key={r}>{r}</li>)}</ul>
          <p className="pp-stack">{fill(t.stack, { list: story.stack.join(", ") })}</p>
        </>
      )}
      <div className="pp-actions">
        <PageLink locale={locale} page={p.page} className="btn">{t.openCase}<InEnglish when={!story} label={inEnglish} /></PageLink>
        <button type="button" className="btn btn-quiet" onClick={() => go(-1)}>{t.previous}</button>
        <button type="button" className="btn btn-quiet" onClick={() => go(1)}>{t.next}</button>
      </div>
    </article>
  );
}

export default function Shell({
  locale, inEnglish, t, drawings, cursor, status, projects, shown, exhibits, github,
}: {
  locale: Locale;
  inEnglish: string;
  t: Texts["home"]["room"];
  drawings: Texts["home"]["drawings"];
  cursor: string;
  /** the line at the top of the room */
  status: string;
  projects: Project[];
  /** how many of them, from the first, are on display; the rest only open by their own link */
  shown: number;
  exhibits: Exhibit[];
  github: React.ReactNode;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [narrow, setNarrow] = useState(false);
  const [inRoom, setInRoom] = useState(false);
  const [near, setNear] = useState(false);
  const [gone, setGone] = useState(false);
  const goneRef = useRef(false);
  const roomRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const valid = useCallback((id: string) => id === "work" || projects.some((p) => p.slug === id), [projects]);

  const show = useCallback((id: string | null) => {
    if (id && !valid(id)) id = null;
    if (id) lastFocus.current = document.activeElement as HTMLElement;
    if (id) track(`open-${id}`);
    setOpen(id);
    const url = id ? `#${id}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [valid]);

  useEffect(() => {
    // On load jump straight there; later hash changes glide.
    const fromHash = (e?: Event) => {
      const behavior: ScrollBehavior = e ? scrollMotion() : "instant";
      let h = window.location.hash.slice(1);
      h = MOVED[h] ?? h;
      if (goneRef.current && (h === "exhibition" || valid(h))) h = WITHOUT_ROOM;
      if (PLACES.includes(h)) { setOpen(null); document.getElementById(h)?.scrollIntoView({ behavior }); return; }
      setOpen(h && valid(h) ? h : null);
      if (h && valid(h)) roomRef.current?.scrollIntoView({ behavior });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    const mq = window.matchMedia("(max-width: 900px)");
    const n = () => setNarrow(mq.matches);
    n(); mq.addEventListener("change", n);
    const io = new IntersectionObserver(([e]) => setInRoom(e.isIntersecting && e.intersectionRatio > 0.5), { threshold: [0, 0.25, 0.5, 0.75, 1] });
    if (roomRef.current) io.observe(roomRef.current);
    const soon = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); soon.disconnect(); } }, { rootMargin: "600px 0px" });
    if (roomRef.current) soon.observe(roomRef.current);
    return () => { window.removeEventListener("hashchange", fromHash); mq.removeEventListener("change", n); io.disconnect(); soon.disconnect(); };
  }, [valid]);

  // The room failed: take it off the page, and send whoever came for one of its panels to the list.
  const onFail = useCallback(() => { goneRef.current = true; setOpen(null); setGone(true); }, []);
  useEffect(() => {
    if (!gone) return;
    document.documentElement.classList.add("no-room");
    const h = window.location.hash.slice(1);
    if (h === "exhibition" || valid(h)) document.getElementById(WITHOUT_ROOM)?.scrollIntoView({ behavior: "instant" });
    window.dispatchEvent(new Event("scroll")); // the header hides over the room; let it look again
    return () => document.documentElement.classList.remove("no-room");
  }, [gone, valid]);

  useEffect(() => {
    document.body.style.overflow = open && narrow ? "hidden" : "";
  }, [open, narrow]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) show(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, show]);

  useEffect(() => {
    if (open) { panelRef.current?.scrollTo(0, 0); panelRef.current?.focus({ preventScroll: true }); }
    else lastFocus.current?.focus?.();
  }, [open]);

  const pi = projects.findIndex((p) => p.slug === open);
  const go = (d: number) => show(projects[pi < shown ? (pi + d + shown) % shown : d > 0 ? 0 : shown - 1].slug);
  const hovered = projects.find((p) => p.slug === hover);
  const hoveredIndex = projects.findIndex((p) => p.slug === hover);
  if (gone) return null;
  return (
    <div ref={roomRef} id="exhibition" data-spot="" className={`app${open ? " has-panel" : ""}`}>
      <header className="topbar">
        <a href="#about" className="wordmark">Daniel Diab</a>
        <p className="status"><span>{status}</span><BogotaClock /></p>
      </header>

      {near && <RoomBoundary onFail={onFail}><Exhibition key={narrow ? "portrait" : "landscape"} cursor={cursor} exhibits={exhibits} onSelect={show} onHover={setHover} paused={(!!open && narrow) || !inRoom} shifted={!!open && !narrow} /></RoomBoundary>}

      <div className="intro">
        <h2 className="display">{t.title}</h2>
        <p>{t.lead}</p>
        <button type="button" className="btn btn-light" onClick={() => show("work")}>{t.list}</button>
      </div>

      <p className="hint" aria-live="polite">
        {hovered
          ? <><span className="num">{String(hoveredIndex + 1).padStart(2, "0")}</span> {hovered.name}, {hovered.kind.charAt(0).toLowerCase() + hovered.kind.slice(1)}</>
          : <>{t.hint}</>}
      </p>

      <aside ref={panelRef} className="panel" role="dialog" aria-modal="false" aria-label={pi >= 0 ? projects[pi].name : t.work} tabIndex={-1} hidden={!open}>
        <button type="button" className="panel-close" onClick={() => show(null)}>{t.closePanel}</button>
        {pi >= 0 && <ProjectPanel locale={locale} inEnglish={inEnglish} t={t} drawings={drawings} p={projects[pi]} i={pi} total={shown} go={go} />}
        {open === "work" && (
          <div className="pp">
            <h2 className="display pp-name pp-all">{t.work}</h2>
            <ol className="index">
              {projects.slice(0, shown).map((p, k) => (
                <li key={p.slug}>
                  <button type="button" onClick={() => show(p.slug)}>
                    <span className="num">{String(k + 1).padStart(2, "0")}</span>
                    <b>{p.name}</b>
                    <em>{p.kind}</em>
                    <span className="num">{p.period.replace(/^.*(\d{4}).*$/, "$1")}</span>
                  </button>
                </li>
              ))}
            </ol>
            {github}
          </div>
        )}
      </aside>

    </div>
  );
}
