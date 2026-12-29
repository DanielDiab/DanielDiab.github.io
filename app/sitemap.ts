import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { existsIn, languagesOf, LOCALES, urlOf, type PageId } from "@/lib/i18n/locales";

// Written to out/sitemap.xml at build time: the home page, every case study and the IEEE chapter's page, in each
// language they exist in, each naming its other version.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { page: PageId; priority: number }[] = [
    { page: "home", priority: 1 },
    ...getContent("en").projects.map((p) => ({ page: p.page, priority: 0.8 })),
    { page: "ieee", priority: 0.6 },
  ];
  return LOCALES.flatMap((locale) =>
    pages.filter(({ page }) => existsIn(locale, page)).map(({ page, priority }) => {
      const languages = languagesOf(page);
      return { url: urlOf(locale, page), changeFrequency: "monthly" as const, priority, ...(languages && { alternates: { languages } }) };
    }),
  );
}
