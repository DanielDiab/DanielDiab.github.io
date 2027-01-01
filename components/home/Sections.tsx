import AgentTrace from "@/components/AgentTrace";
import CommandList from "@/components/CommandList";
import CopyEmail from "@/components/CopyEmail";
import CountUp from "@/components/CountUp";
import InEnglish from "@/components/InEnglish";
import PageLink from "@/components/PageLink";
import { STILLS } from "@/components/Stills";
import CertTabs from "./CertTabs";
import ChapterStats from "./ChapterStats";
import KineticName from "./KineticName";
import SkillMap from "./SkillMap";
import { BogotaTime } from "./BogotaTime";
import type { Content } from "@/lib/content";
import { existsIn, type PageId } from "@/lib/i18n/locales";
import { CHAPTER_NAME, mailto, profile } from "@/lib/profile";

// The home page's chapters, in reading order. Each one is a flat field of one colour.
// `c` is everything the site says and shows in the language of the page (lib/content.ts).

type Props = { c: Content };

const SCHOOL = "Universidad de los Andes";

const css = (v: Record<string, string | number>) => v as React.CSSProperties;

/** A heading whose words rise out of a mask when the section scrolls in. */
function Split({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="sw"><span style={css({ "--i": i + delay })}>{w}</span></span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>;

export function ChapterHead({ n, label, title, lead, id }: { n: string; label: string; title: string; lead?: React.ReactNode; id: string }) {
  return (
    <header className="chh">
      <p className="chh-n rise"><span className="num">{n}</span><span>{label}</span></p>
      <h2 id={id} className="display chh-t"><Split text={title} /></h2>
      {lead && <p className="chh-lead rise" style={css({ "--i": 3 })}>{lead}</p>}
    </header>
  );
}

/* ---------- 01 intro ---------- */

// Each figure links to what backs it.
const HERO_STATS: { key: "ieeextreme" | "mcp" | "cost" | "chapter"; hash?: string; page?: PageId }[] = [
  { key: "ieeextreme", hash: "#ieeextreme" },
  { key: "mcp", page: "work/charter" },
  { key: "cost", hash: "#freelance" },
  { key: "chapter", hash: "#chapter" },
];

const HERO_WORK: { key: "charter" | "kith"; name: string; page: PageId }[] = [
  { key: "charter", name: "Charter", page: "work/charter" },
  { key: "kith", name: "Kith", page: "work/kith" },
];

export function Hero({ c }: Props) {
  const { locale, t: { common, home: { hero: t } } } = c;
  return (
    <section id="about" data-spot="" className="hero2 field-indigo" data-progress="exit" aria-label={t.label}>
      <div className="h2-top hl" style={css({ "--i": 0 })}>
        <p className="h2-avail"><i aria-hidden="true" />{c.statusShort}</p>
        <p className="h2-where">Bogotá <BogotaTime /></p>
      </div>

      <KineticName first="Daniel" last="Diab" photo="/img/portrait.jpg" fullName={profile.fullName} portrait={t.portrait} />

      <div className="h2-foot">
        <div className="h2-lead-wrap">
          <p className="h2-role hl" style={css({ "--i": 1 })}><b>{common.role}</b> <span>{t.focus}</span></p>
          <p className="h2-lead hl" style={css({ "--i": 2 })}>{t.sentence}</p>
          <p className="h2-acts hl" style={css({ "--i": 3 })}>
            <a className="btn btn-light" href={mailto(c.mail)}>{common.email}</a>
            <a className="btn" href={profile.resume} download>{common.resume}</a>
          </p>
        </div>
        <div className="h2-proof">
          <ul className="h2-work">
            {HERO_WORK.map((w, i) => (
              <li key={w.name} className="hl" style={css({ "--i": i + 3 })}>
                <PageLink locale={locale} page={w.page}>
                  <span><b>{w.name}:</b> {t[w.key]}</span>
                  <Arrow />
                </PageLink>
              </li>
            ))}
          </ul>
          <ul className="h2-stats">
            {HERO_STATS.map((s, i) => {
              const { big, small } = t.stats[s.key];
              const body = <><CountUp value={big} className="num" /> <span>{small}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="3" /></svg></>;
              return (
                <li key={s.key} className="hl" style={css({ "--i": i + 5 })}>
                  {s.page ? <PageLink locale={locale} page={s.page}>{body}</PageLink> : <a href={s.hash}>{body}</a>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 work ---------- */

const pad = (i: number) => String(i + 1).padStart(2, "0");

// The projects shown large. Charter shows its drawing, as in the skill map and the room: a terminal can't be read at this size.
const LARGE = ["kith", "charter"];
const DRAWN = new Set(["charter"]);

export function Work({ c }: Props) {
  const { locale, projects, onDisplay, t: { common: { inEnglish }, home: { work: t, cursor, drawings, header } } } = c;
  const large = onDisplay.filter((p) => LARGE.includes(p.slug));
  const rest = onDisplay.filter((p) => !LARGE.includes(p.slug));
  return (
    <section className="ch ch-work field-gold" aria-labelledby="work-title" data-reveal>
      <span id="selected-work" data-spot="" className="anchor" />
      <ChapterHead id="work-title" n="02" label={header.chapters.work} title={t.title} lead={t.lead} />
      <ul className="wk">
        {large.map((p, i) => {
          const Still = DRAWN.has(p.slug) ? STILLS[p.slug] : undefined;
          return (
            <li key={p.slug} className="rise" style={css({ "--i": i + 1 })}>
              <PageLink locale={locale} page={p.page} className="wk-card" data-cursor={cursor.view}>
                {/* decorative: the card already names the project and says what it is */}
                <span className={`wk-shot wk-${p.slug}`} aria-hidden="true">{Still ? <Still t={drawings} /> : p.image && <img src={p.image.src} width={p.image.w} height={p.image.h} alt="" loading="lazy" />}</span>
                <span className="wk-top"><span className="num wk-n">{pad(projects.indexOf(p))}</span><b className="wk-name">{p.name}</b><span className="wk-kind">{p.kind}</span></span>
                <span className="wk-res">
                  <b className="num">{p.figure}</b>
                  <span>{p.highlight.text}{p.highlight.note && <em>{p.highlight.note}</em>}</span>
                </span>
                <span className="wk-foot"><span className="wk-tech">{p.tech.join(" · ")}</span><span className="pl-go"><span>{t.go}<InEnglish when={!p.story} label={inEnglish} /></span><Arrow /></span></span>
              </PageLink>
            </li>
          );
        })}
      </ul>
      <ul className="pl-list">
        {rest.map((p, i) => (
          <li key={p.slug} className="rise" style={css({ "--i": i })}>
            <PageLink locale={locale} page={p.page} className="pl-row" data-cursor={cursor.view}>
              <span className="num pl-n">{pad(projects.indexOf(p))}</span>
              <b className="pl-name">{p.name}</b>
              <span className="pl-kind">{p.kind}<span className="pl-tech">{p.tech.join(" · ")}</span></span>
              <span className="pl-res">{p.highlight.text}</span>
              <span className="pl-go"><span className="pl-go-t">{t.go}<InEnglish when={!p.story} label={inEnglish} /></span><Arrow /></span>
            </PageLink>
          </li>
        ))}
      </ul>
      <p className="pl-note room-only"><a href="#exhibition">{t.room}</a></p>
    </section>
  );
}

/* ---------- 03 ask ---------- */

export function Ask({ c, fallback }: Props & { fallback: string[] }) {
  const { ask: t, trace, header } = c.t.home;
  return (
    <section className="ch ch-ask field-bone" aria-labelledby="ask-title" data-reveal>
      <span id="ask" data-spot="" className="anchor" />
      <ChapterHead
        id="ask-title" n="03" label={header.chapters.ask} title={t.title}
        lead={t.lead}
      />
      <div className="lab">
        <div className="lab-ask rise">
          <CommandList inEnglish={c.t.common.inEnglish} locale={c.locale} t={t} capabilities={c.capabilities} fallback={fallback} mail={mailto(c.mail)} />
        </div>
        <div className="lab-trace rise" style={css({ "--i": 1 })}>
          <h3 className="lab-h">{trace.title}</h3>
          <p className="lab-p">{trace.lead}</p>
          <AgentTrace locale={c.locale} t={trace} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 skills ---------- */

export function Skills({ c }: Props) {
  const { skills: t, header, cursor, drawings } = c.t.home;
  const cards = c.projects.map((p) => ({ slug: p.slug, off: p.offDisplay, name: p.name, kind: p.kind, page: p.page, image: p.closeup ?? (p.image && !p.image.fit ? { src: p.image.src, w: p.image.w, h: p.image.h } : undefined) }));
  return (
    <section className="ch ch-skills field-ink" aria-labelledby="skills-title" data-reveal>
      <span id="skills" data-spot="" className="anchor" />
      <ChapterHead id="skills-title" n="04" label={header.chapters.skills} title={t.title} lead={t.lead} />
      <div className="rise"><SkillMap inEnglish={c.t.common.inEnglish} locale={c.locale} t={t} view={cursor.view} drawings={drawings} groups={c.skillGroups} cards={cards} /></div>
      <p className="sm-toolbox rise"><b>{t.toolbox}</b> {c.toolbox.join(", ")}.</p>
    </section>
  );
}

/* ---------- 05 experience ---------- */

export function Path({ c }: Props) {
  const { common, home: { path: t, header } } = c.t;
  return (
    <section className="ch ch-path field-bone" aria-labelledby="path-title" data-reveal>
      <span id="path" data-spot="" className="anchor" />
      <span id="experience" className="anchor" />
      <ChapterHead id="path-title" n="05" label={header.chapters.path} title={t.title} lead={t.lead} />
      <div className="pa-grid">
        <ol className="tl" data-progress>
          {c.roles.map((r, i) => (
            <li key={r.title + r.org} id={r.id} className="slide" style={css({ "--i": i })}>
              <time className="num">{r.when}</time>
              <div>
                <b>{r.title}</b>
                <span>{r.org}</span>
                <p>{r.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="pa-side">
          <aside className="pa-edu rise" style={css({ "--i": 2 })} aria-label={t.education}>
            <p className="pa-edu-k">{t.education}</p>
            <h3>{t.masters.degree}</h3>
            <p>{SCHOOL} · {t.masters.when}</p>
            <h3 className="pa-edu-next">{t.degree}</h3>
            <p>{SCHOOL}</p>
            <dl>
              <div><dt>{t.whenLabel}</dt><dd>{t.when}</dd></div>
              <div><dt>{t.minorLabel}</dt><dd>{t.minor}</dd></div>
              <div><dt>{t.languagesLabel}</dt><dd>{common.languages}</dd></div>
            </dl>
          </aside>
          <div className="pa-certs">
            <span id="certifications" className="anchor" />
            <span id="ieeextreme" className="anchor" />
            <h3 className="lab-h rise">{t.certifications}</h3>
            <div className="rise" style={css({ "--i": 1 })}><CertTabs t={{ label: t.certsLabel, verify: t.verify }} groups={c.credentials} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 community ---------- */

// One screen: the figures, one photo and three events. The whole story lives on /ieee/.
export function Community({ c }: Props) {
  const { common: { chapter, inEnglish }, home: { community: t, header } } = c.t;
  return (
    <section className="ch ch-community field-brown" aria-labelledby="chapter-title" data-reveal>
      <span id="chapter" data-spot="" className="anchor" />
      <span id="talks" className="anchor" />
      <ChapterHead
        id="chapter-title" n="06" label={header.chapters.community} title={CHAPTER_NAME}
        lead={<>{chapter.role}. {chapter.lead}</>}
      />
      <div className="cm">
        <figure className="cm-photo rise" style={css({ "--i": 1 })}>
          <img src={c.board.src} width={c.board.w} height={c.board.h} alt={c.board.alt} loading="lazy" />
          <figcaption>{c.board.caption}</figcaption>
        </figure>
        <div className="cm-side">
          <ChapterStats c={c} />
          <h3 id="talks-title" className="lab-h cm-h rise" style={css({ "--i": 3 })}>{t.eventsTitle}</h3>
          <ul className="cm-top" aria-labelledby="talks-title">
            {t.events.map((e, i) => (
              <li key={e.what} className="rise" style={css({ "--i": i + 3 })}><b>{e.what}</b><em>{e.where}</em></li>
            ))}
          </ul>
          <PageLink locale={c.locale} page="ieee" className="btn cm-more rise" style={css({ "--i": 6 })}><span>{t.more}<InEnglish when={!existsIn(c.locale, "ieee")} label={inEnglish} /></span><Arrow /></PageLink>
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 contact ---------- */

export function Closing({ c }: Props) {
  const { common, home: { contact: t, header, cursor } } = c.t;
  return (
    <section className="cl field-indigo" aria-labelledby="hello-title" data-reveal>
      <span id="hello" data-spot="" className="anchor" />
      <p className="chh-n rise"><span className="num">07</span><span>{header.chapters.contact}</span></p>
      <h2 id="hello-title" className="display cl-title"><span className="cl-l"><Split text={t.title[0]} /></span> <span className="cl-l"><Split text={t.title[1]} delay={t.title[0].split(" ").length} /></span></h2>
      <p className="cl-lead rise" style={css({ "--i": 4 })}>{t.lead}</p>
      <a className="cl-mail rise" style={css({ "--i": 5 })} href={mailto(c.mail)} data-cursor={cursor.write}>
        <span>{profile.email}</span>
        <span className="round" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg></span>
      </a>
      <div className="cl-row rise" style={css({ "--i": 6 })}>
        <CopyEmail email={profile.email} t={{ copy: t.copy, copied: t.copied, copyBlocked: t.copyBlocked }} />
        <a className="btn btn-light cl-cv" href={profile.resume} download>{common.resume}</a>
        <a className="btn btn-light" href={profile.linkedin}>LinkedIn</a>
        <a className="btn btn-light" href={profile.github}>GitHub</a>
      </div>
      <footer className="cl-foot">
        <span>{profile.fullName}, {profile.location}. <BogotaTime /> {t.hereNow}</span>
        <span>{t.built} <a href={`${profile.github}/DanielDiab.github.io`}>{t.source}</a></span>
        <a href="#about" className="cl-top">{t.top}</a>
      </footer>
    </section>
  );
}
