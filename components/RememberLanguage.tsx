"use client";

import { useLayoutEffect } from "react";
import { withRef } from "@/lib/analytics";
import { prefersSpanish, rootScript, wentBack } from "@/lib/i18n/preference";

// the document itself opened by going back only counts once: after that, the reader came here through the site
let first = true;
// going back to this page from another one of the site, without a new document
let back = false;
if (typeof window !== "undefined") window.addEventListener("popstate", () => { back = window.location.pathname === "/"; });

/** On the English home page only: takes whoever chose Spanish to /es/, keeping the section and the ?ref= code. */
export default function RememberLanguage() {
  // the script covers arriving at the site; this covers coming back to the root from one of its pages
  useLayoutEffect(() => {
    if (prefersSpanish() && !back && !(first && wentBack())) location.replace(withRef(`/es/${location.hash}`));
    first = false;
    return () => { back = false; };
  }, []);
  return <script dangerouslySetInnerHTML={{ __html: rootScript }} />;
}
