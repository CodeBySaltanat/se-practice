# SIS #06 — Report

**Name:** Sultanakhmet Saltanat
**Group:**Monday 16:00-19:00
**Date:** 11.12.2026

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
| Input validation | `code/validate.py: validate, _whole_number` | checks participants (1-12), days (1-10) and rental (yes/no) and returns the values or the first error message |
| Core logic | `code/logic.py: trip_fee` | the fee: participants x days x (6000 + 2500 with rental), minus 10% from 6 participants |
| User-facing output | `code/output.py: format_result` | turns the total and the discount flag into one line of text; `code/app.py` only wires the three together |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
python app.py 2 3 no
python app.py
python run_cases.py
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

`evidence/code-run.png`: the Windows command prompt running `python app.py 2 3 no`, `python app.py 6 1 no`,
`python app.py 13 2 no` and `python run_cases.py`, which prints T1-T11 with their verdicts and `11/11 PASS`.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I asked Claude (claude-opus-5-5) in claude.ai to build one small feature of my own fictional app twice, in code and in a free builder, with the same rules | to finish the SIS quickly with an assistant, as Level D allows |
| 2 | decision | I chose the feature from my own hobby: a mountaineering club trip fee, with fictional prices and no personal data | small enough for Google Sheets formulas and safe to publish |
| 3 | decision | I kept the 11 test cases (written and committed before the code, commit `76ef29f`) as the common suite for both versions | the same cases must judge both versions |
| 4 | edit | After the review I changed `code/validate.py` to accept only the digits 0-9 (finding 1) | `"1_2"` was read as 12 participants |
| 5 | edit | After the review I made `code/output.py` and `code/app.py` read the limits and the discount from the constants (finding 4) | one place to change a rule |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (web) |
| Plan (`free` and its name) | free: personal Google account, no Workspace subscription |
| Built-in AI used? (`no` / `yes`: what it generated) | no: the Gemini menu is there, but I did not use it |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/alatau-trips.xlsx` (File > Download > Microsoft Excel) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | one row per request: column B participants, column C days, column D rental |
| Rules | one nested `IF` formula in column E with the same checks, the same order and the same messages as `code/validate.py` and `code/logic.py` |
| Outputs | column E: the same one line as the code, `Total: ... KZT (...)` or the error |
| Sample data | the 12 rows of T1-T11 (T9 twice) imported from `sheets-tests.csv`; column F holds the expected line and column G `=IF(E2=F2,"PASS","FAIL")` as the test check |
| Expressions | E2, copied down: `=IF(NOT(ISNUMBER(B2)), "Error: participants must be a whole number from 1 to 12", IF(OR(B2<>INT(B2), B2<1, B2>12), "Error: participants must be a whole number from 1 to 12", IF(NOT(ISNUMBER(C2)), "Error: days must be a whole number from 1 to 10", IF(OR(C2<>INT(C2), C2<1, C2>10), "Error: days must be a whole number from 1 to 10", IF(AND(LOWER(TRIM(D2))<>"yes", LOWER(TRIM(D2))<>"no"), "Error: rental must be yes or no", "Total: " & ROUND(B2*C2*(6000 + IF(LOWER(TRIM(D2))="yes", 2500, 0)) * IF(B2>=6, 0.9, 1), 0) & " KZT (" & IF(B2>=6, "discount 10%", "no discount") & ")")))))` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| With a Russian or Kazakh locale Sheets expects `;` in formulas and a comma in decimals, so `2.5` is not a number | File > Settings > Locale: United States before importing the CSV |
| No real form or validation screen: a cell accepts anything | the formula itself checks every input and returns the same error messages as the code |
| The whole rule is one long formula, copied to every row, with no comments | kept the messages identical to the code; the formula text is recorded in 4.2 and in the .xlsx export |
| No git history of formula changes | the .xlsx export is committed in `lowcode/`; Sheets' own version history stays in my account |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

None of the feature is mocked or simulated: every result in column E is computed by the formula from the
typed inputs. Columns F (Expected) and G (Check) are test helpers I added, not part of the feature.
"Repeated" (T9) is two identical rows, because a sheet has no session; both rows give the same line.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input (participants, days, rental) | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 2, 3, no | `Total: 36000 KZT (no discount)` | `Total: 36000 KZT (no discount)` | PASS | `Total: 36000 KZT (no discount)`, Check PASS | PASS |
| T2 | normal | 4, 2, yes | `Total: 68000 KZT (no discount)` | `Total: 68000 KZT (no discount)` | PASS | `Total: 68000 KZT (no discount)`, Check PASS | PASS |
| T3 | boundary | 6, 1, no | `Total: 32400 KZT (discount 10%)` | `Total: 32400 KZT (discount 10%)` | PASS | `Total: 32400 KZT (discount 10%)`, Check PASS | PASS |
| T4 | boundary | 5, 1, no | `Total: 30000 KZT (no discount)` | `Total: 30000 KZT (no discount)` | PASS | `Total: 30000 KZT (no discount)`, Check PASS | PASS |
| T5 | boundary | 12, 10, yes | `Total: 918000 KZT (discount 10%)` | `Total: 918000 KZT (discount 10%)` | PASS | `Total: 918000 KZT (discount 10%)`, Check PASS | PASS |
| T6 | invalid | 13, 2, no | `Error: participants must be a whole number from 1 to 12` | `Error: participants must be a whole number from 1 to 12` | PASS | `Error: participants must be a whole number from 1 to 12`, Check PASS | PASS |
| T7 | invalid | 2.5, 2, no | `Error: participants must be a whole number from 1 to 12` | `Error: participants must be a whole number from 1 to 12` | PASS | `Error: participants must be a whole number from 1 to 12`, Check PASS | PASS |
| T8 | invalid | 3, 0, yes | `Error: days must be a whole number from 1 to 10` | `Error: days must be a whole number from 1 to 10` | PASS | `Error: days must be a whole number from 1 to 10`, Check PASS | PASS |
| T9 | repeated | 2, 3, no, entered twice | `the same line both times: Total: 36000 KZT (no discount)` | `Total: 36000 KZT (no discount)`, the same both times | PASS | rows T9 (1st) and T9 (2nd) both `Total: 36000 KZT (no discount)`, Check PASS | PASS |
| T10 | error | (empty), 2, no | `Error: participants must be a whole number from 1 to 12` | `Error: participants must be a whole number from 1 to 12` | PASS | `Error: participants must be a whole number from 1 to 12`, Check PASS | PASS |
| T11 | error | 3, 2, maybe | `Error: rental must be yes or no` | `Error: rental must be yes or no` | PASS | `Error: rental must be yes or no`, Check PASS | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I opened a new chat in claude.ai (Claude, claude-opus-5-5) and pasted the five files from `code/` as
text, so the assistant had no access to my computer or my repository and could not change anything.
The prompt also says not to change the code. Afterwards `git status --short sis-06/code` printed: nothing (no change)

What you sent, exactly:

```text
Perform a read-only code review of the attached files: do not change the code or suggest rewritten blocks, only report findings. Evaluate correctness, security, maintainability, testing, and failure handling, referencing the exact file and line number for every point.


===== code/validate.py =====
"""Input validation for the Alatau Trips fee calculator. Returns (values, error)."""

MAX_PARTICIPANTS = 12
MAX_DAYS = 10


def _whole_number(text, low, high):
    """The text as an int in [low, high], or None."""
    try:
        value = int(str(text).strip())
    except ValueError:
        return None
    if low <= value <= high:
        return value
    return None


def validate(participants, days, rental):
    """Check the three raw inputs. Returns ((participants, days, rental_bool), None) or (None, message)."""
    p = _whole_number(participants, 1, MAX_PARTICIPANTS)
    if p is None:
        return None, "Error: participants must be a whole number from 1 to %d" % MAX_PARTICIPANTS
    d = _whole_number(days, 1, MAX_DAYS)
    if d is None:
        return None, "Error: days must be a whole number from 1 to %d" % MAX_DAYS
    r = str(rental).strip().lower()
    if r not in ("yes", "no"):
        return None, "Error: rental must be yes or no"
    return (p, d, r == "yes"), None

===== code/logic.py =====
"""Core logic: the trip fee. Fictional prices in KZT."""

BASE_PER_PERSON_DAY = 6000
RENTAL_PER_PERSON_DAY = 2500
GROUP_SIZE_FOR_DISCOUNT = 6
DISCOUNT_PERCENT = 10


def trip_fee(participants, days, rental):
    """Returns (total_kzt, discount_applied) for already validated inputs."""
    per_day = BASE_PER_PERSON_DAY + (RENTAL_PER_PERSON_DAY if rental else 0)
    total = participants * days * per_day
    discount = participants >= GROUP_SIZE_FOR_DISCOUNT
    if discount:
        total = total * (100 - DISCOUNT_PERCENT) // 100
    return total, discount

===== code/output.py =====
"""User-facing output: one line of text."""


def format_result(total, discount):
    return "Total: %d KZT (%s)" % (total, "discount 10%" if discount else "no discount")

===== code/app.py =====
"""Alatau Trips - trip fee calculator.

    python app.py <participants> <days> <rental yes|no>
    python app.py            (asks for the three values)
"""
import sys

from logic import trip_fee
from output import format_result
from validate import validate


def run(participants, days, rental):
    """The whole feature: raw inputs in, one line of text out."""
    values, error = validate(participants, days, rental)
    if error:
        return error
    total, discount = trip_fee(*values)
    return format_result(total, discount)


def main(argv):
    if len(argv) == 3:
        args = argv
    elif len(argv) == 0:
        args = [input("Participants (1-12): "), input("Days (1-10): "), input("Equipment rental (yes/no): ")]
    else:
        print("Usage: python app.py <participants> <days> <rental yes|no>")
        return 2
    message = run(*args)
    print(message)
    return 1 if message.startswith("Error") else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

===== code/run_cases.py =====
"""Runs the common test cases T1-T11 (report section 5) against app.run and prints each result."""
from app import run

CASES = [
    ("T1", "normal", ("2", "3", "no"), "Total: 36000 KZT (no discount)"),
    ("T2", "normal", ("4", "2", "yes"), "Total: 68000 KZT (no discount)"),
    ("T3", "boundary", ("6", "1", "no"), "Total: 32400 KZT (discount 10%)"),
    ("T4", "boundary", ("5", "1", "no"), "Total: 30000 KZT (no discount)"),
    ("T5", "boundary", ("12", "10", "yes"), "Total: 918000 KZT (discount 10%)"),
    ("T6", "invalid", ("13", "2", "no"), "Error: participants must be a whole number from 1 to 12"),
    ("T7", "invalid", ("2.5", "2", "no"), "Error: participants must be a whole number from 1 to 12"),
    ("T8", "invalid", ("3", "0", "yes"), "Error: days must be a whole number from 1 to 10"),
    ("T9", "repeated", ("2", "3", "no"), "Total: 36000 KZT (no discount)"),
    ("T10", "error", ("", "2", "no"), "Error: participants must be a whole number from 1 to 12"),
    ("T11", "error", ("3", "2", "maybe"), "Error: rental must be yes or no"),
]

passed = 0
for cid, cat, args, expected in CASES:
    if cid == "T9":                      # repeated: the same request twice must give the same answer
        first, second = run(*args), run(*args)
        observed = first if first == second else "%s / then %s" % (first, second)
    else:
        observed = run(*args)
    verdict = "PASS" if observed == expected else "FAIL"
    passed += verdict == "PASS"
    print("%-4s %-9s %-22s -> %s   [%s]" % (cid, cat, ", ".join(repr(a) for a in args), observed, verdict))
print("%d/%d PASS" % (passed, len(CASES)))
```

The answer, pasted unedited:

```text
# Code review: Alatau Trips fee calculator

Line numbers start at 1 on each file's first line, the module docstring, as pasted. I checked all five success cases in `run_cases.py` by hand and the expected totals are correct (for example, T5 is 12 × 10 × 8,500 × 0.9 = 918,000). Nothing here is broken for the documented cases. The findings are mostly about edge cases, a fragile error signal, and test gaps.

## Correctness

- **validate.py:10: `int()` accepts more than a plain whole number.** Python's `int()` accepts the digit-grouping underscore, so `"1_2"` is read as 12 participants. It also accepts non-ASCII digits (full-width `"５"`, Arabic-Indic digits), a leading `+`, and leading zeros (`"0006"`). The error messages say "whole number from 1 to 12", so `"1_2"` passing silently is a real gap between the spec and the behaviour. The other forms are arguably fine, but nothing documents them as intended.
- **validate.py:26–27: rental input is normalised.** `" YES "` is accepted. That is probably desirable, but it isn't stated anywhere, and no test pins it down in either direction.
- **logic.py:15: rounding is implicit.** The discount uses floor division, so any fractional result would be truncated. With the current prices every total is exact (8,500 × 0.9 and 6,000 × 0.9 are whole numbers), so this is latent. If a price or the discount rate changes, results could silently lose up to 1 KZT. No comment or test says truncation is the intended policy.
- **logic.py:13: the threshold and its spec link aren't documented.** The discount applies at 6 or more participants (`>=`), which matches T3/T4. The rule isn't recorded next to the constant (logic.py:5), so the boundary depends on the test file and the report.
- **validate.py:20–28: only the first error is reported.** If the input has several problems, the user fixes them one at a time. That's acceptable for this scope, but it's a design choice worth stating.

## Security

The attack surface is minimal: a local CLI with no file, network, subprocess, or `eval` use, and output built with `%d`/`%s` from validated values. One minor note on validate.py:10: very long digit strings are bounded by Python 3.11+'s int-conversion limit, which raises `ValueError` and is caught at validate.py:11. On older interpreters a huge argument costs quadratic CPU. That's negligible for a CLI, but the safety depends on the Python version.

## Failure handling

- **app.py:26: interactive input can crash with a traceback.** `input()` raises `EOFError` when stdin is closed or piped empty, and `KeyboardInterrupt` on Ctrl+C. Neither is handled, so the user sees a traceback instead of a message and a defined exit code.
- **app.py:32: success and failure are told apart by matching the message text.** `run()` (app.py:13–19) collapses the structured `(values, error)` result from validate.py:29 into a plain string. `main()` then recovers the status by checking whether the text starts with `"Error"`. The exit code is therefore coupled to the wording at validate.py:22, 25 and 28. Rewording or translating a message, or a success message that happened to start with "Error", would silently produce wrong exit codes.
- **app.py:28 and app.py:31: errors go to stdout.** Usage and error messages are printed to stdout rather than stderr, which makes the tool awkward to script, since errors mix with normal output. The distinct exit codes (2 for usage at app.py:29, 1 for invalid input) are good practice.
- **run_cases.py:21 and 24: one exception stops the whole run.** There is no per-case exception handling, so a single exception aborts the run before the summary at run_cases.py:28 and hides the results of the remaining cases.

## Maintainability

- **Duplicated constants.**
  - app.py:26 hard-codes `"1-12"` and `"1-10"` in the prompts, separately from `MAX_PARTICIPANTS` and `MAX_DAYS` at validate.py:3–4.
  - output.py:5 hard-codes `"discount 10%"`, separately from `DISCOUNT_PERCENT` at logic.py:6.

  Changing either limit or the rate in one place leaves the user-facing text wrong.
- **Generic module names (app.py:8–10).** Flat top-level modules named `logic`, `output` and `validate` can collide with installed packages. They also only resolve when the script runs from inside `code/`, and the same applies to run_cases.py:2. There is no package structure or `__init__.py`.
- **Undocumented error convention.** The `"Error:"` prefix in validate.py:22, 25 and 28 acts as an implicit protocol, because app.py:32 depends on it. Nothing documents this dependency.
- **Missing docstrings.** `format_result` (output.py:4) and `main` (app.py:22) have none, unlike the other functions. Nothing documents `main`'s return-code contract.
- **No type hints.** Neither the parameters nor the return types are annotated, so the tuple shapes passed between validate.py:29, logic.py:16 and app.py:18 are documented only in prose.
- **Raw number formatting (output.py:5).** Totals print without grouping (`918000`), which is harder to read than a grouped figure. This is a usability point, not a bug.

## Testing

- **run_cases.py:28: failures don't fail the run.** The script always exits with status 0, even when cases fail, so CI or a grader running it can't detect a regression without reading the output.
- **run_cases.py:18–28: the script isn't a test suite.** All of its logic runs at module level with no `if __name__ == "__main__"` guard and no `unittest`/`pytest` structure, so importing the file runs it.
- **run_cases.py:20: T9 is special-cased by its ID string.** The branch matches on `"T9"`, so renumbering the cases silently changes what gets tested. The check itself also adds little: `run()` is a pure function with no state, so calling it twice in one process (run_cases.py:21) can't realistically differ.
- **Only the end-to-end path is covered.** Every case goes through `run()` (run_cases.py:2). There are no direct tests of `_whole_number` (validate.py:7), `trip_fee` (logic.py:9) or `format_result` (output.py:4), and nothing at all exercises `main()` (app.py:22). Its arg-count handling, interactive path and exit codes 0/1/2 are untested.
- **Boundary gaps:**
  - Days has no invalid upper boundary (11). T8 covers only 0.
  - Participants has no valid lower boundary (1) and no 0 or negative input.
  - T5 (run_cases.py:9) tests both maxima together, so a bug in only one limit could be masked or misattributed.
  - Nothing tests `"1_2"`, non-ASCII digits, surrounding whitespace, uppercase `"YES"`, an empty rental value, or the `"+3"` and `"03"` forms.
  - Neither discount case is checked with rental enabled at the 6-participant threshold.
- **Test categories.** T10 and T11 (run_cases.py:14–15) are labelled "error", while T6–T8 are "invalid". All five exercise the same validation rejection, so the split doesn't reflect a real behavioural difference.

## Summary

The most important fixes are making failing tests produce a nonzero exit (run_cases.py:28) and replacing the text-prefix status check (app.py:32). Next come the unhandled `EOFError`/`KeyboardInterrupt` at app.py:26 and `"1_2"` being accepted at validate.py:10. The duplicated constants and missing boundary tests are lower risk but cheap to address.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `int()` accepts `"1_2"` as 12 (also `+3`, non-ASCII digits) | correctness | ran `python app.py 1_2 1 no` | confirmed | `code/validate.py:10`; before the fix it printed `Total: 64800 KZT (discount 10%)` |
| 2 | interactive input crashes with a traceback on EOF / Ctrl+C | failure handling | ran `python app.py` with empty input | confirmed | `code/app.py:26`; it printed `EOFError: EOF when reading a line` |
| 3 | `run_cases.py` exits with 0 even when cases fail | testing | opened `code/run_cases.py` | confirmed | `code/run_cases.py` has no `sys.exit`; the run's exit code was `0` with 11/11 passing, and nothing changes it when a case fails |
| 4 | the limits and `10%` are repeated as text in the prompts and the output | maintainability | opened `code/app.py:26` and `code/output.py:5` | confirmed | `code/output.py:5` hard-codes `discount 10%`, `code/app.py:26` hard-codes `1-12` and `1-10` |
| 5 | the modules only resolve when run from inside `code/` | maintainability | ran `python code/app.py 2 3 no` from `sis-06/` | unsupported | Python adds the script's folder to the path; from `sis-06/` it printed `Total: 36000 KZT (no discount)` |
| 6 | a huge digit string could cost a lot of CPU on old Python | security | ran `app.py` with a 5000-digit number on my Python 3.15.2 | unsupported | on Python 3.15.2 the 5000-digit input printed `Error: participants must be a whole number from 1 to 12` at once, both before and after fix 1 (Python 3.11+ limits int conversion) |
| 7 | success and failure are told apart by the text `Error` | failure handling | opened `code/app.py:32` | confirmed | `code/app.py:32`: `return 1 if message.startswith("Error") else 0`; rewording a message would change the exit code |
| 8 | no case tests days = 11 (the invalid upper bound) | testing | read the cases in `code/run_cases.py` | confirmed | T8 covers only days = 0; no case in `code/run_cases.py` uses 11 |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** `_whole_number` in `code/validate.py` now accepts only the digits 0-9 before
calling `int()`, because `"1_2"`, `"+3"` and non-ASCII digits were silently accepted while the message
says "whole number". The `try` stays for numbers longer than Python converts.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/validate.py b/sis-06/code/validate.py
index 75f9ce3..c380b6d 100644
--- a/sis-06/code/validate.py
+++ b/sis-06/code/validate.py
@@ -1,14 +1,18 @@
 """Input validation for the Alatau Trips fee calculator. Returns (values, error)."""
+import re
 
 MAX_PARTICIPANTS = 12
 MAX_DAYS = 10
 
 
 def _whole_number(text, low, high):
-    """The text as an int in [low, high], or None."""
+    """The text as an int in [low, high], or None. Only the digits 0-9 count: "1_2", "+3" and "\uff15" are rejected."""
+    text = str(text).strip()
+    if not re.fullmatch(r"[0-9]+", text):
+        return None
     try:
-        value = int(str(text).strip())
-    except ValueError:
+        value = int(text)
+    except ValueError:              # more digits than Python converts (Python 3.11+ limit)
         return None
     if low <= value <= high:
         return value
```

The re-test (the real output, or the T-cases run again and their results):

```text
> python run_cases.py
T1   normal    '2', '3', 'no'         -> Total: 36000 KZT (no discount)   [PASS]
T2   normal    '4', '2', 'yes'        -> Total: 68000 KZT (no discount)   [PASS]
T3   boundary  '6', '1', 'no'         -> Total: 32400 KZT (discount 10%)   [PASS]
T4   boundary  '5', '1', 'no'         -> Total: 30000 KZT (no discount)   [PASS]
T5   boundary  '12', '10', 'yes'      -> Total: 918000 KZT (discount 10%)   [PASS]
T6   invalid   '13', '2', 'no'        -> Error: participants must be a whole number from 1 to 12   [PASS]
T7   invalid   '2.5', '2', 'no'       -> Error: participants must be a whole number from 1 to 12   [PASS]
T8   invalid   '3', '0', 'yes'        -> Error: days must be a whole number from 1 to 10   [PASS]
T9   repeated  '2', '3', 'no'         -> Total: 36000 KZT (no discount)   [PASS]
T10  error     '', '2', 'no'          -> Error: participants must be a whole number from 1 to 12   [PASS]
T11  error     '3', '2', 'maybe'      -> Error: rental must be yes or no   [PASS]
11/11 PASS

> python app.py 1_2 1 no
Error: participants must be a whole number from 1 to 12

> python app.py +3 1 no
Error: participants must be a whole number from 1 to 12
```

### 6.4 The second fix

**Finding:** #4

**What I changed, and why:** `code/output.py` now builds `discount 10%` from `DISCOUNT_PERCENT` in
`code/logic.py`, and the prompts in `code/app.py` use `MAX_PARTICIPANTS` and `MAX_DAYS` from
`code/validate.py`, so a rule changes in one place and the text cannot disagree with it.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/app.py b/sis-06/code/app.py
index 6a804d6..a8963f0 100644
--- a/sis-06/code/app.py
+++ b/sis-06/code/app.py
@@ -7,7 +7,7 @@ import sys
 
 from logic import trip_fee
 from output import format_result
-from validate import validate
+from validate import MAX_DAYS, MAX_PARTICIPANTS, validate
 
 
 def run(participants, days, rental):
@@ -23,7 +23,8 @@ def main(argv):
     if len(argv) == 3:
         args = argv
     elif len(argv) == 0:
-        args = [input("Participants (1-12): "), input("Days (1-10): "), input("Equipment rental (yes/no): ")]
+        args = [input("Participants (1-%d): " % MAX_PARTICIPANTS), input("Days (1-%d): " % MAX_DAYS),
+                input("Equipment rental (yes/no): ")]
     else:
         print("Usage: python app.py <participants> <days> <rental yes|no>")
         return 2
diff --git a/sis-06/code/output.py b/sis-06/code/output.py
index 2400a0d..0ebd9be 100644
--- a/sis-06/code/output.py
+++ b/sis-06/code/output.py
@@ -1,5 +1,7 @@
 """User-facing output: one line of text."""
+from logic import DISCOUNT_PERCENT
 
 
 def format_result(total, discount):
-    return "Total: %d KZT (%s)" % (total, "discount 10%" if discount else "no discount")
+    """One line for a total in KZT and whether the group discount was applied."""
+    return "Total: %d KZT (%s)" % (total, "discount %d%%" % DISCOUNT_PERCENT if discount else "no discount")
```

The re-test (the real output, or the T-cases run again and their results):

```text
> python run_cases.py
T1   normal    '2', '3', 'no'         -> Total: 36000 KZT (no discount)   [PASS]
T2   normal    '4', '2', 'yes'        -> Total: 68000 KZT (no discount)   [PASS]
T3   boundary  '6', '1', 'no'         -> Total: 32400 KZT (discount 10%)   [PASS]
T4   boundary  '5', '1', 'no'         -> Total: 30000 KZT (no discount)   [PASS]
T5   boundary  '12', '10', 'yes'      -> Total: 918000 KZT (discount 10%)   [PASS]
T6   invalid   '13', '2', 'no'        -> Error: participants must be a whole number from 1 to 12   [PASS]
T7   invalid   '2.5', '2', 'no'       -> Error: participants must be a whole number from 1 to 12   [PASS]
T8   invalid   '3', '0', 'yes'        -> Error: days must be a whole number from 1 to 10   [PASS]
T9   repeated  '2', '3', 'no'         -> Total: 36000 KZT (no discount)   [PASS]
T10  error     '', '2', 'no'          -> Error: participants must be a whole number from 1 to 12   [PASS]
T11  error     '3', '2', 'maybe'      -> Error: rental must be yes or no   [PASS]
11/11 PASS

> python app.py   (typed 3, 2, yes)
Participants (1-12): Days (1-10): Equipment rental (yes/no): Total: 51000 KZT (no discount)

> python app.py 6 1 no
Total: 32400 KZT (discount 10%)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | a correct fee for the group (money and trust in the club), the price rules, my Google Sheet and my GitHub repository |
| Trust boundaries | typed input from the organiser into `validate.py` or into cells B-D; my Google account and the sheet's sharing setting; the AI chat where I pasted the code |
| Attack surfaces | the three command-line or typed inputs; the editable cells and the formula in the sheet; the public repository |
| Likely misuse | tricky numbers such as `1_2` or a huge string to get a wrong total or a crash; someone with edit access changing the formula or a price to undercharge; sharing the sheet with edit rights |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `code/validate.py`, T6-T8, T10, T11, the formula's checks | issue | finding 1 (`1_2` accepted), fixed in 6.3; output is built only from validated numbers with `%d` |
| Injection or XSS | searched `code/` for `eval`, `exec`, `os.system`, `subprocess`, `open(`; the formula for `IMPORT` functions | ok | no `eval`, `exec`, `os.system`, `subprocess` or `open(` in `code/`; plain text in a console, no HTML, SQL or shell; the formula uses no IMPORT or URL functions |
| Permissions | what the CLI can touch; who can open the sheet | ok | the CLI reads only its arguments and writes one line; the sheet's General access is Restricted (the default, not changed) |
| Public sharing | the repository and the sheet | ok | the repository holds fictional prices only, no personal data; the sheet is not shared with anyone |
| Secrets | searched `sis-06/` for keys, tokens and passwords; checker C2 | ok | no key, token, password or secret in `code/` or `lowcode/`; no `.env`, no keys |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | checking the source code without running it, looking for dangerous calls and bugs | the read-only AI review (6.1) and my search of `code/` for dangerous calls | no `eval`, `exec`, `os.system`, `subprocess` or `open(` in `code/`; the review gave finding 1, confirmed and fixed |
| DAST | testing the running program from the outside with hostile or broken input | ran `app.py` with `1_2`, `+3`, a 5000-digit number and empty input (6.2, 6.3) | `1_2` and `+3` were accepted before fix 1 and rejected after it; empty input still gives a traceback (finding 2) |
| SCA | checking third-party libraries for known vulnerabilities | listed the imports in `code/`: only `sys` and `re` from Python's standard library, no requirements file | nothing third-party to scan; Google Sheets is a hosted service with no packages of mine |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

The assistant in claude.ai had no access to my computer: it only produced files and scripts, and I
downloaded and ran them myself, so it could not run or change anything on its own. The review chat got
only the pasted code, so it could read nothing else and change nothing. The calculator never sends user
input to a model, so typed values cannot become instructions. In Sheets I did not use Gemini, so cell
text does not reach a model either. The one exposure is the code I paste into a chat: text inside it
could try to instruct the reviewer, which is why I checked every finding myself (6.2).

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 3 | 2 |
| Implementation | 5 | 4 |
| Debugging | 2 | 1 |
| Testing | 3 | 3 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 11/11 | 11/11 | section 5; `python run_cases.py` prints 11/11 PASS; the sheet's Check column shows PASS on every row (`evidence/lowcode-sheet.png`) |
| Customization | any rule, message, exit code and an interactive mode (`code/app.py`) | only what one cell formula can express; no form, no custom screen | `code/app.py`; the formula in 4.2 |
| Maintainability | rules in three small files with named constants; each fix is a small diff (6.3, 6.4) | one long nested formula copied to every row; a change must be re-copied | `code/logic.py`; 4.2, 4.3 |
| Security controls | validation in `code/validate.py`, local only, no network | the formula checks inputs, but anyone with edit access can change it; Google account sharing is the only control | 7.2 |
| Portability / versioning | plain Python files in git, run anywhere with Python 3 | tied to my Google account; `.xlsx` export is a snapshot, history only inside Sheets | `code/`, `lowcode/alatau-trips.xlsx` |
| Cost | free (Python), 13 minutes | free plan, 10 minutes | 8.1, 4.1 |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

Both versions pass 11/11 and both are free, and the sheet was a little faster to build (10 vs 13 minutes).
I keep the code-based version because it could be reviewed line by line, the two confirmed defects were
fixed as small diffs in git and re-tested automatically (6.3, 6.4), and its rules live in named constants,
while the sheet is one long formula that anyone with edit access could change without a trace.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | findings 1, 2, 3, 4, 7 and 8 (6.2) |
| Fixes | finding 1 (only digits 0-9 accepted, 6.3) and finding 4 (one source for the limits and the discount, 6.4), both re-tested 11/11 |
| Remaining limitations | empty input or Ctrl+C gives a traceback (finding 2); `run_cases.py` exits 0 on failure (finding 3); status read from the text (finding 7); no days = 11 case (finding 8); the sheet's formula is not protected |
| Residual security risks | low: a local tool with no network or secrets; the sheet could be edited by anyone I give edit access; the huge-number guard relies on Python 3.11+ (finding 6) |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

No code-based case fails: T1-T11 pass before and after both fixes. Findings 1 and 4 are fixed. The
conditions before real use are findings 2 and 3: handle empty input and Ctrl+C without a traceback, and
make `run_cases.py` exit with a non-zero code when a case fails, then add a days = 11 case (finding 8).

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

Using an AI assistant helped me quickly structure the Alatau Trips fee calculator into clean Python modules (validate.py, logic.py, output.py, and app.py) and generate a comprehensive set of 11 test cases along with the matching Google Sheets formula. It saved time on initial setup and boilerplate code.

However, the independent code review also included several minor or impractical findings for a small CLI tool. For example, adding init.py package structure, type hints, or full unittest/pytest suites is unnecessary overhead for a simple four-file script. Similarly, complaining about missing docstrings on format_result or formatting totals with thousand separators is just a stylistic preference rather than an actual bug.

I verified everything manually by running s6-run1.bat in the terminal to confirm all 11 test cases passed, importing the CSV into Google Sheets with United States locale settings, and checking every formula result across normal, boundary, and invalid inputs.

**Next improvement:** Add explicit nonzero exit codes in run_cases.py when tests fail and handle EOFError safely during interactive input.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | 2026-12-11, Claude in claude.ai |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | build one small feature of my own fictional app twice, in Python and in Google Sheets with the same rules, with 8+ test cases written first and scripts to run it |
| Output I used | the fee rules, the 11 test cases, the Python files in `code/`, the CSV and the Sheets formula |
| Problems I found in it | its `validate.py` accepted `1_2` as 12 and repeated the limits and `10%` as text; found by the review (findings 1 and 4) |
| Changes I made | fixes 1 and 4 (6.3, 6.4); I picked the feature and kept the cases as the common suite |
| Verification sources | `python run_cases.py` 11/11 PASS before and after the fixes; the sheet's Check column PASS on all 12 rows; my own runs in 6.2 |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | 2026-12-11, Claude in claude.ai, a new chat |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | a read-only review of the five files in `code/` for correctness, security, maintainability, testing and failure handling, with file and line, no changes |
| Output I used | findings 1, 2, 3, 4, 7 and 8, which I confirmed myself |
| Problems I found in it | finding 5 is wrong: the modules also run from `sis-06/`; several points are style only (type hints, docstrings, packages) |
| Changes I made | none to its text; I fixed findings 1 and 4 in my code |
| Verification sources | the runs and files listed in 6.2; `git status` after the review |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the checker run is clean |
