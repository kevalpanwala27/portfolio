import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { chatReads, slowestChatRead } from "@/content/cases";
import { caseStudyPages } from "@/content/links";
import { percent } from "@/lib/chart";
import { fs, fsClamp, lh } from "@/lib/type";

export function ChatCase() {
  return (
    <article id="case-chat" style={{ background: "#FFFFFF", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: "0 8px 0 #E7DCC3,0 30px 40px rgba(var(--kv-ink-rgb),0.08)", display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 48px" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: "#B79CFF", boxShadow: "0 4px 0 #7F5FD6", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{caseApps["ai-chat-latency"].icon}</Icon></span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--kv-muted)" }}>Slow Answer · FastAPI, Postgres, LLM agents</span>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "4.8cqi", 68), lineHeight: 0.9, letterSpacing: "-0.05em", color: "var(--kv-primary)" }}>5 round trips to 3</div>
          <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "2.8cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Why the AI chat took a minute to answer</h3>
          <p style={{ margin: 0, fontSize: 17, lineHeight: "25px", color: "var(--kv-text)" }}>On our test server, two AI chat answers took 54 s and 66 s. I timed every stage of one answer, made the faster model endpoint the default and cut each database read from five network round trips to three.</p>
          <StoryLink href={caseStudyPages.aiChat} title="Why the AI chat took a minute to answer" />
        </div>
        <div className="kv-phone-hide" style={{ flex: "1 1 380px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 34, padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
          {chatReads.map((read) => (
            <div key={read.name} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div" color="var(--kv-soft)">{read.name}</Eyebrow>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ flex: "0 0 124px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(38), lineHeight: lh(38, 42), letterSpacing: "-0.04em" }}>{read.before}</span>
                <span aria-hidden="true" style={{ flex: "1 1 0", minWidth: 0, display: "flex" }}><span style={{ width: percent(read.before, slowestChatRead), height: 28, borderRadius: "14px 14px 8px 8px", background: "#FF6B57" }} /></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ flex: "0 0 124px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(38), lineHeight: lh(38, 42), letterSpacing: "-0.04em", color: "#3DDBA5" }}>{read.after}</span>
                <span aria-hidden="true" style={{ flex: "1 1 0", minWidth: 0, display: "flex" }}><span style={{ width: percent(read.after, slowestChatRead), minWidth: 12, height: 28, borderRadius: 6, background: "#3DDBA5" }} /></span>
              </div>
            </div>
          ))}
          <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Before and after, drawn to one scale. Counted from the code. The server was not timed after the change.</div>
        </div>
      </div>
    </article>
  );
}
