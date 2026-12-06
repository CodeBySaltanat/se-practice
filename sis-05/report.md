# SIS #05 — Report

**Name:** Sultanakhmet Saltanat
**Group:** Monday 16:00-19:00
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

> Language note: the weaknesses, labels, scores, decisions and the reflection were written by me in
> Russian and translated into English with the assistant (allowed by the instructor); the content is
> mine. See AI_USAGE.md.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker: filter a fictional room catalog by attendees and equipment, pick a room, and check whether a time slot is free |
| Language and stack | TypeScript, React 18, Vite 5.4.8, Vitest 2.1.9, ESLint, Tailwind CSS |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus: my own SIS #04 app (`sis-04/app` on branch `sis-04`), moved unchanged to `sis-05/project/` |
| Baseline commit — the project brought in unchanged (§3 of the README) | 25b0825 |
| Assistant (tool) | Claude (web, claude.ai): one chat for the read-only review (§5), one helper chat for AGENTS.md, the pattern change, the R1/R2 patches and the translation |
| Exact model (with its version, or `not displayed`) | Claude Sonnet 5.5 (review); Claude Opus 5.5 (helper chat) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer: Windows, cmd, in `se-practice/sis-05/project` |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `index.html` loads `src/main.tsx`, which renders `src/App.tsx` (the page `src/components/RoomChecker.tsx`) |
| Modules | `src/rooms.ts` (Room type, EQUIPMENT, five fictional ROOMS), `src/filter.ts` (`filterRooms`), `src/booking.ts` (`canBook`, `checkRoom`, `unavailableReasons`), `src/lib/timeUtils.ts` (time text, `parseTimeInput`), `src/components/` (RoomChecker, FilterPanel, Timeline) |
| Dependencies (and where they are declared) | `package.json` (react, react-dom, lucide-react; dev: vite, vitest, typescript, eslint, tailwindcss, …), pinned by `package-lock.json` |
| Tests | `src/booking.test.ts`, `src/catalog.test.ts`, `src/filter.test.ts` (Vitest, 46 tests at the baseline) |
| Build / run scripts | `package.json` scripts: `dev` (vite), `build` (vite build), `lint` (eslint .), `typecheck` (tsc --noEmit -p tsconfig.app.json), `test` (vitest run), `preview` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npx vitest run` (= `npm test`) | test | yes | pass | 3 files, 46 passed (46) |
| `npm run lint` | lint | yes | pass | no errors; only a warning that TypeScript 5.6.3 is newer than typescript-estree supports |
| `npm run typecheck` | type | yes | pass | no output = no type errors |
| `npm run build` | build | yes | pass | 1575 modules, built in 1.96s |
| `npm run dev` | run | yes | not run | a dev server that keeps running; not needed for the checks, the page was not opened in a browser |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
C:\Users\sulta\se-practice\sis-05\project>npx vitest run

 RUN  v2.1.9 C:/Users/sulta/se-practice/sis-05/project

 ✓ src/booking.test.ts (26)
 ✓ src/catalog.test.ts (13)
 ✓ src/filter.test.ts (7)

 Test Files  3 passed (3)
      Tests  46 passed (46)
   Start at  19:16:24
   Duration  1.33s (transform 77ms, setup 0ms, collect 132ms, tests 8ms, environment 0ms, prepare 482ms)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | `parseTimeInput` does not check the range of the minutes: `'12:75'` returns 795 (13:15) instead of `null`, so invalid input silently turns into a different time | running the function from `src/lib/timeUtils.ts` (lines 33–38) | fact |
| 2 | `canBook` does not check that the existing bookings are valid: a booking `{start: 700, end: 600}` (end before start) is accepted, and 620–680 is treated as free although it lies inside this "booking" | running the function from `src/booking.ts` (lines 17–19 at the baseline) | fact |
| 3 | `filterRooms` does not validate its input: with attendees = −5 it returns all 5 rooms instead of an error or an empty result | running the function from `src/filter.ts` | fact |
| 4 | Vulnerable dependencies: `npm install` reports 24 vulnerabilities, 3 of them critical | output of `npm install`: "24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)" | fact |
| 5 | No automatic checks (CI): tests and the build are not run automatically, so bugs like the ones above can get into the code unnoticed | there is no `.github/` folder in `project/` | fact |
| 6 | Before Task 2 there were no instructions for an agent: there was no AGENTS.md, so an AI agent had no written rules for working with the project | the file list of the baseline commit 25b0825 has no AGENTS.md (only `.bolt/prompt`) | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Touching bookings are allowed, overlapping is forbidden: a booking that starts exactly when another one ends is allowed, and any overlap of the intervals is rejected | tests T01 and T09 in `src/booking.test.ts` |
| AC2 | A blocked room is never shown as Available, whatever its bookings | test F3 in `src/catalog.test.ts` |
| AC3 | The availability check does not change the booking data: it only reads it and adds, removes or fixes nothing | tests AC5 and N07 in `src/booking.test.ts` |
| AC4 | The filter keeps only matching rooms: capacity at least the number of attendees, and all requested equipment present | tests F1 and F2 in `src/filter.test.ts` |
| AC5 | The project passes all automatic checks: `npm test`, lint, typecheck and build finish without errors | `npm test`, `npm run lint`, `npm run typecheck`, `npm run build` |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` (commit f77ed39) |
| Created or improved? | Created: the project had no AGENTS.md, only the Bolt file `.bolt/prompt` |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it: Claude on the web does not read my repository by itself; the file was in the context of the helper chat (which drafted it) when the R1/R2 patches were proposed. The review in §5 ran on the baseline, before AGENTS.md existed |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` (secrets, deploy, destructive commands, unreviewed dependency changes, plus human approval of every change) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

The same booking-check conditions were written twice in `src/booking.ts` (baseline 25b0825): in
lines 13–15 (`canBook`) and again in lines 48–51 (`unavailableReasons`). So any change to a rule had
to be made in two places, and the two copies could easily drift apart.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

Strategy: each rule becomes a separate object (when it applies, when it fails, its message), and
both functions read one shared list of rules instead of keeping their own copies of the conditions.

### 4.3 My decision, before and after

**Decision:** applied

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

Now a rule is changed in one place, and the behaviour stayed the same: the same 46 tests pass as
before the refactoring. The downside is an extra level of abstraction: to understand how the check
works you have to look not at one function but at the list of rules and their objects, and with so
few rules this can feel excessive.

```text
Before (25b0825)                          After (49f8342)
canBook(...)            -> own if-checks  RULES: Rule[] = [range, after now, <=120 min, overlap, blocked]
unavailableReasons(...) -> copied checks  failingRules(r) = RULES.filter(applies && fails)
   + overlap via canBook(now: start-1)    canBook(...)            -> failingRules(...).length === 0
                                          unavailableReasons(...) -> failingRules(...).map(message)
```

Side effect, intended: the overlap reason is now also shown for a request longer than 120 minutes
(finding C1 in §5.2); before, that request only got the duration reason. The verdicts did not change.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
C:\Users\sulta\se-practice>cd sis-05\project

C:\Users\sulta\se-practice\sis-05\project>npx vitest run

 RUN  v2.1.9 C:/Users/sulta/se-practice/sis-05/project

 ✓ src/booking.test.ts (26)
 ✓ src/catalog.test.ts (13)
 ✓ src/filter.test.ts (7)

 Test Files  3 passed (3)
      Tests  46 passed (46)
   Start at  19:27:06
   Duration  651ms (transform 83ms, setup 0ms, collect 148ms, tests 9ms, environment 0ms, prepare 476ms)


C:\Users\sulta\se-practice\sis-05\project>npm run lint

> vite-react-typescript-starter@0.0.0 lint
> eslint .

=============

WARNING: You are currently running a version of TypeScript which is not officially supported by @typescript-eslint/typescript-estree.

You may find that it works just fine, or you may not.

SUPPORTED TYPESCRIPT VERSIONS: >=4.7.4 <5.6.0

YOUR TYPESCRIPT VERSION: 5.6.3

Please only submit bug reports when using the officially supported version.

=============
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

The review ran in a separate Claude web chat (Claude Sonnet 5.5). It was given only a zip copy of
`project/` (`project-for-review.zip`, without `node_modules` and `dist`), made at the baseline state,
before AGENTS.md and the Strategy change. A web chat has no access to my computer or my repository:
it could only unpack its own copy, and the prompt told it not to modify files and not to invent test
results. My working tree had no change from it: the next `git commit` showed only my own changes.

What you sent, exactly:

```text
You are a read-only reviewer. Do not modify, create or delete any file, and do not propose to run anything on my machine. Do not invent test results: if you did not run something, say so. Review this React + TypeScript project (the zip) for risks in five categories: correctness, maintainability, security, dependency, agent operations. For each risk give the file and function or line, why it is a risk, how I can verify it, and how sure you are.
```

The answer, pasted unedited:

```text
I'll unpack a copy of the zip in my own workspace and read through it. Nothing will be run on your machine, and I won't change your original files.

I found 22 risks in total. The real problems are in the development tools the project depends on and in the agent-instruction files. The app code itself is small, tidy and low-risk.

**What I ran:** everything below ran only in my own cloud workspace. Nothing ran on your machine, and none of your files were changed.
- I unpacked a copy of the zip and read every file.
- I ran `npm audit --package-lock-only` on a copy of `package.json` and `package-lock.json`. This checks the lockfile against today's advisory database without installing anything.
- I ran a short script of my own that calls the pure functions in `booking.ts` and `timeUtils.ts` on edge cases.

**What I did not run:** `npm install`, the Vitest suite, `tsc`, ESLint, `vite build`, or the page in a browser. I can't tell you whether the tests pass or the build succeeds. Any point about how the UI behaves comes from reading the code, not from testing it.

The verification steps are things you can check yourself, wherever you choose.

## Correctness

**C1. The overlap reason is hidden when a request is longer than 120 minutes.** `src/booking.ts`, `unavailableReasons`, lines 52–54
- **Why:** the overlap filter adds `&& end - start <= MAX_BOOKING_MINUTES`, so a long request that also overlaps a booking only gets the duration reason. The Available/Unavailable verdict is still right. But the user shortens the request to 120 minutes and is then told it overlaps.
- **Verify:** in Room 202 (booked 10:00–11:00), request 10:00–12:40. In my script, 600–760 against a booking at 600–660 returned only `['A booking cannot be longer than 120 minutes.']`.
- **Confidence:** high (I reproduced it).

**C2. Nobody can book until midnight from the page.** `src/components/RoomChecker.tsx` lines 98 and 103, together with `canBook` line 13
- **Why:** `canBook` allows an end of 1440 (test X1), and the footer says "00:00–24:00". But an `<input type="time">` cannot produce 24:00, so the last minute of the day can never be requested.
- **Verify:** try to enter an end time of 24:00 or 00:00 for 23:00–24:00.
- **Confidence:** medium-high. This is standard browser behaviour, but I did not test it in a browser.

**C3. The attendees field fights the user while typing.** `src/components/FilterPanel.tsx` line 26
- **Why:** `Math.max(1, Number(v) || 1)` turns an empty field back into "1" straight away. Clearing the field and typing "25" can give "125". It also accepts decimals such as 2.5.
- **Verify:** clear the field with backspace and type a number. Also try typing 2.5.
- **Confidence:** medium (I read the code but did not try it).

**C4. Out-of-range times show one value while the logic uses another.** `src/lib/timeUtils.ts`, `parseTimeInput` lines 33–38 and `split` line 8
- **Why:** there is no range check. "-1:00" is stored as -60 but shown as 23:00, and "25:00" is stored as 1500 but shown as 01:00. The display wraps the value; `canBook` uses the raw one.
- **Verify:** I confirmed both cases with my script. A real time input shouldn't send such values, so the practical impact is small.
- **Confidence:** high on the behaviour, low on whether a user can trigger it.

**C5. A room filtered out of the list is silently selected again when it comes back.** `RoomChecker.tsx` lines 16 and 23
- **Why:** `roomId` keeps its value when the room disappears from the list. This may be intentional for F5, but nothing documents it.
- **Verify:** select Room 404, set attendees to 41, then back to 1.
- **Confidence:** high on the behaviour. Whether it is a bug depends on your spec.

**C6. Bookings in the catalog are never checked.** `canBook` lines 17–19
- **Why:** a booking entered backwards (end before start) never clashes with anything. My script confirmed this. The current `rooms.ts` data is fine.
- **Verify:** read `rooms.ts` whenever the data changes.
- **Confidence:** high, but low impact today.

## Maintainability

**M1. The rules are written down more than once.** `booking.ts`: literal `120` at line 15 vs `MAX_BOOKING_MINUTES` at line 38; `1440` at lines 13 and 48 vs `MINUTES_PER_DAY` in `timeUtils.ts`; the range and "after now" checks copied into `unavailableReasons`
- **Why:** if one copy changes and the others don't, the verdict and the reason text drift apart. Tests only guard the 120-minute boundary.
- **Verify:** read lines 13–16 next to lines 48–51.
- **Confidence:** high that the duplication exists; medium that it will cause trouble.

**M2. The reason text borrows `canBook` to detect overlaps.** `booking.ts` lines 52–53
- **Why:** it calls `canBook` with `now: start-1` and `blocked: false`. Any rule added to `canBook` later, such as a minimum length or opening hours, would be reported to the user as "overlaps an existing booking".
- **Verify:** read those lines.
- **Confidence:** high.

**M3. Important paths have no tests.**
- **Why:** there are no tests for `timeUtils.ts` or for any component (no jsdom or Testing Library is installed). For `unavailableReasons`, there are none for the "after current time" reason, the range reason, several reasons at once, or C1. The suite title at `catalog.test.ts` line 63 says "never disagrees with the verdict", but only 3 cases check that.
- **Verify:** look in `src/*.test.ts`.
- **Confidence:** high.

**M4. Comments point to files that don't exist.** `booking.ts` line 1 mentions `src/lib/validation.ts`; `booking.test.ts` line 2 mentions `suites/first/`
- **Why:** neither is in the zip. There are also "Practice #07/#08" references that only make sense to someone who did the course.
- **Verify:** look for those paths.
- **Confidence:** high.

**M5. Equipment names are free text.** `rooms.ts` lines 8 and 14
- **Why:** `string[]` is not tied to `EQUIPMENT`. A typo in the data, such as `'projecter'`, would make that room impossible to find with the filter, and the compiler would not catch it.
- **Verify:** read the `Room` type.
- **Confidence:** high.

**M6. The build does not check types.** `package.json` scripts
- **Why:** `vite build` does not type-check (as I understand Vite's normal behaviour). `typecheck` covers only `tsconfig.app.json`, so `vite.config.ts` is never checked.
- **Verify:** read the scripts.
- **Confidence:** high.

**M7. Starter-template leftovers.**
- **Why:** the package name and version are still the template defaults (`vite-react-typescript-starter@0.0.0`). `index.html` line 5 points to `/vite.svg`, but there is no `public/` folder, so the icon request will 404. The README doesn't mention `src/lib/timeUtils.ts`. There is no `engines` field or `.nvmrc` to pin the Node version.
- **Verify:** read those files.
- **Confidence:** high; low impact.

## Security

**S1. The app's own attack surface is minimal (a good sign).**
- **Why:** there are no network calls, no `dangerouslySetInnerHTML`, no `eval` and no browser storage. My search across `src/` and `index.html` found none.
- **Confidence:** high.

**S2. The dev server is the real exposure.** The lockfile resolves `vite` 5.4.8 and `esbuild` 0.21.5
- **Why:** the audit lists many dev-server advisories for these versions. They include other websites being able to read responses from the dev server (GHSA-vg6x-rcgg-rjx6, GHSA-67mh-4wv8-2f99), several `server.fs.deny` bypasses, and `launch-editor` command injection on Windows. This matters while `npm run dev` is running, especially with `--host` or while you browse other sites.
- **Verify:** compare `package-lock.json` → `node_modules/vite` with the advisories.
- **Confidence:** high that the versions are flagged; medium on how exploitable they are in your setup.

**S3. The page links to bolt.new images.** `index.html` lines 8 and 10
- **Why:** link previews fetch the og/twitter image from bolt.new and show its branding.
- **Confidence:** high; low impact.

**S4. Only `.env` is ignored.** `.gitignore` line 23
- **Why:** files like `.env.production` would be committed. There are no env files today.
- **Confidence:** high; low impact.

## Dependencies

**D1. The audit flagged 24 packages: 3 critical, 12 high, 7 moderate and 2 low.**
- **Why:** all are in the dev and build tools: vite, vitest/@vitest/mocker, tinypool, cross-spawn, rollup, postcss, nanoid, brace-expansion, minimatch, glob, js-yaml and others. The packages that ship to the browser (react, react-dom, lucide-react) were not flagged. So the risk sits with developer machines and CI, not with users of the site. I did not check which of these advisories can actually be reached in this project.
- **Verify:** run `npm audit --package-lock-only` yourself, somewhere you choose.
- **Confidence:** high for the audit output as of today.

**D2. Fixing them needs major-version upgrades.**
- **Why:** several advisory ranges run up to vite ≤6.4.3 and vitest <4.1.12. A patch upgrade within vite 5 or vitest 2 will not clear them.
- **Confidence:** high, based on the ranges the audit printed.

**D3. The README says `npm install`, not `npm ci`.**
- **Why:** with caret ranges, `npm install` can change the lockfile, so two machines may end up with different versions.
- **Confidence:** medium.

**D4. A pre-release lint plugin is in the toolchain.**
- **Why:** `eslint-plugin-react-hooks` resolves to `5.1.0-rc-fb9a90fa48-20240614`.
- **Confidence:** high; low impact.

**D5. The lockfile itself looks clean (a good sign).**
- **Why:** it uses lockfileVersion 3. All 341 entries come from registry.npmjs.org with integrity hashes. Only esbuild and fsevents have install scripts, which is normal.
- **Confidence:** high.

## Agent operations

**A1. Standing AI-agent instructions are committed in the repo.** `.bolt/prompt`
- **Why:** anyone who can edit this file changes what any agent working on the repo does. Its content is harmless, but it says "fully featured and worthy for production" while the README describes a fictional demo. That invites agents to add features nobody asked for.
- **Verify:** read the file, and check its edit history in version control.
- **Confidence:** high that it exists; medium on impact.

**A2. Comments act as hidden rules.** `booking.ts` lines 36–37, "canBook keeps its own literal 120 (it is not edited)"; README line 31, "no rules of their own"
- **Why:** these are process rules hidden in comments. An agent will obey them and keep the duplication from M1, and a person may not know they exist.
- **Confidence:** medium.

**A3. The spec the tests are built on is not in the repo.**
- **Why:** test titles cite AC1–AC6, F1–F5, T/N/B/BUG IDs and "the assistant's first suite" and "the improvement answer" (`booking.test.ts` lines 2 and 75). The requirements those IDs refer to are not included. So neither a person nor an agent can check that the expected values are right, and AI-written tests may just encode the AI's own reading of the rules.
- **Verify:** look for a spec file.
- **Confidence:** high.

**A4. Running the tests means installing tools with known issues.**
- **Why:** an agent told to "run the tests" will run `npm install`, which runs install scripts and brings in the flagged vitest, tinypool and vite versions from D1. Nothing in `.bolt/prompt` or the README asks agents for `npm ci`, an audit, or an isolated sandbox.
- **Confidence:** medium.

The two to fix first are C1, a small and contained bug, and D1/D2, which mean upgrading vite and vitest.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | C1: the overlap reason is hidden when a request is longer than 120 minutes | correctness | read `src/booking.ts` lines 52–54 (baseline); called `unavailableReasons` with 600–760 against a booking 600–660 | confirmed | only "A booking cannot be longer than 120 minutes." came back; the overlap filter had `&& end - start <= MAX_BOOKING_MINUTES`; gone after the Strategy change (§4) |
| 2 | C2: nobody can book until midnight from the page (24:00 cannot be typed into a time input) | correctness | read `src/components/RoomChecker.tsx` (the two time inputs) and test X1; not tried in a browser | plausible | `canBook` allows an end of 1440 (X1 passes), but whether 24:00 can be entered was not checked in a browser |
| 3 | C4: out-of-range times are read as other times | correctness | called `parseTimeInput` from `src/lib/timeUtils.ts` | confirmed | `'12:75'` → 795, `'25:00'` → 1500, `'-1:00'` → −60 instead of `null`; became R1 |
| 4 | C6: a backwards booking (end before start) is never checked | correctness | called `canBook` with bookings `[{start: 700, end: 600}]` and the request 620–680 | confirmed | returned `true` (Available) although 620–680 lies inside the "booking"; became R2 |
| 5 | M1: the rules are written twice | maintainability | read `src/booking.ts` lines 13–15 next to lines 48–51 (baseline) | confirmed | the range / after-now / 120-minute checks are copied into `unavailableReasons`; fixed by the Strategy decision (§4) |
| 6 | D1: 24 vulnerable packages in the dev tools | dependency | ran `npm install` | confirmed | "24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical)"; became R3 |
| 7 | A1: standing agent instructions are committed in the repo | agent operations | opened `.bolt/prompt` (it is in the baseline commit's file list) | confirmed | the file exists and tells agents the app should be "fully featured and worthy for production"; no AGENTS.md existed at the baseline |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | `parseTimeInput` has no range check → a value like "12:75" or "25:00" is read as another time → the check answers for a time the user did not ask for | `src/lib/timeUtils.ts` | `'12:75'` → 795, `'25:00'` → 1500, `'-1:00'` → −60 (finding C4) | confirmed | 3 | 2 | 6 | accept only `HH:MM` from 00:00 to 23:59, otherwise `null` | me (student) | tests `R1 …` in `src/timeUtils.test.ts` fail before the fix and pass after |
| R2 | correctness | a booking with end before start is not checked → it overlaps nothing → a booked time is shown as Available (double booking) | `src/booking.ts` | `canBook` with booking 700–600 returns `true` for 620–680 (finding C6) | confirmed | 2 | 3 | 6 | a rule that refuses a room whose schedule contains an invalid booking | me (student) | test `R2 …` in `src/booking.test.ts` fails before the fix and passes after |
| R3 | dependency | dev dependencies with known advisories → the dev server or tools are attacked while `npm run dev` runs → developer machine exposed | `package-lock.json` | `npm install`: 24 vulnerabilities, 3 critical (finding D1) | confirmed | 1 | 2 | 2 | a reviewed, planned upgrade of vite / vitest (major versions), as AGENTS.md requires | me (student) | `npm audit` after the upgrade, then tests, lint, typecheck and build |
| R4 | maintainability | no CI → tests, lint, typecheck and build are not run automatically → regressions can get into the code unnoticed | missing: CI workflow (no `.github/` in `project/`) | there is no `.github/` folder | confirmed | 2 | 2 | 4 | a GitHub Actions workflow running `npm test`, lint, typecheck and build on every push | me (student) | a push with a deliberately failing test turns the run red |
| R5 | correctness | `filterRooms` does not validate attendees → a negative number is accepted → the filter shows rooms that do not match the request | `src/filter.ts` | `filterRooms` with attendees −5 returns all 5 rooms | confirmed | 1 | 2 | 2 | reject attendees below 1 or not a whole number | me (student) | a test `R5 …` with −5 and NaN |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 6 (L3 × I2): every value from the time field passes through `parseTimeInput`, and `'12:75'` → 795, `'25:00'` → 1500 are silently read as other times, so a wrong answer is likely; the impact is a wrong Available/Unavailable answer, not lost data.
2. **R2** — score 6 (L2 × I3): `canBook` with a backwards booking 700–600 answered Available for 620–680; it needs bad data to happen (the current `rooms.ts` is fine), but the consequence is a double booking, the worst outcome for this app.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `npm test` (= `npx vitest run`): 46 passed (46) at the baseline, 50 passed (50) at the end |
| 1b | Lint or type check | yes | `npm run lint` (eslint) and `npm run typecheck` (tsc --noEmit) both configured in `package.json` and passing |
| 1c | Build or run from a clean copy | yes | fresh checkout of `sis-05/project` → `npm install` → `npm run build` passed (§2.2) |
| 1d | Pinned dependencies | yes | `package-lock.json` (lockfileVersion 3) is committed |
| 2a | README accurate | yes | `project/README.md` commands `npm install`, `npm run dev`, `npx vitest run` all exist and work as written |
| 2b | Reproducible setup | yes | README Setup / Run / Test plus the lockfile are enough to set it up; AGENTS.md adds Node 18 or newer |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`: `## Safe commands` and `## Forbidden actions` |
| 3a | CI | no | no `.github/workflows/` (no `.github/` at all); nothing runs on push |
| 3b | Logging an agent can read | no | the app has no logging; only the tools' own terminal output (Vitest, tsc, ESLint) |
| 3c | Security safeguards | no | no secret scanning, no dependency audit step; input validation only partial (R1, R2 fixed; R5 still open) |
| 3d | Review gate before merge | yes | `project/AGENTS.md`, Forbidden actions: "A human reviews and approves every change before it is merged." (not enforced by branch protection) |

### 7.2 The level and the missing evidence

**Level:** 2

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- 3a: a CI workflow (`.github/workflows/`) that runs `npm test`, lint, typecheck and build on every push.
- 3b: readable error output or logging from the app itself, not only from the tools.
- 3c: secret scanning and `npm audit` in CI, and input validation for attendees in `filterRooms` (R5).
- 3d is only written in AGENTS.md; branch protection with a required review would make it enforced.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

`parseTimeInput` now accepts only the `HH:MM` format from 00:00 to 23:59. The values `'12:75'`,
`'25:00'` and `'-1:00'` now return `null` instead of turning into another time. Rejected: the
reviewer advised upgrading vite and vitest first (D1/D2); I did not do it. These are major versions
that can break the build, and AGENTS.md forbids changing dependencies without review.

The test that fails before the fix (or why a test is not feasible):

```text
 RUN  v2.1.9 C:/Users/sulta/se-practice/sis-05/project

 ✓ src/filter.test.ts (7 tests) 3ms
 ❯ src/booking.test.ts (27 tests | 1 failed) 7ms
   × canBook - SIS 05 regression test for risk R2 > R2 a malformed booking 700-600 (end before start) does not let 620-680 through as Available 4ms
     → expected true to be false // Object.is equality
 ✓ src/catalog.test.ts (13 tests) 3ms
 ❯ src/timeUtils.test.ts (3 tests | 2 failed) 5ms
   × parseTimeInput > R1 a time with 75 minutes ("12:75") is rejected, not read as 13:15 3ms
     → expected 795 to be null
   × parseTimeInput > R1 hours outside 00-23 ("25:00", "-1:00") are rejected 0ms
     → expected 1500 to be null

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > canBook - SIS 05 regression test for risk R2 > R2 a malformed booking 700-600 (end before start) does not let 620-680 through as Available
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/booking.test.ts:121:80
    119| describe('canBook - SIS 05 regression test for risk R2', () => {
    120|   test('R2 a malformed booking 700-600 (end before start) does not let…
    121|     expect(canBook(input(620, 680, { bookings: [{ start: 700, end: 600…
       |                                                                                ^
    122|   });
    123| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  src/timeUtils.test.ts > parseTimeInput > R1 a time with 75 minutes ("12:75") is rejected, not read as 13:15
AssertionError: expected 795 to be null

- Expected: 
null

+ Received: 
795

 ❯ src/timeUtils.test.ts:7:37
      5| describe('parseTimeInput', () => {
      6|   test('R1 a time with 75 minutes ("12:75") is rejected, not read as 1…
      7|     expect(parseTimeInput('12:75')).toBeNull();
       |                                     ^
      8|   });
      9|   test('R1 hours outside 00-23 ("25:00", "-1:00") are rejected', () =>…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  src/timeUtils.test.ts > parseTimeInput > R1 hours outside 00-23 ("25:00", "-1:00") are rejected
AssertionError: expected 1500 to be null

- Expected: 
null

+ Received: 
1500

 ❯ src/timeUtils.test.ts:10:37
      8|   });
      9|   test('R1 hours outside 00-23 ("25:00", "-1:00") are rejected', () =>…
     10|     expect(parseTimeInput('25:00')).toBeNull();
       |                                     ^
     11|     expect(parseTimeInput('-1:00')).toBeNull();
     12|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯

 Test Files  2 failed | 2 passed (4)
      Tests  3 failed | 47 passed (50)
   Start at  19:42:25
   Duration  688ms (transform 88ms, setup 0ms, collect 158ms, tests 18ms, environment 1ms, prepare 608ms)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/lib/timeUtils.ts b/sis-05/project/src/lib/timeUtils.ts
index 265bfd1..35f3223 100644
--- a/sis-05/project/src/lib/timeUtils.ts
+++ b/sis-05/project/src/lib/timeUtils.ts
@@ -32,8 +32,12 @@ export function durationLabel(mins: Minutes): string {
 // "HH:MM" from an <input type="time"> -> minutes, or null when empty or malformed.
 export function parseTimeInput(value: string): Minutes | null {
   if (!value) return null;
-  const [h, m] = value.split(':').map(Number);
-  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
+  // Only real clock times "HH:MM", 00:00-23:59 (risk R1): "12:75" or "25:00" are not read as other times.
+  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
+  if (!match) return null;
+  const h = Number(match[1]);
+  const m = Number(match[2]);
+  if (h > 23 || m > 59) return null;
   return h * 60 + m;
 }
 
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

A separate rule for invalid bookings was added to the shared list of booking rules. If a booking
ends at or before its start, the room is refused with the reason "invalid booking" instead of being
treated as free. Rejected here too: no dependency upgrade together with this fix (D1/D2, see 8.1).

The test that fails before the fix (or why a test is not feasible):

```text
 RUN  v2.1.9 C:/Users/sulta/se-practice/sis-05/project

 ✓ src/catalog.test.ts (13 tests) 3ms
 ✓ src/timeUtils.test.ts (3 tests) 1ms
 ✓ src/filter.test.ts (7 tests) 3ms
 ❯ src/booking.test.ts (27 tests | 1 failed) 8ms
   × canBook - SIS 05 regression test for risk R2 > R2 a malformed booking 700-600 (end before start) does not let 620-680 through as Available 5ms
     → expected true to be false // Object.is equality

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > canBook - SIS 05 regression test for risk R2 > R2 a malformed booking 700-600 (end before start) does not let 620-680 through as Available
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/booking.test.ts:121:80
    119| describe('canBook - SIS 05 regression test for risk R2', () => {
    120|   test('R2 a malformed booking 700-600 (end before start) does not let…
    121|     expect(canBook(input(620, 680, { bookings: [{ start: 700, end: 600…
       |                                                                                ^
    122|   });
    123| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

 Test Files  1 failed | 3 passed (4)
      Tests  1 failed | 49 passed (50)
   Start at  19:42:28
   Duration  483ms (transform 98ms, setup 0ms, collect 176ms, tests 15ms, environment 1ms, prepare 552ms)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/booking.ts b/sis-05/project/src/booking.ts
index eadd0c0..8dfc4ab 100644
--- a/sis-05/project/src/booking.ts
+++ b/sis-05/project/src/booking.ts
@@ -1,4 +1,5 @@
-// The booking rules (AC1-AC5), written once as a list of rule objects (Strategy).
+// The booking rules (AC1-AC5, plus the R2 check of the schedule), written once as a list of
+// rule objects (Strategy).
 // canBook asks "does any rule fail?"; unavailableReasons asks "which rules fail?".
 // Both read the same list, so a condition can no longer be changed in one place only.
 
@@ -34,6 +35,13 @@ const RULES: Rule[] = [
     fails: (r) => r.end - r.start > MAX_BOOKING_MINUTES,
     message: `A booking cannot be longer than ${MAX_BOOKING_MINUTES} minutes.`,
   },
+  {
+    applies: () => true,
+    // risk R2: a booking whose end is not after its start overlaps nothing, so it would
+    // let a booked time through; the schedule cannot be trusted, so refuse.
+    fails: (r) => r.bookings.some((b) => !(Number.isFinite(b.start) && Number.isFinite(b.end) && b.start < b.end)),
+    message: 'The schedule of this room contains an invalid booking.',
+  },
   {
     applies: validRange,
     // touching endpoints are allowed (AC4)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
$ npx vitest run

 RUN  v2.1.9 C:/Users/sulta/se-practice/sis-05/project

 ✓ src/booking.test.ts (27 tests) 4ms
 ✓ src/filter.test.ts (7 tests) 2ms
 ✓ src/catalog.test.ts (13 tests) 3ms
 ✓ src/timeUtils.test.ts (3 tests) 1ms

 Test Files  4 passed (4)
      Tests  50 passed (50)
   Start at  19:42:31
   Duration  514ms (transform 96ms, setup 0ms, collect 201ms, tests 11ms, environment 1ms, prepare 569ms)

$ npm run lint

> vite-react-typescript-starter@0.0.0 lint
> eslint .

$ npm run typecheck

> vite-react-typescript-starter@0.0.0 typecheck
> tsc --noEmit -p tsconfig.app.json

$ npm run build

> vite-react-typescript-starter@0.0.0 build
> vite build

vite v5.4.8 building for production...
transforming...
Browserslist: caniuse-lite is outdated. Please run:
  npx update-browserslist-db@latest
  Why you should do it regularly: https://github.com/browserslist/update-db#readme
✓ 1575 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.73 kB │ gzip:  0.40 kB
dist/assets/index-Dzt6dezE.css   11.90 kB │ gzip:  3.14 kB
dist/assets/index-KQ98X4Pa.js   158.68 kB │ gzip: 50.40 kB
✓ built in 1.86s
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

- `npm run dev` and the page in a browser: not opened, so C2 (24:00 in a time input) stays plausible.
- No CI run: the project has no CI (R4).
- `npm audit` was not run on its own; the vulnerability counts come from the `npm install` output.
- No component (UI) tests: the project has no jsdom / Testing Library set up.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | the R1 tests now pass and times outside 00:00–23:59 are rejected (`null`); the impact did not change: if the bug still showed up, the consequences would be the same |
| R2 | 2 | 3 | 6 | 1 | 3 | 3 | the R2 test now passes and a booking whose end is not after its start is refused with the reason "invalid booking"; the impact stays high, since a missed invalid booking can still lead to a double booking |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

L is not lowered to zero, because the scale starts at 1 and the tests cover the known cases, not
every possible one. R3 (2), R4 (4) and R5 (2) are not mitigated yet. The R2 rule refuses the whole
room if any of its bookings is invalid: stricter than necessary, but safe.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Mitigate R5: `filterRooms` rejects attendees below 1 or not a whole number, with a test `R5 …` that fails first |
| Isolation (branch or worktree) | a new branch `agent/r5-attendees` in a separate git worktree, never `main` |
| Allowed files | only `src/filter.ts` and `src/filter.test.ts` in `project/` |
| Commands | only the AGENTS.md safe commands: `npm test`, `npm run lint`, `npm run typecheck`, `npm run build` |
| Time limit | 30 minutes; after that it stops and reports what it has |
| Prohibited operations | everything in AGENTS.md Forbidden actions, plus no push to `main`, no change to `package.json` or `package-lock.json`, no deleted or skipped tests |
| Required artifacts | the diff, the failing run of the R5 test before the fix, the passing final run, and a list of the commands it ran |
| Human approval, failure and rollback | I review the diff and the outputs before any merge; on failure or timeout the branch and the worktree are deleted and `main` stays unchanged |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

Formally GO is allowed: after the fixes, R1 (now 2) and R2 (now 3), no confirmed risk in the
register scores 6 or more; the final run is 50 passed (50), and the project is at readiness Level 2.
However, I choose CONDITIONAL. The main reason is R4 (score 4): without CI, tests, lint, typecheck
and build are not run automatically, so nothing protects the R1 and R2 fixes from regressions. R3
(2), with three critical vulnerabilities in the dev dependencies, and R5 (2), with no input check in
`filterRooms`, also remain. Conditions for GO: set up CI running `npm test`, lint, typecheck and
build; review and plan the vite and vitest upgrade as AGENTS.md requires; add an attendees check to
`filterRooms`. Until the first condition is met, the project should not be considered ready.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

For the review I used Claude Sonnet 5.5. It was given a zip archive of the project and read-only
access: the model could study the code but could not change or run anything in my environment.

The most useful suggestion was finding C6: the model noticed that a booking whose end is before its
start (700–600) never overlaps anything. I would hardly have checked such a case myself, and a run
confirmed that `canBook` treats 620–680 as free. The reviewer's advice to upgrade vite and vitest
first was inaccurate. These are major versions that can break the build, and the model did not take
into account the AGENTS.md rule that dependencies must not be changed without review. Another
finding, C2 about entering 24:00, stayed unverified, so I labelled it plausible, not confirmed.

I checked every finding myself: I ran the functions, read the relevant lines of code and looked at
the `npm install` output. For R1 and R2 I first wrote tests that failed, and only then fixed the
code. This gave me confidence that each test really catches the bug and that the fix removes it.
The other 46 tests kept passing, so the refactoring and the fixes did not break anything.

AGENTS.md helped: it fixed the working rules in writing, and because of them I did not accept the
risky advice about upgrading dependencies. But the file only appeared in Task 2, after the baseline,
and it would have been better to create it at the very beginning. Next, I would add CI that runs the
tests, lint, typecheck and build, so that the rules in AGENTS.md are checked automatically and not
only by hand.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude (web), 2026-12-06 |
| Exact model | Claude Sonnet 5.5 |
| Prompt (summary) | a read-only risk review of the project zip (baseline): find risks by category with file and line, do not modify files, do not invent test results (full prompt in §5.1) |
| Output I used | findings C1, C2, C4, C6, M1, D1, A1 → §5.2; C4, C6, D1 became R1, R2, R3 in §6 |
| Problems I found in it | it advised upgrading vite and vitest first (major versions, against AGENTS.md); C2 was not tested by it; it reviewed the baseline, before AGENTS.md and the Strategy change |
| Changes I made | I labelled each finding myself (C2 plausible), scored the risks myself and rejected the upgrade advice |
| How I verified it | ran `parseTimeInput`, `canBook`, `unavailableReasons` and `filterRooms` on the cases, read the lines it named, compared with the `npm install` output |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (web), 2026-12-06 |
| Exact model | Claude Opus 5.5 |
| Prompt (summary) | draft `project/AGENTS.md` with the seven topics and the four forbidden actions, and apply Strategy to the duplicated rules in `src/booking.ts` without changing the verdicts |
| Output I used | `project/AGENTS.md` (commit f77ed39) and the rule list in `src/booking.ts` (commit 49f8342) |
| Problems I found in it | the Strategy version adds a level of indirection for only five rules; it also changes one reason text (C1: overlap now shown for requests over 120 minutes) |
| Changes I made | kept the change and wrote the trade-off and the side effect into §4.3 |
| How I verified it | read the `git diff` of `booking.ts`; `npx vitest run` 46 passed (46) and `npm run lint` clean after the change (§4.4) |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude (web), 2026-12-06 |
| Exact model | Claude Opus 5.5 |
| Prompt (summary) | tests named `R1 …` and `R2 …` that fail before the fix, then minimal fixes for R1 (`parseTimeInput`) and R2 (invalid bookings), following AGENTS.md |
| Output I used | `src/timeUtils.test.ts`, the R2 test in `src/booking.test.ts`, the new `parseTimeInput`, the invalid-booking rule in `src/booking.ts` |
| Problems I found in it | the R2 rule refuses the whole room if any booking is invalid (stricter than needed); its message is generic |
| Changes I made | kept the stricter rule as the safe choice and wrote it into §8.4; no dependency changes |
| How I verified it | three runs: 3 failed / 47 passed → 1 failed / 49 passed → 50 passed (50); lint, typecheck and build pass (§8) |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the checker run is clean |
