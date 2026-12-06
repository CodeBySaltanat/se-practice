# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (web, claude.ai) | Claude Opus 5.5 | the code-based build, with the deck's implementation prompt (Task 3) | `app/src/contract/validation.ts`, `app/src/contract/availability.ts`, `app/src/lib/contractData.ts`, `app/src/components/ContractChecker.tsx`, `app/src/App.tsx`, `app/src/contract.test.ts` |
| none | — | the low-code build: the builder's own AI was not used (Task 4). The formulas of the sheet were drafted by Claude Opus 5.5 (the same chat) as an .xlsx that I imported into Google Sheets and checked | the Google Sheet, exported to `lowcode/` |
| Claude (web, claude.ai), a new chat | Claude Opus 5.5 | the comparison, with the deck's comparison prompt (Part 8) | none — a chat |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes
<!-- Name anything you accepted without reading. -->

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes — the low-code inputs were typed into the sheet, but every result was computed by its formulas

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Claude Opus 5.5 (the same chat as Task 3): it gave me the git commands and the helper scripts, took the screenshots `baseline.png`, `code-desktop.png` and `code-narrow.png` with Playwright from the same code, drafted the tables of §1–§9.1 from my results and timings, and translated my own Russian text for §9.4 and §10 into English.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes — written to `evidence/*.txt` by the commands themselves and copied by a script

**Anything I accepted from the AI without fully understanding it:**
none
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed:
Date: 2026-12-06
