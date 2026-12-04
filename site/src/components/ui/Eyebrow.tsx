import type { ReactNode } from "react";

interface EyebrowProps {
  as?: "span" | "div";
  /** Text colour. Inherits from the parent when omitted. */
  color?: string;
  children: ReactNode;
}

/** The small uppercase mono label above headings and inside tiles. */
export function Eyebrow({ as: Tag = "span", color, children }: EyebrowProps) {
  return (
    <Tag style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.08em", textTransform: "uppercase", color }}>
      {children}
    </Tag>
  );
}
