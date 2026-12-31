"use client";

import { useEffect, useRef } from "react";
import { withRef } from "@/lib/analytics";
import { existsIn, LOCALES, pathIn, type Locale, type PageId } from "@/lib/i18n/locales";
import { chooseLocale } from "@/lib/i18n/preference";
import type { Texts } from "@/lib/i18n/types";

// EN / ES in the header. A plain link to the same page in the other language, so it works with the keyboard and
// without script; with script it also keeps the section you're reading and the ?ref= code, and remembers the choice.

/** Where the other language's button leads when this page isn't in it: the place that links here, marked "en inglés". */
const elsewhere = (page: PageId) => (page === "ieee" ? "#chapter" : page === "work/paco" ? "#skills" : "#selected-work");

/** The section on screen: the one at the top edge, where a link with # leaves it, or else the last [data-spot] whose
 *  top has passed the middle. None at the top of the page. */
function spotOnScreen() {
  if (document.querySelector(".app.has-panel")) return location.hash; // a project open in the room
  let id = "";
  for (const el of document.querySelectorAll<HTMLElement>("[data-spot]")) {
    const { top } = el.getBoundingClientRect();
    if (top < window.innerHeight * 0.45) id = el.id;
    if (Math.abs(top) < 80) break;
  }
  return id && id !== "about" ? `#${id}` : "";
}

/** The case pages' header stays at the top, so reaching the button means leaving the section. This remembers the one
 *  being read when the way up began. Stopping to read another one replaces it, and so does staying at the top. */
function useSpotBeforeGoingUp(spot: React.RefObject<string>, box: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (box.current?.closest(".sh")) return; // the home page's header travels with the reader
    let last = window.scrollY;
    let still: ReturnType<typeof setTimeout>;
    const settle = () => { spot.current = spotOnScreen(); };
    const onScroll = () => {
      const here = spotOnScreen();
      // a nudge down at the top, or its elastic bounce, isn't reading
      if (window.scrollY > last && here) spot.current = here;
      last = window.scrollY;
      clearTimeout(still);
      still = setTimeout(settle, here ? 2000 : 5000);
    };
    settle();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(still); };
  }, [spot, box]);
}

export default function LangSwitch({ locale, page, t }: { locale: Locale; page: PageId; t: Texts["common"]["language"] }) {
  const box = useRef<HTMLDivElement>(null);
  const spot = useRef("");
  useSpotBeforeGoingUp(spot, box);
  return (
    <div ref={box} className="ls" role="group" aria-label={t.label}>
      {LOCALES.map((l) => {
        if (l === locale) return <span key={l} className="ls-l on" aria-current="true"><span aria-hidden="true">{l.toUpperCase()}</span><span className="sr">{t[l]}</span></span>;
        const same = existsIn(l, page);
        const href = same ? pathIn(l, page) : `${pathIn(l, "home")}${elsewhere(page)}`;
        const aim = (e: React.SyntheticEvent<HTMLAnchorElement>) => { e.currentTarget.href = withRef(same ? href + (box.current?.closest(".sh") ? spotOnScreen() : spot.current) : href); };
        // a right click on EN counts too: "open in a new tab" has to reach the English home, not come back to Spanish
        const choose = (e: React.SyntheticEvent<HTMLAnchorElement>) => { aim(e); chooseLocale(l); };
        return <a key={l} className="ls-l" href={href} hrefLang={l} lang={l} onPointerDown={aim} onClick={choose} onAuxClick={(e) => { if (e.button === 1) choose(e); }} onContextMenu={l === "en" ? choose : aim}><span aria-hidden="true">{l.toUpperCase()}</span><span className="sr">{same ? t[l] : t.noPage}</span></a>;
      })}
    </div>
  );
}
