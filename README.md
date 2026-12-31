# danieldiab.github.io

Personal portfolio of Daniel Diab, built with Next.js (static export) and deployed to GitHub Pages.

**Live:** https://danieldiab.github.io

## What's in it

- **A guided home page in seven chapters:** Intro, Work, What I do, Skills, Experience, Community, Contact, with a header that
  shows where you are and how far along. See `DESIGN.md`.
- **A kinetic name:** TikTok Sans with its width and weight axes reacting to the pointer.
- **Skill map:** every skill points to the projects that prove it, in both directions.
- **IEEE Computer Society Uniandes:** one screen on the home page, and the whole story and every event at `/ieee/`.
- **What I do:** a working command list. Typing filters it with an in-browser hybrid retriever (input guardrail, BM25, concept vectors, reciprocal rank fusion). `⌘K` jumps to it. The words each service answers to are its `keywords` in `lib/content.ts`, English and Spanish together; `npm test` checks the searches that matter.
- **Work, and the exhibition room as an extra:** Kith and Charter large, the other four in rows, each with one result
  (`highlight`) and a link to its case study. Near the end, a Three.js room where each project is a monitor on a plinth; click one
  to open its panel. Three.js loads only when the room comes near the screen.
- **Case studies** at `/work/[slug]/`, one per project in `lib/content.ts`. Each opens with a short Problem, What I built
  and Result block (`brief`) and has its own share tags and image.
- **Share preview and search:** `public/og.png` for the home page (drawn from `scripts/og-image.html`) and
  `public/og/<slug>.jpg` for each case study (`node scripts/og-cases.mjs`; the Spanish ones, `public/og/es/`, with `node scripts/og-cases.mjs es`), favicons in `app/`,
  and `sitemap.xml` and `robots.txt` generated at build time. Site title and description are `common.site` in the text files.
- **Résumé:** `public/Daniel_Diab_Resume.pdf`, linked from the hero, the header, the phone menu and Contact.
- **GitHub section** in the room's list panel, fetched from the GitHub API at build time. Coursework repos are hidden by the pattern in `lib/github.ts`.

## Replace pictures

Photos and screenshots live in `public/img/`. Projects without screenshots use drawings from `components/Stills.tsx`; add an `image` (and optional `gallery`, `closeup` and `tour`) to the project in `lib/content.ts`, and its description to the text files, to replace one. Save screenshots as WebP under 250 KB, then run
`node scripts/og-cases.mjs` to redraw the share images.

## Edit content

What the site says is in one file per language, with the same shape: `lib/i18n/en.ts` and `lib/i18n/es.ts`.
What doesn't change with the language (links, pictures, dates, order, search words, which projects each skill points to) is in
`lib/content.ts`, said once. The components are the same for both languages and carry
no text of their own (the 404, a single page for every address, is the exception: it is in English with a line in Spanish).

- **Edit a text:** change it in `en.ts` and in `es.ts`.
- **Translate a page:** write its texts in `es.ts` and add the page to `TRANSLATED` in `lib/i18n/locales.ts`. Until then it has no
  address under `/es/`, and the Spanish pages link to the English one.
- **The check:** `npm run build` starts with `scripts/check-i18n.ts`. If a page marked as translated lacks a text, leaves one empty or
  gives a figure that differs from English, the build stops and names it. It doesn't read figures written in words, nor their order.
- Content no page shows today is in `lib/parked.ts`.

## Two languages

English is at the root and keeps its addresses; Spanish is under `/es/`. Each has its own root layout (`app/(en)`, `app/(es)`), so
`<html lang>` is right in the exported files, and both render the pages in `components/pages/`. The EN / ES button in both headers
(`components/LangSwitch.tsx`) is a plain link to the same page in the other language; with script it keeps the section and the `?ref=`
code. The choice is remembered in the browser and used in one place only: the root opens in Spanish for whoever chose Spanish
(`lib/i18n/preference.ts`). Nothing redirects by the browser's language.
`lib/site.ts` gives each page its canonical link, `hreflang`, Open Graph tags and place in the sitemap; only pages that exist in both
languages name each other. GitHub Pages serves a single 404 for the
whole site, `app/global-not-found.tsx`.

## Security

`npm run build` ends with `scripts/csp.mjs`, which writes a Content-Security-Policy into every page: only the site's own
files load, only visit counts leave, and only the inline scripts of that page run. A new external image, font, script or API has to be added there.
The workflow's actions are pinned to commits, and only the deploy job can publish.

## When a script is missing

After a deploy, a cached page can ask for a script chunk that no longer exists (`ChunkLoadError`). The one chunk loaded
later is the 3D room, and its failure used to take the whole page down. Now `components/RoomBoundary.tsx` contains it: the page
reloads once per tab (`lib/reload.ts`, guarded in `sessionStorage`; without storage it never reloads), and if the room still
can't run, or there is no WebGL, it leaves the page and the Work chapter stays. The `error.tsx` of each language and `app/global-error.tsx`
cover any other failure. To try it, block the chunk that contains `WebGLRenderer` in the browser's network tools.

## Visits

Visits are counted by [GoatCounter](https://danielporfolio.goatcounter.com), without cookies, only on the published site.
Its script is a copy in `public/vendor/`. It counts pages, résumé downloads, email clicks, outgoing links and the panels
opened in the room (`lib/analytics.ts`). Share links as `https://danieldiab.github.io/?ref=name` to tell them apart (1 to 20
letters, digits, `-` or `_`; the code is kept in memory and goes with later pages and clicks until the page is reloaded or closed), and
open `https://danieldiab.github.io/#toggle-goatcounter` once per browser to leave your own visits out.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `out/` to GitHub Pages. It also rebuilds weekly so the GitHub section stays current.
In the repo settings, **Pages → Source** must be set to **GitHub Actions**.
