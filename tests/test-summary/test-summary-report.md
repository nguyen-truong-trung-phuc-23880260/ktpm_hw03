# Test Summary Report – HW03

> Status: **interim, buggy build only.** Built by AI from the run records, test cases and bug files on 2026-12-02; **pending student review and sign-off** (CLAUDE.md §7 phase 7). Sections that depend on the fixed build say `NOT EXECUTED`.

| Field | Value |
|---|---|
| Project | HW03 – testing of the NodeJS website |
| Builds | Buggy: https://nodejs1.ttbhanh.com/ · Fixed: https://nodejs1-fixed.ttbhanh.com/ |
| Period | 2026-12-01 – 2026-12-02 (buggy-build execution on 2026-12-02) |
| Author | Student (draft prepared by AI, session `2026-12-02_summary-and-traceability`) |

## 1. Scope
**Tested (buggy build only):** Functional (HOME, NAV, ARTICLE, COMMENT, REGISTER, LOGIN, LOGOUT, ERR), GUI and Usability. 96 requirements were derived (`requirements/`): 37 functional, 14 GUI, 15 usability, 18 security, 12 performance.

**Not tested:**
- **Security** (NFR-SEC-01..18) and **Performance** (NFR-PERF-01..12): requirements exist, but no test cases were designed or run yet.
- **NFR-GUI-13** (cross-browser Chrome/Edge/Firefox): out of scope by student decision (no extra browser installs).
- **NFR-USA-05, 10, 15**: their test cases were dropped by the student.
- **Write tests TC-COMMENT-001..005** (post / boundary / special characters / delete confirmation): skipped in the run because they write to the shared site (R-02); not yet run.
- The site has no login, no registration form and no logout (Register and Login are "under construction" pages), so no authentication logic could be tested.

## 2. Approach
| Area | Techniques | Tool |
|---|---|---|
| Functional | Use-case testing, checklist, equivalence partitioning / BVA (comment length, `page` parameter), error guessing | Playwright (Chromium); manual checks in the built-in browser for 5 cases |
| GUI | GUI checklist, viewport sizes (6 viewports × 5 pages) | Playwright |
| Usability | Nielsen heuristics, task walkthrough, WCAG basics (names, labels, alt, headings, keyboard) | Playwright |

`tests/test-plan.md` does not exist, so this section is taken from the test cases and session logs instead of a plan. Requirements were derived from the **fixed** build (reference) and the tests were run on the buggy build, so a failure means "differs from the fixed behaviour or from a convention the student confirmed".

## 3. Execution results
| Run | Planned | Executed | Pass | Fail | Blocked | Not Run | Pass rate |
|---|---|---|---|---|---|---|---|
| RUN-01-buggy – Functional | 21 | 16 | 5 | 11 | 0 | 5 | 31% of executed |
| RUN-01-buggy – GUI | 9 | 9 | 3 | 6 | 0 | 0 | 33% |
| RUN-01-buggy – Usability | 8 | 8 | 2 | 6 | 0 | 0 | 25% |
| **RUN-01-buggy – Total** | **38** | **33** | **10** | **23** | **0** | **5** | **30% of executed (26% of planned)** |
| RUN-02-fixed | 38 | 0 | – | – | – | 38 | NOT EXECUTED |

Notes on how the numbers were reached:
- **Functional:** the Playwright run gave 3 passed, 13 failed, 5 skipped. After triage, several failures were script problems (buggy-build markup, timing). Five cases (TC-ARTICLE-001, 002, ERR-001, NAV-001, NAV-003) were re-checked manually by the AI in the built-in browser (`evidence/manual-browser-checks_buggy_2026-12-02.md`): TC-NAV-001 and TC-NAV-003 pass, the other three fail. The 8 fixed scripts were **not re-run** in Playwright. So 2 of the 5 functional passes (NAV-001, NAV-003) rest on manual, unscreenshotted checks.
- **GUI:** TC-GUI-003 and TC-GUI-006 are counted Fail because the assertions failed, but the student judged the behaviour a convention / accepted, so no bug exists for them. Counting them as Pass-with-note would give GUI 5/9 and a total of 12 Pass / 21 Fail.
- **Usability:** TC-USA-006 failed first because of a script locator problem; after the fix it passed.
- `RUN-01-buggy.md` currently has a section for GUI only. The functional and usability results above come from `results-buggy.json`, `results-buggy-usability*.json`, the manual-check file and the session logs; their sections are still to be written into the run file.

## 4. Defects
28 bug files (BUG-001..013 functional, 021..029 GUI, 041..046 usability), all status `New`. None has a severity of Critical.

| Area | Critical | High | Medium | Low | Total |
|---|---|---|---|---|---|
| Functional | 0 | 3 | 5 | 5 | 13 |
| GUI | 0 | 0 | 4 | 5 | 9 |
| Usability | 0 | 1 | 3 | 2 | 6 |
| **Total** | **0** | **4** | **12** | **12** | **28** |

High: BUG-001 (invalid article id gives HTTP 500), BUG-003 (pager Next concatenates page number: 1 → 11), BUG-007 (delete buttons offered to anonymous visitors), BUG-041 (Cancel in the delete dialog still deletes the comment).

Likely duplicates (student to decide): BUG-008 = BUG-022, BUG-009 = BUG-021, BUG-013 = BUG-023, so about **25 distinct defects**. Several usability failures repeat functional bugs (BUG-001, 003, 004, 005, 006, 010, 011) and were referenced, not re-filed.

Reproduction status: functional (BUG-001..013) and GUI (BUG-021..029) are AI drafts from automated runs; the GUI drafts were filed without the student reproducing them. For usability the student reports reproducing BUG-041..046. The status column still reads `New` in all files.

| Re-test outcome | Count | Bug IDs |
|---|---|---|
| Fixed (verified) | NOT EXECUTED | – |
| Not Fixed | NOT EXECUTED | – |
| New in fixed build (regression) | NOT EXECUTED | – |

Defect themes: comment pager (BUG-003/004/005/006/027/028), broken or malformed content (BUG-008/009/012/013/021/022/023/024), navigation state and titles (BUG-010/011), error handling (BUG-001), authorisation and delete confirmation (BUG-007/041), accessibility (BUG-042/043/044/045), layout and typography (BUG-025/026/029), wording (BUG-046).

## 5. Re-test & regression
`NOT EXECUTED`. Neither the re-test of the 28 bugs nor the regression run has been done on `nodejs1-fixed`, and `RUN-02-fixed.md` does not exist. Every test case is written to run on both builds, so the re-test needs the same scripts with `--build=fixed`. Observations from requirement analysis (not test results): the fixed build still showed the `misson.jpeg` 404, the literal `<p>` on card 5 and delete buttons for anonymous visitors, so at least BUG-007, 008/022 and 009/021 are expected to be **Not Fixed**; this must be confirmed by running the tests.

## 6. Coverage
From `traceability-matrix.md`: 62 of 96 requirements (65%) have at least one test case.

| Area | Requirements | With test case | Coverage |
|---|---|---|---|
| Functional | 37 | 37 | 100% |
| GUI | 14 | 13 | 93% |
| Usability | 15 | 12 | 80% |
| Security | 18 | 0 | 0% |
| Performance | 12 | 0 | 0% |

14 of the 62 covered requirements pass in every linked case on the buggy build; 8 are covered only by Not Run cases. Every bug is linked to a test case.

## 7. Deviations, risks & limitations
- Security and performance are untested, so the report says nothing about stored XSS, CSRF, headers, HTTPS/HSTS, load or response times. Requirement-analysis notes (e.g. no HSTS, no CSRF token) are observations, not results.
- Requirements were taken from the fixed build plus conventions marked `Student Confirmed`; there is no formal specification.
- Evidence is mixed: Playwright results with screenshots for most cases, but manual unscreenshotted checks for TC-NAV-001/003 and the re-assessment of TC-ARTICLE-001/002 and TC-ERR-001. Screenshots are taken at the end of each test and sometimes do not show the defect (e.g. TC-GUI-007 after cleanup).
- Write tests ran only for GUI and usability (with the student's go-ahead); TC-COMMENT-001..005 never ran. Leftover test comments from TC-GUI-007 run 1 (ids 292, 293) were deleted by hand; the cleanup state of the usability write tests is in its session log (R-05).
- The usability and GUI runs were judged partly by script proxies (e.g. focus outline present), not by human judgement.
- TC-ERR-001: `/%00` returns a bare nginx 400 page; judged a server behaviour and not filed.
- Evidence housekeeping: `evidence/_to_delete/` holds files waiting for the student's deletion.

## 8. Conclusions & recommendation
1. **The buggy build fails most of what was tested:** 23 of 33 executed cases fail (RUN-01-buggy), with 28 bug reports, 4 of them High (see §4). The planted defects are concentrated in the comment pager, content/markup, navigation state, error handling and accessibility.
2. **The comment feature is the weakest module:** TC-COMMENT-006/007/008 all fail, BUG-003 (Next link 1 → 11) and BUG-041 (Cancel still deletes) can lose or hide user data.
3. **Authorisation is absent by design:** delete buttons are shown to everyone (BUG-007). Whether that is a defect or accepted is a student call.
4. **No release recommendation for the fixed build can be given yet**, because RUN-02-fixed, security and performance have not been executed. Do not claim any bug is fixed until each has a re-test result with evidence.

Next steps (student's call, one step at a time): confirm the dedupe and reproduce the GUI/functional drafts; write the functional and usability sections into `RUN-01-buggy.md`; run the 5 skipped write tests; design and run Security and Performance on the buggy build; run RUN-02-fixed (re-test of every bug and the regression set); then update this report and the matrix.

## 9. AI usage
AI (Claude, via Claude Code) supported requirement derivation, test-case writing, Playwright scripts, triage of failures, bug drafts and this report; the student chose the areas, builds and scope, dropped or reclassified cases, confirmed requirements and decided what counts as a defect. This report and the matrix were generated from the files named above and still need the student's review. Per-session records are in `chat_sessions/`; the AI Audit Report (`ai-audit-report.md`) has not been written yet.
