/** The line under the count changes as more apps are opened. */
function watchLine(seenCount: number): string {
  if (seenCount > 7) return "All eight. Email me.";
  if (seenCount > 3) return "Past halfway. Nosy.";
  if (seenCount > 0) return "Good. Keep going.";
  return "Zero so far. Go on.";
}

export function Watch({ seenCount }: { seenCount: number }) {
  return (
    <div className="kv-watch" style={{ flex: "0 1 190px", minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div className="kv-watch-body" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div aria-hidden="true" style={{ width: 104, height: 44, background: "var(--kv-ink)", borderRadius: "18px 18px 0 0" }} />
        <div style={{ width: 184, height: 216, boxSizing: "border-box", background: "#FF6B57", borderRadius: 56, padding: 12, boxShadow: "0 8px 0 #C63E2C,0 30px 44px rgba(var(--kv-glow-rgb),0.5)" }}>
          <div aria-live="polite" style={{ height: 192, boxSizing: "border-box", background: "var(--kv-ink)", borderRadius: 44, padding: "14px 12px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, textAlign: "center", color: "#FFF6E6" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-soft)" }}>
              <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 4, background: "#3DDBA5", animation: "kvpulse 1.6s ease-in-out infinite" }} />
              <span>apps opened</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
              {/* keyed by the count, so each new number is a new element and rolls in (globals.css, "Motion" 8) */}
              <span key={seenCount} className={seenCount > 0 ? "kv-tick" : undefined} style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 60, lineHeight: "60px", letterSpacing: "-0.03em", color: "#FFD23F" }}>{seenCount}</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, lineHeight: "26px" }}>/ 8</span>
            </div>
            <div style={{ fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>{watchLine(seenCount)}</div>
          </div>
        </div>
        <div aria-hidden="true" style={{ width: 104, height: 44, marginTop: 8, background: "var(--kv-ink)", borderRadius: "0 0 18px 18px" }} />
      </div>
      <div className="kv-watch-note" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, textAlign: "center" }}>
        <svg aria-hidden="true" width="56" height="30" viewBox="0 0 56 30" fill="none" stroke="#FFD23F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M52 4C40 22 22 24 5 17" /><path d="M13 11l-8 6 9 5" /></svg>
        <p style={{ margin: 0, fontSize: 15, lineHeight: "21px" }}>This page is a phone. The watch counts the apps you open. Or skip the tapping and scroll: it is all below.</p>
      </div>
    </div>
  );
}
