import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { FactRow } from "@/components/ui/FactRow";
import { Icon } from "@/components/ui/Icon";
import { caseStudyPages } from "@/content/links";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function CancelCase() {
  return (
    <Fold as="article" more="What happened and the fix" less="Hide the details" id="case-cancel" style={{ background: "#FFFFFF", borderRadius: 44, padding: "10px 10px 22px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ background: "#B79CFF", borderRadius: "36px 36px 22px 22px", padding: "20px 20px 22px", boxShadow: "0 5px 0 #7F5FD6", display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Icon size={26} stroke="var(--kv-ink)" strokeWidth={2.4}>{caseApps["scan-cancel-across-instances"].icon}</Icon>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Stop · FastAPI, Postgres</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(40, "3.5cqi", 50), lineHeight: 0.92, letterSpacing: "-0.05em" }}>2 checkpoints</div>
        <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(23), lineHeight: lh(23, 27), letterSpacing: "-0.02em" }}>Cancelling an AI scan that runs on another server</h3>
      </div>
      <div className="kv-extra" style={{ display: "contents" }}>
      <div style={{ margin: "0 8px", display: "flex", flexDirection: "column", gap: 6, fontSize: 15, lineHeight: "20px", fontWeight: 700 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--kv-wash)", borderRadius: 18, padding: "10px 14px" }}>
          <span style={{ flex: "0 0 30px", height: 30, borderRadius: "15px 15px 9px 9px", background: "var(--kv-ink)", color: "#FFF6E6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 14 }}>1</span>
          <span>Check before the costly model call</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "var(--kv-wash)", borderRadius: 18, padding: "10px 14px" }}>
          <span style={{ flex: "0 0 30px", height: 30, borderRadius: "15px 15px 9px 9px", background: "var(--kv-ink)", color: "#FFF6E6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 14 }}>2</span>
          <span>Check again before saving</span>
        </div>
      </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", padding: "0 12px", fontSize: 15, lineHeight: "22px" }}>
        <div className="kv-extra" style={{ display: "contents" }}>
        <FactRow label="What" labelWidth={54} compact>A meal scan runs for many seconds on one server. The cancel request can reach a different one.</FactRow>
        <FactRow label="Fix" labelWidth={54} compact strong>Two layers. If the scan is on this server, stop it at once so no more AI tokens are spent. Always write a "cancelled" flag to the database, which the scan checks before the costly model call and before saving.</FactRow>
        <FactRow label="Result" labelWidth={54} compact>In my version, rows already created were removed from 5 tables. A teammate later changed this to hide the scan instead.</FactRow>
        <FactRow label="Built" labelWidth={54} compact>Server side and the app's cancel action built in one day, 3 Apr 2026. The confirm dialog followed on 7 Apr.</FactRow>
        </div>
        <StoryLink href={caseStudyPages.scanCancel} title="Cancelling an AI scan that runs on another server" />
      </div>
    </Fold>
  );
}
