# SIS #06 — Report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Alatau Trips: a small helper for a fictional mountaineering club that works out the fee for a group trip |
| The feature (one line) | Calculate the trip fee from participants, days and equipment rental, with a 10% group discount from 6 people |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3, standard library only, command line |
| Low-code platform and plan | Google Sheets, free personal Google account |
| Assistant (tool) | Claude (claude.ai) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 |
| Environment (OS, browser, editor, runtime versions) | Windows-11-10.0.26300-SP0; Python 3.15.2; editor: Notepad and VS Code; browser for Google Sheets: Chrome |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

**User.** The organiser of a small student mountaineering club, Alatau Trips (fictional), who plans
weekend and multi-day trips in the Alatau mountains for groups of friends.

**Problem.** Before every trip the organiser has to tell each group how much the trip will cost.
Today she does it by hand on a phone calculator, and the answer depends on who counts: people
forget the equipment rental, or give the group discount to five people instead of six. Wrong totals
cause arguments and lost money for the club.

**Feature.** The organiser enters three values: the number of participants (a whole number from 1
to 12), the number of days (a whole number from 1 to 10) and whether the group rents equipment (yes
or no). The feature checks the values and shows one line: the total fee in tenge and whether the
group discount was applied. The price is 6000 KZT per person per day, rental adds 2500 KZT per
person per day, and a group of six or more gets 10% off the whole total. Invalid values give a
clear error message instead of a total.

**In scope:** the three inputs, the validation, the fee rule, the discount and the one-line result
or error. **Out of scope:** bookings, payments, names or any personal data, accounts, saving
history, currencies other than KZT, and seasonal prices. All prices are fictional.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | 2 participants, 3 days, no rental shows `Total: 36000 KZT (no discount)` | normal | T1 |
| AC2 | Rental adds 2500 KZT per person per day: 4 participants, 2 days, yes shows `Total: 68000 KZT (no discount)` | normal | T2 |
| AC3 | The 10% discount starts at exactly 6 participants: 6 shows `discount 10%`, 5 does not | normal | T3, T4 |
| AC4 | Participants outside 1-12 or not a whole number (13, 2.5) show `Error: participants must be a whole number from 1 to 12` and no total | invalid input | T6, T7 |
| AC5 | Days outside 1-10 (0) show `Error: days must be a whole number from 1 to 10` and no total | invalid input | T8 |
| AC6 | A missing value or a rental answer other than yes/no fails safely: an error line, no total and no crash | failure | T10, T11 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | participants: whole number 1-12; days: whole number 1-10; rental: `yes` or `no` (any letter case, spaces around ignored) |
| Outputs | one line: `Total: <whole number> KZT (discount 10%)` or `Total: <whole number> KZT (no discount)`, or one error line |
| Rules | total = participants x days x (6000 + 2500 if rental); if participants >= 6 the total is multiplied by 0.9; checks run in the order participants, days, rental, and the first failing one is reported |
| Error feedback | `Error: participants must be a whole number from 1 to 12`; `Error: days must be a whole number from 1 to 10`; `Error: rental must be yes or no` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | participants 2, days 3, rental no | `Total: 36000 KZT (no discount)` |
| 2 | participants 6, days 1, rental no | `Total: 32400 KZT (discount 10%)` |
| 3 | participants 12, days 10, rental yes | `Total: 918000 KZT (discount 10%)` |
| 4 | participants 13, days 2, rental no | `Error: participants must be a whole number from 1 to 12` |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | | |
| Core logic | | |
| User-facing output | | |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
(paste here)
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input (participants, days, rental) | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 2, 3, no | `Total: 36000 KZT (no discount)` | not run yet | NOT RUN | not run yet | NOT RUN |
| T2 | normal | 4, 2, yes | `Total: 68000 KZT (no discount)` | not run yet | NOT RUN | not run yet | NOT RUN |
| T3 | boundary | 6, 1, no | `Total: 32400 KZT (discount 10%)` | not run yet | NOT RUN | not run yet | NOT RUN |
| T4 | boundary | 5, 1, no | `Total: 30000 KZT (no discount)` | not run yet | NOT RUN | not run yet | NOT RUN |
| T5 | boundary | 12, 10, yes | `Total: 918000 KZT (discount 10%)` | not run yet | NOT RUN | not run yet | NOT RUN |
| T6 | invalid | 13, 2, no | `Error: participants must be a whole number from 1 to 12` | not run yet | NOT RUN | not run yet | NOT RUN |
| T7 | invalid | 2.5, 2, no | `Error: participants must be a whole number from 1 to 12` | not run yet | NOT RUN | not run yet | NOT RUN |
| T8 | invalid | 3, 0, yes | `Error: days must be a whole number from 1 to 10` | not run yet | NOT RUN | not run yet | NOT RUN |
| T9 | repeated | 2, 3, no, entered twice | `the same line both times: Total: 36000 KZT (no discount)` | not run yet | NOT RUN | not run yet | NOT RUN |
| T10 | error | (empty), 2, no | `Error: participants must be a whole number from 1 to 12` | not run yet | NOT RUN | not run yet | NOT RUN |
| T11 | error | 3, 2, maybe | `Error: rental must be yes or no` | not run yet | NOT RUN | not run yet | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
