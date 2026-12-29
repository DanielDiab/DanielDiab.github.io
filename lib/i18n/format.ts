import type { Locale } from "./locales.ts";

/** Puts values into a text: fill("{n} hits", { n: 2 }) is "2 hits". */
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));

/** The singular or plural form for a count, with the count in it. */
export const count = (forms: { one: string; many: string }, n: number) => fill(n === 1 ? forms.one : forms.many, { n });

/** 1952 is "1,952" in English and "1.952" in Colombian Spanish; 0.4 is "0.4" and "0,4". */
export const number = (locale: Locale, n: number, decimals = 0) => {
  const [whole, rest] = n.toFixed(decimals).split(".");
  const [thousands, point] = locale === "es" ? [".", ","] : [",", "."];
  return whole.replace(/\B(?=(\d{3})+$)/g, thousands) + (rest ? point + rest : "");
};

/** What goes under a picture: its text, and the language of the screen when it isn't the page's. */
export const captionOf = ({ alt, caption = alt, screenIn }: { alt: string; caption?: string; screenIn?: string }) =>
  screenIn ? `${caption}${caption.endsWith(".") ? "" : "."} ${screenIn}` : caption;

const MONTHS: Record<Locale, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"],
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
};

/** "2026-11" is "Nov 2026" or "nov 2026"; a year alone stays as it is. */
export const month = (locale: Locale, date: string) => {
  const [year, m] = date.split("-");
  return m ? `${MONTHS[locale][Number(m) - 1]} ${year}` : year;
};
