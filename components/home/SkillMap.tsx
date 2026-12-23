"use client";

import { useState } from "react";
import { STILLS, STILL_BG } from "@/components/Stills";
import type { Project, Skill } from "@/lib/content";

// Skills on the left, the projects that prove them on the right. Point at a skill and the projects
// that use it light up; point at a project and its skills light up. Nothing moves or dims by itself.
// On a phone the projects are named in the line above the skills, as links.

type Card = Pick<Project, "slug" | "name" | "kind"> & { image?: { src: string; w: number; h: number } };

export default function SkillMap({ groups, cards }: { groups: { group: string; skills: Skill[] }[]; cards: Card[] }) {
  const all = groups.flatMap((g) => g.skills);
  const [skill, setSkill] = useState<string | null>(null);
  const [project, setProject] = useState<string | null>(null);

  const activeSkill = all.find((s) => s.name === skill);
  const lit = new Set(project ? [project] : activeSkill?.projects);
  const litSkills = new Set(project ? all.filter((s) => s.projects.includes(project)).map((s) => s.name) : skill ? [skill] : []);
  const pname = cards.find((c) => c.slug === project)?.name;
  const pick = (name: string) => { setProject(null); setSkill(name); };

  return (
    <div className="sm">
      <p className="sm-status" aria-live="polite">
        {project && pname
          ? <><b>{pname}</b> uses {litSkills.size} of these skills.</>
          : activeSkill
            ? <><b>{activeSkill.name}</b>: used in {activeSkill.projects.map((slug, i) => <span key={slug}>{i > 0 && (i === activeSkill.projects.length - 1 ? " and " : ", ")}<a href={`#${slug}`}>{cards.find((c) => c.slug === slug)?.name}</a></span>)}.</>
            : <>Pick a skill to see where I used it.</>}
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
        {cards.map((c, i) => {
          const Still = STILLS[c.slug];
          return (
            <li key={c.slug} className={lit.has(c.slug) ? "lit" : ""}>
              <a
                href={`#${c.slug}`}
                className="sm-card"
                data-cursor="View"
                onPointerEnter={() => setProject(c.slug)}
                onPointerLeave={() => setProject(null)}
                onFocus={() => setProject(c.slug)}
                onBlur={() => setProject(null)}
              >
                {/* decorative: the link already names the project and says what it is */}
                <span className="sm-thumb" style={{ background: STILL_BG[c.slug] ?? "#1b1b1b" }}>
                  {c.image ? <img src={c.image.src} width={c.image.w} height={c.image.h} alt="" loading="lazy" /> : Still ? <Still /> : null}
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
      </ul>
    </div>
  );
}
