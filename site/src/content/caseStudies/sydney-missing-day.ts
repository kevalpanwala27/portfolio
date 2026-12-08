import type { CaseStudy } from "./types";

export const sydneyMissingDay: CaseStudy = {
  slug: "sydney-missing-day",
  title: "The day that disappeared in Sydney",
  stack: ["Flutter", "Dart"],
  date: "Bug visible from 4 Oct 2026. Fix committed 5 Oct 2026.",
  headline: {
    value: "4 Oct",
    label: "the day that could not be opened in the app for users in Sydney",
  },
  summary: "After clocks went forward in Sydney on 4 Oct 2026, that day could not be opened in NutriScan, and every older day showed the day before. The app stepped back one day by subtracting 24 hours, and that day was 23 hours long.",
  numbers: [
    {
      value: "5",
      label: "places in the app that stepped between days by hours, all fixed",
    },
    {
      value: "1 day",
      label: "from the clock change to the fix commit",
      note: "4 Oct to 5 Oct 2026, measured to the commit.",
    },
    {
      value: "3 x 6",
      label: "clock-change dates times day steps covered by the test",
      note: "The test only bites when run with a daylight-saving time zone set. Automated checks run in UTC.",
    },
    {
      value: "55 / 17",
      label: "lines added and removed, across 8 files",
      note: "Includes a 25-line test.",
    },
  ],
  sections: [
    {
      heading: "What went wrong",
      paragraphs: [
        "NutriScan is an AI nutrition app. On its home screen you swipe back through days to see the meals for each one.",
        "On 4 Oct 2026 clocks went forward in New South Wales. After that, for users in Sydney, swiping back skipped 4 October. Every older page showed the day before the one it should. Picking 4 October in the calendar opened 5 October. Users in Brisbane, which has no daylight saving, were fine.",
      ],
    },
    {
      heading: "How it was found",
      paragraphs: [
        "An internal ticket was raised after the clock change. I reproduced the skip by working through the app's date arithmetic for that week.",
      ],
    },
    {
      heading: "The cause",
      paragraphs: [
        "The day of a clock change is 23 hours long. The home pager, the code that turns a swipe into a date, worked out the day for page N as today's midnight minus N times 24 hours. Midnight on 5 October minus 24 hours is 11 PM on 3 October, so 4 October was jumped over.",
        "There was a second, matching mistake. Counting the days between two dates with a plain time difference rounds the 23-hour day down to zero.",
        "Nothing about this was specific to Australia. Any region with daylight saving would have hit it on its own clock-change day. Sydney was first.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: [
        "I changed the code to step by calendar date. A helper that adds N days to a date, built from year, month and day, already existed. I had added it on 21 Sep 2026. It replaced the hour arithmetic. I added a new helper that counts the days between two dates using UTC midnights, so a short or long local day cannot change the answer.",
        "The fix was 8 files, 55 lines added and 17 removed, including a 25-line test. I committed it on 5 Oct 2026, one day after the clock change. It is in the main branch.",
        "I applied the two helpers in five places:",
      ],
      bullets: [
        "The home day pager",
        "The meal-plan pager",
        "The day arrows and the Yesterday and Tomorrow labels",
        "The copy-meal date list",
        "The calendar grid",
      ],
    },
    {
      heading: "How I know it worked",
      paragraphs: [
        "I set a real Android phone to the Australia/Sydney time zone. Every day from 5 October back to 28 September was reachable with its own meals. The calendar jump to 4 October worked. The copy-meal date list was correct.",
        "A unit test checks 6 dates, 5 steps back, from each of three anchor dates. They cover the Australian spring-forward, the European fall-back and the US fall-back. The test checks that every day is hit once and that the round-trip count matches.",
      ],
    },
    {
      heading: "What I would still check",
      paragraphs: [
        "The unit test only catches this bug when it runs with a daylight-saving time zone set. Our automated checks run in UTC, where the test passes trivially. So by default it does not guard against a repeat.",
      ],
    },
  ],
  caveats: [
    "Checked on a real Android phone set to the Australia/Sydney time zone.",
    "The automated test passes trivially in UTC, which is what the automated checks use. It only catches the bug when run with a daylight-saving time zone set.",
    "The bug was not specific to Australia. Any daylight-saving region would have hit it on its own clock-change day.",
    "The helper that adds calendar days already existed before this fix. This fix added the day-counting helper and used both.",
    "Who raised the ticket is not recorded.",
  ],
  demo: "sydney",
  next: "water-widget-offline-taps",
};
