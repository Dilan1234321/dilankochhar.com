import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { locations } from "@/lib/locations";
import { articles } from "@/lib/articles";

const SITE = "https://www.dilankochhar.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/research/stress-detection`, lastModified: new Date("2026-12-07"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/stories`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...articles.map((a) => ({
      url: `${SITE}/stories/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...caseStudies.map((c) => ({
      url: `${SITE}/work/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...locations.map((l) => ({
      url: `${SITE}/web-design/${l.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
