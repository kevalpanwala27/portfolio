import Link from "next/link";
import { links } from "@/content/links";

const linkStyle = { color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 } as const;

interface SiteFooterProps {
  /** On the home page the footer continues the last chapter, and the page supplies the dark band behind it. */
  home?: boolean;
}

/** The footer of every page: who this is, the other pages, and the way back up. */
export function SiteFooter({ home = false }: SiteFooterProps) {
  const footer = (
    <footer className="no-print" style={{ maxWidth: 1240, margin: "0 auto", padding: `${home ? 0 : 44}px clamp(16px,4cqi,32px) 44px` }}>
      <div style={{ borderTop: home ? "1px solid var(--kv-shade)" : undefined, paddingTop: home ? 22 : 0, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "6px 28px", fontSize: 16 }}>
        <span style={{ fontWeight: 700 }}>Keval Panwala · Software Engineer · Bengaluru</span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: "0 24px", fontWeight: 600 }}>
          {home ? null : <Link href="/" style={linkStyle}>Home</Link>}
          <Link href={links.work} style={linkStyle}>All case studies</Link>
          <a href={links.linkedin} style={linkStyle}>LinkedIn</a>
          <a href={links.github} style={linkStyle}>GitHub</a>
          <a href={links.x} style={linkStyle}>X</a>
          <Link href={links.resume} prefetch={false} style={linkStyle}>Resume</Link>
          <a href="#top" style={{ ...linkStyle, color: "#FFD23F" }}>Back to top</a>
        </span>
      </div>
    </footer>
  );
  return home ? footer : <div className="no-print" style={{ background: "var(--kv-ink)", color: "#FFF6E6", fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.5 }}>{footer}</div>;
}
