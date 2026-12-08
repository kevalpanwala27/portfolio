import { Icon } from "@/components/ui/Icon";
import { months, peakMonthCommits } from "@/content/activity";
import { commitTotal } from "@/content/live";
import type { PhoneAppId } from "@/hooks/usePhoneApps";
import type { LiveData } from "@/lib/live";
import { barPx, formatCount } from "@/lib/chart";

interface PhoneHomeProps {
  live: LiveData;
  onOpen: (id: PhoneAppId) => void;
  /** True until the first app has been opened: the icons, the bars and the meter settle in once (globals.css, "Motion" 7). */
  intro?: boolean;
}

/** The phone's home screen: three widgets, the eight app icons and two shortcuts. */
export function PhoneHome({ live, onOpen, intro = false }: PhoneHomeProps) {
  return (
    <div className={intro ? "kv-intro" : undefined} style={{ height: 700, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, height: 30 }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 19, lineHeight: "30px", letterSpacing: "-0.02em" }}>kevOS</span>
        <span style={{ display: "flex", alignItems: "center", gap: 7, height: 28, padding: "0 12px", borderRadius: "14px 14px 9px 9px", background: "#FFFFFF", boxShadow: "0 2px 6px rgba(var(--kv-ink-rgb),0.12)", fontSize: 14, lineHeight: "18px", fontWeight: 700 }}>
          <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 4, background: "#1BA277" }} />
          <span>Open to roles</span>
        </span>
      </div>
      <div style={{ height: 160, boxSizing: "border-box", background: "var(--kv-ink)", color: "#FFF6E6", border: "4px solid #FFFFFF", borderRadius: 30, padding: "14px 16px", display: "flex", gap: 14, transform: "rotate(-1.2deg)", boxShadow: "0 10px 18px rgba(var(--kv-ink-rgb),0.22)" }}>
        <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px", color: "var(--kv-soft)" }}>commits</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 48, lineHeight: "48px", letterSpacing: "-0.03em", color: "#FFD23F" }}>{formatCount(commitTotal)}</div>
          <div style={{ fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>in one year</div>
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 6 }}>
          <div role="img" aria-label={`Bar chart of commits per month, December 2025 to December 2026. September was the highest month with ${peakMonthCommits}.`} className="kv-intro-bars" style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 86 }}>
            {months.map((m, i) => (
              <div key={i} style={{ flex: "1 1 0", height: barPx(m.commits, peakMonthCommits, 86, 6), background: m.isPeak ? "#FFD23F" : "var(--kv-mid)", borderRadius: "5px 5px 2px 2px" }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 6, fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>
            <span style={{ color: "var(--kv-soft)" }}>per month</span>
            <span style={{ color: "#FFD23F" }}>peak {peakMonthCommits}</span>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, height: 120 }}>
        <div style={{ flex: "1 1 0", minWidth: 0, boxSizing: "border-box", background: "#3DDBA5", border: "4px solid #FFFFFF", borderRadius: 30, padding: "10px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between", transform: "rotate(1.4deg)", boxShadow: "0 10px 18px rgba(var(--kv-ink-rgb),0.18)" }}>
          <div style={{ fontSize: 14, lineHeight: "18px", fontWeight: 700 }}>active days</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 40, lineHeight: "40px", letterSpacing: "-0.03em" }}>276</span>
            <span style={{ fontSize: 14, lineHeight: "18px", fontWeight: 600 }}>of 363</span>
          </div>
          <div aria-hidden="true" style={{ height: 8, borderRadius: 4, background: "#1BA277" }}><div className="kv-intro-meter" style={{ width: "76%", height: 8, borderRadius: 4, background: "var(--kv-ink)" }} /></div>
        </div>
        <div style={{ flex: "1 1 0", minWidth: 0, boxSizing: "border-box", background: "#FF7EB0", border: "4px solid #FFFFFF", borderRadius: 30, padding: "10px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between", transform: "rotate(-1.6deg)", boxShadow: "0 10px 18px rgba(var(--kv-ink-rgb),0.18)" }}>
          <div style={{ fontSize: 14, lineHeight: "18px", fontWeight: 700 }}>latest release</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 34, lineHeight: "40px", letterSpacing: "-0.03em" }}>{live.version}</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "18px" }}>{live.releaseDate}</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, marginTop: 4, fontSize: 14, lineHeight: "20px", fontWeight: 700, color: "var(--kv-muted)" }}>
        <Icon size={18} stroke="var(--kv-muted)" strokeWidth={2.2}><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="8.5" /></Icon>
        <span>Tap an app. All eight open.</span>
      </div>
      <div className="kv-intro-icons" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "12px 6px" }}>
        <button type="button" onClick={() => onOpen("nutri")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#B79CFF", boxShadow: "0 5px 0 #7F5FD6,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M4 8V5a1 1 0 0 1 1-1h3" /><path d="M16 4h3a1 1 0 0 1 1 1v3" /><path d="M20 16v3a1 1 0 0 1-1 1h-3" /><path d="M8 20H5a1 1 0 0 1-1-1v-3" /><circle cx="12" cy="12" r="3.5" /></Icon>
          </span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>NutriScan</span>
        </button>
        <button type="button" onClick={() => onOpen("lost")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#FF7EB0", boxShadow: "0 5px 0 #D24A80,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16" /><path d="M8.5 3v4" /><path d="M15.5 3v4" /><path d="M10 15h4" /></Icon>
          </span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>Lost Day</span>
        </button>
        <button type="button" onClick={() => onOpen("water")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#5CC8FF", boxShadow: "0 5px 0 #2291CC,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M12 3c3.5 4 6 6.8 6 10a6 6 0 0 1-12 0c0-3.2 2.5-6 6-10z" /></Icon></span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>Water</span>
        </button>
        <button type="button" onClick={() => onOpen("updates")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#B8E04A", boxShadow: "0 5px 0 #86AB1F,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><circle cx="12" cy="12" r="8.5" /><path d="M12 16V8.5" /><path d="M8.5 11.5L12 8l3.5 3.5" /></Icon>
          </span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>Updates</span>
        </button>
        <button type="button" onClick={() => onOpen("habits")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#FF8A3D", boxShadow: "0 5px 0 #C85A12,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.4}><path d="M5 20v-7" /><path d="M12 20V5" /><path d="M19 20V10" /></Icon></span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>Habits</span>
        </button>
        <button type="button" onClick={() => onOpen("guards")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#FF6B57", boxShadow: "0 5px 0 #C63E2C,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><path d="M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.500-7.500-5-7.500-9.500V6L12 3z" /><path d="M9 12l2.200 2.200L15 10" /></Icon>
          </span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>Guards</span>
        </button>
        <button type="button" onClick={() => onOpen("about")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#FFD23F", boxShadow: "0 5px 0 #D19F0A,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-6 7.500-6s6.500 2 7.500 6" /></Icon></span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>About</span>
        </button>
        <button type="button" onClick={() => onOpen("mail")} style={{ font: "inherit", background: "none", border: 0, margin: 0, padding: 0, cursor: "pointer", minHeight: 95, display: "flex", flexDirection: "column", alignItems: "center", gap: 11, color: "var(--kv-ink)" }}>
          <span aria-hidden="true" style={{ width: 64, height: 64, borderRadius: "32px 32px 20px 20px", background: "#3DDBA5", boxShadow: "0 5px 0 #1BA277,0 12px 14px rgba(var(--kv-ink-rgb),0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={30} stroke="var(--kv-ink)" strokeWidth={2.2}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7.5l8.5 6 8.5-6" /></Icon></span>
          <span style={{ fontSize: 14, lineHeight: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>Mail</span>
        </button>
      </div>
      <div style={{ display: "flex", gap: 6, height: 40 }}>
        <a href="#blog" className="kv-press" style={{ flex: "1 1 auto", minWidth: 0, boxSizing: "border-box", height: 44, margin: "-2px 0", display: "flex", alignItems: "center", gap: 7, padding: "0 10px 0 7px", textDecoration: "none", background: "#FFFFFF", color: "var(--kv-ink)", borderRadius: "22px 22px 14px 14px", boxShadow: "0 2px 6px rgba(var(--kv-ink-rgb),0.12)", fontSize: 14, lineHeight: "18px", fontWeight: 700 }}>
          <span aria-hidden="true" style={{ flex: "0 0 32px", width: 32, height: 30, borderRadius: "16px 16px 10px 10px", background: "#FFD23F", boxShadow: "0 3px 0 #D19F0A", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={18} stroke="var(--kv-ink)" strokeWidth={2.4}><rect x="5" y="3" width="14" height="18" rx="2.5" /><path d="M9 8h6" /><path d="M9 12h6" /><path d="M9 16h3" /></Icon></span>
          <span style={{ whiteSpace: "nowrap" }}>Notes</span>
        </a>
        <a href="#reports" className="kv-press" style={{ flex: "1 1 auto", minWidth: 0, boxSizing: "border-box", height: 44, margin: "-2px 0", display: "flex", alignItems: "center", gap: 7, padding: "0 10px 0 7px", textDecoration: "none", background: "#FFFFFF", color: "var(--kv-ink)", borderRadius: "22px 22px 14px 14px", boxShadow: "0 2px 6px rgba(var(--kv-ink-rgb),0.12)", fontSize: 14, lineHeight: "18px", fontWeight: 700 }}>
          <span aria-hidden="true" style={{ flex: "0 0 32px", width: 32, height: 30, borderRadius: "16px 16px 10px 10px", background: "#5CC8FF", boxShadow: "0 3px 0 #2291CC", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={18} stroke="var(--kv-ink)" strokeWidth={2.4}><path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M14 3v5h5" /></Icon></span>
          <span style={{ whiteSpace: "nowrap" }}>Files</span>
        </a>
        <a href="#skills" className="kv-press" style={{ flex: "1 1 auto", minWidth: 0, boxSizing: "border-box", height: 44, margin: "-2px 0", display: "flex", alignItems: "center", gap: 7, padding: "0 10px 0 7px", textDecoration: "none", background: "#FFFFFF", color: "var(--kv-ink)", borderRadius: "22px 22px 14px 14px", boxShadow: "0 2px 6px rgba(var(--kv-ink-rgb),0.12)", fontSize: 14, lineHeight: "18px", fontWeight: 700 }}>
          <span aria-hidden="true" style={{ flex: "0 0 32px", width: 32, height: 30, borderRadius: "16px 16px 10px 10px", background: "#B8E04A", boxShadow: "0 3px 0 #86AB1F", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={18} stroke="var(--kv-ink)" strokeWidth={2.4}><path d="M4 8h16" /><path d="M4 16h16" /><circle cx="9" cy="8" r="2.4" fill="#B8E04A" /><circle cx="15" cy="16" r="2.4" fill="#B8E04A" /></Icon></span>
          <span style={{ whiteSpace: "nowrap" }}>Settings</span>
        </a>
      </div>
      <a href="#handme" className="kv-press" style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 52, textDecoration: "none", background: "var(--kv-ink)", color: "#FFF6E6", fontWeight: 700, fontSize: 15, borderRadius: "26px 26px 18px 18px" }}>
        <span>The long version is below</span>
        <Icon size={20} stroke="#FFD23F" strokeWidth={2.4}><path d="M12 5v14" /><path d="M6 13l6 6 6-6" /></Icon>
      </a>
    </div>
  );
}
