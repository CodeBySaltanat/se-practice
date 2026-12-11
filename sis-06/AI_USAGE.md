# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude (claude.ai) | claude-opus-5-5, Pro plan | code-based implementation (Task 2), the test cases, the CSV and the Sheets formula | `code/*.py`, `code/README.md` |
| Claude (claude.ai), a new chat | claude-opus-5-5, Pro plan | read-only code review (Task 5) | none — "do not modify files" |
| Claude (claude.ai) | claude-opus-5-5, Pro plan | drafts of report sections 1-9 and 11, the two fixes, the run scripts | `report.md`, `submission.yml`, `AI_USAGE.md`, `code/validate.py`, `code/output.py`, `code/app.py` |

**The low-code platform's built-in AI:** not used
<!-- Say what it generated, and what you changed afterwards. -->

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes (the runs are done by my script on my computer, outputs in 6.2)

**The eight test cases in report.md §5 were written before I built either version:** yes (commit 76ef29f, before the code commit f2fcf69)

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes / no

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
