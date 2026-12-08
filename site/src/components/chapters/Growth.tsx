import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { fs, fsClamp, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

const card = { flex: "1 1 250px", minWidth: 0, boxSizing: "border-box", color: "var(--kv-ink)", borderRadius: 36, padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 8 } as const;
const cardTitle = { fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.025em" } as const;
const cardText = { fontSize: 16, lineHeight: "22px" } as const;

// "Beyond the code": a short chapter. One row of four cards, one fact each.
export function Growth() {
  return (
    <Chapter id="growth" background="var(--kv-primary)" color="#FFF6E6" paddingTop={80} paddingBottom={88} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#FF7EB0" shade="#D24A80"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M4 10v4a1 1 0 0 0 1 1h3l8 4V5L8 9H5a1 1 0 0 0-1 1z" /><path d="M19 9.5a4 4 0 0 1 0 5" /><path d="M8 15v4.5" /></Icon></ChapterBadge>
          <Eyebrow color="#FFD23F">Megaphone · beyond the code</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4cqi", 56), lineHeight: 1, letterSpacing: "-0.035em" }}>Beyond the code: <span style={{ color: "#FFD23F" }}>ads, experiments and releases.</span></h2>
        <p style={{ margin: 0, maxWidth: 680, fontSize: 19, lineHeight: 1.4 }}>I'm an engineer first. When the product needs its ads checked, an A/B test built or a release pushed, I do that too.</p>
      </div>
      <Swipe style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 16 }}>
        <div style={{ ...card, background: "#FFD23F" }}>
          <Eyebrow as="div">Tracking audit · Sep 2026</Eyebrow>
          <div style={cardTitle}>Google and Apple sign-ups, 64% of all sign-ups, never sent the sign-up event.</div>
          <div style={cardText}>I checked what the app really sent to the ad platform. Android purchases were counted twice. I turned the double count off.</div>
        </div>
        <div style={{ ...card, background: "#FFF6E6" }}>
          <Eyebrow as="div" color="var(--kv-muted)">Experiments · three A/B tests</Eyebrow>
          <div style={cardTitle}>One test said "don't ship it". One cost sign-ups and was too small to call.</div>
          <div style={cardText}>The old logging button beat the new hub: 34.3% of new users logged a meal, against 29.8%. In the week it ran, a paywall before sign-in on Android cost about 12 points of sign-ups. Purchases were too few to call. The third test started in Nov 2026.</div>
        </div>
        <div style={{ ...card, background: "#B8E04A" }}>
          <Eyebrow as="div">Releases</Eyebrow>
          <div style={cardTitle}>App Store and Play Console submissions.</div>
          <div style={cardText}>77 version bumps, build 147 to build 234 (version 1.7.9 to 1.10.9), plus the store submissions that went with them. Review rejections, policy forms and over-the-air patches included.</div>
        </div>
        <div style={{ ...card, background: "#FF7EB0" }}>
          <Eyebrow as="div">Ads and reels</Eyebrow>
          <div style={cardTitle}>I ran NutriScan's campaigns in Ads Manager.</div>
          <div style={cardText}>Budgets, targeting and the ad creatives. I also make NutriScan's daily Instagram reels.</div>
        </div>
      </Swipe>
    </Chapter>
  );
}
