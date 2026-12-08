import type { Post } from "@/content/posts";
import { shareImage, siteName, siteUrl } from "@/lib/site";

/** schema.org BlogPosting for one post, with Keval as its author. */
export function PostJsonLd({ post }: { post: Post }) {
  const url = `${siteUrl}/blog/${post.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.subtitle,
    datePublished: post.date,
    inLanguage: "en",
    wordCount: post.words,
    keywords: post.topics.join(", "),
    url,
    mainEntityOfPage: url,
    image: `${siteUrl}${shareImage.url}`,
    author: { "@type": "Person", name: siteName, url: siteUrl },
    publisher: { "@type": "Person", name: siteName, url: siteUrl },
    // the copy on Medium is the same post
    ...(post.mediumUrl ? { sameAs: [post.mediumUrl] } : {}),
  };
  // "<" is escaped so the JSON can never close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
