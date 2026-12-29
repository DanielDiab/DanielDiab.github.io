"use client";

import { useLayoutEffect } from "react";
import { withRef } from "@/lib/analytics";
import { prefersSpanish, rootScript, wentBack } from "@/lib/i18n/preference";

/** On the English home page only: takes whoever chose Spanish to /es/, keeping the section and the ?ref= code. */
export default function RememberLanguage() {
  // the script covers arriving at the site; this covers coming back to the root from one of its pages
  useLayoutEffect(() => { if (prefersSpanish() && !wentBack()) location.replace(withRef(`/es/${location.hash}`)); }, []);
  return <script dangerouslySetInnerHTML={{ __html: rootScript }} />;
}
