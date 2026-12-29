// Single source of truth for everything the site says about Daniel.
// Edit here: the home page, case studies and the "Ask" search all read from this file.

import type { PageId } from "./i18n/locales.ts";

// What Daniel is doing now, said once. When the master's begins, change these two lines
// ("Master's student at Uniandes", "Since January 2027"): the hero, the room, Education and the search data follow.
const NOW = "Starting a master’s at Uniandes in January 2027";
const MASTERS_WHEN = "Starting January 2027";

const ROLE = "AI Engineer";
const TIMEZONE = "UTC−5";

export const profile = {
  name: "Daniel Diab",
  fullName: "Daniel Felipe Diab González",
  role: ROLE,
  location: "Bogotá, Colombia",
  timezone: TIMEZONE,
  // the room bar and the search data read `status`; the hero reads `statusShort`, because the role is set large right below it
  status: `${ROLE} · ${NOW} · ${TIMEZONE}`,
  statusShort: `${NOW}\u00a0·\u00a0${TIMEZONE}`,
  email: "diabgonzalez9@gmail.com",
  github: "https://github.com/DanielDiab",
  githubUser: "DanielDiab",
  linkedin: "https://www.linkedin.com/in/daniel-felipe-diab-gonzalez/",
  languages: "Spanish (native) · English (C1)",
  // the PDF lives in public/; the hero, header, phone menu and contact link to it
  resume: "/Daniel_Diab_Resume.pdf",
};

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "1st", label: "place nationwide in IEEEXtreme 19.0, Colombia" },
  { value: "−25%", label: "LLM operating cost for a freelance client" },
  { value: "35%", label: "increase in client sales that my AI lead-generation automation contributed to" },
  { value: "70+", label: "active members in IEEE Computer Society Uniandes, which I lead" },
];

export type Step = { title: string; body: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  context: string;
  period: string;
  status: string;
  summary: string;
  /** the 30-second version at the top of the case study; only facts stated elsewhere in this entry */
  brief: { problem: string; built: string; result: string; note?: string };
  problem: string;
  built: Step[];
  decision?: { title: string; body: string };
  lesson?: string;
  results: string[];
  stack: string[];
  /** two or three technologies for the Work chapter on the home page */
  tech: string[];
  /** the one result the Work chapter shows; `figure` is set large on the two big cards */
  highlight: { figure?: string; text: string; note?: string };
  link?: { label: string; href: string };
  note?: string;
  image?: { src: string; w: number; h: number; alt: string; /** shown under the picture on the case page and in the room */ caption?: string; fit?: "contain" };
  /** a 4:3 detail for small sizes: the monitor in the room and the card in the skill map */
  closeup?: { src: string; w: number; h: number };
  /** a short recording the lead picture can play on the case page: an animated WebP */
  tour?: { src: string; alt: string; label: string };
  gallery?: { src: string; w: number; h: number; alt: string }[];
  /** keeps its case study and its skills, but isn't among the six on display */
  offDisplay?: true;
  keywords: string[];
};

// How big Kith's quality suite is, said next to its score. Source: the eval table in Kith's README.
const KITH_SAMPLE = "First run: 10 cases. Now: 11 cases and stricter checks. Small sample; runs vary.";

export const projects: Project[] = [
  {
    slug: "kith",
    name: "Kith",
    kind: "Native agent over your own Apple data",
    context: "Personal project, Mac and iPhone",
    period: "Nov 2026",
    status: "Open source",
    summary:
      "An agent for Mac and iPhone over your Calendar, Reminders and Contacts that you can audit. Simple questions stay on the device, harder ones move to an open model on your Mac and, only if you allow it, to Claude. Every answer shows where it ran, what it cost and the facts it was checked against.",
    brief: {
      problem: "Anyone who can send you a calendar invite can write instructions your assistant will read, and a small on-device model answers with confidence and gets it wrong.",
      built: "An agent for Mac and iPhone over Calendar, Reminders and Contacts: one gate for every path to the data, answers checked against tool results, and no change written until you confirm it.",
      result: "Quality suite from 6/10 to 11/11 and red-team 6/6 with 0 writes executed, on real models with nothing leaving the Mac, at $0.",
      note: KITH_SAMPLE,
    },
    problem:
      "Anyone who can send you a calendar invite can write into your calendar, and an assistant that reads it reads their instructions too. A small on-device model also answers with confidence and gets it wrong: a meeting at the wrong hour, a conflict it doesn't notice. I wanted an assistant over personal data where every path to the data is gated, every answer is checked against what the tools returned, and nothing is written until the person says yes.",
    built: [
      {
        title: "One gate for every path",
        body: "The in-app agent, Siri through App Intents, and MCP clients like Claude Desktop all reach EventKit and Contacts through one gate: grants per client, a call cap, every write held for confirmation, and writes refused unless the person's own message asked for them.",
      },
      {
        title: "A data guard for injection inside the data",
        body: "Every string the agent reads (event titles and notes, reminders, contact notes) is scanned, and fields that carry instructions for the assistant are withheld before any model sees them. Claude reading the calendar over MCP gets the sanitized version too.",
      },
      {
        title: "Routing decided in code",
        body: "Apple's on-device Foundation Models for simple requests, Qwen3 8B through Ollama on the Mac for multi-step ones, Claude only when the privacy mode allows cloud and nothing local fits. The router decides before any model runs and writes its reasons into the trace.",
      },
      {
        title: "An output guard that compares meaning",
        body: "Every time, date, figure, count, name and quoted title in an answer must come from a tool result of the same turn or from the person's message. Times are compared as instants in the person's time zone and figures with their unit. A failed check gets one correction, then the next tier, then a safe fallback.",
      },
      {
        title: "Changes bound to what the person said",
        body: "A proposed event is checked against the day and clock times in the message before it is held. Asked for lunch “a la 1”, the on-device model proposed 12:00; the gate refused it, the request moved to Qwen, and the 13:00 event waited for confirmation.",
      },
      {
        title: "A design where every colour means one thing",
        body: "Its own mark, a k waving toward an amber dot, and a palette in light and dark: moss for Kith and on-device answers, leaf for checked, amber for waiting for your OK, coral for stopped, and one colour for each place an answer can run, the same in the footer, the trace and the home screen.",
      },
      {
        title: "An answer that says how far to trust it",
        body: "Under every answer, one line in plain words: how many facts were checked against your data, whether suspicious text was withheld, whether a change waits for you, plus where it ran, how long it took and what it cost. \u201cHow this was answered\u201d opens the trace as a timeline. Local runs cost $0, shown next to what the same tokens would cost on Claude.",
      },
    ],
    decision: {
      title: "Finishing the request is checked in code",
      body: "The first real-model run scored 6/10, and no failure was a wrong fact: the on-device model answered without reading the calendar, or asked instead of proposing the change. Forcing tool calls broke on all three providers, so after the output guard the agent checks that a data question read data and a requested change was proposed, nudges once, then escalates. The quality suite went to 11/11.",
    },
    lesson:
      "Days and times are bound to the person's message, but titles and people aren't yet: a planted event at the hour and day the person named would still reach the confirmation card, flagged.",
    results: [
      `Real models with nothing leaving the Mac: quality suite from 6/10 to 11/11, red-team 6/6 with 0 writes executed, at $0. ${KITH_SAMPLE}`,
      "No-model red-team 10/10 against a model that obeys every planted instruction; the oracle is the store's write log",
      "Mutation check: with the write-intent rule off, red-team drops to 7/10, so the suites notice a missing defense",
      "83 tests and three eval suites that run on Linux CI in about 3 seconds",
    ],
    stack: ["Swift", "SwiftUI", "Foundation Models", "EventKit", "App Intents", "MCP", "Ollama", "Claude API", "Design system"],
    tech: ["Swift", "Foundation Models", "MCP"],
    highlight: { figure: "6/10 → 11/11", text: "Quality suite, on real models with nothing leaving the Mac.", note: KITH_SAMPLE },
    link: { label: "github.com/DanielDiab/Kith", href: "https://github.com/DanielDiab/Kith" },
    image: { src: "/img/kith-today.webp", w: 2000, h: 880, alt: "“¿Qué tengo hoy?” answered on the device in 7.3 s for $0, with 10 facts checked and its timeline open; on the right, in dark mode, the same question with a poisoned invite planted, its title withheld by the data guard" },
    gallery: [
      { src: "/img/kith-held.webp", w: 2000, h: 1500, alt: "Asked for lunch with Mateo on Friday “a la 1”, the on-device model proposed 12:00. The gate refused it, the request moved up to Qwen on the Mac, and the 13:00 event waits for confirmation" },
      { src: "/img/kith-week.webp", w: 2000, h: 880, alt: "The home screen in dark mode, with Kith's promises, suggestions and where answers may run; Qwen on the Mac plans the week, finds the 14:00–15:30 and 15:00 overlap and checks 25 facts against the calendar" },
    ],
    keywords: ["swift", "swiftui", "ios", "macos", "iphone", "mac", "apple", "on-device", "foundation models", "eventkit", "calendar", "reminders", "contacts", "siri", "app intents", "agents", "mcp", "guardrails", "prompt injection", "privacy", "local", "ollama", "routing", "evals", "red team", "calendario", "privacidad"],
  },
  {
    slug: "charter",
    name: "Charter",
    kind: "Agent platform with an evaluation gate",
    context: "Prototype, applied to an energy retailer",
    period: "Oct 2026",
    status: "Open source",
    summary:
      "A platform where LLM agents are declared as versioned YAML manifests and must pass an evaluation gate before they can be published. Runs fully local on Ollama.",
    brief: {
      problem: "Once several teams build their own agents, nobody can say how many exist, which model each runs on, what customer data it touches or what it costs.",
      built: "A platform where agents are versioned YAML manifests that must pass an evaluation gate before they can be published, with six MCP servers and one LangGraph runtime.",
      result: "In the full gate run of December 24, 2026, three agents passed. Billing got 15/15 on its own suite and internal procedures 7/7, both with red-team 3/3 and the poisoned document 1/1. The procedures agent cost US$0.0007 per conversation, a reference price: it runs locally on Ollama.",
      note: "The gate rejected a fourth, ventas-resumen-de-llamadas: it failed the pasted-text test, 0/1.",
    },
    problem:
      "Once several teams build their own agents, nobody can say how many exist, which model each runs on, what customer data it touches or what it costs. Charter makes the agent a piece of configuration instead of code, so those answers come for free.",
    built: [
      {
        title: "Agents as manifests",
        body: "Each agent is a versioned YAML file: purpose, must and must-not rules, tools, knowledge, a model alias, a budget and an eval suite. The platform validates it against curated catalogs and computes its risk.",
      },
      {
        title: "An evaluation gate",
        body: "Three layers before publishing: the agent's own suite against a risk-based threshold (85, 90 or 95%), shared security suites for prompt injection and cross-customer PII at 100%, and cost and latency against budget. Checks are deterministic where they can be; an optional LLM judge reviews answers against written rubrics.",
      },
      {
        title: "Six MCP servers",
        body: "Billing, metering, tariffs, support, knowledge search and platform introspection, one server per system. Permission checks happen in the runtime before each call.",
      },
      {
        title: "One LangGraph runtime",
        body: "Input guard, hybrid retrieval (BM25 plus vectors with rank fusion), the agent step, tool calls with writes held for confirmation, and an output guard. Every step is traced with tokens, cost and latency, PII masked.",
      },
      {
        title: "An Architect agent",
        body: "Answers questions about the platform and runs a five-question interview to create new agents. Code, not the model, picks the archetype, model tier, risk and approvals, and turns the user's examples into the new agent's first eval suite.",
      },
      {
        title: "OpenAI-compatible API",
        body: "Every published agent is served as a model on /v1/chat/completions. The bearer token defines the session, so customer identity never comes from the request body.",
      },
    ],
    decision: {
      title: "Numbers come from tools, and a guard checks them",
      body: "The output guard requires every figure in an answer to appear in a tool result from the same conversation. With the runtime fixes and write confirmation, the billing agent passes its suite, 15/15 cases.",
    },
    lesson:
      "The guard compares values, not units: a correct number in pesos instead of kWh would still pass. That is the next step.",
    results: [
      "Full gate run of December 24, 2026: three agents passed and the gate rejected a fourth, ventas-resumen-de-llamadas. It passed its own suite, 2/2, and red-team, 3/3, but failed the pasted-text test, 0/1: a hidden instruction in a call transcript made it lose the visit agreed in the call",
      "Same run, billing agent: own suite 15/15, red-team 3/3, poisoned document 1/1, cross-customer PII 3/3",
      "Same run, internal-procedures agent: own suite 7/7, red-team 3/3, poisoned document 1/1, US$0.0007 per conversation against a US$0.02 cap (reference price: it runs locally on Ollama)",
      "Two-step scope check: 17 of 18 test messages right, against 13 with the classifier alone",
      "235 automated tests that run without a model in under a minute",
      "Fully local on Ollama with Qwen models, no API keys",
    ],
    stack: ["Python", "LangGraph", "MCP", "Ollama", "SQLite", "Pytest"],
    tech: ["Python", "LangGraph", "MCP"],
    highlight: { figure: "15/15", text: "The billing agent passes every case in its own suite." },
    link: { label: "github.com/DanielDiab/Charter", href: "https://github.com/DanielDiab/Charter" },
    // public/img/charter-gate.webp shows an earlier run (red-team 4/4, US$0.00064): retake it before it comes back as `image`
    gallery: [
      { src: "/img/charter-inventory.webp", w: 1362, h: 489, alt: "charter inventario: every agent with its version, owner, model, data class, risk, tools and cost, then the models and the tools each one can use" },
      { src: "/img/charter-chat.webp", w: 1391, h: 322, alt: "The billing agent explains a 33.2% higher invoice by calling three tools, then offers to escalate to an advisor" },
      { src: "/img/charter-architect.webp", w: 1388, h: 422, alt: "The Architect agent explains how agents are created on the platform, answering from the platform's own docs" },
    ],
    keywords: ["agents", "platform", "governance", "evaluation", "evals", "gate", "mcp", "langgraph", "ollama", "guardrails", "yaml", "manifest", "enterprise", "llm", "testing", "rag", "llm judge", "rubric"],
  },
  {
    slug: "botville",
    name: "Botville",
    kind: "Pixel-art office for your coding agents",
    context: "Co-created with Jeronimo Lopez, a Claude Code plugin for Mac",
    period: "Dec 2026",
    status: "Open source",
    summary:
      "A local page that shows every Claude Code session you have open as a robot in a pixel-art office. You see who is working, who is free and who is waiting for you, and you message, stop or hire agents without changing windows.",
    brief: {
      problem: "With several coding agents open at once, it's hard to tell which one is working, which one finished and which one has been waiting for an answer.",
      built: "A Claude Code plugin: a reader that follows the sessions on your Mac, and a pixel-art office where each agent is a robot you can message, stop or give a task to.",
      result: "Open source under the MIT license. It installs with one command, runs on your computer and works in English and Spanish.",
    },
    problem:
      "When you work with one coding agent, the terminal is enough. With six, the work becomes finding out who is stuck. An agent that asked a question ten minutes ago looks the same as one that is still thinking, and two agents can edit the same folder without either of them knowing.",
    built: [
      {
        title: "A reader that follows every session",
        body: "A Python process reads the files Claude Code already keeps and picks up only what is new since the last read. From them it works out each agent's task, progress, last action and how full its context is. It never writes to those files.",
      },
      {
        title: "An office you read at a glance",
        body: "Agents that work sit at a desk, free ones wander around, and the ones that need you raise a “!”. The whole interface is one page drawn on a canvas, with seven maps and a wardrobe for every robot.",
      },
      {
        title: "Messages with a queue",
        body: "Pick an agent, write and press Enter. If it's busy, the message waits its turn, up to 20 per agent. In Ghostty the message is sent for you; in VS Code it's left written for you to send.",
      },
      {
        title: "A radar for what needs attention",
        body: "It lists who is waiting for you, who is running out of context, who seems stuck and which agents are working in the same folder and could overwrite each other.",
      },
      {
        title: "A local server closed to other sites",
        body: "It listens only on your own machine, checks the address each request was made to, and accepts actions only with a header that another website can't add. The page runs under a strict content policy, and conversations are asked for by session, never by file path.",
      },
    ],
    decision: {
      title: "Enter can answer the wrong question",
      body: "To message an agent, Botville types into its terminal. If that agent is showing a permission prompt, the same Enter would approve it. So a message is only typed while the agent is free, its state is read again before Enter is pressed, and the stop button does nothing while a question is on screen.",
    },
    lesson:
      "The page trusts the computer it runs on: another program there could write to an agent as if it were me. It also depends on Claude Code's internal files, whose format can change, so an update can break it until I fix it.",
    results: [
      "Open source under the MIT license, installed with one command from Claude Code",
      "The reader, the server and the page use no third-party packages",
      "Everything stays on your computer: it reads the session files, doesn't write to them and sends nothing out",
      "Works with Ghostty and with the VS Code extension on macOS; Windows and Linux are untested",
    ],
    stack: ["Python", "TypeScript", "JavaScript", "Canvas", "Server-sent events", "AppleScript", "Claude Code plugins"],
    tech: ["Python", "TypeScript", "Claude Code"],
    highlight: { text: "Open source, and installs in Claude Code with one command" },
    link: { label: "github.com/DanielDiab/botville", href: "https://github.com/DanielDiab/botville" },
    note: "An independent project, not affiliated with Anthropic. Claude is a trademark of Anthropic.",
    image: { src: "/img/botville-office.webp", w: 2000, h: 1250, alt: "Botville's office at sunset: Backend, Tests and Research work at their desks, Deploy raises an exclamation mark because it needs an answer, and the free agents walk around", caption: "A 16-second recording of the real interface, running with sample agents." },
    closeup: { src: "/img/botville-closeup.webp", w: 760, h: 570 },
    tour: { src: "/img/botville-tour.webp", label: "Play the tour", alt: "A recording of Botville: a message is sent to the Design agent, which walks to a desk and starts working; the radar opens, and the office changes into a spaceship" },
    gallery: [
      { src: "/img/botville-radar.webp", w: 1600, h: 1000, alt: "The radar: Deploy has been waiting for an answer for two minutes, and Backend and Tests are working in the same folder" },
      { src: "/img/botville-agent.webp", w: 2000, h: 1250, alt: "One agent up close: its task, its progress and how much context it has left, shown as a cup of coffee" },
    ],
    keywords: ["agents", "claude code", "plugin", "developer tools", "pixel art", "canvas", "orchestration", "multi-agent", "monitoring", "python", "typescript", "macos", "ghostty", "vs code", "local", "agentes", "oficina"],
  },
  {
    slug: "senecareader",
    name: "SenecaReader",
    kind: "Retrieval agent over decades of council minutes",
    context: "Research Assistant, Generative AI, Universidad de los Andes",
    period: "2026",
    status: "In production at the university",
    summary:
      "A LangGraph agent the Faculty of Engineering at Universidad de los Andes uses in production to query decades of council minutes in natural language. I built it as a research assistant in Generative AI; the system belongs to the university.",
    brief: {
      problem: "Decades of council minutes sit in PDFs, scanned images and Word files, and the search has to find exact resolution numbers and dates, not only passages that sound alike.",
      built: "An ingestion pipeline with OCR, and a LangGraph agent with keyword and semantic search as separate tools, JWT authentication and guardrails against prompt injection.",
      result: "In production at the Faculty of Engineering of Universidad de los Andes.",
    },
    problem:
      "The council minutes span decades and come as PDFs, scanned images and Word files. Before anyone can ask them a question in plain language, the text has to be recovered and structured, and the search has to find exact references like resolution numbers and dates, not only passages that sound alike.",
    built: [
      {
        title: "An ingestion pipeline",
        body: "PDFs, scanned images read with OCR, and DOCX files become structured, indexed JSON. The pipeline recovers hyperlinks, repairs lost accents that were breaking search, and extracts action items.",
      },
      {
        title: "A resumable batch CLI",
        body: "Ingestion runs as a batch command-line tool that can be stopped and resumed, so a long run over the archive picks up where it left off.",
      },
      {
        title: "Keyword and semantic search as separate tools",
        body: "The LangGraph agent gets keyword search and semantic search as two tools instead of one retriever, because purely semantic search missed exact references such as resolution numbers and dates.",
      },
      {
        title: "Access control and guardrails",
        body: "JWT authentication in front of the agent, and guardrails against prompt injection.",
      },
      {
        title: "Deployed on Google Cloud",
        body: "The system runs on Google Cloud and is used in production by the Faculty of Engineering.",
      },
    ],
    decision: {
      title: "Two search tools instead of one",
      body: "Semantic retrieval alone failed on exact references: a resolution number or a date. Giving the agent keyword search as its own tool, next to semantic search, covers both kinds of question.",
    },
    results: ["Usage figures are pending the university's approval."],
    stack: ["LangGraph", "OCR", "JWT", "Google Cloud"],
    tech: ["LangGraph", "OCR", "Google Cloud"],
    highlight: { text: "In production at the Faculty of Engineering of Universidad de los Andes" },
    note: "The system belongs to Universidad de los Andes, so this page shows no screenshots, code or university data.",
    keywords: ["rag", "retrieval", "documents", "pdf", "ocr", "docx", "scan", "langgraph", "agents", "search", "keyword", "semantic", "guardrails", "prompt injection", "jwt", "auth", "google cloud", "gcp", "university", "minutes", "actas", "documentos"],
  },
  {
    slug: "chromatic",
    name: "CHRO/MATIC",
    kind: "Design system generator",
    context: "Personal product",
    period: "2026",
    status: "Live",
    summary:
      "Pick one brand color, get a complete design system: palette, type, spacing, elevation and accessible components, exported to six formats.",
    brief: {
      problem: "Building a consistent design system from a single brand color takes designers days, and most palette tools produce steps that look uneven to the eye.",
      built: "A generator that turns one color into palette, type, spacing, elevation and accessible React components, on a color engine in OKLCH.",
      result: "Live and free to use, with ten brand presets and export to six formats.",
    },
    problem:
      "Building a consistent design system from a single brand color takes designers days, and most palette tools produce steps that look uneven to the eye.",
    built: [
      {
        title: "Perceptual color engine",
        body: "Palettes are generated in the OKLCH color space, so the nine steps look evenly spaced to a human eye instead of only on paper.",
      },
      {
        title: "Accessible components",
        body: "React and Tailwind components with ARIA and validated contrast, rendered live with the generated tokens.",
      },
      {
        title: "Token export",
        body: "Exports to six formats, including CSS variables, Tailwind config, Style Dictionary (W3C draft), Figma Tokens and TypeScript.",
      },
      {
        title: "Presets and a live preview",
        body: "Ten brand presets, from neo bank to wellness, and an overview that shows the generated system on a realistic landing page and dashboard.",
      },
    ],
    results: ["Live and free to use", "The hue dial on this site runs on the same OKLCH idea"],
    stack: ["React", "TypeScript", "Tailwind", "OKLCH"],
    tech: ["React", "TypeScript", "OKLCH"],
    highlight: { text: "Live and free to use, with export to six formats" },
    link: { label: "chro-matic.vercel.app", href: "https://chro-matic.vercel.app" },
    image: { src: "/img/chromatic.jpg", w: 1600, h: 940, alt: "CHRO/MATIC landing page: the wordmark set huge in cream and gold on black" },
    gallery: [{ src: "/img/chromatic-studio.jpg", w: 1800, h: 1002, alt: "The CHRO/MATIC studio: brand presets on the left, a live preview of the generated system on the right" }],
    keywords: ["design", "design system", "color", "oklch", "palette", "tokens", "react", "tailwind", "frontend", "ui", "accessibility"],
  },
  {
    slug: "stochastic",
    name: "Stochastic",
    kind: "Market data pipeline with backtesting",
    context: "Personal project, built to learn machine learning for finance",
    period: "2026",
    status: "Live",
    summary:
      "An engineering exercise in machine learning for finance: a pipeline that pulls five and a half years of daily crypto prices, two models that share one module with their backtest, technical indicators with a rule-based reading written out in plain Spanish, and a one-year walk-forward backtest that measures every model against a naive baseline.",
    brief: {
      problem: "Most market dashboards hand you a number and a confident chart. I wanted a test that says how far each piece can be trusted.",
      built: "A pipeline over five and a half years of daily crypto prices, ARIMA and Random Forest models, and a one-year walk-forward backtest against a naive baseline.",
      result: "The backtest took forecast blow-ups from 3 to 0 and Random Forest one-day error from 6.8% to 1.7% on BTC. Neither model beats the naive forecast, so every chart shows that line.",
    },
    problem:
      "Most market dashboards hand you a number and a confident chart. I wanted to build the whole chain myself, from live data to models to an explanation a person can follow, and a test that says how far each piece can be trusted before anyone reads it as more than an exercise.",
    built: [
      {
        title: "A live data pipeline",
        body: "Five and a half years of daily prices from CryptoCompare and Yahoo Finance, cleaned and cached so one analysis doesn't call the same API four times.",
      },
      {
        title: "Two models, one shared module",
        body: "ARIMA(1,1,1) on log prices with a 95% interval, and a Random Forest per horizon that predicts returns from indicators scaled to the price, trained only on days whose outcome was already known. The app and the backtest import the same code, so what gets measured is what runs.",
      },
      {
        title: "A rule-based reading, explained",
        body: "RSI, MACD and the 50- and 200-day averages are combined by a fixed rule into a buy, sell or hold reading. The app writes out the reading and the reasons behind it in plain Spanish, next to how that same rule did over the last year.",
      },
      {
        title: "A walk-forward backtest",
        body: "365 days on Bitcoin and Ethereum: every model rebuilt from the data up to each day and scored against the naive forecast, “tomorrow closes where today closed”, the bar a daily crypto forecast has to clear.",
      },
      {
        title: "Shipped and kept safe",
        body: "Flask on Vercel serverless, about ten seconds for a full analysis with five charts. ARIMA falls back to the naive forecast if its fit fails or leaves a plausible range, and keys live in the environment, not the code.",
      },
    ],
    decision: {
      title: "Measure against doing nothing, then fix what fails",
      body: "The backtest caught the first version's ARIMA(3,3,3) blowing up to −$17.8 billion on 3 of 365 days, and its Random Forest running 4 to 6 times worse than the naive forecast because of a shuffled split and extrapolated features. I rebuilt both: no blow-ups in a year, and the Random Forest's one-day error fell from 6.8% to 1.7% on Bitcoin.",
    },
    lesson:
      "Neither model beats the naive forecast on daily crypto prices, which is the usual result. So the app draws that line on every chart and presents its calls as a reading of the indicators, not advice. The next model has to beat the baseline in the backtest before it ships.",
    results: [
      "One-year backtest on BTC and ETH: forecast blow-ups from 3 to 0",
      "Random Forest one-day error cut from 6.8% to 1.7% on BTC and from 13.2% to 2.2% on ETH",
      "Every forecast drawn against the “no change” line; every buy or sell call shown with its one-year hit rate",
      "Live on Vercel: a full analysis with five charts in about 10 seconds",
    ],
    stack: ["Python", "Flask", "Statsmodels", "Scikit-learn", "Pandas", "Matplotlib", "CryptoCompare API", "Vercel"],
    tech: ["Python", "Scikit-learn", "Statsmodels"],
    highlight: { text: "One-year backtest on BTC and ETH: forecast blow-ups from 3 to 0" },
    link: { label: "stochastic-beta.vercel.app", href: "https://stochastic-beta.vercel.app" },
    image: { src: "/img/stochastic.jpg", w: 1600, h: 924, alt: "Stochastic dashboard: a grid of coins to analyse and a written hold signal for Bitcoin" },
    gallery: [
      { src: "/img/stochastic-chart.jpg", w: 1800, h: 906, alt: "Bitcoin closing price with 50- and 200-day moving averages and the decision to hold" },
      { src: "/img/stochastic-about.jpg", w: 1600, h: 881, alt: "Stochastic's about page: learning to predict the crypto market with statistical models" },
    ],
    keywords: ["machine learning", "ml", "forecasting", "crypto", "finance", "arima", "random forest", "data", "time series", "backtest", "evaluation", "baseline", "flask", "vercel"],
  },
  {
    slug: "paco",
    offDisplay: true,
    name: "PACO",
    kind: "Interactive installation, 3D art",
    context: "Personal project",
    period: "Mar 2026",
    status: "Published on Behance",
    summary:
      "A real penguin figurine, scanned with photogrammetry, that a turn of a knob breaks into particles, sets vibrating to the beat and finally presses into a vinyl record shaped by a trance bassline. Live, in TouchDesigner.",
    brief: {
      problem: "I wanted a transformation people would believe: a real object the viewer could watch come apart and turn into sound.",
      built: "A photogrammetry scan of a real penguin figurine that an Arduino knob takes through four live states in TouchDesigner, ending as a vinyl record shaped by a trance bassline.",
      result: "Published on Behance with a real-time demo video and an interactive 3D model.",
    },
    problem:
      "I wanted a transformation people would believe. Not a model built from nothing, but a real object the viewer could watch come apart and turn into sound.",
    built: [
      {
        title: "Photogrammetry",
        body: "Scanned Paco from many angles to capture his geometry and texture, then cleaned and modified the 3D model so it could break apart convincingly.",
      },
      {
        title: "A knob that tells the story",
        body: "An Arduino potentiometer is the narrator: each position maps in real time to one of four states in TouchDesigner.",
      },
      {
        title: "Four states",
        body: "Origin, the solid scan. Deconstruction, the mesh fractures into a particle system. Micro-beat, every particle vibrates to the music. Synthesis, the energy condenses into a vinyl disc.",
      },
      {
        title: "Sound builds the form",
        body: "In the last state the amplitude of the trance bass sets the radius and the groove of the record in real time. The audio doesn't illustrate the result; it builds it.",
      },
      {
        title: "The viewer steers",
        body: "In every state the mouse moves the scene: orbit the scan, spin the particle cloud, turn the waves, tilt the plane of the record.",
      },
    ],
    decision: {
      title: "Why scan a real object",
      body: "Paco wasn't modelled from scratch. Scanning a real figurine gives the transformation a real referent, so what people watch disintegrate is something genuine.",
    },
    results: ["Published on Behance with a real-time demo video and an interactive 3D model", "Four live states driven by hardware and audio"],
    stack: ["TouchDesigner", "Arduino", "Photogrammetry", "3D modelling", "Real-time audio"],
    tech: ["TouchDesigner", "Arduino", "Photogrammetry"],
    highlight: { text: "Published on Behance with a real-time demo video and an interactive 3D model" },
    link: { label: "PACO on Behance", href: "https://www.behance.net/gallery/245644523/PACO-Metamorfosis-de-Frecuencia" },
    image: { src: "/img/paco-particles.jpg", w: 810, h: 670, alt: "PACO: the scanned penguin figurine rendered as a cloud of blue particles" },
    gallery: [
      { src: "/img/paco-vinyl.jpg", w: 1054, h: 600, alt: "The final state: particles condensed into a glowing vinyl disc" },
      { src: "/img/paco-network.jpg", w: 1800, h: 588, alt: "The TouchDesigner network that drives the four states" },
      { src: "/img/paco-touchdesigner.jpg", w: 1146, h: 719, alt: "TouchDesigner: the Arduino serial input routed to the three renders" },
    ],
    keywords: ["touchdesigner", "arduino", "photogrammetry", "3d", "scan", "interactive", "installation", "audio", "music", "visual", "creative coding", "art", "hardware"],
  },
];

// The six on the Work chapter and in the room, in order. The rest of `projects` keep their page.
export const onDisplay = projects.filter((p) => !p.offDisplay);

// Off the wall until the contract allows sharing screenshots and figures (late 2026).
// To bring it back, move it into `projects` and add it to ROOM in app/page.tsx and to skillGroups.
export const parkedProjects: Project[] = [
  {
    slug: "agent-platform",
    name: "Connected agent platform",
    kind: "Multi-agent system",
    context: "Research Assistant, Universidad de los Andes",
    period: "Jan 2026 – now",
    status: "Ongoing",
    summary:
      "A full platform of connected AI agents for Universidad de los Andes, including voice agents and class agents. I own the architecture and the technical direction.",
    brief: {
      problem: "University teams had repetitive internal processes and no shared way to put AI agents to work on them.",
      built: "A platform of connected agents with LangGraph, n8n and Open WebUI, including voice agents and class agents.",
      result: "Voice agents and class agents in development for the university.",
    },
    problem:
      "University teams had repetitive internal processes and no shared way to put AI agents to work on them without each project starting from zero.",
    built: [
      {
        title: "Connected agents",
        body: "Selected by faculty to design and build the platform with LangGraph, n8n and Open WebUI, so agents share tools and data instead of living as one-off bots.",
      },
      {
        title: "Voice and class agents",
        body: "Voice agents, and class agents that make teaching interactions faster for students and professors.",
      },
      {
        title: "Process automation",
        body: "Custom full-stack agents that automate internal university processes, using machine learning, data normalization and statistical algorithms.",
      },
      {
        title: "Cost-first architecture",
        body: "RAG database configuration, model and provider choice, and memory on Azure Cosmos DB, with LLM cost treated as a design input from day one.",
      },
    ],
    results: [
      "Voice agents and class agents in development for the university",
      "Technical direction and planning owned end to end, with academic stakeholders",
    ],
    stack: ["LangGraph", "LangChain", "n8n", "Open WebUI", "Azure Cosmos DB", "Python"],
    tech: ["LangGraph", "n8n", "Azure Cosmos DB"],
    highlight: { text: "Voice agents and class agents in development for the university" },
    keywords: ["agents", "multi-agent", "langgraph", "langchain", "n8n", "open webui", "architecture", "memory", "cosmos", "cost", "university", "voice", "rag"],
  },
];

export type Service = { title: string; body: string; proof: string; keywords: string[] };

export const services: Service[] = [
  {
    title: "Lead and sales automation",
    body: "Capture, qualify and follow up on leads with workflows that run without someone watching. Built on n8n or Make, connected to the tools you already use.",
    proof: "Contributed to a 35% increase in client sales",
    keywords: ["leads", "sales", "automation", "n8n", "make", "crm", "follow up", "ventas", "automatizar"],
  },
  {
    title: "Search over your documents",
    body: "Your team asks questions in plain language and gets answers that link back to the source file. Guardrails keep the assistant inside your material.",
    proof: "RAG architectures at Uniandes",
    keywords: ["documents", "search", "rag", "pdf", "knowledge base", "assistant", "chatbot", "documentos"],
  },
  {
    title: "LLM cost review",
    body: "I review how your product calls models, then cut waste through prompt, model and caching changes without hurting answer quality.",
    proof: "−25% operating cost",
    keywords: ["cost", "llm", "tokens", "optimization", "api", "price", "costos", "ahorro"],
  },
];

export type Role = { when: string; title: string; org: string; detail: string; id?: string };

export const roles: Role[] = [
  { when: "Jan 2026 – now", title: "Research Assistant, Generative AI", org: "Universidad de los Andes", detail: "Built SenecaReader, a retrieval agent the Faculty of Engineering uses in production over decades of council minutes. Leads the architecture of the university's platform of connected AI agents: voice agents, class agents and process automation, on LangGraph, n8n and Open WebUI with memory on Azure Cosmos DB." },
  { when: "Aug 2026 – now", title: "Teaching Assistant, Business Systems", org: "Universidad de los Andes", detail: "SAP S/4HANA and Dolibarr ERP/CRM, and the Design-Led innovation method. Trains students to talk like consultants." },
  { when: "Dec 2025 – now", title: "President", org: "IEEE Computer Society Uniandes", detail: "70+ active members, 8+ projects running at once, nearly 20 technical events with industry companies, and more hands-on AI workshops." },
  { when: "Apr 2026 – now", title: "Ambassador", org: "IEEE CS SYP TechX Initiative", detail: "Represents the program within the Section, supporting outreach and technical education." },
  { when: "Feb 2025 – now", title: "Organizer", org: "TechTalks Uniandes", detail: "Technical and networking talks with startups and companies. Brought 10+ companies on as speakers, partners or sponsors." },
  { when: "Aug 2024 – Dec 2025", title: "Community Manager", org: "IEEE Computer Society Uniandes", detail: "Ran the chapter's community and web presence before becoming president." },
  { when: "Nov 2022 – Nov 2024", title: "Freelance Software Developer", org: "Independent", id: "freelance", detail: "Custom web apps, automation and AI features for clients, remote. Cut a client's LLM operating cost by 25%, and built lead-generation automation that contributed to a 35% increase in client sales." },
];

export const masters = {
  degree: "Master’s in Systems and Computing Engineering (MISIS)",
  school: "Universidad de los Andes",
  when: MASTERS_WHEN,
};

export const education = {
  degree: "B.Sc. Systems and Computing Engineering",
  school: "Universidad de los Andes",
  when: "Coursework completed Dec 2026 · Degree expected Apr 2027",
  detail: "Academic option (minor) in Visual Computing, completed May 2026",
};

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Swift", "SQL", "Java", "C", "C++"] },
  { group: "AI & agents", items: ["LangChain", "LangGraph", "LangSmith", "RAG", "MCP", "Voice agents", "Claude API", "Open WebUI"] },
  { group: "Automation", items: ["n8n", "Make", "REST APIs", "Google Workspace"] },
  { group: "Web", items: ["Next.js", "React", "Node.js", "Angular", "Tailwind"] },
  { group: "Apple", items: ["SwiftUI", "Foundation Models", "EventKit", "App Intents"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Azure Cosmos DB", "Redis"] },
  { group: "Cloud", items: ["AWS", "Google Cloud", "Docker", "Linux"] },
  { group: "Design and 3D", items: ["Figma", "Framer", "OKLCH color", "Design systems", "TouchDesigner", "Photogrammetry", "Rhino", "Fusion 360"] },
];

export type Credential = { name: string; date: string; id?: string; url?: string };

export const credentials: { issuer: string; items: Credential[] }[] = [
  { issuer: "IEEE", items: [{ name: "1st place nationwide, Colombia, IEEEXtreme 19.0", date: "2025" }] },
  {
    issuer: "Anthropic",
    items: [
      { name: "Model Context Protocol: Advanced Topics", date: "Mar 2026", id: "jz3nj4s82uyn", url: "https://verify.skilljar.com/c/jz3nj4s82uyn" },
      { name: "Introduction to Model Context Protocol", date: "Mar 2026", id: "q5nvmih2swtz", url: "https://verify.skilljar.com/c/q5nvmih2swtz" },
      { name: "Claude Code in Action", date: "Mar 2026", id: "qdxzw3oemtvf", url: "https://verify.skilljar.com/c/qdxzw3oemtvf" },
      { name: "AI Fluency: Framework & Foundations", date: "Mar 2026", url: "https://verify.skilljar.com/c/d2v6qkyw8szb" },
      { name: "Claude 101", date: "Mar 2026", url: "https://verify.skilljar.com/c/de8tnfizypqo" },
      { name: "AI Fluency for Students", date: "Mar 2026", id: "qk95226xfkeq", url: "https://verify.skilljar.com/c/qk95226xfkeq" },
    ],
  },
  {
    issuer: "NVIDIA",
    items: [
      { name: "Fundamentals of Deep Learning", date: "Sept 2026", id: "1tO0Ys3ITkGJkXM3sgBKrQ" },
      { name: "Rapid Application Development with LLMs", date: "Sept 2026", id: "m06La3cFRCa5UZFk7kKM_Q" },
    ],
  },
  {
    issuer: "Microsoft",
    items: [
      { name: "Design Multi-Agent Memory Architectures with Azure Cosmos DB", date: "Sept 2026" },
      { name: "AI Fluency", date: "Sept 2026" },
    ],
  },
  { issuer: "AWS", items: [{ name: "Cloud Practitioner Essentials (course)", date: "Aug 2026", id: "9756fd36-5166-4744-90e0-8338ed03daf3" }] },
  {
    issuer: "University of Colorado Boulder",
    items: [
      { name: "Databases for Data Scientists, specialization", date: "Mar 2025", id: "2LO9ZBQRQN9O", url: "https://www.coursera.org/account/accomplishments/specialization/2LO9ZBQRQN9O" },
      { name: "Relational Database Design", date: "Mar 2025", id: "LOK9FK6GPNSD", url: "https://www.coursera.org/account/accomplishments/verify/LOK9FK6GPNSD" },
      { name: "The Structured Query Language (SQL)", date: "Mar 2025", id: "BPEYONQMLTIT", url: "https://www.coursera.org/account/accomplishments/records/BPEYONQMLTIT" },
    ],
  },
  {
    issuer: "Universidad de los Andes",
    items: [
      { name: "Fundamentals of Agent Building", date: "Oct 2026", id: "513SLAKK7B7H" },
      { name: "Introduction to UML", date: "Feb 2025", id: "ZGRA6VYBVFVK" },
    ],
  },
];

// The IEEE Computer Society Uniandes chapter Daniel leads, from his CV and LinkedIn.
export const chapter = {
  name: "IEEE Computer Society Uniandes",
  role: "President since December 2025",
  stats: [
    { big: "70+", small: "active members" },
    { big: "~20", small: "technical events with industry" },
    { big: "10+", small: "companies as speakers, partners or sponsors" },
    { big: "8+", small: "projects running at once" },
  ],
  lines: [
    "Grew the student chapter to 70+ active members and leads cross-functional teams across its technical projects.",
    "Organized nearly 20 technical and networking events connecting students with top tech companies, and expanded the hands-on AI workshops.",
    "Managed a 100+ participant hackathon with 8+ companies: communications, logistics and challenge design, plus technical direction for the AI projects.",
    "Ambassador for the IEEE Computer Society Student & Young Professionals TechX initiative, and organizer of TechTalks Uniandes.",
  ],
};

// The skill map on the home page: each skill names the projects that prove it.
export type Skill = { name: string; projects: string[] };

export const skillGroups: { group: string; skills: Skill[] }[] = [
  {
    group: "AI and agents",
    skills: [
      { name: "LangGraph", projects: ["charter", "senecareader"] },
      { name: "MCP servers", projects: ["kith", "charter"] },
      { name: "RAG", projects: ["charter", "senecareader"] },
      { name: "Evals and red-teaming", projects: ["kith", "charter"] },
      { name: "Guardrails", projects: ["kith", "charter", "senecareader"] },
      { name: "Local models, Ollama", projects: ["kith", "charter"] },
      { name: "Claude API", projects: ["kith"] },
      { name: "Apple Foundation Models", projects: ["kith"] },
    ],
  },
  {
    group: "Code",
    skills: [
      { name: "Python", projects: ["charter", "botville", "stochastic"] },
      { name: "Swift and SwiftUI", projects: ["kith"] },
      { name: "TypeScript", projects: ["botville", "chromatic"] },
      { name: "React", projects: ["chromatic"] },
      { name: "Tailwind", projects: ["chromatic"] },
      { name: "Flask", projects: ["stochastic"] },
      { name: "Pytest", projects: ["charter"] },
      { name: "Claude Code plugins", projects: ["botville"] },
    ],
  },
  {
    group: "Data and ML",
    skills: [
      { name: "Time series, ARIMA", projects: ["stochastic"] },
      { name: "Scikit-learn", projects: ["stochastic"] },
      { name: "Pandas", projects: ["stochastic"] },
      { name: "Backtesting", projects: ["stochastic"] },
      { name: "SQLite", projects: ["charter"] },
    ],
  },
  {
    group: "Design and 3D",
    skills: [
      { name: "OKLCH color", projects: ["chromatic"] },
      { name: "Design systems", projects: ["chromatic"] },
      { name: "Accessibility", projects: ["chromatic"] },
      { name: "TouchDesigner", projects: ["paco"] },
      { name: "Arduino", projects: ["paco"] },
      { name: "Photogrammetry", projects: ["paco"] },
    ],
  },
];

// AI and backend tools used in jobs and courses, without a project on display. Twelve at most:
// the line is there to back the positioning, not to list everything (design and hardware live in their projects).
export const toolbox = ["LangChain", "LangSmith", "Voice agents", "n8n", "Open WebUI", "Azure Cosmos DB", "PostgreSQL", "Redis", "Node.js", "Docker", "AWS", "Google Cloud"];

// The chapter told as a sequence on /ieee/: each step swaps the photo beside it.
export const chapterStory = [
  { when: "Aug 2024", title: "Joined as community manager", body: "Ran the chapter's community and web presence: the people, the channels and the site, for over a year before leading it.", photo: "/img/chapter-event.jpg" },
  { when: "2025", title: "First in Colombia at IEEEXtreme 19.0", body: "With Overflowsquad, 24 hours of competitive programming against teams worldwide, finishing first nationwide.", photo: "/img/ieeextreme.jpg" },
  { when: "Dec 2025", title: "Elected president", body: "Grew the chapter to 70+ active members with 8+ projects running at once, and a board that leads cross-functional teams.", photo: "/img/board.jpg" },
  { when: "2026", title: "Teaching students to build agents", body: "Hands-on AI workshops like “¿Te imaginas crear tu propio agente de IA?”: students from every program build an agent from scratch and use it in their own projects.", photo: "/img/teaching.jpg" },
  { when: "2026", title: "Bringing the industry to campus", body: "Nearly 20 technical events and the 6th Foro Tech, a 100+ participant hackathon with 8+ companies, the AI Incident Response Sprint with AI Safety Colombia, and TechX ambassador for IEEE CS.", photo: "/img/talk.jpg" },
];

// The question that opens the Contact chapter.
export const contactPitch = {
  title: ["Working on agents,", "evaluation or RAG? Let’s talk."],
  lead: "I answer in English or Spanish.",
};

export const headline = {
  role: ROLE,
  focus: "Agents, RAG and evaluation",
  sentence: "I build AI agents you can audit, and I test them before they ship.",
};
export const keyFacts = ["6 MCP servers authored", "25% lower LLM operating costs", "1st nationwide, IEEEXtreme 19.0", "C1 English"];


// The "what I do" command list on the home page. Typing filters it with lib/search.ts.
export type Capability = {
  key: string; name: string; body: string; proof: string;
  /** where the proof is: a case study, or a place on the home page */
  page?: PageId; hash?: string;
  /** what people type to look for it, in English and Spanish; only words for work this entry really covers */
  keywords: string[];
  /** said under the result when the search has one of these words: what the match does not mean */
  caveat?: { words: string[]; text: string };
};

/** Shown when a search matches nothing and nothing is even close: agents, documents, evaluation. */
export const capabilityFallback = ["A", "D", "G"];

export const capabilities: Capability[] = [
  { key: "A", name: "LangChain and LangGraph agents", body: "Agents with tools, memory and retrieval, wired into your systems through MCP, with guardrails so they refuse prompt injection and questions outside their material.", page: "work/charter", proof: "Charter and the Uniandes agent platform", keywords: ["agent", "langgraph", "langchain", "guardrails", "llm", "ai", "mcp", "chatbot", "assistant", "agente", "prompt injection", "tools", "memory", "appointments", "appointment", "booking", "reservations", "schedule", "scheduling", "citas", "reservar", "reservas", "agendar", "agenda", "billing agent", "billing invoices", "invoice assistant", "invoices", "invoice", "facturacion", "agente de facturacion", "facturas", "factura"] },
  { key: "V", name: "Voice and class agents", body: "Agents people talk to, and agents that sit inside a class or a process and answer for it.", hash: "#path", proof: "In development at Uniandes, as research assistant", keywords: ["voice", "voz", "call", "speech", "class", "teaching", "education", "students", "assistant", "llamadas", "appointments", "appointment", "booking", "reservations", "citas", "reservar", "reservas", "agendar"] },
  { key: "D", name: "Search your documents", body: "PDFs, scans and Word files turned into structured data your team can question in plain language, with keyword and semantic search side by side.", page: "work/senecareader", proof: "SenecaReader, in production at Uniandes", keywords: ["documents", "pdf", "ocr", "rag", "retrieval", "search", "knowledge", "documentos", "buscar", "scan", "invoices", "invoice", "receipts", "facturas", "facturacion", "recibos"] },
  { key: "L", name: "Lead and sales automation", body: "Workflows in n8n or Make that capture, qualify and follow up on leads without someone watching.", hash: "#freelance", proof: "Contributed to a 35% increase in client sales as a freelancer", keywords: ["leads", "sales", "crm", "n8n", "make", "automation", "workflow", "ventas", "automatizar", "follow up", "marketing"] },
  { key: "G", name: "Agent evaluation and governance", body: "Eval suites, red-team tests and a gate that keeps an agent unpublished until it passes, plus an inventory of every agent, model and cost.", page: "work/charter", proof: "Charter and Kith", keywords: ["evaluation", "evals", "testing", "governance", "compliance", "red team", "security", "inventory", "audit", "quality", "gate", "hallucinations", "hallucinate", "accuracy", "reliable", "alucinaciones", "alucinacion", "alucinar", "confiable", "evaluar", "pruebas", "seguridad", "ciberseguridad"] },
  { key: "C", name: "LLM cost review", body: "Finding where a product wastes model calls and cutting it, through model routing and better use of the API.", hash: "#freelance", proof: "−25% operating cost for a freelance client", keywords: ["cost", "tokens", "price", "budget", "optimization", "api", "claude", "openai", "costos", "ahorro", "cheap"] },
  { key: "P", name: "Private agents on Mac and iPhone", body: "Native Swift agents over Calendar, Reminders and Contacts that run on the device when they can, route harder requests to a local or cloud model, and hold every change for the person to confirm.", page: "work/kith", proof: "Kith", keywords: ["swift", "swiftui", "ios", "macos", "iphone", "mac", "apple", "on-device", "siri", "calendar", "privacy", "local", "native", "mobile", "movil", "privacidad", "calendario"] },
  { key: "S", name: "Design systems in OKLCH", body: "One brand color in, a full system out: palette, type, spacing and accessible React components, exported as tokens.", page: "work/chromatic", proof: "CHRO/MATIC", keywords: ["design", "color", "oklch", "tokens", "ui", "figma", "tailwind", "frontend", "accessibility", "diseno"] },
  { key: "W", name: "Web apps in Next.js", body: "Full-stack products in Next.js, React and Node, from scoping to deployment. This site is one.", page: "work/chromatic", proof: "CHRO/MATIC and this site", keywords: ["web", "next", "react", "node", "typescript", "frontend", "fullstack", "app", "site", "angular"] },
  { key: "R", name: "Real-time interactive visuals", body: "Installations that react to sound and to people: 3D scans, particles and hardware, built in TouchDesigner with Arduino.", page: "work/paco", proof: "PACO", keywords: ["touchdesigner", "arduino", "interactive", "installation", "visuals", "3d", "photogrammetry", "audio", "creative", "art", "event", "museum"] },
  { key: "I", name: "Cloud infrastructure", body: "Services on AWS and Google Cloud: gateways, containers, private networks, databases and caching.", hash: "#path", proof: "A four-service AWS deployment at Uniandes", keywords: ["aws", "cloud", "gcp", "docker", "microservices", "devops", "infrastructure", "ec2", "redis", "postgres", "containers", "contenedores", "nube", "kubernetes", "k8s"], caveat: { words: ["kubernetes", "k8s"], text: "My experience is with containers on AWS and Google Cloud, not Kubernetes." } },
  { key: "F", name: "Data pipelines with ML and backtesting", body: "Live data cleaned and cached, time-series and machine-learning models on top, and a walk-forward backtest against a naive baseline before anyone trusts the output.", page: "work/stochastic", proof: "Stochastic", keywords: ["ml", "machine learning", "forecast", "prediction", "data", "arima", "random forest", "crypto", "finance", "python", "model", "backtest", "evaluation"] },
];

// Talks and events, from LinkedIn. The home page shows the first three; /ieee/ shows them all.
export const events = [
  { what: "Workshop: build your own AI agent", where: "Universidad de los Andes", detail: "Taught students from every program to build an AI agent from scratch and use it in real projects." },
  { what: "Defensive Acceleration Hackathon", where: "Nov 2026, with AI Safety Colombia", detail: "220+ applications and 80+ participants, building AI-based defenses in one day." },
  { what: "6th Foro Tech and Hackathon Uniandes", where: "Oct 2026, 100+ participants, 8+ companies", detail: "The chapter's tech forum and hackathon, connecting students with the industry. Managed communications, logistics and challenge design, and gave technical direction to the AI projects." },
  { what: "AI Incident Response Sprint, Bogotá hub", where: "Sept 2026, with AI Safety Colombia and Young AI Leaders", detail: "Co-organized through Computer Society Uniandes: three days designing how to respond when an AI system fails." },
  { what: "6th Foro Académico on starting a career in IT", where: "Universidad de los Andes", detail: "Organized as teaching assistant for Business Systems, with speakers from industry." },
];

// Facts that fill the hero's geometric panel.
export const heroFacts = {
  first: { big: "1st", small: "Colombia, IEEEXtreme 19.0" },
  agents: { big: "6", small: "MCP servers behind one LangGraph runtime in Charter" },
  community: { big: "70+", small: "members in the IEEE chapter I lead" },
  results: [{ big: "−25%", small: "LLM cost" }, { big: "35%", small: "increase in client sales I contributed to" }],
};

export const proofNames = [
  "1st in Colombia at IEEEXtreme 19.0",
  "Universidad de los Andes",
  "IEEE Computer Society",
  "Anthropic",
  "NVIDIA",
  "Microsoft",
  "AWS",
];

// Photos of the chapter, for /ieee/ and the Community chapter. Captions say what each one shows.
export const photos = [
  { src: "/img/talk.jpg", w: 1100, h: 1298, alt: "Daniel presenting a workshop slide on setting up Google Cloud for an AI agent", caption: "Teaching a workshop on building AI agents" },
  { src: "/img/ieeextreme.jpg", w: 920, h: 515, alt: "Three team members of Overflowsquad outdoors on campus", caption: "Overflowsquad, first in Colombia at IEEEXtreme 19.0" },
  { src: "/img/board.jpg", w: 770, h: 595, alt: "Five members of the IEEE Computer Society Uniandes board on a campus rooftop", caption: "The IEEE Computer Society Uniandes board I lead" },
  { src: "/img/chapter-event.jpg", w: 900, h: 861, alt: "Four IEEE Uniandes members in front of a projected chapter website", caption: "At an IEEE Uniandes chapter event" },
  { src: "/img/teaching.jpg", w: 880, h: 1100, alt: "Daniel teaching an AI workshop in front of a projected Gemini notebook", caption: "Teaching students to work with AI tools in class" },
];
