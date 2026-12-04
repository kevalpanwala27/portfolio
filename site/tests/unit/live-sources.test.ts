import { describe, expect, it, vi } from "vitest";
import { APP_STORE_LOOKUP_URL, TIMEOUT_MS, compareVersions, loadAppStoreRelease, parseAppStoreLookup } from "@/lib/live/sources";

// Nothing here touches the network: every call goes to a fetch written in the test.

type FetchArgs = Parameters<typeof fetch>;
const fallback = { version: "1.10.9", releaseDate: "3 Dec 2026" };
const now = Date.parse("2026-12-04T06:00:00Z");
const listing = (over: Record<string, unknown> = {}) => ({
  resultCount: 1,
  results: [{ bundleId: "app.nutriscan", version: "1.11.0", currentVersionReleaseDate: "2026-12-03T20:15:00Z", trackName: "ignored", ...over }],
});
const json = (body: unknown, init: ResponseInit = {}) => new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" }, ...init });

describe("App Store lookup: parsing", () => {
  it("takes the version and the release date and nothing else", () => {
    expect(parseAppStoreLookup(listing(), now)).toEqual({ version: "1.11.0", releaseDate: "4 Dec 2026" });
    expect(Object.keys(parseAppStoreLookup(listing({ price: 0, sellerName: "x" }), now) ?? {})).toEqual(["version", "releaseDate"]);
  });

  it.each([
    ["null", null],
    ["text", "text"],
    ["an array", []],
    ["an empty object", {}],
    ["no results", { resultCount: 0, results: [] }],
    ["two results", { results: [listing().results[0], listing().results[0]] }],
    ["a result that is not an object", { results: ["1.11.0"] }],
    ["another app", listing({ bundleId: "com.someone.else" })],
    ["a version that is a number", listing({ version: 12 })],
    ["a version that is a word", listing({ version: "latest" })],
    ["a version with markup", listing({ version: "<b>1.0</b>" })],
    ["a version with one part", listing({ version: "7" })],
    ["no release date", listing({ currentVersionReleaseDate: undefined })],
    ["a release date that is not a date", listing({ currentVersionReleaseDate: "soon" })],
    ["a release date months ahead", listing({ currentVersionReleaseDate: "2027-06-01T00:00:00Z" })],
  ])("rejects %s", (_name, body) => {
    expect(parseAppStoreLookup(body, now)).toBeNull();
  });

  it("allows a release date up to a day ahead (clock drift), not more", () => {
    expect(parseAppStoreLookup(listing({ currentVersionReleaseDate: "2026-12-05T05:59:00Z" }), now)).not.toBeNull();
    expect(parseAppStoreLookup(listing({ currentVersionReleaseDate: "2026-12-05T06:01:00Z" }), now)).toBeNull();
  });
});

describe("App Store lookup: loading", () => {
  it("uses a good answer, calls only the lookup address, and sets a 4 second timeout", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    const calls: FetchArgs[] = [];
    const release = await loadAppStoreRelease(fallback, async (...args: FetchArgs) => (calls.push(args), json(listing())), now);
    expect(release).toEqual({ version: "1.11.0", releaseDate: "4 Dec 2026" });
    expect(calls).toHaveLength(1);
    expect(calls[0][0]).toBe(APP_STORE_LOOKUP_URL);
    expect(calls[0][1]?.signal).toBeInstanceOf(AbortSignal);
    expect(TIMEOUT_MS).toBe(4000);
    expect(timeout).toHaveBeenCalledWith(4000);
  });

  it("the same version as the fallback is accepted", async () => {
    const same = listing({ version: "1.10.9", currentVersionReleaseDate: "2026-12-03T03:49:58Z" });
    expect(await loadAppStoreRelease(fallback, async () => json(same), now)).toEqual(fallback);
  });

  it.each([
    ["a network error", async () => { throw new TypeError("fetch failed"); }],
    ["a bad status", async () => json(listing(), { status: 503 })],
    ["a body that is not JSON", async () => new Response("<html>", { status: 200 })],
    ["malformed JSON", async () => new Response('{"resultCount":1,"results":[{', { status: 200 })],
    ["an odd body", async () => json({ resultCount: 0, results: [] })],
    ["an older version than the one already known", async () => json(listing({ version: "1.9.0" }))],
  ])("falls back on %s", async (_name, failure) => {
    expect(await loadAppStoreRelease(fallback, failure as typeof fetch, now)).toEqual(fallback);
  });

  it("falls back when the source does not answer in time", async () => {
    // A source that never answers: the only way out is the timeout signal. The 4 seconds are shortened to 20 ms.
    const realTimeout = AbortSignal.timeout.bind(AbortSignal);
    const timeout = vi.spyOn(AbortSignal, "timeout").mockImplementation(() => realTimeout(20));
    const hanging = (_url: FetchArgs[0], init?: FetchArgs[1]) =>
      new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
      });
    const started = Date.now();
    expect(await loadAppStoreRelease(fallback, hanging, now)).toEqual(fallback);
    expect(Date.now() - started).toBeLessThan(2000);
    expect(timeout).toHaveBeenCalledWith(TIMEOUT_MS);
  });
});

describe("versions", () => {
  it("versions compare by number, not by text", () => {
    expect(compareVersions("1.10.9", "1.9.12")).toBe(1);
    expect(compareVersions("1.10.9", "1.10.9")).toBe(0);
    expect(compareVersions("1.10", "1.10.1")).toBe(-1);
    expect(compareVersions("2", "1.99.99")).toBe(1);
  });
});
