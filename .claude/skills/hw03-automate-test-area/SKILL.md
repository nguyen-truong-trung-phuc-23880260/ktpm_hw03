---
name: "hw03-automate-test-area"
description: "Use in the HW03 project to automate ONE test area chosen by the student: write Playwright scripts for its test cases, run them on a chosen build, and draft bug reports for real failures."
---

# HW03: automate one test area (scripts → run → bugs)

Covers three steps for **one area only** (Functional, GUI, Usability, Security or Performance). Never mix areas in one pass. This skill guides steps; it does not replace the student's review (CLAUDE.md §2). Stop at each gate below and wait.

## 0. Before anything
1. Log the session per `hw03-session-log` (§4) – first action, then every turn.
2. **Ask the student to choose the area** (one question, 5 options) and the **build** to run against (`buggy`, `fixed`). Do not start before the area is chosen. If the student names several areas, ask them to pick one for this pass.
3. Check `tests/test-cases/<area>/` exists and has test cases. If not, stop and tell the student that test design (phase 3) comes first.

## 1. Write the scripts (gate: student reviews)
1. Read **every** test case of the area, its requirement IDs, and the matching `requirements/<area>.md`. Note each case's technique and its `Assumed expectation` notes.
2. Look at the **real markup of both builds** (read-only GETs / DOM in a browser). Never copy selectors from one build to the other (R-03): markup, titles, footer text and scripts differ between buggy and fixed.
3. One spec per test case in `tests/test-scripts/<area>/`, file `TC-<ID>.spec.ts`, test title starts with the TC ID. Put shared helpers in `_helpers.ts` there.
4. Conventions (see the functional scripts as the reference):
   - Assert the **expected result of the test case**, with `expect.soft` so every check is reported; add `annotation` with the requirement IDs and a tag (`@read-only` / `@write`).
   - Build is chosen by the `BUILD` env var (`buggy` | `fixed`) through `playwright.config.ts` and `tests/test-scripts/run.js --build=<build|both>`. No URL overrides – only the two hosts in CLAUDE.md §9. If the config/runner only knows the functional folder, extend them to take the chosen area and tell the student.
   - Tests that **write to the SUT** (post/delete data) are skipped unless `--allow-writes` / `ALLOW_WRITES=1`, create only their own `[HW03-<TC-ID>]` data and delete it afterwards (R-02).
   - Security and performance scripts stay non-destructive and low volume (§9: harmless payloads, ≤ 20 virtual users, ≤ 1–2 min).
   - Evidence: screenshot per test as `tests/test-runs/<build>-build/evidence/<TC-ID>_<build>_<result>.png`.
   - Do not assert something that cannot differ between builds just to make a test pass; if an expectation is only assumed, say so in a comment.
5. Syntax-check the files (`node --experimental-strip-types --check <file>`). Say plainly that nothing has been run yet.
6. **Gate:** show the student the list of scripts and anything assumed. Wait for approval before running.

## 2. Run the scripts (gate: student confirms results)
1. Run `npm run test:<build>` (or `node tests/test-scripts/run.js --build=<build> -- <args>`), **without** `--allow-writes` unless the student has explicitly said to include write tests.
2. If the AI sandbox cannot run it (no browser, SUT host blocked, install refused), say so, ask the student to run it locally and wait. A failed browser launch or timeout caused by the environment is **not a test result**: move that output to `tests/test-runs/<build>-build/evidence/_to_delete/` and ask the student to delete it. Never fill results by guessing.
3. Read `tests/test-runs/<build>-build/evidence/results-<build>.json` and the screenshots. Count passed / failed / skipped.
4. **Triage every failure** into one of: **defect**, **script problem** (selector/markup, timing, wrong assumption), **environment/infrastructure** (e.g. an nginx error page before the app), or **needs student decision**. Confirm each suspicion with a read-only look at the page. Fix script problems, mark them *not re-run*, and re-run when possible. If a re-run is impossible, do the same checks by hand in a browser, label them "manual check, not a Playwright run" and save the observations in `tests/test-runs/<build>-build/evidence/manual-browser-checks_<build>_<date>.md`.
5. Skipped write tests stay skipped until the student says otherwise.
6. After any run that wrote to the SUT, read the data back and confirm no `[HW03-<TC-ID>]` data is left (rule R-05); delete leftovers by id (own data only) and report them at the gate. Do not assume the comment order: the buggy build lists oldest first, so search every page and delete by id.
7. Locator reads (`innerText`, `getAttribute`, ...) on elements that may be absent need a short explicit timeout, or they block until the test timeout.
8. Give each area its own result and report file names (suffix `-<area>` for non-functional areas, as in `playwright.config.ts`), so a run never overwrites another area's `results-<build>.json` or `playwright-report-<build>/` (rule R-06).
9. Pick the area with `node tests/test-scripts/run.js --build=<build> --area=<area>` (default `functional`; the value is validated). Do not run `playwright test --list` with the default reporters: it writes reporter files into the tracked evidence folder. Use `--reporter=list` to list tests without writing anything.

## 3. File bugs (gate: student reproduces each bug)
1. Only for confirmed **defects** (R-03). Use `tests/bugs/template.md`; next free `BUG-nnn`; one bug per root cause (merge failures with the same cause, split different causes even in one test).
2. Fill every field: found-in URL, run, TC/FR IDs, area, severity/priority, environment, steps, expected (with its source or `assumed expectation` + basis), actual (observed values only), evidence file names, empty re-test table. Status `New`.
3. Mark each draft: *AI draft, not yet reproduced by the student*. Never claim a bug that was not executed or observed.
4. If a defect may also exist on the fixed build, say so (the re-test may be `Not Fixed`).
5. Do **not** write `tests/test-runs/<build>-build/RUN-*.md`, change test-case statuses or the traceability matrix unless the student asks; point the bugs to the results file and screenshots.

## 4. Finish
Reply with: pass/fail/skip counts, bugs filed (one line each), failures not filed and why, what the student must do next (run/reproduce/decide). Update the session log; check whether a rule or skill update is warranted (CLAUDE.md §5) and propose it.
