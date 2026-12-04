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
- Actions: "Email me" (mailto:kapanwala24@gmail.com) and "Read my resume".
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
   a foreground service on Android and a notification scheduler on the server that respects time zones.
2. **Make it fast.** Proof: the AI chat's database reads went from 1.24 s to 0.04 s. Measured on my machine.
   0.08 s with the safety check that ships. (Links to case study 7.)
3. **Find the bug nobody can reproduce.** Proof: a date that vanished only for users in Sydney.
   (Links to the Sydney case study.)
4. **Put AI in the product, and test it.** Proof: AI chat features, a merged fix in the official ElevenLabs
   Flutter SDK, and 1,800 replayed scan runs before one model change. (Links to chapters 10 and 11a.)
5. **Answer a business question with data.** Proof: a revenue sources dashboard and an ads review, built
   from the production database. (Links to chapter 11a.)
6. **Ship it.** Proof: builds 96 to 234 on two stores, with review rejections and over-the-air patches handled.
   (Links to chapter 11b. Label: Proof in Megaphone.)
7. **Check that it worked.** Proof: three A/B tests. Two of them said "don't ship it". (Links to chapter 11b.)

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

Chapter number: 1,110 commits. Split: app 951 · server 84 · chat API 48 · cron 14 · gallery 6 · docs 6 · workers 1.

Four layers (one tile each, 4 to 5 items):

- **Flutter, the app:** Intermittent Fasting · Onboarding v2 · Home 2.0 · Progress, vitals and glucose
  monitoring · paywall, referral and cancel flows.
- **Swift and Kotlin, the native code:** 7 Android home-screen widgets and their iOS versions · fasting Live
  Activity · voice meal logging on Apple Watch · two-way water sync with Apple Health and Health Connect ·
  per-day heart-rate summing in Kotlin.
- **FastAPI and Postgres, the backend:** meal-scan cancellation · image move from Firebase to Cloudflare R2 ·
  discovery engine written in SQL · time-zone-aware notification scheduler · rate limiting and error alerting.
- **LLM agents, the AI:** NutriBites chat features · agent backend with timeouts and a backup model ·
  read-only SQL for model-written queries · voice assistant features · diet-plan prompt rules.

"One tap, four layers" process strip (6 steps, the water widget). A small "in testing" tag sits beside the heading:

1. Tap. A widget button on the home screen (Swift on iOS, Kotlin on Android).
2. Queue. The tap is saved on the phone with a unique id, even with no network.
3. Drain. When the app next runs, it sends each queued tap (Dart).
4. Store once. The id becomes the database row id, so a tap sent twice is rejected (Postgres).
5. Mirror. The same sip is written to Apple Health or Health Connect.
6. Show. The widget shows saved water plus taps still waiting.

Beyond features (one number per tile):

- 1,209 lint problems fixed by hand, plus 4,919 fixed automatically, with a check that blocks new ones.
- About 2.6M redundant analytics events found per month. Note: estimate from the audit before the fix.
- 1.24 s to 0.04 s per database read in the chat assistant. Measured on my machine. 0.08 s with the safety
  check that ships.
- Every release: crash triage, store submission, A/B tests. Also Meta ad campaigns and the daily reels.

### 4b. Everything I shipped (a dense index; one short line each, grouped; this is the "release notes" of the year)

In the app
- Home 2.0: a home screen you can rearrange, with pinned macro widgets, a Today's Count gauge and a fibre trend.
- Intermittent Fasting, end to end: timers, targets, streaks, weekly charts, a Live Activity on iOS and a
  foreground service on Android.
- Water: two-way sync with Apple Health and Health Connect, and custom amounts. A home-screen widget is in
  testing, not yet released.
- Progress: readiness score, micronutrient coverage, streaks, a BMI card and monthly comparisons.
- Health monitoring: heart rate, wrist temperature and other vitals, plus blood-glucose logging with consent.
- Body measurements tracking, and a Units page for metric, imperial or a custom mix.
- Vacation Mode: pause auto-logging, with a calendar and a banner.
- Onboarding v2: new flow with animations, a plan reveal and full-funnel analytics.
- Paywall and subscriptions: plan cards, exit offer, scratch-card offer, a real diet-plan preview for free users.
- Cancel flow: a progress screen built from the user's own data, shown before they leave.
- Referral: codes, deep links, share messages in 12 languages.
- Club: weekly leaderboard screen, a "vs" comparison card, sharing, and a privacy toggle.
- Meal scan: cancel with confirmation, zoom controls and label autofocus on a teammate's camera screen, and
  Vegetable, Bakery and Microwave categories.
- Meal tools: copy a meal to up to 5 days at once, filters, favourites search, sodium and fibre tracking.
- Health report: weight journey chart, weekly trends, net calories.
- Email sign-in with a one-time code, with throwaway email addresses blocked.
- Store rating prompt that follows both stores' rules, with 27 tests.
- Deep links for 18+ paths, Siri suggestions, and notifications that open the right tab.
- Light and dark theme, one shared family of bottom sheets, and layouts for tablets, small phones and normal phones.
- Data export request screen and a redesigned account-deletion flow.
- Maintenance screen that remembers visitors and tells them when the app is back.

On the phone itself (native)
- 7 Android home-screen widgets in Kotlin and their iOS versions in Swift.
- Fasting Live Activity on iOS.
- Apple Watch (extending a teammate's app): Today slide, voice meal logging, fasting screen, a launch-crash fix.
- Fixes for platform crashes on both systems.

In the AI chat (NutriBites)
- Chat history with sessions, follow-up questions and attachments.
- A chat that keeps going when you switch apps.
- A weekly limit for free users with an upgrade card.
- Answers about glucose, vitals, water, weight and body measurements.
- A voice assistant that no longer drops the call when the phone locks.

On the servers
- Meal data export as a CSV file, sent by email.
- Presigned image uploads to Cloudflare R2, with server-side image compression.
- A discovery engine in SQL that decides which card a user sees next, with rate limits and tests.
- A fasting notification scheduler that respects each user's time zone, and a glucose check reminder.
- Push notification templates in 12 languages.
- Error alerts across three services, then a pass to stop them flooding.
- A rate limit per IP address and tighter security on the public gallery.
- A check that blocks throwaway email addresses.

Quality
- Added Vietnamese and took the app to 12 languages, with a translation style guide and a check that fails the
  build when a language is missing a line.
- A check before every commit, and a pipeline that runs the tests on every change.
- Android updated to target SDK 36 for Play Store rules.
- About 100 version bumps and store releases.
- Developer docs for deep links, remote config and onboarding.

### 4c. Short stories (small tiles, one number each)

- 2.2 s. That is what one new database connection cost on our servers. So the cancel screen loads from one
  database call, not several in parallel.
- 83 files. An app-wide smoothness pass, checked by hand on a real Android phone, 24 checks, before it
  shipped.
- 27 tests. The store rating prompt, covering every way the sheet can close. It replaced a prompt that broke
  both stores' rules.
- 3 down to 1. Subscription offers were fetched 3 times on every app open.
- 5 days. Copy one meal to as many as five dates in one go.
- 4 causes. Meals synced with Health Connect kept vanishing. Four separate causes, found in device logs
  and fixed.
- 11 issues. Reported by German and French users. Each one was traced to its cause before any fix.

Live tile: NutriScan 1.10.9, released 3 Dec 2026. The app is rated 4.6 on the US App Store from 445 ratings,
as of 4 Dec 2026.
Note: that is the app's rating, the work of the whole team.

Credit line (small): I'm one of the core engineers. The meal-scan and diet-plan engines, the camera and the
watch app's first version are my teammates' work.

## 5. How I work, measured (REMOVED 2026-12-04)

Removed at Keval's request. The Habits app in the hero phone keeps the short version: 277 of 363 active days, peak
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
   - Fix: sum the readings per day in Kotlin. About 30 day rows cross to the app, not 1.3 million samples.
   - Proof: peak memory fell to between 49 and 164 MB. All 6 vitals matched an independent calculation.
   - Note: tested on Android 16 and 17 emulators with generated data.
5. **Cancelling an AI scan that runs on another server** · FastAPI, Postgres · headline "2 checkpoints"
   - What: a meal scan runs for many seconds on one server. The cancel request can reach a different one.
   - Fix: two layers. If the scan is on this server, stop it at once so no more AI tokens are spent. Always
     write a "cancelled" flag to the database, which the scan checks before the costly model call and before
     saving.
   - Result: no half-finished meal in the user's history. Rows already created are cleaned from 5 tables.
   - Server side built in one day, 3 Apr 2026. The app's confirm dialog followed on 7 Apr.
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

7. **Why the AI chat took a minute to answer** · FastAPI, Postgres, LLM agents · headline "1.24 s to 0.04 s"
   - What: on our test server, two NutriBites answers took 54 s and 66 s.
   - How I found it: I read the traces step by step, timing every stage of one answer.
   - Cause 1: the AI model's endpoint. Its three calls, two for planning and one that writes SQL, took 36.9 s
     of the 53.9 s. The same request took 2.2 to 3.7 s through one endpoint and 5.9 to 27.5 s through the
     other, 6 runs each.
   - Cause 2: database reads ran one after another: 3 queries and 4 fetches added 6.2 s.
   - Ruled out: the model's "thinking" setting. I measured it and it made no difference.
   - Fix: fetch what every heavy question needs once, at the start of the request. One round trip per read.
     The planned-meal read became one SQL statement. Known questions skip the slow step where the model writes SQL.
   - Proof: 1.24 s to 0.04 s per database read, and 0.47 s to 0.04 s for the planned-meal read. Note: measured
     on my machine; the live server keeps a read-only safety check that costs more.
   - Also in this work: timeouts with a backup model, and a database connection that can only read.
   - Dates: 10 and 11 Sep 2026.
   - This case should get a simple visual: a timeline bar of one 54 s answer split into its stages
     (model 29 s is the largest block), drawn with CSS boxes. Stage values: start 1.3 s · planner 1.5 s ·
     query 1.2 s · model writes SQL 29 s · query 1.3 s · planner again 6.4 s · 3 queries and 4 fetches 6.2 s ·
     answer 5 s · save 0.9 s. Note: stages rounded, from one trace of 53.9 s.

## 8. Quote (quiet chapter)

REMOVED 2026-12-04 until the quote arrives (Keval). Was: a quote from Nesan · Software Engineer, NutriScan.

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
    every build and every database change myself.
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

Intro: I build with AI coding agents every day. So I built the brakes first.

- Headline idea: Agents can read production. Guard scripts refuse their writes.
- 2 guard scripts run before an agent's tool call. Reads pass. Writes are refused.
- They block all 306 write operations of one analytics tool, and refuse unknown operations by default.
- Note (small, in this chapter): the guards check each command before it runs. They do not replace read-only
  credentials.
- 51 test cases keep the guards honest.
- The lesson (give this its own tile): my first version passed 42 tests I wrote by hand. Then I asked an agent
  to attack it, and 17 of 17 writes got through. I rebuilt it to allow a short list and refuse everything else.
- 41 handoff notes saved from my sessions between 1 Sep and 30 Oct 2026, so the next session starts where
  the last one stopped.
- Agents test on devices: I set up an agent that drives the iOS simulator and the Android emulator.
- On my own project, untold: 7 project agents, 4 commands and 6 skills.
- Note: the notes are written by the agent during my sessions. I review and keep them.

## 11a. Reports and tools I build with Claude (a full chapter; pages my team opens and reads)

Intro: When the team asks a question, I come back with a page they can open.

Hard rule for this chapter: the business pages are shown closed, as a title and one line each. Never draw
their contents, never invent a chart or a figure for them, and never show a revenue, user or spend number.

- **Business questions**
  - Revenue sources dashboard. Where paying users come from, by platform, country and channel. Built from
    the production database and the subscription platform, in 14 datasets, all read-only. Dec 2026.
  - Ads review. How many users the ads really bring, checked against our own database. Dec 2026.
  - Daily business snapshot. One table a day from three systems. It reads all three and writes to none.
- **Engineering studies**
  - Meal scan speed study. Where every second of a scan goes, measured read-only in production. Every claim
    is tagged as code, data or unverified. Nov 2026.
  - Before and after test (give this the largest tile in the chapter). I tested one speed-up before it could
    ship: 300 stored scans replayed 3 times per version, 1,800 runs, plus 51 hard cases, with every database
    write blocked. It was faster: 26.8 s to 16.4 s. But hard cases passing fell from 46 of 51 to 41 of 51.
    It did not ship. Note: my tech lead set the goal and made the final call. I built the test and the page.
  - State-machine audit. Every feature that moves through states, reviewed by 11 agents with one area each,
    then a lead pass on every serious finding. My manager asked for it. Nov 2026.
- **Design before code**
  - Line: I draw the screen before I build it, from the app's real components.
  - Five screens, as five small tiles: units settings · body measurements · new diet-plan goals ·
    calories-burned ring · Club post and comments.
- **Content tooling**
  - Reels pipeline. Python tools render each reel: text goes where the shot is calm, cuts land on the beat,
    and no clip is used twice. 500 clips in 25 batches.

## 11b. Beyond the code: ads, experiments and releases (a short chapter: one row of four cards)

Intro: I'm an engineer first. When the product needs its ads checked, a test read or a release pushed, I do that too.

Shortened on 2026-12-04 at Keval's request. One fact per card, no charts:

- **Tracking audit · Sep 2026.** 64% of Google and Apple sign-ups never sent the sign-up event. I checked what the
  app really sent to the ad platform. Android purchases were counted twice. I turned the double count off.
- **Experiments · three A/B tests.** Two of three tests said "don't ship it". The old logging button beat the new
  hub: 34.3% of new users logged a meal, against 29.8%. A paywall before sign-in on Android cost about 12 points of
  sign-ups, so we stopped it. The third test started in Nov 2026.
- **Releases.** App Store and Play Console submissions. About 100 version bumps and store releases: build 96 to
  build 234, version 1.5.6 to 1.10.9. Review rejections, policy forms and over-the-air patches included.
- **Ads and reels.** I ran NutriScan's campaigns in Ads Manager. Budgets, targeting and the ad creatives. I also
  make NutriScan's daily Instagram reels. (Ad results are not shown. Add them only if NutriScan agrees.)

## 12. Quote (quiet chapter)

REMOVED 2026-12-04 until the quote arrives (Keval). Was: a quote from Akash · Founder, NutriScan.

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

## Footer

Keval Panwala · Software Engineer · Bengaluru · LinkedIn · GitHub · X · Resume · Back to top.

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

Rules: site/src/app/globals.css, "The phone layout". Tablets and laptops are not affected.
