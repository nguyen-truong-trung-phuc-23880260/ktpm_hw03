# TC-GUI-005: Pager shows current page and disabled Prev/Next correctly

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-09

## Module / Test type / Technique
GUI / GUI / Boundary value analysis on the page parameter (first, middle, last, beyond last): the pager renders differently at the boundaries

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.
- Article 1 has several comment pages (at least 4 on the fixed build; verify the count on the build under test).

## Test data
| Field | Value |
|---|---|
| Pages | `/articles/1?page=1`, `?page=2`, `?page=3`, the last real page, `?page=999` |
| Single-page article | `/articles/4` |

## Test steps
1. Open each URL and look at the pager: which number is highlighted, and whether Prev/Next are visibly greyed out and not clickable where there is no target.
2. Find the last real page of article 1 (follow Next) and check whether Next is disabled there.
3. Open `/articles/4` and check no pager is shown.

## Expected result
- The current page number is visibly highlighted.
- Prev is visibly disabled on page 1 and Next on the last page.
- No pager on single-page articles.

> Note: the last-page Next state was not observed on the fixed build, and the `page=999` pager showed Next enabled (FR-COMMENT-12). The last page number is found while running.

## Status / Related bugs
Fail / BUG-027, BUG-028
