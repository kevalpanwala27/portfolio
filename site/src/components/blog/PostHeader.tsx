import { notesApp } from "@/components/blog/notesApp";
import { AppBar } from "@/components/shell/AppBar";
import { Icon } from "@/components/ui/Icon";
import { links } from "@/content/links";
import type { Post } from "@/content/posts";
import { formatPostDate, readingTime } from "@/lib/posts";
import { fsClamp } from "@/lib/type";

/**
 * The top of a post, drawn as the header of the Notes app: the way back to the list, the link to the copy on Medium,
 * when it was published and how long it takes, then the title and the line under it.
 */
export function PostHeader({ post }: { post: Post }) {
  return (
    <header style={{ background: notesApp.color, color: "var(--kv-ink)", borderRadius: "0 0 clamp(28px,4cqi,56px) clamp(28px,4cqi,56px)", boxShadow: `0 10px 0 ${notesApp.shade}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "18px clamp(16px,4cqi,32px) clamp(40px,5cqi,64px)", display: "flex", flexDirection: "column", gap: 22 }}>
        <AppBar
          back={{ href: links.blog, label: "Blog" }}
          action={
            post.mediumUrl ? (
              <a href={post.mediumUrl} className="kv-press" style={{ fontSize: 16, lineHeight: "20px", fontWeight: 700, minHeight: 44, boxSizing: "border-box", padding: "0 12px 0 18px", border: "2px solid var(--kv-ink)", borderRadius: "22px 22px 14px 14px", background: "#FFFFFF", color: "var(--kv-ink)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                <span>Also on Medium</span>
                <Icon size={18} stroke="var(--kv-ink)" strokeWidth={2.4}><path d="M8 16l8-8" /><path d="M9.5 8H16v6.5" /></Icon>
              </a>
            ) : null
          }
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 18 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 14px" }}>
            <span aria-hidden="true" style={{ flex: "0 0 56px", width: 56, height: 56, borderRadius: "28px 28px 18px 18px", background: "#FFF6E6", boxShadow: `0 5px 0 ${notesApp.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}>{notesApp.icon}</Icon>
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>{notesApp.name} · {post.topics.join(", ")}</span>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px" }}><time dateTime={post.date}>{formatPostDate(post.date)}</time> · {readingTime(post.minutes)}</div>
        </div>
        <h1 style={{ margin: 0, maxWidth: 900, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4.6cqi", 64), lineHeight: 1, letterSpacing: "-0.035em", textWrap: "balance" }}>{post.title}</h1>
        <p style={{ margin: 0, maxWidth: 720, fontSize: "clamp(19px,1.9cqi,22px)", lineHeight: 1.5, fontWeight: 500 }}>{post.subtitle}</p>
      </div>
    </header>
  );
}
