import { MISSING_ROUTES, POST_ROUTES, expect, open, test } from "./fixtures";

test.describe("404", () => {
  for (const route of MISSING_ROUTES) {
    test(`${route} gives the styled 404 page with a 404 status`, async ({ page, request }) => {
      const response = await open(page, route);
      expect(response?.status()).toBe(404);
      // the same for a plain request, as a crawler would make it
      expect((await request.get(route)).status()).toBe(404);

      await expect(page).toHaveTitle("Page not found · Keval Panwala");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("404");
      await expect(page.getByText("There is no page at this address.")).toBeVisible();
      await expect(page.getByText("Error 404 · app not installed")).toBeVisible();
      const main = page.getByRole("main");
      await expect(main.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("href", "/");
      await expect(main.getByRole("link", { name: "Case studies", exact: true })).toHaveAttribute("href", "/work");
      await expect(main.getByRole("link", { name: "Blog", exact: true })).toHaveAttribute("href", "/blog");
      await expect(main.getByRole("link", { name: "Resume", exact: true })).toHaveAttribute("href", "/resume");
      await expect(page.getByText("These four pages are here:")).toBeVisible();
      await expect(main.getByRole("link")).toHaveCount(4);
      await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
      // it is the site's own page, in the site's frame
      await expect(page.getByRole("banner").getByRole("link", { name: "Keval Panwala" })).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
    });
  }

  test("the 404 page leads back to a real page", async ({ page }) => {
    await open(page, "/work/x");
    await page.getByRole("main").getByRole("link", { name: "Case studies", exact: true }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Seven case studies.");
  });

  for (const route of ["/work/sydney-missing-day/extra", "/work/", "/resume/x", "/WORK/sydney-missing-day", `${POST_ROUTES[0]}/extra`, "/blog/", "/blog/index", POST_ROUTES[0].replace("/blog/", "/BLOG/")]) {
    test(`${route} is not a soft 404`, async ({ request }) => {
      const response = await request.get(route, { maxRedirects: 0 });
      // a redirect to the real address is fine (/work/ becomes /work); a 200 with the wrong page is not
      if (response.status() >= 300 && response.status() < 400) expect(response.headers().location).toMatch(/^\/(work|blog)$/);
      else expect(response.status()).toBe(404);
    });
  }
});
