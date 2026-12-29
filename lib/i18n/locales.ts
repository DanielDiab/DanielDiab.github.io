// The site's two languages, and which pages exist in each.
// English lives at the root (/work/kith/); Spanish under /es/ (/es/work/kith/).

export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export type PageId = "home" | "ieee" | `work/${string}`;

/** Pages with a finished Spanish version. A page listed here has to have every text in lib/i18n/es.ts, or the
 *  build stops. One that isn't listed has no address under /es/: links to it lead to the English page and say so. */
export const TRANSLATED: PageId[] = ["home", "work/charter", "work/kith"];

export const existsIn = (locale: Locale, page: PageId) => locale === "en" || TRANSLATED.includes(page);

/** The address of a page in one language, whether or not that version exists. */
export const pathIn = (locale: Locale, page: PageId) => `${locale === "en" ? "" : `/${locale}`}/${page === "home" ? "" : `${page}/`}`;

/** Where a link from this language leads: the same language if the page has it, English if it doesn't. */
export const linkTo = (locale: Locale, page: PageId) => pathIn(existsIn(locale, page) ? locale : "en", page);
