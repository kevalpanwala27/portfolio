import { useReducer } from "react";
import { WATER_UNDO_DEPTH } from "@/content/cases";

// A small model of the water widget's offline queue.
// Offline, taps and undos pile up as "waiting". Going online sends them once each,
// so the saved total catches up with what the widget shows.

export interface WaterState {
  online: boolean;
  /** The most recent sips in ml, newest last. Undo removes from the end. */
  sips: number[];
  /** Total of sips too old to undo. */
  base: number;
  /** Total the database knows about, in ml. */
  saved: number;
  /** Taps and undos made offline that are not sent yet. */
  waiting: number;
  /** How many of those are undos. With any undo among them, they are counted as "changes", not "taps". */
  waitingUndos: number;
  message: string;
}

export type WaterAction = { type: "add"; ml: number } | { type: "undo" } | { type: "setOnline"; online: boolean };

/** Where the demo starts: offline, nothing tapped. Exported for the unit tests. */
export const initialWaterState: WaterState = {
  online: false,
  sips: [],
  base: 0,
  saved: 0,
  waiting: 0,
  waitingUndos: 0,
  message: "Offline. Tap the widget: it still counts.",
};

const sum = (list: number[]) => list.reduce((total, n) => total + n, 0);
const taps = (n: number) => (n === 1 ? "tap" : "taps");
const changes = (n: number) => (n === 1 ? "change" : "changes");

/** The whole queue model as one pure function. Exported for the unit tests. */
export function waterReducer(state: WaterState, action: WaterAction): WaterState {
  switch (action.type) {
    case "add": {
      const sips = [...state.sips, action.ml];
      let base = state.base;
      while (sips.length > WATER_UNDO_DEPTH) base += sips.shift() ?? 0;
      if (state.online) {
        return { ...state, sips, base, saved: base + sum(sips), waiting: 0, waitingUndos: 0, message: "Online. That tap reached the database once." };
      }
      const waiting = state.waiting + 1;
      return {
        ...state,
        sips,
        base,
        waiting,
        // "each" needs more than one tap
        message: waiting === 1 ? "Offline. 1 tap is saved on the phone, with its own id." : `Offline. ${waiting} taps are saved on the phone, each with its own id.`,
      };
    }
    case "undo": {
      if (state.sips.length === 0) {
        return { ...state, message: "Nothing left to undo. Undo goes back 20 sips." };
      }
      const sips = state.sips.slice(0, -1);
      if (state.online) {
        return { ...state, sips, saved: state.base + sum(sips), waiting: 0, waitingUndos: 0, message: "Online. The undo reached the database too." };
      }
      const waiting = state.waiting + 1;
      return { ...state, sips, waiting, waitingUndos: state.waitingUndos + 1, message: `Offline. The undo is queued like any tap. ${waiting} waiting.` };
    }
    case "setOnline": {
      if (!action.online) {
        return { ...state, online: false, message: "Offline. Tap the widget: it still counts." };
      }
      const sent = state.waiting;
      // an undo is not a tap: when any undo is among them, they are "changes"
      const sentWord = state.waitingUndos > 0 ? changes(sent) : taps(sent);
      return {
        ...state,
        online: true,
        saved: state.base + sum(state.sips),
        waiting: 0,
        waitingUndos: 0,
        message:
          sent > 0
            ? `Back online. ${sent} ${sentWord} sent, once each. Widget and database agree.`
            : "Online. Every tap goes straight to the database.",
      };
    }
  }
}

export function useWaterQueue() {
  const [state, dispatch] = useReducer(waterReducer, initialWaterState);
  return {
    online: state.online,
    /** What the widget shows: everything tapped, sent or not. */
    total: state.base + sum(state.sips),
    saved: state.saved,
    waiting: state.waiting,
    waitingLabel: `${state.waiting} ${taps(state.waiting)}`,
    message: state.message,
    add: (ml: number) => dispatch({ type: "add", ml }),
    undo: () => dispatch({ type: "undo" }),
    setOnline: (online: boolean) => dispatch({ type: "setOnline", online }),
  };
}
