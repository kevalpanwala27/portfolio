import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { careerPath } from "@/content/path";
import { fs, fsClamp, lh } from "@/lib/type";
import { Fold } from "@/components/phone/Fold";

export function Path() {
  return (
    <Chapter id="path" background="#FFF6E6" color="var(--kv-ink)" paddingTop={96} paddingBottom={96} style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <ChapterBadge bg="#B8E04A" shade="#86AB1F"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><circle cx="12" cy="12" r="8.5" /><path d="M12 16V8.5" /><path d="M8.5 11.5L12 8l3.5 3.5" /></Icon></ChapterBadge>
            <Eyebrow color="var(--kv-muted)">Software updates · my path</Eyebrow>
          </div>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.4cqi", 76), lineHeight: 0.95, letterSpacing: "-0.035em" }}>Version history.</h2>
          <p className="kv-phone-hide" style={{ margin: 0, fontSize: 18, color: "var(--kv-text)" }}>Every update since kevOS 0.1, oldest first, left to right. The version numbers are a joke. The dates are not.</p>
          {/* the phone lists the newest first, so its line says so */}
          <p className="kv-phone-only" style={{ margin: 0, fontSize: 17, color: "var(--kv-text)" }}>Newest first. The version numbers are a joke, the dates are real.</p>
      </div>
      {/* Four across on a wide page, fewer as it narrows, one under another on a phone. Each rail runs to the next badge. */}
      <Fold more={`Show all ${careerPath.length} updates`} less="Show the newest only" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <ol className="kv-path-list" style={{ listStyle: "none", margin: 0, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 44, padding: "clamp(12px,1.8cqi,22px)", boxShadow: "0 8px 0 #E7DCC3,0 30px 40px rgba(var(--kv-ink-rgb),0.1)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "6px 0" }}>
        {careerPath.map((entry, i) => (
          <li key={entry.version} className={i < careerPath.length - 4 ? "kv-extra" : undefined} style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 0, padding: "14px 0 16px 16px", borderRadius: "24px 24px 16px 16px", background: entry.isCurrent ? "#FFD23F" : "transparent" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ flex: "0 0 64px", height: 40, borderRadius: "20px 20px 12px 12px", background: entry.isCurrent ? "var(--kv-ink)" : "#EFE6D2", color: entry.isCurrent ? "#FFD23F" : "var(--kv-ink)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontSize: 16, fontWeight: 500 }}>{entry.version}</span>
              <span aria-hidden="true" style={{ flex: "1 1 0", minWidth: 0, height: 2, background: entry.isCurrent ? "transparent" : "#E0D4B8" }} />
              <span style={{ flex: "0 0 auto", paddingRight: entry.isCurrent ? 16 : 0, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-ink)" }}>{entry.isCurrent ? "installed" : ""}</span>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0, paddingRight: 18 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>{entry.when}</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(20), lineHeight: lh(20, 24), letterSpacing: "-0.02em" }}>{entry.what}</span>
              <span style={{ fontSize: 15, lineHeight: "21px", color: "var(--kv-text)" }}>{entry.line}</span>
            </span>
          </li>
        ))}
      </ol>
      </Fold>
    </Chapter>
  );
}
