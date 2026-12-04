import type { ReactNode } from "react";

interface ChapterBadgeProps {
  /** Tile colour. */
  bg: string;
  /** Darker colour of the tile's bottom edge. */
  shade: string;
  /** The icon. */
  children: ReactNode;
}

/** The app-icon tile that sits next to each chapter label. */
export function ChapterBadge({ bg, shade, children }: ChapterBadgeProps) {
  return (
    <span
      aria-hidden="true"
      style={{ flex: "0 0 56px", width: 56, height: 56, borderRadius: "28px 28px 18px 18px", background: bg, boxShadow: `0 5px 0 ${shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      {children}
    </span>
  );
}
