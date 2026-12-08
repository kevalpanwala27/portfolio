import { peakMonthCommits } from "@/content/activity";

export function HabitsApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
      <div style={{ background: "#FF8A3D", borderRadius: "34px 34px 20px 20px", padding: "16px 18px 18px", marginBottom: 6, boxShadow: "0 5px 0 #C85A12", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>How I work, measured</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 38, lineHeight: "40px", letterSpacing: "-0.03em" }}>276 of 363</div>
        <div style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}>active days. Sundays are mostly off.</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Peak month</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>September, {peakMonthCommits} commits</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Peak hours</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>3 PM and 4 PM</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Longest streak</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>14 days, 31 Aug to 13 Sep 2026</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Busiest day</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>8 Oct 2026, 22 commits</div>
      </div>
      <a href="#shipped" className="kv-press" style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 16, borderRadius: "24px 24px 14px 14px", boxShadow: "0 4px 0 var(--kv-shade)" }}>See what I shipped</a>
    </div>
  );
}
