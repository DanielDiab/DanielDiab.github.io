// The language someone chose with the EN / ES button. It only matters at the site's root: danieldiab.github.io/ opens
// in Spanish for whoever chose Spanish. Every other address opens in the language it names, and the browser's own
// language is never looked at.
import type { Locale } from "./locales.ts";

const KEY = "lang";

export const chooseLocale = (locale: Locale) => { try { localStorage.setItem(KEY, locale); } catch { /* storage is off: nothing to remember */ } };
export const prefersSpanish = () => { try { return localStorage.getItem(KEY) === "es"; } catch { return false; } };


// Going back to the root shows the page that was there: it doesn't count as opening the site.
const WENT_BACK = `(performance.getEntriesByType("navigation")[0]||{}).type==="back_forward"`;

/** True when this document is the root and going back opened it. */
export const wentBack = () => {
  const visit = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  return visit?.type === "back_forward" && new URL(visit.name).pathname === "/";
};

/** Runs while the English home page is still loading, so someone who chose Spanish doesn't see it first. */
export const rootScript = `(function(){try{if(localStorage.getItem("${KEY}")==="es"&&!(${WENT_BACK}))location.replace("/es/"+location.search+location.hash)}catch(e){}})();`;
