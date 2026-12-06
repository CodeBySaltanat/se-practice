# Week 12 — Lab report

**Name:**
**Group:**
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 0e42272 |
| Code-based stack (language, framework, test runner) | TypeScript, React 18 + Vite 5.4.8, Vitest 2.1.9 |
| Low-code builder | Google Sheets (free Google account): input cells, formulas and a fixed bookings table |
| Assistant (tool) | Claude (web, claude.ai) |
| Its exact model (with its version, or `not displayed`) | Claude Opus 5.5 |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (Windows, cmd, `npm run dev` / `npx vitest run`) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 0e42272 (the Week 11 project, unchanged) |
| The availability function (file and name) | `src/booking.ts`: `availabilityReason` (the first failing rule's code) and `canBook`; the page calls `evaluateAvailability` in `src/lib/validation.ts` |
| The booking data the page holds now | `src/lib/roomsData.ts`, four fictional rooms: Room 101 09:00-10:00 and 13:00-14:30; Room 202 10:00-11:00 and 15:00-16:00; Room 303 blocked, no bookings; Room 404 12:00-13:00. The current time is the real clock, editable in "Current time baseline" |
| The behaviour I expect, in one sentence | For a chosen room, a start, an end and the current time, the page shows Available, or Unavailable with every failing rule's message, and never changes the bookings |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
 RUN  v2.1.9 C:/Users/sulta/se-practice/week-12/app

 ✓ src/booking.test.ts (27 tests) 3ms
 ✓ src/availabilityReason.test.ts (10 tests) 31ms
 ✓ src/explain.test.ts (40 tests) 120ms

 Test Files  3 passed (3)
      Tests  77 passed (77)
   Start at  20:00:48
   Duration  1.50s (transform 113ms, setup 0ms, collect 237ms, tests 154ms, environment 0ms, prepare 510ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

The Week 11 page before any change, at 1280 px: Room 101, start 11:30, end 12:30, current time
09:00 → "Available", with the timeline and the two existing bookings listed. The screenshot was taken
by the assistant with Playwright from the same Week 11 code (disclosed in AI_USAGE.md).

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to choose a start time and a duration for Room A-101 and see Available or
Unavailable with a clear reason, so that I know whether I can book it without changing anyone's
existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` (time field) compared with `now` (time field, 09:00); rule 2 gives `past_time`, message "Choose a start time later than now." | cell B2 `start` compared with B5 `now`; the reasonCode formula gives `past_time` and the same message |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` (text field, numeric keyboard): not a whole number, 0 or less, or ending after 24:00 → `invalid_time`; more than 120 → `too_long` | cell B3 `durationMinutes`: the same two checks in the formula → `invalid_time` or `too_long` |
| SC3 | Overlapping bookings are unavailable. | rule 5: `start < booking.end && end > booking.start` against B1 and B2; touching is allowed; `overlap`, the message names the booking | the same comparison against the bookings rows (minutes columns); `overlap`, the message names the booking |
| SC4 | Blocked room is unavailable. | `roomBlocked` (yes / no select) → `room_blocked`, "Room A-101 is blocked." | cell B4 `roomBlocked` (dropdown yes / no) → `room_blocked`, same message |
| SC5 | Display a clear decision without changing existing bookings. | result panel: Available / Unavailable, the `reasonCode` and the message; the bookings are a frozen list, shown read-only below | cells B7-B9 (`isAvailable`, `reasonCode`, `message`) are formulas; the bookings rows are only read, no row is ever written |
| SC6 | Invalid input receives understandable feedback. | empty, `abc`, `0`, `-5` → `invalid_time` with a sentence in plain text (no HTML) | the same inputs → `invalid_time` and the same sentence in the message cell |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | input, time `HH:MM`, the same day | `<input type="time">` "Start" | cell B2 (text `HH:MM`, or a time value) |
| `durationMinutes` | input, a whole number of minutes | text field "Duration (minutes)" | cell B3 |
| `roomBlocked` | input, yes / no | select "Room blocked": no / yes | cell B4, dropdown no / yes |
| `now` | input, time `HH:MM` (09:00 in the tests) | `<input type="time">` "Current time", default 09:00 | cell B5, 09:00 |
| `bookings` | input, the fixed list B1 10:00-11:00, B2 14:00-15:00, never changed | `ROOM_A101.bookings` in `src/lib/contractData.ts` (frozen), listed read-only on the page | rows 20-21 of the sheet: id, time, start and end in minutes |
| `isAvailable` | output, true / false | "Available" / "Unavailable" and `isAvailable: true/false` | cell B7, TRUE / FALSE |
| `reasonCode` | output, one of the six codes | shown as code text under the decision | cell B8 |
| `message` | output, a sentence | plain-text paragraph under the decision | cell B9 |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `src/contract/validation.ts` (`parseHHMM`, `parseDuration`, `validateInput`) | turns the raw start, duration and current time into minutes, or says which input is unusable; decides nothing about availability |
| Availability calculation | `src/contract/availability.ts` (`checkAvailability`), using `availabilityReason` in `src/booking.ts` | end = start + duration; the rules in the contract's order give `isAvailable`, `reasonCode` and `message`; deterministic, no clock, never changes the bookings |
| UI display | `src/components/ContractChecker.tsx` (rendered by `src/App.tsx`) | the four inputs and the result panel; shows the decision, the message and the code as plain text, and B1/B2 read-only |

### 4.2 How to run it

```text
cd week-12/app
npm install
npm run dev        # the page, http://localhost:5173
npx vitest run     # the tests, T1-T8 are in src/contract.test.ts
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my week-12/app project (React + TypeScript, Vite, Vitest). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

Contract: week-12/README.md §3 (fixed data, inputs and outputs, the rules in order with the six reason codes, SC1-SC6, T1-T8).
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I implemented the contract in week-12/app as three separate parts, reusing the Week 11 rule table so the rules and their order are not written a second time.

Changed or added files:
1. src/lib/contractData.ts (new) - the fixed data of README 3.1: Room A-101, B1 10:00-11:00 and B2 14:00-15:00, frozen with Object.freeze so no check can change them; DEFAULT_NOW = 09:00.
2. src/contract/validation.ts (new) - VALIDATION only: parseHHMM (00:00-23:59), parseDuration (digits only, so "abc", "-5", "30.5" and HTML strings are rejected), validateInput. It never decides availability.
3. src/contract/availability.ts (new) - the AVAILABILITY CALCULATION: checkAvailability({ start, durationMinutes, roomBlocked, now, bookings }) returns { isAvailable, reasonCode, message }. end = start + duration. The decision is availabilityReason from src/booking.ts (unchanged), whose order is the contract's: invalid_time, past_time, too_long, room_blocked, overlap, available. Touching endpoints do not overlap. Deterministic: no clock, no I/O.
4. src/components/ContractChecker.tsx (new) - the UI DISPLAY: start (time), duration (text field, numeric keyboard), room blocked (no/yes), current time (09:00 by default); shows Available/Unavailable, the message, isAvailable and reasonCode as plain React text (no innerHTML), and B1/B2 read-only. One column on a phone, two from 768 px.
5. src/App.tsx (changed) - renders ContractChecker instead of the Week 11 RoomChecker. RoomChecker, explain.ts and their tests are left unchanged.
6. src/contract.test.ts (new) - T1-T8 of README 3.5 on checkAvailability, plus hostile durations, end after 24:00, rule order, and the parsers.

No booking rule was changed. src/booking.ts is not edited.

Tests: I ran them in my own sandbox copy of your Week 11 app, not on your machine: npx vitest run gave 4 files, 89 passed (89), and tsc --noEmit passed. Your own run is the one that counts; please run npx vitest run in week-12/app and keep that output.

Limitations:
- One day only, no dates; times are whole minutes; the current time is an input, not the clock.
- An invalid start or current time is reported as invalid_time with its own sentence; the contract has no separate code for it.
- An end exactly at 24:00 is allowed (rule 1 only forbids "after 24:00"), but a time field cannot show 24:00.
- npm run lint reports one error that is already in the Week 11 code (an unused import minutesToLabel in src/components/RoomChecker.tsx); I did not touch that file.
- The dependency warnings from npm install (24 vulnerabilities) are unchanged; no package was added or upgraded.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/lib/contractData.ts` | new: Room A-101, B1 and B2, frozen; DEFAULT_NOW 09:00 | accept | exactly the fixed data of README 3.1; frozen data supports SC5 and T8 |
| `src/contract/validation.ts` | new: parsing of start, duration and now | accept | validation is separate from the rules; "abc", "-5" and "30.5" are rejected as the contract requires |
| `src/contract/availability.ts` | new: `checkAvailability` with start + duration, reason code and message | accept | it reuses the unchanged rule order of `src/booking.ts`; T1-T7 give the expected codes |
| `src/components/ContractChecker.tsx` | new: the page with the four inputs and the result | accept | no rule in the UI; plain React text, no `innerHTML` |
| `src/App.tsx` | renders `ContractChecker` instead of the Week 11 `RoomChecker` | accept | the page must take a start and a duration; the Week 11 files stay and their tests still pass |
| `src/contract.test.ts` | new: T1-T8 and hostile inputs | accept | the expected values are copied from README 3.5, not from the build; 89 passed on my computer |
| `src/booking.ts` | not changed | accept | no booking rule was changed, so nothing to reject |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`code-desktop.png`: the new page at 1280 px, request and decision side by side, T1 (11:30, 60 min,
not blocked, now 09:00) → Available, `isAvailable: true · reasonCode: available`, B1 and B2 listed.
`code-narrow.png`: the same page at phone width (iPhone 13, 390 px): one column, nothing cut off or
scrolling sideways. Nothing extra was needed: the layout is one column below 768 px. Both screenshots
were taken by the assistant with Playwright from the same code (disclosed in AI_USAGE.md).

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (a spreadsheet with input cells, formulas and a fixed bookings table; README FAQ) |
| Plan (must be a free one: say so) | free personal Google account, no paid Workspace plan |
| Built-in AI used (`no`, or `yes` and for what) | no (Gemini in Sheets was not used). The formulas were drafted by the external assistant (Claude Opus 5.5) as an .xlsx that I imported and checked; disclosed in AI_USAGE.md |
| Export (what is in `lowcode/`) | the sheet downloaded from Google Sheets as .xlsx and .csv (File → Download) |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | cell B2 (`start`), text `HH:MM` |
| Duration control | cell B3 (`durationMinutes`) |
| Room-status control | cell B4 (`roomBlocked`), data-validation dropdown `no` / `yes` |
| Current-time control | cell B5 (`now`), 09:00 |
| Bookings data (where B1 and B2 live) | rows 20-21: id, time, startMin, endMin (B1 600-660, B2 840-900); only read by formulas, never written |
| Availability workflow (the rules, in order) | B8 is one nested IF in the contract's order: invalid_time (bad start, duration not a whole number above 0, or end after 1440) → past_time (start ≤ now) → too_long (> 120) → room_blocked → overlap (start < booking end and end > booking start) → available; B7 and B9 read B8 |
| Expressions or scripts (paste each one) | B12 startMin `=IF(ISNUMBER(B2),ROUND(MOD(B2,1)*1440,0),IFERROR(IF(AND(LEN(TRIM(B2))=5,MID(TRIM(B2),3,1)=":",VALUE(LEFT(TRIM(B2),2))>=0,VALUE(LEFT(TRIM(B2),2))<=23,VALUE(RIGHT(TRIM(B2),2))>=0,VALUE(RIGHT(TRIM(B2),2))<=59),VALUE(LEFT(TRIM(B2),2))*60+VALUE(RIGHT(TRIM(B2),2)),"bad"),"bad"))` · B13 nowMin: the same on B5 · B14 `=IFERROR(AND(ISNUMBER(B3),B3=INT(B3),B3>0),FALSE)` · B15 `=IF(AND(B14,ISNUMBER(B12)),B12+B3,"bad")` · B16 `=IF(ISNUMBER(B15),IF(AND(B12<D20,B15>C20),A20&" "&B20,IF(AND(B12<D21,B15>C21),A21&" "&B21,"")),"")` · B8 `=IF(NOT(ISNUMBER(B15)),"invalid_time",IF(B15>1440,"invalid_time",IF(B12<=B13,"past_time",IF(B3>120,"too_long",IF(LOWER(TRIM(B4))="yes","room_blocked",IF(B16<>"","overlap","available"))))))` · B7 `=B8="available"` · B9 `=IF(B8="available","Room A-101 is available "&TEXT(B12/1440,"hh:mm")&"-"&TEXT(B15/1440,"hh:mm")&".",IF(B8="overlap","Overlaps the booking "&B16&".",IF(B8="room_blocked","Room A-101 is blocked.",IF(B8="too_long","A booking can last at most 120 minutes.",IF(B8="past_time","Choose a start time later than now.",IF(ISNUMBER(B12),"Enter a duration from 1 to 120 minutes.","Enter a start time as HH:MM."))))))` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| a page with real input controls (time picker, number field) | the inputs are plain cells; only B4 has a dropdown. I labelled the yellow input cells and the formula handles any text typed there |
| automated tests (T1-T8 as a test suite) | Sheets has no test runner: T1-T8 were run by typing each input into B2-B4 and reading B7-B9; one screenshot per case (`evidence/lowcode-t1.png` … `t7.png`) |
| keeping the rules apart from the data and the display | everything is in one sheet; anyone with edit access could change a formula or a booking row. Access stays Restricted (only my account) |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

No result is mocked: every value in B7-B9 was computed by the sheet's formulas from the inputs I typed.
Not real by design: the room and the bookings are fictional, and `now` is a typed value (09:00), not
the clock. The sheet holds one request at a time; there is no list of past requests.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | test T1 passed: isAvailable true, `available`, "Room A-101 is available 11:30-12:30." | PASS | TRUE · `available` · "Room A-101 is available 11:30-12:30." (lowcode-t1.png) | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | test T2 passed: false, `overlap`, "Overlaps the booking B1 10:00-11:00." | PASS | FALSE · `overlap` · "Overlaps the booking B1 10:00-11:00." (lowcode-t2.png) | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | test T3 passed: false, `room_blocked` | PASS | FALSE · `room_blocked` · "Room A-101 is blocked." (lowcode-t3.png) | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | test T4 passed: false, `invalid_time` | PASS | FALSE · `invalid_time` · "Enter a duration from 1 to 120 minutes." (lowcode-t4.png) | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | test T5 passed: false, `too_long` | PASS | FALSE · `too_long` · "A booking can last at most 120 minutes." (lowcode-t5.png) | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | test T6 passed: false, `past_time` | PASS | FALSE · `past_time` · "Choose a start time later than now." (lowcode-t6.png) | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | test T7 passed: true, `available` (13:00-14:00 touches B2) | PASS | TRUE · `available` · "Room A-101 is available 13:00-14:00." (lowcode-t7.png) | PASS |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | test T8 passed: after T1-T7 the list is still B1 600-660 and B2 840-900, and frozen (`code-run.txt`: 89 passed) | PASS | after T1-T7 rows 20-21 are still B1 10:00-11:00 (600-660) and B2 14:00-15:00 (840-900); no row was added (lowcode-t7.png) | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

From the clock: code setup 19:59-20:01 (branch, project, `npm install`, baseline run); code
implementation 20:04 (prompt sent) to 20:15 (files applied, script started); code testing 20:15-20:16
(`npx vitest run`, 89 passed). Low-code setup 20:04-20:07 (upload and import into Google Sheets);
implementation 20:07-20:09 (checking the formulas, the dropdown and the sharing setting); testing
20:09-20:11 plus the T8 look (screenshot times). No debugging on either side: nothing failed.
Note: the sheet's formulas were prepared by the assistant before the import, so the low-code
"implementation" minutes are checking time, not writing time.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 3 | 3 |
| Implementation | 11 | 2 |
| Debugging | 0 | 0 |
| Testing | 1 | 3 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 1 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | `git diff` of the changed files, then the pull request on GitHub; the tests run before a commit | no diff: a change is a cell edit, visible only in File → Version history, cell by cell; no pull request |
| How it is exported | it is source code in the repository; `npm run build` makes the deployable files | File → Download as .xlsx (keeps the formulas) or .csv (values only); copied by me into `lowcode/` |
| How it is version-controlled | git commits on branch `week-12` | Google's automatic version history in my account; the export in `lowcode/` is a manual snapshot |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed T1-T8: 8/8 on each side (§6). | measured |
| Build and repair took 11 minutes for the code build and 2 minutes for the sheet (§7.1), but the sheet's formulas were written beforehand by the assistant. | measured |
| The code build has 1 unresolved defect (the old lint error in `RoomChecker.tsx`), the sheet 0. | measured |
| The sheet is quicker to check by eye, but its whole rule is one long nested IF in B8, which feels harder to read and change than `availability.ts`. | impression |
| A change in the sheet would be harder to review than a git diff. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | durations `abc`, `-5`, `<img src=x onerror=alert(1)>`; how the message is rendered | ok | ok | code: `validation.ts` accepts digits only → `invalid_time`; the message is React text, no `innerHTML` in `src/contract` or `ContractChecker.tsx`; the hostile-input test passed (`code-run.txt`). Sheet: all three gave "Enter a duration from 1 to 120 minutes." in B9; a cell shows text, nothing is rendered as HTML |
| Permissions and public sharing | who can open or edit each build | ok | ok | code: runs only on my localhost (Vite: "Network: use --host to expose"), not deployed. Sheet: sharing is "Restricted", only my account |
| Secrets | keys or tokens in the code, the sheet and the screenshots | ok | ok | code: no `.env`, no key; the checker's key scan of `app/` (A2) is clean. Sheet: no API, no key, no script; screenshots show only fictional data |
| Connector access | which data sources each build connects to | n/a | n/a | neither build connects to anything: the code holds B1/B2 as a constant in `contractData.ts`; the sheet holds them in rows 20-21, with no Form, Apps Script or external source |
| Dependency and platform updates (SCA) | `npm audit` on the code build; who patches the builder | issue | n/a | code: `npm audit` reports 24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical) in the dev tools (`evidence/npm-audit.txt`). Sheet: n/a, Google patches the platform and I cannot audit it |
| Safe manual runtime checks (DAST) | hostile inputs on my own running builds | ok | ok | code: the page running on my own localhost:5173 (`evidence/code-local.png`); the three hostile durations go through `checkAvailability` in the passing test → `invalid_time`, no alert. Sheet: typed the three values into my own sheet: the `invalid_time` message each time, nothing executed |

**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6: every case gave the expected code on both sides |
| Build and repair time | 11 min | 2 min | §7.1, implementation + debugging (11 + 0 and 2 + 0); the sheet's formulas were prepared by the assistant beforehand |
| Customization | any layout and control: time picker, numeric field, one column on a phone (`code-narrow.png`) | cells and one dropdown only; no time picker, a grid layout (`lowcode-t1.png`) | screenshots in `evidence/` |
| Security controls | separate validation, React text output, a hostile-input test; issue: 24 npm vulnerabilities | Restricted sharing; validation only inside the formula; anyone with edit access could change a rule or a booking | §8 |
| Versioning / portability | git history, diffs and a PR; runs anywhere with Node | Google version history; .xlsx/.csv export, formulas also open in Excel; no diff review | §7.3, `lowcode/` |
| Ongoing cost | 0: open-source tools; my time to update the dependencies | 0: free personal Google account; depends on that account and Google's terms | §5.1, §8 |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
