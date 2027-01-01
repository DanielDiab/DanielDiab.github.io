// The facts behind the site: links, pictures, dates, figures and search words, the same in every language.
// What the site says lives in lib/i18n/en.ts and lib/i18n/es.ts. getContent() joins the two for one language.
//
// Only server components call it. What a component in the browser needs, its page passes down, so a page
// carries the texts of one language.

import { en } from "./i18n/en.ts";
import { es } from "./i18n/es.ts";
import { month } from "./i18n/format.ts";
import { existsIn, type Locale, type PageId } from "./i18n/locales.ts";
import type { CardText, ShotText, Slug, StoryText, Texts, Translation } from "./i18n/types.ts";
import { profile } from "./profile.ts";

/** A name that is the same in every language, or the key of one that isn't. */
type Named<K extends "skills" | "certs"> =
  | { name: string; t?: undefined }
  | { t: K extends "skills" ? keyof Texts["home"]["skills"]["names"] : keyof Texts["home"]["path"]["certs"]; name?: undefined };

/* ---------- projects ---------- */

type Picture = { src: string; w: number; h: number };

type ProjectFacts = {
  slug: Slug;
  name: string;
  /** "2026-11", or just a year */
  when: string;
  /** two or three technologies for the Work chapter on the home page */
  tech: string[];
  /** set large on the two big cards of the Work chapter */
  figure?: string;
  link?: { label?: string; href: string };
  image?: Picture & { fit?: "contain" };
  /** a 4:3 detail for small sizes: the monitor in the room and the card in the skill map */
  closeup?: Picture;
  /** a short recording the lead picture can play on the case page: an animated WebP */
  tour?: { src: string };
  /** a real video the case page opens with, and the frame shown until someone plays it */
  video?: Picture & { poster: string };
  gallery?: Picture[];
  /** keeps its case study and its skills, but isn't among the six on display */
  offDisplay?: true;
  keywords: string[];
};

// In order. The first six are on the Work chapter and in the room.
const PROJECTS: ProjectFacts[] = [
  {
    slug: "kith", name: "Kith", when: "2026-11",
    tech: ["Swift", "Foundation Models", "MCP"], figure: "86 s → 2 s",
    link: { label: "github.com/DanielDiab/Kith", href: "https://github.com/DanielDiab/Kith" },
    image: { src: "/img/kith-lunch.webp", w: 750, h: 330 },
    closeup: { src: "/img/kith-closeup.webp", w: 1000, h: 750 },
    video: { src: "/video/kith-demo.mp4", w: 1120, h: 1620, poster: "/img/kith-demo.webp" },
    gallery: [
      { src: "/img/kith-today.webp", w: 1260, h: 1000 },
      { src: "/img/kith-poisoned.webp", w: 1260, h: 1394 },
      { src: "/img/kith-week.webp", w: 1260, h: 700 },
    ],
    keywords: ["swift", "swiftui", "ios", "macos", "iphone", "mac", "apple", "on-device", "foundation models", "eventkit", "calendar", "reminders", "contacts", "siri", "app intents", "agents", "mcp", "guardrails", "prompt injection", "privacy", "local", "ollama", "routing", "evals", "red team", "calendario", "privacidad"],
  },
  {
    slug: "charter", name: "Charter", when: "2026-10",
    tech: ["Python", "LangGraph", "MCP"], figure: "15/15",
    link: { label: "github.com/DanielDiab/Charter", href: "https://github.com/DanielDiab/Charter" },
    // public/img/charter-gate.webp shows an earlier run (red-team 4/4, US$0.00064): retake it before it comes back as `image`
    gallery: [
      { src: "/img/charter-inventory.webp", w: 1362, h: 489 },
      { src: "/img/charter-chat.webp", w: 1391, h: 322 },
      { src: "/img/charter-architect.webp", w: 1388, h: 422 },
    ],
    keywords: ["agents", "platform", "governance", "evaluation", "evals", "gate", "mcp", "langgraph", "ollama", "guardrails", "yaml", "manifest", "enterprise", "llm", "testing", "rag", "llm judge", "rubric"],
  },
  {
    slug: "botville", name: "Botville", when: "2026-12",
    tech: ["Python", "TypeScript", "Claude Code"],
    link: { label: "github.com/DanielDiab/botville", href: "https://github.com/DanielDiab/botville" },
    image: { src: "/img/botville-office.webp", w: 2000, h: 1250 },
    closeup: { src: "/img/botville-closeup.webp", w: 760, h: 570 },
    tour: { src: "/img/botville-tour.webp" },
    gallery: [
      { src: "/img/botville-radar.webp", w: 1600, h: 1000 },
      { src: "/img/botville-agent.webp", w: 2000, h: 1250 },
    ],
    keywords: ["agents", "claude code", "plugin", "developer tools", "pixel art", "canvas", "orchestration", "multi-agent", "monitoring", "python", "typescript", "macos", "ghostty", "vs code", "local", "agentes", "oficina"],
  },
  {
    slug: "senecareader", name: "SenecaReader", when: "2026",
    tech: ["LangGraph", "OCR", "Google Cloud"],
    keywords: ["rag", "retrieval", "documents", "pdf", "ocr", "docx", "scan", "langgraph", "agents", "search", "keyword", "semantic", "guardrails", "prompt injection", "jwt", "auth", "google cloud", "gcp", "university", "minutes", "actas", "documentos"],
  },
  {
    slug: "chromatic", name: "CHRO/MATIC", when: "2026",
    tech: ["React", "TypeScript", "OKLCH"],
    link: { label: "chro-matic.vercel.app", href: "https://chro-matic.vercel.app" },
    image: { src: "/img/chromatic.jpg", w: 1600, h: 940 },
    gallery: [
      { src: "/img/chromatic-studio.jpg", w: 1800, h: 1002 },
    ],
    keywords: ["design", "design system", "color", "oklch", "palette", "tokens", "react", "tailwind", "frontend", "ui", "accessibility"],
  },
  {
    slug: "stochastic", name: "Stochastic", when: "2026",
    tech: ["Python", "Scikit-learn", "Statsmodels"],
    link: { label: "stochastic-beta.vercel.app", href: "https://stochastic-beta.vercel.app" },
    image: { src: "/img/stochastic.jpg", w: 1600, h: 924 },
    gallery: [
      { src: "/img/stochastic-chart.jpg", w: 1800, h: 906 },
      { src: "/img/stochastic-about.jpg", w: 1600, h: 881 },
    ],
    keywords: ["machine learning", "ml", "forecasting", "crypto", "finance", "arima", "random forest", "data", "time series", "backtest", "evaluation", "baseline", "flask", "vercel"],
  },
  {
    slug: "paco", name: "PACO", offDisplay: true, when: "2026-03",
    tech: ["TouchDesigner", "Arduino", "Photogrammetry"],
    link: { href: "https://www.behance.net/gallery/245644523/PACO-Metamorfosis-de-Frecuencia" },
    image: { src: "/img/paco-particles.jpg", w: 810, h: 670 },
    gallery: [
      { src: "/img/paco-vinyl.jpg", w: 1054, h: 600 },
      { src: "/img/paco-network.jpg", w: 1800, h: 588 },
      { src: "/img/paco-touchdesigner.jpg", w: 1146, h: 719 },
    ],
    keywords: ["touchdesigner", "arduino", "photogrammetry", "3d", "scan", "interactive", "installation", "audio", "music", "visual", "creative coding", "art", "hardware"],
  },
];

type Shot = Picture & ShotText;

/** The case study, with its pictures. */
export type Story = Omit<StoryText, "gallery" | "tour" | "video"> & {
  gallery?: Shot[];
  tour?: { src: string; label: string; alt: string };
  video?: NonNullable<ProjectFacts["video"]> & NonNullable<StoryText["video"]>;
};

export type Project = Omit<ProjectFacts, "when" | "link" | "image" | "gallery" | "tour" | "video"> & Omit<CardText, "link" | "image"> & {
  page: PageId;
  period: string;
  link?: { label: string; href: string };
  image?: Shot & { fit?: "contain" };
  /** missing when this language doesn't have the case study: its links lead to the English one and say so */
  story?: Story;
};

function buildProjects(locale: Locale, t: Translation): Project[] {
  return PROJECTS.map(({ when, link, image, gallery, tour, video, ...facts }) => {
    const { link: linkName, image: imageText, ...card } = t.cards[facts.slug];
    const page: PageId = `work/${facts.slug}`;
    const text = existsIn(locale, page) ? t.stories[facts.slug] : undefined;
    return {
      ...facts, ...card, page,
      period: month(locale, when),
      link: link && { href: link.href, label: linkName ?? link.label ?? link.href },
      image: image && { ...image, alt: "", ...imageText },
      story: text && {
        ...text,
        gallery: gallery?.map((g, i) => ({ ...g, alt: "", ...text.gallery?.[i] })),
        tour: tour && text.tour && { ...tour, ...text.tour },
        video: video && text.video && { ...video, ...text.video },
      },
    };
  });
}

/* ---------- experience ---------- */

const ROLES: { key: keyof Texts["home"]["path"]["roles"]; from: string; to?: string; id?: string }[] = [
  { key: "research", from: "2026-01" },
  { key: "teaching", from: "2026-08" },
  { key: "president", from: "2025-12" },
  { key: "ambassador", from: "2026-04" },
  { key: "techtalks", from: "2025-02" },
  { key: "community", from: "2024-08", to: "2025-12" },
  { key: "freelance", from: "2022-11", to: "2024-11", id: "freelance" },
];

export type Credential = { name: string; date: string; id?: string; url?: string };

const CREDENTIALS: { issuer: string; items: (Omit<Credential, "name"> & Named<"certs">)[] }[] = [
  { issuer: "IEEE", items: [{ t: "ieeextreme", date: "2025" }] },
  {
    issuer: "Anthropic",
    items: [
      { name: "Model Context Protocol: Advanced Topics", date: "2026-03", id: "jz3nj4s82uyn", url: "https://verify.skilljar.com/c/jz3nj4s82uyn" },
      { name: "Introduction to Model Context Protocol", date: "2026-03", id: "q5nvmih2swtz", url: "https://verify.skilljar.com/c/q5nvmih2swtz" },
      { name: "Claude Code in Action", date: "2026-03", id: "qdxzw3oemtvf", url: "https://verify.skilljar.com/c/qdxzw3oemtvf" },
      { name: "AI Fluency: Framework & Foundations", date: "2026-03", url: "https://verify.skilljar.com/c/d2v6qkyw8szb" },
      { name: "Claude 101", date: "2026-03", url: "https://verify.skilljar.com/c/de8tnfizypqo" },
      { name: "AI Fluency for Students", date: "2026-03", id: "qk95226xfkeq", url: "https://verify.skilljar.com/c/qk95226xfkeq" },
    ],
  },
  {
    issuer: "NVIDIA",
    items: [
      { name: "Fundamentals of Deep Learning", date: "2026-09", id: "1tO0Ys3ITkGJkXM3sgBKrQ" },
      { name: "Rapid Application Development with LLMs", date: "2026-09", id: "m06La3cFRCa5UZFk7kKM_Q" },
    ],
  },
  {
    issuer: "Microsoft",
    items: [
      { name: "Design Multi-Agent Memory Architectures with Azure Cosmos DB", date: "2026-09" },
      { name: "AI Fluency", date: "2026-09" },
    ],
  },
  { issuer: "AWS", items: [{ t: "aws", date: "2026-08", id: "9756fd36-5166-4744-90e0-8338ed03daf3" }] },
  {
    issuer: "University of Colorado Boulder",
    items: [
      { t: "databases", date: "2025-03", id: "2LO9ZBQRQN9O", url: "https://www.coursera.org/account/accomplishments/specialization/2LO9ZBQRQN9O" },
      { name: "Relational Database Design", date: "2025-03", id: "LOK9FK6GPNSD", url: "https://www.coursera.org/account/accomplishments/verify/LOK9FK6GPNSD" },
      { name: "The Structured Query Language (SQL)", date: "2025-03", id: "BPEYONQMLTIT", url: "https://www.coursera.org/account/accomplishments/records/BPEYONQMLTIT" },
    ],
  },
  {
    issuer: "Universidad de los Andes",
    items: [
      { t: "agents", date: "2026-10", id: "513SLAKK7B7H" },
      { name: "Introduction to UML", date: "2025-02", id: "ZGRA6VYBVFVK" },
    ],
  },
];

/* ---------- skills ---------- */

// The skill map on the home page: each skill names the projects that prove it.
export type Skill = { name: string; projects: string[] };

const SKILLS: { group: keyof Texts["home"]["skills"]["groups"]; skills: (Named<"skills"> & { projects: Slug[] })[] }[] = [
  {
    group: "ai",
    skills: [
      { name: "LangGraph", projects: ["charter", "senecareader"] },
      { t: "mcp", projects: ["kith", "charter"] },
      { name: "RAG", projects: ["charter", "senecareader"] },
      { t: "evals", projects: ["kith", "charter"] },
      { name: "Guardrails", projects: ["kith", "charter", "senecareader"] },
      { t: "local", projects: ["kith", "charter"] },
      { name: "Claude API", projects: ["kith"] },
      { name: "Apple Foundation Models", projects: ["kith"] },
    ],
  },
  {
    group: "code",
    skills: [
      { name: "Python", projects: ["charter", "botville", "stochastic"] },
      { t: "swift", projects: ["kith"] },
      { name: "TypeScript", projects: ["botville", "chromatic"] },
      { name: "React", projects: ["chromatic"] },
      { name: "Tailwind", projects: ["chromatic"] },
      { name: "Flask", projects: ["stochastic"] },
      { name: "Pytest", projects: ["charter"] },
      { t: "plugins", projects: ["botville"] },
    ],
  },
  {
    group: "data",
    skills: [
      { t: "series", projects: ["stochastic"] },
      { name: "Scikit-learn", projects: ["stochastic"] },
      { name: "Pandas", projects: ["stochastic"] },
      { name: "Backtesting", projects: ["stochastic"] },
      { name: "SQLite", projects: ["charter"] },
    ],
  },
  {
    group: "design",
    skills: [
      { t: "color", projects: ["chromatic"] },
      { t: "systems", projects: ["chromatic"] },
      { t: "accessibility", projects: ["chromatic"] },
      { name: "TouchDesigner", projects: ["paco"] },
      { name: "Arduino", projects: ["paco"] },
      { t: "photogrammetry", projects: ["paco"] },
    ],
  },
];

// AI and backend tools used in jobs and courses, without a project on display. Twelve at most:
// the line is there to back the positioning, not to list everything (design and hardware live in their projects).
const TOOLBOX: (string | { t: keyof Texts["home"]["skills"]["names"] })[] = ["LangChain", "LangSmith", { t: "voice" }, "n8n", "Open WebUI", "Azure Cosmos DB", "PostgreSQL", "Redis", "Node.js", "Docker", "AWS", "Google Cloud"];

/* ---------- "Ask what I do" ---------- */

type CapabilityKey = keyof Texts["home"]["capabilities"];

/** An entry of the "what I do" list on the home page. Typing filters it with lib/search.ts. */
export type Capability = {
  key: string; name: string; body: string; proof: string;
  /** where the proof is: a case study, or a place on the home page */
  page?: PageId; hash?: string;
  /** what people type to look for it, in English and Spanish; only words for work this entry really covers */
  keywords: string[];
  /** said under the result when the search has one of these words: what the match does not mean */
  caveat?: { words: string[]; text: string };
};

const CAPABILITIES: { key: CapabilityKey; page?: PageId; hash?: string; keywords: string[]; caveatWords?: string[] }[] = [
  { key: "A", page: "work/charter", keywords: ["agent", "langgraph", "langchain", "guardrails", "llm", "ai", "mcp", "chatbot", "assistant", "agente", "prompt injection", "tools", "memory", "appointments", "appointment", "booking", "reservations", "schedule", "scheduling", "citas", "reservar", "reservas", "agendar", "agenda", "billing agent", "billing invoices", "invoice assistant", "invoices", "invoice", "facturacion", "agente de facturacion", "facturas", "factura"] },
  { key: "V", hash: "#path", keywords: ["voice", "voz", "call", "speech", "class", "teaching", "education", "students", "assistant", "llamadas", "appointments", "appointment", "booking", "reservations", "citas", "reservar", "reservas", "agendar"] },
  { key: "D", page: "work/senecareader", keywords: ["documents", "pdf", "ocr", "rag", "retrieval", "search", "knowledge", "documentos", "buscar", "scan", "invoices", "invoice", "receipts", "facturas", "facturacion", "recibos"] },
  { key: "L", hash: "#freelance", keywords: ["leads", "sales", "crm", "n8n", "make", "automation", "workflow", "ventas", "automatizar", "follow up", "marketing"] },
  { key: "G", page: "work/charter", keywords: ["evaluation", "evals", "testing", "governance", "compliance", "red team", "security", "inventory", "audit", "quality", "gate", "hallucinations", "hallucinate", "accuracy", "reliable", "alucinaciones", "alucinacion", "alucinar", "confiable", "evaluar", "pruebas", "seguridad", "ciberseguridad"] },
  { key: "C", hash: "#freelance", keywords: ["cost", "tokens", "price", "budget", "optimization", "api", "claude", "openai", "costos", "ahorro", "cheap"] },
  { key: "P", page: "work/kith", keywords: ["swift", "swiftui", "ios", "macos", "iphone", "mac", "apple", "on-device", "siri", "calendar", "privacy", "local", "native", "mobile", "movil", "privacidad", "calendario"] },
  { key: "S", page: "work/chromatic", keywords: ["design", "color", "oklch", "tokens", "ui", "figma", "tailwind", "frontend", "accessibility", "diseno"] },
  { key: "W", page: "work/chromatic", keywords: ["web", "next", "react", "node", "typescript", "frontend", "fullstack", "app", "site", "angular"] },
  { key: "R", page: "work/paco", keywords: ["touchdesigner", "arduino", "interactive", "installation", "visuals", "3d", "photogrammetry", "audio", "creative", "art", "event", "museum"] },
  { key: "I", hash: "#path", keywords: ["aws", "cloud", "gcp", "docker", "microservices", "devops", "infrastructure", "ec2", "redis", "postgres", "containers", "contenedores", "nube", "kubernetes", "k8s"], caveatWords: ["kubernetes", "k8s"] },
  { key: "F", page: "work/stochastic", keywords: ["ml", "machine learning", "forecast", "prediction", "data", "arima", "random forest", "crypto", "finance", "python", "model", "backtest", "evaluation"] },
];

/** Shown when a search matches nothing and nothing is even close: agents, documents, evaluation. */
export const CAPABILITY_FALLBACK = ["A", "D", "G"];

/* ---------- photos of the chapter, for /ieee/ and the Community chapter ---------- */

const BOARD = { src: "/img/board.jpg", w: 770, h: 595 };
const PHOTOS = {
  talk: { src: "/img/talk.jpg", w: 1100, h: 1298 },
  ieeextreme: { src: "/img/ieeextreme.jpg", w: 920, h: 515 },
  event: { src: "/img/chapter-event.jpg", w: 900, h: 861 },
  teaching: { src: "/img/teaching.jpg", w: 880, h: 1100 },
};
/** The photo beside each step of the chapter's story, in order. */
const STEP_PHOTOS = [PHOTOS.event.src, PHOTOS.ieeextreme.src, BOARD.src, PHOTOS.teaching.src, PHOTOS.talk.src];

/* ---------- everything, in one language ---------- */

const TEXTS: Record<Locale, Translation> = { en, es };

export function getContent(locale: Locale) {
  const t = TEXTS[locale];
  const { path, skills, community } = t.home;
  const projects = buildProjects(locale, t);
  return {
    locale,
    t,
    projects,
    onDisplay: projects.filter((p) => !p.offDisplay),
    status: `${t.common.role} · ${t.common.now} · ${profile.timezone}`,
    // the hero reads this one, because the role is set large right below it
    statusShort: `${t.common.now}\u00a0·\u00a0${profile.timezone}`,
    mail: t.common.mailSubject,
    roles: ROLES.map(({ key, from, to, id }) => ({ id, ...path.roles[key], when: `${month(locale, from)} – ${to ? month(locale, to) : path.today}` })),
    credentials: CREDENTIALS.map((g) => ({ issuer: g.issuer, items: g.items.map(({ t: k, name, date, ...rest }): Credential => ({ ...rest, name: k ? path.certs[k] : name, date: month(locale, date) })) })),
    skillGroups: SKILLS.map((g) => ({ group: skills.groups[g.group], skills: g.skills.map((s): Skill => ({ name: s.t ? skills.names[s.t] : s.name, projects: s.projects })) })),
    toolbox: TOOLBOX.map((x) => (typeof x === "string" ? x : skills.names[x.t])),
    capabilities: CAPABILITIES.map(({ key, caveatWords, ...rest }): Capability => {
      const { caveat, ...text } = t.home.capabilities[key] as { name: string; body: string; proof: string; caveat?: string };
      return { key, ...rest, ...text, caveat: caveat && caveatWords ? { words: caveatWords, text: caveat } : undefined };
    }),
    board: { ...BOARD, ...community.board },
    ieee: t.ieee && {
      ...t.ieee,
      steps: t.ieee.steps.map((s, i) => ({ ...s, photo: STEP_PHOTOS[i] })),
      events: [...community.events.map((e, i) => ({ ...e, detail: t.ieee!.eventDetails[i] })), ...t.ieee.moreEvents],
      photos: [{ ...BOARD, ...community.board }, ...(Object.keys(PHOTOS) as (keyof typeof PHOTOS)[]).map((k) => ({ ...PHOTOS[k], ...t.ieee!.photos[k] }))],
    },
  };
}

export type Content = ReturnType<typeof getContent>;
