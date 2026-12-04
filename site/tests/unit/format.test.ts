import { describe, expect, it } from "vitest";
import { barPx, formatCount, percent, range } from "@/lib/chart";
import { formatReleaseDate } from "@/lib/live/sources";
import { slugify } from "@/lib/site";

describe("release date", () => {
  it('is written like "3 Dec 2026"', () => {
    expect(formatReleaseDate("2026-12-03T03:49:58Z")).toBe("3 Dec 2026");
    expect(formatReleaseDate("2026-01-09T12:00:00Z")).toBe("9 Jan 2026");
  });

  it("uses the day in India, where the listing is read", () => {
    // 20:15 UTC is 01:45 the next morning in India
    expect(formatReleaseDate("2026-12-03T20:15:00Z")).toBe("4 Dec 2026");
    // 18:29 UTC is 23:59 in India, 18:30 UTC is midnight
    expect(formatReleaseDate("2026-12-03T18:29:59Z")).toBe("3 Dec 2026");
    expect(formatReleaseDate("2026-12-03T18:30:00Z")).toBe("4 Dec 2026");
  });

  it("crosses a month and a year at the right moment", () => {
    expect(formatReleaseDate("2026-11-30T19:00:00Z")).toBe("1 Dec 2026");
    expect(formatReleaseDate("2026-12-31T18:30:00Z")).toBe("1 Jan 2027");
    expect(formatReleaseDate("2028-02-28T19:00:00Z")).toBe("29 Feb 2028");
  });

  it("names all twelve months", () => {
    const names = Array.from({ length: 12 }, (_, month) => formatReleaseDate(new Date(Date.UTC(2026, month, 15, 6)).toISOString())?.split(" ")[1]);
    expect(names).toEqual(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]);
  });

  it("does not depend on the time zone of the machine", () => {
    const before = process.env.TZ;
    try {
      for (const zone of ["Pacific/Kiritimati", "Pacific/Pago_Pago", "Asia/Kolkata", "UTC"]) {
        process.env.TZ = zone;
        expect(formatReleaseDate("2026-12-03T20:15:00Z")).toBe("4 Dec 2026");
      }
    } finally {
      if (before === undefined) delete process.env.TZ;
      else process.env.TZ = before;
    }
  });

  it("returns null for something that is not a date", () => {
    expect(formatReleaseDate("not a date")).toBeNull();
    expect(formatReleaseDate("")).toBeNull();
  });
});

describe("numbers and chart helpers", () => {
  it("formatCount groups thousands the same on server and browser", () => {
    expect(formatCount(1110)).toBe("1,110");
    expect(formatCount(0)).toBe("0");
    expect(formatCount(999)).toBe("999");
    expect(formatCount(1234567)).toBe("1,234,567");
  });

  it("barPx scales to the size and never goes under the minimum", () => {
    expect(barPx(142, 142, 86, 6)).toBe(86);
    expect(barPx(71, 142, 86, 6)).toBe(43);
    expect(barPx(1, 142, 86, 6)).toBe(6);
    expect(barPx(0, 142, 86, 6)).toBe(6);
  });

  it("percent keeps one decimal", () => {
    expect(percent(1, 2)).toBe("50%");
    expect(percent(686, 1000)).toBe("68.6%");
    expect(percent(1, 3)).toBe("33.3%");
  });

  it("range counts from zero", () => {
    expect(range(0)).toEqual([]);
    expect(range(4)).toEqual([0, 1, 2, 3]);
  });

  it("slugify makes heading anchors", () => {
    expect(slugify("What went wrong")).toBe("what-went-wrong");
    expect(slugify("  The fix: one calendar day!  ")).toBe("the-fix-one-calendar-day");
    expect(slugify("12.4 s to 7.1 s")).toBe("12-4-s-to-7-1-s");
  });
});
