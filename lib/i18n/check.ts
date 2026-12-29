import type { PageId } from "./locales.ts";

// Compares the Spanish texts with the English ones, page by page. scripts/check-i18n.ts runs it before every
// build and stops the build if a page marked as translated has a problem.

type Tree = Record<string, unknown>;

/** Texts one language can have without the other: a screen in Spanish only needs a note on the English page. */
export const ONLY_IN = ["screenIn", "caption"];

/** The parts of the text files each page prints. */
export function partsOf(page: PageId): string[] {
  if (page === "home") return ["common", "home", "cards"];
  if (page === "ieee") return ["common", "home.community", "ieee"];
  const slug = page.slice("work/".length);
  return ["common", "casePage", "home.drawings", `cards.${slug}`, `stories.${slug}`];
}

const at = (tree: unknown, path: string) => path.split(".").reduce<unknown>((v, k) => (v as Tree | undefined)?.[k], tree);
const isText = (v: unknown): v is string => typeof v === "string";
const isBranch = (v: unknown): v is Tree => typeof v === "object" && v !== null;

/** The figures in a text, without the separators each language writes: "1,952" and "1.952" are both 1952. A score like
 *  "6/10" is one figure and a minus sign counts. Their order doesn't, because each language orders its sentence. */
export function figures(text: string, locale: "en" | "es"): string[] {
  const [thousands, point] = locale === "en" ? [",", "."] : [".", ","];
  const grouped = new RegExp(`^\\d{1,3}(\\${thousands}\\d{3})+(\\${point}\\d+)?$`);
  return (text.match(/−?\d+(?:[.,]\d+)*(?:\/\d+)?/g) ?? []).map((n) => (grouped.test(n.replace("−", "")) ? n.replaceAll(thousands, "") : n).replace(",", ".")).sort();
}

/** Long enough to be a sentence, so two languages never write it the same. Lists of product names aren't. */
const isSentence = (text: string) => (text.match(/\b[a-z]{2,}\b/g) ?? []).length >= 4;

/** Said in Spanish in both files: it names the button that leads to Spanish. */
const SAME = ["common.language.noPage"];

const slots = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort().join(" ");

/** Every problem in the texts of the given pages, one line each. Empty when all is well. */
export function problems(pages: PageId[], en: unknown, other: unknown, { onlyIn = ONLY_IN } = {}): string[] {
  const found = new Set<string>();
  const optional = (path: string) => onlyIn.includes(path.split(".").at(-1)!);
  const walk = (page: string, path: string, a: unknown, b: unknown) => {
    const say = (what: string) => found.add(`${page}: ${path} ${what}`);
    if (a === undefined) { if (!optional(path)) say("isn't in English, so nothing shows it"); return; }
    if (b === undefined) { if (!optional(path)) say("is missing"); return; }
    if (isText(a)) {
      if (!isText(b)) return say("should be a text");
      if (!b.trim() && a.trim()) return say("is empty");
      if (slots(a) !== slots(b)) say(`has other values to fill in: ${slots(a) || "none"} in English, ${slots(b) || "none"} here`);
      if (a === b && isSentence(a) && !SAME.includes(path)) say("is still in English");
      const [x, y] = [figures(a, "en"), figures(b, "es")];
      if (x.join() !== y.join()) say(`has other figures: ${x.join(" ") || "none"} in English, ${y.join(" ") || "none"} here`);
      return;
    }
    if (Array.isArray(a) && (!Array.isArray(b) || a.length !== b.length)) return say(`should have ${a.length} items`);
    if (!isBranch(a) || !isBranch(b)) return say("should be a group of texts");
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) walk(page, `${path}.${k}`, a[k], b[k]);
  };
  for (const page of pages) {
    if (page.startsWith("work/") && !at(en, `stories.${page.slice(5)}`)) { found.add(`${page}: there is no such page`); continue; }
    for (const part of partsOf(page)) walk(page, part, at(en, part), at(other, part));
  }
  return [...found];
}
