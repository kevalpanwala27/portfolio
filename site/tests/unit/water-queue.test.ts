import { describe, expect, it } from "vitest";
import { WATER_UNDO_DEPTH } from "@/content/cases";
import { initialWaterState, waterReducer, type WaterAction, type WaterState } from "@/hooks/useWaterQueue";

const run = (actions: WaterAction[], from: WaterState = initialWaterState) => actions.reduce(waterReducer, from);
const add = (ml: number): WaterAction => ({ type: "add", ml });
const undo: WaterAction = { type: "undo" };
const online: WaterAction = { type: "setOnline", online: true };
const offline: WaterAction = { type: "setOnline", online: false };
/** What the widget shows: everything tapped, sent or not. */
const shown = (state: WaterState) => state.base + state.sips.reduce((total, ml) => total + ml, 0);

describe("water widget queue", () => {
  it("starts offline with nothing tapped, saved or waiting", () => {
    expect(initialWaterState).toMatchObject({ online: false, sips: [], base: 0, saved: 0, waiting: 0, waitingUndos: 0 });
    expect(initialWaterState.message).toBe("Offline. Tap the widget: it still counts.");
  });

  it("offline taps raise the widget total and queue up, and nothing is saved yet", () => {
    const state = run([add(250), add(500), add(250)]);
    expect(shown(state)).toBe(1000);
    expect(state.waiting).toBe(3);
    expect(state.saved).toBe(0);
    expect(state.message).toBe("Offline. 3 taps are saved on the phone, each with its own id.");
    // one tap has "its own id": "each" needs more than one
    expect(run([add(250)]).message).toBe("Offline. 1 tap is saved on the phone, with its own id.");
  });

  it("going online sends every queued tap once: saved catches up and the queue empties", () => {
    const state = run([add(250), add(500), add(250), online]);
    expect(state.online).toBe(true);
    expect(state.saved).toBe(1000);
    expect(state.waiting).toBe(0);
    expect(state.message).toBe("Back online. 3 taps sent, once each. Widget and database agree.");
    expect(run([add(250), online]).message).toBe("Back online. 1 tap sent, once each. Widget and database agree.");
  });

  it("a second flush sends nothing again", () => {
    const once = run([add(250), add(500), online]);
    const twice = run([online, offline, online], once);
    expect(twice.saved).toBe(750);
    expect(twice.waiting).toBe(0);
    expect(twice.message).toBe("Online. Every tap goes straight to the database.");
  });

  it("the saved total never counts a tap twice, however the network flaps", () => {
    const state = run([add(250), online, add(500), offline, add(250), add(250), online, offline, online, add(500)]);
    expect(shown(state)).toBe(1750);
    expect(state.saved).toBe(1750);
    expect(state.waiting).toBe(0);
  });

  it("a tap while online is saved at once", () => {
    const state = run([online, add(500)]);
    expect(state.saved).toBe(500);
    expect(state.waiting).toBe(0);
    expect(state.message).toBe("Online. That tap reached the database once.");
  });

  it("going offline keeps what is saved and what is shown", () => {
    const state = run([online, add(500), offline]);
    expect(state).toMatchObject({ online: false, saved: 500, waiting: 0 });
    expect(shown(state)).toBe(500);
  });

  it("undo offline takes the last tap off the widget and is queued like a tap", () => {
    const state = run([add(250), add(500), undo]);
    expect(shown(state)).toBe(250);
    expect(state.sips).toEqual([250]);
    expect(state.waiting).toBe(3);
    expect(state.saved).toBe(0);
    expect(state.message).toBe("Offline. The undo is queued like any tap. 3 waiting.");
    // the queue then sends the net result
    expect(run([online], state)).toMatchObject({ saved: 250, waiting: 0, waitingUndos: 0 });
  });

  it('back online, a queue that holds an undo is counted as "changes", not "taps"', () => {
    expect(run([add(250), add(500), undo, online]).message).toBe("Back online. 3 changes sent, once each. Widget and database agree.");
    expect(run([online, add(250), offline, undo, online]).message).toBe("Back online. 1 change sent, once each. Widget and database agree.");
    // the next queue starts clean: taps alone are taps again
    expect(run([add(250), undo, online, offline, add(500), online]).message).toBe("Back online. 1 tap sent, once each. Widget and database agree.");
    // an undo made online is sent at once, so it is not part of a later queue
    expect(run([online, add(250), add(250), undo, offline, add(500), add(500), online]).message).toBe("Back online. 2 taps sent, once each. Widget and database agree.");
  });

  it("undo online reaches the database too", () => {
    const state = run([online, add(250), add(500), undo]);
    expect(state.saved).toBe(250);
    expect(shown(state)).toBe(250);
    expect(state.message).toBe("Online. The undo reached the database too.");
  });

  it("undo with nothing to undo changes no number and explains itself", () => {
    for (const start of [initialWaterState, run([online]), run([add(250), undo, online])]) {
      const state = run([undo], start);
      expect(state).toEqual({ ...start, message: "Nothing left to undo. Undo goes back 20 sips." });
    }
  });

  it("undo goes back 20 sips and no further", () => {
    expect(WATER_UNDO_DEPTH).toBe(20);
    const taps = Array.from({ length: 25 }, () => add(100));
    const full = run([online, ...taps]);
    expect(full.sips).toHaveLength(20);
    expect(full.base).toBe(500);
    expect(shown(full)).toBe(2500);
    expect(full.saved).toBe(2500);

    const undone = run(Array.from({ length: 20 }, () => undo), full);
    expect(undone.sips).toHaveLength(0);
    expect(shown(undone)).toBe(500);
    expect(undone.saved).toBe(500);

    const oneMore = run([undo], undone);
    expect(shown(oneMore)).toBe(500);
    expect(oneMore.saved).toBe(500);
    expect(oneMore.message).toBe("Nothing left to undo. Undo goes back 20 sips.");
  });

  it("the 20-sip limit folds the oldest sips into the total, in order", () => {
    const taps = Array.from({ length: 22 }, (_, i) => add(i + 1));
    const state = run(taps);
    expect(state.base).toBe(1 + 2);
    expect(state.sips[0]).toBe(3);
    expect(state.sips.at(-1)).toBe(22);
    expect(state.waiting).toBe(22);
    expect(shown(state)).toBe((22 * 23) / 2);
  });

  it("never changes the state it is given", () => {
    const start = run([add(250), add(500)]);
    const copy = structuredClone(start);
    run([add(250), undo, online, undo, offline], start);
    expect(start).toEqual(copy);
  });
});
