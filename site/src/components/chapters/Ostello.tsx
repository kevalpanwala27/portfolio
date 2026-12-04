import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { fs, fsClamp, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

export function Ostello() {
  return (
    <Chapter id="ostello" background="#FF6B57" color="var(--kv-ink)" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 44 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#FFF6E6" shade="#C63E2C"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="6" y="3" width="12" height="18" rx="3" /><path d="M10.5 17.5h3" /></Icon></ChapterBadge>
          <Eyebrow>Second phone · Ostello · Jun to Sep 2025 · intern, remote</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(48, "7.4cqi", 108), lineHeight: 0.9, letterSpacing: "-0.045em" }}>One developer.<br />Both stores.</h2>
        <p style={{ margin: 0, maxWidth: 720, fontSize: "clamp(19px,1.9cqi,24px)", lineHeight: 1.4, fontWeight: 500 }}>Before NutriScan I was the only developer on Ostello's AI learning app. I built it and shipped it to the Play Store and the App Store.</p>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "#FFF6E6", borderRadius: 44, padding: "28px 32px 30px", boxShadow: "0 8px 0 #C63E2C", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 32px" }}>
            <div style={{ flex: "1 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(68, "9.4cqi", 136), lineHeight: 0.86, letterSpacing: "-0.05em" }}>10K <span style={{ fontSize: "0.45em", letterSpacing: "-0.02em" }}>to</span> 17K</div>
              <div style={{ fontWeight: 800, fontSize: fs(20), lineHeight: lh(20, 26) }}>downloads while I was there, after a business-model change I advised on</div>
            </div>
            <div role="img" aria-label="Two bars: 10K, then 17K." style={{ flex: "0 0 auto", display: "flex", alignItems: "flex-end", gap: 10, height: 136 }}>
              <span style={{ width: 44, height: 80, borderRadius: "22px 22px 12px 12px", background: "#B79CFF" }} />
              <span style={{ width: 44, height: 136, borderRadius: "22px 22px 12px 12px", background: "var(--kv-primary)" }} />
            </div>
          </div>
          <Swipe className="kv-swipe-rows">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            <div style={{ flex: "1 1 220px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 40, padding: "24px 26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 10 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(88, "9cqi", 128), lineHeight: 0.84, letterSpacing: "-0.05em", color: "#FFD23F" }}>1</div>
              <div style={{ fontWeight: 800, fontSize: fs(20), lineHeight: lh(20, 26) }}>developer. Play Store and App Store.</div>
            </div>
            <div style={{ flex: "1.1 1 250px", minWidth: 0, boxSizing: "border-box", background: "#FFF6E6", borderRadius: 40, padding: "24px 22px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, fontSize: 16, lineHeight: "22px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), letterSpacing: "-0.02em" }}>Ostello</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: "var(--kv-muted)" }}>AI learning app</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#FFFFFF", borderRadius: 18, padding: "10px 14px", fontWeight: 700 }}>
                <Icon size={22} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0" /><path d="M12 18v3" /></Icon>
                <span>AI voice chat</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#FFFFFF", borderRadius: 18, padding: "10px 14px", fontWeight: 700 }}>
                <Icon size={22} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M5 4h10l4 4v12H5z" /><path d="M9 13l2 2 4-4" /></Icon>
                <span>An "AI Practice" mode</span>
              </div>
            </div>
            <div style={{ flex: "1.6 1 300px", minWidth: 0, boxSizing: "border-box", background: "#FFF6E6", borderRadius: 40, padding: "24px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(64), lineHeight: 0.9, letterSpacing: "-0.05em" }}>4</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>payment paths</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 700, fontSize: 16 }}>
                <span style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>Razorpay</span>
                <span style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>Cashfree</span>
                <span style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>Google Play Billing</span>
                <span style={{ background: "#FFFFFF", border: "2px solid var(--kv-ink)", borderRadius: "18px 18px 11px 11px", padding: "5px 13px" }}>Apple In-App Purchases</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            <div style={{ flex: "1.4 1 300px", minWidth: 0, boxSizing: "border-box", background: "#FFF6E6", borderRadius: 40, padding: "24px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(64), lineHeight: 0.9, letterSpacing: "-0.05em" }}>4</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(26), letterSpacing: "-0.02em" }}>languages</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontWeight: 700, fontSize: 17, lineHeight: "24px" }}>
                <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "7px 14px" }}>English</div>
                <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "7px 14px" }}>Hindi</div>
                <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "7px 14px" }}>Bahasa Indonesia</div>
                <div style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 14, padding: "7px 14px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end", gap: "4px 10px" }}>
                  <span style={{ fontWeight: 500, fontSize: 14, color: "var(--kv-soft)" }}>which reads right to left</span>
                  <Icon size={20} stroke="#FFD23F" strokeWidth={2.4}><path d="M20 12H5" /><path d="M10 7l-5 5 5 5" /></Icon>
                  <span>Arabic</span>
                </div>
              </div>
            </div>
            <div style={{ flex: "1 1 240px", minWidth: 0, boxSizing: "border-box", border: "3px solid var(--kv-ink)", borderRadius: 40, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 10, fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px" }}>
              <div style={{ letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 14 }}>Under the hood</div>
              <div>
                <div>Flutter</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(26), lineHeight: lh(26, 30), letterSpacing: "-0.02em" }}>3.27.4 to 3.32.4</div>
              </div>
              <div>
                <div>Networking</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(26), lineHeight: lh(26, 30), letterSpacing: "-0.02em" }}>Retrofit to Dio</div>
              </div>
            </div>
          </div>
          </Swipe>
      </div>
    </Chapter>
  );
}
