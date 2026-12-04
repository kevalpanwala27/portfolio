import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { WaterDemo } from "@/components/cases/WaterDemo";
import { FactRow } from "@/components/ui/FactRow";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fsClamp } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function WaterCase() {
  return (
    <Fold as="article" className="kv-wrap-rev" more="What happened and the fix" less="Hide the details" id="case-water" style={{ background: "#FFFFFF", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: "0 8px 0 #E7DCC3,0 30px 40px rgba(var(--kv-ink-rgb),0.08)", display: "flex", flexWrap: "wrap-reverse", alignItems: "center", gap: "32px 48px" }}>
      <div className="kv-extra" style={{ display: "contents" }}>
      <WaterDemo />
      </div>
      <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 12px" }}>
          <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: "#5CC8FF", boxShadow: "0 4px 0 #2291CC", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{caseApps["water-widget-offline-taps"].icon}</Icon></span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--kv-muted)" }}>Water · Swift, Kotlin, Flutter</span>
          <span style={{ background: "#FFD23F", borderRadius: "14px 14px 9px 9px", padding: "4px 12px", fontSize: 14, lineHeight: "20px", fontWeight: 700 }}>In testing, not yet released</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(60, "7.6cqi", 108), lineHeight: 0.88, letterSpacing: "-0.05em", color: "#0E6FA8" }}>0.3 to 1 s</div>
        <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(26, "2.8cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>A water widget that works offline</h3>
        <div className="kv-extra" style={{ display: "flex", flexDirection: "column", fontSize: 16, lineHeight: "24px" }}>
          <FactRow label="What" labelWidth={62}>A home-screen widget that logs water with one tap, on iOS and Android, in 12 languages.</FactRow>
          <FactRow label="Hard" labelWidth={62}>A widget is not the app. It has no login and sometimes no network. On iOS the first approach landed every tap 3 to 6 s late. On Android the first approach made each tap wait about 8 s.</FactRow>
          <FactRow label="Fix" labelWidth={62} strong>Every tap is saved in a queue on the phone with a unique id, then sent once. Taps older than 3 days are dropped. Undo goes back 20 sips.</FactRow>
          <FactRow label="Proof" labelWidth={62}>19 tests. On a real Android phone, a burst of 7 adds and 10 undos each reached the database in 0.3 to 1 s, and the database, the app and the widget ended on the same number.</FactRow>
        </div>
        <StoryLink href={caseStudyPages.water} title="A water widget that works offline" />
      </div>
    </Fold>
  );
}
