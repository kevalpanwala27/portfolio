import { caseApps } from "@/components/cases/caseApps";
import { LanesDemo } from "@/components/cases/LanesDemo";
import { StoryLink } from "@/components/cases/StoryLink";
import { FactRow } from "@/components/ui/FactRow";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fsClamp } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function SyncCase() {
  return (
    <Fold as="article" more="What happened and the fix" less="Hide the details" id="case-sync" style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: "0 8px 0 var(--kv-primary)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 48px" }}>
      <div style={{ flex: "1 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: "#3DDBA5", boxShadow: "0 4px 0 #1BA277", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{caseApps["health-sync-speed"].icon}</Icon>
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--kv-soft)" }}>Sync · Swift, Kotlin, Flutter</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "4.8cqi", 68), lineHeight: 0.9, letterSpacing: "-0.05em", color: "#3DDBA5" }}>12.4 s to 7.1 s</div>
        <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "2.8cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>A faster first health sync</h3>
        <div className="kv-extra" style={{ display: "flex", flexDirection: "column", fontSize: 16, lineHeight: "24px" }}>
          <FactRow label="What" labelWidth={62} dark>Connecting Apple Health or Health Connect made people wait while 9 data types synced one by one.</FactRow>
          <FactRow label="Cause" labelWidth={62} dark>Every raw sample crossed from native code to Flutter, and independent jobs waited in one queue.</FactRow>
          <FactRow label="Fix" labelWidth={62} dark strong>Sum in native code and send only totals. Run the 9 types in 3 lanes that never sit idle.</FactRow>
          <FactRow label="Proof" labelWidth={62} dark>Every steps and energy day across 31 days was identical between the old and new builds. On an iOS simulator with 54,576 samples, the first sync of all 9 types took 5.8 s.</FactRow>
        </div>
        <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Note: 12.4 s was my first version of the speed-up and 7.1 s the final one, both on one Android test phone. The old build was never timed.</div>
        <StoryLink href={caseStudyPages.healthSync} title="A faster first health sync" dark />
      </div>
      <div className="kv-extra" style={{ display: "contents" }}>
      <LanesDemo />
      </div>
    </Fold>
  );
}
