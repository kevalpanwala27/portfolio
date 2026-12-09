import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/photo/keval-github.jpg";
import { Chapter } from "@/components/ui/Chapter";
import { ChapterBadge } from "@/components/ui/ChapterBadge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { aiUsage } from "@/content/aiUsage";
import { links } from "@/content/links";
import { workTimeline } from "@/content/path";
import { skillGroups } from "@/content/skills";
import { fs, fsClamp, lh } from "@/lib/type";

/** The home page shows the first five skill groups. The resume page shows them all. */
const homeGroups = skillGroups.slice(0, 5);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** 22286360708 -> "22.2B+": rounded down, so the figure never overstates. */
const tokensShort = `${(Math.floor(aiUsage.tokens / 1e8) / 10).toFixed(1)}B+`;
const [sinceYear, sinceMonth] = aiUsage.since.split("-").map(Number);
const [asOfYear, asOfMonth, asOfDay] = aiUsage.asOf.split("-").map(Number);
const usageSince = `${MONTHS[sinceMonth - 1]} ${sinceYear}`;
const usageAsOf = `${asOfDay} ${MONTHS[asOfMonth - 1].slice(0, 3)} ${asOfYear}`;

const tile = { minWidth: 0, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 36, padding: "20px clamp(18px,2.2cqi,26px) 22px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column" } as const;

// "Background": the timeline, the skills, the degree and who he is, in one chapter after the work.
// #path and #skills are kept as anchors inside it, for the hero's "Roles and dates" link and the phone's Settings shortcut.
export function About() {
  return (
    <Chapter id="about" background="#FFF6E6" color="var(--kv-ink)" paddingTop={72} paddingBottom={80} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, paddingBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ChapterBadge bg="#FFD23F" shade="#D19F0A"><Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" /></Icon></ChapterBadge>
          <Eyebrow color="var(--kv-muted)">Settings · background</Eyebrow>
        </div>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(38, "4.8cqi", 68), lineHeight: 0.98, letterSpacing: "-0.035em", textWrap: "balance" }}>Eight workplaces since 2022, a B.Tech with CGPA 8.65, <span style={{ color: "var(--kv-primary)" }}>and Dart, Kotlin, Swift and Python.</span></h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(420px,100%),1fr))", gap: 24, alignItems: "start" }}>
        <div id="path" style={{ ...tile, scrollMarginTop: 80 }}>
          <Eyebrow as="div" color="var(--kv-muted)">Where I&apos;ve worked · newest first</Eyebrow>
          <ol className="kv-path-list" style={{ listStyle: "none", margin: "6px 0 0", padding: 0, display: "flex", flexDirection: "column" }}>
            {workTimeline.map((entry, i) => (
              <li key={entry.what} style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0 12px", padding: "9px 0", borderTop: i === 0 ? undefined : "1px solid #E7DCC3" }}>
                <span style={{ flex: "0 0 150px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "22px", color: "var(--kv-muted)" }}>{entry.when}</span>
                <span style={{ flex: "1 1 220px", minWidth: 0, display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: 16, lineHeight: "22px" }}><span style={{ fontWeight: 800 }}>{entry.what}</span> · {entry.role}</span>
                  {entry.detail ? <span style={{ fontSize: 15, lineHeight: "21px", color: "var(--kv-text)" }}>{entry.detail}</span> : null}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div id="skills" className="kv-skill-list" style={{ ...tile, scrollMarginTop: 80 }}>
            {homeGroups.map((group, i) => (
              <div key={group.label} style={{ display: "flex", flexWrap: "wrap", gap: "2px 16px", padding: "9px 0", borderTop: i === 0 ? undefined : "1px solid #E7DCC3" }}>
                <span style={{ flex: "0 0 150px", fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "22px", color: "var(--kv-muted)" }}>{group.label}</span>
                <span style={{ flex: "1 1 220px", minWidth: 0, fontSize: 16, lineHeight: "22px", fontWeight: 700 }}>{group.items.join(" · ")}</span>
              </div>
            ))}
            <Link href={links.resume} prefetch={false} className="kv-link" style={{ alignSelf: "flex-start", marginTop: 4, padding: "11px 0 0", fontWeight: 700, fontSize: 16, lineHeight: "22px", color: "var(--kv-ink)", textUnderlineOffset: 4 }}>Read my resume</Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
            <div style={{ flex: "1 1 200px", minWidth: 0, boxSizing: "border-box", background: "#FFD23F", borderRadius: 36, padding: "18px 22px 20px", display: "flex", flexDirection: "column", gap: 4 }}>
              <Eyebrow as="div">Education</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(56), lineHeight: 0.9, letterSpacing: "-0.05em" }}>8.65</span>
                <span style={{ fontWeight: 800, fontSize: fs(18) }}>CGPA</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, lineHeight: "22px" }}>B.Tech, Computer Science and Engineering</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>Pandit Deendayal Energy University, 2021 to 2025</div>
            </div>
            <div id="ai-usage" style={{ flex: "1 1 200px", minWidth: 0, boxSizing: "border-box", background: "#FFFFFF", borderRadius: 36, padding: "18px 22px 20px", boxShadow: "0 6px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 4 }}>
              <Eyebrow as="div">AI coding</Eyebrow>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(56), lineHeight: 0.9, letterSpacing: "-0.05em" }}>{tokensShort}</span>
                <span style={{ fontWeight: 800, fontSize: fs(18) }}>tokens</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, lineHeight: "22px" }}>processed in Claude Code since {usageSince}</div>
              <div style={{ fontSize: 15, lineHeight: "21px" }}>Cached context included. As of {usageAsOf}.</div>
            </div>
            <div style={{ flex: "1 1 200px", minWidth: 0, boxSizing: "border-box", background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 36, padding: "18px 22px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Image src={photo} alt="Keval Panwala" width={144} height={144} sizes="72px" style={{ flex: "0 0 72px", width: 72, height: 72, objectFit: "cover", objectPosition: "50% 38%", borderRadius: "36px 36px 22px 22px", background: "#FFE89A" }} />
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 27), letterSpacing: "-0.02em" }}>Keval Panwala</span>
              </div>
              <div style={{ fontSize: 16, lineHeight: "23px", fontWeight: 600 }}>From Bharuch in Gujarat. I live and work in Bengaluru.</div>
            </div>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
