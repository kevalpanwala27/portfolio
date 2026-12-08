"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type CopyState = "idle" | "copied" | "failed";

interface CopyEmailProps {
  address: string;
  /** The button's words in each state, and what a screen reader is told (src/content/contact.ts). */
  words: { idle: string; copied: string; failed: string; copiedSaid: string; failedSaid: string };
}

/**
 * Copies the email address. The mail button beside it stays the main action; this is for a reader whose mail
 * lives in a browser tab. The button says what happened for a moment, and a screen reader is told once.
 */
export function CopyEmail({ address, words }: CopyEmailProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    let next: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      next = "failed";
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  };

  const done = state === "copied";
  return (
    <>
      <button type="button" onClick={copy} className="kv-tint" style={{ font: "inherit", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minWidth: 188, minHeight: 48, padding: "0 20px", border: 0, borderRadius: "24px 24px 15px 15px", background: done ? "#3DDBA5" : "#FFF6E6", boxShadow: done ? "0 4px 0 #1BA277" : "0 4px 0 #C9BFA6", color: "var(--kv-ink)", fontSize: 17, lineHeight: "22px", fontWeight: 800 }}>
        <Icon size={20} stroke="var(--kv-ink)" strokeWidth={2.4} style={{ flex: "0 0 20px" }}>
          {done ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" /></>}
        </Icon>
        <span>{words[state]}</span>
      </button>
      <span aria-live="polite" className="kv-sr">{state === "copied" ? words.copiedSaid : state === "failed" ? `${words.failedSaid} ${address}.` : ""}</span>
    </>
  );
}
