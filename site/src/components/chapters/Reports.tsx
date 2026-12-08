import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { closedDocs, hardCases, mockScreens, replaySpeed, slowestReplay } from "@/content/reports";
import { percent, range } from "@/lib/chart";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";
import { Swipe } from "@/components/phone/Swipe";

export function Reports() {
  return (
    <Chapter id="reports" background="#FFF6E6" color="var(--kv-ink)" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#5CC8FF" shade="#2291CC"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M14 3v5h5" /><path d="M9 13h6" /><path d="M9 17h4" /></Icon></ChapterBadge>
          <Eyebrow color="var(--kv-muted)">Files · reports and tools I build with Claude</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.8cqi", 84), lineHeight: 0.95, letterSpacing: "-0.035em" }}>Reports and tools <span style={{ color: "var(--kv-primary)" }}>I build with Claude.</span></h2>
        <p style={{ margin: 0, maxWidth: 680, fontSize: 19, color: "var(--kv-text)" }}>When the team asks a question, I come back with a page they can open.</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "6px 20px", background: "#FFFFFF", borderRadius: "28px 28px 18px 18px", padding: "12px 22px", boxShadow: "0 6px 0 #E7DCC3" }}>
        <span style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 10px", fontWeight: 700, fontSize: 16, lineHeight: "24px" }}>
          <Icon size={22} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></Icon>
          <span>Files</span>
          <span aria-hidden="true" style={{ color: "var(--kv-muted)" }}>/</span>
          <span>Reports</span>
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>4 folders · 12 items</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 14 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 20px", padding: "0 6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--kv-muted)" }}>
            <Icon size={20} stroke="var(--kv-muted)" strokeWidth={2.2}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></Icon>
            <span>Folder · business questions</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: "18px 18px 11px 11px", padding: "7px 14px 7px 11px", fontWeight: 700, fontSize: 15, lineHeight: "22px" }}>
            <Icon size={18} stroke="#FFD23F" strokeWidth={2.4}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Icon>
            <span>Numbers stay private. These three stay closed.</span>
          </div>
        </div>
        <Swipe style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(310px,100%),1fr))", gap: 24, alignItems: "stretch" }}>
          {closedDocs.map((doc) => (
            <div key={doc.title} style={{ background: "#FFFFFF", borderRadius: 44, padding: "26px 26px 22px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <span aria-hidden="true" style={{ flex: "0 0 64px", width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: doc.color, boxShadow: `0 5px 0 ${doc.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M14 3v5h5" /></Icon></span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)", textAlign: "right" }}>{doc.kind}</span>
              </div>
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 32), letterSpacing: "-0.03em" }}>{doc.title}</h3>
              <div style={{ fontSize: 17, lineHeight: "24px", fontWeight: 700 }}>{doc.line}</div>
              <div style={{ fontSize: 15, lineHeight: "22px", color: "var(--kv-text)" }}>{doc.built}</div>
              <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid #E7DCC3", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "6px 14px" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 7, border: "2px solid var(--kv-ink)", borderRadius: "16px 16px 10px 10px", padding: "3px 12px 3px 9px", fontWeight: 700, fontSize: 15, lineHeight: "24px" }}>
                  <Icon size={16} stroke="var(--kv-ink)" strokeWidth={2.6}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Icon>
                  <span>Closed</span>
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px", fontWeight: 500 }}>{doc.date}</span>
              </div>
            </div>
          ))}
        </Swipe>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 6px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--kv-muted)" }}>
          <Icon size={20} stroke="var(--kv-muted)" strokeWidth={2.2}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></Icon>
          <span>Folder · engineering studies</span>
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
        <Swipe style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 24, paddingTop: 8 }}>
          <div style={{ flex: "1 1 380px", minWidth: 0, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 44, padding: "26px 26px 28px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span aria-hidden="true" style={{ flex: "0 0 64px", width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#FF8A3D", boxShadow: "0 5px 0 #C85A12", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><circle cx="12" cy="13.5" r="7" /><path d="M12 10v3.5l2.3 1.8" /><path d="M9.5 3h5" /></Icon></span>
              <div style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
                <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 34), letterSpacing: "-0.03em" }}>Meal scan speed study</h3>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>engineering study · Nov 2026</span>
              </div>
            </div>
            <div style={{ fontSize: 17, lineHeight: "24px", fontWeight: 700 }}>Where every second of a scan goes, measured read-only in production.</div>
            <div style={{ marginTop: "auto", background: "#FFF6E6", borderRadius: 22, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontSize: 15, lineHeight: "22px" }}>Every claim is tagged as one of three.</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 700, fontSize: 16 }}>
                <span style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>code</span>
                <span style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>data</span>
                <span style={{ border: "2px dashed var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>unverified</span>
              </div>
            </div>
          </div>
          <div style={{ flex: "1 1 380px", minWidth: 0, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 44, padding: "26px 26px 28px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span aria-hidden="true" style={{ flex: "0 0 64px", width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#B79CFF", boxShadow: "0 5px 0 #7F5FD6", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><circle cx="6" cy="7" r="3" /><circle cx="18" cy="17" r="3" /><path d="M9 7h6a3 3 0 0 1 3 3v4" /><path d="M15 17H9a3 3 0 0 1-3-3v-4" /></Icon>
              </span>
              <div style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
                <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 34), letterSpacing: "-0.03em" }}>State-machine audit</h3>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>engineering study · Nov 2026</span>
              </div>
            </div>
            <div style={{ fontSize: 17, lineHeight: "24px", fontWeight: 700 }}>Every feature that moves through states, reviewed.</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(60), lineHeight: 0.9, letterSpacing: "-0.05em", color: "var(--kv-primary)" }}>11</span>
              <span style={{ fontWeight: 800, fontSize: 19, lineHeight: "24px" }}>agents with one area each, then a lead pass on every serious finding</span>
            </div>
            <div role="img" aria-label="11 blocks, one per agent, followed by one wider block for the lead pass." style={{ display: "flex", gap: 4 }}>
              {range(11).map((i) => (
                <span key={i} style={{ flex: "1 1 0", height: 28, borderRadius: "7px 7px 4px 4px", background: "var(--kv-mid)" }} />
              ))}
              <span style={{ flex: "0 0 96px", height: 28, borderRadius: "7px 7px 4px 4px", background: "var(--kv-ink)", color: "#FFF6E6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 14 }}>lead pass</span>
            </div>
            <div style={{ marginTop: "auto", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>My manager asked for it.</div>
          </div>
        </Swipe>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 6px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--kv-muted)" }}>
          <Icon size={20} stroke="var(--kv-muted)" strokeWidth={2.2}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></Icon>
          <span>Folder · design before code</span>
        </div>
        <h3 style={{ margin: 0, padding: "0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>I draw the screen before it is built, <span style={{ color: "var(--kv-primary)" }}>from the app's real components.</span></h3>
        <Swipe className="kv-swipe-small" style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          {mockScreens.map((screen, i) => (
            <div key={screen.name} style={{ flex: "1 1 190px", minWidth: 0, boxSizing: "border-box", background: screen.color, borderRadius: 36, padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
              <span aria-hidden="true" style={{ width: 46, height: 68, boxSizing: "border-box", border: "3px solid var(--kv-ink)", borderRadius: 13, background: "#FFF6E6", display: "flex", justifyContent: "center", paddingTop: 5 }}><span style={{ width: 14, height: 4, borderRadius: 2, background: "var(--kv-ink)" }} /></span>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px" }}>screen {i + 1} of {mockScreens.length}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 27), letterSpacing: "-0.02em" }}>{screen.name}</div>
              </div>
            </div>
          ))}
        </Swipe>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 6px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--kv-muted)" }}>
          <Icon size={20} stroke="var(--kv-muted)" strokeWidth={2.2}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></Icon>
          <span>Folder · content tooling</span>
        </div>
        <div style={{ background: "#FF7EB0", borderRadius: 48, padding: "clamp(22px,3.4cqi,44px)", boxShadow: "0 8px 0 #D24A80", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "26px 52px" }}>
          <div style={{ flex: "1 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            <Eyebrow as="div">Reels pipeline · Python</Eyebrow>
            <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3.4cqi", 44), lineHeight: 1.02, letterSpacing: "-0.03em" }}>Python tools render each reel.</h3>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 17, lineHeight: "24px", fontWeight: 600 }}>
              <li style={{ background: "#FFF6E6", borderRadius: "24px 24px 16px 16px", padding: "12px 18px" }}>Text goes where the shot is calm.</li>
              <li style={{ background: "#FFF6E6", borderRadius: "24px 24px 16px 16px", padding: "12px 18px" }}>Cuts land on the beat.</li>
              <li style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: "24px 24px 16px 16px", padding: "12px 18px" }}>No clip was used twice in those 500.</li>
            </ul>
          </div>
          <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "6px 14px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(96, "11cqi", 160), lineHeight: 0.8, letterSpacing: "-0.06em" }}>500</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(28), letterSpacing: "-0.02em" }}>reels rendered in 25 batches</span>
            </div>
            <div role="img" aria-label="25 blocks, one per batch." style={{ display: "flex", gap: 4 }}>
              {range(25).map((i) => (
                <span key={i} style={{ flex: "1 1 0", height: 30, borderRadius: "7px 7px 4px 4px", background: "var(--kv-ink)" }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
