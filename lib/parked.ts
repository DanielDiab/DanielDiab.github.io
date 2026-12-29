// English content no page shows today, kept for when it's needed: a project waiting for its contract to allow
// screenshots, short lists written for earlier layouts, and a search index over the whole portfolio.

import { getContent } from "./content.ts";
import { profile } from "./profile.ts";
import type { Doc } from "./search.ts";

// Off the wall until the contract allows sharing screenshots and figures (late 2026).
// To bring it back, add its facts to PROJECTS in lib/content.ts and its texts to lib/i18n/, then to ROOM in HomePage.tsx and to SKILLS.
export const parkedProjects = [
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

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "1st", label: "place nationwide in IEEEXtreme 19.0, Colombia" },
  { value: "−25%", label: "LLM operating cost for a freelance client" },
  { value: "35%", label: "increase in client sales that my AI lead-generation automation contributed to" },
  { value: "70+", label: "active members in IEEE Computer Society Uniandes, which I lead" },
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

export const keyFacts = ["6 MCP servers authored", "25% lower LLM operating costs", "1st nationwide, IEEEXtreme 19.0", "C1 English"];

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

const SCHOOL = "Universidad de los Andes";

/** The whole portfolio as search documents, in English. No page uses it: "Ask what I do" searches the capabilities only. */
export function buildDocs(): Doc[] {
  const { t, projects, roles, credentials, status } = getContent("en");
  const { common, home: { path: { masters, ...education } } } = t;
  const docs: Doc[] = projects.map((p) => ({
    id: p.slug,
    title: p.name,
    href: `/work/${p.slug}/`,
    kind: p.kind,
    text: [p.name, p.kind, p.context, p.summary, p.story!.problem, ...p.story!.built.map((b) => `${b.title} ${b.body}`), p.story!.decision?.body ?? "", ...p.story!.results, ...p.story!.stack, ...p.keywords].join(" "),
    answer: p.summary,
  }));
  services.forEach((s, i) =>
    docs.push({ id: `service-${i}`, title: s.title, href: "/#services", kind: "Service", text: [s.title, s.body, s.proof, ...s.keywords, "service hire"].join(" "), answer: `${s.body} Past result: ${s.proof}.` })
  );
  docs.push({
    id: "contact",
    title: "Contact and availability",
    href: "/#contact",
    kind: "Contact",
    text: `contact hire email available job role project ${status} ${profile.email} ${profile.location} remote`,
    answer: `${status}. Email ${profile.email}, or reach me on LinkedIn.`,
  });
  docs.push({
    id: "location",
    title: "Where I'm based",
    href: "/#about",
    kind: "About",
    text: `where based live location ${profile.location} bogota colombia timezone ${profile.timezone} remote ${common.languages} english spanish language`,
    answer: `${profile.location} (${profile.timezone}). I work in ${common.languages}.`,
  });
  docs.push({
    id: "education",
    title: "Education",
    href: "/#about",
    kind: "About",
    text: `${masters.degree} ${masters.when} master maestria ${education.degree} ${SCHOOL} ${education.when} ${education.minor} university degree graduate student`,
    answer: `${masters.degree}, ${SCHOOL}. ${masters.when}. ${education.degree}, ${SCHOOL}, ${education.when}. ${education.minor}.`,
  });
  roles.forEach((r, i) =>
    docs.push({ id: `role-${i}`, title: `${r.title}, ${r.org}`, href: "/#about", kind: "Role", text: `${r.title} ${r.org} ${r.detail} ${r.when}`, answer: `${r.title} at ${r.org} (${r.when}). ${r.detail}` })
  );
  docs.push({
    id: "stack",
    title: "Stack",
    href: "/#about",
    kind: "Skills",
    text: stack.map((s) => `${s.group} ${s.items.join(" ")}`).join(" "),
    answer: stack.map((s) => `${s.group}: ${s.items.join(", ")}`).join(". ") + ".",
  });
  docs.push({
    id: "credentials",
    title: "Credentials",
    href: "/#about",
    kind: "Credentials",
    text: credentials.map((c) => `${c.issuer} ${c.items.map((i) => i.name).join(" ")}`).join(" ") + " certification certificate award competition",
    answer: credentials.map((c) => `${c.issuer}: ${c.items.map((i) => i.name).join(", ")}`).join(". ") + ".",
  });
  return docs;
}
