import { describe, expect, it } from "vitest";
import { sydneySwipes } from "@/content/cases";

// The Sydney demo shows two fixed lists (src/content/cases.ts). They are data, not code, so this test
// rebuilds both lists from the real Australia/Sydney time zone rules and checks the data against them.

// Only numbers and the weekday are taken from Intl, so the labels do not depend on how a locale abbreviates months.
const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Australia/Sydney", weekday: "short", day: "numeric", month: "numeric" });
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Mon 5 Oct" for the day this instant falls on in Sydney. */
function sydneyDay(instant: number): string {
  const found = Object.fromEntries(parts.formatToParts(instant).map((part) => [part.type, part.value]));
  return `${found.weekday} ${found.day} ${MONTHS[Number(found.month) - 1]}`;
}

const HOUR = 60 * 60 * 1000;
// Midnight at the start of Mon 5 Oct 2026 in Sydney. Daylight saving began the day before, so Sydney is at UTC+11.
const MON_5_OCT = Date.UTC(2026, 9, 4, 13, 0, 0);

describe("Sydney date lists", () => {
  it("the start is midnight on Mon 5 Oct 2026 in Sydney, and Sun 4 Oct was 23 hours long", () => {
    expect(sydneyDay(MON_5_OCT)).toBe("Mon 5 Oct");
    expect(sydneyDay(MON_5_OCT - 1)).toBe("Sun 4 Oct");
    // 23 hours back is still Sunday, 23 hours and a moment more is Saturday
    expect(sydneyDay(MON_5_OCT - 23 * HOUR)).toBe("Sun 4 Oct");
    expect(sydneyDay(MON_5_OCT - 23 * HOUR - 1)).toBe("Sat 3 Oct");
  });

  it("old code: minus 24 hours a swipe skips Sun 4 Oct", () => {
    const days = sydneySwipes.steps.map((_, i) => sydneyDay(MON_5_OCT - i * 24 * HOUR));
    expect(days).toEqual(["Mon 5 Oct", "Sat 3 Oct", "Fri 2 Oct", "Thu 1 Oct", "Wed 30 Sep"]);
    expect([...sydneySwipes.oldCode]).toEqual(days);
    expect(sydneySwipes.oldCode).not.toContain("Sun 4 Oct");
  });

  it("the fix: one calendar day a swipe reaches every day", () => {
    // calendar arithmetic on the date itself, then noon of that day so the label cannot slip
    const days = sydneySwipes.steps.map((_, i) => sydneyDay(Date.UTC(2026, 9, 5 - i, 1, 0, 0)));
    expect(days).toEqual(["Mon 5 Oct", "Sun 4 Oct", "Sat 3 Oct", "Fri 2 Oct", "Thu 1 Oct"]);
    expect([...sydneySwipes.fixed]).toEqual(days);
  });

  it("one label per swipe, and the broken swipe is the first one back", () => {
    expect(sydneySwipes.steps).toEqual(["Today", "1 swipe back", "2 swipes back", "3 swipes back", "4 swipes back"]);
    expect(sydneySwipes.oldCode).toHaveLength(sydneySwipes.steps.length);
    expect(sydneySwipes.fixed).toHaveLength(sydneySwipes.steps.length);
    expect(sydneySwipes.brokenStep).toBe(1);
    expect(sydneySwipes.oldCode[sydneySwipes.brokenStep]).not.toBe(sydneySwipes.fixed[sydneySwipes.brokenStep]);
    expect(sydneySwipes.oldCode[0]).toBe(sydneySwipes.fixed[0]);
  });
});
