import { PermissionsPanel } from "@/components/ai/PermissionsPanel";
import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { fs, fsClamp, lh } from "@/lib/type";

export function WorkingWithAi() {
  return (
    <Chapter id="ai" background="var(--kv-ink)" color="#FFF6E6" paddingTop={72} paddingBottom={80} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#FF6B57" shade="#C63E2C"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6L12 3z" /><path d="M9 12l2.2 2.2L15 10" /></Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">Settings · Permissions · how I work with AI</Eyebrow>
        </div>
        <h2 style={{ margin: 0, maxWidth: 1040, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "6.8cqi", 100), lineHeight: 0.93, letterSpacing: "-0.04em", textWrap: "balance" }}>I built the guard scripts that <span style={{ color: "#FF6B57" }}>refuse AI agents&apos; writes to production.</span></h2>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 24 }}>
        <PermissionsPanel />
        <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ flex: "1 1 auto", background: "#FFD23F", color: "var(--kv-ink)", borderRadius: 44, padding: "22px 28px 26px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 24px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(128, "15cqi", 208), lineHeight: 0.82, letterSpacing: "-0.06em" }}>2</span>
            <span style={{ flex: "1 1 180px", minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 32), letterSpacing: "-0.03em" }}>guard scripts</span>
              <span style={{ fontSize: 17, lineHeight: "24px", fontWeight: 600 }}>run before an agent's tool call. Reads pass. Writes are refused.</span>
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
            <div style={{ flex: "1.2 1 170px", minWidth: 0, boxSizing: "border-box", background: "#FF6B57", color: "var(--kv-ink)", borderRadius: 40, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(64, "7cqi", 92), lineHeight: 0.88, letterSpacing: "-0.05em" }}>306</span>
              <span style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>One of them blocks all 306 write operations of our analytics connector.</span>
            </div>
            <div style={{ flex: "1 1 140px", minWidth: 0, boxSizing: "border-box", background: "#FFF6E6", color: "var(--kv-ink)", borderRadius: 40, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(64, "7cqi", 92), lineHeight: 0.88, letterSpacing: "-0.05em" }}>51</span>
              <span style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>test cases keep the command guard honest</span>
            </div>
          </div>
          <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Note: the guards check each command before it runs. They do not replace read-only credentials.</div>
        </div>
      </div>
      <div style={{ background: "#B79CFF", color: "var(--kv-ink)", borderRadius: 48, padding: "clamp(22px,3.4cqi,44px)", boxShadow: "0 8px 0 #7F5FD6", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "26px 52px" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          <Eyebrow as="div">The lesson</Eyebrow>
          <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4.6cqi", 64), lineHeight: 0.96, letterSpacing: "-0.04em" }}>42 tests passed. Then 17 of 17 writes got through.</h3>
        </div>
        <p style={{ flex: "1 1 380px", minWidth: 0, margin: 0, fontSize: 18, lineHeight: "26px", fontWeight: 600 }}>Its attack suite got 17 of 17 writes through. It never stripped quotes, so a wrapped command slipped past. I fixed that.</p>
      </div>
    </Chapter>
  );
}
