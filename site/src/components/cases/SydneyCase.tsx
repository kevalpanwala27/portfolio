import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { SydneyDemo } from "@/components/cases/SydneyDemo";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { Fold } from "@/components/phone/Fold";
import { fsClamp } from "@/lib/type";

export function SydneyCase() {
  return (
    <Fold as="article" more="Try the demo" less="Hide the demo" id="case-sydney" style={{ background: "#FFFFFF", borderRadius: 48, padding: "clamp(18px,2.2cqi,28px)", boxShadow: "0 8px 0 #E7DCC3,0 30px 40px rgba(var(--kv-ink-rgb),0.08)", display: "flex", flexWrap: "wrap", alignItems: "center", alignContent: "space-between", gap: "20px 32px" }}>
      <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: "#FF7EB0", boxShadow: "0 4px 0 #D24A80", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{caseApps["sydney-missing-day"].icon}</Icon>
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--kv-muted)" }}>Lost Day · Flutter</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(48, "5cqi", 72), lineHeight: 0.86, letterSpacing: "-0.05em", color: "#D6336C" }}>4 Oct</div>
        <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "2.8cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>The day that disappeared in Sydney</h3>
        <p style={{ margin: 0, fontSize: 17, lineHeight: "25px", color: "var(--kv-text)" }}>The app stepped back one day by subtracting 24 hours, and that day was 23 hours long. Fixed in 5 places, 1 day after the clock change.</p>
        <StoryLink href={caseStudyPages.sydney} title="The day that disappeared in Sydney" />
      </div>
      <div className="kv-extra" style={{ display: "contents" }}>
        <SydneyDemo />
      </div>
    </Fold>
  );
}
