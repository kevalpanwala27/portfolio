import type { CaseStudy } from "./types";

export const healthSyncSpeed: CaseStudy = {
  slug: "health-sync-speed",
  title: "A faster first health sync",
  stack: ["Swift", "Kotlin", "Flutter", "HealthKit", "Health Connect"],
  date: "Coded 15 Oct 2026, committed 16 Oct, device runs and follow-up fixes 23 Oct 2026.",
  headline: {
    value: "12.4 s to 7.1 s",
    label: "first-connect wait, two builds on one Android test phone",
  },
  summary: "Connecting NutriScan to Apple Health or Health Connect for the first time made people wait while nine data types synced one after another. I moved the heavy summing into native code and ran the types in three parallel lanes, under the constraint that the stored rows and timestamps stay the same.",
  numbers: [
    {
      value: "12.4 s to 7.1 s",
      label: "first-connect wait on a real Android phone",
      note: "Run 2 against run 4 of the new branch, single runs on one test phone. The old production build was never timed.",
    },
    {
      value: "5.8 s",
      label: "first sync of all 9 types on an iOS simulator",
      note: "Seeded with 54,576 samples over 90 days from two fake sources. No real iPhone was measured.",
    },
    {
      value: "31 days",
      label: "of steps and energy values identical between the old and new builds",
      note: "Same phone, same account, same data, 23 Sep to 23 Oct 2026.",
    },
    {
      value: "13 of 13",
      label: "parity test results identical between old and new calculations",
      note: "The test was removed before I committed, at my tech lead's request, so nothing guards this today.",
    },
    {
      value: "3 lanes",
      label: "sync the 9 data types in parallel, each taking the next type the moment it is free",
      note: "Before, the nine types synced strictly in sequence.",
    },
  ],
  sections: [
    {
      heading: "What went wrong",
      paragraphs: [
        "Apple Health and Health Connect are the health data stores on iOS and Android. NutriScan reads from them. After someone tapped Connect for the first time, there was a long wait before the health cards filled in. The Month and 3-Month tabs on the health cards were slow too.",
      ],
    },
    {
      heading: "How I found it",
      paragraphs: [
        "I traced the whole connect flow across the app, the native code, the database and the server. The database turned out to be fast: two key reads took 30 ms and 46 ms. The time went on the phone, in three places:",
      ],
      bullets: [
        "Nine data types synced strictly in sequence, with 27 database round trips.",
        "Every raw sample was shipped from native code to Dart, the language the Flutter app is written in. Dart only needed to know which days had changed.",
        "A permission probe checked five metrics one by one.",
      ],
    },
    {
      heading: "The cause",
      paragraphs: [
        "Too much raw data crossed between native code and Flutter, and independent jobs waited in a single queue. For a smartwatch owner one month can be tens of thousands of samples, each converted and copied one at a time.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: [
        "The constraint was: same screens, same order, same rows and timestamps stored, only faster, with no database change. The work shipped in the 1.9.9 line and is in the main branch.",
        "The changes:",
      ],
      bullets: [
        "Steps and energy are summed per source in native code on both platforms: HealthKit statistics on iOS (HealthKit is Apple's health API), a Kotlin sum on Android. Before, every raw sample went to Dart.",
        "On a first run, native code returns only the list of days that changed.",
        "The nine types sync in three parallel lanes. A follow-up keeps the lanes always busy: each lane takes the next type the moment it is free. The first version waited for fixed groups of three to finish.",
        "Weight sync reads the health store once, down from twice. The five-metric permission probe runs in parallel.",
        "Testing on the real phone found a hang. A helper meant to share one in-flight request waited on itself and never finished, which blocked every permission check. I fixed it.",
        "I fixed a related older bug: the home cards did not reload after the connect screen closed.",
      ],
    },
    {
      heading: "How I know it worked",
      paragraphs: [
        "The timing is the first-connect wait on a real Android phone. Run 2, the first version of the speed-up with fixed groups of three, took 12.4 s. Run 4, with always-busy lanes, took 7.1 s. Both runs are builds of the new branch, so this gain comes from the always-busy lanes and overlapped reads.",
        "The values were checked four ways:",
      ],
      bullets: [
        "A parity unit test fed the same fixture data through the old and new calculations. 13 of 13 results were identical.",
        "On the real Android phone, with fresh installs and five timed runs, the report values matched the dev database exactly.",
        "Old build against new build, on the same phone, account and data: every steps and energy day from 23 Sep to 23 Oct 2026 was identical.",
        "On an iOS simulator seeded with 54,576 samples over 90 days from two fake sources, all 72 steps and energy rows matched an independent replica of the seeding formula. The first sync of all 9 types took 5.8 s.",
      ],
    },
    {
      heading: "What I would still check",
      paragraphs: [
        "The old production build was never timed, so I have no before number for the work as a whole.",
        "The parity test was removed before I committed, at my tech lead's request, so nothing guards the calculation today.",
        "iOS was tested on a simulator with seeded data only. I have no measurement from a real iPhone or Apple Watch. Each timing is a single run on one test phone or one simulator.",
      ],
    },
  ],
  caveats: [
    "12.4 s and 7.1 s are two builds on one Android test phone. 12.4 s is an earlier build of the same speed-up, and the old production app was never timed.",
    "All timings are single runs on one test phone and one simulator. None is a production-wide average.",
    "iOS was tested on a simulator with seeded data, with no real iPhone or Apple Watch.",
    "I extended existing native code. I did not create the Health Connect bridge or the HealthKit manager.",
  ],
  demo: "lanes",
  next: "heart-rate-crash",
};
