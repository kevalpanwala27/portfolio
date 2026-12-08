import { Eyebrow } from "@/components/ui/Eyebrow";
import { fs, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

const card = { flex: "1 1 250px", minWidth: 0, boxSizing: "border-box", color: "var(--kv-ink)", borderRadius: 36, padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 8 } as const;
const cardTitle = { fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.025em" } as const;
const cardText = { fontSize: 16, lineHeight: "22px" } as const;

// Three cards under the replay test in the "reports" chapter: the tracking audit, the A/B tests and the releases.
export function GrowthCards() {
  return (
    <Swipe style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: 16 }}>
      <div style={{ ...card, background: "#FFD23F" }}>
        <Eyebrow as="div">Tracking audit · Sep 2026</Eyebrow>
        <div style={cardTitle}>Google and Apple sign-ups, 64% of all sign-ups, never sent the sign-up event.</div>
        <div style={cardText}>I checked what the app really sent to the ad platform. Android purchases were counted twice, and I turned the double count off.</div>
      </div>
      <div style={{ ...card, background: "#FFFFFF", boxShadow: "0 6px 0 #E7DCC3" }}>
        <Eyebrow as="div" color="var(--kv-muted)">Experiments · three A/B tests</Eyebrow>
        <div style={cardTitle}>One test said "don't ship it". One cost sign-ups and was too small to call.</div>
        <div style={cardText}>The old logging button beat the new hub: 34.3% of new users logged a meal, against 29.8%.</div>
      </div>
      <div style={{ ...card, background: "#B8E04A" }}>
        <Eyebrow as="div">Releases</Eyebrow>
        <div style={cardTitle}>App Store and Play Console submissions.</div>
        <div style={cardText}>77 version bumps, build 147 to build 234, with review rejections, policy forms and over-the-air patches.</div>
      </div>
    </Swipe>
  );
}
