import { caseApps } from "@/components/cases/caseApps";
import { LanesDemo } from "@/components/cases/LanesDemo";
import { StoryLink } from "@/components/cases/StoryLink";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fsClamp } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function SyncCase() {
  return (
    <Fold as="article" more="Try the demo" less="Hide the demo" id="case-sync" style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: "0 8px 0 var(--kv-primary)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 48px" }}>
      <div style={{ flex: "1 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: "#3DDBA5", boxShadow: "0 4px 0 #1BA277", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{caseApps["health-sync-speed"].icon}</Icon>
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--kv-soft)" }}>Sync · Swift, Kotlin, Flutter</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "4.8cqi", 68), lineHeight: 0.9, letterSpacing: "-0.05em", color: "#3DDBA5" }}>12.4 s to 7.1 s</div>
        <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "2.8cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>A faster first health sync</h3>
        <p style={{ margin: 0, fontSize: 17, lineHeight: "25px", color: "var(--kv-pale)" }}>Sum in native code and send only totals. Run the 9 types in 3 lanes that never sit idle.</p>
        <StoryLink href={caseStudyPages.healthSync} title="A faster first health sync" dark />
      </div>
      <div className="kv-extra" style={{ display: "contents" }}>
      <LanesDemo />
      </div>
    </Fold>
  );
}
