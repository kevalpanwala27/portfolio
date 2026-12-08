import Link from "next/link";
import { caseApps } from "@/components/cases/caseApps";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import type { CaseStudy } from "@/content/caseStudies";
import { links } from "@/content/links";
import type { Post } from "@/content/posts";
import { formatPostDate, readingTime } from "@/lib/posts";
import { fs, fsClamp, lh } from "@/lib/type";

interface PostEndProps {
  post: Post;
  /** The case study the post grew out of, when it has one on this site. */
  study: CaseStudy | null;
  /** The post to read after this one: the next older one, or the newest when this is the oldest. Null when there is no other. */
  next: Post | null;
  /** How many posts the blog has. */
  total: number;
}

/** What follows the last line of a post: where else it is published, the case study behind it, and the next post. */
export function PostEnd({ post, study, next, total }: PostEndProps) {
  const app = study ? caseApps[study.slug] : null;
  return (
    <div className="no-print" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {post.mediumUrl ? (
        <div style={{ background: "#FFFFFF", border: "2px dashed var(--kv-muted)", borderRadius: 28, padding: "18px 24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 28px" }}>
          <p style={{ margin: 0, fontSize: 17, lineHeight: "25px", color: "var(--kv-text)" }}>First published on Medium on {formatPostDate(post.date)}.</p>
          <a href={post.mediumUrl} style={{ color: "var(--kv-ink)", fontWeight: 700, fontSize: 17, lineHeight: "25px", padding: "9px 0", textUnderlineOffset: 4 }}>Read it on Medium</a>
        </div>
      ) : null}
      {study && app ? (
        <Link href={`/work/${study.slug}`} className="kv-press kv-lift" style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 44, padding: "clamp(20px,3cqi,36px)", boxShadow: "0 8px 0 var(--kv-primary)", textDecoration: "none", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px 32px" }}>
          <span style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: app.color, boxShadow: `0 4px 0 ${app.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{app.icon}</Icon>
              </span>
              <Eyebrow color="#FFD23F">The case study behind this post</Eyebrow>
            </span>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3.6cqi", 48), lineHeight: 1.02, letterSpacing: "-0.03em", textWrap: "balance" }}>{study.title}</span>
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4.4cqi", 60), lineHeight: 0.95, letterSpacing: "-0.04em", color: app.color }}>{study.headline.value}</span>
            <Icon size={36} stroke="#FFD23F" strokeWidth={2.4} className="kv-arrow" style={{ flex: "0 0 36px" }}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></Icon>
          </span>
        </Link>
      ) : null}
      {next ? (
        <nav aria-label="More posts" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Link href={`/blog/${next.slug}`} className="kv-press kv-lift" style={{ background: "#FFFFFF", color: "var(--kv-ink)", borderRadius: 40, padding: "clamp(18px,2.6cqi,30px)", boxShadow: "0 8px 0 #E7DCC3", textDecoration: "none", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 32px" }}>
            <span style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              <Eyebrow color="var(--kv-muted)">Next post · {formatPostDate(next.date)} · {readingTime(next.minutes)}</Eyebrow>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 32), letterSpacing: "-0.025em", textWrap: "balance" }}>{next.title}</span>
            </span>
            <Icon size={32} stroke="var(--kv-ink)" strokeWidth={2.4} className="kv-arrow" style={{ flex: "0 0 32px" }}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></Icon>
          </Link>
          <Link href={links.blog} className="kv-press" style={{ alignSelf: "flex-start", boxSizing: "border-box", minHeight: 44, padding: "0 18px", display: "flex", alignItems: "center", textDecoration: "none", border: "2px solid var(--kv-ink)", borderRadius: "22px 22px 14px 14px", background: "#FFFFFF", color: "var(--kv-ink)", fontWeight: 700, fontSize: 16, lineHeight: "20px" }}>All {total} posts</Link>
        </nav>
      ) : null}
    </div>
  );
}
