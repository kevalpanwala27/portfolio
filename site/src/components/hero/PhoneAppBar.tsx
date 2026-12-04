import { Icon } from "@/components/ui/Icon";

interface PhoneAppBarProps {
  /** "3 of 8" */
  position: string;
  onHome: () => void;
  onNext: () => void;
}

/** Top bar of an open app: back to the home screen, or on to the next app. */
export function PhoneAppBar({ position, onHome, onNext }: PhoneAppBarProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 14 }}>
      <button type="button" onClick={onHome} style={{ font: "inherit", fontSize: 15, lineHeight: "20px", fontWeight: 700, cursor: "pointer", minHeight: 44, padding: "0 16px 0 10px", border: 0, borderRadius: "22px 22px 14px 14px", background: "var(--kv-ink)", color: "#FFF6E6", display: "flex", alignItems: "center", gap: 6 }}>
        <Icon size={20} stroke="#FFF6E6" strokeWidth={2.4}><path d="M14.5 6l-6 6 6 6" /></Icon>
        <span>Home</span>
      </button>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: "20px", color: "var(--kv-muted)" }}>{position}</span>
      <button type="button" onClick={onNext} style={{ font: "inherit", fontSize: 15, lineHeight: "20px", fontWeight: 700, cursor: "pointer", minHeight: 44, padding: "0 10px 0 16px", border: "2px solid var(--kv-ink)", borderRadius: "22px 22px 14px 14px", background: "#FFFFFF", color: "var(--kv-ink)", display: "flex", alignItems: "center", gap: 6 }}>
        <span>Next app</span>
        <Icon size={20} stroke="var(--kv-ink)" strokeWidth={2.4}><path d="M9.5 6l6 6-6 6" /></Icon>
      </button>
    </div>
  );
}
