export function UpdatesApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
      <div style={{ background: "#B8E04A", borderRadius: "34px 34px 20px 20px", padding: "16px 18px 18px", marginBottom: 6, boxShadow: "0 5px 0 #86AB1F", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Software updates</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 38, lineHeight: "40px", letterSpacing: "-0.03em" }}>My path</div>
        <div style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}>From Oct 2021 to today</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Dec 2025 to now</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>NutriScan · Software Engineer</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Jun to Sep 2025</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Ostello · built and shipped an AI learning app alone</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>May 2025</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Graduated · B.Tech, CGPA 8.65</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Aug to Nov 2024</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Zidio Development · led 7 developers</div>
      </div>
      <a href="#path" className="kv-press" style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 16, borderRadius: "24px 24px 14px 14px", boxShadow: "0 4px 0 var(--kv-shade)" }}>See every update below</a>
    </div>
  );
}
