import type { ReactNode } from "react";

interface FactRowProps {
  /** Short label in the left column: What, Cause, Fix, Proof. */
  label: string;
  /** Width of the label column in px. */
  labelWidth: number;
  /** Tighter spacing, used inside the phone. */
  compact?: boolean;
  /** For rows on a dark tile. */
  dark?: boolean;
  /** Bold value, used for the fix. */
  strong?: boolean;
  children: ReactNode;
}

/** One "label: value" row of a case study, with a hairline above it. */
export function FactRow({ label, labelWidth, compact = false, dark = false, strong = false, children }: FactRowProps) {
  return (
    <div style={{ display: "flex", gap: compact ? 12 : 14, padding: compact ? "9px 0" : "10px 0", borderTop: `1px solid ${dark ? "var(--kv-shade)" : "#E7DCC3"}` }}>
      <span style={{ flex: `0 0 ${labelWidth}px`, fontFamily: "var(--font-mono)", fontSize: 14, color: dark ? "var(--kv-soft)" : "var(--kv-muted)" }}>{label}</span>
      <span style={{ minWidth: 0, fontWeight: strong ? 700 : undefined }}>{children}</span>
    </div>
  );
}
