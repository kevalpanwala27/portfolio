import type { CaseStudy } from "./types";

export const scanCancelAcrossInstances: CaseStudy = {
  slug: "scan-cancel-across-instances",
  title: "Cancelling an AI scan that runs on another server",
  stack: ["Python", "FastAPI", "Postgres", "Cloud Run", "Flutter"],
  date: "Server and the app's cancel action 3 Apr 2026. Confirmation dialog 7 Apr 2026.",
  headline: {
    value: "2 checkpoints",
    label: "where a running scan checks the database for a cancelled flag",
  },
  summary: "A meal scan runs for many seconds inside one server process, but the cancel request can arrive at a different copy of the server. I built the cancel in two layers: stop the task in memory if it is here, and always write a cancelled flag to the database that the scan checks before each expensive step.",
  numbers: [
    {
      value: "2",
      label: "checkpoints where the scan checks the cancelled flag",
      note: "Before the second model call and before the final save.",
    },
    {
      value: "5",
      label: "tables my first version cleaned up after a cancel",
    },
    {
      value: "4",
      label: "server commits, all on 3 Apr 2026",
      note: "The app's cancel action came the same day. Its confirmation dialog followed on 7 Apr 2026.",
    },
  ],
  sections: [
    {
      heading: "The problem",
      paragraphs: [
        "NutriScan reads a photo of a meal and tells you what is in it. That scan runs for many seconds. Before this work there was no way to stop a scan once the photo was sent.",
        "This was feature work. The design problem comes from how the service is hosted. The backend runs on Cloud Run as several instances that scale automatically. Each instance is a copy of the server, and each one keeps its running scan tasks in its own memory. A cancel request is not guaranteed to reach the instance that holds the task.",
      ],
    },
    {
      heading: "The cause",
      paragraphs: [
        "Cancelling a running task only works inside the process that owns the task. On another instance the task list is empty, so an in-memory cancel does nothing. The scan would carry on, spend AI tokens, and save a meal the user did not want.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: [
        "I built the server side in four commits on 3 Apr 2026, and the app's cancel action the same day. On 7 Apr 2026 I added a confirmation dialog before a scan in progress is cancelled.",
        "The server cancel has two layers, plus cleanup:",
      ],
      bullets: [
        "A new cancel endpoint, protected by the same token check as the other endpoints.",
        "First layer: if the task lives on this instance, cancel it immediately, so no more AI tokens are spent.",
        "Second layer: in every case, write a cancelled status on the scan's database row. The database is shared by all instances. The scan pipeline checks this flag at two checkpoints: before the second, expensive model call and before the final save. A missing row also counts as cancelled.",
        "Cleanup: remove the session's tracking data and delete any rows the scan had already created across five tables: scan info, meal, sub-meals, questions and meal chats. This is there so that no half-finished or ghost meal stays in the user's history.",
        "The task wrapper treats a cancel as a normal ending, so no false alert is raised.",
      ],
    },
    {
      heading: "What I would still check",
      paragraphs: [
        "I have no recorded verification for this change. There is no test file, device log or measurement for it. I also have no figure for tokens, cost or time saved.",
        "The cross-instance reason is my explanation of how the code behaves: the task list is per process and the flag is shared. At the time I treated the database flag as a fallback for when the in-memory cancel did not take effect at once.",
        "The cancel in production today is different code. A teammate reworked it into a soft cancel without data loss on 2 Jun 2026, and the status handling was hardened on 20 Nov 2026. My cancelled-flag check is still in the code.",
        "The meal-scan engine itself is a teammate's work. This case covers the cancellation path only.",
      ],
    },
  ],
  caveats: [
    "No test, device log or measurement for this change is recorded.",
    "No token, cost or time saving was measured.",
    "The cross-instance reasoning describes how the code behaves. It was not the stated reason at the time, when the database flag was treated as a fallback.",
    "Today's production cancel was later reworked by a teammate and then hardened. My cancelled-flag check remains in it.",
    "I did not build the meal-scan engine. This is the cancellation path only.",
  ],
  demo: null,
  next: "notion-slowdown",
};
