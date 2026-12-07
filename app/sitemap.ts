import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { locations } from "@/lib/locations";
import { articles } from "@/lib/articles";
import { collections, usedSkills, validateGraph } from "@/lib/graph";
import { experiences, presentations } from "@/lib/experience";
import { skillSlug } from "@/lib/skills";

const SITE = "https://www.dilankochhar.com";

export default function sitemap(): MetadataRoute.Sitemap {
  validateGraph();
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...["/projects", "/skills", "/experience", "/presentations", "/collections", "/resume"].map((p) => ({
      url: `${SITE}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...usedSkills().map((k) => ({ url: `${SITE}/skills/${skillSlug(k)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...experiences.map((e) => ({ url: `${SITE}/experience/${e.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...presentations.map((p) => ({ url: `${SITE}/presentations/${p.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...collections.map((c) => ({ url: `${SITE}/collections/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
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
