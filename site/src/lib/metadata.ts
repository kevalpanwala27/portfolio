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
}

/**
 * Title, description, canonical address, Open Graph and Twitter tags for one page.
 * Addresses are relative to `metadataBase` in the root layout.
 * The image is named here because a page that sets `openGraph` does not inherit the image file of the root segment.
 */
export function pageMetadata({ title, titleIsComplete = false, description, path, type = "website" }: PageMetadata): Metadata {
  const fullTitle = titleIsComplete ? title : `${title} · ${siteName}`;
  return {
    title: titleIsComplete ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, title: fullTitle, description, url: path, siteName, locale: "en_IN", images: [shareImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, creator: "@PanwalaKeval", images: [shareImage] },
  };
}
