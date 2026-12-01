# Requirements – Usability (NFR-USA)

> Draft by AI (session 2026-12-02_requirements-analysis-buggy-build, Turn 2) – needs review.
> **Reference build: fixed.** `⚠ Fixed build deviates` = observed on the fixed build, contradicting the requirement.

| Field | Value |
|---|---|
| Module / area | Usability & basic accessibility |
| Explored on | fixed build, 2026-12-02, DOM/CSS inspection; no Lighthouse/axe run yet |
| Explored by | AI-assisted (session: `2026-12-02_requirements-analysis-buggy-build`) |
| Technique basis | Nielsen's heuristics (H1 status, H4 consistency, H5 error prevention, H9 recovery), WCAG 2.1 A/AA basics, task-based walkthrough |

## Observed behaviour
5-link navigation with current-page highlight; unique page titles for articles/Register/Login; comment form with
`required` and 255-char limit; delete asks for confirmation; Register/Login explain they are under construction.

## Requirements / test conditions
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-USA-01 | A first-time visitor reaches any article from Home in ≤ 2 clicks and can return Home via logo/menu | Assumed expectation – learnability | Medium | Structure supports it; walkthrough **NOT EXECUTED** |
| NFR-USA-02 | The user always knows where they are: highlighted menu item, distinct page titles | Observed (fixed) + H1 | Medium | Active menu + titles verified on several pages; Home/error pages share "NodeJS Website" |
| NFR-USA-03 | Unavailable features (Register/Login) are explained and give a way forward/back | Assumed expectation – H1/H9 | Medium | Message present; no link back/alternative; typo "comeback" |
| NFR-USA-04 | After posting, the user sees the result (comment on page 1) or a confirmation | Assumed expectation – H1 | High | **NOT EXECUTED** |
| NFR-USA-05 | Invalid comment input (empty, too long) gives a clear message and keeps typed text | Observed (browser `required`/`maxlength`) + H5/H9 | High | Native browser behaviour; server-side message unknown; **NOT EXECUTED** |
| NFR-USA-06 | Delete is confirmed and cancellable | Observed (fixed): `confirm("Delete comment?")` | High | **NOT EXECUTED** |
| NFR-USA-07 | Delete (✕) control has an accessible name/tooltip | Assumed expectation – WCAG 4.1.2 | Medium | ⚠ Fixed build deviates: icon-only button, no `aria-label`/`title` |
| NFR-USA-08 | Comment field has a programmatically associated label | Assumed expectation – WCAG 1.3.1/3.3.2 | Medium | ⚠ Fixed build deviates: `label for="comment"` but input has no `id` |
| NFR-USA-09 | Content images have `alt` text (or empty alt if decorative); links have an accessible name | Assumed expectation – WCAG 1.1.1, 2.4.4 | Medium | ⚠ Fixed build deviates: 5/5 images no `alt`; image link has no text |
| NFR-USA-10 | Normal text contrast ≥ 4.5:1 | Assumed expectation – WCAG 1.4.3 | Medium | ⚠ grey `#808080` on white ≈ 3.95:1 (calculated; verify with axe) |
| NFR-USA-11 | Keyboard-operable with visible focus and logical order; hamburger focusable | Assumed expectation – WCAG 2.1.1, 2.4.7 | Medium | **NOT EXECUTED** |
| NFR-USA-12 | One descriptive `<h1>` and logical heading hierarchy per page | Assumed expectation – WCAG 1.3.1, 2.4.6 | Low | ⚠ Fixed build deviates: Home/articles have no `h1` (`h2` used) |
| NFR-USA-13 | Pager is understandable and consistent: current page marked, correct targets, out-of-range handled | Observed (fixed) + H4 | Medium | Core OK; ⚠ page beyond last has no "no more comments" cue |
| NFR-USA-14 | Error pages say what happened and how to continue; same wording style | Assumed expectation – H9 | Low | ⚠ "Request NOT found!" vs "Request not Found!" |
| NFR-USA-15 | Text readable: size ≥ 16 px, no layout break at 200 % zoom; justified text does not impair reading on mobile | Assumed expectation – WCAG 1.4.4/1.4.10 | Low | 18 px/1.65; justified text shows wide gaps at 375 px; zoom **NOT EXECUTED** |

## Out of scope
- Formal user studies; real screen-reader testing (only DOM/automated checks); localisation (English only).
