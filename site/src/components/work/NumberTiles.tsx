import type { CaseNumber } from "@/content/caseStudies";
import { fsClamp } from "@/lib/type";

/** The row of number tiles on a case page: one number, what it counts, and its caveat in small text. */
export function NumberTiles({ numbers }: { numbers: CaseNumber[] }) {
  return (
    <ul aria-label="The numbers" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(220px,100%),1fr))", gap: 20, alignItems: "stretch" }}>
      {numbers.map((number) => (
        <li key={`${number.value} ${number.label}`} style={{ background: "#FFFFFF", borderRadius: 36, padding: "22px 24px 22px", boxShadow: "0 8px 0 #E7DCC3", display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(34, "3.4cqi", 44), lineHeight: 1, letterSpacing: "-0.04em", color: "var(--kv-primary)", textWrap: "balance" }}>{number.value}</span>
          <span style={{ fontWeight: 700, fontSize: 17, lineHeight: "23px" }}>{number.label}</span>
          {number.note ? <span style={{ fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>{number.note}</span> : null}
        </li>
      ))}
    </ul>
  );
}
