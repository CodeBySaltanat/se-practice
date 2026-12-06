# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (web, claude.ai) | Claude Sonnet 5.5 | read-only risk review (Task 4) | none — "do not modify files"; it only read its own copy of the project zip |
| Claude (web, claude.ai) | Claude Opus 5.5 | drafted `AGENTS.md` and the Strategy change (Tasks 2–3); proposed the R1/R2 tests and fixes (Task 7); gave the commands | `project/AGENTS.md`, `project/src/booking.ts`, `project/src/lib/timeUtils.ts`, `project/src/booking.test.ts`, `project/src/timeUtils.test.ts` — only after I reviewed each diff |
| Claude (web, claude.ai) | Claude Opus 5.5 | translated my own Russian text (weaknesses, criteria, pattern decision, labels, scores, decisions, reflection) into English, filled the report tables, wrote the helper script that pastes the real run outputs into report.md | `report.md`, `AI_USAGE.md`, `submission.yml` (translation and formatting; the judgements are mine) |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I pasted it — Claude on the web does not read the repository; the file was in the helper chat (which drafted it) when the R1/R2 patches were proposed. The review chat never saw it (the review ran on the baseline).
<!-- Say which. The brief asks you to disclose a pasted file. -->

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes — written by me in Russian and translated into English by the assistant, as the instructor allowed.

**Every output in report.md was pasted from a real run, unedited:** yes — the runs of Task 7 were written to `evidence/*.txt` by the commands themselves and copied into report.md by a script, unchanged.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
none
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed:
Date: 2026-12-06
