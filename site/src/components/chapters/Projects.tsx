import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Swipe } from "@/components/phone/Swipe";
import { fs, fsClamp, lh } from "@/lib/type";

const sideProjects = [
  { name: "untold", status: "in development", line: "An anonymous mental-health support app with an AI listener and encrypted peer chat.", number: "12", unit: "languages", color: "#B79CFF" },
  { name: "Headtalk", status: "not launched yet", line: "A self-help AI chat app with a safety layer and helplines for each country.", number: "224", unit: "commits so far", color: "#3DDBA5" },
  { name: "learning-dashboard", status: "public on GitHub", line: "An Android app in Kotlin and Jetpack Compose that keeps working offline.", number: "14", unit: "commits in one evening, 7 Oct 2026", color: "#FF8A3D" },
];

// "Before and beside NutriScan": the Ostello internship and the open-source fix as two tiles, then the side projects as one row.
export function Projects() {
  return (
    <Chapter id="projects" background="#FFF6E6" color="var(--kv-ink)" paddingTop={72} paddingBottom={80} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#B79CFF" shade="#7F5FD6"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" /></Icon></ChapterBadge>
          <Eyebrow color="var(--kv-muted)">App drawer · before and beside NutriScan</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(38, "4.8cqi", 68), lineHeight: 0.98, letterSpacing: "-0.035em", textWrap: "balance" }}>Before NutriScan, an AI learning app built alone. <span style={{ color: "var(--kv-primary)" }}>Beside it, a fix merged into the ElevenLabs Flutter SDK.</span></h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(420px,100%),1fr))", gap: 24, alignItems: "stretch" }}>
        <div id="ostello" style={{ background: "#FF6B57", borderRadius: 44, padding: "clamp(20px,2.6cqi,32px)", boxShadow: "0 8px 0 #C63E2C", display: "flex", flexDirection: "column", gap: 12 }}>
          <Eyebrow as="div">Ostello · Jun to Sep 2025 · intern, remote</Eyebrow>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(56, "6.4cqi", 92), lineHeight: 0.9, letterSpacing: "-0.05em" }}>10K to 17K</div>
          <div style={{ fontWeight: 800, fontSize: fs(20), lineHeight: lh(20, 26) }}>downloads while I was there, after a business-model change I advised on</div>
          <p style={{ margin: 0, fontSize: 16, lineHeight: "23px", fontWeight: 600 }}>One developer, on the Play Store and the App Store. AI voice chat, 4 payment paths and 4 languages.</p>
        </div>
        <div style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 44, padding: "clamp(20px,2.6cqi,32px)", boxShadow: "0 8px 0 var(--kv-primary)", display: "flex", flexDirection: "column", gap: 12 }}>
          <Eyebrow as="div" color="#FFD23F">Open source · merged 1 Jun 2026</Eyebrow>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(56, "6.4cqi", 92), lineHeight: 0.9, letterSpacing: "-0.05em", color: "#FFD23F" }}>Pull request 36</div>
          <h3 style={{ margin: 0, fontWeight: 800, fontSize: fs(20), lineHeight: lh(20, 26) }}>Two crashes at the end of a voice session, reported and fixed</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 18px", fontSize: 16, lineHeight: "23px", fontWeight: 700 }}>
            <span style={{ color: "#3DDBA5" }}>68 lines added</span>
            <span style={{ color: "#FF9C8C" }}>23 removed</span>
            <span>56 tests passing</span>
          </div>
          <a href="https://github.com/elevenlabs/elevenlabs-flutter/pull/36" style={{ alignSelf: "flex-start", marginTop: "auto", color: "#FFD23F", fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px", padding: "11px 0", textUnderlineOffset: 4, overflowWrap: "anywhere" }}>github.com/elevenlabs/elevenlabs-flutter/pull/36</a>
        </div>
      </div>
      <Swipe style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(280px,100%),1fr))", gap: 16, alignItems: "stretch" }}>
        {sideProjects.map((project) => (
          <div key={project.name} style={{ background: "#FFFFFF", borderRadius: 32, padding: "18px 20px 20px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px" }}>
              <span aria-hidden="true" style={{ flex: "0 0 14px", width: 14, height: 14, borderRadius: "7px 7px 4px 4px", background: project.color }} />
              <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.02em" }}>{project.name}</h3>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>{project.status}</span>
            </div>
            <div style={{ fontSize: 15, lineHeight: "22px" }}>{project.line}</div>
            <div style={{ marginTop: "auto", paddingTop: 4, display: "flex", alignItems: "baseline", gap: 8 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(30), lineHeight: 1, letterSpacing: "-0.04em", color: "var(--kv-primary)" }}>{project.number}</span>
              <span style={{ fontWeight: 700, fontSize: 15, lineHeight: "20px" }}>{project.unit}</span>
            </div>
          </div>
        ))}
      </Swipe>
      <p style={{ margin: 0, padding: "0 6px", maxWidth: 900, fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}><span style={{ fontWeight: 800 }}>How untold is built.</span> I&apos;m the product owner. Claude writes most of the code under my direction, and I run every build and database change myself. Two other developers have written part of the app.</p>
    </Chapter>
  );
}
