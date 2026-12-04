import type { CSSProperties, ReactNode } from "react";

interface IconProps {
  /** Width and height in px. */
  size: number;
  /** A CSS colour. Set through `style`, because a CSS variable is only reliable there. */
  stroke: string;
  strokeWidth: number;
  style?: CSSProperties;
  /** SVG shapes drawn on a 24 by 24 grid. */
  children: ReactNode;
}

/** A decorative stroke icon. Always hidden from assistive tech: the text next to it carries the meaning. */
export function Icon({ size, stroke, strokeWidth, style, children }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={{ stroke, ...style }}>
      {children}
    </svg>
  );
}
