# Content script for the long home page

Every concept shows ALL chapters below, in this order, with these facts. Each concept may rename a chapter
to fit its format (a streaming service calls chapters seasons, a status page calls case studies incidents)
and may rewrite sentences in its own voice, but must not change, add or drop a fact or a number.
Anything in [SQUARE BRACKETS] is a placeholder that must stay visible as written.
The small "Note" lines are honesty caveats. Keep each one near its number, in small text.

The model for pacing is the inspiration site (see `../docs/research/inspiration-visual.md`): about 18,500 px
tall, dense chapters alternating with quiet ones (one giant number, one sentence, one quote), every tile
holding one number or one idea, no tile that is a paragraph. This page is about Keval the person and
engineer. NutriScan is one chapter of it, the biggest one, not the whole page.

Voice: first person, plain, specific, a little dry. No hype words.

---

## 1. Top bar and hero

- Name: Keval Panwala. Role line: Software Engineer · Bengaluru.
- Headline idea: the engineer you hand the problem to. He builds the whole product (the app, the native
  code, the backend and the AI), then measures whether it worked.
- Direction line (small, near the role line): Targeting AI Engineer and Forward Deployed Engineer roles.
- Sub: One year as a core engineer on NutriScan, an AI nutrition app on iOS, Android and Apple Watch in
  12 languages. Before that, he built and shipped a learning app alone as an intern.
- Top bar links, in page order: NutriScan · Case studies · Blog · Working with AI · About, then "Email me".
- Actions: "Email me" (mailto:kapanwala24@gmail.com) and "Read my resume".
- Phone home screen, under the eight apps: three shortcuts to chapters further down, Notes (chapter 7b) ·
  Files (chapter 11a) · Settings (chapter 13). Notes is a shortcut, not a ninth app.
- Links: LinkedIn linkedin.com/in/kevalpanwala · GitHub github.com/kevalpanwala27 · X x.com/PanwalaKeval.
- Live line: Latest release: NutriScan 1.10.9 on 3 Dec 2026 (from the App Store, checked hourly).
- "Where I've worked" strip: one line of names under the hero, newest first, as text (never draw a logo), with a
  link "Roles and dates" to the timeline in chapter 3: NutriScan · CarriBiz · Ostello · Bharti Soft Tech ·
  Zidio Development · atQor · Aasma Technology Solutions · Brindley Technologies.
- Open to: AI Engineer and Forward Deployed Engineer roles, and software engineer roles across mobile, backend
  and AI.
- NutriScan store links (public): play.google.com/store/apps/details?id=app.nutriscan and
  apps.apple.com/in/app/nutriscan-calorie-diet-plan/id6479204257.

## 2. By the numbers (REMOVED 2026-12-04)

Removed at Keval's request. Its facts moved: the commit dates and the "counted from git" note sit under the commit
count in chapter 4, and the release figures sit in the Releases card of chapter 11b. The phone's home screen still
shows commits, active days and the latest release.

## 2b. What you can hand me (the positioning chapter; seven problems, each with one proof from this page)

Intro: Seven kinds of problem. Each one points to proof further down the page.

Rules for this chapter: proof only, no adjectives about himself. Each tile is a link to the chapter that
holds the proof. Keep each tile to a label, the problem in a few words, and one proof line.

1. **Build the feature, end to end.** Proof: Intermittent Fasting. The app screens, a Live Activity on iOS,
   a foreground service on Android and a fasting notification scheduler on the server that respects time zones.
2. **Make it fast.** Proof: AI chat answers took a minute because of a slow model endpoint and database reads
   that each made five network round trips. I fixed the endpoint and cut the round trips to three. (Links to case study 7.)
3. **Find the bug nobody can reproduce.** Proof: a date that vanished only for users in Sydney.
   (Links to the Sydney case study.)
4. **Put AI in the product, and test it.** Proof: AI chat features, a merged fix in the official ElevenLabs
   Flutter SDK, and 1,800 replayed scan runs that showed a faster change got fewer hard cases right. (Links to chapters 10 and 11a.)
5. **Answer a business question with data.** Proof: a revenue sources dashboard and an ads review, built
   from the production database. (Links to chapter 11a.)
6. **Ship it.** Proof: 77 version bumps, builds 147 to 234, on two stores, with review rejections and over-the-air patches handled.
   (Links to chapter 11b. Label: Proof in Megaphone.)
7. **Check that it worked.** Proof: three A/B tests. One said "don't ship it". One cost sign-ups and was too small to call. (Links to chapter 11b.)

## 3. My path

Timeline, oldest to newest, drawn left to right: four entries across on a wide page, fewer as it narrows, one
under another on a phone. A thin rail joins each version badge to the next. One line each.

| When | What | Line |
|---|---|---|
| Oct 2021 | Pandit Deendayal Energy University | Started B.Tech in Computer Science. |
| Jun 2022 | First public code | Opened a GitHub account. 52 public repositories since. |
| Jul 2022 | Brindley Technologies | Trainee. Front-end work on a CRM built with Django. |
| 2023 | Learning in public | A 24-day Python series, then my first Flutter apps. |
| May to Jul 2024 | Aasma Technology Solutions | Software developer intern. Built a community app in Flutter. |
| Jun to Aug 2024 | atQor | Software engineer intern. Worked on an HR system with Azure DevOps. |
| Aug to Nov 2024 | Zidio Development | Mobile developer intern. Led 7 developers on a video-calling and chat app. |
| Jan to Apr 2025 | Bharti Soft Tech | Software developer intern. Built a Flutter app for requesting and comparing supplier quotes. |
| May 2025 | Graduated | B.Tech, CGPA 8.65. |
| Jun to Sep 2025 | Ostello | Built and shipped an AI learning app alone. Downloads went from 10K to 17K. |
| Dec 2025 to Jan 2026 | CarriBiz | Flutter developer, part-time. |
| Dec 2025 to now | NutriScan | Software Engineer. Core engineer across app, native, backend and AI. |

Every workplace is in the timeline, with dates from the LinkedIn profile (read 2026-12-04). There is no separate
"Also worked with" list.

- Freelance block: REMOVED 2026-12-04 at Keval's request (the resume page row too).

## 4. NutriScan (the main chapter, Dec 2025 to now)

Intro: NutriScan reads a photo of your meal and tells you what is in it. I joined in December 2025.
I work on all four layers, usually on the same feature.

Chapter number: 1,105 commits (pushed branches, merges left out). Split: app 948 · server 82 · chat API 48 · cron 14 ·
gallery 6 · docs 6 · workers 1.

Four layers (one tile each, 4 to 5 items):

- **Flutter, the app:** Intermittent Fasting · cancel flow and paywall · Vacation Mode and Home 2.0 · a faster
  first health sync · Onboarding v2 and Progress, co-built.
- **Swift and Kotlin, the native code:** 5 of the 6 live home-screen widgets, plus a water widget in testing ·
  fasting Live Activity, and its Android foreground service · per-day health summaries in Kotlin and Swift ·
  52% of the app's live Kotlin · a launch-crash fix on a teammate's Apple Watch app.
- **FastAPI and Postgres, the backend:** discovery engine in SQL, with its tests · server side of the image move
  to Cloudflare R2 · backend for the cancel screen, in one database call · fasting notifications that respect
  each user's time zone · first version of meal-scan cancellation.
- **LLM agents, the AI:** chat history with sessions, background answers, weekly limit · a faster model endpoint
  and fewer database round trips · chat API trusts only the signed-in user's token, with tests ·
  voice assistant: 12 of its 51 app tools, fixes for dropped calls · a live test of generated diet plans, and
  prompt rules for real-food checks and three new goals.

"One tap, four layers" process strip (6 steps, the water widget). A small "in testing" tag sits beside the heading:

1. Tap. A widget button on the home screen (Swift on iOS, Kotlin on Android).
2. Queue. The tap is saved on the phone with a unique id, even with no network.
3. Drain. When the app next runs, it sends each queued tap (Dart).
4. Store once. The id becomes the database row id, so a tap sent twice is rejected (Postgres).
5. Mirror. The same sip is written to Apple Health or Health Connect.
6. Show. The widget shows saved water plus taps still waiting.

Beyond features (one number per tile):

- 1,209 lint problems the auto-fixer could not handle, plus 4,919 fixed automatically, with a check that blocks new ones.
- About 2.6M redundant analytics events found per month. Note: estimate from the audit before the fix.
- 5 round trips to 3 per database read in the chat assistant, on the server. The read-only check that ships
  is 2 of the 3.
- Every release: crash triage, store submission, A/B tests. Also Meta ad campaigns and the daily reels.

### 4b. Everything I shipped (a dense index; one short line each, grouped; this is the "release notes" of the year)

In the app
- Intermittent Fasting: End to end: timers, targets, streaks, weekly charts, a Live Activity on iOS and a foreground service on Android.
- Discovery cards: The app side of my discovery engine: suggestion cards in fixed spots on Home, the meal screen and Progress, and a report of each card shown, used or dismissed.
- Cancel flow: A progress screen built from the user's own data, shown before they leave, then a reason step and an offer.
- Paywall: Plan cards, a scratch-card offer, an exit offer started by a teammate, and a real diet-plan preview for free users.
- Vacation Mode: Pause auto-logging, with a calendar and a banner.
- Home 2.0: A home screen you can rearrange, with pinned macro widgets, a Today's Count gauge and a fibre trend.
- Recommended calories: Rows on Home that suggest calories for each meal slot, with tap to log.
- Onboarding v2: Co-built with a teammate, who wrote the first flow, its animations and the plan reveal. I built most of the paywall screens, reworked the flow and added about half of the funnel analytics.
- Coach marks: A reusable spotlight and a first-scan hint that walk a new user to their first scan.
- Progress: Co-built with a teammate. My parts: readiness score, micronutrient coverage, a BMI card, and weekly and monthly comparison cards.
- Health monitoring: Co-built with a teammate. I rebuilt the vitals side (heart rate, HRV, blood oxygen, breathing rate and body temperature) to read Apple Health and Health Connect on demand, and built its shared chart.
- Water: Two-way sync with Apple Health and Health Connect on a teammate's water tracker, and a quick-add button that remembers your last custom amount. A home-screen widget is in testing, not yet released.
- Body measurements: Tracking, and a Units page for metric, imperial or a custom mix.
- Memories: A daily "Ask Yourself" question card on Home that builds up a profile of the user.
- Meal detail sheets: Meal feedback, edit macros, refresh meal, missing-item suggestions with units, and the short video shown while a scan runs.
- Referral: On a teammate's referral system: the referral-code step in onboarding, share messages in 12 languages and the referral card.
- Club: The weekly leaderboard screen, built on an earlier one by a teammate, a "vs" comparison card on Home, and a toggle to hide your profile from the ranking.
- Meal scan: Cancel with confirmation, zoom controls and label autofocus on a teammate's camera screen, and Vegetable, Bakery and Microwave categories.
- Meal tools: Copy a meal to up to 5 days at once, filters, favourites search, sodium and fibre tracking.
- Health report: Weight journey chart and weekly trend tiles. Calories burned on the Home calorie ring.
- Email sign-in: On phones: I took a teammate's web-only one-time-code flow and made it work on iOS and Android, with a switch between phone and email, and throwaway addresses blocked.
- Store rating prompt: Built around both stores' rules, with 34 tests.
- Deep links: A tested catalogue of 23 destinations, and notifications that open the right tab.
- Themes and layouts: Light and dark theme (with a teammate), one shared way of opening bottom sheets across the app, and layouts for tablets, small phones and normal phones.
- Account deletion: A dialog that explains why deletion is blocked, a billing reminder sheet and a reworked confirmation dialog, on a teammate's deletion page. I also polished a teammate's data-export request screen.
- Maintenance screen: It remembers visitors and tells them when the app is back.
- Feedback phone number: An optional phone number in feedback, with a country picker and validation.
- A/B experiments: Three tests, built in the app: the new logging hub, a paywall before sign-in on Android, and the referral screen.

On the phone itself (native)
- Home-screen widgets: On Android (Kotlin) and iOS (Swift). I wrote five of the six that are live and a teammate added the sixth, Quick Scan. A seventh, for water, is mine and in testing.
- Live Activity: Fasting Live Activity on iOS, and the foreground service that keeps the fasting timer running on Android.
- Health summaries: Per-day heart-rate and vitals summaries in Kotlin and Swift, so a month of raw readings never crosses to the app. 52% of the app's live Kotlin is mine, and 60% of the Health Connect bridge file.
- Apple Watch: On a teammate's Apple Watch app: a launch-crash fix on watchOS 27, paid-access gating, a restyled Today slide and fasting screen, and fixes so a voice meal log is not lost or logged twice.
- Crash fixes: Crash fixes in native code on both systems: an out-of-memory crash in the Health Connect reader, an Apple Watch launch crash, a dead camera shutter on iOS, and an Android guard for Health Connect and billing crashes.

In the AI chat (NutriBites)
- Chat history: With sessions, and a follow-up chip you can tap.
- Background chat: A chat that keeps going when you switch apps.
- Weekly limit: For free users, with an upgrade card.
- Faster answers: Found that a slow model endpoint caused the minute-long answers and changed the default, then cut each database read from five network round trips to three.
- Backup model: When the first model fails to start its answer, the chat now falls through to the backup model, with the cached system prompt restored.
- Signed-in user only: The chat API takes the user from the verified sign-in token, so a request naming another user is refused. With tests.
- Attachments: Moved chat attachment storage on the server from Firebase to Cloudflare R2, and fixed an out-of-memory crash when attaching files.
- Health answers: Answers about glucose, vitals, water, weight and body measurements.
- Voice assistant: 12 of its 51 app tools. The screen now stays awake during a call, so auto-lock no longer cuts it off, and I fixed four other causes of dropped or silent calls.
- Diet-plan evaluation: A live test that generates real plans for 48 profiles and checks each against targets worked out independently and against safety rules.

On the servers
- Discovery engine: Built in four layers: SQL rules, a server client, a rate-limited API endpoint and the app cards, with SQL and unit tests. 7,049 lines, all mine.
- Cancel screen backend: The endpoint behind the cancel flow. It loads from one database call, because one new connection cost about 2.2 s on our servers.
- Image uploads: Presigned uploads to Cloudflare R2, and image compression on the server for the photos it uploads.
- Fasting notifications: A fasting notification scheduler with quiet hours in each user's time zone, and a glucose check reminder.
- Maintenance recall: The server records who saw the maintenance screen, and a scheduled job tells them in 12 languages when the app is back.
- Server SQL: Over a quarter of the live SQL in the main server is mine, in 27 files that are all mine.
- Meal data export: The first version: the request handler, a one-a-day limit and the email flow. A teammate later rebuilt the file formats.
- Push templates: Wrote the 12-language templates for the fasting, subscription, billing, referral, export, vacation, daily-summary and maintenance pushes.
- Error alerts: Added error alerts at failure points across three services, then a pass to stop them flooding.
- Rate limit: A per-IP rate limit on the public gallery endpoints, and tighter access checks there. A teammate hardened both the same day.
- Email check: A check that blocks throwaway email addresses.

Quality
- 12 languages: Added Vietnamese and took the app to 12 languages, with a translation style guide and a check that fails the build when a language is missing a line.
- Checks: A check before every commit, and a pipeline that runs the tests on every change.
- Maestro flows: Wrote 44 of the 68 end-to-end test flows, about three quarters of the flow lines.
- Android SDK 36: Android updated to target SDK 36 for Play Store rules.
- Releases: 77 version bumps, builds 147 to 234.
- Developer docs: For deep links and remote config.

### 4c. Short stories (small tiles, one number each)

- 2.2 s. That is what one new database connection cost on our servers. So the cancel screen loads from one
  database call, not several in parallel.
- 83 files. An app-wide smoothness pass, checked by hand on a real Android phone, 24 checks, before it
  shipped.
- 34 tests. The store rating prompt, covering every way the sheet can close. It replaced a prompt that broke
  both stores' rules.
- 3 down to 1. Subscription offers were fetched 3 times on every app open.
- 5 days. Copy one meal to as many as five dates in one go.
- 4 causes. Meals synced with Health Connect kept vanishing. Four separate causes, found in device logs
  and fixed.
- 11 issues. Reported by German and French users. Each one was traced to its cause before any fix.

Live tile: NutriScan 1.10.9, released 3 Dec 2026. The app is rated 4.6 on the US App Store from 445 ratings,
as of 4 Dec 2026.
Note: that is the app's rating, the work of the whole team.

Credit line (small): I'm one of the core engineers. Over 40% of the app code written since I joined is mine,
measured with git blame on the released code, tests and generated files left out. The meal-scan and diet-plan
engines, the camera, the water tracking screens and the watch app's first version are my teammates' work.

## 5. How I work, measured (REMOVED 2026-12-04)

Removed at Keval's request. The Habits app in the hero phone keeps the short version: 276 of 363 active days, peak
month, peak hours, longest streak, busiest day. Its button now reads "See what I shipped" and goes to the release
notes in chapter 4.

## 6. Statement (REMOVED 2026-12-04)

Removed at Keval's request.

## 7. Case studies (seven; each opens its own page on the real site)

Each has: tag, title, headline number, what happened, cause, fix, proof. Cases 1, 2 and 3 have a demo.

1. **The day that disappeared in Sydney** · Flutter · headline "4 Oct"
   - What: after clocks went forward in Sydney on 4 Oct 2026, that day could not be opened in the app, and
     every older day showed the day before. Brisbane, with no daylight saving, was fine.
   - Cause: the app stepped back one day by subtracting 24 hours. That day was 23 hours long. Midnight on
     5 Oct minus 24 hours is 11 PM on 3 Oct.
   - Fix: step by calendar date, not by hours. Fixed in 5 places, 1 day after the clock change.
   - Proof: checked on a real Android phone set to Sydney time. A test now covers 3 clock-change dates.
   - DEMO (must work): a toggle between "Old code: minus 24 hours" and "My fix: one calendar day" over a list
     of swipes back from Mon 5 Oct. Old: Mon 5 Oct, Sat 3 Oct, Fri 2 Oct, Thu 1 Oct, Wed 30 Sep (4 Oct skipped).
     Fixed: Mon 5 Oct, Sun 4 Oct, Sat 3 Oct, Fri 2 Oct, Thu 1 Oct.
2. **A water widget that works offline** · Swift, Kotlin, Flutter · headline "0.3 to 1 s"
   - What: a home-screen widget that logs water with one tap, on iOS and Android, in 12 languages.
   - Hard part: a widget is not the app. It has no login and sometimes no network. On iOS the first approach
     landed every tap 3 to 6 s late. On Android the first approach made each tap wait about 8 s.
   - Fix: every tap is saved in a queue on the phone with a unique id, then sent once. Taps older than 3 days
     are dropped. Undo goes back 20 sips.
   - Proof: 19 tests. On a real Android phone, a burst of 7 adds and 10 undos each reached the database in
     0.3 to 1 s, and the database, the app and the widget ended on the same number.
   - Status: in testing, not yet released.
   - DEMO (must work): buttons "+250 ml", "+500 ml", "Undo" and an "Offline / Online" switch. Offline: taps
     raise the widget total and a "waiting to sync" count. Online: waiting count goes to 0 and "saved" total
     catches up.
3. **A faster first health sync** · Swift, Kotlin, Flutter · headline "12.4 s to 7.1 s"
   - What: connecting Apple Health or Health Connect made people wait while 9 data types synced one by one.
   - Cause: every raw sample crossed from native code to Flutter, and independent jobs waited in one queue.
   - Fix: sum in native code and send only totals. Run the 9 types in 3 lanes that never sit idle.
   - Proof: every steps and energy day across 31 days was identical between the old and new builds. On an iOS simulator with
     54,576 samples, the first sync of all 9 types took 5.8 s.
   - Note: 12.4 s was my first version of the speed-up and 7.1 s the final one, both on one Android test phone. The old build was never timed.
   - In the lanes demo the one-lane (old build) state shows "not timed", never 12.4 s.
   - DEMO (optional): 9 blocks running in one lane versus three lanes.
4. **The smartwatch that crashed the app** · Kotlin · headline "1.3M samples"
   - What: for people whose watch records heart rate every few seconds, the Android app crashed about 15 s
     after every launch.
   - Cause: the app pulled 30 days of raw readings into memory in one message. That can be 1.3 million samples.
   - Fix: summarise the readings per day in Kotlin. About 30 day rows cross to the app, not 1.3 million samples.
   - Proof: peak memory fell to between 49 and 164 MB. All 6 vitals matched an independent calculation.
   - Note: tested on Android 16 and 17 emulators with generated data.
5. **Cancelling an AI scan that runs on another server** · FastAPI, Postgres · headline "2 checkpoints"
   - What: a meal scan runs for many seconds on one server. The cancel request can reach a different one.
   - Fix: two layers. If the scan is on this server, stop it at once so no more AI tokens are spent. Always
     write a "cancelled" flag to the database, which the scan checks before the costly model call and before
     saving.
   - Result: in my version, rows already created were removed from 5 tables. A teammate later changed this to
     hide the scan instead.
   - Server side and the app's cancel action built in one day, 3 Apr 2026. The confirm dialog followed on 7 Apr.
6. **When Notion slowed down, so did we** · Python · headline "5 calls"
   - What: on 1 Oct 2026 Notion's API slowed down. Feedback replies, which read from Notion, hung. Features
     that have nothing to do with Notion timed out on the same server: food search and location lookup.
   - Cause: a blocking call inside async code. While it waited for Notion, up to 60 s, the server could not
     serve anyone else.
   - Fix: moved all 5 Notion calls to their own pool of 3 worker threads. 26 lines.
   - Proof: slow requests in the morning burst fell from between 64 and 108 to 35. Note: measured with a
     second change of mine live at the same time, so the number belongs to both.
   - Honest detail: that second change, a fix to the location lookup, treated a symptom. I reverted it the
     next day and moved two more blocking endpoints off the main loop.

7. **Why the AI chat took a minute to answer** · FastAPI, Postgres, LLM agents · headline "5 round trips to 3"
   - What: on our test server, two NutriBites answers took 54 s and 66 s.
   - How I found it: I read the traces step by step, timing every stage of one answer.
   - Cause 1: the AI model's endpoint. Its three calls, two for planning and one that writes SQL, took 36.9 s
     of the 53.9 s. The same request took 2.2 to 3.7 s through one endpoint and 5.9 to 27.5 s through the
     other, 6 runs each.
   - Cause 2: database reads ran one after another: 3 queries and 4 fetches added 6.2 s. Each read made five
     network round trips, 1.24 s on the test server.
   - Ruled out: the model's "thinking" setting. I measured it and it made no difference.
   - Fix: use the faster model endpoint by default. Fetch what every heavy question needs once, at the start of
     the request. Fewer round trips per read. The planned-meal read became one SQL statement. Known questions
     skip the slow step where the model writes SQL.
   - Proof: on the server each read made 5 round trips before and 3 after, with the read-only check that ships.
     On my machine a read then took 0.04 s, or 0.08 s with the check. Note: the server was not timed after the
     change.
   - Later: two weeks later I made the chat fall through to the existing backup model when the first model fails
     to start its answer. The read-only check and the backup model were already there; I removed the check to save round trips, review caught it,
     and I put it back the same morning.
   - Dates: 10 and 11 Sep 2026.
   - This case should get a simple visual: a timeline bar of one 54 s answer split into its stages
     (model 29 s is the largest block), drawn with CSS boxes. Stage values: start 1.3 s · planner 1.5 s ·
     query 1.2 s · model writes SQL 29 s · query 1.3 s · planner again 6.4 s · 3 queries and 4 fetches 6.2 s ·
     answer 5 s · save 0.9 s. Note: stages rounded, from one trace of 53.9 s.

## 7b. Notes: the blog (added 2026-12-07; sits between the case studies and Ostello)

- Chapter label: Notes · the blog. Headline: Some fixes need more room.
- Sub: Longer notes on problems from my work, including the parts that went wrong.
- One card for the newest post: its date and reading time, title, the line under the title, its topics,
  "Read the post" (opens the post on this site) and "Also on Medium". Beside them, "In this post": the post's own
  headings, each a link to that part of the post.
- With more than one post: up to three earlier posts as small cards under it (date, reading time, title, the line
  under the title), then "All N posts" to the list on /blog.
- The post shown today, the only one published:
  - 7 Dec 2026 · 5 min read · topics: AI chat · Postgres · Performance.
  - Title: Thirteen seconds of our AI chat had nothing to do with AI
  - Line under the title: What I learned making a chat that writes its own SQL faster, including the one line I
    shouldn't have deleted.
  - In this post: 1 How a question turns into an answer · 2 A slow read with no AI in it · 3 Then the round trips ·
    4 The line I deleted · 5 My clever fix, and the simple one · 6 The bug I shipped in the fix ·
    7 What I'm still not sure about.
  - It is the long form of case study 7 (the AI chat).
- Rule: a post's title, the line under it and its body are Keval's words from the .md file in his blog folder,
  shown exactly as written. Nothing in them is reworded here or on the site (`npm run check:posts` compares them).
  Only published posts are shown.

## 8. Quote (quiet chapter)

REMOVED 2026-12-04 until the quote arrives (Keval). Was: a quote from a teammate.

## 9. Ostello (second full chapter, Jun to Sep 2025, intern, remote)

Intro: Before NutriScan I was the only developer on Ostello's AI learning app. I built it and shipped it to
the Play Store and the App Store.

- 10K to 17K downloads while I was there, after a business-model change I advised on.
- 1 developer. Both stores.
- 4 payment paths: Razorpay, Cashfree, Google Play Billing, Apple In-App Purchases.
- 4 languages: English, Hindi, Bahasa Indonesia and Arabic, which reads right to left.
- AI voice chat and an "AI Practice" mode.
- Under the hood: Flutter 3.27.4 to 3.32.4, and networking moved from Retrofit to Dio.
- No screenshot and no phone mock: Keval has none (2026-12-04). The app name and its two AI features are one card in the grid.

## 10. Side projects and open source

- **Fix merged into the official ElevenLabs Flutter SDK** · open source
  - Pull request 36, merged 1 Jun 2026. I also filed the bug report it closes.
  - It fixes two crashes that happened when a voice session ended. 68 lines added, 23 removed, 56 tests passing.
  - Link: github.com/elevenlabs/elevenlabs-flutter/pull/36
- **untold** · in development
  - An anonymous mental-health support app: journal, mood tracking, an AI listener, an anonymous wall and
    encrypted peer chat. 12 languages.
  - Flutter, FastAPI, Supabase.
  - How it is built: I'm the product owner. Claude writes most of the code under my direction, and I run
    every build and every database change myself. Two other developers have
    written part of the app.
- **Headtalk** · not launched yet
  - A calm self-help app: AI chat, mood check-ins, calming exercises, and a safety layer with helplines for
    each country.
  - Flutter app, FastAPI services, Supabase, Next.js website. 224 commits so far.
- **learning-dashboard** · public on GitHub
  - An Android app in Kotlin and Jetpack Compose that keeps working offline.
  - 14 commits in one evening, 7 Oct 2026. Version 1.0 is a download on GitHub.
- Earlier builds (one small row): Mend-Ai, an AI couples-therapy app in Flutter (2025) · PropertyPro, a
  property listing web app in React and Node (2024) · OnlyNews, a news reader in Flutter (2023).

## 11. How I work with AI

Intro: I build with AI coding agents every day, so I built brakes for them.

- Headline idea: Agents can read production. Guard scripts refuse their writes.
- 2 guard scripts run before an agent's tool call. Reads pass. Writes are refused.
- One of them blocks all 306 write operations of our analytics connector. Both refuse anything they do not
  recognise.
- Note (small, in this chapter): the guards check each command before it runs. They do not replace read-only
  credentials.
- 51 test cases keep the command guard honest.
- The lesson (give this its own tile): the first version passed all 42 of its hand-written test cases. Then I
  asked the agent to check it once more. Its attack suite got 17 of 17 writes through. It never
  stripped quotes, so a wrapped command slipped past. I fixed that and made it open scripts, Makefiles
  and npm scripts too.
- 41 session notes saved between 1 Sep and 30 Oct 2026, 17 of them handoff notes, so the next session starts
  where the last one stopped.
- Agents test on devices: I use an agent that drives the iOS simulator and the Android emulator. I added its
  device skills and updated its rules in our repo, and set it up on my own project.
- On my own project, untold: 6 project agents, 4 commands and 6 skills.
- Note: the notes are written by the agent during my sessions. I review and keep them.

## 11a. Reports and tools I build with Claude (a full chapter; pages my team opens and reads)

Intro: When the team asks a question, I come back with a page they can open.

Hard rule for this chapter: the business pages are shown closed, as a title and one line each. Never draw
their contents, never invent a chart or a figure for them, and never show a revenue, user or spend number.

- **Business questions**
  - Revenue sources dashboard. Where paying users come from, by platform, country and channel. Built from
    the production database and the subscription platform, in 14 datasets, all read-only. Dec 2026.
  - Ads review. How many users the ads really bring, checked against our own database. Dec 2026.
  - Daily business snapshot. One table from three systems, made when I ask for it. It reads all three and
    writes to none.
- **Engineering studies**
  - Meal scan speed study. Where every second of a scan goes, measured read-only in production. Every claim
    is tagged as code, data or unverified. Nov 2026.
  - Before and after test (give this the largest tile in the chapter). I tested one speed-up before it could
    ship: 300 stored scans replayed 3 times per version, 1,800 runs, plus the team's 51 hard cases, with every
    database write blocked. It was faster: 26.8 s to 16.4 s (median scan time, estimated end to end). But hard
    cases passing fell from 46 of 51 to 41 of 51. It did not ship. Note: my tech lead set the goal, wrote the
    51 hard cases and made the final call. I built the replay test and the page.
  - State-machine audit. Every feature that moves through states, reviewed by 11 agents with one area each,
    then a lead pass on every serious finding. My manager asked for it. Nov 2026.
- **Design before code**
  - Line: I draw the screen before it is built, from the app's real components.
  - Five screens, as five small tiles: units settings · body measurements · new diet-plan goals ·
    calories-burned ring · Club post and comments.
- **Content tooling**
  - Reels pipeline. Python tools render each reel: text goes where the shot is calm, cuts land on the beat,
    and no clip was used twice in those 500. 500 reels rendered in 25 batches.

## 11b. Beyond the code: ads, experiments and releases (a short chapter: one row of four cards)

Intro: I'm an engineer first. When the product needs its ads checked, an A/B test built or a release pushed, I do
that too.

Shortened on 2026-12-04 at Keval's request. One fact per card, no charts:

- **Tracking audit · Sep 2026.** Google and Apple sign-ups, 64% of all sign-ups, never sent the sign-up event. I checked what the
  app really sent to the ad platform. Android purchases were counted twice. I turned the double count off.
- **Experiments · three A/B tests.** One test said "don't ship it". One cost sign-ups and was too small to call. The old logging button beat the new
  hub: 34.3% of new users logged a meal, against 29.8%. In the week it ran, a paywall before sign-in on Android cost
  about 12 points of sign-ups. Purchases were too few to call. The third test started in Nov 2026.
- **Releases.** App Store and Play Console submissions. 77 version bumps, build 147 to build 234 (version 1.7.9
  to 1.10.9), plus the store submissions that went with them. Review rejections, policy forms and over-the-air
  patches included.
- **Ads and reels.** I ran NutriScan's campaigns in Ads Manager. Budgets, targeting and the ad creatives. I also
  make NutriScan's daily Instagram reels. (Ad results are not shown. Add them only if NutriScan agrees.)

## 12. Quote (quiet chapter)

REMOVED 2026-12-04 until the quote arrives (Keval). Was: a quote from the founder.

## 13. Skills and education

- Languages: Dart, Kotlin, Swift, Python, Java, C/C++, JavaScript.
- Mobile: Flutter (BLoC, Provider, Riverpod), WidgetKit, Live Activities, watchOS, platform channels.
- Backend and cloud: FastAPI, WebSockets, PostgreSQL (Supabase), Firebase, Cloudflare R2 and Workers, Node.js.
- AI and analytics: OpenAI, Gemini, LLM agents, RevenueCat, PostHog, A/B testing, localisation in 12 languages.
- Tools: Git, Xcode, Android Studio, Shorebird, Postman.
- Cloud and operations: Google Cloud Run, Docker, Linux servers over SSH, Infisical for secrets.
- Watching production: SigNoz (OpenTelemetry traces and logs), Crashlytics, PostHog.
- Health and platform: HealthKit, Health Connect, WidgetKit, ActivityKit, WatchConnectivity.
- AI tooling: ElevenLabs voice agents, Claude Code with MCP servers.
- Testing: unit and SQL tests, Argent (an agent that tests on simulators), Maestro.
- Growth: Meta Ads Manager, Meta Events Manager, A/B testing.
- One card beside Education, in this order. Never list machine learning as a skill.
  - AI, already used at work: AI coding agents, MCP servers, voice agents, LLM agents in a chat backend, and replay
    tests before a model change.
  - Currently learning, not skills yet: A 25-step AI path, outside work hours, that leads to machine learning and
    deep learning. One step is done: a Forward Deployed Engineer roadmap.
- Education: B.Tech, Computer Science and Engineering, Pandit Deendayal Energy University, 2021 to 2025, CGPA 8.65.

## 13b. Currently learning (REMOVED 2026-12-04)

Removed as a chapter at Keval's request. It is now the one card in chapter 13. The 9-topic track with "Now: Python"
is not drawn anywhere: Python is already in the skills list from work.

## 14. About me

- Photo: Keval's GitHub profile picture (taken 2026-12-04, at his request).
- From Bharuch in Gujarat. I live and work in Bengaluru.
- Outside work: trekking, reading, badminton, cricket, table tennis, running.
- 1,959 LinkedIn followers, as of Dec 2026. I post about what I build there and on X.
- I also make NutriScan's daily Instagram reels: the edit, the music and the captions.
- What I want next: AI Engineer and Forward Deployed Engineer roles.
- "How it started" line: REMOVED 2026-12-04 at Keval's request.

## 15. Contact

- Headline: Hiring an AI or Forward Deployed Engineer? Email me.
- Sub: I can walk you through any of this live: a case study, how the widget works, or my agent setup.
- kapanwala24@gmail.com · Read my resume · LinkedIn · GitHub · X.
- Beside the email button, a small button: Copy address. After a tap it reads Copied for a moment (Not copied if
  the browser refuses), and a screen reader is told "Email address copied." The email button stays the main action.

## Footer

On every page, on the dark ink band (2026-12-08; the canvas does not draw the footer):

- Keval Panwala · Software Engineer · Bengaluru
- This visit is painted in [the name of the base colour]. Reload for another. (The ten names are the labels in
  design/tools/palettes.py: Indigo (the original), Cobalt blue, Midnight navy, Deep teal, Forest green, Charcoal,
  Espresso brown, Burgundy, Plum, Royal purple. With JavaScript off the page is indigo and "Reload for another."
  is not shown.)
- Back to top
- This site: NutriScan · Case studies · Blog · Resume. (The site adds "Home" first on every page except the home
  page.)
- Elsewhere: LinkedIn · GitHub · X · Medium
- Contact: kapanwala24@gmail.com
- The name once more, Keval Panwala, drawn as wide as the page in the visit's colour. It is decoration and is
  hidden from screen readers.

Not in the printed resume.

## Base colour (2026-12-04)

The design file is drawn in indigo. The built site shows one of ten base colours, picked at random on each visit
(docs/decisions.md row 29). The canvas page "Colour options" shows all ten. No wording changes with the colour.

## Phone layout (2026-12-04, site only)

Below 641px wide the home page uses a shorter layout. The words above are unchanged and all of them stay in the
page. What a phone adds is a few labels of its own, which are not in the design:

- Version history: "Newest first. The version numbers are a joke, the dates are real." replaces the line about
  "oldest first, left to right", because a phone lists the newest update first. Button: "Show all 12 updates" /
  "Show the newest only".
- Case studies: each shows its tag, number, title and "Read the full story". Button: "What happened and the fix" /
  "Hide the details".
- App library: five notes show. Button: "Show all N release notes" / "Show five".
- Reports: "Show the test results" / "Hide the test results". Skills: "Show all N groups" / "Show five groups".
- The hero's "Open to:" line is not drawn on a phone (the line above the heading already says it).
- Notes: the card keeps everything except "In this post", the list of the post's headings. On a post's own page
  the "On this page" list is not drawn either, so the post starts on the first screen.

Rules: site/src/app/globals.css, "The phone layout". Tablets and laptops are not affected.

## Blog pages (2026-12-07, site only)

The canvas draws the home page. The blog also has two kinds of page of its own on the site, drawn like the case
pages (one app opened full screen):

- `/blog`, the list. Label: Notes · the blog. Headline: Notes from my work. Sub: Longer pieces on problems I
  worked on, including the parts that went wrong. Newest first. Then one card per post, the same card as on the home
  page, and a last line: The posts are also on Medium: medium.com/@kapanwala24.
- `/blog/<slug>`, one post, in yellow (the Notes app). Top: "Blog" (back to the list) and "Also on Medium"; the
  label Notes with the topics; the date and reading time; the title; the line under it. Then "On this page" and the
  post itself. After the last line: "First published on Medium on <date>." with "Read it on Medium"; a card "The case
  study behind this post" that opens that case page; and, once there is more than one post, "Next post" and
  "All N posts".
- The AI chat case page links back: a card "On the blog" with the post's date, reading time and title.
- A post first published on Medium names its Medium address as the page's canonical address, and is left out of
  the sitemap. `/blog` itself is always in it.

## Resume page (2026-12-08, site only)

The canvas draws the home page. `/resume` is a page of its own, drawn as a document opened in the Files app, and it
prints to a plain A4 sheet. Its words live in `site/src/content/resume.ts`.

- Order: name and role line, contact links, one-line summary, Experience, Earlier experience, Projects and open
  source, Skills, Education, Currently learning.
- Contact links: email, LinkedIn, GitHub, Medium, X. No phone number, and no PDF to download: the page has a
  "Print or save as PDF" button instead.
- NutriScan has seven bullets. The first gives the git counts, as chapter 4 does: 1,105 commits across 7
  repositories and 77 version bumps (builds 147 to 234) in 12 months, and "Over 40% of the app code written since I
  joined is mine". The other six are the one-page resume's own sentences: the faster text-to-SQL chat, the safer
  chat, the LLM evaluations, what was built end to end, experiments and audits, and a last "Also" line.
- Ostello uses chapter 9 as three bullets. Earlier experience uses chapter 3, newest first.
- Projects and open source uses chapter 10, plus one entry for the Medium post "Thirteen seconds of our AI chat had
  nothing to do with AI", and one more line on Headtalk: its chat service has a 224-case evaluation suite.
- Skills, Education and Currently learning use chapter 13 and the learning card, with one item left out: the
  resume page names no AI coding tool, so "Claude Code with MCP servers" is not in its AI tooling row.

## Motion (2026-12-08, site only)

The canvas is still. The site moves a little, the way a phone does, and never in print or for a reader who has
asked for less motion:

- an app on the hero phone grows out of the icon that was tapped, and the home screen settles back in;
- buttons and pill links give under a press; on a device with a pointer, cards that are links lift and the
  arrow of a "read more" link moves;
- each block of a chapter rises into place as it is scrolled to;
- the case studies, the blog and the resume arrive over a short slide;
- the demos, the app library tabs and the "show more" parts change over a moment;
- case studies and posts show a thin reading bar under the pinned bar;
- when the home page is first drawn, the hero phone's icons settle in one after the other, its commit bars grow
  and its active-days meter fills, once, in under half a second; the headline does not move;
- the watch's number rolls in when it changes;
- the header underlines the link of the chapter being read, and its bar turns a shade darker after the hero.

No words change with any of it. The tokens and the rules are in the "Motion" section of
`site/src/app/globals.css`.
