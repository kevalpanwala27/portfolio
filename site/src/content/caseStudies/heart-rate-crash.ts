import type { CaseStudy } from "./types";

export const heartRateCrash: CaseStudy = {
  slug: "heart-rate-crash",
  title: "The smartwatch that crashed the app",
  stack: ["Kotlin", "Health Connect", "Flutter", "Dart"],
  date: "Fixed and pushed 4 Nov 2026.",
  headline: {
    value: "1.3M samples",
    label: "heart-rate readings a watch can write in 30 days, read into memory in one message",
  },
  summary: "The Android app crashed about 15 seconds after every launch for people whose watch wrote heart rate every few seconds, because it tried to read a month of raw readings into memory at once. The fix summarises the readings per day in native Kotlin, so only about 30 day rows reach the app.",
  numbers: [
    {
      value: "about 1.3M",
      label: "synthetic heart-rate samples over 30 days in the test data",
      note: "Generated data on Android 16 and 17 emulators. A watch that records every few seconds produces roughly 0.5M to 1.3M in 30 days.",
    },
    {
      value: "49 to 164 MB",
      label: "peak Java heap during the read, after the fix",
      note: "Before, the read went over the app's memory limit of about half a gigabyte. Measured on emulators with generated data.",
    },
    {
      value: "about 30",
      label: "day rows that cross to Flutter for 30 days",
      note: "Before, 0.5M to 1.3M sample maps crossed in one message.",
    },
    {
      value: "6",
      label: "vitals that matched an independent calculation in every time window",
    },
    {
      value: "about 51 s",
      label: "30-day heart-rate read with pages of 100",
      note: "Over 12 minutes with the default page size.",
    },
  ],
  sections: [
    {
      heading: "What went wrong",
      paragraphs: [
        "A user reported that the app began crashing a few seconds after they connected it to Google Health. The crash came back on every cold start, about 15 seconds after the home screen loaded.",
        "It hit people whose watch wrote heart rate every few seconds. Steps, sleep and other data synced fine for them, but no heart-rate rows ever reached the database.",
      ],
    },
    {
      heading: "How I found it",
      paragraphs: [
        "After the user report I looked in Crashlytics, the crash reporting tool. It showed out-of-memory errors inside the message encoder on Android 16 and 17.",
        "A database check showed the tell-tale: affected accounts had zero heart-rate rows while every other health type was present.",
        "The crash already existed in version 1.9.8, so the health sync speed-up in 1.9.9 did not cause it.",
      ],
    },
    {
      heading: "The cause",
      paragraphs: [
        "On Android the app read 30 days of raw heart-rate samples through a third-party health plugin. The plugin turns every sample into a small map and sends the whole list to the Flutter side in one message. A watch that records every few seconds produces roughly 0.5 to 1.3 million samples in 30 days.",
        "That one message was bigger than the app's memory limit, about half a gigabyte, so Android ended the app. An out-of-memory kill is a native fatal error, so a try/catch in Dart, the language of the Flutter side, cannot catch it. The only real fix is to never ask for that much data.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: [
        "I added a native Kotlin function that reads Health Connect, Android's health data store, page by page. For heart rate a page is 100 records, so memory stays bounded. The function folds the samples into one row per local day: average, minimum, maximum, latest value and number of minutes. Only those day rows cross to Flutter. iOS already worked this way.",
        "A teammate created the Kotlin bridge to Health Connect. I added the per-day vitals function to it.",
        "I also changed the Dart code so that Android heart rate can never fall back to a raw multi-day read. That closes the path even for an older app binary running newer Dart code.",
        "The same push removed dead health code and fixed a separate bug: deleting a meal from Health Connect silently did nothing once a user had more than 1,000 nutrition records.",
        "The fix was 8 files, 183 lines added and 43 removed. I pushed it on 4 Nov 2026. It is in the main branch at version 1.10.9.",
      ],
    },
    {
      heading: "How I know it worked",
      paragraphs: [
        "I tested on Android 16 and Android 17 emulators. A temporary seeding screen, never committed, wrote about 1.3 million synthetic samples.",
      ],
      bullets: [
        "The old code reproduced the crash on that data. The new code did not crash.",
        "Peak Java heap during the read was 49 to 164 MB.",
        "The native day rows matched an independent Python calculation of the same seed data: all 6 vitals in every time window, exactly. The values synced to the dev database matched too.",
        "A simulated run of an old binary with new Dart code did not crash.",
        "A 30-day heart-rate read took over 12 minutes with the default page size and about 51 seconds with pages of 100.",
        "Four read-only review passes came before the final edits: native, Dart, the channel contract between the two, and a sceptic pass.",
      ],
    },
    {
      heading: "What I would still check",
      paragraphs: [
        "All testing was on emulators with synthetic data. The check on a real watch is still open.",
        "I have no crash-rate number from after the release.",
        "Android 13 and lower were reasoned about and never run.",
      ],
    },
  ],
  caveats: [
    "Tested on Android 16 and 17 emulators with generated data. It has not been verified on a real smartwatch.",
    "No crash-rate figure from after the release is available.",
    "Android 13 and lower were reasoned about and never run.",
    "A teammate created the Health Connect Kotlin bridge. I added the per-day vitals function to it.",
  ],
  demo: null,
  next: "scan-cancel-across-instances",
};
