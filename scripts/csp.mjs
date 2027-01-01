// Runs after `next build`: gives every page in out/ a Content-Security-Policy.
// GitHub Pages can't send headers, so the policy goes in a <meta>. Next writes inline scripts that
// differ per page; each page allows exactly its own by hash, and nothing else inline can run.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../out", import.meta.url));
// The visit counter: the only outside address pages may talk to (same as COUNTER in lib/analytics.ts).
const COUNTER = "https://danielporfolio.goatcounter.com/count";
const pages = readdirSync(out, { recursive: true }).filter((f) => f.endsWith(".html"));
if (!pages.length) throw new Error("csp: no pages in out/, run next build first");

for (const file of pages) {
  const path = join(out, file);
  const html = readFileSync(path, "utf8");
  // JSON-LD is data, not script, so it needs no hash
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const hashes = [...new Set(inline.map((s) => `'sha256-${createHash("sha256").update(s).digest("base64")}'`))];
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${hashes.join(" ")}`,
    "style-src 'self' 'unsafe-inline'", // React writes style attributes
    `img-src 'self' data: blob: ${COUNTER}`, // blob: the 3D room turns its drawings into textures
    "media-src 'self'", // the demo video of a case study
    "font-src 'self'",
    `connect-src 'self' ${COUNTER}`,
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; ");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
  // right after the charset, before anything that loads or runs
  const next = html.replace(/<meta charSet="utf-8"\/>/i, (m) => m + meta);
  if (next === html) throw new Error(`csp: no charset meta in ${file}`);
  writeFileSync(path, next);
}
console.log(`csp: ${pages.length} pages`);
