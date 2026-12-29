// What the site says about itself to browsers, search engines and link previews.
// The layout uses it for the home page; case studies bring their own title, text and image.
import type { Metadata, Viewport } from "next";
import { education, profile, type Project } from "./content";
import { pathIn, type Locale, type PageId } from "./i18n/locales";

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

const OG_LOCALE: Record<Locale, string> = { en: "en_US", es: "es_CO" };

/** Canonical link, Open Graph and Twitter tags for one page. */
export function shareMetadata({ locale, page, title, description, type = "website", image = OG_IMAGE }: { locale: Locale; page: PageId; title: string; description: string; type?: "website" | "article"; image?: typeof OG_IMAGE }): Metadata {
  const url = `${SITE_URL}${pathIn(locale, page)}`;
  return {
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: profile.name, type, locale: OG_LOCALE[locale], images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}

export const viewport: Viewport = { themeColor: "#2d4351" };

/** What every page of one language starts from. The canonical link is set per page, not inherited. */
export const layoutMetadata = (locale: Locale): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${profile.name}` },
  description: SITE_DESCRIPTION,
  authors: [{ name: profile.name, url: SITE_URL }],
  ...shareMetadata({ locale, page: "home", title: SITE_TITLE, description: SITE_DESCRIPTION }),
  alternates: undefined,
  referrer: "strict-origin-when-cross-origin",
});

export const homeMetadata = (locale: Locale): Metadata => ({ alternates: { canonical: `${SITE_URL}${pathIn(locale, "home")}` } });

// Structured data for search engines: who the site is about, and what each case study is.
const PERSON_ID = `${SITE_URL}/#person`;

export const profileJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}${pathIn(locale, "home")}`,
  name: SITE_TITLE,
  mainEntity: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    alternateName: profile.fullName,
    jobTitle: profile.role,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/img/portrait.jpg`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressCountry: "CO" },
    affiliation: { "@type": "CollegeOrUniversity", name: education.school },
    knowsLanguage: ["es", "en"],
    sameAs: [profile.github, profile.linkedin],
  },
});

export const caseJsonLd = (locale: Locale, p: Project) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${p.name}: ${p.kind}`,
  description: p.summary,
  url: `${SITE_URL}${pathIn(locale, `work/${p.slug}`)}`,
  image: caseImage(p).url,
  inLanguage: locale,
  author: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: `${SITE_URL}/` },
});
