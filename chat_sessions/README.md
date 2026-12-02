# Chat session index

One row per chat session. Rules for logging are in `CLAUDE.md` §4; the log format is `template.md`.

| Session | Started (UTC+07) | Model(s) | Phase / task | Outcome | Skills / rules proposed |
|---|---|---|---|---|---|
| [2026-12-01_project-foundation](2026-12-01_project-foundation.md) | 2026-12-01 20:31 | Claude Opus 5.5 | Setup – CLAUDE.md, AI workflow, logging, templates | CLAUDE.md + templates + session log format created | Skill `hw03-session-log` (proposed), Rule R-01 (added) |
| [2026-12-02_requirements-analysis-buggy-build](2026-12-02_requirements-analysis-buggy-build.md) | 2026-12-02 00:28 | Claude Sonnet 5.5 | 1. Test analysis – requirements, buggy build | Requirements first drafted from buggy build (discarded), redone from fixed build: 96 rows + feature inventory (read-only exploration) | Rule R-02 (approved) |
| [2026-12-02_functional-test-cases](2026-12-02_functional-test-cases.md) | 2026-12-02 01:05 | Claude Sonnet 5.5 | 3. Test design – functional test cases | 21 functional test cases covering 37 FRs, `Not Run` | Skill `hw03-test-case-writer` (approved, saved) |
| [2026-12-02_functional-test-scripts](2026-12-02_functional-test-scripts.md) | 2026-12-02 01:20 | Claude Sonnet 5.5 | 4. Execution prep – Playwright scripts for functional TCs | 21 Playwright scripts + runner written, not installed or run | None proposed |
| [2026-12-02_run-functional-buggy](2026-12-02_run-functional-buggy.md) | 2026-12-02 15:28 | Claude Sonnet 5.5 | 4/5. Execution + defect reporting – functional, buggy build | Student ran scripts on buggy build: 3 passed, 13 failed, 5 skipped; 13 draft bugs (BUG-001..013); 8 scripts fixed, not re-run; 5 tests re-checked manually in the built-in browser | Rule R-03 (approved); skill hw03-automate-test-area (awaiting review) |
