import Link from "next/link";
import { notesApp } from "@/components/blog/notesApp";
import { PostCard } from "@/components/blog/PostCard";
import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { links } from "@/content/links";
import { posts as allPosts, type Post } from "@/content/posts";
import { formatPostDate, readingTime } from "@/lib/posts";
import { fs, fsClamp, lh } from "@/lib/type";

/** How many earlier posts the home page shows under the newest one. The rest are on /blog. */
const EARLIER = 3;

/**
 * The blog on the home page: the newest post as a card, then up to three earlier ones, then the way to all of them.
 * With one post it is the card alone. `posts` is newest first; the tests pass their own list.
 */
export function Notes({ posts = allPosts }: { posts?: Post[] }) {
  const [latest, ...rest] = posts;
  if (!latest) return null;
  const earlier = rest.slice(0, EARLIER);
  return (
    <Chapter id="blog" background="var(--kv-ink)" color="#FFF6E6" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg={notesApp.color} shade={notesApp.shade}><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}>{notesApp.icon}</Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">Notes · the blog</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.8cqi", 84), lineHeight: 0.95, letterSpacing: "-0.035em" }}>Some fixes need <span style={{ display: "inline-block", color: "#FFD23F" }}>more room.</span></h2>
        <p style={{ margin: 0, maxWidth: 680, fontSize: "clamp(19px,1.9cqi,24px)", lineHeight: 1.4, color: "var(--kv-pale)" }}>Longer notes on problems from my work, including the parts that went wrong.</p>
      </div>
      <PostCard post={latest} tone="dark" level={3} />
      {earlier.length > 0 ? (
        <>
          <ol aria-label="Earlier posts" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: 20, alignItems: "stretch" }}>
            {earlier.map((post) => (
              <li key={post.slug} style={{ display: "flex" }}>
                <Link href={`/blog/${post.slug}`} className="kv-press kv-lift" style={{ flex: "1 1 auto", minWidth: 0, boxSizing: "border-box", textDecoration: "none", background: "var(--kv-panel)", color: "#FFF6E6", borderRadius: 36, padding: "20px 24px 22px", boxShadow: "0 7px 0 var(--kv-ink-deep)", display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>{formatPostDate(post.date)} · {readingTime(post.minutes)}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.02em", textWrap: "balance" }}>{post.title}</span>
                  <span style={{ fontSize: 16, lineHeight: "23px", color: "var(--kv-pale)" }}>{post.subtitle}</span>
                </Link>
              </li>
            ))}
          </ol>
          <Link href={links.blog} className="kv-press" style={{ alignSelf: "flex-start", boxSizing: "border-box", minHeight: 48, padding: "0 14px 0 22px", display: "flex", alignItems: "center", gap: 6, textDecoration: "none", border: "2px solid #FFF6E6", borderRadius: "24px 24px 15px 15px", color: "#FFF6E6", fontWeight: 800, fontSize: 17, lineHeight: "22px" }}>
            <span>All {posts.length} posts</span>
            <Icon size={20} stroke="#FFD23F" strokeWidth={2.4} className="kv-arrow"><path d="M9.5 6l6 6-6 6" /></Icon>
          </Link>
        </>
      ) : null}
    </Chapter>
  );
}
