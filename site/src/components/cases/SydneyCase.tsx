import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { SydneyDemo } from "@/components/cases/SydneyDemo";
import { FactRow } from "@/components/ui/FactRow";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fsClamp } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function SydneyCase() {
  return (
    <Fold as="article" more="What happened and the fix" less="Hide the details" id="case-sydney" style={{ background: "#FFFFFF", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: "0 8px 0 #E7DCC3,0 30px 40px rgba(var(--kv-ink-rgb),0.08)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 48px" }}>
      <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: "#FF7EB0", boxShadow: "0 4px 0 #D24A80", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{caseApps["sydney-missing-day"].icon}</Icon>
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--kv-muted)" }}>Lost Day · Flutter</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(72, "9cqi", 128), lineHeight: 0.86, letterSpacing: "-0.05em", color: "#D6336C" }}>4 Oct</div>
        <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "2.8cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>The day that disappeared in Sydney</h3>
        <div className="kv-extra" style={{ display: "flex", flexDirection: "column", fontSize: 16, lineHeight: "24px" }}>
          <FactRow label="What" labelWidth={62}>After clocks went forward in Sydney on 4 Oct 2026, that day could not be opened in the app, and every older day showed the day before. Brisbane, with no daylight saving, was fine.</FactRow>
          <FactRow label="Cause" labelWidth={62}>The app stepped back one day by subtracting 24 hours. That day was 23 hours long. Midnight on 5 Oct minus 24 hours is 11 PM on 3 Oct.</FactRow>
          <FactRow label="Fix" labelWidth={62} strong>Step by calendar date, not by hours. Fixed in 5 places, 1 day after the clock change.</FactRow>
          <FactRow label="Proof" labelWidth={62}>Checked on a real Android phone set to Sydney time. A test now covers 3 clock-change dates.</FactRow>
        </div>
        <StoryLink href={caseStudyPages.sydney} title="The day that disappeared in Sydney" />
      </div>
      <SydneyDemo />
    </Fold>
  );
}
