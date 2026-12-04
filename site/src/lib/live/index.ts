// Server-side read of the values that change after a deploy: the App Store listing's version and release date.
// It is cached for an hour ("use cache" with the "hours" profile), so a page render never waits on the App Store
// more than once an hour, and it falls back to the constants in src/content/live.ts.
import "server-only";
import { cacheLife } from "next/cache";
import { latestVersion, releaseDate } from "@/content/live";
import { loadAppStoreRelease, type AppStoreRelease } from "./sources";

export interface LiveData {
  /** Latest NutriScan version on the App Store. */
  version: string;
  /** Its release date, formatted like "3 Dec 2026". */
  releaseDate: string;
}

async function getAppStoreRelease(): Promise<AppStoreRelease> {
  "use cache";
  cacheLife("hours");
  return loadAppStoreRelease({ version: latestVersion, releaseDate });
}

export async function getLiveData(): Promise<LiveData> {
  const release = await getAppStoreRelease();
  return { version: release.version, releaseDate: release.releaseDate };
}
