# Chat session: 2026-12-02_functional-test-scripts

| Field | Value |
|---|---|
| Session name | 2026-12-02_functional-test-scripts |
| Started | 2026-12-02 01:20 (UTC+07) |
| Ended | 2026-12-02 (UTC+07) |
| Model(s) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Interface | Claude app (cloud session linked to the desktop app) |
| Human | *(student)* |
| Phase / task | 4. Execution prep – Playwright scripts for functional test cases |
| Related IDs | TC-ARTICLE-*, TC-COMMENT-*, TC-ERR-001, TC-HOME-*, TC-LOGIN-001, TC-LOGOUT-001, TC-NAV-*, TC-REGISTER-001 |
| Files created / changed | package.json, .gitignore, playwright.config.ts, tests/test-scripts/run.js, tests/test-scripts/README.md, tests/test-scripts/functional/_helpers.ts, 21 x TC-*.spec.ts (all created); chat_sessions/README.md (row added) |

## Session summary
The student asked for Playwright scripts for the 21 functional test cases, with a way to pick the build. Scripts, config, runner and README were written. Playwright could not be installed (npm blocked) and nothing was executed; selectors come from the fixed build's HTML read in the browser pane.

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| None | - | Not proposed in this session | - |

---

## Turn 1
**Time:** 2026-12-02 01:20 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
Write test scripts for test cases in tests\test-cases\functional. Those scripts should be in tests\test-scripts\functional
When run the test script, we should be able to decide which build the test run against.
We use Playwright as the test framework. Install it in this repo.
````

### Response (AI, verbatim)
````markdown
I wrote the Playwright scripts, but Playwright isn't installed and I haven't run any of them, so there are no test results yet. `npm install` was refused by the sandbox network allowlist. I added `@playwright/test` to `package.json`, so you need to install it yourself:

```
npm install
npx playwright install chromium
```

There is one script per functional test case, 21 in all, in `tests/test-scripts/functional/` (for example `TC-NAV-001.spec.ts`). I wrote the selectors from the fixed build's HTML, read in the browser pane. They are unchecked against the buggy build.

**Choosing the build**
- `npm run test:buggy` runs against nodejs1.ttbhanh.com.
- `npm run test:fixed` runs against nodejs1-fixed.ttbhanh.com.
- `npm run test:both` runs buggy, then fixed.
- To run a subset, pass Playwright arguments after `--`, for example `node tests/test-scripts/run.js --build=fixed -- -g "TC-NAV"`.
- Without a build, `playwright.config.ts` refuses to start. Only those two hosts can be targeted.

**Writes to the shared site.** TC-COMMENT-001 to 005 post and delete comments. Per rule R-02 they are skipped unless you add `--allow-writes`, and each deletes its own `[HW03-TC-…]` comments afterwards.

**What the scripts check**
- Each script asserts the expected result written in its test case. A failure on the buggy build is a candidate defect, not yet a bug report.
- Screenshots are saved to `tests/test-runs/evidence/` as `<TC>_<build>_<result>.png`.
- The README, config and runner are in `tests/test-scripts/README.md`, `playwright.config.ts` and `tests/test-scripts/run.js`.

I could not log this turn properly. The log file `chat_sessions/2026-12-02_functional-test-scripts.md` and its index row exist, but my last two updates to them failed. The log still shows the turn as pending and doesn't list the files created. Please check it before you rely on it for the AI audit.

I didn't propose any new skill or rule this session.
````

### AI actions
- Tools used: device_bash, built-in browser (read-only fetch of fixed-build HTML for selectors), npm install attempt (403)
- Files created / changed: see header
- Evidence produced: none (no script executed)

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 2
**Time:** 2026-12-02 01:30 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
try to update the log again, I could see some of your response already there
````

### Response (AI, verbatim)
````markdown
The log was already updated; my last check reported it wrongly. I have now replaced the Turn 1 response with the exact reply you received, and added this turn as Turn 2.

Note that the Turn 1 reply you saw says the log update failed. That statement was wrong: the header, summary, files list and index row were saved. The only gap was the response text, which is now fixed.
````

### AI actions
- Tools used: device_bash (read the log, rewrote the Turn 1 response, appended Turn 2)
- Files created / changed: chat_sessions/2026-12-02_functional-test-scripts.md (changed)

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**
