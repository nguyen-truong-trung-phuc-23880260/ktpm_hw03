# Test scripts (Playwright)

Automated versions of the manual test cases in `tests/test-cases/functional/`.
One spec per test case: `functional/TC-<MODULE>-nnn.spec.ts` (same ID as the test case file).

## One-time setup
```
npm install
npx playwright install chromium
```

## Choose the build under test
| Command | Runs against |
|---|---|
| `npm run test:buggy` | https://nodejs1.ttbhanh.com |
| `npm run test:fixed` | https://nodejs1-fixed.ttbhanh.com |
| `npm run test:both` | buggy, then fixed |
| `node tests/test-scripts/run.js --build=fixed -- -g "TC-NAV"` | one build, extra Playwright args after `--` |

The build is passed through the `BUILD` environment variable (`buggy` / `fixed`); `playwright.config.ts` refuses to start without it.
The same value is used in the evidence file names. Only these two hosts can be targeted (CLAUDE.md §9).

## Tests that write to the shared SUT
TC-COMMENT-001…005 post and delete comments. They are **skipped** unless you add `--allow-writes`
(Rule R-02: only with the student's explicit go-ahead):
```
npm run test:fixed -- --allow-writes
```
(`npm run test:<build> -- --allow-writes` forwards the flag to `run.js`.) Each of these tests creates its own comments
(text starts with `[HW03-TC-…]`) and deletes them again, even if the test fails.

## Output
- Screenshots: `tests/test-runs/<build>-build/evidence/<TC-ID>_<build>_<passed|failed|skipped>.png` (`buggy-build` or `fixed-build`)
- HTML report: `tests/test-runs/<build>-build/evidence/playwright-report-<build>/` · JSON: `results-<build>.json`
- Traces of failed tests: `tests/test-runs/<build>-build/evidence/playwright-output-<build>/` (git-ignored)

## Reading results
Each script asserts the **expected result** of its test case (soft assertions, so every check is reported).
A failure on the buggy build is a candidate defect, not yet a bug: the student reproduces it and files the report.
Expected results marked `Assumed expectation` in the test case are asserted as written; interpret failures accordingly.
Script output never replaces `tests/test-runs/<build>-build/RUN-*.md`: the student verifies and records the results there.
