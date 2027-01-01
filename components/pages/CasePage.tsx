import { notFound } from "next/navigation";
import InEnglish from "@/components/InEnglish";
import PageLink from "@/components/PageLink";
import PaletteDemo from "@/components/PaletteDemo";
import Tour from "@/components/Tour";
import Demo from "@/components/Demo";
import { STILLS, STILL_BG } from "@/components/Stills";
import { getContent } from "@/lib/content";
import { captionOf, fill } from "@/lib/i18n/format";
import { mailto, profile } from "@/lib/profile";
import PathLabel from "@/components/PathLabel";
import JsonLd from "@/components/JsonLd";
import type { Locale } from "@/lib/i18n/locales";
import { caseJsonLd } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Size a display title so it fits two lines: limited by total length and by its longest word.
const fit = (s: string) => {
  const longest = Math.max(...s.split(/\s+/).map((w) => w.length));
  const vw = Math.min(9, 150 / s.length, 88 / longest);
  return { fontSize: `min(var(--s-display), ${vw.toFixed(2)}vw)` } as React.CSSProperties;
};

export default function CasePage({ locale, slug }: { locale: Locale; slug: string }) {
  const c = getContent(locale);
  const { projects } = c;
  const t = c.t.casePage;
  const i = projects.findIndex((x) => x.slug === slug);
  const p = projects[i];
  if (!p?.story) notFound();
  const { brief, problem, built, decision, lesson, results, stack, note, gallery, tour, video } = p.story;
  const next = projects[(i + 1) % projects.length];
  const Still = STILLS[p.slug];

  return (
    <>
    <JsonLd data={caseJsonLd(locale, p)} />
    <Nav locale={locale} page={p.page} />
    <article>
      <header className="case-hero field-indigo" data-reveal>
        <h1 className="display hero-load" style={fit(p.name)}>{p.name}</h1>
        <div className="case-sub">
          <p className="hero-load" style={{ "--i": 2 } as React.CSSProperties}>{p.summary}</p>
          <dl className="case-facts hero-load" style={{ "--i": 3 } as React.CSSProperties}>
            <div><dt>{t.what}</dt><dd>{p.kind}</dd></div>
            <div><dt>{t.when}</dt><dd className="num">{p.period}</dd></div>
            <div><dt>{t.where}</dt><dd>{p.context}</dd></div>
            <div><dt>{p.link ? (p.link.href.includes("github.com") ? t.code : p.link.href.includes("behance") ? t.gallery : t.site) : t.status}</dt><dd>{p.link ? <a href={p.link.href}><PathLabel text={p.link.label} /></a> : p.status}</dd></div>
          </dl>
        </div>
      </header>

      <section id="brief" data-spot="" className="brief field-ink" aria-label={t.short}>
        {([[t.brief.problem, brief.problem], [t.brief.built, brief.built], [t.brief.result, brief.result, brief.note]] as const).map(([title, body, note]) => (
          <div key={title}><h2>{title}</h2><p>{body}</p>{note && <p className="brief-note">{note}</p>}</div>
        ))}
      </section>

      {video ? (
        <Demo video={video} t={t.video} />
      ) : tour && p.image ? (
        <div className="tour" style={{ "--bg": STILL_BG[p.slug] } as React.CSSProperties}><Tour image={p.image} t={t.tour} tour={tour} caption={p.image.caption && captionOf(p.image)} /></div>
      ) : (
        <>
          <div className={`case-still${p.image ? " has-img" : ""}`} style={{ "--bg": STILL_BG[p.slug] } as React.CSSProperties} data-reveal><div className="open" style={{ position: "absolute", inset: 0 }}>{p.image ? <img src={p.image.src} width={p.image.w} height={p.image.h} alt={p.image.alt} fetchPriority="high" style={p.slug === "paco" || p.image.fit ? { objectFit: "contain", objectPosition: "center", padding: p.image.fit ? "24px var(--m)" : undefined } : undefined} /> : <Still t={c.t.home.drawings} />}</div></div>
          {(p.image?.caption || p.image?.screenIn) && <p className="case-cap field-bone">{p.image.caption ? captionOf(p.image) : p.image.screenIn}</p>}
        </>
      )}

      <section id="problem" data-spot="" className="block field-bone" data-reveal>
        <h2 className="display rise">{t.problem}</h2>
        <p className="prose rise" style={{ "--i": 1 } as React.CSSProperties}>{problem}</p>
      </section>

      {p.slug === "chromatic" && (
        <section className="block field-bone" style={{ paddingTop: 0 }} data-reveal>
          <h2 className="display rise">{t.ramp}</h2>
          <div className="rise" style={{ "--i": 1 } as React.CSSProperties}><PaletteDemo label={t.hue} /></div>
        </section>
      )}

      {gallery && (
        <section id="screens" data-spot="" className="block field-bone gallery" style={{ paddingTop: 0 }} data-reveal>
          <h2 className="display rise">{t.screens}</h2>
          <div className={`shots shots-${p.slug}`}>
            {gallery.map((g, k) => (
              <figure key={g.src} className="rise" style={{ "--i": k + 1 } as React.CSSProperties}>
                <img src={g.src} width={g.w} height={g.h} alt={g.alt} loading="lazy" />
                <figcaption>{captionOf(g)}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section id="built" data-spot="" className="block field-bone" style={{ paddingTop: 0 }} data-reveal>
        <h2 className="display rise">{t.built}</h2>
        <ul className="built">
          {built.map((s, k) => (
            <li key={s.title} className="slide" style={{ "--i": k } as React.CSSProperties}><h3>{s.title}</h3><p>{s.body}</p></li>
          ))}
        </ul>
      </section>

      {(decision || lesson) && (
        <section id="decision" data-spot="" className="block field-gold decision" data-reveal>
          <h2 className="display rise">{t.call}</h2>
          <div>
            {decision && <><h3 className="rise" style={{ "--i": 1 } as React.CSSProperties}>{decision.title}</h3><p className="rise" style={{ "--i": 2 } as React.CSSProperties}>{decision.body}</p></>}
            {lesson && <p className="lesson rise" style={{ "--i": 3 } as React.CSSProperties}><b>{t.change}</b> {lesson}</p>}
          </div>
        </section>
      )}

      <section id="results" data-spot="" className="block field-bone" data-reveal>
        <h2 className="display rise">{t.results}</h2>
        <div>
          <ul className="results">{results.map((r, k) => <li key={r} className="slide" style={{ "--i": k } as React.CSSProperties}>{r}</li>)}</ul>
          <p className="stackline rise" style={{ "--i": 3 } as React.CSSProperties}>{fill(t.stack, { list: stack.join(", ") })}</p>
          {note && <p className="stackline rise" style={{ "--i": 4 } as React.CSSProperties}>{note}</p>}
        </div>
      </section>

      <div className="case-end field-ink">
        <PageLink locale={locale} page={next.page} className="next-case">
          <span className="display" style={fit(next.name)}>{next.name}</span>
          <p>{t.next}<InEnglish when={!next.story} label={c.t.common.inEnglish} /></p>
        </PageLink>
        <p className="case-end-acts">
          <a className="btn btn-light" href={mailto(c.mail)}>{c.t.common.email}</a>
          <a className="btn" href={profile.resume} download>{c.t.common.resume}</a>
        </p>
      </div>
    </article>
    <Footer locale={locale} />
    </>
  );
}
