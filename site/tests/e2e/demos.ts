import type { Locator } from "@playwright/test";
import { expect } from "./fixtures";

// The three demos appear twice: in their case on the home page and on the case's own page.
// Each function below works one demo inside `scope` and checks the exact text it shows.

/** The day shown next to each swipe, top to bottom. */
async function sydneyDays(scope: Locator): Promise<string[]> {
  const steps = ["Today", "1 swipe back", "2 swipes back", "3 swipes back", "4 swipes back"];
  return Promise.all(steps.map((step) => scope.getByText(step, { exact: true }).locator("xpath=following-sibling::span[1]").innerText()));
}

export async function checkSydneyDemo(scope: Locator) {
  const oldCode = scope.getByRole("button", { name: "Old code: minus 24 hours" });
  const fix = scope.getByRole("button", { name: "My fix: one calendar day" });
  const OLD = ["Mon 5 Oct", "Sat 3 Oct", "Fri 2 Oct", "Thu 1 Oct", "Wed 30 Sep"];
  const FIXED = ["Mon 5 Oct", "Sun 4 Oct", "Sat 3 Oct", "Fri 2 Oct", "Thu 1 Oct"];

  await expect(oldCode).toHaveAttribute("aria-pressed", "true");
  await expect(fix).toHaveAttribute("aria-pressed", "false");
  expect(await sydneyDays(scope)).toEqual(OLD);
  await expect(scope.getByText("Sun 4 Oct is skipped. No swipe reaches it.")).toBeVisible();

  await fix.click();
  await expect(fix).toHaveAttribute("aria-pressed", "true");
  await expect(oldCode).toHaveAttribute("aria-pressed", "false");
  expect(await sydneyDays(scope)).toEqual(FIXED);
  await expect(scope.getByText("Every day opens, including Sun 4 Oct.")).toBeVisible();

  await oldCode.click();
  expect(await sydneyDays(scope)).toEqual(OLD);
  await expect(scope.getByText("Sun 4 Oct is skipped. No swipe reaches it.")).toBeVisible();
}

export async function checkWaterDemo(scope: Locator) {
  const button = (name: string) => scope.getByRole("button", { name, exact: true });
  const total = scope.locator('[aria-live="polite"]').first();
  const saved = scope.getByText("Saved in database", { exact: true }).locator("xpath=following-sibling::span[1]");
  const waiting = scope.getByText("Waiting to sync", { exact: true }).locator("xpath=following-sibling::span[1]");
  const expectState = async (widget: string, database: string, queue: string, message: string) => {
    await expect(total).toHaveText(widget);
    await expect(saved).toHaveText(database);
    await expect(waiting).toHaveText(queue);
    await expect(scope.getByText(message, { exact: true })).toBeVisible();
  };

  // starts offline with nothing tapped
  await expect(button("Offline")).toHaveAttribute("aria-pressed", "true");
  await expect(button("Online")).toHaveAttribute("aria-pressed", "false");
  await expectState("0ml", "0 ml", "0 taps", "Offline. Tap the widget: it still counts.");

  // offline taps count on the widget and wait in the queue
  await button("+250 ml").click();
  await expectState("250ml", "0 ml", "1 tap", "Offline. 1 tap is saved on the phone, with its own id.");
  await button("+500 ml").click();
  await button("+250 ml").click();
  await expectState("1,000ml", "0 ml", "3 taps", "Offline. 3 taps are saved on the phone, each with its own id.");

  // back online: each tap is sent once and the database catches up
  await button("Online").click();
  await expect(button("Online")).toHaveAttribute("aria-pressed", "true");
  await expect(button("Offline")).toHaveAttribute("aria-pressed", "false");
  await expectState("1,000ml", "1,000 ml", "0 taps", "Back online. 3 taps sent, once each. Widget and database agree.");

  // going online again sends nothing a second time
  await button("Offline").click();
  await button("Online").click();
  await expectState("1,000ml", "1,000 ml", "0 taps", "Online. Every tap goes straight to the database.");

  // undo while online takes the last tap out of both
  await button("Undo").click();
  await expectState("750ml", "750 ml", "0 taps", "Online. The undo reached the database too.");

  // undo while offline is queued like a tap, then sent
  await button("Offline").click();
  await button("Undo").click();
  await expectState("250ml", "750 ml", "1 tap", "Offline. The undo is queued like any tap. 1 waiting.");
  await button("Online").click();
  await expectState("250ml", "250 ml", "0 taps", "Back online. 1 change sent, once each. Widget and database agree.");

  // undo past the first tap changes nothing and says so
  await button("Undo").click();
  await expectState("0ml", "0 ml", "0 taps", "Online. The undo reached the database too.");
  await button("Undo").click();
  await expectState("0ml", "0 ml", "0 taps", "Nothing left to undo. Undo goes back 20 sips.");
}

/** How many blocks sit in each of the three lanes. */
async function laneCounts(scope: Locator): Promise<number[]> {
  const lanes = scope.getByRole("img", { name: "Nine data types shown as blocks, in one queue or split over three lanes." }).locator("> div");
  await expect(lanes).toHaveCount(3);
  return Promise.all([0, 1, 2].map((i) => lanes.nth(i).locator("> span").count()));
}

export async function checkLanesDemo(scope: Locator) {
  const oneQueue = scope.getByRole("button", { name: "Old: one queue" });
  const threeLanes = scope.getByRole("button", { name: "New: three lanes" });

  await expect(oneQueue).toHaveAttribute("aria-pressed", "true");
  await expect(threeLanes).toHaveAttribute("aria-pressed", "false");
  expect(await laneCounts(scope)).toEqual([9, 0, 0]);
  await expect(scope.getByText("not timed", { exact: true })).toBeVisible();
  await expect(scope.getByText("Old build. 9 data types, one after another.", { exact: true })).toBeVisible();
  await expect(scope.getByText("7.1 s", { exact: true })).toHaveCount(0);

  await threeLanes.click();
  await expect(threeLanes).toHaveAttribute("aria-pressed", "true");
  await expect(oneQueue).toHaveAttribute("aria-pressed", "false");
  expect(await laneCounts(scope)).toEqual([3, 3, 3]);
  await expect(scope.getByText("7.1 s", { exact: true })).toBeVisible();
  await expect(scope.getByText("Final build. 3 lanes that never sit idle. My first version, in fixed groups of three, took 12.4 s.", { exact: true })).toBeVisible();
  await expect(scope.getByText("not timed", { exact: true })).toHaveCount(0);

  await oneQueue.click();
  expect(await laneCounts(scope)).toEqual([9, 0, 0]);
  await expect(scope.getByText("not timed", { exact: true })).toBeVisible();
}
