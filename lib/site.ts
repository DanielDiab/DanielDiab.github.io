// What the site says about itself to browsers, search engines and link previews.
// The layout uses it for the home page; case studies bring their own title, text and image.
import type { Metadata } from "next";
import { profile, type Project } from "./content";

export const SITE_URL = "https://danieldiab.github.io";
export const SITE_TITLE = `${profile.name}, AI Engineer: agents, RAG and evaluation`;
export const SITE_DESCRIPTION = "I build AI agents you can audit: evaluation gates, guardrails, tracing and cost control. Bogotá, Colombia.";

// public/og.png is drawn from scripts/og-image.html; it is static because the site is a static export.
export const OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: "Daniel Diab, AI Engineer. Agents, RAG and evaluation. danieldiab.github.io",
};

/** The share image of one case study, drawn by scripts/og-cases.mjs into public/og/. */
export const caseImage = (p: Project) => ({
  url: `${SITE_URL}/og/${p.slug}.jpg`,
  width: 1200,
  height: 630,
  alt: `${p.name}: ${p.kind}. A case study by ${profile.name}`,
});

/** Canonical link, Open Graph and Twitter tags for one page. */
export function shareMetadata({ title, description, path, type = "website", image = OG_IMAGE }: { title: string; description: string; path: string; type?: "website" | "article"; image?: typeof OG_IMAGE }): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: profile.name, type, locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
