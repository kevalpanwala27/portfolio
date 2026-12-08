import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Which code runs in the browser. Read from the source: files that start with "use client", and everything they import.

const SRC = path.resolve(__dirname, "../../src");

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}
const rel = (file: string) => path.relative(SRC, file).split(path.sep).join("/");
const read = (file: string) => fs.readFileSync(file, "utf8");
const isClientEntry = (file: string) => /^\s*["']use client["']/.test(read(file));

/** Files this file imports for their code. `import type` lines are erased by the compiler and do not count. */
function imports(file: string): string[] {
  const found: string[] = [];
  for (const match of read(file).matchAll(/^import\s+(type\s+)?[^;]*?from\s+["']([^"']+)["']/gm)) {
    if (match[1]) continue;
    const spec = match[2];
    if (!spec.startsWith("@/") && !spec.startsWith(".")) continue;
    const base = spec.startsWith("@/") ? path.join(SRC, spec.slice(2)) : path.resolve(path.dirname(file), spec);
    const hit = [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts"), path.join(base, "index.tsx")].find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
    if (hit) found.push(hit);
  }
  return found;
}

const all = walk(SRC);
const entries = all.filter(isClientEntry);
const clientGraph = new Set<string>();
const queue = [...entries];
while (queue.length > 0) {
  const file = queue.pop() as string;
  if (clientGraph.has(file)) continue;
  clientGraph.add(file);
  queue.push(...imports(file));
}

describe("server and client components", () => {
  it('only the seven interactive pieces, the two phone-layout helpers and the two home-page helpers are marked "use client"', () => {
    expect(entries.map(rel).sort()).toEqual([
      "app/resume/PrintButton.tsx",
      "components/ai/PermissionsPanel.tsx",
      "components/cases/LanesDemo.tsx",
      "components/cases/SydneyDemo.tsx",
      "components/cases/WaterDemo.tsx",
      "components/hero/HeroDevices.tsx",
      // the "copy the address" button, and the observer that marks the header link of the chapter being read
      "components/home/CopyEmail.tsx",
      "components/home/HeaderSpy.tsx",
      "components/nutriscan/AppLibrary.tsx",
      "components/phone/Fold.tsx",
      "components/phone/Swipe.tsx",
    ]);
  });

  it("all fourteen chapters are server components: none is a client file and none is imported by one", () => {
    const chapters = all.filter((file) => rel(file).startsWith("components/chapters/"));
    expect(chapters).toHaveLength(14);
    for (const chapter of chapters) {
      expect(isClientEntry(chapter), rel(chapter)).toBe(false);
      expect(clientGraph.has(chapter), `${rel(chapter)} is not pulled into the browser`).toBe(false);
      // no state, effects or event handlers, which would need the browser
      expect(read(chapter), rel(chapter)).not.toMatch(/\buse(State|Effect|Reducer|Ref|LayoutEffect|Context)\b|\son[A-Z][a-zA-Z]+=\{/);
    }
  });

  it("pages, layout, the page frame, the case pages, the blog and the hero's app screens are server components too", () => {
    const serverOnly = all.filter((file) => /^(app\/(?!resume\/PrintButton)|components\/(shell|work|blog|ui|hero\/apps)\/|components\/cases\/(?!SydneyDemo|WaterDemo|LanesDemo))/.test(rel(file)));
    expect(serverOnly.length).toBeGreaterThan(30);
    for (const file of serverOnly) expect(isClientEntry(file), rel(file)).toBe(false);
  });

  it("the browser gets only what the interactive pieces need", () => {
    expect([...clientGraph].map(rel).sort()).toEqual([
      "app/resume/PrintButton.tsx",
      "components/ai/PermissionsPanel.tsx",
      "components/cases/LanesDemo.tsx",
      "components/cases/SydneyDemo.tsx",
      "components/cases/WaterDemo.tsx",
      "components/hero/HeroDevices.tsx",
      "components/hero/PhoneAppBar.tsx",
      "components/hero/PhoneHome.tsx",
      "components/hero/Watch.tsx",
      "components/home/CopyEmail.tsx",
      "components/home/HeaderSpy.tsx",
      "components/nutriscan/AppLibrary.tsx",
      "components/phone/Fold.tsx",
      "components/phone/Swipe.tsx",
      "components/ui/Eyebrow.tsx",
      "components/ui/Icon.tsx",
      "content/activity.ts",
      "content/cases.ts",
      "content/live.ts",
      "content/nutriscan.ts",
      "hooks/usePhoneApps.ts",
      "hooks/useWaterQueue.ts",
      "lib/chart.ts",
      "lib/type.ts",
    ]);
  });

  it("no long copy and no server code is pulled into the browser", () => {
    for (const file of clientGraph) {
      expect(rel(file)).not.toMatch(/^content\/(caseStudies|posts|resume|placeholders)|^lib\/live\/|^lib\/posts|^components\/(chapters|work|blog|shell)\//);
      expect(read(file), rel(file)).not.toMatch(/from ["'](server-only|next\/cache|next\/headers|node:[a-z]+)["']/);
    }
    // the whole source of the client side is small: no library, no data dump
    const bytes = [...clientGraph].reduce((total, file) => total + fs.statSync(file).size, 0);
    // (80,000 until 2026-12-08, when CopyEmail and HeaderSpy were added: about 5,000 between them)
    expect(bytes).toBeLessThan(86_000);
  });

  it("the site has no runtime dependency beyond Next and React", () => {
    const pkg = JSON.parse(fs.readFileSync(path.resolve(SRC, "../package.json"), "utf8"));
    expect(Object.keys(pkg.dependencies).sort()).toEqual(["next", "react", "react-dom"]);
  });
});
