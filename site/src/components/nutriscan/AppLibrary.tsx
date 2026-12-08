"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { libraryGroups } from "@/content/nutriscan";
import { fs, fsClamp, lh } from "@/lib/type";

/** How many release notes there are in all. */
const total = libraryGroups.reduce((sum, group) => sum + group.items.length, 0);

/**
 * "Everything I shipped": the release notes of the year, one group per tab.
 * Closed at first: the heading, the five groups with their counts, and one button.
 * The button, or any group, opens the titles of a group. Without scripts the titles are simply shown (globals.css, .kv-lib-body).
 */
export function AppLibrary() {
  const [selected, setSelected] = useState(0);
  // True once another tab has been chosen. From then on the list that is shown fades in (globals.css, "Motion" 5).
  const [changed, setChanged] = useState(false);
  // False: the list is shut and only the group counts show.
  const [open, setOpen] = useState(false);
  const choose = (i: number) => {
    if (open && i === selected) return;
    if (open) setChanged(true);
    setOpen(true);
    setSelected(i);
  };
  const current = libraryGroups[selected];

  return (
    <div id="shipped" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "6px 24px", padding: "0 6px" }}>
        <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Everything I shipped: {total} release notes</h3>
              </div>
      <div style={{ background: "#FFFFFF", borderRadius: 36, padding: "clamp(14px,2cqi,24px)", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 18 }}>
        <div role="group" aria-label="Choose a group of release notes" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {libraryGroups.map((group, i) => {
            const on = open && i === selected;
            return (
              <button key={group.tab} type="button" onClick={() => choose(i)} aria-pressed={on} className="kv-tint" style={{ font: "inherit", fontSize: 16, fontWeight: 700, cursor: "pointer", minHeight: 46, margin: 0, padding: "0 8px 0 16px", border: "2px solid var(--kv-ink)", borderRadius: "23px 23px 14px 14px", background: on ? "var(--kv-ink)" : "#FFFFFF", color: on ? "#FFF6E6" : "var(--kv-ink)", display: "flex", alignItems: "center", gap: 10 }}>
                <span>{group.tab}</span>
                <span className="kv-tint" style={{ boxSizing: "border-box", minWidth: 30, height: 28, padding: "0 8px", borderRadius: "14px 14px 9px 9px", background: on ? "#FFD23F" : "#FFF6E6", color: "var(--kv-ink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>{group.items.length}</span>
              </button>
            );
          })}
        </div>
        <div className="kv-lib-body" data-open={open ? "" : undefined} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" className="kv-tint" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: current.color, boxShadow: `0 4px 0 ${current.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></Icon>
          </span>
          <span aria-live="polite" style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.02em" }}>{current.title}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>{current.items.length} release notes</span>
          </span>
        </div>
        {/* Every group is in the HTML; only the selected one is shown. */}
        {libraryGroups.map((group, i) => (
          <ul key={group.tab} className={changed ? "kv-reveal" : undefined} style={{ listStyle: "none", margin: 0, padding: 0, display: i === selected ? "grid" : "none", gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,46%),1fr))", gap: "10px 18px" }}>
            {group.items.map((item) => (
              <li key={item.title} style={{ display: "flex", alignItems: "flex-start", gap: 10, }}>
                <span aria-hidden="true" style={{ flex: "0 0 16px", width: 16, height: 16, marginTop: 3, borderRadius: "8px 8px 5px 5px", background: group.color }} />
                <span style={{ minWidth: 0, fontSize: 15, lineHeight: "21px", color: "var(--kv-text)" }}><span style={{ fontWeight: 800, color: "var(--kv-ink)" }}>{item.title}</span></span>
              </li>
            ))}
          </ul>
        ))}
        </div>
        <button type="button" className="kv-more-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span>{open ? "Hide the list" : "See all 60"}</span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "0 0 18px", transform: open ? "rotate(180deg)" : undefined }}><path d="M6 9l6 6 6-6" /></svg>
        </button>
      </div>
    </div>
  );
}
