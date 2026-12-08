import { AppLibrary } from "@/components/nutriscan/AppLibrary";
import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { commitTotal } from "@/content/live";
import { commitSplit, waterTapSteps } from "@/content/nutriscan";
import { formatCount } from "@/lib/chart";
import type { LiveData } from "@/lib/live";
import { fs, fsClamp, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

export function NutriScan({ live }: { live: LiveData }) {
  return (
    <Chapter id="nutriscan" background="var(--kv-deep)" color="#FFF6E6" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#B79CFF" shade="#7F5FD6"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M4 8V5a1 1 0 0 1 1-1h3" /><path d="M16 4h3a1 1 0 0 1 1 1v3" /><path d="M20 16v3a1 1 0 0 1-1 1h-3" /><path d="M8 20H5a1 1 0 0 1-1-1v-3" /><circle cx="12" cy="12" r="3.5" /></Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">App open · the main chapter · Dec 2025 to now</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(60, "10cqi", 144), lineHeight: 0.88, letterSpacing: "-0.045em" }}>NutriScan</h2>
        <p style={{ margin: 0, maxWidth: 760, fontSize: "clamp(19px,1.9cqi,25px)", lineHeight: 1.4 }}>NutriScan reads a photo of your meal and tells you what is in it. I joined in December 2025. <span style={{ color: "#FFD23F", fontWeight: 700 }}>I work on all four layers, usually on the same feature.</span></p>
      </div>
      <div style={{ background: "#FFF6E6", color: "var(--kv-ink)", borderRadius: 52, boxShadow: "0 12px 0 var(--kv-ink),0 50px 70px rgba(var(--kv-glow-deep-rgb),0.5)", padding: "clamp(14px,2.6cqi,36px)", display: "flex", flexDirection: "column", gap: 32 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "0 6px" }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(20), letterSpacing: "-0.02em" }}>NutriScan</span>
          <span aria-hidden="true" style={{ flex: "0 0 72px", height: 8, borderRadius: 4, background: "var(--kv-ink)" }} />
          <span style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono)", fontSize: 14, color: "var(--kv-muted)" }}>
            <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 4, background: "#1BA277", animation: "kvpulse 1.6s ease-in-out infinite" }} />
            <span>{live.version}</span>
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "24px 52px", padding: "0 6px" }}>
          <div style={{ flex: "0 1 auto", minWidth: 0 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(92, "13cqi", 184), lineHeight: 0.84, letterSpacing: "-0.05em", color: "var(--kv-primary)" }}>{formatCount(commitTotal)}</div>
            <div style={{ fontWeight: 800, fontSize: fs(20), lineHeight: lh(20, 26), marginTop: 12 }}>commits, across 7 repositories</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)", marginTop: 4 }}>6 Dec 2025 to 3 Dec 2026. Counted from git: pushed branches, merges left out. The code is private, so only counts are shown.</div>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12, paddingBottom: 4 }}>
            <Eyebrow as="div" color="var(--kv-muted)">Storage · where the commits went</Eyebrow>
            <div role="img" aria-label="Stacked bar of commits by repository: app 948, server 82, chat API 48, cron 14, gallery 6, docs 6, workers 1." style={{ display: "flex", gap: 3, height: 56 }}>
              {commitSplit.map((part) => (
                <div key={part.name} style={{ flexGrow: part.commits, flexShrink: 1, flexBasis: 0, minWidth: 9, background: part.color, borderRadius: "10px 10px 6px 6px" }} />
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px", fontSize: 16, lineHeight: "22px" }}>
              {commitSplit.map((part) => (
                <span key={part.name} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: "6px 6px 3px 3px", background: part.color }} />
                  <span style={{ fontWeight: 700 }}>{part.name}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 15 }}>{part.commits}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ margin: 0, padding: "0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Four layers. Four apps on one home screen.</h3>
          <Swipe style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(228px,100%),1fr))", gap: 16 }}>
            <div style={{ background: "#FFFFFF", borderRadius: 36, padding: "8px 8px 20px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "#B8E04A", borderRadius: "30px 30px 18px 18px", padding: "16px 16px 18px", boxShadow: "0 5px 0 #86AB1F", display: "flex", flexDirection: "column", gap: 12 }}>
                <Icon size={32} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="6" y="3" width="12" height="18" rx="3" /><path d="M10.500 17.500h3" /></Icon>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px" }}>Flutter</div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 32), letterSpacing: "-0.03em" }}>The app</div>
                </div>
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: "0 12px", display: "flex", flexDirection: "column", gap: 10, fontSize: 16, lineHeight: "22px", fontWeight: 600 }}>
                <li>Intermittent Fasting</li>
                <li>Cancel flow and paywall</li>
                <li>Vacation Mode and Home 2.0</li>
                <li>A faster first health sync</li>
                <li>Onboarding v2 and Progress, co-built</li>
              </ul>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 36, padding: "8px 8px 20px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "#5CC8FF", borderRadius: "30px 30px 18px 18px", padding: "16px 16px 18px", boxShadow: "0 5px 0 #2291CC", display: "flex", flexDirection: "column", gap: 12 }}>
                <Icon size={32} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="16" height="7" rx="2" /></Icon>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px" }}>Swift and Kotlin</div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 32), letterSpacing: "-0.03em" }}>The native code</div>
                </div>
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: "0 12px", display: "flex", flexDirection: "column", gap: 10, fontSize: 16, lineHeight: "22px", fontWeight: 600 }}>
                <li>5 of the 6 live home-screen widgets, plus a water widget in testing</li>
                <li>Fasting Live Activity, and its Android foreground service</li>
                <li>Per-day health summaries in Kotlin and Swift</li>
                <li>52% of the app's live Kotlin</li>
                <li>A launch-crash fix on a teammate's Apple Watch app</li>
              </ul>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 36, padding: "8px 8px 20px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "#FFD23F", borderRadius: "30px 30px 18px 18px", padding: "16px 16px 18px", boxShadow: "0 5px 0 #D19F0A", display: "flex", flexDirection: "column", gap: 12 }}>
                <Icon size={32} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="4" y="4" width="16" height="7" rx="2.5" /><rect x="4" y="13" width="16" height="7" rx="2.5" /><path d="M8 7.500v.1" /><path d="M8 16.500v.1" /></Icon>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px" }}>FastAPI and Postgres</div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 32), letterSpacing: "-0.03em" }}>The backend</div>
                </div>
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: "0 12px", display: "flex", flexDirection: "column", gap: 10, fontSize: 16, lineHeight: "22px", fontWeight: 600 }}>
                <li>Discovery engine in SQL, with its tests</li>
                <li>Server side of the image move to Cloudflare R2</li>
                <li>Backend for the cancel screen, in one database call</li>
                <li>Fasting notifications that respect each user's time zone</li>
                <li>First version of meal-scan cancellation</li>
              </ul>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 36, padding: "8px 8px 20px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "#B79CFF", borderRadius: "30px 30px 18px 18px", padding: "16px 16px 18px", boxShadow: "0 5px 0 #7F5FD6", display: "flex", flexDirection: "column", gap: 12 }}>
                <Icon size={32} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" /><path d="M8.500 11h.1" /><path d="M12 11h.1" /><path d="M15.500 11h.1" /></Icon>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px" }}>LLM agents</div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 32), letterSpacing: "-0.03em" }}>The AI</div>
                </div>
              </div>
              <ul style={{ listStyle: "none", margin: 0, padding: "0 12px", display: "flex", flexDirection: "column", gap: 10, fontSize: 16, lineHeight: "22px", fontWeight: 600 }}>
                <li>Chat history with sessions, background answers, weekly limit</li>
                <li>A faster model endpoint and fewer database round trips</li>
                <li>Chat API trusts only the signed-in user's token, with tests</li>
                <li>Voice assistant: 12 of its 51 app tools, fixes for dropped calls</li>
                <li>A live test of generated diet plans, and prompt rules for real-food checks and three new goals</li>
              </ul>
            </div>
          </Swipe>
        </div>
        <div style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 40, padding: "clamp(18px,3cqi,36px)", display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "6px 24px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 14px" }}>
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(30, "3.8cqi", 50), lineHeight: 1, letterSpacing: "-0.03em" }}>One tap, four layers</h3>
              <span style={{ background: "#FFD23F", color: "var(--kv-ink)", borderRadius: "14px 14px 9px 9px", padding: "4px 12px", fontSize: 14, lineHeight: "20px", fontWeight: 700 }}>in testing</span>
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px", color: "var(--kv-soft)" }}>6 notifications from the water widget</span>
          </div>
          <Swipe as="ol" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 14 }}>
            {waterTapSteps.map((step, i) => (
              <li key={step.name} style={{ background: "var(--kv-panel-2)", borderRadius: "26px 26px 16px 16px", padding: "14px 16px 16px", display: "flex", alignItems: "flex-start", gap: 14 }}>
                <span style={{ flex: "0 0 44px", height: 44, borderRadius: "22px 22px 14px 14px", background: step.color, color: "var(--kv-ink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(22) }}>{i + 1}</span>
                <span style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
                  <span style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(23), lineHeight: lh(23, 28), letterSpacing: "-0.02em" }}>{step.name}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: step.color }}>{step.tag}</span>
                  </span>
                  <span style={{ fontSize: 15, lineHeight: "21px", color: "var(--kv-pale)" }}>{step.line}</span>
                </span>
              </li>
            ))}
          </Swipe>
        </div>
        <AppLibrary />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ margin: 0, padding: "0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Beyond features</h3>
          <Swipe className="kv-swipe-rows">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <div style={{ flex: "1.5 1 380px", minWidth: 0, boxSizing: "border-box", background: "#FFD23F", borderRadius: 40, padding: "26px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
              <Eyebrow as="div">Lint</Eyebrow>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(72, "9cqi", 120), lineHeight: 0.88, letterSpacing: "-0.05em" }}>1,209</div>
              <div style={{ fontWeight: 800, fontSize: fs(20), lineHeight: lh(20, 26) }}>lint problems the auto-fixer could not handle</div>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 12px", fontSize: 16, lineHeight: "22px" }}>
                <span style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: "18px 18px 11px 11px", padding: "6px 14px", fontWeight: 700 }}>plus 4,919 fixed automatically</span>
                <span>with a check that blocks new ones</span>
              </div>
            </div>
            <div style={{ flex: "1 1 290px", minWidth: 0, boxSizing: "border-box", background: "#FF6B57", borderRadius: 40, padding: "26px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
              <Eyebrow as="div">Analytics audit</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontWeight: 700, fontSize: fs(20) }}>about</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(64, "7.4cqi", 100), lineHeight: 0.9, letterSpacing: "-0.05em" }}>2.6M</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 19, lineHeight: "25px" }}>redundant analytics events found per month</div>
              <div style={{ fontSize: 14, lineHeight: "20px" }}>Note: estimate from the audit before the fix.</div>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <div style={{ flex: "1.5 1 380px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 40, padding: "26px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
              <Eyebrow as="div" color="var(--kv-soft)">Chat assistant · round trips per database read</Eyebrow>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ flex: "0 0 132px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(44), lineHeight: lh(44, 48), letterSpacing: "-0.04em" }}>5</span>
                  <span aria-hidden="true" style={{ flex: "1 1 0", height: 30, borderRadius: "15px 15px 9px 9px", background: "#FF6B57" }} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ flex: "0 0 132px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(44), lineHeight: lh(44, 48), letterSpacing: "-0.04em", color: "#3DDBA5" }}>3</span>
                  <span aria-hidden="true" style={{ flex: "1 1 0", display: "flex" }}><span style={{ width: "60%", minWidth: 12, height: 30, borderRadius: 6, background: "#3DDBA5" }} /></span>
                </div>
              </div>
              <div style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>On the server, before and after. The read-only check that ships is 2 of the 3.</div>
            </div>
            <div style={{ flex: "1 1 290px", minWidth: 0, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 40, padding: "26px 28px", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(32), lineHeight: lh(32, 34), letterSpacing: "-0.03em" }}>Every release</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 700, fontSize: 16 }}>
                <span style={{ background: "#FFF6E6", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>crash triage</span>
                <span style={{ background: "#FFF6E6", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>store submission</span>
                <span style={{ background: "#FFF6E6", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>A/B tests</span>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>Also</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 700, fontSize: 16 }}>
                <span style={{ background: "#FF7EB0", borderRadius: "18px 18px 11px 11px", padding: "7px 13px" }}>Meta ad campaigns</span>
                <span style={{ background: "#FF7EB0", borderRadius: "18px 18px 11px 11px", padding: "7px 13px" }}>the daily reels</span>
              </div>
            </div>
          </div>
        </Swipe>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ margin: 0, padding: "0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Short stories</h3>
          <Swipe style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <div style={{ flex: "1 1 280px", minWidth: 0, boxSizing: "border-box", background: "#B79CFF", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Cancel screen</Eyebrow>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>2.2 s</div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>That is what one new database connection cost on our servers.</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>So the cancel screen loads from one database call, not several in parallel.</div>
            </div>
            <div style={{ flex: "1 1 280px", minWidth: 0, boxSizing: "border-box", background: "#5CC8FF", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Smoothness pass</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>83</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>files</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>An app-wide smoothness pass,</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>checked by hand on a real Android phone, 24 checks, before it shipped.</div>
            </div>
            <div style={{ flex: "1 1 280px", minWidth: 0, boxSizing: "border-box", background: "#FF7EB0", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Store rating prompt</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>34</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>tests</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>Covering every way the sheet can close.</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>It replaced a prompt that broke both stores' rules.</div>
            </div>
            <div style={{ flex: "1 1 280px", minWidth: 0, boxSizing: "border-box", background: "#B8E04A", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Subscription offers</Eyebrow>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>3 <span style={{ fontSize: "0.45em", letterSpacing: "-0.02em" }}>down to</span> 1</div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>Subscription offers were fetched 3 times on every app open.</div>
            </div>
            <div style={{ flex: "1 1 280px", minWidth: 0, boxSizing: "border-box", background: "#FF8A3D", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Copy a meal</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>5</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>days</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>Copy one meal to as many as five dates in one go.</div>
            </div>
            <div style={{ flex: "1 1 520px", minWidth: 0, boxSizing: "border-box", background: "#FFD23F", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Health Connect sync</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>4</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>causes</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>Meals synced with Health Connect kept vanishing.</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>Four separate causes, found in device logs and fixed.</div>
            </div>
            <div style={{ flex: "1 1 520px", minWidth: 0, boxSizing: "border-box", background: "#FF6B57", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">User reports</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>11</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>issues</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>Reported by German and French users.</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>Each one was traced to its cause before any fix.</div>
            </div>
          </Swipe>
        </div>
        <div style={{ background: "#3DDBA5", borderRadius: 40, padding: "24px 28px", boxShadow: "0 6px 0 #1BA277", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px 40px" }}>
          <div style={{ flex: "1 1 300px", minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 5, background: "var(--kv-ink)", animation: "kvpulse 1.6s ease-in-out infinite" }} />
              <span>Live</span>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(30, "3.6cqi", 46), lineHeight: 1.02, letterSpacing: "-0.03em" }}>NutriScan {live.version}</div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>released {live.releaseDate}</div>
          </div>
          <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(72, "8cqi", 104), lineHeight: 0.9, letterSpacing: "-0.05em" }}>4.6</span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontWeight: 800, fontSize: 18, lineHeight: "24px" }}>on the US App Store from 445 ratings, as of 4 Dec 2026</span>
              <span style={{ fontSize: 14, lineHeight: "20px" }}>Note: that is the app's rating, the work of the whole team.</span>
            </span>
          </div>
        </div>
        <p style={{ margin: 0, padding: "0 6px 6px", maxWidth: 820, fontSize: 15, lineHeight: "22px", color: "var(--kv-muted)" }}>I'm one of the core engineers. Over 40% of the app code written since I joined is mine, measured with git blame on the released code, tests and generated files left out. The meal-scan and diet-plan engines, the camera, the water tracking screens and the watch app's first version are my teammates' work.</p>
      </div>
    </Chapter>
  );
}
