// "Reports and tools I build with Claude".
// The business pages are shown closed: a title and one line each, never their contents.

export interface ClosedDoc {
  kind: string;
  title: string;
  line: string;
  built: string;
  date: string;
  color: string;
  shade: string;
}

export const closedDocs: ClosedDoc[] = [
  {
    kind: "dashboard",
    title: "Revenue sources dashboard",
    line: "Where paying users come from, by platform, country and channel.",
    built: "Built from the production database and the subscription platform, in 14 datasets, all read-only.",
    date: "Dec 2026",
    color: "#5CC8FF",
    shade: "#2291CC",
  },
  {
    kind: "review",
    title: "Ads review",
    line: "How many users the ads really bring.",
    built: "Checked against our own database.",
    date: "Dec 2026",
    color: "#FFD23F",
    shade: "#D19F0A",
  },
  {
    kind: "table on request",
    title: "Daily business snapshot",
    line: "One table from three systems, made when I ask for it.",
    built: "It reads all three and writes to none.",
    date: "On request",
    color: "#3DDBA5",
    shade: "#1BA277",
  },
];

/** Before and after test: median scan time over the replayed scans (estimated end to end), in seconds. */
export const replaySpeed = [
  { name: "Before", seconds: 26.8, color: "#FF6B57", labelColor: "#FFF6E6" },
  { name: "After", seconds: 16.4, color: "#3DDBA5", labelColor: "#3DDBA5" },
];

export const slowestReplay = Math.max(...replaySpeed.map((r) => r.seconds));

/** Hard cases passing, out of 51, before and after the speed-up. */
export const hardCases = { total: 51, passedBefore: 46, passedAfter: 41 } as const;

/** "Design before code": screens drawn from the app's real components. */
export const mockScreens = [
  { name: "Units settings", color: "#B8E04A" },
  { name: "Body measurements", color: "#5CC8FF" },
  { name: "New diet-plan goals", color: "#FFD23F" },
  { name: "Calories-burned ring", color: "#FF8A3D" },
  { name: "Club post and comments", color: "#B79CFF" },
];
