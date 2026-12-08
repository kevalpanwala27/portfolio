import type { Metadata } from "next";
import Link from "next/link";
import { AppScreen } from "@/components/shell/AppScreen";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { links } from "@/content/links";
import { fsClamp } from "@/lib/type";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is no page at this address.",
};

const tile = { boxSizing: "border-box", minHeight: 52, padding: "0 24px", display: "flex", alignItems: "center", textDecoration: "none", fontWeight: 800, fontSize: 18, lineHeight: "24px", borderRadius: "30px 30px 18px 18px" } as const;

export default function NotFound() {
  return (
    <AppScreen background="var(--kv-primary)" color="#FFF6E6">
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(64px,10cqi,140px) clamp(16px,4cqi,32px) clamp(80px,12cqi,160px)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <Eyebrow as="div" color="#FFD23F">Error 404 · app not installed</Eyebrow>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(120, "30cqi", 400), lineHeight: 0.8, letterSpacing: "-0.06em", color: "#FFD23F" }}>404</h1>
        <p style={{ margin: 0, maxWidth: 560, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fsClamp(26, "3.4cqi", 44), lineHeight: 1.08, letterSpacing: "-0.02em", textWrap: "balance" }}>There is no page at this address.</p>
        <p style={{ margin: 0, maxWidth: 520, fontSize: 19 }}>The link may be old, or the address may have a typo. These four pages are here:</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 16px", paddingTop: 8 }}>
          <Link href="/" className="kv-press" style={{ ...tile, background: "#FFD23F", color: "var(--kv-ink)", boxShadow: "0 5px 0 #D19F0A" }}>Home</Link>
          <Link href={links.work} className="kv-press" style={{ ...tile, border: "2px solid #FFF6E6", color: "#FFF6E6" }}>Case studies</Link>
          <Link href={links.blog} className="kv-press" style={{ ...tile, border: "2px solid #FFF6E6", color: "#FFF6E6" }}>Blog</Link>
          <Link href={links.resume} prefetch={false} className="kv-press" style={{ ...tile, border: "2px solid #FFF6E6", color: "#FFF6E6" }}>Resume</Link>
        </div>
      </div>
    </AppScreen>
  );
}
