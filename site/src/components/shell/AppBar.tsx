import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

interface AppBarProps {
  /** Where the back chevron goes, and what it is called. */
  back: { href: string; label: string };
  /** Small mono text in the middle, such as "3 of 7". */
  position?: string;
  /** The right-hand control: a link to the next page, or any other control. */
  next?: { href: string; label: string; ariaLabel?: string };
  action?: ReactNode;
}

/** Top bar of an opened app, the full-page version of the hero phone's app bar: back on the left, onward on the right. */
export function AppBar({ back, position, next, action }: AppBarProps) {
  return (
    <nav aria-label="This page" className="no-print" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 12px" }}>
      <Link href={back.href} className="kv-press" style={{ fontSize: 16, lineHeight: "20px", fontWeight: 700, minHeight: 44, boxSizing: "border-box", padding: "0 18px 0 10px", borderRadius: "22px 22px 14px 14px", background: "var(--kv-ink)", color: "#FFF6E6", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
        <Icon size={20} stroke="#FFF6E6" strokeWidth={2.4}><path d="M14.5 6l-6 6 6 6" /></Icon>
        <span>{back.label}</span>
      </Link>
      {position ? <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px" }}>{position}</span> : null}
      {next ? (
        <Link href={next.href} aria-label={next.ariaLabel} className="kv-press" style={{ fontSize: 16, lineHeight: "20px", fontWeight: 700, minHeight: 44, boxSizing: "border-box", padding: "0 10px 0 18px", border: "2px solid var(--kv-ink)", borderRadius: "22px 22px 14px 14px", background: "#FFFFFF", color: "var(--kv-ink)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
          <span>{next.label}</span>
          <Icon size={20} stroke="var(--kv-ink)" strokeWidth={2.4} className="kv-arrow"><path d="M9.5 6l6 6-6 6" /></Icon>
        </Link>
      ) : null}
      {action}
    </nav>
  );
}
