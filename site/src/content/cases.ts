// Data behind the case-study demos and charts.

/** Sydney demo: swiping back one day at a time from Mon 5 Oct 2026. */
export const sydneySwipes = {
  steps: ["Today", "1 swipe back", "2 swipes back", "3 swipes back", "4 swipes back"],
  /** Old code subtracted 24 hours. 4 Oct was 23 hours long, so it was skipped. */
  oldCode: ["Mon 5 Oct", "Sat 3 Oct", "Fri 2 Oct", "Thu 1 Oct", "Wed 30 Sep"],
  /** The fix steps by calendar date. */
  fixed: ["Mon 5 Oct", "Sun 4 Oct", "Sat 3 Oct", "Fri 2 Oct", "Thu 1 Oct"],
  /** Index of the swipe that lands on the wrong day in the old code. */
  brokenStep: 1,
} as const;

/** Water widget: undo goes back this many sips. Older sips are folded into the total. */
export const WATER_UNDO_DEPTH = 20;

/** Health sync demo: 9 data types, coloured by the lane they run in after the fix. */
export const syncBlocks = [
  { n: 1, color: "#3DDBA5" },
  { n: 2, color: "#3DDBA5" },
  { n: 3, color: "#3DDBA5" },
  { n: 4, color: "#5CC8FF" },
  { n: 5, color: "#5CC8FF" },
  { n: 6, color: "#5CC8FF" },
  { n: 7, color: "#FFD23F" },
  { n: 8, color: "#FFD23F" },
  { n: 9, color: "#FFD23F" },
];

export const syncBuilds = {
  oneLane: { time: "not timed", note: "Old build. 9 data types, one after another." },
  threeLanes: { time: "7.1 s", note: "Final build. 3 lanes that never sit idle. My first version, in fixed groups of three, took 12.4 s." },
} as const;

export type StageKind = "other" | "plan" | "db" | "model";

export const stageColors: Record<StageKind, string> = {
  other: "var(--kv-soft)",
  plan: "var(--kv-mid)",
  db: "#FFD23F",
  model: "#FF6B57",
};

export interface ChatStage {
  name: string;
  seconds: number;
  kind: StageKind;
}

/** One 54 s NutriBites answer, stage by stage. Rounded, from one trace. */
export const chatStages: ChatStage[] = [
  { name: "start", seconds: 1.3, kind: "other" },
  { name: "planner", seconds: 1.5, kind: "plan" },
  { name: "query", seconds: 1.2, kind: "db" },
  { name: "model writes SQL", seconds: 29, kind: "model" },
  { name: "query", seconds: 1.3, kind: "db" },
  { name: "planner again", seconds: 6.4, kind: "plan" },
  { name: "3 queries and 4 fetches", seconds: 6.2, kind: "db" },
  { name: "answer", seconds: 5, kind: "other" },
  { name: "save", seconds: 0.9, kind: "other" },
];

/** Counts per read, before and after: network round trips, and requests for the planned-meal read. From the code and notes, not a timed run. */
export const chatReads = [
  { name: "Network round trips per database read", before: 5, after: 3 },
  { name: "Requests for the planned-meal read", before: 4, after: 1 },
];

/** Both read charts share one scale: the slowest read fills the bar. */
export const slowestChatRead = Math.max(...chatReads.map((r) => r.before));
