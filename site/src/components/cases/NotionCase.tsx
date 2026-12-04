import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { FactRow } from "@/components/ui/FactRow";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function NotionCase() {
  return (
    <Fold as="article" more="What happened and the fix" less="Hide the details" id="case-notion" style={{ background: "#FFFFFF", borderRadius: 44, padding: "10px 10px 22px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ background: "#FFD23F", borderRadius: "36px 36px 22px 22px", padding: "20px 20px 22px", boxShadow: "0 5px 0 #D19F0A", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Icon size={26} stroke="var(--kv-ink)" strokeWidth={2.4}>{caseApps["notion-slowdown"].icon}</Icon>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Slow Call · Python</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(40, "3.5cqi", 50), lineHeight: 0.92, letterSpacing: "-0.05em" }}>5 calls</div>
        <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(23), lineHeight: lh(23, 27), letterSpacing: "-0.02em" }}>When Notion slowed down, so did we</h3>
      </div>
      <div className="kv-extra" style={{ display: "contents" }}>
      <div aria-hidden="true" style={{ margin: "0 8px", background: "#FFF6E6", borderRadius: 20, padding: "12px 14px", display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ flex: "1.6 1 0", height: 34, borderRadius: "17px 17px 10px 10px", background: "var(--kv-ink)" }} />
        <span style={{ flex: "1 1 0", height: 34, borderRadius: "17px 17px 10px 10px", background: "#E7DCC3" }} />
        <span style={{ flex: "1 1 0", height: 34, borderRadius: "17px 17px 10px 10px", background: "#E7DCC3" }} />
        <span style={{ flex: "1 1 0", height: 34, borderRadius: "17px 17px 10px 10px", background: "#E7DCC3" }} />
        <span style={{ flex: "1 1 0", height: 34, borderRadius: "17px 17px 10px 10px", background: "#E7DCC3" }} />
      </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", padding: "0 12px", fontSize: 15, lineHeight: "22px" }}>
        <div className="kv-extra" style={{ display: "contents" }}>
        <FactRow label="What" labelWidth={54} compact>On 1 Oct 2026 Notion's API slowed down. Feedback replies, which read from Notion, hung. Features that have nothing to do with Notion timed out on the same server: food search and location lookup.</FactRow>
        <FactRow label="Cause" labelWidth={54} compact>A blocking call inside async code. While it waited for Notion, up to 60 s, the server could not serve anyone else.</FactRow>
        <FactRow label="Fix" labelWidth={54} compact strong>Moved all 5 Notion calls to their own pool of 3 worker threads. 26 lines.</FactRow>
        <FactRow label="Proof" labelWidth={54} compact>Slow requests in the morning burst fell from between 64 and 108 to 35. <span style={{ fontSize: 14, color: "var(--kv-muted)" }}>Note: measured with a second change of mine live at the same time, so the number belongs to both.</span></FactRow>
        <FactRow label="Honest" labelWidth={54} compact>That second change, a fix to the location lookup, treated a symptom. I reverted it the next day and moved two more blocking endpoints off the main loop.</FactRow>
        </div>
        <StoryLink href={caseStudyPages.notion} title="When Notion slowed down, so did we" />
      </div>
    </Fold>
  );
}
