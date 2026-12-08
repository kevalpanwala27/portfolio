import type { CSSProperties } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Post, PostBlock, PostInline } from "@/content/posts";
import { headingId, postHeadings, spansText } from "@/lib/posts";
import { fs, fsClamp, lh } from "@/lib/type";

const marker = "#D19F0A";

/** Text with its emphasis, code and links. The words are drawn exactly as they are stored. */
function Inline({ spans }: { spans: PostInline[] }) {
  return (
    <>
      {spans.map((span, i) => {
        if (typeof span === "string") return span;
        if ("em" in span) return <em key={i}>{span.em}</em>;
        if ("strong" in span) return <strong key={i} style={{ fontWeight: 800 }}>{span.strong}</strong>;
        if ("code" in span) return <code key={i} style={{ fontFamily: "var(--font-mono)", fontSize: "0.9em", background: "#FFFFFF", borderRadius: 8, padding: "2px 6px", overflowWrap: "anywhere" }}>{span.code}</code>;
        return <a key={i} href={span.href} style={{ color: "var(--kv-ink)", fontWeight: 600, textUnderlineOffset: 3, overflowWrap: "anywhere" }}>{span.link}</a>;
      })}
    </>
  );
}

const text: CSSProperties = { margin: 0, fontSize: 18, lineHeight: 1.65 };

function Block({ block, first }: { block: PostBlock; first: boolean }) {
  switch (block.type) {
    case "heading": {
      // more air above a heading than between paragraphs, except when the post opens with one
      const marginTop = first ? 0 : block.level === 2 ? 28 : 14;
      return block.level === 2 ? (
        <h2 id={headingId(spansText(block.spans))} style={{ margin: `${marginTop}px 0 0`, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}><Inline spans={block.spans} /></h2>
      ) : (
        <h3 id={headingId(spansText(block.spans))} style={{ margin: `${marginTop}px 0 0`, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.02em" }}><Inline spans={block.spans} /></h3>
      );
    }
    case "paragraph":
      return <p style={text}><Inline spans={block.spans} /></p>;
    case "quote":
      return <blockquote style={{ ...text, background: "#FFFFFF", borderRadius: 24, padding: "16px 22px", boxShadow: "0 5px 0 #E7DCC3", fontWeight: 600 }}><Inline spans={block.spans} /></blockquote>;
    case "code":
      // focusable and named, so a keyboard user can scroll a wide block sideways
      return <pre tabIndex={0} role="group" aria-label={block.lang ? `Code, ${block.lang}` : "Code"} style={{ margin: 0, background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 24, padding: "18px 22px", overflowX: "auto", fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "24px" }}><code>{block.text}</code></pre>;
    case "list":
      return block.ordered ? (
        <ol style={{ ...text, lineHeight: 1.6, padding: "0 0 0 26px", display: "flex", flexDirection: "column", gap: 12 }}>
          {block.items.map((item, i) => (
            <li key={i} style={{ paddingLeft: 4 }}><Inline spans={item} /></li>
          ))}
        </ol>
      ) : (
        <ul style={{ ...text, lineHeight: 1.6, listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          {block.items.map((item, i) => (
            <li key={i} style={{ display: "flex", gap: 14 }}>
              <span aria-hidden="true" style={{ flex: "0 0 12px", width: 12, height: 12, marginTop: 9, borderRadius: "6px 6px 3px 3px", background: marker }} />
              <span style={{ minWidth: 0 }}><Inline spans={item} /></span>
            </li>
          ))}
        </ul>
      );
  }
}

/**
 * The text of a post: a short contents list (not on a phone, where the post should start on the first screen),
 * then the post itself.
 * The <article> holds the post's own words and nothing else, which is what `npm run check:posts` compares.
 * Type is set for reading, as on a case page: 18px on a 640px column.
 */
export function PostBody({ post }: { post: Post }) {
  const headings = postHeadings(post);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "28px 64px" }}>
      {headings.length > 1 ? (
        <nav aria-label="On this page" className="no-print kv-phone-hide" style={{ flex: "0 1 230px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
          <Eyebrow as="div" color="var(--kv-muted)">On this page</Eyebrow>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", fontWeight: 700, fontSize: 16, lineHeight: "22px" }}>
            {headings.map((heading, i) => (
              <li key={heading.id} style={{ borderTop: "1px solid #E7DCC3", borderBottom: i === headings.length - 1 ? "1px solid #E7DCC3" : undefined }}>
                <a href={`#${heading.id}`} style={{ display: "block", padding: "11px 0", color: "var(--kv-ink)", textDecoration: "none" }}>{heading.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      <article style={{ flex: "1 1 480px", minWidth: 0, maxWidth: 640, display: "flex", flexDirection: "column", gap: 18 }}>
        {post.body.map((block, i) => (
          <Block key={i} block={block} first={i === 0} />
        ))}
      </article>
    </div>
  );
}
