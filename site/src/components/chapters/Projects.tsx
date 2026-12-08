import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { fs, fsClamp, lh } from "@/lib/type";
import { Swipe } from "@/components/phone/Swipe";

export function Projects() {
  return (
    <Chapter id="projects" background="#FFF6E6" color="var(--kv-ink)" paddingTop={96} paddingBottom={104} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#B79CFF" shade="#7F5FD6"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></Icon></ChapterBadge>
          <Eyebrow color="var(--kv-muted)">App drawer · side projects and open source</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "5.8cqi", 84), lineHeight: 0.95, letterSpacing: "-0.035em" }}>The other apps <span style={{ color: "var(--kv-primary)" }}>on this phone.</span></h2>
      </div>
      <div style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 48, padding: "clamp(20px,3.2cqi,44px)", boxShadow: "0 8px 0 var(--kv-primary)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px 48px" }}>
        <div style={{ flex: "1.2 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          <Eyebrow as="div" color="#FFD23F">Open source · merged 1 Jun 2026</Eyebrow>
          <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3.4cqi", 44), lineHeight: 1.02, letterSpacing: "-0.03em" }}>Fix merged into the official ElevenLabs Flutter SDK</h3>
          <p style={{ margin: 0, fontSize: 18, lineHeight: "26px", color: "var(--kv-pale)" }}>It fixes two crashes that happened when a voice session ended. I also filed the bug report it closes.</p>
          <a href="https://github.com/elevenlabs/elevenlabs-flutter/pull/36" style={{ alignSelf: "flex-start", color: "#FFD23F", fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px", padding: "11px 0", textUnderlineOffset: 4, overflowWrap: "anywhere" }}>github.com/elevenlabs/elevenlabs-flutter/pull/36</a>
        </div>
        <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(28), letterSpacing: "-0.02em" }}>Pull request</span>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(96, "11cqi", 160), lineHeight: 0.8, letterSpacing: "-0.06em", color: "#FFD23F" }}>36</span>
          </div>
          <div role="img" aria-label="68 lines added, 23 removed." style={{ display: "flex", gap: 4, height: 30 }}>
            <span style={{ flex: "68 1 0", borderRadius: "15px 15px 9px 9px", background: "#3DDBA5" }} />
            <span style={{ flex: "23 1 0", borderRadius: "15px 15px 9px 9px", background: "#FF6B57" }} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 22px", fontSize: 17, lineHeight: "24px", fontWeight: 700 }}>
            <span style={{ color: "#3DDBA5" }}>68 lines added</span>
            <span style={{ color: "#FF9C8C" }}>23 removed</span>
            <span>56 tests passing</span>
          </div>
        </div>
      </div>
      <Swipe style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(310px,100%),1fr))", gap: 24, alignItems: "stretch" }}>
        <div style={{ background: "#FFFFFF", borderRadius: 44, padding: "26px 26px 28px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span aria-hidden="true" style={{ flex: "0 0 64px", width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#B79CFF", boxShadow: "0 5px 0 #7F5FD6", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></Icon></span>
            <span style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(34), lineHeight: lh(34, 36), letterSpacing: "-0.03em" }}>untold</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>in development</span>
            </span>
          </div>
          <div style={{ fontSize: 16, lineHeight: "24px" }}>An anonymous mental-health support app: journal, mood tracking, an AI listener, an anonymous wall and encrypted peer chat.</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(60), lineHeight: 0.9, letterSpacing: "-0.05em", color: "var(--kv-primary)" }}>12</span>
            <span style={{ fontWeight: 800, fontSize: 19 }}>languages</span>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>Flutter · FastAPI · Supabase</div>
          <div style={{ marginTop: "auto", background: "var(--kv-wash)", borderRadius: 22, padding: "14px 16px", fontSize: 15, lineHeight: "22px" }}><span style={{ fontWeight: 800 }}>How it is built.</span> I'm the product owner. Claude writes most of the code under my direction, and I run every build and every database change myself. Two other developers have written part of the app.</div>
        </div>
        <div style={{ background: "#FFFFFF", borderRadius: 44, padding: "26px 26px 28px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span aria-hidden="true" style={{ flex: "0 0 64px", width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#3DDBA5", boxShadow: "0 5px 0 #1BA277", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M3 13c3-5 5 5 9 0s6 5 9 0" /><path d="M3 18c3-5 5 5 9 0s6 5 9 0" /><path d="M3 8c3-5 5 5 9 0s6 5 9 0" /></Icon>
            </span>
            <span style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(34), lineHeight: lh(34, 36), letterSpacing: "-0.03em" }}>Headtalk</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>not launched yet</span>
            </span>
          </div>
          <div style={{ fontSize: 16, lineHeight: "24px" }}>A calm self-help app: AI chat, mood check-ins, calming exercises, and a safety layer with helplines for each country.</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(60), lineHeight: 0.9, letterSpacing: "-0.05em", color: "var(--kv-primary)" }}>224</span>
            <span style={{ fontWeight: 800, fontSize: 19 }}>commits so far</span>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>Flutter app · FastAPI services · Supabase · Next.js website</div>
        </div>
        <div style={{ background: "#FFFFFF", borderRadius: 44, padding: "26px 26px 28px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span aria-hidden="true" style={{ flex: "0 0 64px", width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#FF8A3D", boxShadow: "0 5px 0 #C85A12", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="3" y="4" width="18" height="13" rx="2.5" /><path d="M8 21h8" /><path d="M7.5 13v-2" /><path d="M12 13V8" /><path d="M16.5 13v-4" /></Icon>
            </span>
            <span style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: lh(30, 36), letterSpacing: "-0.03em", overflowWrap: "anywhere" }}>learning-dashboard</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>public on GitHub</span>
            </span>
          </div>
          <div style={{ fontSize: 16, lineHeight: "24px" }}>An Android app in Kotlin and Jetpack Compose that keeps working offline.</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(60), lineHeight: 0.9, letterSpacing: "-0.05em", color: "var(--kv-primary)" }}>14</span>
            <span style={{ fontWeight: 800, fontSize: 19, lineHeight: "24px" }}>commits in one evening, 7 Oct 2026</span>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>Version 1.0 is a download on GitHub.</div>
        </div>
      </Swipe>
      <div style={{ background: "#F4E9D0", borderRadius: 44, padding: "24px 28px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
        <Eyebrow as="div" color="var(--kv-muted)">Folder · earlier builds</Eyebrow>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 36px" }}>
          <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", alignItems: "center", gap: 12 }}>
            <span aria-hidden="true" style={{ flex: "0 0 40px", width: 40, height: 40, borderRadius: "20px 20px 12px 12px", background: "#FF7EB0", boxShadow: "0 3px 0 #D24A80" }} />
            <span style={{ fontSize: 16, lineHeight: "22px" }}><span style={{ fontWeight: 800 }}>Mend-Ai</span> · an AI couples-therapy app in Flutter (2025)</span>
          </div>
          <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", alignItems: "center", gap: 12 }}>
            <span aria-hidden="true" style={{ flex: "0 0 40px", width: 40, height: 40, borderRadius: "20px 20px 12px 12px", background: "#5CC8FF", boxShadow: "0 3px 0 #2291CC" }} />
            <span style={{ fontSize: 16, lineHeight: "22px" }}><span style={{ fontWeight: 800 }}>PropertyPro</span> · a property listing web app in React and Node (2024)</span>
          </div>
          <div style={{ flex: "1 1 260px", minWidth: 0, display: "flex", alignItems: "center", gap: 12 }}>
            <span aria-hidden="true" style={{ flex: "0 0 40px", width: 40, height: 40, borderRadius: "20px 20px 12px 12px", background: "#B8E04A", boxShadow: "0 3px 0 #86AB1F" }} />
            <span style={{ fontSize: 16, lineHeight: "22px" }}><span style={{ fontWeight: 800 }}>OnlyNews</span> · a news reader in Flutter (2023)</span>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
