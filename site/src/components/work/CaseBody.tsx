import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CaseStudy } from "@/content/caseStudies";
import { slugify } from "@/lib/site";
import { fs, fsClamp, lh } from "@/lib/type";

const LIMITS_ID = "limits";

/**
 * The long text of a case page: a short contents list, the sections in order, then the caveats.
 * Type is set for reading: 18px on a 640px column, which is about 70 characters a line.
 */
export function CaseBody({ study, marker }: { study: CaseStudy; marker: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "28px 64px" }}>
      <nav aria-label="On this page" className="no-print" style={{ flex: "0 1 230px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        <Eyebrow as="div" color="var(--kv-muted)">On this page</Eyebrow>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", fontWeight: 700, fontSize: 16, lineHeight: "22px" }}>
          {study.sections.map((section) => (
            <li key={section.heading} style={{ borderTop: "1px solid #E7DCC3" }}>
              <a href={`#${slugify(section.heading)}`} style={{ display: "block", padding: "11px 0", color: "var(--kv-ink)", textDecoration: "none" }}>{section.heading}</a>
            </li>
          ))}
          <li style={{ borderTop: "1px solid #E7DCC3", borderBottom: "1px solid #E7DCC3" }}>
            <a href={`#${LIMITS_ID}`} style={{ display: "block", padding: "11px 0", color: "var(--kv-ink)", textDecoration: "none" }}>Limits of what I measured</a>
          </li>
        </ol>
      </nav>
      <article style={{ flex: "1 1 480px", minWidth: 0, maxWidth: 640, display: "flex", flexDirection: "column", gap: 44 }}>
        {study.sections.map((section) => (
          <section key={section.heading} id={slugify(section.heading)} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3cqi", 36), lineHeight: 1.05, letterSpacing: "-0.03em" }}>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} style={{ margin: 0, fontSize: 18, lineHeight: 1.65 }}>{paragraph}</p>
            ))}
            {section.bullets ? (
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12, fontSize: 18, lineHeight: 1.6 }}>
                {section.bullets.map((bullet) => (
                  <li key={bullet} style={{ display: "flex", gap: 14 }}>
                    <span aria-hidden="true" style={{ flex: "0 0 12px", width: 12, height: 12, marginTop: 9, borderRadius: "6px 6px 3px 3px", background: marker }} />
                    <span style={{ minWidth: 0 }}>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section id={LIMITS_ID} style={{ background: "#FFFFFF", border: "2px dashed var(--kv-muted)", borderRadius: 28, padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fs(24), lineHeight: lh(24, 28), letterSpacing: "-0.02em" }}>Limits of what I measured</h2>
          <ul style={{ margin: 0, padding: "0 0 0 20px", display: "flex", flexDirection: "column", gap: 8, fontSize: 15, lineHeight: "23px", color: "var(--kv-text)" }}>
            {study.caveats.map((caveat) => (
              <li key={caveat}>{caveat}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
