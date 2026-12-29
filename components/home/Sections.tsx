import AgentTrace from "@/components/AgentTrace";
import CommandList from "@/components/CommandList";
import CopyEmail from "@/components/CopyEmail";
import CountUp from "@/components/CountUp";
import PageLink from "@/components/PageLink";
import { STILLS } from "@/components/Stills";
import CertTabs from "./CertTabs";
import ChapterStats from "./ChapterStats";
import KineticName from "./KineticName";
import SkillMap from "./SkillMap";
import { BogotaTime } from "./BogotaTime";
import type { Locale, PageId } from "@/lib/i18n/locales";
import { chapter, contactPitch, credentials, education, events, headline, masters, onDisplay, photos, profile, projects, roles, skillGroups, toolbox } from "@/lib/content";

// The home page's chapters, in reading order. Each one is a flat field of one colour.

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
const HERO_STATS: { v: string; s: string; hash?: string; page?: PageId }[] = [
  { v: "1st", s: "in Colombia at IEEEXtreme 19.0", hash: "#ieeextreme" },
  { v: "6", s: "MCP servers authored", page: "work/charter" },
  { v: "−25%", s: "LLM operating cost for a client", hash: "#freelance" },
  { v: "70+", s: "members in the IEEE chapter I lead", hash: "#chapter" },
];

const HERO_WORK: { name: string; line: string; page: PageId }[] = [
  { name: "Charter", line: "agents must pass a test before they ship", page: "work/charter" },
  { name: "Kith", line: "a private agent for Mac and iPhone", page: "work/kith" },
];

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="hero2 field-indigo" data-progress="exit" aria-label="Introduction">
      <div className="h2-top hl" style={css({ "--i": 0 })}>
        <p className="h2-avail"><i aria-hidden="true" />{profile.statusShort}</p>
        <p className="h2-where">Bogotá <BogotaTime /></p>
      </div>

      <KineticName first="Daniel" last="Diab" photo="/img/portrait.jpg" />

      <div className="h2-foot">
        <div className="h2-lead-wrap">
          <p className="h2-role hl" style={css({ "--i": 1 })}><b>{headline.role}</b> <span>{headline.focus}</span></p>
          <p className="h2-lead hl" style={css({ "--i": 2 })}>{headline.sentence}</p>
          <p className="h2-acts hl" style={css({ "--i": 3 })}>
            <a className="btn btn-light" href={`mailto:${profile.email}?subject=Hello%20Daniel`}>Email me</a>
            <a className="btn" href={profile.resume} download>Résumé (PDF)</a>
          </p>
        </div>
        <div className="h2-proof">
          <ul className="h2-work">
            {HERO_WORK.map((w, i) => (
              <li key={w.name} className="hl" style={css({ "--i": i + 3 })}>
                <PageLink locale={locale} page={w.page}>
                  <span><b>{w.name}:</b> {w.line}</span>
                  <Arrow />
                </PageLink>
              </li>
            ))}
          </ul>
          <ul className="h2-stats">
            {HERO_STATS.map((s, i) => {
              const body = <><CountUp value={s.v} className="num" /> <span>{s.s}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="3" /></svg></>;
              return (
                <li key={s.s} className="hl" style={css({ "--i": i + 5 })}>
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

export function Work({ locale }: { locale: Locale }) {
  const large = onDisplay.filter((p) => LARGE.includes(p.slug));
  const rest = onDisplay.filter((p) => !LARGE.includes(p.slug));
  return (
    <section className="ch ch-work field-gold" aria-labelledby="work-title" data-reveal>
      <span id="selected-work" className="anchor" />
      <ChapterHead id="work-title" n="02" label="Work" title="Selected work" lead="Six projects, each with a case study." />
      <ul className="wk">
        {large.map((p, i) => {
          const Still = DRAWN.has(p.slug) ? STILLS[p.slug] : undefined;
          return (
            <li key={p.slug} className="rise" style={css({ "--i": i + 1 })}>
              <PageLink locale={locale} page={`work/${p.slug}`} className="wk-card" data-cursor="View">
                {/* decorative: the card already names the project and says what it is */}
                <span className={`wk-shot wk-${p.slug}`} aria-hidden="true">{Still ? <Still /> : p.image && <img src={p.image.src} width={p.image.w} height={p.image.h} alt="" loading="lazy" />}</span>
                <span className="wk-top"><span className="num wk-n">{pad(projects.indexOf(p))}</span><b className="wk-name">{p.name}</b><span className="wk-kind">{p.kind}</span></span>
                <span className="wk-res">
                  <b className="num">{p.highlight.figure}</b>
                  <span>{p.highlight.text}{p.highlight.note && <em>{p.highlight.note}</em>}</span>
                </span>
                <span className="wk-foot"><span className="wk-tech">{p.tech.join(" · ")}</span><span className="pl-go"><span>Case study</span><Arrow /></span></span>
              </PageLink>
            </li>
          );
        })}
      </ul>
      <ul className="pl-list">
        {rest.map((p, i) => (
          <li key={p.slug} className="rise" style={css({ "--i": i })}>
            <PageLink locale={locale} page={`work/${p.slug}`} className="pl-row" data-cursor="View">
              <span className="num pl-n">{pad(projects.indexOf(p))}</span>
              <b className="pl-name">{p.name}</b>
              <span className="pl-kind">{p.kind}<span className="pl-tech">{p.tech.join(" · ")}</span></span>
              <span className="pl-res">{p.highlight.text}</span>
              <span className="pl-go"><span className="pl-go-t">Case study</span><Arrow /></span>
            </PageLink>
          </li>
        ))}
      </ul>
      <p className="pl-note room-only"><a href="#exhibition">Or step into the room and pick a monitor</a></p>
    </section>
  );
}

/* ---------- 03 ask ---------- */

export function Ask({ locale }: { locale: Locale }) {
  return (
    <section className="ch ch-ask field-bone" aria-labelledby="ask-title" data-reveal>
      <span id="ask" className="anchor" />
      <ChapterHead
        id="ask-title" n="03" label="What I do" title="Ask what I do"
        lead="Type a problem in English or Spanish. The list ranks itself with the same hybrid retrieval I build into my agents, right in your browser."
      />
      <div className="lab">
        <div className="lab-ask rise">
          <CommandList locale={locale} />
        </div>
        <div className="lab-trace rise" style={css({ "--i": 1 })}>
          <h3 className="lab-h">Watch an agent run</h3>
          <p className="lab-p">A request moving through the kind of agent I build. The third question is an injection attempt.</p>
          <AgentTrace />
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 skills ---------- */

export function Skills() {
  const cards = projects.map((p) => ({ slug: p.slug, off: p.offDisplay, name: p.name, kind: p.kind, image: p.closeup ?? (p.image && !p.image.fit ? { src: p.image.src, w: p.image.w, h: p.image.h } : undefined) }));
  return (
    <section className="ch ch-skills field-ink" aria-labelledby="skills-title" data-reveal>
      <span id="skills" className="anchor" />
      <ChapterHead id="skills-title" n="04" label="Skills" title="What I build with" lead="Every skill here points to a project you can open." />
      <div className="rise"><SkillMap groups={skillGroups} cards={cards} /></div>
      <p className="sm-toolbox rise"><b>Also in the toolbox:</b> {toolbox.join(", ")}.</p>
    </section>
  );
}

/* ---------- 05 experience ---------- */

export function Path() {
  return (
    <section className="ch ch-path field-bone" aria-labelledby="path-title" data-reveal>
      <span id="path" className="anchor" />
      <span id="experience" className="anchor" />
      <ChapterHead id="path-title" n="05" label="Experience" title="Experience" lead="Where I've worked, what I studied, and every certification with its ID and a link to verify it." />
      <div className="pa-grid">
        <ol className="tl" data-progress>
          {roles.map((r, i) => (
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
          <aside className="pa-edu rise" style={css({ "--i": 2 })} aria-label="Education">
            <p className="pa-edu-k">Education</p>
            <h3>{masters.degree}</h3>
            <p>{masters.school} · {masters.when}</p>
            <h3 className="pa-edu-next">{education.degree}</h3>
            <p>{education.school}</p>
            <dl>
              <div><dt>When</dt><dd>{education.when}</dd></div>
              <div><dt>Minor</dt><dd>{education.detail}</dd></div>
              <div><dt>Languages</dt><dd>{profile.languages}</dd></div>
            </dl>
          </aside>
          <div className="pa-certs">
            <span id="certifications" className="anchor" />
            <span id="ieeextreme" className="anchor" />
            <h3 className="lab-h rise">Certifications</h3>
            <div className="rise" style={css({ "--i": 1 })}><CertTabs groups={credentials} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 community ---------- */

// One screen: the figures, one photo and three events. The whole story lives on /ieee/.
const BOARD = photos.find((p) => p.src === "/img/board.jpg")!;

export function Community({ locale }: { locale: Locale }) {
  return (
    <section className="ch ch-community field-brown" aria-labelledby="chapter-title" data-reveal>
      <span id="chapter" className="anchor" />
      <span id="talks" className="anchor" />
      <ChapterHead
        id="chapter-title" n="06" label="Community" title={chapter.name}
        lead={<>{chapter.role}. I lead the student chapter at Universidad de los Andes, where I teach what I build.</>}
      />
      <div className="cm">
        <figure className="cm-photo rise" style={css({ "--i": 1 })}>
          <img src={BOARD.src} width={BOARD.w} height={BOARD.h} alt={BOARD.alt} loading="lazy" />
          <figcaption>{BOARD.caption}</figcaption>
        </figure>
        <div className="cm-side">
          <ChapterStats />
          <h3 id="talks-title" className="lab-h cm-h rise" style={css({ "--i": 3 })}>Talks and events I organized</h3>
          <ul className="cm-top" aria-labelledby="talks-title">
            {events.slice(0, 3).map((e, i) => (
              <li key={e.what} className="rise" style={css({ "--i": i + 3 })}><b>{e.what}</b><em>{e.where}</em></li>
            ))}
          </ul>
          <PageLink locale={locale} page="ieee" className="btn cm-more rise" style={css({ "--i": 6 })}>Chapter story and all events<Arrow /></PageLink>
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 contact ---------- */

export function Closing() {
  return (
    <section className="cl field-indigo" aria-labelledby="hello-title" data-reveal>
      <span id="hello" className="anchor" />
      <p className="chh-n rise"><span className="num">07</span><span>Contact</span></p>
      <h2 id="hello-title" className="display cl-title"><span className="cl-l"><Split text={contactPitch.title[0]} /></span> <span className="cl-l"><Split text={contactPitch.title[1]} delay={contactPitch.title[0].split(" ").length} /></span></h2>
      <p className="cl-lead rise" style={css({ "--i": 4 })}>{contactPitch.lead}</p>
      <a className="cl-mail rise" style={css({ "--i": 5 })} href={`mailto:${profile.email}?subject=Hello%20Daniel`} data-cursor="Write">
        <span>{profile.email}</span>
        <span className="round" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg></span>
      </a>
      <div className="cl-row rise" style={css({ "--i": 6 })}>
        <CopyEmail email={profile.email} />
        <a className="btn btn-light cl-cv" href={profile.resume} download>Résumé (PDF)</a>
        <a className="btn btn-light" href={profile.linkedin}>LinkedIn</a>
        <a className="btn btn-light" href={profile.github}>GitHub</a>
      </div>
      <footer className="cl-foot">
        <span>{profile.fullName}, {profile.location}. <BogotaTime /> here now.</span>
        <span>Built with Next.js and Three.js. <a href={`${profile.github}/DanielDiab.github.io`}>Source</a></span>
        <a href="#about" className="cl-top">Back to the top</a>
      </footer>
    </section>
  );
}
