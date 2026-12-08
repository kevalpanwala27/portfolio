import type { CaseStudy } from "./types";

export const aiChatLatency: CaseStudy = {
  slug: "ai-chat-latency",
  title: "Why the AI chat took a minute to answer",
  stack: ["Python", "FastAPI", "Postgres", "SQLAlchemy", "LLM agents"],
  date: "10 and 11 Sep 2026, with a follow-up on 24 Sep.",
  headline: {
    value: "5 round trips to 3",
    label: "per database read in the chat assistant, on the server",
  },
  summary: "On our test server, two answers from NutriBites, the AI chat inside NutriScan, took 54 s and 66 s. I timed every stage of one answer, then fixed the two causes: a slow model endpoint, and database reads that each made five network round trips.",
  numbers: [
    {
      value: "54 s and 66 s",
      label: "two chat answers on our test server",
    },
    {
      value: "5 to 3",
      label: "network round trips per database read on the server",
      note: "Before: 1.24 s per read on the test server. I did not time the server after the change. The read-only check that ships is 2 of the 3.",
    },
    {
      value: "0.47 s to 0.04 s",
      label: "the planned-meal read",
      note: "Measured on my machine, before and after.",
    },
    {
      value: "36.9 s",
      label: "of one 53.9 s answer was spent in three calls to the AI model",
      note: "The same request took 2.2 to 3.7 s through one endpoint and 5.9 to 27.5 s through the other, 6 runs each.",
    },
    {
      value: "6.2 s",
      label: "added by 3 queries and 4 fetches running one after another",
      note: "Stages rounded, from one trace of 53.9 s.",
    },
  ],
  sections: [
    {
      heading: "What went wrong",
      paragraphs: [
        "NutriBites is the AI chat inside NutriScan. To answer a question it reads the user's data from the database, and for some questions the AI model writes the SQL query itself.",
        "On our test server, two answers took 54 s and 66 s.",
      ],
    },
    {
      heading: "How I found it",
      paragraphs: [
        "I read the traces step by step and timed every stage of one answer. A trace is the recorded timeline of one request.",
        "One answer of 53.9 s broke down like this. The stages are rounded and come from one trace:",
      ],
      bullets: [
        "Start: 1.3 s",
        "Planner: 1.5 s",
        "Query: 1.2 s",
        "Model writes SQL: 29 s",
        "Query: 1.3 s",
        "Planner again: 6.4 s",
        "3 queries and 4 fetches: 6.2 s",
        "Answer: 5 s",
        "Save: 0.9 s",
      ],
    },
    {
      heading: "The cause",
      paragraphs: [
        "There were two causes. The first was the AI model's endpoint. Its three calls, two for planning and one that writes SQL, took 36.9 s of the 53.9 s. The same request took 2.2 to 3.7 s through one endpoint and 5.9 to 27.5 s through the other, over 6 runs each.",
        "The second was the database. Reads ran one after another: 3 queries and 4 fetches added 6.2 s. Each read made five network round trips, 1.24 s in all on the test server, and the same user data was fetched more than once per question.",
        "I ruled one thing out. I measured the model's thinking setting and it made no difference.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: [
        "The chat engine already existed. I sped it up. The service had been running on the slower endpoint by default, and I made the faster one the default.",
        "The changes to the reads:",
      ],
      bullets: [
        "The query wrapper is now built once, not for every query, so a read no longer re-reads the structure of every table first.",
        "A per-request prefetch starts the reads that every heavy question needs (targets, today's planned meal and memory) at the start of the request, and hands the same result to every caller.",
        "Each read made fewer round trips. The database engine stopped opening a transaction and pinging before each query.",
        "The planned-meal read became one SQL statement, where before it was several REST calls.",
        "Known question templates run up front, so the planner can skip the slow step where the model writes SQL.",
      ],
    },
    {
      heading: "The read-only check",
      paragraphs: [
        "To save round trips I first removed the read-only guard on the chat's database connection. Review caught it and I put it back the same morning. It costs 2 of the 3 round trips a read makes today.",
        "The guard and the backup model were already there before me. Two weeks later, on 24 Sep 2026, I made the chat fall through to the existing backup model when the first model fails to start its answer, and restored the cached system prompt when it does.",
      ],
    },
    {
      heading: "How I know it worked",
      paragraphs: [
        "I did not time the server after the change. On my machine a read then took 0.04 s, or 0.08 s with the read-only guard back. The planned-meal read went from 0.47 s to 0.04 s on my machine.",
        "The one-statement planned-meal result was byte-equal to the old path. On the read-only connection, Postgres refused writes: insert, update, delete and create table.",
        "The 1.24 s comes from the test server's traces and the 0.04 s from my machine, so I do not set them side by side as a before and after.",
      ],
    },
    {
      heading: "What I would still check",
      paragraphs: [
        "I have no production latency number, and no measurement of end-to-end chat response time after deploy.",
        "The stage timings come from one trace, and the 54 s and 66 s answers were on our test server.",
      ],
    },
  ],
  caveats: [
    "The 1.24 s figure is from the test server. The 0.04 s, 0.08 s and 0.47 s figures are from my machine. The server was not timed after the change.",
    "The round-trip counts come from the code and my notes, not from a timed run.",
    "End-to-end chat response time after deploy was not measured.",
    "The stage values are rounded and come from one trace.",
    "I did not build the chat engine, its backup model or its read-only guard. I sped up an existing engine and kept the guard.",
  ],
  demo: "chat-timeline",
  next: "sydney-missing-day",
};
