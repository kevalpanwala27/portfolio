import Link from "next/link";

/** The strip across the top of an opened app: who the phone belongs to, the notch, and the status pill. The page's banner landmark. Pinned to the top of the window. */
export function StatusBar({ progress = false }: { progress?: boolean }) {
  return (
    <header className="no-print kv-topbar" style={{ background: "var(--kv-ink)", color: "#FFF6E6" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "6px clamp(10px,4vw,32px)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "clamp(6px,2.5vw,12px)" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 44, textDecoration: "none", color: "#FFF6E6" }}>
          <span aria-hidden="true" style={{ width: 30, height: 30, borderRadius: "15px 15px 9px 9px", background: "#FFD23F", boxShadow: "0 3px 0 #D19F0A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 19, lineHeight: 1, color: "var(--kv-ink)" }}>k</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(16px,5.2vw,19px)", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>Keval Panwala</span>
        </Link>
        <span aria-hidden="true" style={{ flex: "0 1 72px", minWidth: 0, height: 8, borderRadius: 4, background: "var(--kv-shade)" }} />
        <span style={{ display: "flex", alignItems: "center", gap: 7, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)", whiteSpace: "nowrap" }}>
          <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 4, background: "#3DDBA5" }} />
          <span>Open to roles</span>
        </span>
      </div>
      {/* Reading progress. Drawn only where the browser can tie it to the scroll position (globals.css, "Motion" 6). */}
      {progress ? <span aria-hidden="true" className="kv-read" /> : null}
    </header>
  );
}
