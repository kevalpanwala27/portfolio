import { PermissionsPanel } from "@/components/ai/PermissionsPanel";
import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { range } from "@/lib/chart";
import { fs, fsClamp, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

export function WorkingWithAi() {
  return (
    <Chapter id="ai" background="var(--kv-ink)" color="#FFF6E6" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#FF6B57" shade="#C63E2C"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6L12 3z" /><path d="M9 12l2.2 2.2L15 10" /></Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">Settings · Permissions · how I work with AI</Eyebrow>
        </div>
        <h2 style={{ margin: 0, maxWidth: 1040, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "6.8cqi", 100), lineHeight: 0.93, letterSpacing: "-0.04em", textWrap: "balance" }}>Agents can read production. <span style={{ color: "#FF6B57" }}>Guard scripts refuse their writes.</span></h2>
        <p style={{ margin: 0, maxWidth: 640, fontSize: "clamp(19px,1.9cqi,24px)", lineHeight: 1.4, color: "var(--kv-pale)" }}>I build with AI coding agents every day, so I built brakes for them.</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 24 }}>
        <PermissionsPanel />
        <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ flex: "1 1 auto", background: "#FFD23F", color: "var(--kv-ink)", borderRadius: 44, padding: "22px 28px 26px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 24px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(128, "15cqi", 208), lineHeight: 0.82, letterSpacing: "-0.06em" }}>2</span>
            <span style={{ flex: "1 1 180px", minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 32), letterSpacing: "-0.03em" }}>guard scripts</span>
              <span style={{ fontSize: 17, lineHeight: "24px", fontWeight: 600 }}>run before an agent's tool call. Reads pass. Writes are refused.</span>
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
            <div style={{ flex: "1.2 1 170px", minWidth: 0, boxSizing: "border-box", background: "#FF6B57", color: "var(--kv-ink)", borderRadius: 40, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(64, "7cqi", 92), lineHeight: 0.88, letterSpacing: "-0.05em" }}>306</span>
              <span style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>One of them blocks all 306 write operations of our analytics connector. Both refuse anything they do not recognise.</span>
            </div>
            <div style={{ flex: "1 1 140px", minWidth: 0, boxSizing: "border-box", background: "#FFF6E6", color: "var(--kv-ink)", borderRadius: 40, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(64, "7cqi", 92), lineHeight: 0.88, letterSpacing: "-0.05em" }}>51</span>
              <span style={{ fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>test cases keep the command guard honest</span>
            </div>
          </div>
          <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Note: the guards check each command before it runs. They do not replace read-only credentials.</div>
        </div>
      </div>
      <div style={{ background: "#B79CFF", color: "var(--kv-ink)", borderRadius: 48, padding: "clamp(22px,3.4cqi,44px)", boxShadow: "0 8px 0 #7F5FD6", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "26px 52px" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          <Eyebrow as="div">The lesson</Eyebrow>
          <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4.6cqi", 64), lineHeight: 0.96, letterSpacing: "-0.04em" }}>42 tests passed. Then 17 of 17 writes got through.</h3>
        </div>
        <ol style={{ flex: "1 1 380px", minWidth: 0, listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 17, lineHeight: "24px", fontWeight: 600 }}>
          <li style={{ background: "#FFF6E6", borderRadius: "24px 24px 16px 16px", padding: "14px 18px" }}>The first version passed all 42 of its hand-written test cases.</li>
          <li style={{ background: "#FFF6E6", borderRadius: "24px 24px 16px 16px", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
            <span>Then I asked the agent to check it once more. Its attack suite got 17 of 17 writes through.</span>
            <span role="img" aria-label="17 squares, one for each write that got through." style={{ display: "flex", gap: 4 }}>
              {range(17).map((i) => (
                <span key={i} style={{ flex: "1 1 0", height: 20, borderRadius: "5px 5px 3px 3px", background: "#FF6B57" }} />
              ))}
            </span>
          </li>
          <li style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: "24px 24px 16px 16px", padding: "14px 18px" }}>It never stripped quotes, so a wrapped command slipped past. I fixed that and made it open scripts, Makefiles and npm scripts too.</li>
        </ol>
      </div>
      <Swipe style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
        <div style={{ flex: "1.3 1 340px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-panel)", borderRadius: 40, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(72, "8cqi", 104), lineHeight: 0.88, letterSpacing: "-0.05em", color: "#3DDBA5" }}>41</span>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(28), letterSpacing: "-0.02em" }}>session notes</span>
          </div>
          <div style={{ fontSize: 17, lineHeight: "24px" }}>saved between 1 Sep and 30 Oct 2026, 17 of them handoff notes, so the next session starts where the last one stopped.</div>
          <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Note: the notes are written by the agent during my sessions. I review and keep them.</div>
        </div>
        <div style={{ flex: "1 1 300px", minWidth: 0, boxSizing: "border-box", background: "#5CC8FF", color: "var(--kv-ink)", borderRadius: 40, padding: "24px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
          <Eyebrow as="div">On my own project, untold</Eyebrow>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 28px" }}>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(68), lineHeight: 0.9, letterSpacing: "-0.05em" }}>6</span>
              <span style={{ fontWeight: 700, fontSize: 16, lineHeight: "22px" }}>project agents</span>
            </span>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(68), lineHeight: 0.9, letterSpacing: "-0.05em" }}>4</span>
              <span style={{ fontWeight: 700, fontSize: 16, lineHeight: "22px" }}>commands</span>
            </span>
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(68), lineHeight: 0.9, letterSpacing: "-0.05em" }}>6</span>
              <span style={{ fontWeight: 700, fontSize: 16, lineHeight: "22px" }}>skills</span>
            </span>
          </div>
        </div>
      </Swipe>
    </Chapter>
  );
}
