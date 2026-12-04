"use client";

import { Icon } from "@/components/ui/Icon";

/** Opens the browser's print dialog, where "Save as PDF" is one of the printers. */
export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} style={{ font: "inherit", fontSize: 16, lineHeight: "20px", fontWeight: 800, cursor: "pointer", minHeight: 44, padding: "0 18px 0 14px", border: 0, borderRadius: "22px 22px 14px 14px", background: "#FFD23F", color: "var(--kv-ink)", boxShadow: "0 4px 0 #D19F0A", display: "flex", alignItems: "center", gap: 8 }}>
      <Icon size={20} stroke="var(--kv-ink)" strokeWidth={2.4}><path d="M7 8V4h10v4" /><rect x="4" y="8" width="16" height="9" rx="2" /><path d="M8 14h8v6H8z" /></Icon>
      <span>Print or save as PDF</span>
    </button>
  );
}
