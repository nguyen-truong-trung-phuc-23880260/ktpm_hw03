# Chat session: 2026-12-02_functional-test-cases

| Field | Value |
|---|---|
| Session name | 2026-12-02_functional-test-cases |
| Started | 2026-12-02 01:05 (UTC+07) |
| Ended | 2026-12-02 01:15 (UTC+07) |
| Model(s) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Interface | Claude app (Claude Code harness, device folder) |
| Human | *(student to fill)* |
| Phase / task | 3. Test design – functional test cases from `requirements/functional.md` |
| Related IDs | FR-HOME-01…04, FR-NAV-01…04, FR-ARTICLE-01…06, FR-COMMENT-01…15, FR-REGISTER-01/02, FR-LOGIN-01/02, FR-LOGOUT-01, FR-ERR-01…03; TC-HOME-001/002, TC-NAV-001…003, TC-ARTICLE-001…003, TC-COMMENT-001…009, TC-REGISTER-001, TC-LOGIN-001, TC-LOGOUT-001, TC-ERR-001 |
| Files created / changed | `tests/test-cases/functional/TC-*.md` (21 files, created); `chat_sessions/README.md` (row added) |

## Session summary
The student asked for functional test cases covering all requirements in `requirements/functional.md`, using the template, neither too small nor too big, in `tests/test-cases/functional/`. The AI produced 21 test cases covering all 37 FR-IDs (checked by script). Nothing was executed; cases that write to the SUT need the student's go-ahead (R-02).

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| None | No candidate proposed this turn | Single turn, no student feedback yet to refine a procedure | n/a |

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
