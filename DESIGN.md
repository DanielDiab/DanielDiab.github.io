# Design notes

Direction: **Loud and flat** (tasteskill v2, seed 291383188), set for a brutalist, industrial brief.

**The idea.** The home page is a guided tour in seven chapters, numbered because they are a real
sequence, with a fixed header that names the chapter you're in and a gold bar for how far along you are.

1. **Intro.** The name is the signature, set in TikTok Sans with its width and weight axes live: letters near the
   pointer condense and darken, and without a pointer a slow wave runs through them. The portrait sits
   inside the second line. Under it, the role at 32 to 40px (24px on a phone), one fixed sentence, direct links to
   Charter and Kith, and four figures that each link to what backs them. On a phone, Email me and Résumé show without scrolling.
2. **Work.** Kith and Charter as two large cards, each with a picture and one result; the other four as rows with
   theirs (`highlight` in `lib/i18n/`). Every card is a plain link to its case study, so it works without script.
3. **What I do.** The searchable list beside the agent trace, labelled as an illustrative run.
4. **Skills.** One screen. Each skill points to the projects that prove it: point at one and they light up; point at a project
   and its skills light up. Nothing moves or dims by itself. On a phone the line above the skills names the projects, as links.
5. **Experience.** A timeline whose bar fills as you scroll; beside it, education and every certification in tabs by
   issuer, with IDs and verification links.
6. **Community.** One screen of IEEE Computer Society Uniandes: four figures, one photo and three events. The whole story,
   told as steps past a pinned photo frame, and every event live on `/ieee/`.
7. **Contact.** The question (`home.contact`), the address as one large link, copy, résumé and profile buttons.

Between Community and Contact sits the **exhibition room**, an extra without a number (Three.js, loaded only when it comes near
the screen): six projects, each a monitor on a plinth. Hover lifts a monitor, click opens its panel, and "Open the list" opens the
six by name with the latest GitHub repositories. The URL hash names the open panel, so /#charter opens straight to it.
Older links to /#what-i-do and /#contact go to those chapters.

The page runs about eight and a half screens at 1440 by 900. Skills and Community fit one screen there and at 390 by 844.

There is no opening curtain: the name and headline settle within a second of the first paint. On mouse and trackpad a gold ring
trails the pointer and says "Open" over monitors and "View" over project cards. Case-study pages at
/work/[slug]/ keep the full story for sharing and search, and open with a three-column brief: Problem, What I built, Result.

**Projects on display.** Six, in this order: Kith, Charter, Botville, SenecaReader, CHRO/MATIC and Stochastic.
PACO is off display (`offDisplay` in `lib/content.ts`): it keeps its case study, its line in the skill map and its /#paco link.
Botville's pictures and its 16-second tour are its real page fed with made-up agents. The tour is an animated WebP behind a button
(`tour`, `components/Tour.tsx`): it needs nothing in the content policy beyond the images, never starts by itself and only downloads when asked for.
Kith's case opens with a real video, its repository's `docs/demo/kith-demo.mp4` (`video`, `components/Demo.tsx`), so it can be paused and rewound.
It follows the same rules: a still and a button, nothing downloaded before pressing it. It does need the content policy: `scripts/csp.mjs` allows
`media-src 'self'`, and only the built site in `out/` shows whether that works, because `next dev` has no policy. The video is upright: beside its
three scenes on a wide screen and never taller than it, edge to edge on a phone.
SenecaReader belongs to Universidad de los Andes, so its page uses a drawing and public facts only. The Uniandes agent platform is parked
(`lib/parked.ts`) until its contract allows screenshots and figures; the role stays in the timeline.
OptiCloud (a course project) and the freelance work (a job, not a project) were taken off the wall; the
freelance results live in the Experience timeline.

## Colour

A Japandi / Edo palette chosen by Daniel: named Japanese colours, flat fields edge to edge, no gradients, shadows or hairlines.

| Token  | Hex       | Name                 | Where                                        |
|--------|-----------|----------------------|----------------------------------------------|
| indigo | `#2d4351` | ai-iro               | hero, contact, footer; selected command row  |
| ink    | `#1b1b1b` | sumi-iro             | skills, project cards; text                  |
| gold   | `#cda247` | yamabuki             | the button, the work chapter, figures on dark fields |
| gold-text | `#d0a853` | yamabuki, a step lighter | small gold text on indigo, where `#cda247` falls under 4.5:1 |
| brown  | `#362a20` | kogecha              | community, /ieee/                            |
| bone   | `#e1d8c9` | kinari               | what I do, experience, case-study body       |
| white  | `#f6f3ec` | gofun                | text on dark fields                          |

## Type

One family: **TikTok Sans** (variable). Display is weight 800 at `font-stretch: 150%`, uppercase,
leading 0.88. Text is normal width, 16–19px. JetBrains Mono appears only inside `<code>`.
Six sizes: 16 / 19 / 26 / 76 / 130 px, plus the 216px hero line.

## Motion

- Signatures: the breathing name, and the room that leans toward the cursor while hovered monitors lift.
- Scroll drives the name apart as you leave the intro and the timeline bar
  (`components/fx/ScrollFX.tsx` writes each `[data-progress]` element's progress into `--p`).
- Headings rise word by word out of a mask; blocks rise or slide in once.
- Panels slide in from the right; with a panel open the room recentres in the space left.
- Counters carry their real value in the HTML; only figures below the fold count up, once, when seen.
- Everything stops under `prefers-reduced-motion`: no entrance, no cursor, no scroll effects, all content shown.

## Pictures

All photographs and screenshots are Daniel's own (`public/img/`), shown as taken with no filters.
The deliberate crops are the portrait inside the name and Kith's screenshots, cut to the conversation so they can be read:
the lead one is the lunch card with its overlap warning, and the 4:3 closeup for the monitor comes from a frame of the video.
PACO images come from his Behance project. Projects without screenshots (the agent platform,
freelance work, OptiCloud) use flat drawings in `components/Stills.tsx` until real ones exist.

## Rules for future edits

No 01/02/03 except real sequences (the chapters are one), no gradients, no shadows at rest,
display headlines two lines or fewer at desktop widths. Chapter layouts and motion live in `app/experience.css`. Check with the taste-skill `lint.mjs` and `inspect.mjs`.
