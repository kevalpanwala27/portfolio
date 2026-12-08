import { AppLibrary } from "@/components/nutriscan/AppLibrary";
import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { commitTotal } from "@/content/live";
import { commitSplit } from "@/content/nutriscan";
import { formatCount } from "@/lib/chart";
import type { LiveData } from "@/lib/live";
import { fs, fsClamp, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

export function NutriScan({ live }: { live: LiveData }) {
  return (
    <Chapter id="nutriscan" background="var(--kv-deep)" color="#FFF6E6" paddingTop={72} paddingBottom={80} style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#B79CFF" shade="#7F5FD6"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M4 8V5a1 1 0 0 1 1-1h3" /><path d="M16 4h3a1 1 0 0 1 1 1v3" /><path d="M20 16v3a1 1 0 0 1-1 1h-3" /><path d="M8 20H5a1 1 0 0 1-1-1v-3" /><circle cx="12" cy="12" r="3.5" /></Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">App open · the main chapter · Dec 2025 to now</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.8cqi", 84), lineHeight: 0.95, letterSpacing: "-0.035em", textWrap: "balance" }}>One year on NutriScan: <span style={{ color: "#FFD23F" }}>1,100+ commits, 100+ releases.</span></h2>
        <p style={{ margin: 0, maxWidth: 820, fontSize: "clamp(19px,1.9cqi,25px)", lineHeight: 1.4 }}>A live AI nutrition app on iOS and Android, in 12 languages. <span style={{ color: "#FFD23F", fontWeight: 700 }}>Over 40% of the app code written since I joined is mine</span>, measured with git blame on the released code, tests and generated files left out.</p>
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
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)", marginTop: 4 }}>6 Dec 2025 to 3 Dec 2026, counted from git. The code is private, so only counts are shown.</div>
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
          <h3 style={{ margin: 0, padding: "0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>What I built in each of the four layers</h3>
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
                <li>5 of the 6 live Android home-screen widgets, and their iOS versions</li>
                <li>Fasting Live Activity, and its Android foreground service</li>
                <li>About half of the app&apos;s live Kotlin</li>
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
                <li>Backend for the cancel screen, in one database call</li>
                <li>Fasting notifications that respect each user&apos;s time zone</li>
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
                <li>A live test that generates diet plans for 48 profiles</li>
              </ul>
            </div>
          </Swipe>
        </div>
        <AppLibrary />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ margin: 0, padding: "0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "3cqi", 38), lineHeight: 1.05, letterSpacing: "-0.03em" }}>Audits, tests and clean-up</h3>
          <Swipe style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <div style={{ flex: "1 1 240px", minWidth: 0, boxSizing: "border-box", background: "#FF6B57", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Analytics audit</Eyebrow>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 10px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>2.6M</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>a month</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>About 2.6M redundant analytics events found per month.</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>An estimate from the audit before the fix.</div>
            </div>
            <div style={{ flex: "1 1 240px", minWidth: 0, boxSizing: "border-box", background: "#B8E04A", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">End-to-end tests</Eyebrow>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 10px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>44</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>of 68</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>I wrote 44 of the app&apos;s 68 Maestro test flows.</div>
            </div>
            <div style={{ flex: "1 1 240px", minWidth: 0, boxSizing: "border-box", background: "#FFD23F", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Lint</Eyebrow>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 10px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>1,209</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>Lint problems the auto-fixer could not handle.</div>
            </div>
            <div style={{ flex: "1 1 240px", minWidth: 0, boxSizing: "border-box", background: "#5CC8FF", borderRadius: 36, padding: "20px 24px 22px", display: "flex", flexDirection: "column", gap: 6 }}>
              <Eyebrow as="div">Health Connect sync</Eyebrow>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 10px" }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(52, "5.6cqi", 72), lineHeight: 0.9, letterSpacing: "-0.05em" }}>4</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>causes</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 17, lineHeight: "23px" }}>Meals synced with Health Connect kept vanishing.</div>
            </div>
          </Swipe>
        </div>
        <div style={{ background: "#3DDBA5", borderRadius: 40, padding: "20px 28px", boxShadow: "0 6px 0 #1BA277", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 40px" }}>
          <div style={{ flex: "1 1 360px", minWidth: 0, display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(56, "6cqi", 80), lineHeight: 0.9, letterSpacing: "-0.05em" }}>4.6</span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontWeight: 800, fontSize: 18, lineHeight: "24px" }}>on the US App Store from 445 ratings, as of 4 Dec 2026</span>
              <span style={{ fontSize: 14, lineHeight: "20px" }}>Note: that is the app&apos;s rating, the work of the whole team.</span>
            </span>
          </div>
          <p style={{ flex: "1 1 360px", minWidth: 0, margin: 0, fontSize: 15, lineHeight: "22px" }}>The meal-scan and diet-plan engines, the camera, the water tracking screens and the watch app&apos;s first version are my teammates&apos; work.</p>
        </div>
      </div>
    </Chapter>
  );
}
