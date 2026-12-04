"use client";

import { useState, type CSSProperties, type ElementType, type ReactNode } from "react";

interface FoldProps {
  /** The element to render. A div unless the fold is itself an article, a list wrapper and so on. */
  as?: ElementType;
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** Button text while the extra parts are hidden, for example "Show all 21". */
  more: string;
  /** Button text while they are shown. */
  less?: string;
  /** False when nothing inside is hidden, so no button is drawn. */
  button?: boolean;
  children: ReactNode;
}

/**
 * On a phone, the parts marked with the class "kv-extra" inside a fold stay hidden until its button is pressed.
 * On a wide screen the button is not drawn and everything shows, so the page there is unchanged.
 * The hiding is CSS (globals.css): all the content is in the HTML either way.
 */
export function Fold({ as: Tag = "div", id, className, style, more, less = "Show less", button = true, children }: FoldProps) {
  const [open, setOpen] = useState(false);
  return (
    <Tag id={id} className={className ? `kv-fold ${className}` : "kv-fold"} data-open={open ? "" : undefined} style={style}>
      {children}
      {button ? (
      <button type="button" className="kv-fold-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <span>{open ? less : more}</span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "0 0 18px", transform: open ? "rotate(180deg)" : undefined }}><path d="M6 9l6 6 6-6" /></svg>
      </button>
      ) : null}
    </Tag>
  );
}
