import Shell from "@/components/Shell";
import { Ask, Closing, Community, Hero, Path, Skills, Work } from "@/components/home/Sections";
import SiteHeader from "@/components/fx/SiteHeader";
import { STILLS, STILL_BG } from "@/components/Stills";
import type { Exhibit } from "@/components/Exhibition";
import { getContent, CAPABILITY_FALLBACK } from "@/lib/content";
import { getRepos } from "@/lib/github";
import { month } from "@/lib/i18n/format";
import { mailto, profile } from "@/lib/profile";
import LangSwitch from "@/components/LangSwitch";
import RememberLanguage from "@/components/RememberLanguage";
import JsonLd from "@/components/JsonLd";
import type { Locale } from "@/lib/i18n/locales";
import { profileJsonLd } from "@/lib/site";

// Which plinth each project stands on: three tall ones at the back, three in front.
const ROOM = ["botville", "kith", "charter", "senecareader", "chromatic", "stochastic"];
// Terminal screenshots read as blank at monitor size, so Charter shows its drawing on the screen.
const DRAWN = new Set(["charter"]);
// A 4:3 picture fills a monitor: Kith's confirmation screen has that shape; others bring a `closeup`.
const SCREEN: Record<string, string> = { kith: "/img/kith-held.webp" };

export default async function HomePage({ locale }: { locale: Locale }) {
  const repos = await getRepos(6);
  const c = getContent(locale);
  const { projects, t } = c;
  const { room, drawings, cursor } = t.home;

  const exhibits: Exhibit[] = ROOM.map((slug) => {
    const i = projects.findIndex((p) => p.slug === slug);
    const p = projects[i];
    return { slug, name: p.name, index: String(i + 1).padStart(2, "0"), src: DRAWN.has(slug) ? undefined : SCREEN[slug] ?? p.closeup?.src ?? p.image?.src, svgId: p.image && !DRAWN.has(slug) ? undefined : `still-${slug}`, bg: STILL_BG[slug] ?? "#1b1b1b" };
  }).filter((e) => e.name);

  // the room's list panel ends with the latest repositories
  const github = (
    <section className="pp-sub" aria-labelledby="gh-title">
      <h3 id="gh-title" className="pp-h">{room.github}</h3>
      {repos.length > 0 ? (
        <ul className="repo-list">
          {repos.map((r) => (
            <li key={r.name}>
              <a className="repo" href={r.url}>
                <b>{r.name}</b>
                <span className="num">{[r.language, month(locale, r.pushedAt.slice(0, 7))].filter(Boolean).join(", ")}</span>
                {/* GitHub sends them in English */}
                {r.description ? <p lang={locale === "en" ? undefined : "en"}>{r.description}</p> : <p>{room.noDescription}</p>}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="pp-text">{room.allRepos}<a href={profile.github}>github.com/{profile.githubUser}</a>.</p>
      )}
    </section>
  );

  return (
    <>
      {locale === "en" && <RememberLanguage />}
      <JsonLd data={profileJsonLd(locale)} />
      <SiteHeader lang={<LangSwitch locale={locale} page="home" t={t.common.language} />} t={t.home.header} email={profile.email} mail={mailto(c.mail)} resume={profile.resume} acts={{ email: t.common.email, resume: t.common.resume }} />
      <Hero c={c} />
      <Work c={c} />
      <Ask c={c} fallback={CAPABILITY_FALLBACK} />
      <Skills c={c} />
      <Path c={c} />
      <Community c={c} />
      <Shell
        locale={locale}
        projects={projects}
        shown={c.onDisplay.length}
        exhibits={exhibits}
        inEnglish={t.common.inEnglish}
        t={room}
        drawings={drawings}
        cursor={cursor.open}
        status={c.status}
        github={github}
      />
      <Closing c={c} />
      {/* Drawings used as monitor screens for projects without screenshots */}
      <div hidden>
        {ROOM.filter((s) => DRAWN.has(s) || !projects.find((p) => p.slug === s)?.image).map((s) => {
          const Still = STILLS[s];
          return Still ? <div key={s} id={`still-${s}`}><Still t={drawings} /></div> : null;
        })}
      </div>
    </>
  );
}
