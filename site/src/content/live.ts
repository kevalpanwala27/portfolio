// The App Store listing, which changes after a deploy, and the commit counts, which do not.
// `latestVersion` and `releaseDate` are the fallback: the pages read the current values through
// `getLiveData()` in src/lib/live, which returns these when the App Store cannot be reached.
// The commit numbers are fixed and dated: counted from git, 6 Dec 2025 to 3 Dec 2026.

export interface MonthlyCommits {
  /** Short month name, as shown under each bar. */
  month: string;
  commits: number;
}

/** Latest released NutriScan version on the App Store, as of 4 Dec 2026. */
export const latestVersion = "1.10.9";

/** Release date of `latestVersion`, already formatted for display. */
export const releaseDate = "3 Dec 2026";

/** Commits across all repositories, 6 Dec 2025 to 3 Dec 2026. A fixed, dated figure. */
export const commitTotal = 1110;

/** Commits per month, Dec 2025 to Dec 2026. The last entry is a partial month. */
export const monthlyCommits: MonthlyCommits[] = [
  { month: "Dec", commits: 60 },
  { month: "Jan", commits: 92 },
  { month: "Feb", commits: 75 },
  { month: "Mar", commits: 97 },
  { month: "Apr", commits: 93 },
  { month: "May", commits: 77 },
  { month: "Jun", commits: 90 },
  { month: "Jul", commits: 96 },
  { month: "Aug", commits: 86 },
  { month: "Sep", commits: 142 },
  { month: "Oct", commits: 126 },
  { month: "Nov", commits: 63 },
  { month: "Dec", commits: 13 },
];
