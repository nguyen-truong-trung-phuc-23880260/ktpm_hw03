# Chat session: 2026-12-02_requirements-analysis-buggy-build

| Field | Value |
|---|---|
| Session name | 2026-12-02_requirements-analysis-buggy-build |
| Started | 2026-12-02 00:28 (UTC+07) |
| Ended | 2026-12-02 00:55 (UTC+07) |
| Model(s) | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Interface | Claude app (Claude Code harness, built-in browser + device folder) |
| Human | *(student to fill)* |
| Phase / task | 1. Test analysis – feature inventory + requirements (Functional, GUI, Usability, Security, Performance). Turn 1 used the buggy build by mistake; Turn 2 redone on the fixed build (reference build for requirements) |
| Related IDs | Turn 2 (current): FR-HOME/NAV/ARTICLE/COMMENT/REGISTER/LOGIN/LOGOUT/ERR (37), NFR-GUI-01…14, NFR-USA-01…15, NFR-SEC-01…18, NFR-PERF-01…12 (Turn 1 set was deleted by the student) |
| Files created / changed | `requirements/feature-inventory.md`, `requirements/functional.md`, `requirements/gui.md`, `requirements/usability.md`, `requirements/security.md`, `requirements/performance.md` (created in Turn 1, deleted by the student, re-created in Turn 2 from the fixed build); `chat_sessions/README.md` (row added); `CLAUDE.md` (R-02 added) |

## Session summary
The student asked for a deep investigation of the buggy build and requirements for Functional, GUI, Usability, Security and Performance. The AI explored the site read-only, found that Register/Login are placeholders and that comments are the real feature, and wrote a feature inventory plus five requirement files with sources and suspected deviations. Nothing was executed as a test and no data was written to the SUT. The student then said the fixed build should be the requirements reference, deleted the Turn 1 files, and the AI redid the investigation on the fixed build (Turn 2) and rewrote all six files.

## Skill / rule candidates
| Type | Proposed name / rule text | Why this session qualifies | Human decision |
|---|---|---|---|
| Rule | R-02: Do not write to the shared SUT hosts (post/delete comments) without the student's explicit go-ahead | Judgement call made this session; should apply to every session | Approved (student, Turn 3) – added to CLAUDE.md §6 |

---

## Turn 1
**Time:** 2026-12-02 00:28 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
Go to the SUT buggy build website, do deep investigate, analyze and write SUT's requirement in these area: Functional, GUI, Usability, Security, Performance.
````

### Response (AI, verbatim)
````markdown
I explored the buggy build and wrote the requirements for all five areas. The main surprise is that **Register and Login are not implemented**: both pages only say "This page is under construction", so there is no form, session or logout. The real interactive feature is the **article comment board** (post, delete, paging), which CLAUDE.md §1 did not list. You may want to update §1/§8 and the module list.

Nothing was written to the site. I read pages, headers, HTML, timings and the console, and did not post or delete any comment or send any attack payload. Those are marked `NOT EXECUTED` for the execution phase.

**Files in `requirements/`** (90 requirement rows in total)
- `feature-inventory.md`: routes, components, comment data and pager probes
- `functional.md`: `FR-HOME / NAV / ARTICLE / COMMENT / REGISTER / LOGIN / LOGOUT / ERR`
- `gui.md`: `NFR-GUI-01…13`
- `usability.md`: `NFR-USA-01…15`
- `security.md`: `NFR-SEC-01…16`
- `performance.md`: `NFR-PERF-01…12`

**Suspected defects seen on the buggy build** (not confirmed as tests yet):
- Home card 4 image `/images/misson.jpeg` returns 404, so it shows as a broken image.
- Home card 5 summary shows a literal `<p>`.
- `/articles/0`, `/6` and `/abc` return **500** instead of 404.
- Comment pager "Next" is built as a string (`2→21`, `0→01`, `abc→abc1`). Article 4 has Next enabled with no comments.
- Empty comments exist in the data (ids 19, 20, 211), which suggests empty input is accepted.
- Anonymous visitors see delete buttons, and the forms have no CSRF token.
- No security headers; the server discloses `nginx/1.24.0` and `X-Powered-By: Express`; Bootstrap 3.3.6 and jQuery 2.2.3 are old.
- No `alt` on content images, the comment label is not bound to its input, and grey text is about 3.95:1 contrast.
- Every page has the same `<title>`, there is no `<h1>`, and the favicon returns 404.
- HTML, CSS and JS are not compressed, and static files have `max-age=0`.

**Please review**
- Every requirement is tagged `Observed` or `Assumed expectation – <basis>`. The assumed ones, especially the proposed performance targets (page load ≤ 2 s, TTFB ≤ 600 ms), need your approval.
- I could not check the HTTP→HTTPS redirect, the certificate or `Set-Cookie`, because the browser pane only reaches HTTPS and my shell is blocked by the network allowlist. Cross-browser rendering and most viewports are also unchecked.
- No screenshot files were saved, so evidence is the HTTP/DOM observations; save screenshots when you reproduce.

Per CLAUDE.md §5, I'd propose one rule: "Don't write to the shared SUT (post/delete comments) during analysis without the student's go-ahead." I haven't added it. The session log is in `chat_sessions/2026-12-02_requirements-analysis-buggy-build.md`.
````

### AI actions
- Tools used: built-in browser (navigate, get_page_text, javascript_tool for same-origin fetch/DOM/Performance API, screenshots at desktop and 375x812, console read); device shell (folder read/write; outbound curl to the SUT was refused by the network allowlist).
- Pages/URLs visited (GET only): `/`, `/register`, `/login`, `/articles/1-5`, `/articles/0|6|abc`, `?page=` probes on `/articles/4` and `/articles/1`, `/logout`, `/profile`, `/dashboard`, `/admin`, `/robots.txt`, static css/js/images, `OPTIONS /`.
- No POST requests were sent; no data on the SUT was changed.
- Files created: `requirements/feature-inventory.md`, `functional.md`, `gui.md`, `usability.md`, `security.md`, `performance.md`; `chat_sessions/2026-12-02_requirements-analysis-buggy-build.md` (+ index row).
- Evidence produced: none saved as files (observations only; screenshots taken in-session were not saved).

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 2
**Time:** 2026-12-02 00:39 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
My mistake when I said use the buggy build for requirement. It should be the fixed build that we want to use for requirements. Do the investigation and write it again. For a clean re-evaluate, I deleted all the requirement md file that you created.
````

### Response (AI, verbatim)
````markdown
I redid the investigation on the **fixed build** and rewrote the requirements from scratch. The buggy build was not used as a source this time. There are 96 requirement rows across five area files, plus a new feature inventory.

The big picture is unchanged: **Register and Login are still "under construction"** on the fixed build. The real interactive feature is the comment board, so `COMMENT` and `ERR` are proposed new modules (CLAUDE.md §1/§8 still lists the old hypothesis).

**What the fixed build does** (now written as the expected behaviour):
- Comment form has `required` and `maxlength=255`.
- Delete asks `Delete comment?` and only submits on OK.
- Comments are shown newest first, 3 per page. The pager is arithmetically correct, and invalid `page` values (`0`, `-1`, `abc`, `1.5`) fall back to page 1.
- Stored `<script>` and `<img onerror>` comments show as escaped text (read-only observation).
- Invalid article ids no longer return 500.
- Article, Register and Login pages have their own `<title>`.
- The current menu item is highlighted.
- The favicon loads.

**Things that still look wrong on the fixed build** (flagged `⚠ Fixed build deviates`, not yet confirmed as tests):
- Home card 4 image `/images/misson.jpeg` is still 404 (the file `/images/mission.jpeg` exists).
- Home card 5 still shows a literal `<p>`.
- Invalid article ids (`0`, `6`, `abc`) return **HTTP 200** with "Request NOT found!" instead of 404, and the wording differs from the unknown-route message.
- `?page=999` gives an empty list with Next still enabled.
- Empty comments exist in the data (ids 74, 70, 65, 49, 48). The browser blocks empty input, but server-side validation is unproven.
- Anonymous visitors still see delete buttons, and there is no CSRF token.
- There are no security headers, and the server discloses `nginx/1.24.0` and `X-Powered-By: Express`.
- Bootstrap 3.3.6 and jQuery 2.2.3 are old, and nothing is compressed or cached.
- No `alt` on images, the comment label is not bound to its input, and grey text is about 3.95:1 contrast.
- Justified text looks uneven at 375 px.

**Files in `requirements/`:** `feature-inventory.md`, `functional.md` (37 rows), `gui.md` (14), `usability.md` (15), `security.md` (18), `performance.md` (12).

Nothing was written to the site: no comment was posted or deleted and no attack payload was sent. Those conditions are `NOT EXECUTED`. The HTTP→HTTPS redirect, the certificate and `Set-Cookie` are not verified, because the browser pane only reaches HTTPS and my shell is blocked by the network allowlist. The comments on this build were written by other testers, so I treated them as read-only. No screenshot files were saved.

Please review the `Assumed expectation` rows and the proposed performance targets (page load ≤ 2 s, TTFB ≤ 600 ms). The earlier proposed rule about not writing to the shared SUT during analysis is still pending your decision. Turn 2 is logged in the same session file.
````

### AI actions
- Tools used: built-in browser (navigate, javascript_tool for same-origin GET/OPTIONS fetches, DOM and Performance API, screenshot at 375x812, resize_window, console not re-read); device shell for folder read/write.
- URLs visited (GET/OPTIONS only) on `nodejs1-fixed.ttbhanh.com`: `/`, `/register`, `/login`, `/articles/1-5`, `/articles/0|6|abc`, `?page=` probes on `/articles/1` and `/articles/4`, `/logout`, `/profile`, `/admin`, `/robots.txt`, static css/js/images, favicon variants, `OPTIONS /`.
- No POST requests; no data on the SUT was changed. Buggy build not used for this turn.
- Files created (after the student deleted the earlier set): `requirements/feature-inventory.md`, `functional.md`, `gui.md`, `usability.md`, `security.md`, `performance.md`.
- Evidence produced: none saved as files (HTTP/DOM observations only).

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**

---

## Turn 3
**Time:** 2026-12-02 00:54 (UTC+07) · **Model:** Claude Sonnet 5.5

### Prompt (human, verbatim)
````text
I approve the not write to shared site rule
with "Assumed expectation", what should I do to it? If the assumption is correct, remove the "Assumed expectation", if not, I write the expectation myself?
````

### Response (AI, verbatim)
````markdown
Rule R-02 is now in CLAUDE.md §6: don't write to the shared SUT hosts (post or delete comments) without your explicit go-ahead, and read-only is the default. I also recorded your approval in the session log.

**Keep the label, but change it once you've checked it.** Don't just delete "Assumed expectation". Rule 3 (Evidence-Based) and the AI Audit Report need to show where each requirement came from and that a human verified it. Also, "the assumption is correct" should mean you checked it, not just that you agree with it.

- **The assumption is correct.** Change the Source to something like `Confirmed by student – <how you checked>`. For example: `Confirmed – WCAG 1.4.3 requires 4.5:1; measured 3.95:1 with axe`. The original basis stays visible and you add what you verified.
- **The assumption is wrong or only partly right.** Yes, rewrite the requirement text yourself and set the Source to `Student-defined – <reason>`. For example, you may decide a soft-404 (HTTP 200 on an invalid id) is acceptable for this site. If a row doesn't apply, remove it and note why in the file.
- **You can't decide yet.** Leave it as `Assumed expectation`. A test run can settle it, and Phase 1's gate is that you confirm every requirement against the live site.

The `⚠ Fixed build deviates` notes aren't requirements, they're my observations. Keep them until you've reproduced the behaviour, then they become test results or bug reports later. If you'd like a clearer review trail, I can add a **Review** column (`Pending / Confirmed / Edited / Dropped`) to the requirement files and the template. That changes the template, so I haven't done it without asking.
````

### AI actions
- Tools used: device shell (edit `CLAUDE.md`, append to this log). No browser or SUT access.
- Files changed: `CLAUDE.md` (§6 Learned rules: added R-02, approved by the student in this turn); this session log.

### Human review
- **Decision:** Pending
- **What I checked and how:**
- **What I changed:**
