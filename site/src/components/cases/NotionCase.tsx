import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fs, fsClamp, lh } from "@/lib/type";

export function NotionCase() {
  return (
    <article id="case-notion" style={{ background: "#FFFFFF", borderRadius: 44, padding: "10px 10px 22px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ background: "#FFD23F", borderRadius: "36px 36px 22px 22px", padding: "20px 20px 22px", boxShadow: "0 5px 0 #D19F0A", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Icon size={26} stroke="var(--kv-ink)" strokeWidth={2.4}>{caseApps["notion-slowdown"].icon}</Icon>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Slow Call · Python</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(40, "3.5cqi", 50), lineHeight: 0.92, letterSpacing: "-0.05em" }}>5 calls</div>
        <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(23), lineHeight: lh(23, 27), letterSpacing: "-0.02em" }}>When Notion slowed down, so did we</h3>
      </div>
      <div style={{ display: "flex", flexDirection: "column", padding: "0 12px", fontSize: 15, lineHeight: "22px" }}>
        <p style={{ margin: 0, fontSize: 15, lineHeight: "22px", color: "var(--kv-text)" }}>A blocking call inside async code. While it waited for Notion, the server could not serve anyone else. I moved all 5 Notion calls to their own pool of 3 worker threads.</p>
        <StoryLink href={caseStudyPages.notion} title="When Notion slowed down, so did we" />
      </div>
    </article>
  );
}
