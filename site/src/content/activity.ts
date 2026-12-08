// "How I work, measured": commit activity from git, 6 Dec 2025 to 3 Dec 2026.
import { monthlyCommits } from "./live";

export const peakMonthCommits = Math.max(...monthlyCommits.map((m) => m.commits));

export const months = monthlyCommits.map((entry, i) => ({
  ...entry,
  isPeak: entry.commits === peakMonthCommits,
  // the last month is still running, so its bar is drawn dashed
  isPartial: i === monthlyCommits.length - 1,
}));

const weekdayCounts = [
  { day: "Mon", commits: 176 },
  { day: "Tue", commits: 202 },
  { day: "Wed", commits: 212 },
  { day: "Thu", commits: 168 },
  { day: "Fri", commits: 183 },
  { day: "Sat", commits: 152 },
  { day: "Sun", commits: 12 },
];

export const peakWeekdayCommits = Math.max(...weekdayCounts.map((d) => d.commits));
const quietestWeekdayCommits = Math.min(...weekdayCounts.map((d) => d.commits));

export const weekdays = weekdayCounts.map((entry) => ({
  ...entry,
  isPeak: entry.commits === peakWeekdayCommits,
  isQuietest: entry.commits === quietestWeekdayCommits,
}));

const timeOfDayCounts = [
  { name: "Morning", commits: 152 },
  { name: "Afternoon", commits: 520 },
  { name: "Evening", commits: 336 },
  { name: "Night", commits: 97 },
];

export const peakTimeOfDayCommits = Math.max(...timeOfDayCounts.map((t) => t.commits));

export const timesOfDay = timeOfDayCounts.map((entry) => ({
  ...entry,
  isPeak: entry.commits === peakTimeOfDayCommits,
}));
