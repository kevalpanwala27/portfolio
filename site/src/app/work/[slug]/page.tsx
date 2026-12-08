import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RelatedPost } from "@/components/blog/RelatedPost";
import { caseApps } from "@/components/cases/caseApps";
import { AppScreen } from "@/components/shell/AppScreen";
import { CaseBody } from "@/components/work/CaseBody";
import { CaseDemoPanel } from "@/components/work/CaseDemoPanel";
import { CaseHeader } from "@/components/work/CaseHeader";
import { NextCase } from "@/components/work/NextCase";
import { NumberTiles } from "@/components/work/NumberTiles";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { posts } from "@/content/posts";
import { pageMetadata } from "@/lib/metadata";

// All seven pages are built ahead of time. Any other slug is a 404.
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Page not found" };
  return pageMetadata({ title: study.title, description: study.summary, path: `/work/${study.slug}`, type: "article" });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = getCaseStudy(study.next) ?? caseStudies[(index + 1) % caseStudies.length];
  // a blog post that tells this case at length, if one has been written
  const post = posts.find((entry) => entry.relatedCase === study.slug);

  return (
    <AppScreen enter progress>
      <CaseHeader study={study} position={`${index + 1} of ${caseStudies.length}`} next={next} />
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(44px,6cqi,72px) clamp(16px,4cqi,32px) clamp(64px,8cqi,104px)", display: "flex", flexDirection: "column", gap: "clamp(44px,5cqi,64px)" }}>
        <NumberTiles numbers={study.numbers} />
        {study.demo ? <CaseDemoPanel demo={study.demo} /> : null}
        <CaseBody study={study} marker={caseApps[study.slug].shade} />
        {post ? <RelatedPost post={post} /> : null}
        <NextCase next={next} />
      </div>
    </AppScreen>
  );
}
