# TC-GUI-004: Typography is consistent across pages

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-07

## Module / Test type / Technique
GUI / GUI / Checklist (consistency): compare computed styles of equivalent elements across page types

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.

## Test data
| Field | Value |
|---|---|
| Pages | `/`, `/articles/1`, `/articles/3`, `/register`, `/login`, `/no-such-page` |
| Elements | page heading (h1/h2), body text, links, navbar items, footer |

## Test steps
1. On each page record the heading levels used (h1/h2/…) and the computed font-family, font-size and colour of the main heading and body text.
2. Compare the same element type across pages.
3. Record whether the declared font is the one actually rendered.

## Expected result
Equivalent elements use the same heading level, size, font and colour on all pages; the rendered font matches the declared one.

> Note: the requirements list h1 70 px on Register/Login versus h2 25 px elsewhere, no h1 on Home, and an unloaded declared font as things to verify. The expected result follows the consistency checklist, not the fixed build.

## Status / Related bugs
Fail / BUG-025, BUG-026
