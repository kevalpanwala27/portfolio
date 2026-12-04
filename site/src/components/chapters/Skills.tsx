import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { learningDone, learningPath, usedAtWork } from "@/content/learning";
import { skillGroups } from "@/content/skills";
import { fs, fsClamp } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function Skills() {
  return (
    <Chapter id="skills" background="var(--kv-deep)" color="#FFF6E6" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#5CC8FF" shade="#2291CC"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.4}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5.5" /><path d="M12 7.5v.2" /></Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">Settings · About this phone</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.8cqi", 84), lineHeight: 0.95, letterSpacing: "-0.035em" }}>Skills and education.</h2>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 24 }}>
        <Fold more={`Show all ${skillGroups.length} groups`} less="Show five groups" style={{ flex: "1 1 100%", minWidth: 0, boxSizing: "border-box", background: "#FFF6E6", color: "var(--kv-ink)", borderRadius: 44, padding: "10px clamp(18px,2.4cqi,30px)", boxShadow: "0 10px 0 var(--kv-ink)", display: "flex", flexDirection: "column" }}>
          {skillGroups.map((group, i) => (
            <div key={group.label} className={i > 4 ? "kv-extra" : undefined} style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", padding: "18px 0", borderTop: i === 0 ? undefined : "1px solid #E0D4B8" }}>
              <span style={{ flex: "0 0 190px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "34px", color: "var(--kv-muted)" }}>{group.label}</span>
              <span style={{ flex: "1 1 300px", minWidth: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
                {group.items.map((item) => (
                  <span key={item} style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "16px 16px 10px 10px", padding: "3px 12px", fontWeight: 700, fontSize: 16, lineHeight: "24px" }}>{item}</span>
                ))}
              </span>
            </div>
          ))}
        </Fold>
        <div style={{ flex: "1 1 100%", minWidth: 0, display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 24 }}>
          <div style={{ flex: "1.4 1 380px", minWidth: 0, boxSizing: "border-box", background: "#FFD23F", color: "var(--kv-ink)", borderRadius: 44, padding: "24px 28px 26px", display: "flex", flexDirection: "column", gap: 8 }}>
            <Eyebrow as="div">Education</Eyebrow>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(84, "9cqi", 124), lineHeight: 0.86, letterSpacing: "-0.05em" }}>8.65</span>
              <span style={{ fontWeight: 800, fontSize: fs(20) }}>CGPA</span>
            </div>
            <div style={{ fontWeight: 800, fontSize: 19, lineHeight: "25px" }}>B.Tech, Computer Science and Engineering</div>
            <div style={{ fontSize: 16, lineHeight: "22px" }}>Pandit Deendayal Energy University, 2021 to 2025</div>
          </div>
          <div style={{ flex: "1 1 300px", minWidth: 0, boxSizing: "border-box", border: "3px dashed #FFF6E6", borderRadius: 44, padding: "22px 26px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
            <Eyebrow as="div" color="#FFD23F">AI · already used at work</Eyebrow>
            <div style={{ fontWeight: 700, fontSize: 18, lineHeight: "25px" }}>{usedAtWork}</div>
            <div style={{ marginTop: 10 }}><Eyebrow as="div" color="#FFD23F">Currently learning · not skills yet</Eyebrow></div>
            <div style={{ fontSize: 16, lineHeight: "22px" }}>{learningPath} {learningDone}</div>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
