import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// Written to out/sitemap.xml at build time: the home page, every case study and the IEEE chapter's page.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...getContent("en").projects.map((p) => ({ url: `${SITE_URL}/work/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/ieee/`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
