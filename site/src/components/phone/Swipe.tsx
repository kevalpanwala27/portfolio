"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

interface SwipeProps {
  /** The element to render: a div unless the row is a list or a nav. */
  as?: ElementType;
  id?: string;
  className?: string;
  style?: CSSProperties;
  role?: string;
  "aria-label"?: string;
  children: ReactNode;
}

/**
 * A group of cards. On a wide screen it lays out exactly as its style says. On a phone the class "kv-swipe"
 * (globals.css) turns it into one row that scrolls sideways, and while it scrolls it is a tab stop, so the
 * cards that are off screen can be reached from a keyboard.
 */
export function Swipe({ as: Tag = "div", className, children, ...rest }: SwipeProps) {
  const ref = useRef<HTMLElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const update = () => {
      const row = ref.current;
      if (row) setScrolls(row.scrollWidth > row.clientWidth + 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <Tag ref={ref} className={className ? `kv-swipe ${className}` : "kv-swipe"} tabIndex={scrolls ? 0 : undefined} {...rest}>
      {children}
    </Tag>
  );
}
