import type { Metadata } from "next";
import { shareImage, siteName } from "@/lib/site";

interface PageMetadata {
  /** Without the site name: "Resume" becomes "Resume · Keval Panwala". */
  title: string;
  /** Set on the home page, whose title is used as written. */
  titleIsComplete?: boolean;
  description: string;
  /** Path from the site root, such as "/work". */
  path: string;
  type?: "website" | "article" | "profile";
  /**
   * A full address on another site, for a page whose original lives there (a blog post first published on Medium).
   * It replaces the canonical address only: Open Graph keeps pointing at this site's page.
   */
  canonical?: string;
  /** For a page of type "article": the day it was published ("2026-12-07") and its topics. */
  article?: { publishedTime: string; tags: string[] };
}

/**
 * Title, description, canonical address, Open Graph and Twitter tags for one page.
 * Addresses are relative to `metadataBase` in the root layout.
 * The image is named here because a page that sets `openGraph` does not inherit the image file of the root segment.
 */
export function pageMetadata({ title, titleIsComplete = false, description, path, type = "website", canonical, article }: PageMetadata): Metadata {
  const fullTitle = titleIsComplete ? title : `${title} · ${siteName}`;
  const shared = { title: fullTitle, description, url: path, siteName, locale: "en_IN", images: [shareImage] };
  return {
    title: titleIsComplete ? { absolute: title } : title,
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: type === "article" && article ? { type, ...shared, publishedTime: article.publishedTime, tags: article.tags } : { type, ...shared },
    twitter: { card: "summary_large_image", title: fullTitle, description, creator: "@PanwalaKeval", images: [shareImage] },
  };
}
