import type { CaseStudy } from "./types";

export const aiChatLatency: CaseStudy = {
  slug: "ai-chat-latency",
  title: "Why the AI chat took a minute to answer",
  stack: ["Python", "FastAPI", "Postgres", "SQLAlchemy", "LLM agents"],
  date: "10 and 11 Sep 2026.",
  headline: {
    value: "1.24 s to 0.04 s",
    label: "per database read in the chat assistant, measured on my machine",
  },
  summary: "On our test server, two answers from NutriBites, the AI chat inside NutriScan, took 54 s and 66 s. I timed every stage of one answer, then cut each database read from 1.24 s to 0.04 s, measured on my machine.",
  numbers: [
    {
      value: "54 s and 66 s",
      label: "two chat answers on our test server",
    },
    {
      value: "1.24 s to 0.04 s",
      label: "per database read",
      note: "Measured on my machine. The live server keeps a read-only safety check that costs more.",
    },
    {
      value: "0.47 s to 0.04 s",
      label: "the planned-meal read",
      note: "Measured on my machine.",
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
        "The second was the database. Reads ran one after another: 3 queries and 4 fetches added 6.2 s. Every read paid for several network round trips, and the same user data was fetched more than once per question.",
        "I ruled one thing out. I measured the model's thinking setting and it made no difference.",
      ],
    },
    {
      heading: "The fix",
      paragraphs: [
        "I changed how the chat reads the database. The same work included timeouts with a backup model, and a database connection that can only read. The chat engine already existed. I hardened it and sped it up.",
        "The changes to the reads:",
      ],
      bullets: [
        "A per-request prefetch starts the reads that every heavy question needs (targets, today's planned meal and memory) at the start of the request, and hands the same result to every caller.",
        "Each read became a single round trip. The database engine stopped opening a transaction and pinging before each query.",
        "The planned-meal read became one SQL statement, where before it was several REST calls.",
        "Known question templates run up front, so the planner can skip the slow step where the model writes SQL.",
      ],
    },
    {
      heading: "How I know it worked",
      paragraphs: [
        "I timed it locally before and after. Per-query time went from 1.24 s to 0.04 s. The planned-meal read went from 0.47 s to 0.04 s.",
        "The one-statement planned-meal result was byte-equal to the old path. On the read-only connection, Postgres refused writes: insert, update, delete and create table.",
        "All of these numbers are from my machine. After review the hard read-only guard was restored. With it back, the local figure was 0.08 s. On the real server the guard costs about 2 round trips per query, so 0.04 s is the local best case.",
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
    "All database timings were measured on my machine and are the local best case. None is a production number.",
    "The live server keeps a hard read-only guard that costs about 2 round trips per query. With the guard back, the local figure was 0.08 s.",
    "End-to-end chat response time after deploy was not measured.",
    "The stage values are rounded and come from one trace.",
    "I did not build the chat engine. I hardened and sped up an existing one.",
  ],
  demo: "chat-timeline",
  next: "sydney-missing-day",
};
