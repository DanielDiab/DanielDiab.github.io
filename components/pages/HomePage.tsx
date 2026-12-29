import Shell from "@/components/Shell";
import { Ask, Closing, Community, Hero, Path, Skills, Work } from "@/components/home/Sections";
import SiteHeader from "@/components/fx/SiteHeader";
import { STILLS, STILL_BG } from "@/components/Stills";
import type { Exhibit } from "@/components/Exhibition";
import { onDisplay, profile, projects } from "@/lib/content";
import { getRepos } from "@/lib/github";
import JsonLd from "@/components/JsonLd";
import type { Locale } from "@/lib/i18n/locales";
import { profileJsonLd } from "@/lib/site";

// Which plinth each project stands on: three tall ones at the back, three in front.
const ROOM = ["botville", "kith", "charter", "senecareader", "chromatic", "stochastic"];
// Terminal screenshots read as blank at monitor size, so Charter shows its drawing on the screen.
const DRAWN = new Set(["charter"]);
// A 4:3 picture fills a monitor: Kith's confirmation screen has that shape; others bring a `closeup`.
const SCREEN: Record<string, string> = { kith: "/img/kith-held.webp" };

const month = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });

export default async function HomePage({ locale }: { locale: Locale }) {
  const repos = await getRepos(6);

  const exhibits: Exhibit[] = ROOM.map((slug) => {
    const i = projects.findIndex((p) => p.slug === slug);
    const p = projects[i];
    return { slug, name: p.name, index: String(i + 1).padStart(2, "0"), src: DRAWN.has(slug) ? undefined : SCREEN[slug] ?? p.closeup?.src ?? p.image?.src, svgId: p.image && !DRAWN.has(slug) ? undefined : `still-${slug}`, bg: STILL_BG[slug] ?? "#1b1b1b" };
  }).filter((e) => e.name);

  // the room's list panel ends with the latest repositories
  const github = (
    <section className="pp-sub" aria-labelledby="gh-title">
      <h3 id="gh-title" className="pp-h">Recently on GitHub</h3>
      {repos.length > 0 ? (
        <ul className="repo-list">
          {repos.map((r) => (
            <li key={r.name}>
              <a className="repo" href={r.url}>
                <b>{r.name}</b>
                <span className="num">{[r.language, month(r.pushedAt)].filter(Boolean).join(", ")}</span>
                <p>{r.description ?? "No description yet."}</p>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="pp-text">Every repository is on <a href={profile.github}>github.com/{profile.githubUser}</a>.</p>
      )}
    </section>
  );

  return (
    <>
      <JsonLd data={profileJsonLd(locale)} />
      <SiteHeader email={profile.email} resume={profile.resume} />
      <Hero locale={locale} />
      <Work locale={locale} />
      <Ask locale={locale} />
      <Skills />
      <Path />
      <Community locale={locale} />
      <Shell
        locale={locale}
        projects={projects}
        shown={onDisplay.length}
        exhibits={exhibits}
        intro={{
          title: "The work, on display",
          lead: "Six projects, one per monitor. Pick one to open it.",
          where: profile.status,
        }}
        github={github}
      />
      <Closing />
      {/* Drawings used as monitor screens for projects without screenshots */}
      <div hidden>
        {ROOM.filter((s) => DRAWN.has(s) || !projects.find((p) => p.slug === s)?.image).map((s) => {
          const Still = STILLS[s];
          return Still ? <div key={s} id={`still-${s}`}><Still /></div> : null;
        })}
      </div>
    </>
  );
}
