"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { COUNTER, readRef, refCode, track } from "@/lib/analytics";
import { alreadyCounted } from "@/lib/reload";
import { SITE_URL } from "@/lib/i18n/locales";

/** The name a link is counted under. */
function nameOf(a: HTMLAnchorElement) {
  if (a.protocol === "mailto:") return "email-click";
  if (a.pathname.endsWith(".pdf")) return "resume-download";
  if (a.origin !== location.origin) return `out-${a.hostname.replace(/^www\./, "")}${a.pathname.replace(/\/$/, "")}`;
  return null;
}

// Counts page views and the clicks that matter: résumé, email and outgoing links.
// Only on the published site, so local runs and previews never reach the numbers.
export default function Analytics() {
  const path = usePathname();
  const last = useRef(path);

  useEffect(() => {
    if (location.origin !== SITE_URL) return;
    readRef();
    // the script takes these as defaults: the code goes with every count, clicks included
    window.goatcounter = { ...window.goatcounter, ...(refCode() && { referrer: refCode() }), ...(alreadyCounted() && { no_onload: true }) };
    // the script counts the first page by itself as it loads
    const s = document.createElement("script");
    s.async = true;
    s.src = "/vendor/goatcounter.js";
    s.dataset.goatcounter = COUNTER;
    document.head.append(s);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      const name = a && nameOf(a);
      if (name) track(name);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => { s.remove(); document.removeEventListener("click", onClick); document.removeEventListener("auxclick", onClick); };
  }, []);

  // moving between pages doesn't reload the site, so later pages are counted here
  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    const t = setTimeout(() => window.goatcounter?.count?.({ path, referrer: refCode() }), 400); // the title settles first
    return () => clearTimeout(t);
  }, [path]);

  return null;
}
