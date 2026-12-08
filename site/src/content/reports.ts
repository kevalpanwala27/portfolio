// "Reports and tools I build with Claude".
// The replay test is drawn in full. The business pages are named in one line and never show their contents.

/** Before and after test: median scan time over the replayed scans (estimated end to end), in seconds. */
export const replaySpeed = [
  { name: "Before", seconds: 26.8, color: "#FF6B57", labelColor: "#FFF6E6" },
  { name: "After", seconds: 16.4, color: "#3DDBA5", labelColor: "#3DDBA5" },
];

export const slowestReplay = Math.max(...replaySpeed.map((r) => r.seconds));

/** Hard cases passing, out of 51, before and after the speed-up. */
export const hardCases = { total: 51, passedBefore: 46, passedAfter: 41 } as const;
