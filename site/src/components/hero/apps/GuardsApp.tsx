export function GuardsApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
      <div style={{ background: "#FF6B57", borderRadius: "34px 34px 20px 20px", padding: "16px 18px 18px", marginBottom: 6, boxShadow: "0 5px 0 #C63E2C", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>How I work with AI</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 34, lineHeight: "36px", letterSpacing: "-0.03em" }}>Read: allowed. Write: blocked.</div>
        <div style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}>I built brakes for my agents.</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Guards</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>2 scripts run before an agent's tool call</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Blocked</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>All 306 write operations of our analytics connector</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Tests</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>51 test cases keep the command guard honest</div>
      </div>
      <a href="#ai" className="kv-press" style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 16, borderRadius: "24px 24px 14px 14px", boxShadow: "0 4px 0 var(--kv-shade)" }}>Open Permissions below</a>
    </div>
  );
}
