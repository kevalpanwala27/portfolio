import Image from "next/image";
import photo from "@/assets/photo/keval-github.jpg";

export function AboutApp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
      <div style={{ background: "#FFD23F", borderRadius: "34px 34px 20px 20px", padding: 16, marginBottom: 6, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 5px 0 #D19F0A" }}>
        <Image src={photo} alt="Keval Panwala" width={460} height={460} sizes="92px" style={{ flex: "0 0 92px", width: 92, height: 100, objectFit: "cover", objectPosition: "50% 38%", borderRadius: "46px 46px 24px 24px", background: "#FFE89A" }} />
        <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, lineHeight: "30px", letterSpacing: "-0.03em" }}>Keval Panwala</div>
          <div style={{ fontSize: 15, lineHeight: "20px", fontWeight: 700 }}>Software Engineer · Bengaluru</div>
        </div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>From</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Bharuch in Gujarat</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>Outside work</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>Trekking, reading, badminton, cricket, table tennis and running</div>
      </div>
      <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "10px 14px" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-muted)" }}>What I want next</div>
        <div style={{ fontWeight: 700, lineHeight: "20px" }}>AI Engineer and Forward Deployed Engineer roles</div>
      </div>
      <a href="#about" className="kv-press" style={{ marginTop: 6, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 48, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 16, borderRadius: "24px 24px 14px 14px", boxShadow: "0 4px 0 var(--kv-shade)" }}>Open my contact card below</a>
    </div>
  );
}
