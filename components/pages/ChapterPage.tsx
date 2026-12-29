import { notFound } from "next/navigation";
import PageLink from "@/components/PageLink";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import ChapterStory from "@/components/home/ChapterStory";
import ChapterStats from "@/components/home/ChapterStats";
import { getContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n/locales";
import { CHAPTER_NAME, profile } from "@/lib/profile";

// The chapter's whole story: the figures, the five steps with their photos, and every event.
// The home page keeps one screen of it and links here.

export default function ChapterPage({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const { ieee, t } = c;
  if (!ieee) notFound();
  const { role, lead } = t.common.chapter;
  return (
    <>
      <Nav locale={locale} page="ieee" />
      <article className="ieee field-brown">
        <header className="case-hero">
          <h1 className="display hero-load">{CHAPTER_NAME}</h1>
          <div className="case-sub"><p className="hero-load" style={{ "--i": 2 } as React.CSSProperties}>{role}. {lead}</p></div>
        </header>
        <section className="ieee-body" aria-label={ieee.figures} data-reveal><ChapterStats c={c} /></section>
        <section className="ieee-body" aria-label={ieee.story} data-reveal><ChapterStory t={{ swipe: ieee.swipe, swiped: ieee.swiped }} steps={ieee.steps} photos={ieee.photos} /></section>
        <section className="ieee-body cm-events" aria-labelledby="events-title" data-reveal>
          <h2 id="events-title" className="lab-h rise">{t.home.community.eventsTitle}</h2>
          <ol>
            {ieee.events.map((e, i) => (
              <li key={e.what} className="rise" style={{ "--i": i } as React.CSSProperties}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <b>{e.what}</b>
                <em>{e.where}</em>
                <p>{e.detail}</p>
              </li>
            ))}
          </ol>
        </section>
        <PageLink locale={locale} page="home" hash="#chapter" className="next-case field-ink">
          <span className="display">{ieee.back}</span>
          <p>{profile.name}</p>
        </PageLink>
      </article>
      <Footer locale={locale} />
    </>
  );
}
