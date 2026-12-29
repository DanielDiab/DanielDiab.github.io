import type { Metadata } from "next";
import PageLink from "@/components/PageLink";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import ChapterStory from "@/components/home/ChapterStory";
import ChapterStats from "@/components/home/ChapterStats";
import { chapter, chapterStory, events, photos, profile } from "@/lib/content";
import type { Locale } from "@/lib/i18n/locales";
import { shareMetadata } from "@/lib/site";

// The chapter's whole story: the figures, the five steps with their photos, and every event.
// The home page keeps one screen of it and links here.

const LEAD = "I lead the student chapter at Universidad de los Andes, where I teach what I build.";
const DESCRIPTION = `${chapter.role}. ${LEAD}`;

export const chapterMetadata = (locale: Locale): Metadata => ({
  title: chapter.name,
  description: DESCRIPTION,
  ...shareMetadata({ title: `${chapter.name} | ${profile.name}`, description: DESCRIPTION, locale, page: "ieee" }),
});

export default function ChapterPage({ locale }: { locale: Locale }) {
  return (
    <>
      <Nav locale={locale} />
      <article className="ieee field-brown">
        <header className="case-hero">
          <h1 className="display hero-load">{chapter.name}</h1>
          <div className="case-sub"><p className="hero-load" style={{ "--i": 2 } as React.CSSProperties}>{chapter.role}. {LEAD}</p></div>
        </header>
        <section className="ieee-body" aria-label="In figures" data-reveal><ChapterStats /></section>
        <section className="ieee-body" aria-label="How it went" data-reveal><ChapterStory steps={chapterStory} photos={photos} /></section>
        <section className="ieee-body cm-events" aria-labelledby="events-title" data-reveal>
          <h2 id="events-title" className="lab-h rise">Talks and events I organized</h2>
          <ol>
            {events.map((e, i) => (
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
          <span className="display">Back to the home page</span>
          <p>{profile.name}</p>
        </PageLink>
      </article>
      <Footer locale={locale} />
    </>
  );
}
