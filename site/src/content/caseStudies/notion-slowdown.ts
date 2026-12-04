import type { CaseStudy } from "./types";

export const notionSlowdown: CaseStudy = {
  slug: "notion-slowdown",
  title: "When Notion slowed down, so did we",
  stack: ["Python", "FastAPI", "asyncio", "Notion API", "Cloud Run"],
  date: "Incident 1 Oct 2026. Fix committed 5 Oct 2026, live 6 Oct 2026.",
  headline: {
    value: "5 calls",
    label: "blocking Notion calls moved off the server's event loop",
  },
  summary: "When Notion's API slowed down on 1 Oct 2026, every request on one server instance stalled, because a blocking Notion call was being made directly inside async request handlers. I moved those calls onto a small dedicated thread pool, so a slow Notion call no longer blocks the other requests on that instance.",
  numbers: [
    {
      value: "5 to 0",
      label: "Notion calls made directly on the event loop",
    },
    {
      value: "3",
      label: "worker threads in the dedicated pool",
      note: "Matches Notion's rate limit of about 3 requests per second.",
    },
    {
      value: "up to 60 s",
      label: "how long one Notion call could hold the instance",
      note: "The client's default timeout. Hung requests of 60 to 98 s were seen.",
    },
    {
      value: "64 to 108, then 35",
      label: "requests slower than 8 s in the morning burst",
      note: "Measured on 6 Oct 2026 with a second change live at the same time, so it does not belong to this fix alone.",
    },
    {
      value: "26 lines",
      label: "added in 1 file, with 5 removed",
    },
  ],
  sections: [
    {
      heading: "What went wrong",
      paragraphs: [
        "On 1 Oct 2026 Notion's API was degraded. Our backend calls Notion from its feedback module. During the incident, in-app feedback replies, which read from Notion, hung. Features that have nothing to do with Notion timed out on the same server instance: food search timed out, and meals were saved without a location, because the reverse-geocode call, the location lookup, failed.",
        "The slowdown was Notion's incident. Our code made it worse.",
      ],
    },
    {
      heading: "How I found it",
      paragraphs: [
        "It came up in the morning triage of production alerts. Two alert types looked unrelated: a geocoding request that failed, and feedback replies that could not be fetched. I lined them up by time and by server instance in the logs of Cloud Run, where the backend is hosted. They came from the same instance in the same minutes. Hung feedback requests of 60 to 98 seconds were interleaved with connect timeouts for everything else.",
        "A fresh instance answered the same geocode call in 0.7 s in the same second. That showed the outside services were fine and the instance itself was stuck.",
      ],
    },
    {
      heading: "The cause",
      paragraphs: [
        "The server is async: one loop handles many requests by switching between them whenever one is waiting. The Notion client library is synchronous, with a 60-second default timeout. Calling it directly from an async handler means the loop cannot switch away until Notion answers.",
        "With Notion degraded, each call held the loop for up to a minute, and every other request on that instance waited behind it.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: [
        "All 5 Notion calls in the feedback module now run on a dedicated pool of 3 worker threads. The wait for Notion happens on a worker thread and the loop stays free.",
        "The pool is dedicated so that a Notion outage cannot fill the shared default pool that image generation, meal scans and uploads use. It has three threads because that matches Notion's rate limit of about 3 requests per second, so the load on Notion is no higher than before. I left alerts and error handling unchanged on purpose. The change was 1 file, 26 lines added and 5 removed.",
        "My first geocode fix, made the same day as the Notion fix, was wrong. It changed the pooling of the geocode client, which treated a symptom. My own follow-up reverted it the next day.",
      ],
    },
    {
      heading: "How I know it worked",
      paragraphs: [
        "Locally, I ran the dev server on the fix and pointed an Android dev build at my laptop. Feedback replies and reverse geocode both returned status 200 with no errors.",
        "The fix was live in production on 6 Oct 2026, together with the geocode change. With both live, the daily morning burst of requests had 35 slower than 8 s, down from 64 to 108 on earlier mornings.",
        "One geocode failure still occurred. That prompted a follow-up the same day: two more endpoints were also blocking the loop, and I moved them off it.",
      ],
    },
    {
      heading: "What I would still check",
      paragraphs: [
        "The figure of 35 covers this fix and a second change that were live together, so I cannot credit it to the Notion fix alone.",
        "This one change did not end the morning alerts. The burst got better and one failure remained. Whether the rest comes from CPU limits is still open, and that is a configuration question.",
        "Feedback fetches under a slow Notion have not been measured again. That needs another Notion outage.",
      ],
    },
  ],
  caveats: [
    "The drop to 35 slow requests was measured with a second change live at the same time.",
    "This fix did not end the morning alerts by itself. One failure remained, a follow-up moved two more blocking endpoints off the loop, and a CPU-limit question is still open.",
    "My first geocode fix treated a symptom and was reverted by my own follow-up the next day.",
    "The slowdown itself was Notion's incident. Our code only made its effect worse.",
    "The Notion failure path has not been measured again, because that needs another Notion outage.",
  ],
  demo: null,
  next: "ai-chat-latency",
};
