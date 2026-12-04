import type { ReactNode } from "react";
import { ChatTimeline } from "@/components/cases/ChatTimeline";
import { LanesDemo } from "@/components/cases/LanesDemo";
import { SydneyDemo } from "@/components/cases/SydneyDemo";
import { WaterDemo } from "@/components/cases/WaterDemo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CaseDemo } from "@/content/caseStudies";
import { fsClamp } from "@/lib/type";

interface DemoCopy {
  title: string;
  line: string;
  /** Small print under the line. */
  note?: string;
  /** The home page's own component for this case. */
  demo: ReactNode;
  /** The lanes demo is drawn for a dark tile. */
  dark?: boolean;
}

const demos: Record<Exclude<CaseDemo, "chat-timeline">, DemoCopy> = {
  sydney: {
    title: "Swipe back from Mon 5 Oct",
    line: "Switch between the old code and the fix, and watch which days a swipe back reaches.",
    demo: <SydneyDemo />,
  },
  water: {
    title: "Tap while offline",
    line: "Go offline, tap a few times, then go back online. The taps wait in the queue, then the saved total catches up.",
    note: "Note: a working model of the queue, not the widget itself.",
    demo: <WaterDemo />,
  },
  lanes: {
    title: "One queue or three lanes",
    line: "Nine data types, in one queue or split over three lanes.",
    note: "Note: 12.4 s was my first version of the speed-up and 7.1 s the final one, both on one Android test phone. The old build was never timed.",
    demo: <LanesDemo />,
    dark: true,
  },
};

/** The interactive piece from the home page, shown again on the case's own page. The components are shared, not copied. */
export function CaseDemoPanel({ demo }: { demo: CaseDemo }) {
  if (demo === "chat-timeline") {
    return (
      <section id="demo" aria-label="Stage timeline">
        <ChatTimeline />
      </section>
    );
  }
  const { title, line, note, demo: component, dark = false } = demos[demo];
  return (
    <section id="demo" aria-label="Demo" style={{ background: dark ? "var(--kv-ink)" : "#FFFFFF", color: dark ? "#FFF6E6" : "var(--kv-ink)", borderRadius: 48, padding: "clamp(18px,3cqi,40px)", boxShadow: dark ? "0 8px 0 var(--kv-primary)" : "0 8px 0 #E7DCC3,0 30px 40px rgba(var(--kv-ink-rgb),0.08)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "28px 48px" }}>
      <div style={{ flex: "1 1 300px", minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        <Eyebrow as="div" color={dark ? "var(--kv-soft)" : "var(--kv-muted)"}>Demo · try it</Eyebrow>
        <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: fsClamp(28, "3.2cqi", 42), lineHeight: 1.02, letterSpacing: "-0.03em" }}>{title}</h2>
        <p style={{ margin: 0, maxWidth: 460, fontSize: 18, lineHeight: 1.5 }}>{line}</p>
        {note ? <p style={{ margin: 0, maxWidth: 460, fontSize: 14, lineHeight: "20px", color: dark ? "var(--kv-soft)" : "var(--kv-muted)" }}>{note}</p> : null}
      </div>
      {component}
    </section>
  );
}
