import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { caseApps } from "@/components/cases/caseApps";
import { months, timesOfDay, weekdays } from "@/content/activity";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { handMeProblems } from "@/content/handMe";
import { caseStudyPages, links } from "@/content/links";
import { commitTotal, monthlyCommits } from "@/content/live";
import { placeholders } from "@/content/placeholders";
import { PHONE_APPS } from "@/hooks/usePhoneApps";

const SRC = path.resolve(__dirname, "../../src");

/** Every source file under src, as [path relative to src, text]. Fonts and other binaries are skipped. */
function sourceFiles(dir = SRC): [string, string][] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx|css)$/.test(entry.name) ? [[path.relative(SRC, full), fs.readFileSync(full, "utf8")] as [string, string]] : [];
  });
}

describe("case studies", () => {
  const slugs = caseStudies.map((study) => study.slug);

  it("there are seven, each with a unique slug and title", () => {
    expect(caseStudies).toHaveLength(7);
    expect(new Set(slugs).size).toBe(7);
    expect(new Set(caseStudies.map((study) => study.title)).size).toBe(7);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("getCaseStudy finds each one and nothing else", () => {
    for (const study of caseStudies) expect(getCaseStudy(study.slug)).toBe(study);
    expect(getCaseStudy("x")).toBeUndefined();
    expect(getCaseStudy("")).toBeUndefined();
  });

  it('the "next" links form one loop through all seven', () => {
    for (const study of caseStudies) {
      expect(slugs, `${study.slug} points at ${study.next}`).toContain(study.next);
      expect(study.next).not.toBe(study.slug);
    }
    // nobody is the next case of two others
    expect(new Set(caseStudies.map((study) => study.next)).size).toBe(7);
    // starting anywhere, seven steps visit every case once and come back to the start
    for (const start of slugs) {
      const visited: string[] = [];
      let at = start;
      for (let i = 0; i < 7; i++) {
        visited.push(at);
        at = getCaseStudy(at)?.next ?? "";
      }
      expect(new Set(visited).size).toBe(7);
      expect(at).toBe(start);
    }
  });

  it('"next" follows the order of the list, so "3 of 7" is followed by "4 of 7"', () => {
    caseStudies.forEach((study, i) => expect(study.next).toBe(slugs[(i + 1) % slugs.length]));
  });

  it("each has a headline, a summary, numbers, sections and limits", () => {
    for (const study of caseStudies) {
      expect(study.headline.value.trim(), study.slug).not.toBe("");
      expect(study.headline.label.trim(), study.slug).not.toBe("");
      expect(study.summary.trim(), study.slug).not.toBe("");
      expect(study.date.trim(), study.slug).not.toBe("");
      expect(study.stack.length, study.slug).toBeGreaterThan(0);
      expect(study.numbers.length, study.slug).toBeGreaterThan(0);
      expect(study.sections.length, study.slug).toBeGreaterThan(0);
      expect(study.caveats.length, study.slug).toBeGreaterThan(0);
      for (const section of study.sections) expect(section.paragraphs.length + (section.bullets?.length ?? 0), `${study.slug}: ${section.heading}`).toBeGreaterThan(0);
      // section headings become anchors on the page, so they must differ
      expect(new Set(study.sections.map((section) => section.heading)).size, study.slug).toBe(study.sections.length);
    }
  });

  it("three cases have a demo to poke, one has the timeline, and no demo is used twice", () => {
    const demos = caseStudies.map((study) => study.demo).filter((demo) => demo !== null);
    expect([...demos].sort()).toEqual(["chat-timeline", "lanes", "sydney", "water"]);
  });

  it("every case has an app (name, colours, home page anchor), and the anchors differ", () => {
    expect(Object.keys(caseApps).sort()).toEqual([...slugs].sort());
    const anchors = Object.values(caseApps).map((app) => app.anchor);
    expect(new Set(anchors).size).toBe(7);
    for (const anchor of anchors) expect(anchor).toMatch(/^case-[a-z]+$/);
  });

  it("every case link used on the home page has a page, and every page is linked", () => {
    const pages = Object.values(caseStudyPages);
    expect([...pages].sort()).toEqual(slugs.map((slug) => `/work/${slug}`).sort());
  });
});

describe("other content", () => {
  it('"What you can hand me" has seven problems, each pointing at an in-page anchor', () => {
    expect(handMeProblems).toHaveLength(7);
    expect(new Set(handMeProblems.map((item) => item.problem)).size).toBe(7);
    for (const item of handMeProblems) expect(item.href).toMatch(/^#[a-z-]+$/);
  });

  it("the hero phone has eight different apps", () => {
    expect(PHONE_APPS).toHaveLength(8);
    expect(new Set(PHONE_APPS).size).toBe(8);
  });

  it("the three commit charts each add up to the commit total", () => {
    const sum = (list: { commits: number }[]) => list.reduce((total, entry) => total + entry.commits, 0);
    expect(sum(monthlyCommits)).toBe(commitTotal);
    expect(sum(weekdays)).toBe(commitTotal);
    expect(sum(timesOfDay)).toBe(commitTotal);
    expect(months).toHaveLength(13);
    expect(months.filter((month) => month.isPeak)).toHaveLength(1);
  });

  it("outside links are https, and the email link is a mailto", () => {
    for (const key of ["linkedin", "github", "x", "playStore", "appStore"] as const) expect(links[key]).toMatch(/^https:\/\//);
    expect(links.email).toMatch(/^mailto:[^@\s]+@[^@\s]+$/);
    expect(links.resume).toBe("/resume");
    expect(links.work).toBe("/work");
  });
});

describe("placeholders", () => {
  // A placeholder is text in square brackets written in capitals: [YOUR PHOTO], [ROLE].
  const PLACEHOLDER = /\[[A-Z][A-Z0-9 :,.'/-]*\]/g;

  it("every value in placeholders.ts is written as a placeholder", () => {
    for (const [key, value] of Object.entries(placeholders)) expect(value, key).toMatch(/^\[[A-Z][A-Z0-9 :,.'/-]*\]$/);
  });

  it("no placeholder text is written anywhere outside src/content/placeholders.ts", () => {
    const found = sourceFiles()
      .filter(([file]) => file !== path.join("content", "placeholders.ts"))
      .flatMap(([file, text]) => (text.match(PLACEHOLDER) ?? []).map((match) => `${file}: ${match}`));
    expect(found).toEqual([]);
  });

  it("no filler text is left in the source", () => {
    const FILLER = /lorem ipsum|\bTODO\b|\bFIXME\b|\bTBD\b|\bXXX\b|coming soon/i;
    const found = sourceFiles().filter(([, text]) => FILLER.test(text)).map(([file]) => file);
    expect(found).toEqual([]);
  });
});

describe("house rules for the text", () => {
  it("no em dash and no phone number anywhere in the source", () => {
    // ten digits standing alone: not part of a longer number, a colour or an id such as the App Store's "id6479204257"
    const PHONE = /\+91|(?<![\w.#])\d{10}(?![\w.])/;
    const bad = sourceFiles().filter(([, text]) => text.includes("\u2014") || PHONE.test(text)).map(([file]) => file);
    expect(bad).toEqual([]);
  });
});
