import Link from "next/link";
import { HeroDevices } from "@/components/hero/HeroDevices";
import { HeaderSpy } from "@/components/home/HeaderSpy";
import { AboutApp } from "@/components/hero/apps/AboutApp";
import { GuardsApp } from "@/components/hero/apps/GuardsApp";
import { HabitsApp } from "@/components/hero/apps/HabitsApp";
import { LostDayApp } from "@/components/hero/apps/LostDayApp";
import { MailApp } from "@/components/hero/apps/MailApp";
import { NutriApp } from "@/components/hero/apps/NutriApp";
import { UpdatesApp } from "@/components/hero/apps/UpdatesApp";
import { WaterApp } from "@/components/hero/apps/WaterApp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { links } from "@/content/links";
import { heroStats } from "@/content/nutriscan";
import { workplaces } from "@/content/path";
import type { LiveData } from "@/lib/live";
import { fs, fsClamp } from "@/lib/type";

/** The five chapter links. Drawn twice: inside the pinned bar on a wide page, in a row under it on a narrow one. */
function ChapterLinks() {
  return (
    <>
      <a href="#nutriscan" className="kv-link" style={{ color: "#FFF6E6", textDecoration: "none", padding: "11px 0" }}>NutriScan</a>
      <a href="#cases" className="kv-link" style={{ color: "#FFF6E6", textDecoration: "none", padding: "11px 0" }}>Case studies</a>
      <a href="#blog" className="kv-link" style={{ color: "#FFF6E6", textDecoration: "none", padding: "11px 0" }}>Blog</a>
      <a href="#ai" className="kv-link" style={{ color: "#FFF6E6", textDecoration: "none", padding: "11px 0" }}>Working with AI</a>
      <a href="#about" className="kv-link" style={{ color: "#FFF6E6", textDecoration: "none", padding: "11px 0" }}>About</a>
    </>
  );
}

/**
 * The home page's header: the name and the chapter links. It sits before <main>, so it is the page's banner landmark.
 * It stays pinned to the top of the window, so the way back up is always one tap away.
 * On a narrow page the pinned bar keeps the name and "Email me"; the chapter links sit in a row under it and scroll away.
 */
export function HomeHeader() {
  return (
    <>
      <header className="kv-topbar" style={{ background: "var(--kv-primary)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", height: 60, padding: "0 clamp(16px,4cqi,32px)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px 24px" }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 44, textDecoration: "none", color: "#FFF6E6" }}>
        <span aria-hidden="true" style={{ width: 36, height: 36, borderRadius: "18px 18px 11px 11px", background: "#FFD23F", boxShadow: "0 4px 0 #D19F0A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(22), lineHeight: 1, color: "var(--kv-ink)" }}>k</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(22), letterSpacing: "-0.02em" }}>Keval Panwala</span>
      </a>
          <div style={{ display: "flex", alignItems: "center", gap: "0 24px", fontSize: 16, fontWeight: 600 }}>
            <nav aria-label="Chapters" className="kv-topbar-links"><ChapterLinks /></nav>
            <a href={links.email} className="kv-press" style={{ textDecoration: "none", background: "#FFF6E6", color: "var(--kv-ink)", fontWeight: 800, padding: "10px 20px", borderRadius: "22px 22px 14px 14px", boxShadow: "0 4px 0 #C9BFA6", whiteSpace: "nowrap" }}>Email me</a>
          </div>
        </div>
      </header>
      <nav aria-label="Chapters" className="kv-chapters-row"><ChapterLinks /></nav>
      <HeaderSpy />
    </>
  );
}

export function Hero({ live }: { live: LiveData }) {
  return (
    <section className="kv-hero" style={{ background: "var(--kv-primary)" }}>
      <div className="kv-hero-main" style={{ maxWidth: 1240, margin: "0 auto", padding: "40px clamp(16px,4cqi,32px) 56px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 44 }}>
        <div className="kv-hero-copy" style={{ flex: "1 1 380px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <Eyebrow as="div" color="#FFD23F">Software Engineer · Bengaluru</Eyebrow>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: -14, fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>
            <Icon size={18} stroke="#FFD23F" strokeWidth={2.4} style={{ flex: "0 0 18px" }}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></Icon>
            <span>Targeting AI Engineer and Forward Deployed Engineer roles.</span>
          </div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(46, "5.6cqi", 80), lineHeight: 0.94, letterSpacing: "-0.035em", textWrap: "balance" }}>Hand me the problem.</h1>
          <p style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: fsClamp(22, "2.2cqi", 30), lineHeight: 1.15, letterSpacing: "-0.01em", color: "#FFD23F", textWrap: "balance" }}>Software engineer on NutriScan, a live AI nutrition app on iOS and Android in 12 languages. I build the app, the native code, the backend and the AI.</p>
          <ul className="kv-hero-stats" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "10px 32px" }}>
            {heroStats.map((stat) => (
              <li key={stat.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(40), lineHeight: 1, letterSpacing: "-0.04em" }}>{stat.value}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>{stat.label}</span>
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 16px" }}>
            <a href={links.email} className="kv-press" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", background: "#FFD23F", color: "var(--kv-ink)", fontWeight: 800, fontSize: 18, lineHeight: "24px", padding: "15px 26px", borderRadius: "30px 30px 18px 18px", boxShadow: "0 5px 0 #D19F0A,0 16px 24px rgba(var(--kv-glow-rgb),0.4)" }}>
              <Icon size={22} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7.5l8.5 6 8.5-6" /></Icon>
              <span>Email me</span>
            </a>
            <Link href={links.resume} prefetch={false} className="kv-press" style={{ textDecoration: "none", color: "#FFF6E6", fontWeight: 800, fontSize: 18, lineHeight: "24px", padding: "13px 24px", border: "2px solid #FFF6E6", borderRadius: "30px 30px 18px 18px" }}>Read my resume</Link>
          </div>
          <div style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 12, background: "var(--kv-deep)", borderRadius: "24px 24px 14px 14px", padding: "12px 20px 12px 16px" }}>
            <span aria-hidden="true" style={{ flex: "0 0 10px", width: 10, height: 10, borderRadius: 5, background: "#3DDBA5", animation: "kvpulse 1.6s ease-in-out infinite" }} />
            <span style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontWeight: 700, fontSize: 16, lineHeight: "22px" }}>Latest release: NutriScan {live.version} on {live.releaseDate}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-soft)" }}>from the App Store, checked hourly</span>
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0 18px", marginTop: -14, fontSize: 15, lineHeight: "22px", fontWeight: 600 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 400, fontSize: 14, color: "var(--kv-soft)" }}>Get the app:</span>
            <a href={links.playStore} style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>Google Play</a>
            <a href={links.appStore} style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>App Store</a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0 22px", fontSize: 16, fontWeight: 600 }}>
            <a href={links.linkedin} style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>LinkedIn</a>
            <a href={links.github} style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>GitHub</a>
            <a href={links.x} style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>X</a>
          </div>
        </div>
        <HeroDevices
          live={live}
          screens={{
            nutri: <NutriApp />,
            lost: <LostDayApp />,
            water: <WaterApp />,
            updates: <UpdatesApp />,
            habits: <HabitsApp />,
            guards: <GuardsApp />,
            about: <AboutApp />,
            mail: <MailApp />,
          }}
        />
      </div>
      <div style={{ width: "100%", boxSizing: "border-box", maxWidth: 1304, margin: "0 auto", padding: "0 clamp(16px,4cqi,32px) 36px" }}>
        <div style={{ borderTop: "2px solid var(--kv-line)", paddingTop: 12, display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <Eyebrow color="var(--kv-soft)">Where I've worked</Eyebrow>
            <a href="#path" style={{ flex: "0 0 auto", color: "#FFD23F", fontWeight: 700, fontSize: 16, lineHeight: "22px", padding: "11px 0", textUnderlineOffset: 4 }}>Roles and dates</a>
          </div>
          <p style={{ margin: 0, fontWeight: 600, fontSize: 16, lineHeight: "24px" }}>{workplaces.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
