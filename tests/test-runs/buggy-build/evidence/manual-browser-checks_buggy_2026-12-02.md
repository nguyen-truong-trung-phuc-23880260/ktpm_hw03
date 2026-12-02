# Manual browser checks – buggy build (2026-12-02)

**Method:** The Playwright scripts could not be run in the AI sandbox (no browser, SUT blocked), so the AI ran the same
checks as the scripts of TC-ARTICLE-001, TC-ARTICLE-002, TC-ERR-001, TC-NAV-001 and TC-NAV-003 by JavaScript in the
built-in browser pane on https://nodejs1.ttbhanh.com (GET requests and a same-origin iframe only; nothing written).
**This is not a Playwright run and has no screenshots.** The student should confirm these results (re-run the fixed scripts).

| TC | Result | Observation |
|---|---|---|
| TC-ARTICLE-001 | Fail | `/articles/1..5` return 200; heading, image and body match the Home card. Browser-tab title is "NodeJS Website" on all five articles, `/register` and `/login` (expected: Design Research, Web & Mobile, Usability, Our Mission, Customer Support, Register, Login). |
| TC-ARTICLE-002 | Fail | Article 4 body has no `<p>` (one block, 0 paragraphs). Article 5 body starts without an opening `<p>` (5 opened, 6 closed). Brand spelling: article 3 "NodeJs"; article 5 "NodeJs" and "NodejS"; articles 1 and 2 only "NodeJS". |
| TC-ERR-001 | Fail | `/no-such-page`, `/a/b/c`, `/articles/1/extra`, `/%3Cscript%3E` → 404 "Request not Found!" with navbar and footer, no internal details. `/%00` → 400, bare nginx page (no navbar/footer). `/articles/abc` → 500 "Internal Server Error!" (see BUG-001), so the wording is not the same for all error types. |
| TC-NAV-001 | Pass | Logo → `/`, Home `/`, Register `/register`, Login `/login`, copyright and a footer label ("Build 1") on `/`, `/articles/1`, `/register`, `/login`, `/no-such-page`. The label does not contain "buggy" (assumed expectation). |
| TC-NAV-003 | Pass | 1200 px and 768 px: links inline, no toggle. 375 px: links hidden, toggle shown; opens (class `in`) and closes again when the transition is allowed to finish. The earlier failure was a script timing problem (script fixed). |
