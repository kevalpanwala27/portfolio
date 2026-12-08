"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { libraryGroups } from "@/content/nutriscan";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

/** "Everything I shipped": the release notes of the year, one group per tab. */
export function AppLibrary() {
  const [selected, setSelected] = useState(0);
  // True once another tab has been chosen. From then on the list that is shown fades in (globals.css, "Motion" 5).
  const [changed, setChanged] = useState(false);
  const choose = (i: number) => {
    if (i === selected) return;
    setChanged(true);
    setSelected(i);
  };
  const current = libraryGroups[selected];

  return (
    <div id="shipped" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "6px 24px", padding: "0 6px" }}>
        <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Everything I shipped</h3>
        <Eyebrow color="var(--kv-muted)">App library · the release notes of the year</Eyebrow>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 36, padding: "clamp(14px,2cqi,24px)", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 18 }}>
        <div role="group" aria-label="Choose a group of release notes" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {libraryGroups.map((group, i) => {
            const on = i === selected;
            return (
              <button key={group.tab} type="button" onClick={() => choose(i)} aria-pressed={on} className="kv-tint" style={{ font: "inherit", fontSize: 16, fontWeight: 700, cursor: "pointer", minHeight: 46, margin: 0, padding: "0 8px 0 16px", border: "2px solid var(--kv-ink)", borderRadius: "23px 23px 14px 14px", background: on ? "var(--kv-ink)" : "#FFFFFF", color: on ? "#FFF6E6" : "var(--kv-ink)", display: "flex", alignItems: "center", gap: 10 }}>
                <span>{group.tab}</span>
                <span className="kv-tint" style={{ boxSizing: "border-box", minWidth: 30, height: 28, padding: "0 8px", borderRadius: "14px 14px 9px 9px", background: on ? "#FFD23F" : "#FFF6E6", color: "var(--kv-ink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>{group.items.length}</span>
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" className="kv-tint" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: current.color, boxShadow: `0 4px 0 ${current.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /><rect x="13" y="13" width="7" height="7" rx="2" /></Icon>
          </span>
          <span aria-live="polite" style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.02em" }}>{current.title}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>{current.items.length} release notes</span>
          </span>
        </div>
        {/* Every group is in the HTML; only the selected one is shown. On a phone, five notes show until "Show all" is pressed. */}
        <Fold more={`Show all ${current.items.length} release notes`} less="Show five" button={current.items.length > 5} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {libraryGroups.map((group, i) => (
          <ul key={group.tab} className={changed ? "kv-reveal" : undefined} style={{ listStyle: "none", margin: 0, padding: 0, display: i === selected ? "grid" : "none", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: "10px 22px" }}>
            {group.items.map((item, n) => (
              <li key={item.title} className={n > 4 ? "kv-extra" : undefined} style={{ display: "flex", alignItems: "flex-start", gap: 10, paddingTop: 10, borderTop: "1px solid #E7DCC3" }}>
                <span aria-hidden="true" style={{ flex: "0 0 16px", width: 16, height: 16, marginTop: 3, borderRadius: "8px 8px 5px 5px", background: group.color }} />
                <span style={{ minWidth: 0, fontSize: 15, lineHeight: "21px", color: "var(--kv-text)" }}><span style={{ fontWeight: 800, color: "var(--kv-ink)" }}>{item.title}.</span>{" "}{item.detail}</span>
              </li>
            ))}
          </ul>
        ))}
        </Fold>
      </div>
    </div>
  );
}
