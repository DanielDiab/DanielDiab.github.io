// Draws the 1200x630 share image of every case study into public/og/<slug>.jpg:
// name, one line and the project's main screenshot. Projects without an `image` get text only.
//
//   node scripts/og-cases.mjs          (Node 22.18+, after npm install)
//   node scripts/og-cases.mjs es       the Spanish ones, into public/og/es/: the translated cases, and home.png,
//                                      which is scripts/og-image.html with its two texts in Spanish
//
// Needs Google Chrome; set CHROME_PATH if it isn't in the usual macOS place. Run it again after
// changing a project's name, kind or image. sharp comes with Next, so nothing else is installed.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { getContent } from "../lib/content.ts";

const locale = process.argv[2] ?? "en";
const { projects: all, t } = getContent(locale);
const projects = all.filter((p) => p.story);
const folder = locale === "en" ? "public/og" : `public/og/${locale}`;
const root = fileURLToPath(new URL("..", import.meta.url));
const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const asset = (path) => pathToFileURL(join(root, path)).href;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// How a screenshot sits in the strip under the name, where the default (cover, from the top) doesn't work.
// Kith's confirmation screen says more at this size than its lead picture.
const FRAME = {
  kith: { src: "/img/kith-held.webp", position: "50% 3%" },
  charter: { bg: "#fbf4e4" },
  botville: { position: "50% 34%" },
  paco: { bg: "#000", fit: "contain", position: "50% 50%" },
};

const page = (p) => {
  const frame = FRAME[p.slug] ?? {};
  const shot = p.image && { bg: "#1b1b1b", position: "50% 0", fit: p.image.fit ?? "cover", src: p.image.src, ...frame };
  // the name fills the width without wrapping: wide display letters run close to 0.92em each
  const size = Math.min(shot ? 118 : 210, Math.floor(1072 / (p.name.length * 0.92)));
  return `<!DOCTYPE html><html lang="${locale}"><head><meta charset="utf-8"><style>
  @font-face { font-family: "TikTok Sans Variable"; src: url("${asset("node_modules/@fontsource-variable/tiktok-sans/files/tiktok-sans-latin-standard-normal.woff2")}") format("woff2-variations"); font-weight: 300 900; font-stretch: 75% 150%; }
  html, body { margin: 0; }
  body { box-sizing: border-box; width: 1200px; height: 630px; overflow: hidden; padding: 48px 64px; display: flex; flex-direction: column; background: #2d4351; color: #f6f3ec; font-family: "TikTok Sans Variable", sans-serif; }
  .top { display: flex; justify-content: space-between; font-size: 26px; font-weight: 600; }
  .top b { color: #d0a853; }
  h1 { margin: ${shot ? "26px 0 0" : "auto 0 0"}; font-weight: 800; font-stretch: 150%; text-transform: uppercase; font-size: ${size}px; line-height: 0.88; letter-spacing: -0.01em; white-space: nowrap; }
  p { margin: ${shot ? "18px 0 26px" : "30px 0 auto"}; font-size: ${shot ? 34 : 44}px; line-height: 1.15; font-weight: 600; }
  .shot { flex: 1; min-height: 0; margin: 0 -64px -48px; background: ${shot?.bg}; }
  .shot img { display: block; width: 100%; height: 100%; object-fit: ${shot?.fit}; object-position: ${shot?.position}; }
  </style></head><body>
  <div class="top"><span>Daniel Diab, ${t.common.role}</span><b>danieldiab.github.io</b></div>
  <h1>${esc(p.name)}</h1><p>${esc(p.kind)}</p>
  ${shot ? `<div class="shot"><img src="${asset(`public${shot.src}`)}"></div>` : ""}
  </body></html>`;
};

const tmp = mkdtempSync(join(tmpdir(), "og-"));
mkdirSync(join(root, folder), { recursive: true });
const draw = (name, content) => {
  const html = join(tmp, `${name}.html`), png = join(tmp, `${name}.png`);
  writeFileSync(html, content);
  execFileSync(chrome, ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=3000", `--user-data-dir=${join(tmp, "profile")}`, `--screenshot=${png}`, pathToFileURL(html).href], { stdio: "ignore", timeout: 60000 });
  return sharp(png).resize(1200, 630, { fit: "cover", position: "top" });
};
try {
  if (locale !== "en") {
    const texts = [["Agents · RAG · Evaluation", t.common.site.shareLine], ["AI Engineer", t.common.role], ['lang="en"', `lang="${locale}"`]];
    let home = readFileSync(join(root, "scripts/og-image.html"), "utf8").replaceAll("../", asset(""));
    for (const [en, other] of texts) { if (!home.includes(en)) throw new Error(`og-image.html no longer says "${en}"`); home = home.replace(en, other); }
    const out = await draw("home", home).png({ compressionLevel: 9 }).toFile(join(root, folder, "home.png"));
    console.log(`${folder}/home.png ${out.width}x${out.height} ${Math.round(out.size / 1024)} KB`);
  }
  for (const p of projects) {
    const out = await draw(p.slug, page(p)).jpeg({ quality: 86, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(join(root, folder, `${p.slug}.jpg`));
    console.log(`${folder}/${p.slug}.jpg ${out.width}x${out.height} ${Math.round(out.size / 1024)} KB`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
