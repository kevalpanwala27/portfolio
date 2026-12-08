"use client";

import { Icon } from "@/components/ui/Icon";
import { useWaterQueue } from "@/hooks/useWaterQueue";
import { formatCount } from "@/lib/chart";
import { fs, lh } from "@/lib/type";

const INK = "var(--kv-ink)";
const CREAM = "#FFF6E6";

/** A working model of the widget's queue: tap offline, go online, and the saved total catches up. */
export function WaterDemo() {
  const water = useWaterQueue();

  return (
    <div style={{ flex: "0 1 330px", minWidth: 0 }}>
      <div style={{ maxWidth: 330, aspectRatio: "330 / 545", display: "flex", flexDirection: "column", boxSizing: "border-box", background: "#5CC8FF", borderRadius: 50, padding: 11, boxShadow: "0 9px 0 #2291CC,0 30px 40px rgba(var(--kv-ink-rgb),0.2)" }}>
        <div style={{ background: "#FFF6E6", border: "3px solid var(--kv-ink)", borderRadius: 40, padding: "16px 14px", flex: "1 1 auto", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14, fontSize: 15, lineHeight: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: "var(--kv-muted)" }}>Network</span>
            <span style={{ display: "flex", gap: 6 }}>
              <button type="button" onClick={() => water.setOnline(false)} aria-pressed={!water.online} className="kv-tint" style={{ font: "inherit", fontWeight: 700, cursor: "pointer", minHeight: 44, padding: "0 16px", border: "2px solid var(--kv-ink)", borderRadius: "22px 22px 14px 14px", background: water.online ? "#FFFFFF" : INK, color: water.online ? INK : CREAM }}>Offline</button>
              <button type="button" onClick={() => water.setOnline(true)} aria-pressed={water.online} className="kv-tint" style={{ font: "inherit", fontWeight: 700, cursor: "pointer", minHeight: 44, padding: "0 16px", border: "2px solid var(--kv-ink)", borderRadius: "22px 22px 14px 14px", background: water.online ? "#1BA277" : "#FFFFFF", color: INK }}>Online</button>
            </span>
          </div>
          <div style={{ background: "#5CC8FF", border: "4px solid #FFFFFF", borderRadius: 30, padding: "14px 14px 16px", boxShadow: "0 10px 18px rgba(var(--kv-ink-rgb),0.22)", transform: "rotate(-1deg)", display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 800 }}>
                <Icon size={20} stroke="var(--kv-ink)" strokeWidth={2.4}><path d="M12 3c3.5 4 6 6.8 6 10a6 6 0 0 1-12 0c0-3.2 2.5-6 6-10z" /></Icon>
                <span>Water</span>
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14 }}>today</span>
            </div>
            <div aria-live="polite" style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(52), lineHeight: lh(52, 50), letterSpacing: "-0.04em" }}>{formatCount(water.total)}</span>
              <span style={{ fontWeight: 800, fontSize: fs(20) }}>ml</span>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" onClick={() => water.add(250)} style={{ flex: "1 1 0", font: "inherit", fontSize: 14, fontWeight: 800, cursor: "pointer", minHeight: 46, padding: "0 4px", border: 0, borderRadius: "23px 23px 14px 14px", background: "var(--kv-ink)", color: "#FFF6E6", boxShadow: "0 4px 0 #2291CC" }}>+250 ml</button>
              <button type="button" onClick={() => water.add(500)} style={{ flex: "1 1 0", font: "inherit", fontSize: 14, fontWeight: 800, cursor: "pointer", minHeight: 46, padding: "0 4px", border: 0, borderRadius: "23px 23px 14px 14px", background: "var(--kv-ink)", color: "#FFF6E6", boxShadow: "0 4px 0 #2291CC" }}>+500 ml</button>
              <button type="button" onClick={water.undo} style={{ flex: "0.8 1 0", font: "inherit", fontSize: 14, fontWeight: 800, cursor: "pointer", minHeight: 46, padding: "0 4px", border: "2px solid var(--kv-ink)", borderRadius: "23px 23px 14px 14px", background: "#FFFFFF", color: "var(--kv-ink)" }}>Undo</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: "1 1 0", minWidth: 0, background: "#DDF8EE", borderRadius: 20, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>Saved in database</span>
              <span aria-live="polite" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 32), letterSpacing: "-0.03em" }}>{formatCount(water.saved)} ml</span>
            </div>
            <div className="kv-tint" style={{ flex: "1 1 0", minWidth: 0, background: water.waiting > 0 ? "#FFD23F" : "#FFFFFF", borderRadius: 20, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>Waiting to sync</span>
              <span aria-live="polite" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 32), letterSpacing: "-0.03em" }}>{water.waitingLabel}</span>
            </div>
          </div>
          <div aria-live="polite" style={{ minHeight: 40, fontSize: 14, lineHeight: "20px", fontWeight: 600, color: "var(--kv-text)" }}>{water.message}</div>
          <div aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "0 6px" }}>
            <span style={{ width: 50, height: 50, borderRadius: "25px 25px 16px 16px", background: "#FF8A3D", boxShadow: "0 4px 0 #C85A12" }} />
            <span style={{ width: 50, height: 50, borderRadius: "25px 25px 16px 16px", background: "#B79CFF", boxShadow: "0 4px 0 #7F5FD6" }} />
            <span style={{ width: 50, height: 50, borderRadius: "25px 25px 16px 16px", background: "#3DDBA5", boxShadow: "0 4px 0 #1BA277" }} />
            <span style={{ width: 50, height: 50, borderRadius: "25px 25px 16px 16px", background: "#FFD23F", boxShadow: "0 4px 0 #D19F0A" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
