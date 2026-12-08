import Link from "next/link";
import { Chapter } from "@/components/ui/Chapter";
import { CopyEmail } from "@/components/home/CopyEmail";
import { Icon } from "@/components/ui/Icon";
import { copyEmail, emailAddress } from "@/content/contact";
import { links } from "@/content/links";
import { fsClamp } from "@/lib/type";

export function Contact() {
  return (
    <Chapter id="contact" background="var(--kv-primary)" color="#FFF6E6" paddingTop={140} paddingBottom={150} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, textAlign: "center" }}>
      <div style={{ position: "relative", width: 104, height: 104, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, width: 104, height: 104, borderRadius: 52, border: "3px solid #3DDBA5", boxSizing: "border-box", animation: "kvring 1.8s ease-out infinite" }} />
        <span aria-hidden="true" style={{ position: "relative", width: 88, height: 88, borderRadius: "44px 44px 28px 28px", background: "#3DDBA5", boxShadow: "0 6px 0 #1BA277", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={40} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Icon>
        </span>
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#FFD23F" }}>Incoming call · your next engineer</div>
      <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(42, "7.8cqi", 104), lineHeight: 0.92, letterSpacing: "-0.045em", textWrap: "balance" }}>Hiring an AI or Forward Deployed Engineer? <span style={{ color: "#FFD23F" }}>Email me.</span></h2>
      <p style={{ margin: 0, maxWidth: 640, fontSize: "clamp(19px,1.9cqi,23px)", lineHeight: 1.45 }}>I can walk you through any of this live: a case study, how the widget works, or my agent setup.</p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "18px 16px", maxWidth: "100%" }}>
      <a href={links.email} className="kv-press" style={{ display: "flex", alignItems: "center", gap: 12, maxWidth: "100%", boxSizing: "border-box", textDecoration: "none", background: "#FFD23F", color: "var(--kv-ink)", fontWeight: 800, fontSize: "clamp(18px,2.4cqi,28px)", lineHeight: 1.2, padding: "20px clamp(22px,3.4cqi,40px)", borderRadius: "40px 40px 24px 24px", boxShadow: "0 7px 0 #D19F0A,0 24px 36px rgba(var(--kv-glow-rgb),0.45)", overflowWrap: "anywhere" }}>
        <Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2} style={{ flex: "0 0 28px" }}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7.5l8.5 6 8.5-6" /></Icon>
        <span>{emailAddress}</span>
      </a>
      <CopyEmail address={emailAddress} words={copyEmail} />
      </div>
      <div className="kv-contact-links" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "0 28px", fontSize: 18, fontWeight: 700 }}>
        <Link href={links.resume} prefetch={false} className="kv-link" style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>Read my resume</Link>
        <a href={links.linkedin} className="kv-link" style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>LinkedIn</a>
        <a href={links.github} className="kv-link" style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>GitHub</a>
        <a href={links.x} className="kv-link" style={{ color: "#FFF6E6", padding: "11px 0", textUnderlineOffset: 4 }}>X</a>
      </div>
    </Chapter>
  );
}
