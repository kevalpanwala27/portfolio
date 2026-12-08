export function WaterApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
      <div style={{ background: "#5CC8FF", borderRadius: "34px 34px 20px 20px", padding: "16px 18px 18px", marginBottom: 6, boxShadow: "0 5px 0 #2291CC", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Case study · Swift, Kotlin, Flutter</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 38, lineHeight: "40px", letterSpacing: "-0.03em" }}>0.3 to 1 s</div>
        <div style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}>A water widget that works offline</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Queue</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Every tap is saved on the phone with a unique id, then sent once</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Undo</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Goes back 20 sips</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Status</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>19 tests. In testing, not yet released.</div>
      </div>
      <a href="#case-water" className="kv-press" style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 16, borderRadius: "24px 24px 14px 14px", boxShadow: "0 4px 0 var(--kv-shade)" }}>Tap the real widget below</a>
    </div>
  );
}
