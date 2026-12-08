import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import type { Post } from "@/content/posts";
import { formatPostDate, postHeadings, readingTime } from "@/lib/posts";
import { fsClamp } from "@/lib/type";

interface PostCardProps {
  post: Post;
  /** "dark": the card sits on a dark chapter and is cream. "cream": it sits on a cream page and is white. */
  tone: "dark" | "cream";
  /** Level of the card's title: h3 inside a home page chapter, h2 on the blog page. */
  level: 2 | 3;
  /** False on the home page, where the card is a teaser: the list of the post's own headings is left to the blog page. */
  contents?: boolean;
}

/**
 * One post as a card: when, how long, its title, the line under the title, its topics and the way in.
 * Beside them, on the blog page and on anything wider than a phone, the post's own headings, each a link to that part of the post.
 */
export function PostCard({ post, tone, level, contents = true }: PostCardProps) {
  const Title = level === 2 ? "h2" : "h3";
  const headings = postHeadings(post);
  const href = `/blog/${post.slug}`;
  return (
    <article style={{ background: tone === "dark" ? "#FFF6E6" : "#FFFFFF", color: "var(--kv-ink)", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: tone === "dark" ? "0 8px 0 var(--kv-primary)" : "0 8px 0 #E7DCC3", display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "28px 48px" }}>
      <div style={{ flex: "1.3 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>{formatPostDate(post.date)} · {readingTime(post.minutes)}</div>
        <Title style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3.4cqi", 44), lineHeight: 1.04, letterSpacing: "-0.03em", textWrap: "balance" }}>{post.title}</Title>
        <p style={{ margin: 0, maxWidth: 560, fontSize: 18, lineHeight: "27px", color: "var(--kv-text)" }}>{post.subtitle}</p>
        <ul aria-label="Topics" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 700, fontSize: 15, lineHeight: "20px" }}>
          {post.topics.map((topic) => (
            <li key={topic} style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>{topic}</li>
          ))}
        </ul>
        <div style={{ marginTop: "auto", paddingTop: 8, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 22px" }}>
          <Link href={href} aria-label={`Read the post: ${post.title}`} className="kv-press" style={{ boxSizing: "border-box", minHeight: 48, padding: "0 14px 0 22px", display: "flex", alignItems: "center", gap: 6, textDecoration: "none", borderRadius: "24px 24px 15px 15px", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 800, fontSize: 17, lineHeight: "22px" }}>
            <span>Read the post</span>
            <Icon size={20} stroke="#FFD23F" strokeWidth={2.4} className="kv-arrow"><path d="M9.5 6l6 6-6 6" /></Icon>
          </Link>
          {post.mediumUrl ? <a href={post.mediumUrl} aria-label={`Also on Medium: ${post.title}`} style={{ color: "var(--kv-ink)", fontWeight: 700, fontSize: 16, lineHeight: "22px", padding: "11px 0", textUnderlineOffset: 4 }}>Also on Medium</a> : null}
        </div>
      </div>
      {contents && headings.length > 1 ? (
        <div className="kv-phone-hide" style={{ flex: "1 1 300px", minWidth: 0, boxSizing: "border-box", background: tone === "dark" ? "#FFFFFF" : "#FFF6E6", borderRadius: 34, padding: "20px 24px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
          <Eyebrow as="div" color="var(--kv-muted)">In this post</Eyebrow>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", fontWeight: 700, fontSize: 16, lineHeight: "22px" }}>
            {headings.map((heading, i) => (
              <li key={heading.id} style={{ borderTop: i === 0 ? undefined : "1px solid #E7DCC3" }}>
                <Link href={`${href}#${heading.id}`} style={{ display: "flex", gap: 12, padding: "9px 0", color: "var(--kv-ink)", textDecoration: "none" }}>
                  <span aria-hidden="true" style={{ flex: "0 0 18px", fontFamily: "var(--font-mono)", fontWeight: 400, fontSize: 14, color: "var(--kv-muted)" }}>{i + 1}</span>
                  <span style={{ minWidth: 0 }}>{heading.text}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </article>
  );
}
