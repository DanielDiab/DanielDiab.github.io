// Runs before `next build`: a page marked as translated (TRANSLATED in lib/i18n/locales.ts) has to have every text,
// with the same figures as English. If something is off, it names it and the build stops.
import { existsSync } from "node:fs";
import { problems } from "../lib/i18n/check.ts";
import { en } from "../lib/i18n/en.ts";
import { es } from "../lib/i18n/es.ts";
import { TRANSLATED } from "../lib/i18n/locales.ts";

const found = problems(TRANSLATED, en, es);
for (const page of TRANSLATED) {
  const route = `app/(es)/es/${page === "home" ? "" : page.startsWith("work/") ? "work/[slug]/" : `${page}/`}page.tsx`;
  if (!existsSync(new URL(`../${route}`, import.meta.url))) found.push(`${page}: ${route} doesn't exist, so its address would be a 404`);
}
if (found.length) {
  console.error(`i18n: ${found.length} problem${found.length === 1 ? "" : "s"} in lib/i18n/es.ts\n${found.map((p) => `  ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`i18n: ${TRANSLATED.length} pages complete in Spanish (${TRANSLATED.join(", ")})`);
