import { caseApps } from "@/components/cases/caseApps";
import { AppBar } from "@/components/shell/AppBar";
import { Icon } from "@/components/ui/Icon";
import type { CaseStudy } from "@/content/caseStudies";
import { fsClamp } from "@/lib/type";

interface CaseHeaderProps {
  study: CaseStudy;
  /** "3 of 7" */
  position: string;
  next: CaseStudy;
}

/** A value of a few characters ("4 Oct", "5 calls") can be drawn much larger than "1.24 s to 0.04 s". */
const headlineSize = (value: string) => (value.length <= 7 ? "clamp(104px,21cqi,264px)" : "clamp(54px,10cqi,136px)");

/**
 * The top of a case page, drawn as the header of an opened app in the case's own colour:
 * the app bar, the stack and date, the title, the headline number and the summary.
 */
export function CaseHeader({ study, position, next }: CaseHeaderProps) {
  const app = caseApps[study.slug];
  return (
    <header style={{ background: app.color, color: "var(--kv-ink)", borderRadius: "0 0 clamp(28px,4cqi,56px) clamp(28px,4cqi,56px)", boxShadow: `0 10px 0 ${app.shade}` }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "18px clamp(16px,4cqi,32px) clamp(40px,5cqi,64px)", display: "flex", flexDirection: "column", gap: 22 }}>
        <AppBar back={{ href: `/#${app.anchor}`, label: "Case studies" }} position={position} next={{ href: `/work/${next.slug}`, label: "Next case", ariaLabel: `Next case: ${next.title}` }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 18 }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px 14px" }}>
            <span aria-hidden="true" style={{ flex: "0 0 56px", width: 56, height: 56, borderRadius: "28px 28px 18px 18px", background: "#FFF6E6", boxShadow: `0 5px 0 ${app.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={28} stroke="var(--kv-ink)" strokeWidth={2.2}>{app.icon}</Icon>
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", letterSpacing: "0.06em", textTransform: "uppercase" }}>{app.name} · {study.stack.join(", ")}</span>
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 15, lineHeight: "22px" }}>{study.date}</div>
        </div>
        <h1 style={{ margin: 0, maxWidth: 900, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4.6cqi", 64), lineHeight: 1, letterSpacing: "-0.035em", textWrap: "balance" }}>{study.title}</h1>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "10px 36px" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: headlineSize(study.headline.value), lineHeight: 0.86, letterSpacing: "-0.05em", textWrap: "balance" }}>{study.headline.value}</div>
          <div style={{ flex: "1 1 240px", minWidth: 0, maxWidth: 420, paddingBottom: 8, fontWeight: 700, fontSize: "clamp(18px,1.9cqi,22px)", lineHeight: 1.3 }}>{study.headline.label}</div>
        </div>
        <p style={{ margin: 0, maxWidth: 720, fontSize: "clamp(19px,1.9cqi,22px)", lineHeight: 1.5, fontWeight: 500 }}>{study.summary}</p>
      </div>
    </header>
  );
}
