import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

interface StoryLinkProps {
  /** The case study's own page under /work. */
  href: string;
  /** Case study title, so each link has a distinct accessible name. */
  title: string;
  /** For case studies drawn on a dark tile. */
  dark?: boolean;
}

/** "Read the full story": the link from a case study's short version to its own page. */
export function StoryLink({ href, title, dark = false }: StoryLinkProps) {
  const ink = dark ? "#FFF6E6" : "var(--kv-ink)";
  return (
    <Link
      href={href}
      aria-label={`Read the full story: ${title}`}
      className="kv-press"
      style={{ alignSelf: "flex-start", marginTop: 8, boxSizing: "border-box", minHeight: 44, padding: "0 12px 0 18px", display: "flex", alignItems: "center", gap: 6, textDecoration: "none", border: `2px solid ${ink}`, borderRadius: "22px 22px 14px 14px", background: dark ? "transparent" : "#FFFFFF", color: ink, fontWeight: 700, fontSize: 16, lineHeight: "20px" }}
    >
      <span>Read the full story</span>
      <Icon size={20} stroke={ink} strokeWidth={2.4} className="kv-arrow"><path d="M9.5 6l6 6-6 6" /></Icon>
    </Link>
  );
}
