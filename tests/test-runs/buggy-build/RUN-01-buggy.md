# RUN-01-buggy: Initial run on buggy build

> This file is written per area section (CLAUDE.md §12). Only the `## GUI` section below belongs to session `2026-12-02_gui-pipeline-buggy`; other areas add their own sections when their branches are merged (keep all sections).

| Field | Value |
|---|---|
| Build / URL | https://nodejs1.ttbhanh.com/ |
| Date(s) | 2026-12-02 |
| Tester | Automated Playwright run started by an AI agent (session 2026-12-02_gui-pipeline-buggy); results and triage confirmed by the student at GATE 3 |
| Environment | Playwright 1.65.1, Chromium (headless; browser version not recorded), Windows 10, viewports as listed per test |
| Scope | See the per-area sections |
| Test cases in scope | See the per-area sections |

## GUI

Run command: `node tests/test-scripts/run.js --area=gui --build=buggy --allow-writes` (run 1, all 9 tests; writes allowed with the student's go-ahead, only TC-GUI-007 writes). Script fixes were made after run 1, then TC-GUI-002, 004, 005 and 007 were re-run (run 2) and TC-GUI-005 once more without writes (run 3). The status below is the status after the last run of each test. Raw results: `gui-run1-results-buggy.json`, `gui-run2-results-buggy.json`, `gui-run3-results-buggy.json` in `evidence/`.

### Results
| TC ID | Type | Actual result | Status | Evidence | Bug ID |
|---|---|---|---|---|---|
| TC-GUI-001 | New | `/images/misson.jpeg` 404 (Home card 4, `/articles/4`); literal `<p>` on Home card 5; brand spelled NodeJS / NodeJs / NodejS; favicon `/images/favicon.jpeg` 404 | Fail | `TC-GUI-001_buggy_failed.png` | BUG-021, BUG-022, BUG-023, BUG-024 |
| TC-GUI-002 | New | No horizontal scroll or cut-off at 6 viewports × 5 pages; hamburger works below 768 px; 5 cards, equal image heights per row. Run 1 failed only on a wrong width assertion (script problem, fixed). | Pass | `TC-GUI-002_buggy_passed.png` | – |
| TC-GUI-003 | New | 15 viewport × page checks pass; with the hamburger open at 375 px the menu overlays the title. Student: convention, not a defect. | Fail (student: convention, not a defect) | `TC-GUI-003_buggy_failed.png` | – |
| TC-GUI-004 | New | Main heading h1 70 px on Register/Login vs h2 25 px elsewhere; declared body font not loaded on any page | Fail | `TC-GUI-004_buggy_failed.png` | BUG-025, BUG-026 |
| TC-GUI-005 | New | With explicit `?page=n`: no highlighted page, Prev not disabled on page 1, Next not disabled on page 19, wrong Prev/Next targets; pager also shown on single-page `/articles/4` | Fail | `TC-GUI-005_buggy_failed.png` | BUG-027, BUG-028 |
| TC-GUI-006 | New | The ✕ delete button is on its own line above the comment text; dates uniform; no overflow. Student: not a defect, accepted behaviour. | Fail (student: not a defect, accepted) | `TC-GUI-006_buggy_failed.png` | – |
| TC-GUI-007 | New (write) | Long unbroken comment: page scrollWidth 3907 px at 375 px and 3962 px at 1280 px (horizontal scroll). Run 2 deleted its own comments (ids 296, 297). Run 1 left ids 292 and 293 behind, deleted by hand after the run. | Fail | `TC-GUI-007_buggy_failed.png` (taken after cleanup, does not show the overflow) | BUG-029 |
| TC-GUI-008 | New | Both error pages keep navbar and footer; red centred alert, 18 px, contrast 4.53. (`/articles/6` returns HTTP 500 "Internal Server Error!"; covered by BUG-001, not a GUI result.) | Pass | `TC-GUI-008_buggy_passed.png` | – |
| TC-GUI-009 | New | With `maxcdn.bootstrapcdn.com` blocked only the Font Awesome CSS fails; layout, menu text and ✕ buttons intact | Pass | `TC-GUI-009_buggy_passed.png` | – |

**Status:** Pass · Fail · Blocked · Not Run

### Totals (GUI)
| Planned | Executed | Pass | Fail | Blocked | Not Run |
|---|---|---|---|---|---|
| 9 | 9 | 3 | 6 | 0 | 0 |

### Notes / deviations (GUI)
- NFR-GUI-13 (Chrome/Edge/Firefox) has no test case and was not run: out of scope by student decision (no extra browser installs). Its result is unknown.
- TC-GUI-003 and TC-GUI-006 are recorded as Fail because the assertions of the test case failed; the student judged the observed behaviour a convention / accepted, so no bug was filed.
- All 9 bug files (BUG-021..029) are AI drafts filed at the student's request without being reproduced by the student.
- Script fixes after run 1 (all re-run): TC-GUI-002 (width assertion dropped), TC-GUI-004 (error page without heading recorded, not asserted), TC-GUI-005 (timeouts), TC-GUI-007 (find and delete its own comments on all pages by id).
- The shared HTML report folder `playwright-report-buggy/` and `results-buggy.json` hold the functional run; the GUI runs were saved as `gui-run*-results-buggy.json` and screenshots only.
- Each screenshot is taken at the end of its test (last page/state loaded).
