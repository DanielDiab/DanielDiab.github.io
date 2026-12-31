import type { Locale } from "./locales.ts";

// What a visitor reads if a whole page fails. An error page can't be handed its texts, so these few live apart
// from en.ts and es.ts: importing those here would put both languages in every page.
export const FAILURE: Record<Locale, { lead: string; reload: string }> = {
  en: { lead: "This page didn't load. Reload it, or write to me directly.", reload: "Reload the page" },
  es: { lead: "Esta página no cargó. Recárgala o escríbeme directamente.", reload: "Recargar la página" },
};

/** The address says the language: the page that would have said it is the one that failed. */
export const failedLocale = (path: string | null): Locale => (/^\/es(\/|$)/.test(path ?? "") ? "es" : "en");
