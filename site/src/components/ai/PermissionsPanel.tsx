"use client";

import { useState } from "react";
import { fs, lh } from "@/lib/type";
/** The permissions screen. The write switch is a real button that never moves. */
export function PermissionsPanel() {
  const [attempts, setAttempts] = useState(0);

  return (
    <div style={{ flex: "1.25 1 440px", minWidth: 0, boxSizing: "border-box", background: "#FFF6E6", color: "var(--kv-ink)", borderRadius: 44, padding: "24px clamp(18px,2.4cqi,30px) 22px", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "4px 16px", paddingBottom: 16 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 34), letterSpacing: "-0.03em" }}>AI coding agents</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>app permissions</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 0", borderTop: "1px solid #E0D4B8" }}>
        <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column" }}>
          <span style={{ fontWeight: 800, fontSize: 19, lineHeight: "26px" }}>Read production</span>
          <span style={{ fontSize: 15, lineHeight: "21px", color: "var(--kv-muted)" }}>Reads pass.</span>
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>allowed</span>
        <span aria-hidden="true" style={{ flex: "0 0 62px", boxSizing: "border-box", height: 36, borderRadius: "18px 18px 11px 11px", background: "#3DDBA5", padding: "0 5px", display: "flex", alignItems: "center", justifyContent: "flex-end" }}><span style={{ width: 26, height: 26, borderRadius: "13px 13px 8px 8px", background: "var(--kv-ink)" }} /></span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 0", borderTop: "1px solid #E0D4B8" }}>
        <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column" }}>
          <span style={{ fontWeight: 800, fontSize: 19, lineHeight: "26px" }}>Write to production</span>
          <span style={{ fontSize: 15, lineHeight: "21px", color: "var(--kv-muted)" }}>Writes are refused. Tap the switch and see.</span>
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>blocked</span>
        <button type="button" onClick={() => setAttempts((n) => n + 1)} aria-label="Try to switch on write access" style={{ flex: "0 0 62px", boxSizing: "border-box", height: 44, margin: 0, padding: "4px 0", border: 0, background: "none", cursor: "pointer", display: "flex", alignItems: "center" }}>
          <span style={{ flex: "1 1 0", boxSizing: "border-box", height: 36, borderRadius: "18px 18px 11px 11px", background: "#FF6B57", padding: "0 5px", display: "flex", alignItems: "center", justifyContent: "flex-start" }}><span style={{ width: 26, height: 26, borderRadius: "13px 13px 8px 8px", background: "var(--kv-ink)" }} /></span>
        </button>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 0", borderTop: "1px solid #E0D4B8" }}>
        <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column" }}>
          <span style={{ fontWeight: 800, fontSize: 19, lineHeight: "26px" }}>Unknown operations</span>
          <span style={{ fontSize: 15, lineHeight: "21px", color: "var(--kv-muted)" }}>Refused by default.</span>
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>blocked</span>
        <span aria-hidden="true" style={{ flex: "0 0 62px", boxSizing: "border-box", height: 36, borderRadius: "18px 18px 11px 11px", background: "#FF6B57", padding: "0 5px", display: "flex", alignItems: "center", justifyContent: "flex-start" }}><span style={{ width: 26, height: 26, borderRadius: "13px 13px 8px 8px", background: "var(--kv-ink)" }} /></span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 0", borderTop: "1px solid #E0D4B8" }}>
        <span style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column" }}>
          <span style={{ fontWeight: 800, fontSize: 19, lineHeight: "26px" }}>Test on devices</span>
          <span style={{ fontSize: 15, lineHeight: "21px", color: "var(--kv-muted)" }}>I use an agent that drives the iOS simulator and the Android emulator. I added its device skills and updated its rules in our repo, and set it up on my own project.</span>
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500 }}>allowed</span>
        <span aria-hidden="true" style={{ flex: "0 0 62px", boxSizing: "border-box", height: 36, borderRadius: "18px 18px 11px 11px", background: "#3DDBA5", padding: "0 5px", display: "flex", alignItems: "center", justifyContent: "flex-end" }}><span style={{ width: 26, height: 26, borderRadius: "13px 13px 8px 8px", background: "var(--kv-ink)" }} /></span>
      </div>
      <div aria-live="polite" style={{ marginTop: "auto", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: "20px 20px 14px 14px", padding: "12px 16px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "21px" }}>{attempts === 0 ? "> waiting. Try the write switch above." : `> write refused. The switch does not move. Attempts from this page: ${attempts}`}</div>
    </div>
  );
}
