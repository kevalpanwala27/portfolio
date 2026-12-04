import type { ReactNode } from "react";

/** How one case study is drawn as an app: its name on the home page, its colours and its icon. */
export interface CaseApp {
  /** App name, as on the home page tile. */
  name: string;
  /** Tile colour and the darker colour of its bottom edge. */
  color: string;
  shade: string;
  /** Id of the case's tile in the home page chapter. */
  anchor: string;
  /** Icon shapes on a 24 by 24 grid, for <Icon>. */
  icon: ReactNode;
}

/** Keyed by case study slug. */
export const caseApps: Record<string, CaseApp> = {
  "sydney-missing-day": {
    name: "Lost Day",
    color: "#FF7EB0",
    shade: "#D24A80",
    anchor: "case-sydney",
    icon: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16" /><path d="M8.5 3v4" /><path d="M15.5 3v4" /><path d="M10 15h4" /></>,
  },
  "water-widget-offline-taps": {
    name: "Water",
    color: "#5CC8FF",
    shade: "#2291CC",
    anchor: "case-water",
    icon: <path d="M12 3c3.5 4 6 6.8 6 10a6 6 0 0 1-12 0c0-3.2 2.5-6 6-10z" />,
  },
  "health-sync-speed": {
    name: "Sync",
    color: "#3DDBA5",
    shade: "#1BA277",
    anchor: "case-sync",
    icon: <><path d="M4 11a8 8 0 0 1 14-4.5L20 8.5" /><path d="M20 4v4.5h-4.5" /><path d="M20 13a8 8 0 0 1-14 4.5L4 15.5" /><path d="M4 20v-4.5h4.5" /></>,
  },
  "heart-rate-crash": {
    name: "Crash Log",
    color: "#FF6B57",
    shade: "#C63E2C",
    anchor: "case-crash",
    icon: <path d="M2.5 12h4l2.5-6 4 12 2.5-6h6" />,
  },
  "scan-cancel-across-instances": {
    name: "Stop",
    color: "#B79CFF",
    shade: "#7F5FD6",
    anchor: "case-cancel",
    icon: <><circle cx="12" cy="12" r="8.5" /><rect x="9" y="9" width="6" height="6" rx="1" /></>,
  },
  "notion-slowdown": {
    name: "Slow Call",
    color: "#FFD23F",
    shade: "#D19F0A",
    anchor: "case-notion",
    icon: <><path d="M7 3h10" /><path d="M7 21h10" /><path d="M8 3c0 5 8 5 8 9s-8 4-8 9" /><path d="M16 3c0 5-8 5-8 9s8 4 8 9" /></>,
  },
  "ai-chat-latency": {
    name: "Slow Answer",
    color: "#B79CFF",
    shade: "#7F5FD6",
    anchor: "case-chat",
    icon: <><circle cx="12" cy="13.5" r="7" /><path d="M12 10v3.5l2.3 1.8" /><path d="M9.5 3h5" /></>,
  },
};
