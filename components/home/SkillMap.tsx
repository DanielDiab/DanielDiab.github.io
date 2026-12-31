"use client";

import { useState } from "react";
import { STILLS, STILL_BG } from "@/components/Stills";
import InEnglish from "@/components/InEnglish";
import PageLink from "@/components/PageLink";
import type { Project, Skill } from "@/lib/content";
import { fill } from "@/lib/i18n/format";
import { existsIn, type Locale, type PageId } from "@/lib/i18n/locales";
import type { Texts } from "@/lib/i18n/types";

// Skills on the left, the projects that prove them on the right. Point at a skill and the projects
// that use it light up; point at a project and its skills light up. Nothing moves or dims by itself.
// A project that isn't on display gets one line under the cards, and its links go to its case study.
// On a phone the projects are named in the line above the skills, as links.

type Card = Pick<Project, "slug" | "name" | "kind" | "page"> & { off?: true; image?: { src: string; w: number; h: number } };

export default function SkillMap({ locale, inEnglish, t, view, groups, cards, drawings }: { locale: Locale; inEnglish: string; t: Texts["home"]["skills"]; view: string; drawings: Texts["home"]["drawings"]; groups: { group: string; skills: Skill[] }[]; cards: Card[] }) {
  const all = groups.flatMap((g) => g.skills);
  const [skill, setSkill] = useState<string | null>(null);
  const [project, setProject] = useState<string | null>(null);

  const activeSkill = all.find((s) => s.name === skill);
  const lit = new Set(project ? [project] : activeSkill?.projects);
  const litSkills = new Set(project ? all.filter((s) => s.projects.includes(project)).map((s) => s.name) : skill ? [skill] : []);
  const point = (slug: string) => ({ onPointerEnter: () => setProject(slug), onPointerLeave: () => setProject(null), onFocus: () => setProject(slug), onBlur: () => setProject(null) });
  const pname = cards.find((c) => c.slug === project)?.name;
  const mark = (page: PageId) => <InEnglish when={!existsIn(locale, page)} label={inEnglish} />;
  // a project on display opens in the room; one that isn't, on its own page
  const open = (slug: string) => {
    const c = cards.find((x) => x.slug === slug)!;
    return c.off ? <PageLink locale={locale} page={c.page}>{c.name}{mark(c.page)}</PageLink> : <a href={`#${slug}`}>{c.name}</a>;
  };
  const pick = (name: string) => { setProject(null); setSkill(name); };

  return (
    <div className="sm">
      <p className="sm-status" aria-live="polite">
        {project && pname
          ? <><b>{pname}</b>{fill(t.uses, { n: litSkills.size })}</>
          : activeSkill
            ? <><b>{activeSkill.name}</b>{t.usedIn}{activeSkill.projects.map((slug, i) => <span key={slug}>{i > 0 && (i === activeSkill.projects.length - 1 ? t.and : ", ")}{open(slug)}</span>)}.</>
            : <>{t.hint}</>}
      </p>
      <div className="sm-skills">
        {groups.map((g) => (
          <div key={g.group} className="sm-group">
            <h3>{g.group}</h3>
            <ul>
              {g.skills.map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    className={`chip${litSkills.has(s.name) ? " lit" : ""}`}
                    aria-pressed={skill === s.name}
                    onPointerEnter={() => pick(s.name)}
                    onFocus={() => pick(s.name)}
                    onClick={() => pick(s.name)}
                  >
                    {s.name}<span className="num">{s.projects.length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ul className="sm-cards">
        {cards.filter((c) => !c.off).map((c, i) => {
          const Still = STILLS[c.slug];
          return (
            <li key={c.slug} className={lit.has(c.slug) ? "lit" : ""}>
              <a
                href={`#${c.slug}`}
                className="sm-card"
                data-cursor={view}
                {...point(c.slug)}
              >
                {/* decorative: the link already names the project and says what it is */}
                <span className="sm-thumb" style={{ background: STILL_BG[c.slug] ?? "#1b1b1b" }}>
                  {c.image ? <img src={c.image.src} width={c.image.w} height={c.image.h} alt="" loading="lazy" /> : Still ? <Still t={drawings} /> : null}
                </span>
                <span className="sm-meta">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <b>{c.name}</b>
                  <em>{c.kind}</em>
                </span>
              </a>
            </li>
          );
        })}
        {cards.filter((c) => c.off).map((c) => (
          <li key={c.slug} className={`sm-more${lit.has(c.slug) ? " lit" : ""}`}>
            <PageLink locale={locale} page={c.page} className="sm-card" data-cursor={view} {...point(c.slug)}><b>{c.name}</b> <em>{c.kind}{mark(c.page)}</em></PageLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
