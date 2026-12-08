import Link from "next/link";
import { caseApps } from "@/components/cases/caseApps";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import type { CaseStudy } from "@/content/caseStudies";
import { links } from "@/content/links";
import { fsClamp } from "@/lib/type";

/** The way out of a case page: on to the next case, or back to the list of all seven. */
export function NextCase({ next }: { next: CaseStudy }) {
  const app = caseApps[next.slug];
  return (
    <nav aria-label="More case studies" className="no-print" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Link href={`/work/${next.slug}`} className="kv-press kv-lift" style={{ background: "var(--kv-ink)", color: "#FFF6E6", borderRadius: 44, padding: "clamp(20px,3cqi,36px)", boxShadow: "0 8px 0 var(--kv-primary)", textDecoration: "none", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px 32px" }}>
        <span style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span aria-hidden="true" style={{ flex: "0 0 48px", width: 48, height: 48, borderRadius: "24px 24px 15px 15px", background: app.color, boxShadow: `0 4px 0 ${app.shade}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={24} stroke="var(--kv-ink)" strokeWidth={2.2}>{app.icon}</Icon>
            </span>
            <Eyebrow color="#FFD23F">Next case</Eyebrow>
          </span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3.6cqi", 48), lineHeight: 1.02, letterSpacing: "-0.03em", textWrap: "balance" }}>{next.title}</span>
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "4.4cqi", 60), lineHeight: 0.95, letterSpacing: "-0.04em", color: app.color }}>{next.headline.value}</span>
          <Icon size={36} stroke="#FFD23F" strokeWidth={2.4} className="kv-arrow" style={{ flex: "0 0 36px" }}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></Icon>
        </span>
      </Link>
      <Link href={links.work} className="kv-press" style={{ alignSelf: "flex-start", boxSizing: "border-box", minHeight: 44, padding: "0 18px", display: "flex", alignItems: "center", textDecoration: "none", border: "2px solid var(--kv-ink)", borderRadius: "22px 22px 14px 14px", background: "#FFFFFF", color: "var(--kv-ink)", fontWeight: 700, fontSize: 16, lineHeight: "20px" }}>All seven case studies</Link>
    </nav>
  );
}
