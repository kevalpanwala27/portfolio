// Facts about the site itself, used by metadata, the sitemap, robots.txt and JSON-LD.

/** The host's own production address, which Vercel sets without a scheme: "example.vercel.app" -> "https://example.vercel.app". */
const hostProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "";

/**
 * Where the site is served: NEXT_PUBLIC_SITE_URL when it is set, else the host's production address,
 * else localhost, which suits `next start` on a laptop.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || hostProductionUrl || "http://localhost:3000").replace(/\/+$/, "");

export const siteName = "Keval Panwala";
export const jobTitle = "Software Engineer";
export const city = "Bengaluru";

export const siteDescription =
  "One year as a core engineer on NutriScan, an AI nutrition app on iOS, Android and Apple Watch in 12 languages.";

/** The share card drawn by app/opengraph-image.tsx. Every page uses the same one. */
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteName}, ${jobTitle}. ${siteDescription}`,
};

/** "What went wrong" -> "what-went-wrong", for heading anchors. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
