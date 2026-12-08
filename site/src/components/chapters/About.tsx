import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import Image from "next/image";
import photo from "@/assets/photo/keval-github.jpg";
import { fs, fsClamp, lh } from "@/lib/type";

export function About() {
  return (
    <Chapter id="about" background="#FFF6E6" color="var(--kv-ink)" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "40px 56px" }}>
      <div style={{ flex: "0 1 340px", minWidth: 0 }}>
        <div style={{ maxWidth: 340, boxSizing: "border-box", background: "#FFFFFF", border: "3px solid var(--kv-ink)", borderRadius: 52, padding: "18px 18px 24px", boxShadow: "0 10px 0 var(--kv-ink)", transform: "rotate(-1.5deg)", display: "flex", flexDirection: "column", gap: 14 }}>
          <Image src={photo} alt="Keval Panwala" width={460} height={460} sizes="340px" style={{ display: "block", width: "100%", height: 330, objectFit: "cover", objectPosition: "50% 38%", borderRadius: "150px 150px 30px 30px", background: "#FFE89A" }} />
          <div style={{ padding: "0 6px", display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(36), lineHeight: lh(36, 40), letterSpacing: "-0.03em" }}>Keval Panwala</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "22px", color: "var(--kv-muted)" }}>Software Engineer · Bengaluru</div>
          </div>
        </div>
      </div>
      <div style={{ flex: "1 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#FFD23F" shade="#D19F0A"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" /></Icon></ChapterBadge>
          <Eyebrow color="var(--kv-muted)">Contacts · about me</Eyebrow>
        </div>
        {/* Not balanced like other headings: plain wrapping puts the second sentence on a line of its own. */}
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(42, "5.4cqi", 78), lineHeight: 0.95, letterSpacing: "-0.035em", textWrap: "wrap" }}>From Bharuch in Gujarat. <span style={{ color: "var(--kv-primary)" }}>I live and work in Bengaluru.</span></h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <div style={{ flex: "1 1 230px", minWidth: 0, boxSizing: "border-box", background: "#5CC8FF", borderRadius: 36, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(60, "6.4cqi", 84), lineHeight: 0.9, letterSpacing: "-0.05em" }}>1,959</div>
            <div style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>LinkedIn followers, as of Dec 2026. I post about what I build there and on X.</div>
          </div>
          <div style={{ flex: "1.2 1 260px", minWidth: 0, boxSizing: "border-box", background: "#FF7EB0", borderRadius: 36, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
            <Eyebrow as="div">Also me</Eyebrow>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 31), letterSpacing: "-0.03em", textWrap: "balance" }}>NutriScan's daily Instagram reels</div>
            <div style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>The edit, the music and the captions.</div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <div style={{ flex: "1.2 1 260px", minWidth: 0, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 36, padding: "20px 24px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 10 }}>
            <Eyebrow as="div" color="var(--kv-muted)">Outside work</Eyebrow>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 800, fontSize: 19 }}>
              <span style={{ background: "#B8E04A", borderRadius: "20px 20px 12px 12px", padding: "7px 16px" }}>trekking</span>
              <span style={{ background: "#FFD23F", borderRadius: "20px 20px 12px 12px", padding: "7px 16px" }}>reading</span>
              <span style={{ background: "#5CC8FF", borderRadius: "20px 20px 12px 12px", padding: "7px 16px" }}>badminton</span>
              <span style={{ background: "#FF7EB0", borderRadius: "20px 20px 12px 12px", padding: "7px 16px" }}>cricket</span>
              <span style={{ background: "#FF8A3D", borderRadius: "20px 20px 12px 12px", padding: "7px 16px" }}>table tennis</span>
              <span style={{ background: "#3DDBA5", borderRadius: "20px 20px 12px 12px", padding: "7px 16px" }}>running</span>
            </div>
          </div>
          <div style={{ flex: "1 1 230px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 36, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
            <Eyebrow as="div" color="#FFD23F">What I want next</Eyebrow>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(26), lineHeight: lh(26, 30), letterSpacing: "-0.02em" }}>AI Engineer and Forward Deployed Engineer roles</div>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
