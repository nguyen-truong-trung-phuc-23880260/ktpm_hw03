# Chat session index

One row per chat session. Rules for logging are in `CLAUDE.md` §4; the log format is `template.md`.

## Active worktrees

Parallel sessions currently running in their own git worktree (CLAUDE.md §12, skill `hw03-parallel-worktree`).
Add a row on `main` **before** creating the worktree; remove it when the branch is merged.

| Session | Branch | Folder | Owned area / paths | BUG range | Started by |
|---|---|---|---|---|---|
| *(none)* | | | | | |

## Sessions

| Session | Started (UTC+07) | Model(s) | Phase / task | Outcome | Skills / rules proposed |
|---|---|---|---|---|---|
| [2026-12-01_project-foundation](2026-12-01_project-foundation.md) | 2026-12-01 20:31 | Claude Opus 5.5 | Setup – CLAUDE.md, AI workflow, logging, templates | CLAUDE.md + templates + session log format created | Skill `hw03-session-log` (proposed), Rule R-01 (added) |
| [2026-12-02_requirements-analysis-buggy-build](2026-12-02_requirements-analysis-buggy-build.md) | 2026-12-02 00:28 | Claude Sonnet 5.5 | 1. Test analysis – requirements, buggy build | Requirements first drafted from buggy build (discarded), redone from fixed build: 96 rows + feature inventory (read-only exploration) | Rule R-02 (approved) |
| [2026-12-02_functional-test-cases](2026-12-02_functional-test-cases.md) | 2026-12-02 01:05 | Claude Sonnet 5.5 | 3. Test design – functional test cases | 21 functional test cases covering 37 FRs, `Not Run` | Skill `hw03-test-case-writer` (approved, saved) |
| [2026-12-02_functional-test-scripts](2026-12-02_functional-test-scripts.md) | 2026-12-02 01:20 | Claude Sonnet 5.5 | 4. Execution prep – Playwright scripts for functional TCs | 21 Playwright scripts + runner written, not installed or run | None proposed |
| [2026-12-02_run-functional-buggy](2026-12-02_run-functional-buggy.md) | 2026-12-02 15:28 | Claude Sonnet 5.5 | 4/5. Execution + defect reporting – functional, buggy build | Student ran scripts on buggy build: 3 passed, 13 failed, 5 skipped; 13 draft bugs (BUG-001..013); 8 scripts fixed, not re-run; 5 tests re-checked manually in the built-in browser | Rule R-03 (approved); skill hw03-automate-test-area (awaiting review) |
| [2026-12-02_parallel-worktrees](2026-12-02_parallel-worktrees.md) | 2026-12-02 17:35 | Claude Opus 5.5 | Setup – parallel chat sessions with git worktrees | Skill + CLAUDE.md §12 + Active worktrees table added; tested on a throwaway clone, not committed | Skill `hw03-parallel-worktree` (saved on request, awaiting review) |
| [2026-12-02_area-pipeline-agent](2026-12-02_area-pipeline-agent.md) | 2026-12-02 ~18:15 | Claude Opus 5.5 | Setup – gated agent `hw03-area-pipeline` (one area, own worktree, merge back) | Agent file + CLAUDE.md §5 Agent registry row written; not run yet | None (choices built into the agent) |
| [2026-12-02_resume-session](2026-12-02_resume-session.md) | 2026-12-02 14:31 | Claude Sonnet 5.5 | Unclear – student typed "resume" | In progress | None yet |
| [2026-12-02_gui-pipeline](2026-12-02_gui-pipeline.md) | 2026-12-02 21:35 | Claude Sonnet 5.5 | Start `hw03-area-pipeline` for the GUI area | In progress; waiting for build and session name | None yet |
| [2026-12-02_usability-pipeline](2026-12-02_usability-pipeline.md) | 2026-12-02 21:38 | Claude Sonnet 5.5 | Run `hw03-area-pipeline` for Usability on the buggy build | In progress; agent session `2026-12-02_usability-pipeline-buggy` | None yet |
| [2026-12-02_gui-pipeline-buggy](2026-12-02_gui-pipeline-buggy.md) | 2026-12-02 21:37 | Claude Sonnet 5.5 | 3-5. GUI area, buggy build, agent hw03-area-pipeline (worktree) | GUI area on buggy build: 9 test cases (NFR-GUI-13 cross-browser out of scope), 9 scripts, run 3 passed / 6 failed, 9 draft bugs BUG-021..029 (not reproduced by the student); merged into main | Rule R-05 (approved); updates to skills hw03-automate-test-area and hw03-parallel-worktree and to the agent hw03-area-pipeline (approved) |
| [2026-12-02_usability-pipeline-buggy](2026-12-02_usability-pipeline-buggy.md) | 2026-12-02 21:42 | Claude Sonnet 5.5 | 3-5. Usability area, buggy build, agent hw03-area-pipeline (worktree) | Usability on buggy build: 8 test cases (NFR-USA-05, 10, 15 not tested, cases dropped by the student), 8 scripts, run 2 passed / 6 failed, 6 draft bugs BUG-041..046 (student reports reproducing them), failures repeating BUG-001/003/004/005/006/010/011 referenced; merged into main (worktree and branch kept until the student approves removal) | Rule candidate R-?? (do not overwrite another area's tracked evidence; area-suffixed result files) and update of skill hw03-automate-test-area (both pending) |
| [2026-12-02_summary-and-traceability](2026-12-02_summary-and-traceability.md) | 2026-12-02 23:17 | Claude Sonnet 5.5 | 7. Traceability matrix + test summary report | Matrix (96 reqs) and interim summary report written from buggy-build results; fixed build, security, performance NOT EXECUTED; pending review | None |
