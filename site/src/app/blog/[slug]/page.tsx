import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostBody } from "@/components/blog/PostBody";
import { PostEnd } from "@/components/blog/PostEnd";
import { PostHeader } from "@/components/blog/PostHeader";
import { PostJsonLd } from "@/components/blog/PostJsonLd";
import { AppScreen } from "@/components/shell/AppScreen";
import { getCaseStudy } from "@/content/caseStudies";
import { getPost, posts } from "@/content/posts";
import { pageMetadata } from "@/lib/metadata";

// Every post is built ahead of time. Any other slug is a 404.
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Page not found" };
  return pageMetadata({
    title: post.title,
    description: post.subtitle,
    path: `/blog/${post.slug}`,
    type: "article",
    // A post that went up on Medium first names Medium as the original, so search engines do not see two copies.
    canonical: post.mediumUrl ?? undefined,
    article: { publishedTime: post.date, tags: post.topics },
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const index = posts.indexOf(post);
  const next = posts.length > 1 ? posts[(index + 1) % posts.length] : null;
  const study = post.relatedCase ? (getCaseStudy(post.relatedCase) ?? null) : null;

  return (
    <AppScreen enter progress>
      <PostHeader post={post} />
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(44px,6cqi,72px) clamp(16px,4cqi,32px) clamp(64px,8cqi,104px)", display: "flex", flexDirection: "column", gap: "clamp(44px,5cqi,64px)" }}>
        <PostBody post={post} />
        <PostEnd post={post} study={study} next={next} total={posts.length} />
      </div>
      <PostJsonLd post={post} />
    </AppScreen>
  );
}
