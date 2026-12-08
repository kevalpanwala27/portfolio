import { commitTotal } from "@/content/live";
import { formatCount } from "@/lib/chart";

export function NutriApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
      <div style={{ background: "#B79CFF", borderRadius: "34px 34px 20px 20px", padding: "16px 18px 18px", marginBottom: 6, boxShadow: "0 5px 0 #7F5FD6", display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", letterSpacing: "0.04em", textTransform: "uppercase" }}>Dec 2025 to now</div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 38, lineHeight: "40px", letterSpacing: "-0.03em" }}>{formatCount(commitTotal)} commits</div>
        <div style={{ fontSize: 17, lineHeight: "22px", fontWeight: 700 }}>NutriScan, on all four layers</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Flutter</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Intermittent Fasting, the cancel flow, the paywall</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Swift and Kotlin</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>5 of the 6 live home-screen widgets, a Live Activity</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>FastAPI and Postgres</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Discovery engine in SQL, images moved to Cloudflare R2</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>LLM agents</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Chat history, faster answers, a token check on every request</div>
      </div>
      <a href="#nutriscan" className="kv-press" style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 16, borderRadius: "24px 24px 14px 14px", boxShadow: "0 4px 0 var(--kv-shade)" }}>Open the full chapter below</a>
    </div>
  );
}
