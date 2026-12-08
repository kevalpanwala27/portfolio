export function MailApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingBottom: 8 }}>
      <div style={{ background: "#3DDBA5", borderRadius: "34px 34px 20px 20px", padding: "16px 18px 18px", boxShadow: "0 5px 0 #1BA277", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Draft, written for you</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 38, lineHeight: "40px", letterSpacing: "-0.03em" }}>New message</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 22, padding: "4px 16px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "12px 0", borderBottom: "1px solid #E7DCC3", display: "flex", flexWrap: "wrap", gap: "2px 10px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>To</span>
          <span style={{ lineHeight: "20px", fontWeight: 700 }}>kapanwala24@gmail.com</span>
        </div>
        <div style={{ padding: "12px 0", borderBottom: "1px solid #E7DCC3", display: "flex", flexWrap: "wrap", gap: "2px 10px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>Subject</span>
          <span style={{ lineHeight: "20px", fontWeight: 700 }}>Interview?</span>
        </div>
        <p style={{ margin: 0, padding: "14px 0", color: "var(--kv-text)" }}>Hi Keval, I played with your phone for longer than I planned. When are you free to talk?</p>
        <a href="mailto:kapanwala24@gmail.com?subject=Interview%3F" className="kv-press" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 16, borderRadius: "24px 24px 14px 14px", boxShadow: "0 4px 0 var(--kv-shade)" }}>Send it for real</a>
      </div>
    </div>
  );
}
