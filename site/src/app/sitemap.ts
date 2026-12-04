import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/caseStudies";
import { siteUrl } from "@/lib/site";

// A fixed date, not `new Date()`, so the sitemap is prerendered at build time. Change it when the content changes.
const lastModified = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/work`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map(({ slug }) => ({ url: `${siteUrl}/work/${slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${siteUrl}/resume`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
