import { beforeEach, describe, expect, it, vi } from "vitest";
import { commitTotal, latestVersion, monthlyCommits, releaseDate } from "@/content/live";
import { APP_STORE_LOOKUP_URL } from "@/lib/live/sources";

// getLiveData() is what the pages call. It is server-only and cached by Next, so both are stubbed here,
// and the global fetch is replaced: nothing reaches the App Store.
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ cacheLife: () => {} }));

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
const appStore = (version: string, date: string) => json({ resultCount: 1, results: [{ bundleId: "app.nutriscan", version, currentVersionReleaseDate: date }] });

/** Replaces the global fetch and returns the list of addresses it was asked for. */
function stubFetch(answer: (url: string) => Response | Promise<Response>) {
  const asked: string[] = [];
  vi.stubGlobal("fetch", async (url: string) => {
    asked.push(url);
    return answer(url);
  });
  return asked;
}

async function getLiveData() {
  const { getLiveData: load } = await import("@/lib/live");
  return load();
}

describe("getLiveData", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers({ toFake: ["Date"], now: Date.parse("2026-12-10T06:00:00Z") });
    return () => vi.useRealTimers();
  });

  it("the App Store answer is used, and the App Store lookup is the only address that is called", async () => {
    const asked = stubFetch(() => appStore("1.11.0", "2026-12-08T09:00:00Z"));
    expect(await getLiveData()).toEqual({ version: "1.11.0", releaseDate: "8 Dec 2026" });
    expect(asked).toEqual([APP_STORE_LOOKUP_URL]);
  });

  it("the App Store down: both values are the fallback in src/content/live.ts", async () => {
    stubFetch(() => {
      throw new TypeError("fetch failed");
    });
    expect(await getLiveData()).toEqual({ version: latestVersion, releaseDate });
  });

  it("a bad status falls back", async () => {
    stubFetch(() => json({ error: "busy" }, 503));
    expect(await getLiveData()).toEqual({ version: latestVersion, releaseDate });
  });

  it("a malformed App Store answer falls back", async () => {
    stubFetch(() => new Response("<html>Service unavailable</html>", { status: 200 }));
    expect(await getLiveData()).toEqual({ version: latestVersion, releaseDate });
  });

  it("the commit count is not live: it is no part of the result", async () => {
    stubFetch(() => appStore("1.11.0", "2026-12-08T09:00:00Z"));
    expect(Object.keys(await getLiveData()).sort()).toEqual(["releaseDate", "version"]);
  });

  it("the fallback constants are well formed", () => {
    expect(latestVersion).toMatch(/^\d+\.\d+\.\d+$/);
    expect(releaseDate).toMatch(/^\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}$/);
  });

  it("the commit total is the fixed, dated figure, and the months add up to it", () => {
    expect(commitTotal).toBe(1105);
    expect(monthlyCommits.reduce((total, month) => total + month.commits, 0)).toBe(commitTotal);
  });
});
