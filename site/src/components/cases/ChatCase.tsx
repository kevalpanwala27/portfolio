import { caseApps } from "@/components/cases/caseApps";
import { ChatTimeline } from "@/components/cases/ChatTimeline";
import { StoryLink } from "@/components/cases/StoryLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FactRow } from "@/components/ui/FactRow";
import { Icon } from "@/components/ui/Icon";
import { chatReads, slowestChatRead } from "@/content/cases";
import { caseStudyPages } from "@/content/links";
import { percent } from "@/lib/chart";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function ChatCase() {
  return (
    <Fold as="article" more="What happened and the fix" less="Hide the details" id="case-chat" style={{ background: "#FFFFFF", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: "0 8px 0 #E7DCC3,0 30px 40px rgba(var(--kv-ink-rgb),0.08)", display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 48px" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: "#B79CFF", boxShadow: "0 4px 0 #7F5FD6", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{caseApps["ai-chat-latency"].icon}</Icon></span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--kv-muted)" }}>Slow Answer · FastAPI, Postgres, LLM agents</span>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "4.8cqi", 68), lineHeight: 0.9, letterSpacing: "-0.05em", color: "var(--kv-primary)" }}>5 round trips to 3</div>
          <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "2.8cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Why the AI chat took a minute to answer</h3>
          <div className="kv-extra" style={{ display: "flex", flexDirection: "column", fontSize: 16, lineHeight: "24px" }}>
            <FactRow label="What" labelWidth={78}>On our test server, two NutriBites answers took 54 s and 66 s.</FactRow>
            <FactRow label="Found" labelWidth={78}>I read the traces step by step, timing every stage of one answer.</FactRow>
          </div>
        </div>
        <div className="kv-extra" style={{ display: "contents" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 34, padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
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
      </div>
      <div className="kv-extra" style={{ display: "contents" }}>
      <ChatTimeline />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0 48px", fontSize: 16, lineHeight: "24px" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column" }}>
          <FactRow label="Cause 1" labelWidth={78}>The AI model's endpoint. Its three calls, two for planning and one that writes SQL, took 36.9 s of the 53.9 s. The same request took 2.2 to 3.7 s through one endpoint and 5.9 to 27.5 s through the other, 6 runs each.</FactRow>
          <FactRow label="Cause 2" labelWidth={78}>Database reads ran one after another: 3 queries and 4 fetches added 6.2 s.</FactRow>
          <FactRow label="Ruled out" labelWidth={78}>The model's "thinking" setting. I measured it and it made no difference.</FactRow>
          <FactRow label="Later" labelWidth={78}>Two weeks later I made the chat fall through to the existing backup model when the first model fails to start its answer.</FactRow>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column" }}>
          <FactRow label="Fix" labelWidth={78} strong>Use the faster model endpoint by default. Fetch what every heavy question needs once, at the start of the request. Fewer round trips per read. The planned-meal read became one SQL statement. Known questions skip the slow step where the model writes SQL.</FactRow>
          <FactRow label="Proof" labelWidth={78}>On the server each read made 5 round trips before and 3 after, with the read-only check that ships. On my machine a read then took 0.04 s, or 0.08 s with the check. <span style={{ fontSize: 14, color: "var(--kv-muted)" }}>Note: the server was not timed after the change.</span></FactRow>
          <FactRow label="Dates" labelWidth={78}>10 and 11 Sep 2026.</FactRow>
        </div>
      </div>
      </div>
      <StoryLink href={caseStudyPages.aiChat} title="Why the AI chat took a minute to answer" />
    </Fold>
  );
}
