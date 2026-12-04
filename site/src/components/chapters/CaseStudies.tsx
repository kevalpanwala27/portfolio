import { CancelCase } from "@/components/cases/CancelCase";
import { ChatCase } from "@/components/cases/ChatCase";
import { CrashCase } from "@/components/cases/CrashCase";
import { NotionCase } from "@/components/cases/NotionCase";
import { SydneyCase } from "@/components/cases/SydneyCase";
import { SyncCase } from "@/components/cases/SyncCase";
import { WaterCase } from "@/components/cases/WaterCase";
import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { fsClamp } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

export function CaseStudies() {
  return (
    <Chapter id="cases" background="#FFF6E6" color="var(--kv-ink)" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#FF6B57" shade="#C63E2C"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="8" y="7" width="8" height="12" rx="4" /><path d="M4 13h4" /><path d="M16 13h4" /><path d="M5 7l3 2" /><path d="M19 7l-3 2" /><path d="M5 19l3-2" /><path d="M19 19l-3-2" /></Icon></ChapterBadge>
          <Eyebrow color="var(--kv-muted)">Installed apps · seven case studies</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.8cqi", 84), lineHeight: 0.95, letterSpacing: "-0.035em" }}>Seven case studies. <span style={{ color: "var(--kv-primary)" }}>Three you can poke.</span></h2>
        <p style={{ margin: 0, maxWidth: 680, fontSize: 19, color: "var(--kv-text)" }}>Each one opens its own page on the real site. This is the short version: what happened, why, the fix and the proof.</p>
      </div>
      <SydneyCase />
      <WaterCase />
      <SyncCase />
      <Swipe className="kv-bleed" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))", gap: 24, alignItems: "start" }}>
        <CrashCase />
        <CancelCase />
        <NotionCase />
      </Swipe>
      <ChatCase />
    </Chapter>
  );
}
