import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { FactRow } from "@/components/ui/FactRow";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function CrashCase() {
  return (
    <Fold as="article" more="What happened and the fix" less="Hide the details" id="case-crash" style={{ background: "#FFFFFF", borderRadius: 44, padding: "10px 10px 22px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ background: "#FF6B57", borderRadius: "36px 36px 22px 22px", padding: "20px 20px 22px", boxShadow: "0 5px 0 #C63E2C", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Icon size={26} stroke="var(--kv-ink)" strokeWidth={2.4}>{caseApps["heart-rate-crash"].icon}</Icon>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Crash Log · Kotlin</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(40, "3.5cqi", 50), lineHeight: 0.92, letterSpacing: "-0.05em" }}>1.3M samples</div>
        <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(23), lineHeight: lh(23, 27), letterSpacing: "-0.02em" }}>The smartwatch that crashed the app</h3>
      </div>
      <div className="kv-extra" style={{ display: "contents" }}>
      <div style={{ margin: "0 8px", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 20, padding: "12px 16px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "22px" }}>
        <div>&gt; app launch</div>
        <div>&gt; read 30 days of heart rate</div>
        <div>&gt; 1.3 million samples, one message</div>
        <div style={{ color: "#FF9C8C" }}>&gt; crash, about 15 s in</div>
      </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", padding: "0 12px", fontSize: 15, lineHeight: "22px" }}>
        <div className="kv-extra" style={{ display: "contents" }}>
        <FactRow label="What" labelWidth={54} compact>For people whose watch records heart rate every few seconds, the Android app crashed about 15 s after every launch.</FactRow>
        <FactRow label="Cause" labelWidth={54} compact>The app pulled 30 days of raw readings into memory in one message. That can be 1.3 million samples.</FactRow>
        <FactRow label="Fix" labelWidth={54} compact strong>Summarise the readings per day in Kotlin. About 30 day rows cross to the app, not 1.3 million samples.</FactRow>
        <FactRow label="Proof" labelWidth={54} compact>Peak memory fell to between 49 and 164 MB. All 6 vitals matched an independent calculation.</FactRow>
        <div style={{ paddingTop: 8, borderTop: "1px solid #E7DCC3", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>Note: tested on Android 16 and 17 emulators with generated data.</div>
        </div>
        <StoryLink href={caseStudyPages.heartRate} title="The smartwatch that crashed the app" />
      </div>
    </Fold>
  );
}
