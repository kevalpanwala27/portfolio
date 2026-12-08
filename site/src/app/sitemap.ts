import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/caseStudies";
import { posts } from "@/content/posts";
import { siteUrl } from "@/lib/site";

// A fixed date, not `new Date()`, so the sitemap is prerendered at build time. Change it when the content changes.
const lastModified = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/work`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...caseStudies.map(({ slug }) => ({ url: `${siteUrl}/work/${slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${siteUrl}/resume`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    // The list of posts changes when a post is added, so it carries the newest post's date. Posts are newest first.
    { url: `${siteUrl}/blog`, lastModified: posts[0]?.date ?? lastModified, changeFrequency: "monthly", priority: 0.7 },
    // A post first published on Medium names Medium as its canonical address (see blog/[slug]/page.tsx).
    // A sitemap lists canonical addresses only, so those posts are left out. The list of posts stays in.
    ...posts
      .filter((post) => !post.mediumUrl)
      .map(({ slug, date }) => ({ url: `${siteUrl}/blog/${slug}`, lastModified: date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
