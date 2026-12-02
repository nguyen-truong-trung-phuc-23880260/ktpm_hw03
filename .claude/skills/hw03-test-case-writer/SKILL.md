---
name: hw03-test-case-writer
description: HW03 project: write test cases for ONE requirement area (e.g. functional, gui, security) from its requirements file, after checking it has no unresolved 'Assumed expectation' rows.
---

# HW03 test case writer

Writes the test cases for **one area per run** from `requirements/<area>.md`. Follows `CLAUDE.md` (rules §2/§3, IDs §10, safe-testing §9, learned rules §6). Read `CLAUDE.md` and `tests/test-cases/template.md` first, in case the student changed them. This skill covers the Test design step only: never execute tests, never mark Pass/Fail, never move on to test runs or bug reports.

## Input
The area to cover, given by the student: `functional`, `gui`, `usability`, `security` or `performance`. Map it to `requirements/<area>.md`.
- If no area is given, or several are given, ask which single one to do now. Do not start the others.
- If `requirements/<area>.md` does not exist, stop and tell the student.

## Step 0 – Gate: no unresolved assumptions (do this before writing anything)
1. Open `requirements/<area>.md` and look at the requirement tables, in the **Source** column of each row.
2. A row is unresolved if its Source starts with `Assumed expectation` (any capitalisation). Ignore the legend/header line that merely explains the label (e.g. `**Source values:** ... Assumed expectation – <basis>`) and any text in the notes.
3. If there is at least one unresolved row: **stop. Write no test case and create no folder or file.** Reply with the list of those requirement IDs and their text, and tell the student to resolve each one first: change the Source to `Student Confirmed – <how checked>` or `Student-defined – <reason>` (rewriting the requirement if needed), or drop the row with a note. Then offer to re-run once they are done. Do not edit the requirement file yourself and do not resolve the assumptions on the student's behalf.
4. If there are none, say so in one line and continue. `⚠ Fixed build deviates` notes are observations, not assumptions; they do not block.

## Step 1 – Read and plan
1. Read the whole requirements file and `requirements/feature-inventory.md` for facts (URLs, fields, limits, observed values).
2. Group the requirements into test cases. **Sizing rule (student's rule):** a case is neither too small nor too big.
   - Too small: one case per requirement or per input value. This makes many cases and slow runs.
   - Too big: many unrelated checks in one case, so a failure is unclear.
   - Target: one user goal, one screen or flow, one main technique per case. Merge requirements that share the same page, setup and technique; split when the trigger, test data or technique changes, or when the case needs a write to the SUT.
3. Pick the technique per case and say why it fits. Techniques come from `CLAUDE.md` §8 for the area (EP, BVA, decision table, state transition, use-case, error guessing, checklist/heuristic, OWASP/WSTG category, ...).
4. Every requirement ID in the file must be covered by at least one case, with no redundant cases.

## Step 2 – Write the files
- Folder: `tests/test-cases/<area>/`. Create it if missing (this is a subfolder, not a new top-level folder).
- One file per case: `TC-<MODULE or AREA>-nnn.md`, IDs per `CLAUDE.md` §10 (`TC-LOGIN-001`, `TC-GUI-003`, `TC-SEC-002`, ...). Number per module starting at 001. Do not overwrite existing files without asking.
- Follow the template sections in order, exactly:
  `# <ID>: <title>` · `## Requirement ID` · `## Module / Test type / Technique` · `## Preconditions` · `## Test data` · `## Test steps` · `## Expected result` · `## Status / Related bugs`.
  - Requirement ID: all FR-/NFR- IDs the case covers.
  - Module / Test type / Technique: `<Module> / <Area> / <Technique and why>`.
  - Test data: a table with a `Field | Value` header row so it renders.
  - Steps: numbered, concrete, with real URLs/values from the inventory. State what to observe or record.
  - Expected result: derived from the requirement (not from what a build happens to do). Each case runs on both builds, so say so in Preconditions and use `<base>` for the build URL (`https://nodejs1.ttbhanh.com` buggy, `https://nodejs1-fixed.ttbhanh.com` fixed).
  - Status / Related bugs: always `Not Run / None`.
- Add under the title: `> Draft by AI (session <session-name>) – needs review. Nothing has been executed.`
- If the analysis noted a deviation, or if a number or behaviour in the expected result rests on an assumption, add one `> Note:` line saying so. Do not state that a case passes or fails.
- **Writes to the shared SUT** (posting/deleting data, load, destructive probes): state in Preconditions that the case needs the student's explicit go-ahead (rule R-02), use a test label prefix such as `[HW03-<TC-ID>]` on any data created, and delete only data the project created.
- Safe testing (`CLAUDE.md` §9): only the two SUT hosts, harmless payloads, dummy accounts, performance cases <= 20 virtual users and <= 1-2 minutes.
- Do not invent facts about the site. If something needed is not in the requirements or inventory, put it in Preconditions as a thing to verify, or ask the student.

## Step 3 – Verify and report
1. Check coverage with a script: every requirement ID (`FR-`/`NFR-`) in `requirements/<area>.md` appears in at least one case; list missing and unknown IDs; fix them.
2. Check each file has all template sections and the `Not Run / None` status.
3. Reply briefly: number of cases vs. requirements, a table `module -> cases -> requirements covered`, the technique used, which cases write to the SUT, which expectations carry an assumption or a known deviation, and that the cases are drafts for the student's review. State that nothing was executed.
4. Stop. Do not start another area or the next phase.

## Session logging
Log the session per `CLAUDE.md` §4 (use the `hw03-session-log` skill): create or append `chat_sessions/<YYYY-MM-DD>_<topic>.md` and the index row; Human review stays `Pending`. Record any skill/rule candidate and the student's decision.

## Don'ts
- Don't write test cases when Step 0 finds unresolved assumptions.
- Don't cover more than one area per run.
- Don't execute tests, send requests to the SUT, or set Pass/Fail/bug status.
- Don't create new top-level folders or change the template or the requirement files without asking.
