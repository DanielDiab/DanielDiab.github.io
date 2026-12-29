import assert from "node:assert/strict";
import { test } from "node:test";
import { figures, problems } from "../lib/i18n/check.ts";
import { en } from "../lib/i18n/en.ts";
import { es } from "../lib/i18n/es.ts";
import { getContent } from "../lib/content.ts";
import { existsIn, languagesOf, linkTo, LOCALES, pathIn, TRANSLATED, type PageId } from "../lib/i18n/locales.ts";
import { rootScript } from "../lib/i18n/preference.ts";

const pages: PageId[] = ["work/kith"];
const base = { common: { a: "Six agents passed 15/15 cases in 7.3 s" }, casePage: {}, home: { drawings: {} }, cards: { kith: { kind: "Agent" } }, stories: { kith: { results: ["Done {n} times"], problem: "Nobody reads this." } } };
const good = { common: { a: "Seis agentes pasaron 15/15 casos en 7,3 s" }, casePage: {}, home: { drawings: {} }, cards: { kith: { kind: "Agente" } }, stories: { kith: { results: ["Hecho {n} veces"], problem: "Nadie lee esto." } } };
const broken = (change: (t: typeof good) => void) => { const t = structuredClone(good); change(t); return problems(pages, base, t); };

test("a complete translation has no problems", () => assert.deepEqual(problems(pages, base, good), []));
test("a missing text stops the build", () => {
  assert.deepEqual(broken((t) => { delete (t.stories.kith as { problem?: string }).problem; }), ["work/kith: stories.kith.problem is missing"]);
  assert.deepEqual(broken((t) => { delete (t.stories as { kith?: object }).kith; }), ["work/kith: stories.kith is missing"]);
});
test("an empty text, a short list and a lost value stop it too", () => {
  assert.match(broken((t) => { t.cards.kith.kind = " "; })[0], /cards\.kith\.kind is empty/);
  assert.match(broken((t) => { t.stories.kith.results = []; })[0], /should have 1 items/);
  assert.match(broken((t) => { t.stories.kith.results = ["Hecho"]; })[0], /other values to fill in/);
});
test("a figure that differs between languages stops it", () => assert.match(broken((t) => { t.common.a = "Seis agentes pasaron 14/15 casos en 7,3 s"; })[0], /other figures/));
test("a sentence left in English stops it", () => assert.match(problems(pages, { ...base, common: { a: "this is still an english sentence" } }, { ...good, common: { a: "this is still an english sentence" } })[0], /still in English/));
test("a page that isn't marked as translated isn't checked", () => assert.deepEqual(problems(["work/kith"], { ...base, ieee: { x: "One" } }, good), []));
test("figures read the same with each language's separators", () => {
  assert.deepEqual(figures("1,952 tokens for US$0.0007", "en"), figures("1.952 tokens por US$0,0007", "es"));
  assert.deepEqual(figures("IEEEXtreme 19.0, 85, 90 or 95%", "en"), figures("IEEEXtreme 19.0, 85, 90 o 95 %", "es"));
});

test("the site's own Spanish is complete", () => assert.deepEqual(problems(TRANSLATED, en, es), []));

test("English keeps its addresses, and a page without Spanish leads to the English one", () => {
  assert.equal(pathIn("en", "home"), "/");
  assert.equal(pathIn("en", "work/kith"), "/work/kith/");
  assert.equal(pathIn("es", "home"), "/es/");
  assert.equal(linkTo("es", "work/kith"), "/es/work/kith/");
  assert.ok(!existsIn("es", "work/senecareader"));
  assert.equal(linkTo("es", "work/senecareader"), "/work/senecareader/");
});

test("the root follows the button, never the browser's language", () => {
  const visit = (chosen: string | null, address = "", type = "navigate") => {
    let to = "stays";
    const [path, hash = ""] = address.split("#");
    const run = new Function("localStorage", "location", "navigator", "performance", rootScript);
    run({ getItem: () => chosen }, { search: path, hash: hash && `#${hash}`, replace: (u: string) => { to = u; } }, new Proxy({}, { get: () => assert.fail("it looked at the browser") }), { getEntriesByType: () => [{ type }] });
    return to;
  };
  assert.equal(visit(null), "stays");
  assert.equal(visit("en"), "stays");
  assert.equal(visit("es"), "/es/");
  assert.equal(visit("es", "", "back_forward"), "stays");
  assert.equal(visit("es", "?ref=cv#ask"), "/es/?ref=cv#ask");
});

test("only pages in both languages name each other", () => {
  assert.deepEqual(languagesOf("work/kith"), { en: "https://danieldiab.github.io/work/kith/", es: "https://danieldiab.github.io/es/work/kith/", "x-default": "https://danieldiab.github.io/work/kith/" });
  assert.equal(languagesOf("work/senecareader"), undefined);
});

test("every picture has a description in both languages", () => {
  for (const locale of LOCALES)
    for (const p of getContent(locale).projects)
      for (const s of [...(p.image ? [p.image] : []), ...(p.story?.gallery ?? [])]) assert.ok(s.alt, `${locale}: ${s.src}`);
});

test("a score or a sign that changes is caught", () => {
  assert.notDeepEqual(figures("from 6/10", "en"), figures("de 10/6", "es"));
  assert.notDeepEqual(figures("−25%", "en"), figures("25 %", "es"));
});
