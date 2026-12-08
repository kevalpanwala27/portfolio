import type { Metadata } from "next";
import { caseApps } from "@/components/cases/caseApps";
import { StoryLink } from "@/components/cases/StoryLink";
import { AppBar } from "@/components/shell/AppBar";
import { AppScreen } from "@/components/shell/AppScreen";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { caseStudies } from "@/content/caseStudies";
import { pageMetadata } from "@/lib/metadata";
import { fs, fsClamp, lh } from "@/lib/type";

const description = "Seven case studies from my year at NutriScan, each with its numbers and the limits of what I measured.";

export const metadata: Metadata = pageMetadata({ title: "Case studies", description, path: "/work" });

export default function WorkPage() {
  return (
    <AppScreen enter>
      <header style={{ background: "var(--kv-primary)", color: "#FFF6E6", borderRadius: "0 0 clamp(28px,4cqi,56px) clamp(28px,4cqi,56px)", boxShadow: "0 10px 0 var(--kv-deep)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "18px clamp(16px,4cqi,32px) clamp(40px,5cqi,64px)", display: "flex", flexDirection: "column", gap: 22 }}>
          <AppBar back={{ href: "/", label: "Home" }} position="7 installed" />
          <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 18 }}>
            <ChapterBadge bg="#FF6B57" shade="#C63E2C"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="8" y="7" width="8" height="12" rx="4" /><path d="M4 13h4" /><path d="M16 13h4" /><path d="M5 7l3 2" /><path d="M19 7l-3 2" /><path d="M5 19l3-2" /><path d="M19 19l-3-2" /></Icon></ChapterBadge>
            <Eyebrow color="#FFD23F">Installed apps · seven case studies</Eyebrow>
          </div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(46, "7cqi", 104), lineHeight: 0.92, letterSpacing: "-0.04em", textWrap: "balance" }}>Seven case studies. <span style={{ color: "#FFD23F" }}>The long versions.</span></h1>
          <p style={{ margin: 0, maxWidth: 680, fontSize: "clamp(19px,1.9cqi,22px)", lineHeight: 1.45 }}>The same seven as on the home page, told in full. Each one ends with the limits of what I measured.</p>
        </div>
      </header>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "clamp(44px,6cqi,72px) clamp(16px,4cqi,32px) clamp(64px,8cqi,104px)" }}>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))", gap: 28, alignItems: "stretch" }}>
          {caseStudies.map((study, i) => {
            const app = caseApps[study.slug];
            return (
              <li key={study.slug} style={{ display: "flex" }}>
                <article style={{ flex: "1 1 auto", minWidth: 0, background: "#FFFFFF", borderRadius: 44, padding: "10px 10px 22px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ background: app.color, borderRadius: "36px 36px 22px 22px", padding: "20px 20px 22px", boxShadow: `0 5px 0 ${app.shade}`, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Icon size={26} stroke="var(--kv-ink)" strokeWidth={2.4} style={{ flex: "0 0 26px" }}>{app.icon}</Icon>
                      <span style={{ minWidth: 0, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>{i + 1} · {app.name} · {study.stack.join(", ")}</span>
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(44, "4.4cqi", 60), lineHeight: 0.92, letterSpacing: "-0.05em", textWrap: "balance" }}>{study.headline.value}</div>
                    <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.02em" }}>{study.title}</h2>
                  </div>
                  <div style={{ flex: "1 1 auto", display: "flex", flexDirection: "column", gap: 10, padding: "0 12px" }}>
                    <div style={{ fontWeight: 700, fontSize: 16, lineHeight: "23px" }}>{study.headline.label}</div>
                    <p style={{ margin: 0, fontSize: 16, lineHeight: "24px", color: "var(--kv-text)" }}>{study.summary}</p>
                    <div style={{ marginTop: "auto", display: "flex", flexDirection: "column" }}>
                      <StoryLink href={`/work/${study.slug}`} title={study.title} />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </AppScreen>
  );
}
