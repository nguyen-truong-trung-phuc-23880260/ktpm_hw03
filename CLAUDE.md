# HW03 – Software Testing Project (AI-assisted)

> This file is the working guide for this project. It serves both as the **README** for human readers
> and as **CLAUDE.md**, the standing instructions an AI assistant must follow when helping here.
> Sections marked 🤖 are mandatory AI behaviour.

---

## 1. Project overview

| Item | Value |
|---|---|
| Purpose | Learn software testing by designing, executing and reporting tests on a web system |
| System Under Test (SUT) – buggy build | https://nodejs1.ttbhanh.com/ |
| Fixed build (for re-test & regression) | https://nodejs1-fixed.ttbhanh.com/ |
| Test areas | Functional · GUI · Usability · Security · Performance |
| Required outputs | Test execution on both builds, bug reports, **Traceability Matrix**, **Test Summary Report**, **AI Audit Report** |

The buggy build contains **intentionally planted defects**. The fixed build should resolve them.
Our job is to find the defects on the buggy build, then confirm fixes (re-test) and check that
nothing else broke (regression) on the fixed build.

### Initial feature inventory (to be confirmed during analysis)
From a first look, the site is a small Node.js website ("NodeJS Website") for a design/UX company:

- Home page (`/`) with top menu: Home, Register, Login; logo links to Home
- Registration (`/register`)
- Login (`/login`)
- Article pages (`/articles/1` … `/articles/5`)

⚠️ This list is a starting hypothesis, **not** a specification. The analysis phase must verify it by
exploring the site manually and record every page, form, field, message and behaviour actually
observed (including what appears after logging in) in `requirements/feature-inventory.md`.

---

## 2. Project rules (non-negotiable)

1. **AI-First, Not AI-Only.** AI supports every phase, but work is broken into small, technique-driven
   steps. Never generate the whole deliverable from one generic prompt.
2. **Human Review.** Every AI output is reviewed, edited and verified by the student. The student owns
   the test design, execution results, bug reports and conclusions.
3. **Evidence-Based.** Every significant conclusion cites a spec/observed behaviour, an execution
   result, or verifiable evidence (screenshot, HTTP response, log, tool report). AI or tool output is
   never assumed correct.
4. **AI Audit Report.** All AI use is logged (see §4). If a part was done without AI, say so explicitly.
5. **Documentation.** Analysis, design, execution and evaluation are documented in Markdown with
   supporting artifacts.
6. **Quality over Quantity.** Prefer fewer, well-justified, non-redundant test cases. Prioritise
   coverage, explainability and traceability.

---

## 3. 🤖 Instructions for the AI assistant

When working in this project, the AI must:

- **Log the session** (§4). This is the first action of every session and continues every turn.
- **Work one step at a time.** Do only the step the student asks for (e.g. "derive equivalence
  classes for the Register form"), then stop for review. Do not jump ahead to later phases.
- **Name the technique** used for every design output (EP, BVA, decision table, state transition,
  error guessing, checklist/heuristic, OWASP category, etc.) and explain *why* it fits.
- **Never invent results.** Do not mark a test Pass/Fail, claim a bug exists, or state a metric
  unless it was actually executed and evidence is attached. Unverified items are labelled
  `PROPOSED` / `NOT EXECUTED`.
- **Separate observation from assumption.** Since there is no formal spec, mark expected results
  derived from common conventions as `Assumed expectation` and say what they are based on.
- **Use the existing templates** (`template.md` in each folder) and the folder structure in §7.
  Do not create new top-level folders without asking.
- **Stay within the two target hosts** listed in §1. Security and performance testing must be
  non-destructive and low-volume (see §9).
- **Keep IDs consistent** (§7) so that traceability holds across all documents.
- **Propose skills and rules** when a session qualifies (§5).
- **Follow the Learned rules** in §6; they have the same weight as this section.
- **Check for a worktree.** If the current branch is `session/<name>` (not `main`), this is a parallel
  session: follow §12 and the `hw03-parallel-worktree` skill.
- Write in clear English Markdown; keep tables readable.

---

## 4. 🤖 Chat session logging

Every chat session that touches this project is logged in `chat_sessions/`, so the AI Audit Report
can be built from real records.

| Item | Rule |
|---|---|
| Location | `chat_sessions/<session-name>.md` |
| Session name | `YYYY-MM-DD_<short-kebab-topic>` (start date, local time UTC+07), e.g. `2026-12-03_register-ep-bva`. The file name **is** the session name. |
| Format | `chat_sessions/template.md` |
| Index | Add one row per session to `chat_sessions/README.md` |
| Required per turn | model name, date/time, human prompt (verbatim), AI response (verbatim) |

How the AI logs:

1. **At the start of a session** – create the log file from the template (header filled, no turns yet)
   and add a row to the index. If the topic isn't clear yet, use a provisional name and rename the
   file once it is (update the index too).
2. **Every turn** – append a `## Turn n` block: time, model, prompt verbatim, response verbatim, a
   short list of actions taken (tools used, files created/changed). Append after each turn rather
   than at the end, so nothing is lost if the session stops abruptly.
   - Prompts and responses go inside ```` ````text ```` / ```` ````markdown ```` fences (four backticks) so
     their own Markdown doesn't break the log.
   - The logged response must be exactly the reply the human received. If the reply is finalised
     after the log was written, update the log to match.
   - Tool output is summarised, not pasted (screenshots/evidence are referenced by file name).
3. **At the end of a task/session** – fill in the session summary, files changed, related IDs, and
   the skill/rule candidates (§5).
4. **Human review** – the student fills the *Human review* block of each turn (Accepted / Edited /
   Rejected + what was checked). The AI leaves it as `Pending`.

In a parallel session (git worktree, §12) the index row is added on `main` when the worktree is created
and finalised when it is merged; the worktree session itself only writes its own log file.

If a session happens somewhere the AI cannot write files (e.g. a plain chat with no folder access),
the student copies the conversation into a log file using the same template and notes
`Logged manually` in the header.

---

## 5. 🤖 Proposing skills and rules

At the end of each task or workflow (and whenever the student asks), the AI checks the session:

| Propose a… | When | How it is saved after approval |
|---|---|---|
| **Skill** | The session followed a multi-step procedure that is likely to repeat (e.g. "derive EP/BVA test cases for a form", "write a bug report from a failed run", "re-test a bug on the fixed build"), and the steps were refined by the student's feedback | Always saved **in this project**: written to `.claude/skills/<skill-name>/SKILL.md` after approval, in Claude Code and in the Claude app alike (in the app the skill-proposal card may also be shown, but the project file is the source of truth). Add a row to the Skill registry below. |
| **Rule** | The student corrected the AI, stated a preference, or a mistake happened that should never repeat (e.g. "always attach a screenshot for GUI fails") | Added to §6 *Learned rules* in this file, with an ID, the rule text, and the source session |

Guidelines:
- Propose, never add silently. Give the name, a one-line purpose, and why this session qualifies.
- Don't propose one-off tasks or something already covered by an existing skill/rule; suggest an
  update to the existing one instead.
- Skill names are prefixed `hw03-` and must respect §2 (a skill guides a step; it never does a whole
  phase in one go and never skips human review).
- Record every proposal and the student's decision in the session log (*Skill / rule candidates*).

### Skill registry
| Skill | Purpose | Location | Source session | Status |
|---|---|---|---|---|
| hw03-session-log | Create/append the chat session log in `chat_sessions/` per §4 | `.claude/skills/hw03-session-log/SKILL.md` | 2026-12-01_project-foundation | Saved in project (2026-12-02) |
| hw03-automate-test-area | For ONE student-chosen test area: write Playwright scripts, run them on a chosen build, draft bug reports | `.claude/skills/hw03-automate-test-area/SKILL.md` | 2026-12-02_run-functional-buggy | Saved in project, awaiting student review (2026-12-02) |
| hw03-test-case-writer | For ONE student-chosen requirement area: check its requirements file has no `Assumed expectation` rows, then write test cases into `tests/test-cases/<area>/` | `.claude/skills/hw03-test-case-writer/SKILL.md` | 2026-12-02_functional-test-cases | Saved in project (2026-12-02) |
| hw03-parallel-worktree | Start, work in, and merge back a parallel chat session in its own git worktree (§12) | `.claude/skills/hw03-parallel-worktree/SKILL.md` | 2026-12-02_parallel-worktrees | Saved in project, awaiting student review (2026-12-02) |

### Agent registry
Project agents (`.claude/agents/<name>.md`) chain several skills, but stay **gated**: they stop after
each step and wait for the student (§2, §7). The main chat relays each gate report to the student
unchanged and sends their reply back to the agent word for word, so the agent can log both (§4).

| Agent | Purpose | Required inputs (from the student) | Location | Source session | Status |
|---|---|---|---|---|---|
| hw03-area-pipeline | For ONE area: own worktree → test cases → scripts → run on ONE build → draft bugs → merge to `main`, with a gate after every stage | `area`, `build` (`buggy`/`fixed`), `session` name | `.claude/agents/hw03-area-pipeline.md` | 2026-12-02_area-pipeline-agent | Saved in project, awaiting student review (2026-12-02) |

---

## 6. 🤖 Learned rules

Rules added from sessions. Format: `R-nn` · rule · source session · date added.

| ID | Rule | Source session | Added |
|---|---|---|---|
| R-01 | Use the student's folder structure and templates (§7); don't create new top-level folders without asking. | 2026-12-01_project-foundation | 2026-12-02 |
| R-02 | Do not write to the shared SUT hosts (e.g. post or delete comments) during analysis or any other step without the student's explicit go-ahead; read-only observation is the default. | 2026-12-02_requirements-analysis-buggy-build | 2026-12-02 |
| R-03 | Before filing a bug from an automated failure, check that the script's selectors match the buggy build's markup; list script problems separately from defects. | 2026-12-02_run-functional-buggy | 2026-12-02 |
| R-04 | In Claude Code, invoke the `hw03-session-log` skill with the Skill tool as the first action of every session (reading the file is not enough) and create the session log before any other work, including read-only analysis turns. | 2026-12-02_area-pipeline-agent | 2026-12-02 |
| R-05 | After any run that writes to the SUT, read the data back, confirm that no `[HW03-<TC-ID>]` data is left, delete leftovers by id (own data only) and report them at the gate. | 2026-12-02_gui-pipeline-buggy | 2026-12-03 |
| R-06 | A run or test listing of one area must not overwrite another area's tracked evidence: non-functional areas write `results-<build>-<area>.json` and `playwright-report-<build>-<area>`, and tests are listed with `--reporter=list` only. | 2026-12-02_usability-pipeline-buggy | 2026-12-02 |

---

## 7. Workflow (phases & deliverables)

| # | Phase | Main activities | Deliverable(s) | Human gate |
|---|---|---|---|---|
| 1 | Test analysis | Explore the SUT, build feature inventory, derive requirements / test conditions, identify risks, define scope & out-of-scope | `requirements/feature-inventory.md`, `requirements/<module>.md` | Student confirms every requirement against the live site |
| 2 | Test planning | Strategy per test area, techniques, tools, environment, entry/exit criteria | `tests/test-plan.md` | Student approves plan |
| 3 | Test design | Apply techniques per area; write test cases (one file each); remove duplicates | `tests/test-cases/TC-*.md` | Student reviews each technique output before test cases are written |
| 4 | Execution – buggy build | Run test cases on `nodejs1`, record actual results + evidence | `tests/test-runs/buggy-build/RUN-01-buggy.md`, `tests/test-runs/buggy-build/evidence/` | Student executes (or verifies any automated run) |
| 5 | Defect reporting | Write a bug report for every failure | `tests/bugs/BUG-*.md` | Student reproduces each bug before filing |
| 6 | Re-test & regression – fixed build | Re-test every bug on `nodejs1-fixed`; re-run the regression set | `tests/test-runs/fixed-build/RUN-02-fixed.md`, `tests/test-runs/fixed-build/evidence/` | Student confirms each Fixed / Not Fixed verdict |
| 7 | Evaluation & reporting | Traceability matrix, metrics, summary & conclusions | `tests/test-summary/traceability-matrix.md`, `tests/test-summary/test-summary-report.md` | Student writes / signs off conclusions |
| 8 | AI audit | Build the audit report from `chat_sessions/` | `tests/test-summary/ai-audit-report.md` | Student |

Automation and load-test scripts (if any) live in `tests/test-scripts/`.

---

## 8. Test areas & suggested techniques

| Area | Focus | Techniques / references |
|---|---|---|
| **Functional** | Register, Login, Logout, navigation, article pages, session handling, error messages | Equivalence Partitioning, Boundary Value Analysis, Decision Table, State Transition (logged-out ↔ logged-in), Use-case testing, Error guessing |
| **GUI** | Layout, alignment, text/spelling, images, links, consistency, responsive behaviour, browser compatibility | GUI checklist, cross-browser (Chrome/Edge/Firefox), viewport sizes (mobile/tablet/desktop) |
| **Usability** | Learnability, feedback, error prevention & recovery, clarity of messages, accessibility basics | Nielsen's 10 heuristics, task-based walkthrough, basic WCAG checks (labels, contrast, keyboard) — e.g. Lighthouse / axe |
| **Security** | Authentication, input validation, session/cookie handling, data exposure, error leakage, headers | OWASP Top 10 / WSTG: injection probes (SQLi/XSS), broken auth (weak passwords, brute-force protection, user enumeration), session management, sensitive data in URL/response, security headers, HTTPS |
| **Performance** | Page response time, behaviour under light concurrent load | DevTools / Lighthouse timings, small-scale load test (k6 / JMeter / Artillery), buggy vs. fixed comparison |

Each area must state **what is out of scope** and why (e.g. no stress test to failure on a shared server).

---

## 9. Safe & ethical testing rules

- Only test `nodejs1.ttbhanh.com` and `nodejs1-fixed.ttbhanh.com`. No other hosts, no infrastructure scanning.
- Security tests are **probes for learning**, not attacks: harmless payloads (e.g. `<script>alert(1)</script>`, `' OR '1'='1`), no data destruction, no access to other users' real data.
- Performance tests stay **low volume and short** (≤ 20 virtual users, ≤ 1–2 minutes); stop immediately if errors spike. No DoS-style tests.
- Use dedicated test accounts with dummy data (e.g. `hw03_tester01@example.com`). Never use real personal passwords.

---

## 10. Conventions

### Folder structure (fixed — stick to this)
```
HW03/
├── CLAUDE.md                     # this file (README + AI instructions)
├── prompts.md                    # human scratchpad for drafting prompts
├── .claude/skills/               # project skills, one folder per skill (§5)
├── .claude/agents/               # project agents, one file per agent (§5 Agent registry)
├── chat_sessions/                # one log per chat session (§4)
│   ├── README.md                 # session index + active worktrees (§12)
│   ├── template.md
│   └── YYYY-MM-DD_<topic>.md
├── requirements/
│   ├── template.md
│   ├── feature-inventory.md      # what was actually observed on the site
│   └── <module>.md               # requirements / test conditions per module or area
└── tests/
    ├── test-plan.md
    ├── test-cases/               # one file per test case: TC-<MODULE>-nnn.md (template.md)
    ├── test-runs/                # template.md; one folder per build, kept separate
    │   ├── buggy-build/          # RUN-01-buggy.md + evidence/ (screenshots, HAR files, results JSON, tool reports)
    │   └── fixed-build/          # RUN-02-fixed.md + evidence/ (re-test & regression)
    ├── test-scripts/             # automation / load-test scripts
    ├── bugs/                     # one file per bug: BUG-nnn.md (template.md)
    └── test-summary/             # traceability-matrix.md, test-summary-report.md, ai-audit-report.md (+ templates)
```

### ID scheme
| Item | Format | Example |
|---|---|---|
| Functional requirement | `FR-<MODULE>-nn` | `FR-LOGIN-01` |
| Non-functional requirement | `NFR-<AREA>-nn` | `NFR-SEC-02` |
| Test case | `TC-<MODULE or AREA>-nnn` | `TC-LOGIN-001`, `TC-GUI-003` |
| Bug | `BUG-nnn` | `BUG-007` |
| Test run | `RUN-nn-<build>` | `RUN-02-fixed` |
| Chat session | `YYYY-MM-DD_<topic>` | `2026-12-03_register-ep-bva` |
| Learned rule | `R-nn` | `R-03` |
| Evidence file (stored in `tests/test-runs/<build>-build/evidence/`) | `<ID>_<build>_<short>.<ext>` | `TC-LOGIN-005_buggy_error-msg.png` |

- `<MODULE>` (confirm in analysis): `HOME`, `NAV`, `REGISTER`, `LOGIN`, `LOGOUT`, `ARTICLE`
- `<AREA>` for non-functional: `GUI`, `USA` (usability), `SEC`, `PERF`
- `<build>`: `buggy`, `fixed`

### Status values
- Test result: `Pass` · `Fail` · `Blocked` · `Not Run`
- Bug status: `New` → `Fixed (verified)` / `Not Fixed` / `Cannot Reproduce` (after re-test)
- Severity: `Critical` · `High` · `Medium` · `Low`; Priority: `P1`–`P4`
- Test case files show the **latest** status; per-run detail lives in `tests/test-runs/`.

### Templates
| Document | Template |
|---|---|
| Chat session log | `chat_sessions/template.md` |
| Requirements | `requirements/template.md` |
| Test case | `tests/test-cases/template.md` |
| Test run | `tests/test-runs/template.md` |
| Bug report | `tests/bugs/template.md` |
| Traceability matrix | `tests/test-summary/template-traceability-matrix.md` |
| Test summary report | `tests/test-summary/template-test-summary-report.md` |
| AI audit report | `tests/test-summary/template-ai-audit-report.md` |

---

Parallel-session worktrees live **outside** the repo, in the sibling folder `../HW03-wt/<session-name>/`
(§12), so they never add a top-level folder here.

---

## 11. Definition of Done

- [ ] Every requirement has at least one test case; no redundant test cases
- [ ] All test cases executed on the buggy build with evidence
- [ ] Every failure has a reproducible bug report
- [ ] Every bug re-tested on the fixed build; regression set re-run
- [ ] Traceability Matrix and Test Summary Report reflect actual run results
- [ ] Every chat session logged; every turn has a human review entry
- [ ] AI Audit Report complete and built from `chat_sessions/`

---

## 12. 🤖 Parallel sessions (git worktrees)

Several chat sessions may run at the same time, each in its own **git worktree**: a separate folder
`D:\VB2\KTPM\HW03-wt\<session-name>` checked out on branch `session/<session-name>`, merged back
into `main` when the session ends. Full procedure: skill `hw03-parallel-worktree`.

| Rule | Why |
|---|---|
| Use a worktree only when two or more sessions **write** at the same time; otherwise work in the main checkout. | Keeps the normal flow simple. |
| Each parallel session owns **one disjoint area** (test area or module), recorded in `chat_sessions/README.md` → *Active worktrees* before the worktree is created. | Prevents two sessions editing the same files. |
| Each parallel session gets a **reserved BUG-nnn block** (20 IDs) in the same table; `R-nn` is never assigned in a worktree (`R-??` until merge). | Keeps IDs unique (§10) across branches. |
| In a worktree, **don't edit** `CLAUDE.md` or the session table in `chat_sessions/README.md`; record proposals in the session log. They are written on `main` at merge. | These are the files every session touches; editing them only on `main` avoids merge conflicts. |
| Shared run files (`RUN-nn-<build>.md`) are written per area section only. | Lets git merge them cleanly. |
| §9 load limits apply to **all running sessions together**; performance tests run only when no other session is testing the same host. | Parallel chats multiply load on the shared SUT. |
| Phase 7 and 8 deliverables are produced on `main` after all worktrees are merged. | They summarise everything. |
| Merging, removing worktrees and deleting branches is done only with the student's go-ahead; human gates (§7) still apply in every session. | §2 Human Review. |
