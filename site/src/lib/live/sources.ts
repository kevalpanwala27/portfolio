// The one outside source behind the "live" values, the App Store listing, as plain functions with no imports,
// so `scripts/test-live.mjs` can run them in Node with a mocked fetch.
// The cached wrappers that the pages call are in ./index.ts.

export interface AppStoreRelease {
  /** Latest released version, such as "1.10.9". */
  version: string;
  /** Release date of that version, formatted like "3 Dec 2026". */
  releaseDate: string;
}

type Fetch = typeof fetch;

export const APP_STORE_LOOKUP_URL = "https://itunes.apple.com/lookup?bundleId=app.nutriscan&country=in";
export const TIMEOUT_MS = 4000;

const BUNDLE_ID = "app.nutriscan";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

/** "2026-12-03T03:49:58Z" -> "3 Dec 2026". The day is the one in India, where the listing is read. */
export function formatReleaseDate(iso: string): string | null {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return null;
  const local = new Date(time + IST_OFFSET_MS);
  return `${local.getUTCDate()} ${MONTHS[local.getUTCMonth()]} ${local.getUTCFullYear()}`;
}

/** -1, 0 or 1 for dotted versions such as "1.10.9" and "1.9.12". */
export function compareVersions(a: string, b: string): number {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    const diff = (left[i] ?? 0) - (right[i] ?? 0);
    if (diff !== 0) return diff < 0 ? -1 : 1;
  }
  return 0;
}

/**
 * Takes `version` and `currentVersionReleaseDate` from an App Store lookup response and nothing else.
 * Returns null for anything that does not look like one listing of this app.
 */
export function parseAppStoreLookup(body: unknown, now: number): AppStoreRelease | null {
  if (!isRecord(body) || !Array.isArray(body.results) || body.results.length !== 1) return null;
  const listing: unknown = body.results[0];
  if (!isRecord(listing) || listing.bundleId !== BUNDLE_ID) return null;
  const { version, currentVersionReleaseDate } = listing;
  if (typeof version !== "string" || !/^\d{1,3}(\.\d{1,4}){1,3}$/.test(version)) return null;
  if (typeof currentVersionReleaseDate !== "string") return null;
  const released = Date.parse(currentVersionReleaseDate);
  // a release date in the future (beyond clock drift) is not a release
  if (Number.isNaN(released) || released > now + DAY_MS) return null;
  const releaseDate = formatReleaseDate(currentVersionReleaseDate);
  return releaseDate ? { version, releaseDate } : null;
}

/** The App Store's latest version and date, or `fallback` on any error, timeout or odd response. */
export async function loadAppStoreRelease(fallback: AppStoreRelease, fetchImpl: Fetch = fetch, now: number = Date.now()): Promise<AppStoreRelease> {
  try {
    const response = await fetchImpl(APP_STORE_LOOKUP_URL, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { accept: "application/json" } });
    if (!response.ok) return fallback;
    const release = parseAppStoreLookup(await response.json(), now);
    // a version older than the one already known is a stale answer
    if (!release || compareVersions(release.version, fallback.version) < 0) return fallback;
    return release;
  } catch {
    return fallback;
  }
}
