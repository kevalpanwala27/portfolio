import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { GrowthCards } from "@/components/reports/GrowthCards";
import { hardCases, replaySpeed, slowestReplay } from "@/content/reports";
import { percent, range } from "@/lib/chart";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function Reports() {
  return (
    <Chapter id="reports" background="#FFF6E6" color="var(--kv-ink)" paddingTop={72} paddingBottom={80} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#5CC8FF" shade="#2291CC"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M14 3v5h5" /><path d="M9 13h6" /><path d="M9 17h4" /></Icon></ChapterBadge>
          <Eyebrow color="var(--kv-muted)">Files · tests, experiments and audits</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(38, "4.8cqi", 68), lineHeight: 0.98, letterSpacing: "-0.035em", textWrap: "balance" }}>I measure before it ships: <span style={{ color: "var(--kv-primary)" }}>1,800 replayed scan runs, three A/B tests and a tracking audit.</span></h2>
      </div>
      <Fold as="article" more="Show the test results" less="Hide the test results" style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 48, padding: "clamp(20px,3.2cqi,44px)", boxShadow: "0 8px 0 var(--kv-primary)", display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "24px 48px" }}>
          <div style={{ flex: "1.3 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            <Eyebrow as="div" color="#FFD23F">Before and after test · engineering study</Eyebrow>
            <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4.6cqi", 64), lineHeight: 0.96, letterSpacing: "-0.04em" }}>I tested one speed-up before it could ship.</h3>
            <p style={{ margin: 0, maxWidth: 600, fontSize: 18, lineHeight: "26px", color: "var(--kv-pale)" }}>300 stored scans replayed 3 times per version, plus the team's 51 hard cases, with every database write blocked.</p>
          </div>
          <div style={{ flex: "1 1 300px", minWidth: 0, display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 14px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(96, "11cqi", 160), lineHeight: 0.8, letterSpacing: "-0.06em", color: "#FFD23F" }}>1,800</span>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(28), letterSpacing: "-0.02em" }}>runs</span>
          </div>
        </div>
        <div className="kv-extra" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 20 }}>
          <div style={{ flex: "1 1 340px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-panel)", borderRadius: 34, padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "4px 16px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 32), letterSpacing: "-0.02em" }}>It was faster.</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>median scan time, estimated · one scale</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {replaySpeed.map((run) => (
                <div key={run.name} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(44), lineHeight: lh(44, 48), letterSpacing: "-0.04em", color: run.labelColor }}>{run.seconds.toFixed(1)} s</span>
                    <span style={{ fontWeight: 700, fontSize: 15, lineHeight: "20px" }}>{run.name}</span>
                  </div>
                  <div aria-hidden="true" style={{ display: "flex" }}><span style={{ width: percent(run.seconds, slowestReplay), height: 30, borderRadius: "15px 15px 9px 9px", background: run.color }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: "1.5 1 440px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-panel)", borderRadius: 34, padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "4px 16px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(28), lineHeight: lh(28, 32), letterSpacing: "-0.02em" }}>But hard cases passing fell.</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>51 hard cases</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(34), lineHeight: lh(34, 38), letterSpacing: "-0.03em" }}>46 of 51</span>
                <span style={{ fontWeight: 700, fontSize: 15, lineHeight: "20px" }}>Before</span>
              </div>
              <div role="img" aria-label="51 dots for the old version: 46 passing, 5 failing." style={{ display: "flex", alignItems: "center", gap: 2, height: 16 }}>
                {range(hardCases.total).map((i) => (
                  <span key={i} style={{ flex: "1 1 0", maxWidth: 16, height: i < hardCases.passedBefore ? 16 : 6, borderRadius: 8, background: i < hardCases.passedBefore ? "#3DDBA5" : "#FF6B57" }} />
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 12px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(34), lineHeight: lh(34, 38), letterSpacing: "-0.03em", color: "#FF9C8C" }}>41 of 51</span>
                <span style={{ fontWeight: 700, fontSize: 15, lineHeight: "20px" }}>After</span>
              </div>
              <div role="img" aria-label="51 dots for the faster version: 41 passing, 10 failing." style={{ display: "flex", alignItems: "center", gap: 2, height: 16 }}>
                {range(hardCases.total).map((i) => (
                  <span key={i} style={{ flex: "1 1 0", maxWidth: 16, height: i < hardCases.passedAfter ? 16 : 6, borderRadius: 8, background: i < hardCases.passedAfter ? "#3DDBA5" : "#FF6B57" }} />
                ))}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 20px", fontSize: 14, lineHeight: "20px", fontWeight: 600 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span aria-hidden="true" style={{ width: 14, height: 14, borderRadius: 7, background: "#3DDBA5" }} />
                <span>passing</span>
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span aria-hidden="true" style={{ width: 14, height: 6, borderRadius: 3, background: "#FF6B57" }} />
                <span>failing</span>
              </span>
              <span style={{ fontWeight: 400, color: "var(--kv-soft)" }}>The dots are a tally: how many passed, not which ones.</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--kv-shade)", paddingTop: 24, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "6.4cqi", 92), lineHeight: 0.92, letterSpacing: "-0.045em", color: "#FF6B57" }}>It did not ship.</div>
          <div style={{ flex: "1 1 300px", minWidth: 0, fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>Note: my tech lead set the goal, wrote the 51 hard cases and made the final call. I built the replay test and the page.</div>
        </div>
      </Fold>
      <GrowthCards />
      <p style={{ margin: 0, padding: "0 6px", fontSize: 15, lineHeight: "22px", color: "var(--kv-muted)" }}>Also in this folder, closed because the numbers are private: a revenue dashboard, an ads review and a daily business snapshot.</p>
    </Chapter>
  );
}
