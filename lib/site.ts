// What the site says about itself to browsers, search engines and link previews.
// The layout uses it for the home page; case studies bring their own title, text and image.
import type { Metadata, Viewport } from "next";
import { getContent, type Project } from "./content";
import { fill } from "./i18n/format";
import { pathIn, type Locale, type PageId } from "./i18n/locales";
import { CHAPTER_NAME, profile } from "./profile";

export const SITE_URL = "https://danieldiab.github.io";

const siteText = (locale: Locale) => getContent(locale).t.common.site;

// public/og.png is drawn from scripts/og-image.html; it is static because the site is a static export.
const homeImage = (locale: Locale) => ({
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  alt: siteText(locale).shareAlt,
});

/** The share image of one case study, drawn by scripts/og-cases.mjs into public/og/. */
const caseImage = (locale: Locale, p: Project) => ({
  url: `${SITE_URL}/og/${p.slug}.jpg`,
  width: 1200,
  height: 630,
  alt: fill(getContent(locale).t.casePage.shareAlt, { name: p.name, kind: p.kind }),
});

const OG_LOCALE: Record<Locale, string> = { en: "en_US", es: "es_CO" };

/** Canonical link, Open Graph and Twitter tags for one page. */
export function shareMetadata({ locale, page, title, description, type = "website", image = homeImage(locale) }: { locale: Locale; page: PageId; title: string; description: string; type?: "website" | "article"; image?: ReturnType<typeof homeImage> }): Metadata {
  const url = `${SITE_URL}${pathIn(locale, page)}`;
  return {
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: profile.name, type, locale: OG_LOCALE[locale], images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}

export const viewport: Viewport = { themeColor: "#2d4351" };

/** What every page of one language starts from. The canonical link is set per page, not inherited. */
export const layoutMetadata = (locale: Locale, { title, description } = siteText(locale)): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: SITE_URL }],
  ...shareMetadata({ locale, page: "home", title, description }),
  alternates: undefined,
  referrer: "strict-origin-when-cross-origin",
});

export const homeMetadata = (locale: Locale): Metadata => ({ alternates: { canonical: `${SITE_URL}${pathIn(locale, "home")}` } });

export function caseMetadata(locale: Locale, slug: string): Metadata {
  const p = getContent(locale).projects.find((x) => x.slug === slug);
  if (!p) return {};
  // same text as the <title> (the layout's template adds the name) and the page's own summary
  return { title: p.name, description: p.summary, ...shareMetadata({ locale, page: p.page, title: `${p.name} | ${profile.name}`, description: p.summary, type: "article", image: caseImage(locale, p) }) };
}

export function chapterMetadata(locale: Locale): Metadata {
  const { role, lead } = getContent(locale).t.common.chapter;
  const description = `${role}. ${lead}`;
  return { title: CHAPTER_NAME, description, ...shareMetadata({ locale, page: "ieee", title: `${CHAPTER_NAME} | ${profile.name}`, description }) };
}

// Structured data for search engines: who the site is about, and what each case study is.
const PERSON_ID = `${SITE_URL}/#person`;

export const profileJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}${pathIn(locale, "home")}`,
  name: siteText(locale).title,
  mainEntity: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    alternateName: profile.fullName,
    jobTitle: getContent(locale).t.common.role,
    description: siteText(locale).description,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/img/portrait.jpg`,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Bogotá", addressCountry: "CO" },
    affiliation: { "@type": "CollegeOrUniversity", name: "Universidad de los Andes" },
    knowsLanguage: ["es", "en"],
    sameAs: [profile.github, profile.linkedin],
  },
});

export const caseJsonLd = (locale: Locale, p: Project) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: `${p.name}: ${p.kind}`,
  description: p.summary,
  url: `${SITE_URL}${pathIn(locale, p.page)}`,
  image: caseImage(locale, p).url,
  inLanguage: locale,
  author: { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: `${SITE_URL}/` },
});
