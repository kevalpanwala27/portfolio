import type { CSSProperties, ReactNode } from "react";

interface ChapterProps {
  /** Anchor id. In-page links and the top navigation point at it. */
  id: string;
  background: string;
  color?: string;
  /** Vertical padding in px. Halved on a phone (--kv-pad in globals.css). */
  paddingTop: number;
  paddingBottom: number;
  /** Layout of the inner container (flex direction, gap and so on). */
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * A full-width chapter band with the shared 1240px container and side padding.
 * The class "kv-chapter" lets each block inside rise into place as it is scrolled to (globals.css, "Motion" 3).
 */
export function Chapter({ id, background, color, paddingTop, paddingBottom, style, children }: ChapterProps) {
  return (
    <section id={id} style={{ background, color }}>
      <div className="kv-chapter" style={{ maxWidth: 1240, margin: "0 auto", padding: `calc(${paddingTop}px * var(--kv-pad)) clamp(16px,4cqi,32px) calc(${paddingBottom}px * var(--kv-pad))`, ...style }}>{children}</div>
    </section>
  );
}
