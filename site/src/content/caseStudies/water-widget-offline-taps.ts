import type { CaseStudy } from "./types";

export const waterWidgetOfflineTaps: CaseStudy = {
  slug: "water-widget-offline-taps",
  title: "A water widget that works offline",
  stack: ["Swift", "WidgetKit", "Kotlin", "Flutter", "Postgres"],
  date: "Committed 2 Dec 2026. On staging, not released as of 4 Dec 2026.",
  headline: {
    value: "0.3 to 1 s",
    label: "from tap to database and widget, in a burst of 17 taps on one Android phone",
  },
  summary: "A home-screen widget on iOS and Android that logs water with one tap. Every tap is first saved in a queue on the phone, so it survives no network and a closed app, and is then sent once when the app can reach the server.",
  numbers: [
    {
      value: "0.3 to 1 s",
      label: "from tap to database and widget",
      note: "A burst of 7 adds and 10 undos on one real Android phone.",
    },
    {
      value: "19",
      label: "contract tests for the queue and display rules",
    },
    {
      value: "3 to 6 s",
      label: "how late each tap landed with my first iOS approach",
      note: "Measured in the simulator log. The replacement updates immediately.",
    },
    {
      value: "about 8 s",
      label: "wait per tap with my first Android approach",
      note: "Seen on a real phone, and followed by an app-not-responding shutdown. The replacement takes about 0.5 s to queue and redraw.",
    },
    {
      value: "3 days",
      label: "age at which a queued tap is dropped",
      note: "Undo goes back 20 sips. A tap that fails 5 times for non-network reasons is also dropped.",
    },
  ],
  sections: [
    {
      heading: "What went wrong",
      paragraphs: [
        "This was a feature request, built in early December 2026. The widget shows a bottle, today's total and three round buttons: 250, 500 and Undo. Tapping updates it straight away. It is also on the iOS lock screen and in all 12 app languages.",
        "Three things went wrong while I built it:",
      ],
      bullets: [
        "On iOS, a widget button runs a piece of code called an intent. My first approach used the kind built for Live Activities, the live updates on the lock screen. Every tap landed 3 to 6 seconds late, because the system waits a fixed 3 seconds for an app that supports Live Activities. I measured this in the simulator log.",
        "On Android, my first approach started a background engine for Flutter, the framework the app is built in, for every tap. Each next tap waited about 8 seconds, and then the system shut the app down for not responding. I saw this on a real phone.",
        "Undo could increase the water total. The app published its own stale total seconds after an undo and brought the removed sip back.",
      ],
    },
    {
      heading: "The cause",
      paragraphs: [
        "A widget runs outside the app, in a separate, short-lived process with no login session and sometimes no network. If a tap talked to the server directly, it could be lost, sent twice, or fight with the app over the same numbers.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: ["Every tap is saved on the phone first and sent later:"],
      bullets: [
        "Two stored values with one writer each. Only the native widget code writes the tap queue. Only the app's Dart code, the Flutter side, writes the display state.",
        "Every tap gets a unique id that later becomes the database row id. If the same tap is sent twice, the database rejects the duplicate and the app treats that as already done.",
        "When the app runs, it drains the queue. Each tap goes through the same code path as an in-app tap, so it is also mirrored to Apple Health or Health Connect, the phone's health data store. Finished tap ids go into a done list.",
        "The widget shows the saved total plus queued taps not yet marked done.",
        "Limits: a tap older than 3 days is dropped, a tap that fails 5 times for non-network reasons is dropped, and undo goes back 20 sips. Each tap carries the account id, so a tap made under another login is never logged to the wrong account.",
        "I wrote the display rules once in Dart, ported them line for line to Swift and Kotlin, and pinned the Dart rules with 19 tests.",
        "I removed both slow first approaches. iOS now uses a plain app intent. Android uses a broadcast receiver, a small component that queues the tap and redraws the widget.",
      ],
    },
    {
      heading: "How I know it worked",
      paragraphs: [
        "There are 19 contract tests for the queue and display rules.",
        "On a real Android phone I ran a burst of 7 adds and 10 undos. Each reached the database and the widget 0.3 to 1 second after the tap, and the database, the app and the widget all ended on 0 for the day.",
        "On Android a tap now takes about 0.5 seconds to queue and redraw, and on iOS the update is immediate. I checked the iOS widget and its lock-screen variants on an iPhone simulator. Both platforms had sign-off on 2 Dec 2026 after hands-on testing.",
      ],
    },
    {
      heading: "What I would still check",
      paragraphs: [
        "The widget is merged to the staging branch. As of 4 Dec 2026 it is in neither the main branch nor a store release, so I have no production data.",
        "The iOS fill animation has not been checked on a real iPhone, because the simulator draws no widget animation.",
      ],
    },
  ],
  caveats: [
    "On staging only. Not in the main branch or a store release as of 4 Dec 2026, and not live for users.",
    "A tap does not sync to the server while the app is fully closed. It is kept on the phone and sent the next time the app runs.",
    "The Android timings come from one real phone. iOS was tested on an iPhone simulator, and the iOS fill animation was not checked on a real iPhone.",
    "Water tracking itself and its database storage were built by teammates. My water work is the two-way sync with Apple Health and Health Connect, later fixes, and this widget.",
  ],
  demo: "water",
  next: "health-sync-speed",
};
