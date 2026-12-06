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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1-T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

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
