# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new | free plan, model not displayed | first version (Task 4), Exchange 2 | all of `site/` in commit 75e20d8 (committed unchanged) |
| Claude (claude.ai), a separate new chat | Claude Opus 5.5 | agentic review (Task 7), Exchange 6, read-only | none |
| Bolt.new, then Claude (claude.ai) | as above; Claude Opus 5.5 | translations (Task 5): Bolt wrote the first Kazakh and Russian texts, Claude the later keys; I reviewed every language myself | `site/i18n/kk.js`, `ru.js`, `en.js` |
| Claude (claude.ai), the main chat | Claude Opus 5.5 | planning (Exchange 1), refactoring and clean-up (3), debugging (4), testing with Playwright, axe-core and the W3C checker (5), the fixes after the review, `site/README.md` and `site/AGENTS.md`, the wireframes and PlantUML diagrams from the plan, the helper scripts and git commands, filling the report tables from my answers and translating my Russian notes and evaluations into English | `site/` after 75e20d8, `design/`, `evidence/*.txt`, `evidence/playwright-tests.cjs`, `report.md`, `ai-evidence.md` |

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes — Bolt.new free plan and InfinityFree free hosting; my existing Claude plan was used as the assistant, nothing was bought for this TSIS

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes

**No student ID, home address, phone number, grades or documents are published:** yes

**I have permission for every photo or detail about another person on the site:** yes — the summit photos were taken by a friend on my phone with the friend's agreement; the photo with Maksut Zhumayev is not published

**I reviewed every translation myself; automated translation only assisted:** yes

**Every important finding of the agentic review was verified by me before I acted on it:** yes

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** yes — the assistant drafted the requirement and design proposals (Exchange 1), which I reviewed and changed; I wrote my decisions in Russian and the assistant translated them; the reflection in section 10 I wrote myself in English, without the assistant

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes — only three-backtick fences inside responses were replaced by ~~~ so the file's own blocks stay intact, and Bolt's generated code is referenced by its commit

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
none
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->

Signed: Sultanakhmet Saltanat
Date: 2026-12-11
