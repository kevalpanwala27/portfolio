"use client";

import { useState } from "react";
import { syncBlocks, syncBuilds } from "@/content/cases";
import { fs, lh } from "@/lib/type";

const CREAM = "#FFF6E6";
const INK = "var(--kv-ink)";

/** Nine data types in one queue (old build) or split over three lanes (new build). */
export function LanesDemo() {
  const [threeLanes, setThreeLanes] = useState(false);
  // True once a build has been chosen. From then on a block that lands in a new lane pops in (globals.css, "Motion" 5).
  const [moved, setMoved] = useState(false);
  const choose = (next: boolean) => {
    if (next === threeLanes) return;
    setMoved(true);
    setThreeLanes(next);
  };
  const build = threeLanes ? syncBuilds.threeLanes : syncBuilds.oneLane;
  // old build: all nine blocks queue in the first lane and the other two stay empty
  const lanes = threeLanes ? [syncBlocks.slice(0, 3), syncBlocks.slice(3, 6), syncBlocks.slice(6, 9)] : [syncBlocks, [], []];

  return (
    <div style={{ flex: "1.1 1 400px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-panel)", borderRadius: 34, padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" onClick={() => choose(false)} aria-pressed={!threeLanes} className="kv-tint" style={{ flex: "1 1 130px", font: "inherit", fontSize: 15, fontWeight: 700, cursor: "pointer", minHeight: 46, padding: "0 12px", border: "2px solid #FFF6E6", borderRadius: "23px 23px 14px 14px", background: threeLanes ? "transparent" : CREAM, color: threeLanes ? CREAM : INK }}>Old: one queue</button>
        <button type="button" onClick={() => choose(true)} aria-pressed={threeLanes} className="kv-tint" style={{ flex: "1 1 130px", font: "inherit", fontSize: 15, fontWeight: 700, cursor: "pointer", minHeight: 46, padding: "0 12px", border: "2px solid #FFF6E6", borderRadius: "23px 23px 14px 14px", background: threeLanes ? CREAM : "transparent", color: threeLanes ? INK : CREAM }}>New: three lanes</button>
      </div>
      <div role="img" aria-label="Nine data types shown as blocks, in one queue or split over three lanes." style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {lanes.map((lane, i) => (
          <div key={i} style={{ display: "flex", gap: 4, height: 40, background: "var(--kv-ink)", borderRadius: 12, padding: 4, boxSizing: "content-box" }}>
            {lane.map((block, n) => (
              // the first three blocks stay in the first lane in both builds; the others change lane
              <span key={block.n} className={moved && (i > 0 || n > 2) ? "kv-pop" : undefined} style={{ flex: "0 0 calc(11.11% - 4px)", borderRadius: "9px 9px 5px 5px", background: block.color, color: "var(--kv-ink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>{block.n}</span>
            ))}
          </div>
        ))}
      </div>
      <div aria-live="polite" style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "4px 14px" }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(40), lineHeight: lh(40, 44), letterSpacing: "-0.04em", color: "#FFD23F" }}>{build.time}</span>
        <span style={{ fontSize: 15, lineHeight: "22px" }}>{build.note}</span>
      </div>
      <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Each block is one data type. The blocks are not drawn to scale.</div>
    </div>
  );
}
