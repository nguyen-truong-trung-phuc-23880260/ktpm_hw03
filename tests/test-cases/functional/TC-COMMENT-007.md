# TC-COMMENT-007: Comment list is scoped per article, newest first, with correct 3-per-page paging

## Requirement ID
FR-COMMENT-01, FR-COMMENT-09, FR-COMMENT-10

## Module / Test type / Technique
Comment / Functional / Use-case testing + Boundary Value Analysis on page position (first / middle / last page)

## Preconditions
- Article 1 has at least 4 pages; articles 2–5 have at most 1 page
- Read-only test (no data written)
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Multi-page article | `<base>/articles/1` |
| Single-page articles | `/articles/2` … `/articles/5` |

## Test steps
1. On `/articles/1` page 1: check max 3 comments, each with text and date-time, ids descending (newest first), and the pager.
2. Check page 1: Prev is disabled; click Next and verify page 2 is shown and its comments are older than those on page 1.
3. Click a page number in the pager and verify the right page opens; use Prev to go back one page.
4. Go to the last page and check the Next button state and that no comment is repeated or skipped across pages.
5. Open `/articles/2` … `/articles/5`: check only their own comments are listed and the pager is hidden when there is one page.

## Expected result
- Max 3 comments per page, newest first, each with text and date-time; comments belong to the opened article only.
- Prev/Next/number links move exactly one page / to the right page; Prev disabled on page 1.
- No pager when there is only one page.

## Status / Related bugs
Not Run / None
