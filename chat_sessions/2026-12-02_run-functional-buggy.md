# Chat session: 2026-12-02_run-functional-buggy

| Field | Value |
|---|---|
| Session name | 2026-12-02_run-functional-buggy |
| Started | 2026-12-02 15:28 (UTC+07) |
| Ended | 2026-12-02 17:00 (UTC+07) |
| Model(s) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Interface | Claude app (cloud session linked to the desktop app) |
| Human | *(student)* |
| Phase / task | 4. Execution – functional scripts on the buggy build; 5. Defect reporting |
| Related IDs | TC-* (functional), BUG-001 to BUG-013 |
| Files created / changed | chat_sessions/README.md (row); tests/test-runs/evidence/_to_delete/; tests/bugs/BUG-001..013.md (created); evidence/manual-browser-checks_buggy_2026-12-02.md; 8 script files fixed (see Turn 2) |

## Session summary
The student asked to run the functional scripts on the buggy build and record bugs. The sandbox could not run them (no browser, SUT blocked), so the student ran them locally (Turn 2). 10 draft bug reports were written from the results; script problems found in the run were fixed but not re-run.

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| Rule (proposed) | "Before filing a bug from an automated failure, check that the script's selectors match the buggy build's markup; list script problems separately from defects." | Many failures in this run came from fixed-build selectors | Approved by the student (Turn 4) → CLAUDE.md R-03 |

---

## Turn 1
**Time:** 2026-12-02 15:28 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
Run the funcitonal test scripts against the buggy build, record bugs to tests\bugs using the template that already there.
````

### Response (AI, verbatim)
````markdown
I could not run the scripts against the buggy build from here, so no bugs are recorded. A bug report without an executed failure would be invented, which rule 3 forbids.

Why it didn't run:
- Playwright is installed (node_modules exists), but its Chromium browser is not, and the sandbox can't download it.
- The sandbox shell can't reach nodejs1.ttbhanh.com (the proxy returns 403), so even with a browser the scripts could not load the site.
- My one trial run (TC-LOGOUT-001) failed only because the browser is missing. That is an environment error, not a test result. I moved its output (playwright-output-buggy, playwright-report-buggy, results-buggy.json) into tests/test-runs/evidence/_to_delete/ so it can't be mistaken for evidence. Please delete that folder.

Please run it on your own machine:

    npx playwright install chromium
    npm run test:buggy

That runs the 16 read-only scripts. TC-COMMENT-001 to 005 post and delete comments on the shared site, so they stay skipped until you say so (rule R-02). If you want them included, run npm run test:buggy -- --allow-writes.

Afterwards tell me when it's done. I'll read tests/test-runs/evidence/results-buggy.json and the screenshots, and draft one BUG-nnn.md per failure from the template for you to reproduce and confirm.
````

### AI actions
- Tools used: device_bash (npm install check, one trial run of TC-LOGOUT-001, curl reachability check)
- Files created / changed: this log; invalid output moved to evidence/_to_delete/
- Evidence produced: none valid (trial run failed on missing browser)

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 2
**Time:** 2026-12-02 16:19 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
i ran the command, continue your work
````

### Response (AI, verbatim)
````markdown
I read your run (results-buggy.json and the screenshots) and wrote 10 draft bug reports, tests/bugs/BUG-001.md to BUG-010.md, from the existing template. They are AI drafts: please reproduce each one before you rely on it.

Run result: 3 passed (TC-COMMENT-009, TC-HOME-001, TC-LOGOUT-001), 13 failed, 5 skipped (TC-COMMENT-001 to 005, write tests, still waiting for your go-ahead).

Bugs filed
- BUG-001 (High): invalid article ids 0, 6, abc, -1, 1.5 return HTTP 500 "Internal Server Error!" instead of 404.
- BUG-002 (Medium): comments are listed oldest first.
- BUG-003 (High): the pager Next link joins the page number as text (page 1 goes to 11).
- BUG-004 (Medium): Prev is enabled on the first page and links to page 0.
- BUG-005 (Medium): page=0, -1, abc and 1.5 give an empty list, wrong comments or NaN links.
- BUG-006 (Low): Next stays enabled on and after the last page. The fixed build may behave the same, so a re-test could say Not Fixed.
- BUG-007 (High): anonymous visitors see delete buttons on every comment (nothing was deleted).
- BUG-008 (Low): Home card 5 shows a literal <p>.
- BUG-009 (Medium): Home card 4 image /images/misson.jpeg returns 404.
- BUG-010 (Medium): the menu highlights Home on every page.

Not filed, and why
- Several failures were script problems, not site defects. The buggy build has different markup (no text-justify class, no wrapper div around comment text, footer says "Build 1" without "(buggy)"). Two tests also had timing problems (TC-ERR-001, TC-NAV-003). I fixed those scripts, but the fixed versions have not been run, so TC-ARTICLE-001, 002, ERR-001, NAV-001 and NAV-003 have no valid result yet.
- A read-only look at the buggy HTML suggests more defects: article 3 and 5 use "NodeJs" or "NodejS", article 4 is one block without <p>, and the delete form has no confirmation dialog. These are not filed until a script run confirms them.
- /%00 returns a plain nginx 400 page. That is probably the server, not the app, so I did not file it.

Please re-run: npm run test:buggy. When you are ready to allow the 5 write tests, add --allow-writes. Then I'll update or add bug reports.

I did not write RUN-01-buggy.md or update the test case statuses; the bugs point to the results file and screenshots instead.
````

### AI actions
- Tools used: device_bash (parsed results-buggy.json; fixed scripts; wrote bug files), built-in browser (read-only GET fetches of the buggy build's HTML and pager links, no writes).
- Files created / changed: tests/bugs/BUG-001.md to BUG-010.md (created); tests/test-scripts/functional/_helpers.ts, TC-ARTICLE-001/002, TC-ERR-001, TC-COMMENT-003/004, TC-NAV-001/003 (changed, not re-run).
- Evidence used: results-buggy.json and the TC-*_buggy_*.png screenshots from the student's run.

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 3
**Time:** 2026-12-02 16:44 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
you can run the script again by yourself and do the work for tests that didn't run properly last time. For those write test, keep them as skip
````

### Response (AI, verbatim)
````markdown
I could not run the Playwright scripts myself: the sandbox still has no browser (the download is blocked) and cannot reach the site. Instead I ran the same checks for the 5 tests that had no valid result, by JavaScript in the built-in browser (GET requests only, nothing written). This is not a Playwright run and has no screenshots, so please confirm it by re-running the fixed scripts. The write tests TC-COMMENT-001 to 005 stay skipped.

Results (buggy build)
- TC-ARTICLE-001: Fail. Headings, images and bodies match the Home cards, but every page has the tab title "NodeJS Website". New BUG-011.
- TC-ARTICLE-002: Fail. Article 4 has no paragraphs and article 5 is malformed (BUG-012). Articles 3 and 5 spell the brand "NodeJs" or "NodejS" (BUG-013).
- TC-ERR-001: Fail. Four unknown routes give a friendly 404. /articles/abc gives 500 with a different message (already BUG-001). /%00 gives a bare nginx 400 page; I think that is the server, not the app, so I did not file it. Your call.
- TC-NAV-001: Pass. The footer label is "Build 1", without "(buggy)".
- TC-NAV-003: Pass. The menu opens and closes at 375 px. The earlier failure was a script timing problem, now fixed.

I added BUG-011 to BUG-013 (all Low). They are drafts for you to reproduce, like the first ten. The raw observations are in tests/test-runs/evidence/manual-browser-checks_buggy_2026-12-02.md.

To get the real Playwright result for these tests, run: npm run test:buggy
````

### AI actions
- Tools used: device_bash (playwright install attempt failed, reachability check), built-in browser JavaScript (read-only GETs and a same-origin iframe).
- Files created / changed: tests/test-runs/evidence/manual-browser-checks_buggy_2026-12-02.md; tests/bugs/BUG-011.md to BUG-013.md.
- Evidence produced: manual check results (not a Playwright run, no screenshots).

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 4
**Time:** 2026-12-02 16:53 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
the rule is approve.
One thing that I also want you to make change: all skills, rules,.. should be in project.
````

### Response (AI, verbatim)
````markdown
Done. I took "in project" to mean this project folder; tell me if you meant the Claude Project (HW03) docs as well.

- **Rule R-03 added** to CLAUDE.md §6: before filing a bug from an automated failure, check that the script's selectors match the buggy build's markup, and list script problems separately from defects. Source: this session.
- **Skills now live in the project.** CLAUDE.md §5 says an approved skill is always written to `.claude/skills/<skill-name>/SKILL.md` in this folder, in Claude Code and in the Claude app alike. Rules already live in §6 of the same file.
- **Existing skill moved in.** `hw03-session-log` was only saved in your Claude account. I copied it, unchanged, to `.claude/skills/hw03-session-log/SKILL.md`. The Skill registry now has a Location column and shows it as saved in the project.
- **Folder list updated.** `.claude/skills/` is added to the §10 folder structure, since it is a new top-level folder.

The account copy of `hw03-session-log` still exists; I can't remove it from here.
````

### AI actions
- Tools used: Read (account copy of the skill), device_bash (created `.claude/skills/hw03-session-log/SKILL.md`, edited CLAUDE.md, updated this log and the index).
- Files created / changed: `.claude/skills/hw03-session-log/SKILL.md` (created); `CLAUDE.md` (§5 skill and rule storage, skill registry, R-03, §10 folder structure); this log and `chat_sessions/README.md`.

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**
