# Week 13 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | 037e93d |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Test command | `npm test` (runs `vitest run`) |
| My GitHub username | CodeBySaltanat |
| My reviewer's GitHub username (reviews my PR) | |
| The classmate whose PR I review (GitHub username) | |
| AI chat for Parts 7–8 (tool) | not done before the deadline (see 9.5) |
| Its exact model (with its version, or `not displayed`) | |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm ci` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `node_modules`, `dist`, `coverage/`, `.env`, `*.local`, logs, editor folders |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:23:.env	week-13/app/.env
week-13/app/.gitignore:9:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
> npm test
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v2.1.9 C:/Users/sulta/se-practice/week-13/app

 ✓ src/booking.test.ts (27 tests) 10ms
 ✓ src/availabilityReason.test.ts (10 tests) 102ms
 ✓ src/contract.test.ts (12 tests) 9ms
 ✓ src/explain.test.ts (40 tests) 137ms

 Test Files  4 passed (4)
      Tests  89 passed (89)
   Start at  23:19:22
   Duration  1.12s (transform 312ms, setup 0ms, collect 533ms, tests 259ms, environment 1ms, prepare 1.22s)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #19 | #20 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | 11:30, 121 min shows `too_long` with `A booking can last at most 120 minutes.`, which does not say what was entered or what to do | no test checks the message for 121 minutes |
| Expected behaviour | the message names 121, the 120-minute limit and what to do; the reason code stays `too_long` | a test that fails if the 121-minute message or its code changes |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes; AC6 invalid inputs show understandable feedback; C1-C7 codes unchanged | C3 is `too_long` and the message names 120; C2 (120 min) is still `available` |
| Owner (assignee) | CodeBySaltanat | CodeBySaltanat |
| Labels | enhancement | test |
| Status (board column or open / closed) | open | open |
| Linked to | #20, the PR fix/duration-feedback | Related to #19 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

`evidence/issues.png`: the issue list with #19 and #20 open, assigned and labelled.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` at the baseline 037e93d |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 2b9100d | Explain the 120-minute limit for long requests (#19) | #19 |
| 918263b | Add the C3 regression test for 121 minutes (#20) | #20 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `app/src/contract/availability.ts` | only the `too_long` message: it now names the entered minutes, the 120-minute limit and what to do | #19 |
| `app/src/duration-feedback.test.ts` (new) | the C3 regression test and a C2 check | #20 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `A booking can last at most 120 minutes.` |
| After (branch) | `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking.` |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` · Enter a duration from 1 to 120 minutes. | `invalid_time` · Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min | `available` | `available` · Room A-101 is available 11:30-13:30. | `available` · Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long, the new message` | `too_long` · A booking can last at most 120 minutes. | `too_long` · 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` · Overlaps the booking B1 10:00-11:00. | `overlap` · Overlaps the booking B1 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked | `room_blocked` | `room_blocked` · Room A-101 is blocked. | `room_blocked` · Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` · Room A-101 is available 13:00-14:00. | `available` · Room A-101 is available 13:00-14:00. | PASS |
| C7 | C1-C6, then the bookings | `unchanged (B1, B2)` | `unchanged` · B1, B2 | `unchanged` · B1, B2 | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

`src/duration-feedback.test.ts`, "C3: 121 minutes is too_long and says the limit" (and "C2: 120 minutes is still available").

The test command and its **real** output on the branch:

```text
> npm test
> vite-react-typescript-starter@0.0.0 test
> vitest run


 RUN  v2.1.9 C:/Users/sulta/se-practice/week-13/app

 ✓ src/booking.test.ts (27 tests) 13ms
 ✓ src/contract.test.ts (12 tests) 9ms
 ✓ src/duration-feedback.test.ts (2 tests) 6ms
 ✓ src/availabilityReason.test.ts (10 tests) 90ms
 ✓ src/explain.test.ts (40 tests) 139ms

 Test Files  5 passed (5)
      Tests  91 passed (91)
   Start at  23:30:46
   Duration  1.53s (transform 416ms, setup 0ms, collect 836ms, tests 256ms, environment 1ms, prepare 3.55s)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

`evidence/before.png` and `evidence/after.png`: the page with 11:30, 121 min on the baseline and on the branch (if present; otherwise see 9.5).

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | |
| Base ← compare | |
| Title | |
| Issues linked | |

The description as it stands on GitHub, pasted:

```text
(paste here)
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | |
| Allowed files | |
| Allowed commands | |
| Runtime limit | |
| Sandbox | |
| Forbidden | |
| Must return | |
| Human approval | |
| Rollback | |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #19 and #20 with current and expected behaviour and acceptance criteria; #20 says Related to #19 |
| Diff is focused; no secrets or unrelated changes | yes | `evidence/fix.diff`: two files in app/ only, the message and the new test |
| Required tests pass and evidence is visible | yes | npm test on the branch passes (5.2); C1-C7 codes unchanged (5.1) |
| Reviewer questions are answered | no | no classmate review on the PR before the deadline |
| Human reviewer approves before merge | no | no approval yet |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | no classmate has reviewed and approved the PR yet; next: add a classmate as a collaborator and reviewer, answer the comments, rerun the tests, then merge |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 918263b Add the C3 regression test for 121 minutes (#20)
* 2b9100d Explain the 120-minute limit for long requests (#19)
* 037e93d week-13: baseline with README and .gitignore
| * 4679f5b sis-06: submission.yml and identity filled
| * 21deac5 sis-06: report: review, findings, fixes, security, comparison, decision, reflection
| * 1efca2c sis-06: fix finding 4 - one source for the limits and the discount
| * 3feeacb sis-06: fix finding 1 - accept only the digits 0-9
| * f2fcf69 sis-06: code-based implementation
| * 76ef29f sis-06: test cases before implementation
| * f1f8299 sis-06: starting point (new), assignment files
|/  
| * f2c66ee tsis-01: CP5 submission.yml and identity filled
| * d9cc04d tsis-01: CP5 launch: deployed checks, release record, reflection
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #19, #20 |
| Branch | fix/duration-feedback |
| Commit IDs | 2b9100d, 918263b |
| Pull request | fix/duration-feedback -> week-13 (open) |
| Reviewer | none yet |
| Test result | npm test passes on the branch; C1-C7 7/7 PASS |
| Final merge status | NO MERGE |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A1 | no test for 121 checks too_long and a message naming 120 - Issue #2's test (Part 4) |
| A4 | app/node_modules must not be committed |
| E2 | no evidence/before.png; no evidence/after.png |
| E3 | no evidence/pr-....png |
| L1 | section 1 needs: your reviewer's username, whose PR you review, the exact model |
| L4 | section 4.3: "app/src/duration-feedback.test.ts` (new)" is not a file in app/ |
| L6 | section 6 needs: the pull request URL (https://github.com/<you>/<repo>/pull/N); base week-13 (not main); compare: the branch of 4.1, fix/duration-feedback |
| L7 | section 7.1 needs: the reviewer's GitHub username; 2+ substantive comments (5+ words) with your answer and what changed (found 0); one answer after **Decision:** - approve, request changes or reject; the reviewer's justification, 5+ words |
| L8 | section 7.2 needs: the URL of the PR you reviewed; 2+ substantive comments (5+ words) with the author's answer (found 0); one answer after **Decision:** - approve, request changes or reject; your justification, 5+ words |
| L9 | section 8.1: the prompt you sent; 8.1: the answer (50+ words); 8.2: 3+ complete findings: reviewer, finding, a file in app/ and its line, severity, classification, what you checked in 3+ words (found 0) |
| L10 | section 9.1: the deck's agent-task prompt, exactly as written; 9.1: the answer (50+ words); 9.2: goal, allowed files, allowed commands, runtime limit, sandbox, forbidden, must return, human approval, rollback |
| L13 | section 10: 0 words, the task asks for 80-150; name an issue (#4), a case (C3) or a review comment |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
