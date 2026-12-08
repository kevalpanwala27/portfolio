import Link from "next/link";
import { notesApp } from "@/components/blog/notesApp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import type { Post } from "@/content/posts";
import { formatPostDate, readingTime } from "@/lib/posts";
import { fs, lh } from "@/lib/type";

/** On a case page: the link to the blog post that tells the same story at length. */
export function RelatedPost({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="no-print kv-press kv-lift" style={{ background: "#FFFFFF", color: "var(--kv-ink)", borderRadius: 40, padding: "clamp(18px,2.6cqi,30px)", boxShadow: "0 8px 0 #E7DCC3", textDecoration: "none", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "14px 32px" }}>
      <span style={{ flex: "1 1 200px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: notesApp.color, boxShadow: `0 4px 0 ${notesApp.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{notesApp.icon}</Icon>
          </span>
          <Eyebrow color="var(--kv-muted)">On the blog · {formatPostDate(post.date)} · {readingTime(post.minutes)}</Eyebrow>
        </span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 32), letterSpacing: "-0.025em", textWrap: "balance" }}>{post.title}</span>
      </span>
      <Icon size={32} stroke="var(--kv-ink)" strokeWidth={2.4} className="kv-arrow" style={{ flex: "0 0 32px" }}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></Icon>
    </Link>
  );
}
