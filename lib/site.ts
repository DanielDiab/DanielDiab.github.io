// What the site says about itself to browsers, search engines and link previews.
// The layout uses it for the home page; case studies reuse the image with their own title and text.
import type { Metadata } from "next";
import { profile } from "./content";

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

/** Canonical link, Open Graph and Twitter tags for one page, all pointing at the same share image. */
export function shareMetadata({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: profile.name, type, locale: "en_US", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }] },
  };
}
