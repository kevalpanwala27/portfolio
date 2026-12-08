"use client";

import { useState } from "react";
import { sydneySwipes } from "@/content/cases";
import { fs } from "@/lib/type";

const INK = "var(--kv-ink)";
const CREAM = "#FFF6E6";

/** Toggle between the old date code and the fix, and watch which days a swipe back reaches. */
export function SydneyDemo() {
  const [fixed, setFixed] = useState(false);
  const days = fixed ? sydneySwipes.fixed : sydneySwipes.oldCode;

  return (
    <div style={{ flex: "0 1 330px", minWidth: 0 }}>
      <div style={{ maxWidth: 330, aspectRatio: "330 / 545", display: "flex", flexDirection: "column", boxSizing: "border-box", background: "#FF7EB0", borderRadius: 50, padding: 11, boxShadow: "0 9px 0 #D24A80,0 30px 40px rgba(var(--kv-ink-rgb),0.2)" }}>
        <div style={{ background: "#FFF6E6", border: "3px solid var(--kv-ink)", borderRadius: 40, padding: "18px 14px 16px", flex: "1 1 auto", display: "flex", flexDirection: "column", gap: 12, fontSize: 15, lineHeight: "20px" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: "var(--kv-muted)", textAlign: "center" }}>Sydney · swiping back from Mon 5 Oct</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button type="button" onClick={() => setFixed(false)} aria-pressed={!fixed} className="kv-tint" style={{ font: "inherit", fontWeight: 700, cursor: "pointer", minHeight: 46, padding: "0 12px", border: "2px solid var(--kv-ink)", borderRadius: "23px 23px 14px 14px", background: fixed ? "#FFFFFF" : INK, color: fixed ? INK : CREAM }}>Old code: minus 24 hours</button>
            <button type="button" onClick={() => setFixed(true)} aria-pressed={fixed} className="kv-tint" style={{ font: "inherit", fontWeight: 700, cursor: "pointer", minHeight: 46, padding: "0 12px", border: "2px solid var(--kv-ink)", borderRadius: "23px 23px 14px 14px", background: fixed ? INK : "#FFFFFF", color: fixed ? CREAM : INK }}>My fix: one calendar day</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {sydneySwipes.steps.map((step, i) => {
              // the one swipe that lands on the wrong day in the old code
              const hit = i === sydneySwipes.brokenStep;
              return (
                <div key={step} className={hit ? "kv-tint" : undefined} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 44, boxSizing: "border-box", padding: "0 14px", borderRadius: 16, background: hit ? (fixed ? "#DDF8EE" : "#FFD9D3") : "#FFFFFF", border: `2px solid ${hit ? (fixed ? "#1BA277" : "#FF6B57") : "#E7DCC3"}` }}>
                  <span style={{ fontSize: 14, color: "var(--kv-text)" }}>{step}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(20), letterSpacing: "-0.02em" }}>{days[i]}</span>
                </div>
              );
            })}
          </div>
          <div aria-live="polite" className="kv-tint" style={{ background: fixed ? "#3DDBA5" : "#FF6B57", borderRadius: 16, padding: "10px 14px", fontWeight: 700, textAlign: "center" }}>{fixed ? "Every day opens, including Sun 4 Oct." : "Sun 4 Oct is skipped. No swipe reaches it."}</div>
        </div>
      </div>
    </div>
  );
}
