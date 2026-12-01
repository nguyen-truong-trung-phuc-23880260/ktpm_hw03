# Chat session: 2026-12-01_project-foundation

| Field | Value |
|---|---|
| Session name | 2026-12-01_project-foundation |
| Started | 2026-12-01 20:31 (UTC+07) |
| Ended | 2026-12-02 00:12 (UTC+07) |
| Model(s) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Interface | Claude app (cloud session linked to the HW03 folder on the desktop) |
| Human | <student name> |
| Phase / task | Setup – project guide (CLAUDE.md), AI workflow, session logging, templates |
| Related IDs | R-01 |
| Files created / changed | `CLAUDE.md` (created, then rewritten); `chat_sessions/README.md`, `chat_sessions/template.md`, this file; `requirements/template.md`; `tests/bugs/template.md`; `tests/test-runs/template.md`; `tests/test-summary/template-traceability-matrix.md`, `template-test-summary-report.md`, `template-ai-audit-report.md` (all created) |

## Session summary
The student asked for a README/CLAUDE.md describing the project rules, scope and outputs. The AI briefly
fetched the SUT home page to list its pages and wrote CLAUDE.md. The student then created their own
folder structure and test-case template and asked the AI to adopt it, add per-session chat logging,
and propose skills/rules from sessions. The AI rewrote CLAUDE.md accordingly and added templates for
every document type.

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| Skill | `hw03-session-log` – create/append the session log per CLAUDE.md §4 | Logging repeats in every session and has a fixed format | Pending |
| Rule | R-01 – Use the student's folder structure and templates; no new top-level folders without asking | Student stated "we will stick to that folder structure" | Added at student's instruction |

---

## Turn 1
**Time:** 2026-12-01 20:31 (UTC+07) · **Model:** Claude Opus 5.5

### Prompt (human, verbatim)
````text
This project is to establish tests for a system under test (SUT)
The target SUT is https://nodejs1.ttbhanh.com/ site, this site have bugs for testing purpose. The build that has bug fixed is https://nodejs1-fixed.ttbhanh.com/
This project is for human to learn about testing

There are certain rules when working in this project:
+ AI-First, Not AI-Only. You must use AI to support the testing process, but you must not delegate the entire task to AI through a single, generic prompt. Break the work down into appropriate steps based on the techniques you have learned, and guide AI through each step.
+ Human Review. All AI-generated outputs must be reviewed, edited, and verified by you. You are fully responsible for the test design, execution results, bug reports, and conclusions presented in your submission.
+ Evidence-Based. All significant conclusions must be supported by specifications, execution results, or verifiable evidence. Do not automatically assume that AI-generated outputs or automated tool results are correct.
+ AI Audit Report. The entire AI usage process must be documented. If AI is not used for any particular part of the work, explicitly state so.
+ Documentation. The analysis, design, execution, and evaluation processes must be documented in a text-based format such as Markdown, along with any necessary artifacts.
+ Quality Over Quantity. Do not prioritize the number of test cases at the expense of quality, especially when test cases are repetitive or add little value. Prioritize coverage, explainability, and traceability.

Output criteria:
+ Run re-test and regression test in fixed build
+ Have Traceability Matrix and Test Summary Report based on test run result

Area for test:
+ Functional
+ GUI
+ Usability
+ Security
+ Performance

Write me a readme or claude.md for this project.
````

### Response (AI, verbatim)
````markdown
I wrote `CLAUDE.md` and saved it to `D:\VB2\KTPM\HW03`. It works as the project README and as the standing instructions an AI assistant follows in this folder.

What it covers:
- **Project overview:** the buggy and fixed builds, the five test areas and the required outputs. It also lists the pages I saw on a quick look at the site: Home, Register, Login and `/articles/1–5`. That list is marked as a guess you need to check in your analysis, not a specification.
- **Your six rules**, written as hard rules.
- **What the AI must do:** work one step at a time and stop for your review, say which technique it used, never invent Pass/Fail results, mark expected results it assumed, and record each use in the AI audit log.
- **An 8-phase workflow:** analysis, plan, design, run on the buggy build, bug reports, re-test and regression on the fixed build, reports, and the AI audit. Each phase has its deliverable files and a point where you review before moving on.
- **Suggested techniques per area,** for example boundary value analysis and decision tables for functional tests, Nielsen's heuristics for usability, OWASP for security, and light load testing for performance.
- **Safe testing limits:** test only the two hosts, use harmless security payloads and keep load small and short.
- **Conventions:** folder structure, ID formats (`REQ-FUN-01`, `TC-SEC-004`, `BUG-007`, `AI-012`), how to name evidence files and the status values.
- **Templates** for test cases, run records, bug reports and AI audit entries.
- **Report outlines** for the Traceability Matrix, the Test Summary Report and the AI Audit Report, plus a done checklist.

Since AI helped draft this file, a good first entry for your AI audit log is this one (`AI-001`), with a note on what you changed after reviewing it.
````

### AI actions
- Listed the HW03 folder (contained only an empty `prompt.txt`)
- Fetched https://nodejs1.ttbhanh.com/ home page to list visible pages (Home, Register, Login, Articles 1–5)
- Created `CLAUDE.md`

### Human review
- **Decision:** Edited *(student replaced the proposed folder structure with their own and created `tests/test-cases/template.md`)*
- **What I checked and how:** Pending
- **What I changed:** Folder structure; test-case ID style (`TC-LOGIN-001`, `FR-LOGIN-01`)

---

## Turn 2
**Time:** 2026-12-02 00:12 (UTC+07) · **Model:** Claude Opus 5.5

### Prompt (human, verbatim)
````text
I create some folder structure, update relevant section in the claude.md, we will stick to that folder structure.
Sometime, after a chat session for some specific task or workflow, we want to save it down as a skill. You should propose me when a session could be distil as a skill. Same thing with rules.

Every chat session need to be log, both human prompt and AI's reponse. I think we could put those log into /chat_sessions folder, the markdown file name is the session name. We should have a template/format for the log first, give me one somewhere.
The chat log need to have these info: model name, date/time, prompt, AI's result/reponse.

Update claude.md. You could produce some more documents/skill/artifact. We're setting up the foundation for AI workflow for this project
````

### Response (AI, verbatim)
````markdown
I switched CLAUDE.md to your folder structure and ID style, and set up session logging and the skill/rule process. Everything is saved in your HW03 folder.

**Changes to CLAUDE.md**
- **Folder structure (§10):** now matches yours, plus the `chat_sessions/` folder. Evidence goes in `tests/test-runs/evidence/`. The traceability matrix, test summary and AI audit report go in `tests/test-summary/`. The test plan is `tests/test-plan.md`.
- **IDs:** follow your test-case template (`FR-LOGIN-01`, `TC-LOGIN-001`). Non-functional ones use the area instead, e.g. `NFR-SEC-02`, `TC-GUI-003`.
- **Session logging (§4):** every session gets `chat_sessions/YYYY-MM-DD_<topic>.md`. The AI creates the file at the start of the session and adds each turn as it goes: model, local date/time, your prompt word for word, and its reply word for word. You fill in the *Human review* part of each turn.
- **Skills and rules (§5–6):** when a task ends, the AI checks whether it was a procedure worth repeating (it proposes a skill) or whether you gave a correction or preference that should always apply (it proposes a rule). Nothing is added without your yes. Approved rules go in a *Learned rules* table and skills in a registry, each with the session it came from. I added R-01, "stick to the student's folder structure", from what you said today.
- The separate AI audit log from the first version is gone. The session logs are now the audit trail, and the AI audit report is built from them.

**New files**
- `chat_sessions/template.md`: the log format
- `chat_sessions/README.md`: index of all sessions
- `chat_sessions/2026-12-01_project-foundation.md`: this session, logged as the first example
- A `template.md` in `requirements/`, `tests/bugs/` and `tests/test-runs/`, and three report templates in `tests/test-summary/`. I didn't change your test-case template.

This session qualifies for a skill: logging happens every session, so I've proposed **hw03-session-log** on the card above. Save it if you agree.

Two things to check: I treated `prompts.md` as your scratchpad for drafting prompts, so tell me if it's meant for something else. And the *Human review* blocks in the session log are marked Pending for you to fill in.
````

### AI actions
- Read the student's folder structure, `CLAUDE.md`, `prompts.md` and `tests/test-cases/template.md`
- Rewrote `CLAUDE.md` (folder structure, ID scheme, session logging §4, skills/rules §5–6, templates table)
- Created `chat_sessions/` (README index, template, this log) and templates in `requirements/`, `tests/bugs/`, `tests/test-runs/`, `tests/test-summary/`; created empty `tests/test-runs/evidence/`
- Proposed skill `hw03-session-log`

### Human review
- **Decision:** Pending
- **What I checked and how:** …
- **What I changed:** …
