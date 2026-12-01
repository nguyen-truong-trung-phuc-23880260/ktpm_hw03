# Requirements – Functional (HOME, NAV, ARTICLE, COMMENT, REGISTER, LOGIN, LOGOUT, ERR)

> Draft by AI (session 2026-12-02_requirements-analysis-buggy-build, Turn 2) – needs review.
> **Reference build: fixed** (https://nodejs1-fixed.ttbhanh.com/). Requirements describe what the fixed build is expected to do.
> `⚠ Fixed build deviates` = the fixed build, as observed, does not meet a requirement that rests on a convention
> (a possible remaining defect or a gap in the fix). Nothing here has been executed as a test (`NOT EXECUTED`).

| Field | Value |
|---|---|
| Module / area | Functional |
| Explored on | fixed build, 2026-12-02, built-in browser (Chromium) |
| Explored by | AI-assisted (session: `2026-12-02_requirements-analysis-buggy-build`) |

## Observed behaviour
See `feature-inventory.md`: 7 content routes (Home, 5 articles, 2 placeholders) and a comment board (post, delete with
confirm, newest-first, 3 per page, pager) plus an error page.

**Source values:** `Observed (fixed)` · `Assumed expectation – <basis>`
**Evidence key:** `INV` = `feature-inventory.md`; "HTTP" = same-origin request status/headers/body captured in this session (no screenshot files saved yet).

## HOME / NAV
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-HOME-01 | `/` returns 200 and shows 5 article cards (image, title link, summary) in order 1→5 | Observed (fixed) | High | INV Home; HTTP 200 |
| FR-HOME-02 | Each card's image and title open the matching `/articles/<n>` | Observed (fixed) | High | HTML links |
| FR-HOME-03 | Card summaries show plain text only (no visible markup) | Student Confirmed – users should not see markup | Medium | ⚠ Fixed build deviates: card 5 shows literal `<p>` |
| FR-HOME-04 | Every card image loads | Student Confirmed – broken image = defect | Medium | ⚠ Fixed build deviates: card 4 `/images/misson.jpeg` → 404 (`/images/mission.jpeg` exists) |
| FR-NAV-01 | Navbar on every page (incl. error pages) has logo→`/`, Home, Register, Login with correct hrefs | Observed (fixed) | High | HTTP bodies of all routes |
| FR-NAV-02 | The menu item for the current page is highlighted; none for non-menu pages | Observed (fixed): `setActiveMenu()` matches full URL | Medium | Verified on `/` and `/register`; articles/error pages **NOT EXECUTED**. Note: URL with a query string (`?page=2`) may lose highlight – verify |
| FR-NAV-03 | On narrow screens the menu collapses to a toggle that opens/closes the links | Observed (fixed, toggle present at 375 px) | Medium | Opening **NOT EXECUTED** |
| FR-NAV-04 | Footer shows copyright and build label on every page | Observed (fixed) | Low | HTTP bodies ("Build 1 (fixed)") |

## ARTICLE
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-ARTICLE-01 | `/articles/1`…`/5` return 200 with the title, image and body matching the Home card | Observed (fixed) | High | HTTP 200 ×5 |
| FR-ARTICLE-02 | Each article page has its own `<title>` (the article title); Register/Login have their own title | Observed (fixed) | Low | Titles: Design Research … Customer Support, Register, Login |
| FR-ARTICLE-03 | Article body is well-formed paragraphs | Student Confirmed – valid HTML | Low | ⚠ Fixed build deviates: article 5 starts without `<p>`; article 4 is a single block |
| FR-ARTICLE-04 | Brand name written consistently ("NodeJS") | Student Confirmed – consistency | Low | ⚠ "NodeJs" / "NodejS" in article 5 text |
| FR-ARTICLE-05 | A non-existent/invalid article id (`0`, `6`, `abc`) shows a "not found" page **with HTTP 404** | Student Confirmed – RFC 9110 §15.5.5 / avoid soft-404 | Medium | ⚠ Fixed build deviates: HTTP **200**, message "Request NOT found!" (unknown routes give 404 "Request not Found!") |
| FR-ARTICLE-06 | Invalid article ids do not cause a server error (no 5xx) | Student Confirmed – robustness | Medium | Observed OK on fixed build (200/no 500) – retest to confirm |

## COMMENT (list, post, delete, paging)
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-COMMENT-01 | An article page lists only its own comments, **newest first**, each with text and date-time | Observed (fixed): ids 75,74,73 on art. 1 | High | INV comment data |
| FR-COMMENT-02 | A visitor can post a comment (1–255 chars); afterwards it appears at the top of that article's first page | Observed (fixed): form `POST /comments`, `required`, `maxlength=255` | High | Form HTML; **NOT EXECUTED** (writes shared data) |
| FR-COMMENT-03 | An empty / whitespace-only comment is rejected (browser `required` **and** server side) | Observed (client) + Student Confirmed – never trust client validation (OWASP) | High | Client: `required`. Existing data has empty comments (ids 74, 70, 65, 49, 48) → server-side check unproven; **NOT EXECUTED** |
| FR-COMMENT-04 | Boundary: 255 chars accepted; 256 rejected/truncated with notice (BVA 0/1/254/255/256) | Observed (maxlength=255) + BVA | Medium | **NOT EXECUTED**; also test a direct POST bypassing `maxlength` |
| FR-COMMENT-05 | Special characters (`< > & " '`, emoji, Vietnamese diacritics) are stored and shown literally | Student Confirmed – correct encoding | Medium | Existing data shows `<script>`/`<img>` payloads displayed as escaped text; Vietnamese not re-checked on fixed; **NOT EXECUTED** |
| FR-COMMENT-06 | The comment is attached to the article given by hidden `articleId` | Observed (fixed) | High | **NOT EXECUTED** |
| FR-COMMENT-07 | Clicking ✕ shows `confirm("Delete comment?")`; **OK** deletes only that comment and returns to the same article; **Cancel** changes nothing | Observed (fixed): `onDeleteComment` → `preventDefault()` then submit on OK | High | Code read (`/js/main.js`); **NOT EXECUTED** |
| FR-COMMENT-08 | Only authorised users may delete a comment | Student Confirmed – OWASP A01 | High | ⚠ Fixed build deviates: delete forms are shown to anonymous visitors; no auth exists. See NFR-SEC-03 |
| FR-COMMENT-09 | Pagination: 3 comments per page; Prev/Next/number links move exactly one page; Prev disabled on page 1; links point to correct pages | Observed (fixed): `1·2·3`, `2·3·4`, `3·4·5`, Next = page+1 | High | HTTP; sliding window |
| FR-COMMENT-10 | Pager is shown only when there is more than one page | Observed (fixed) | Low | Articles 2–5 show no pager |
| FR-COMMENT-11 | Invalid `page` (`0`, `-1`, `abc`, `1.5`) falls back to page 1 | Observed (fixed) | Medium | HTTP: all return page 1 |
| FR-COMMENT-12 | `page` beyond the last page shows the last page or a clear "no more comments" state; Next disabled on last page | Student Confirmed – standard pager | Medium | ⚠ Fixed build deviates: `page=999` → empty list, `Prev(998) · 10 · 11 · 12 · Next(1000)` |
| FR-COMMENT-13 | Posting a 4th comment on a 3-comment article creates page 2; order stays consistent across pages | Derived from FR-COMMENT-01/09 | Medium | **NOT EXECUTED** |
| FR-COMMENT-14 | Long unbroken text wraps inside its block (no horizontal overflow) | Observed (fixed): `word-wrap: break-word` | Low | **NOT EXECUTED** |
| FR-COMMENT-15 | `GET /comments` and `GET /comments/<id>` are not usable routes (only POST) | Student Confirmed – RFC 9110 | Low | `OPTIONS /` → `Allow: GET,HEAD`; routes **NOT EXECUTED** |

## REGISTER / LOGIN / LOGOUT
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-REGISTER-01 | `/register` reachable from the navbar; shows heading and "under construction" text; menu item highlighted | Observed (fixed) | Medium | HTTP 200; active class verified |
| FR-REGISTER-02 | No registration form is offered | Observed (fixed) | Medium | No `<form>` |
| FR-LOGIN-01 | `/login` reachable from the navbar; shows heading and "under construction" text | Observed (fixed) | Medium | HTTP 200 |
| FR-LOGIN-02 | No login form; visiting creates no session/cookie | Observed (fixed) | Medium | No `<form>`; `document.cookie` empty |
| FR-LOGOUT-01 | No logout feature (`/logout` → 404) | Observed (fixed) | Low | HTTP 404 |

## ERR (error handling)
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-ERR-01 | Unknown routes return HTTP 404 with a friendly page that keeps navigation and footer | Observed (fixed) | Medium | "Request not Found!" |
| FR-ERR-02 | Error pages reveal no stack traces/paths/internals | Student Confirmed – OWASP WSTG-ERRH | Medium | Generic text only |
| FR-ERR-03 | Error wording is consistent across error types | Student Confirmed – consistency | Low | ⚠ "Request NOT found!" (invalid article) vs "Request not Found!" (unknown route) |

## Out of scope
- Accounts, authentication and sessions – not implemented on the fixed build.
- Article authoring/admin – no UI.
- Posting/deleting real data was not done during analysis; those conditions become test cases with clearly labelled test comments.
