# Chat session: 2026-12-02_functional-test-cases

| Field | Value |
|---|---|
| Session name | 2026-12-02_functional-test-cases |
| Started | 2026-12-02 01:05 (UTC+07) |
| Ended | 2026-12-02 17:35 (UTC+07) |
| Model(s) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Interface | Claude app (Claude Code harness, device folder) |
| Human | *(student to fill)* |
| Phase / task | 3. Test design – functional test cases from `requirements/functional.md` |
| Related IDs | FR-HOME-01…04, FR-NAV-01…04, FR-ARTICLE-01…06, FR-COMMENT-01…15, FR-REGISTER-01/02, FR-LOGIN-01/02, FR-LOGOUT-01, FR-ERR-01…03; TC-HOME-001/002, TC-NAV-001…003, TC-ARTICLE-001…003, TC-COMMENT-001…009, TC-REGISTER-001, TC-LOGIN-001, TC-LOGOUT-001, TC-ERR-001 |
| Files created / changed | `tests/test-cases/functional/TC-*.md` (21 files, created); `chat_sessions/README.md` (row added); `.claude/skills/hw03-test-case-writer/SKILL.md` (created); `CLAUDE.md` (skill registry row added) |

## Session summary
The student asked for functional test cases covering all requirements in `requirements/functional.md`, using the template, neither too small nor too big, in `tests/test-cases/functional/`. The AI produced 21 test cases covering all 37 FR-IDs (checked by script). Nothing was executed; cases that write to the SUT need the student's go-ahead (R-02).

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| Skill | `hw03-test-case-writer` – write test cases for one requirement area, after checking the requirement file has no `Assumed expectation` rows | Student asked for it in Turn 2; built from the Turn 1 procedure (technique per case, sizing rule, coverage check, R-02 flag) | Approved (Turn 3) |

---

## Turn 1
**Time:** 2026-12-02 01:05 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
Base on requirements\functional.md, write test cases to cover all the requirement. Test case should follow the template: "tests\test-cases\template.md"
The test case should not be too small, that would cause lots of test cases and it will take time to run test cases.
But test case also should not too big that it test too many thing at a time, losing its focus.
All functional test cases should be in tests\test-cases\functional\ folder
````

### Response (AI, verbatim)
````markdown
I wrote 21 test cases for the 37 functional requirements, in `tests/test-cases/functional/`. A script check confirmed every FR-ID appears in at least one test case. Nothing has been executed, so every case is `Not Run` and marked as an AI draft for your review.

I sized each case as one user goal on one screen or flow: a test case is split off when its trigger, data or technique changes. Related checks that use the same page or setup share one case.

| Module | Test cases | Requirements covered |
|---|---|---|
| HOME | 001 cards + links · 002 plain-text summaries + images | FR-HOME-01…04 |
| NAV | 001 navbar/footer on all page types · 002 active highlight · 003 responsive toggle | FR-NAV-01…04 |
| ARTICLE | 001 content + titles · 002 well-formed text + brand name · 003 invalid ids | FR-ARTICLE-01…06 |
| COMMENT | 001 post valid · 002 empty/whitespace · 003 length BVA + wrapping · 004 special characters · 005 delete confirm · 006 delete authorisation · 007 list/order/paging · 008 `page` parameter · 009 GET on comment routes | FR-COMMENT-01…15 |
| REGISTER / LOGIN / LOGOUT | 001 each | FR-REGISTER-01/02, FR-LOGIN-01/02, FR-LOGOUT-01 |
| ERR | 001 unknown routes, no leakage, consistent wording | FR-ERR-01…03 |

Each case names its technique (EP, BVA, decision table, state transition, use-case, checklist, error guessing).

Points to review:
- **Writes to the shared site.** COMMENT-001 to -005 post or delete comments. Under R-02 they need your go-ahead before you run them. Every test comment is prefixed `[HW03-TC-COMMENT-nnn]`, and the delete case may only delete your own test comments.
- **Cases likely to fail.** HOME-002, ARTICLE-002/003, COMMENT-006/008 and ERR-001 cover points where the analysis saw the fixed build deviate. I wrote their expected results from the requirement, so they may fail on both builds.
- **Assumed expectations.** A few cases rest on assumptions, and I flagged them in the case's note: the mobile breakpoint, whitespace-only comments, GET `/comments` returning 404 or 405, and the 256-character behaviour.
- **Template.** I kept the template's sections, and added a "Field | Value" header row so the test data table renders. I also added an AI-draft line under each title, as CLAUDE.md requires.

I logged this session in `chat_sessions/2026-12-02_functional-test-cases.md` and added it to the index. I have no skill or rule to propose yet.
````

### AI actions
- Tools used: loaded the `hw03-session-log` skill; device shell to read `CLAUDE.md`-referenced files (`requirements/functional.md`, `tests/test-cases/template.md`, `feature-inventory.md`, chat session files) and to generate the files; a script check of FR-ID coverage (37/37, none missing).
- Files created: `tests/test-cases/functional/` with 21 `TC-*.md` files; this session log. Changed: `chat_sessions/README.md` (row added).
- No requests were sent to the SUT; no data written.

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 2
**Time:** 2026-12-02 17:29 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
with this session history, write me a test cases writing skill. 
the input of if is a requirement in an area. it should only take care of 1 area at a time
before actually do writing test, check for the requirement file that it has no "Assumed expectation"
````

### Response (AI, verbatim)
````markdown
I drafted the skill `hw03-test-case-writer`; the proposal card is above, and nothing is saved until you approve it there.

How it works:
- **One area per run.** You give it one area (`functional`, `gui`, `usability`, `security` or `performance`), and it reads only `requirements/<area>.md`. If you name none or several, it asks which one to do first.
- **Gate before writing.** It looks at the Source column of each requirement row. If any row still starts with `Assumed expectation`, it stops, writes no test cases and lists those IDs. You then change each one to `Student Confirmed – <how checked>` or `Student-defined – <reason>`, or drop it, and run the skill again. It never edits the requirements file or resolves the assumptions for you.
- **Gate scope.** It ignores the legend line at the top of the requirement files, which only explains the label. `⚠ Fixed build deviates` notes don't block it, because they are observations. I checked `requirements/functional.md`: there is no unresolved row, so it would pass the gate.
- **Writing.** It applies the sizing rule from this session (one user goal, one flow and one technique per case; related checks that share a page and setup are merged), and each case names its technique. Files go in `tests/test-cases/<area>/`, one per case, following the template sections. Cases that write to the shared site carry the R-02 warning.
- **Checks and stop.** It runs a script that checks every requirement ID is covered. It reports briefly, then stops without executing anything or starting the next area. It also logs the session.

If you approve it, I'll add a row for it to the Skill registry in `CLAUDE.md` §5. I haven't edited that file yet. This turn is logged in `chat_sessions/2026-12-02_functional-test-cases.md`.
````

### AI actions
- Tools used: skill proposal card (`propose_skills`) for `hw03-test-case-writer`; device shell to check `requirements/functional.md` for `Assumed expectation` (only the legend line matches; no unresolved row) and to append this turn.
- Files changed: this session log only. No skill file or `CLAUDE.md` registry row was written (waiting for the student's approval).

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 3
**Time:** 2026-12-02 17:32 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
I approve the skill. Put it in .claude folder
````

### Response (AI, verbatim)
````markdown
The skill is saved at `.claude/skills/hw03-test-case-writer/SKILL.md`, and I added it to the Skill registry in `CLAUDE.md` §5 with status "Saved in project". I used the same content as the proposal you approved.

To use it, name one area, for example "write the GUI test cases". It first checks `requirements/gui.md` for `Assumed expectation` rows and stops if it finds any. I recorded your approval in the session log.
````

### AI actions
- Tools used: device shell (write skill file, edit `CLAUDE.md` registry, update this log and the index).
- Files created: `.claude/skills/hw03-test-case-writer/SKILL.md`. Changed: `CLAUDE.md` (registry row), this log.

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**
