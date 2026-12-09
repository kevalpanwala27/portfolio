import { expect, open, squash, test } from "./fixtures";

// +91, or ten digits standing alone
const PHONE = /\+91|(?<![\d.])\d{10}(?![\d.])/;

test.describe("/resume", () => {
  test("renders the resume with no phone number", async ({ page }) => {
    const response = await open(page, "/resume");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("Resume · Keval Panwala");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Keval Panwala");
    const text = squash(await page.locator("body").innerText());
    for (const section of ["Experience", "Earlier experience", "Projects and open source", "Skills", "Education", "Currently learning"]) {
      expect(text.toLowerCase(), section).toContain(section.toLowerCase());
    }
    expect(text).not.toMatch(PHONE);
    expect(await page.content()).not.toMatch(/href="tel:/);
    expect(text, "the resume names the AI coding tools (added 2026-12-09)").toContain("Claude Code, Cursor, GitHub Copilot, Codex");
    expect(text).toContain("ElevenLabs voice agents");
    // the seven NutriScan bullets (growth bullet added 2026-12-09) and the five skill rows of the one-page resume (trimmed 2026-12-08)
    for (const lead of ["Core engineer on a live AI nutrition-tracking app", "AI chat speed:", "AI chat safety:", "LLM evaluations:", "Built end to end:", "Measurement:"]) expect(text, lead).toContain(lead);
    expect(text).not.toContain("Also:");
    expect(text).toContain("1,100+ commits across 100+ releases in 12 months, in seven repositories");
    await expect(page.locator('section[aria-labelledby="resume-skills"] dt')).toHaveText(["Languages", "Mobile", "Backend", "AI", "AI coding tools", "Tools"]);
    await expect(page.locator('a[href^="mailto:"]').first()).toBeVisible();
  });

  test("the print button opens the print dialog", async ({ page }) => {
    await open(page, "/resume");
    await page.evaluate(() => {
      const state = window as unknown as { printCalls: number };
      state.printCalls = 0;
      window.print = () => {
        state.printCalls++;
      };
    });
    await page.getByRole("button", { name: "Print or save as PDF" }).click();
    expect(await page.evaluate(() => (window as unknown as { printCalls: number }).printCalls)).toBe(1);
  });

  test("prints to one A4 page, black on white, with no navigation and no phone number", async ({ page }) => {
    await page.setViewportSize({ width: 794, height: 1123 });
    await open(page, "/resume");
    await page.emulateMedia({ media: "print" });

    for (const selector of ["nav", "footer", "button", ".skip-link", ".no-print"]) {
      for (const element of await page.locator(selector).all()) await expect(element, `${selector} is not printed`).toBeHidden();
    }
    const paper = await page.evaluate(() => {
      const colours = new Set<string>();
      for (const el of document.querySelectorAll<HTMLElement>("body *")) {
        if (el.getClientRects().length === 0 || el.children.length > 0 || !el.textContent?.trim()) continue;
        colours.add(getComputedStyle(el).color);
      }
      return { colours: [...colours], text: document.body.innerText };
    });
    expect(paper.colours).toEqual(["rgb(0, 0, 0)"]);
    expect(paper.text).not.toMatch(PHONE);
    expect(paper.text).toContain("Keval Panwala");

    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: false });
    const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
    expect(pages, `the PDF has ${pages} page(s)`).toBe(1);
  });
});
