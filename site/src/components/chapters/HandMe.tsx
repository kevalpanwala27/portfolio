import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { handMeProblems } from "@/content/handMe";
import { fs, fsClamp, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

export function HandMe() {
  return (
    <Chapter id="handme" background="var(--kv-ink)" color="#FFF6E6" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#3DDBA5" shade="#1BA277"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M4 8h9" /><circle cx="16.5" cy="8" r="2.5" /><path d="M20 16h-9" /><circle cx="7.5" cy="16" r="2.5" /></Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">Control centre · what you can hand me</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.8cqi", 84), lineHeight: 0.95, letterSpacing: "-0.035em" }}>What you can <span style={{ color: "#FFD23F" }}>hand me.</span></h2>
        <p style={{ margin: 0, maxWidth: 680, fontSize: "clamp(19px,1.9cqi,24px)", lineHeight: 1.4, color: "var(--kv-pale)" }}>Seven kinds of problem. Each one points to proof further down the page.</p>
      </div>
      <div style={{ background: "var(--kv-panel)", borderRadius: 52, boxShadow: "0 12px 0 var(--kv-ink-deep)", padding: "clamp(14px,2.6cqi,36px)", display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "0 6px" }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(20), letterSpacing: "-0.02em" }}>Shortcuts</span>
          <span aria-hidden="true" style={{ flex: "0 0 72px", height: 8, borderRadius: 4, background: "#FFF6E6" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)", textAlign: "right" }}>7 on · tap one for its proof</span>
        </div>
        <Swipe as="nav" aria-label="Seven problems, each linked to its proof" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "20px 16px" }}>
          {handMeProblems.map((item, i) => (
            <a key={item.problem} href={item.href} className="kv-press kv-lift" style={{ flex: "1 1 250px", minWidth: 0, boxSizing: "border-box", textDecoration: "none", background: item.color, color: "var(--kv-ink)", borderRadius: 40, padding: "18px 20px 20px", boxShadow: `0 7px 0 ${item.shade}`, display: "flex", flexDirection: "column", gap: 10 }}>
              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, paddingBottom: 4 }}>
                <span style={{ flex: "0 0 48px", height: 48, borderRadius: "24px 24px 15px 15px", background: "var(--kv-ink)", color: "#FFD23F", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24) }}>{i + 1}</span>
                <span aria-hidden="true" style={{ flex: "0 0 62px", boxSizing: "border-box", height: 36, borderRadius: "18px 18px 11px 11px", background: "var(--kv-ink)", padding: "0 5px", display: "flex", alignItems: "center", justifyContent: "flex-end" }}><span style={{ width: 26, height: 26, borderRadius: "13px 13px 8px 8px", background: "#FFF6E6" }} /></span>
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 30), letterSpacing: "-0.03em", textWrap: "balance" }}>{item.problem}</span>
              <span style={{ fontSize: 15, lineHeight: "21px", fontWeight: 600 }}>{item.proof}</span>
              <span style={{ marginTop: "auto", paddingTop: 8, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px" }}>
                <span>{item.where}</span>
                <Icon size={20} stroke="var(--kv-ink)" strokeWidth={2.4} style={{ flex: "0 0 20px" }}><path d="M12 5v14" /><path d="M6 13l6 6 6-6" /></Icon>
              </span>
            </a>
          ))}
        </Swipe>
      </div>
    </Chapter>
  );
}
