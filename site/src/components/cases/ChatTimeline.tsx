import { chatStages, stageColors } from "@/content/cases";
import { fs, lh } from "@/lib/type";

/**
 * The stage timeline of one slow NutriBites answer: a bar whose blocks follow the seconds, and a legend.
 * Shown on the AI chat case page. The home page keeps only the before and after bars.
 * On a narrow page the bar drops its fixed width, then the long label (see .kv-timeline in globals.css),
 * so it fits its tile without scrolling sideways. The legend carries every name and time.
 */
export function ChatTimeline() {
  return (
    <div style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 34, padding: "22px clamp(16px,2.4cqi,28px) 24px", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "4px 16px" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 32), letterSpacing: "-0.02em" }}>One 54 s answer, stage by stage</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>trace timeline · widths follow the seconds</div>
      </div>
      <div style={{ overflowX: "auto" }}>
        <div role="img" aria-label="Timeline of one 54 second answer in nine stages: start 1.3 s, planner 1.5 s, query 1.2 s, model writes SQL 29 s, query 1.3 s, planner again 6.4 s, 3 queries and 4 fetches 6.2 s, answer 5 s, save 0.9 s. The model stage is the largest block." className="kv-timeline" style={{ display: "flex", gap: 3, height: 64 }}>
          {chatStages.map((stage, i) => (
            <div key={i} style={{ flexGrow: stage.seconds, flexShrink: 1, flexBasis: 0, minWidth: 20, overflow: "hidden", boxSizing: "border-box", padding: "0 2px", background: stageColors[stage.kind], color: "var(--kv-ink)", borderRadius: "10px 10px 6px 6px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" }}>
              {stage.seconds >= 20 ? (
                <>
                  <span className="kv-timeline-full">{`${i + 1} · ${stage.name} · ${stage.seconds} s`}</span>
                  <span className="kv-timeline-short">{i + 1}</span>
                </>
              ) : (
                i + 1
              )}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px", fontSize: 16, lineHeight: "22px" }}>
        {chatStages.map((stage, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: "6px 6px 3px 3px", background: stageColors[stage.kind] }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: "var(--kv-soft)" }}>{i + 1}</span>
            <span style={{ fontWeight: 700 }}>{stage.name}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 15 }}>{stage.seconds} s</span>
          </span>
        ))}
      </div>
      <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Note: stages rounded, from one trace of 53.9 s.</div>
    </div>
  );
}
