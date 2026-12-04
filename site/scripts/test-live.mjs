// Tests the "live" source, the App Store lookup (src/lib/live/sources.ts), with a mocked fetch.
// Nothing here touches the network.
// Run: npm run test:live   (Node 22.18 or newer, which runs TypeScript files by stripping the types)
import assert from "node:assert/strict";
import { APP_STORE_LOOKUP_URL, compareVersions, formatReleaseDate, loadAppStoreRelease, parseAppStoreLookup } from "../src/lib/live/sources.ts";

const fallback = { version: "1.10.9", releaseDate: "3 Dec 2026" };
const now = Date.parse("2026-12-04T06:00:00Z");
const listing = (over = {}) => ({ resultCount: 1, results: [{ bundleId: "app.nutriscan", version: "1.11.0", currentVersionReleaseDate: "2026-12-03T20:15:00Z", trackName: "ignored", ...over }] });
const json = (body, init = {}) => new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" }, ...init });

let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed++;
    console.log(`ok    ${name}`);
  } catch (error) {
    console.error(`FAIL  ${name}\n      ${error.message}`);
    process.exitCode = 1;
  }
}

// ---------- App Store ----------

await test("date: formatted like 3 Dec 2026, on the day in India", () => {
  assert.equal(formatReleaseDate("2026-12-03T03:49:58Z"), "3 Dec 2026");
  assert.equal(formatReleaseDate("2026-12-03T20:15:00Z"), "4 Dec 2026"); // 01:45 on the 4th in India
  assert.equal(formatReleaseDate("not a date"), null);
});

await test("versions compare by number, not by text", () => {
  assert.equal(compareVersions("1.10.9", "1.9.12"), 1);
  assert.equal(compareVersions("1.10.9", "1.10.9"), 0);
  assert.equal(compareVersions("1.10", "1.10.1"), -1);
});

await test("lookup: takes only version and release date", () => {
  assert.deepEqual(parseAppStoreLookup(listing(), now), { version: "1.11.0", releaseDate: "4 Dec 2026" });
});

await test("lookup: odd responses are rejected", () => {
  const odd = [
    null,
    "text",
    [],
    {},
    { resultCount: 0, results: [] },
    { results: [listing().results[0], listing().results[0]] },
    listing({ bundleId: "com.someone.else" }),
    listing({ version: 12 }),
    listing({ version: "latest" }),
    listing({ version: "<b>1.0</b>" }),
    listing({ currentVersionReleaseDate: undefined }),
    listing({ currentVersionReleaseDate: "soon" }),
    listing({ currentVersionReleaseDate: "2027-06-01T00:00:00Z" }),
  ];
  for (const body of odd) assert.equal(parseAppStoreLookup(body, now), null, JSON.stringify(body));
});

await test("App Store: a good answer is used, and only the lookup address is called", async () => {
  const calls = [];
  const release = await loadAppStoreRelease(fallback, async (url, init) => (calls.push([url, init]), json(listing())), now);
  assert.deepEqual(release, { version: "1.11.0", releaseDate: "4 Dec 2026" });
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], APP_STORE_LOOKUP_URL);
  assert.ok(calls[0][1].signal instanceof AbortSignal, "the call has a timeout");
});

await test("App Store: falls back on a network error, a timeout, a bad status, bad JSON, an odd body, an older version", async () => {
  const failures = [
    async () => { throw new TypeError("fetch failed"); },
    async () => { throw new DOMException("timed out", "TimeoutError"); },
    async () => json(listing(), { status: 503 }),
    async () => new Response("<html>", { status: 200 }),
    async () => json({ resultCount: 0, results: [] }),
    async () => json(listing({ version: "1.9.0" })),
  ];
  for (const failure of failures) assert.deepEqual(await loadAppStoreRelease(fallback, failure, now), fallback);
});

console.log(`\n${passed} passed${process.exitCode ? ", some failed" : ""}.`);
