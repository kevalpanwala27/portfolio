import type { Metadata } from "next";
import { notesApp } from "@/components/blog/notesApp";
import { PostCard } from "@/components/blog/PostCard";
import { AppBar } from "@/components/shell/AppBar";
import { AppScreen } from "@/components/shell/AppScreen";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { links } from "@/content/links";
import { posts } from "@/content/posts";
import { pageMetadata } from "@/lib/metadata";
import { fsClamp } from "@/lib/type";

const description = "Longer notes on problems from my work as a software engineer, including the parts that went wrong.";

export const metadata: Metadata = pageMetadata({ title: "Blog", description, path: "/blog" });

export default function BlogPage() {
  return (
    <AppScreen enter>
      <header style={{ background: "var(--kv-primary)", color: "#FFF6E6", borderRadius: "0 0 clamp(28px,4cqi,56px) clamp(28px,4cqi,56px)", boxShadow: "0 10px 0 var(--kv-deep)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "18px clamp(16px,4cqi,32px) clamp(40px,5cqi,64px)", display: "flex", flexDirection: "column", gap: 22 }}>
          <AppBar back={{ href: "/#blog", label: "Home" }} position={posts.length === 1 ? "1 post" : `${posts.length} posts`} />
          <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 18 }}>
            <ChapterBadge bg={notesApp.color} shade={notesApp.shade}><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}>{notesApp.icon}</Icon></ChapterBadge>
            <Eyebrow color="#FFD23F">Notes · the blog</Eyebrow>
          </div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(46, "7cqi", 104), lineHeight: 0.92, letterSpacing: "-0.04em", textWrap: "balance" }}>Notes from <span style={{ display: "inline-block", color: "#FFD23F" }}>my work.</span></h1>
          <p style={{ margin: 0, maxWidth: 680, fontSize: "clamp(19px,1.9cqi,22px)", lineHeight: 1.45 }}>Longer pieces on problems I worked on, including the parts that went wrong. Newest first.</p>
        </div>
      </header>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(44px,6cqi,72px) clamp(16px,4cqi,32px) clamp(64px,8cqi,104px)", display: "flex", flexDirection: "column", gap: 28 }}>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 28 }}>
          {posts.map((post) => (
            <li key={post.slug}><PostCard post={post} tone="cream" level={2} /></li>
          ))}
        </ol>
        <p style={{ margin: 0, fontSize: 17, lineHeight: "25px", color: "var(--kv-text)" }}>
          The posts are also on Medium: <a href={links.medium} style={{ color: "var(--kv-ink)", fontWeight: 700, padding: "11px 0", textUnderlineOffset: 4 }}>medium.com/@kapanwala24</a>
        </p>
      </div>
    </AppScreen>
  );
}
