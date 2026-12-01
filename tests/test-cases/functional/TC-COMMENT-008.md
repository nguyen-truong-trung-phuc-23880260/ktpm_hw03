# TC-COMMENT-008: The `page` parameter: invalid values fall back to page 1, out-of-range values are handled

## Requirement ID
FR-COMMENT-11, FR-COMMENT-12

## Module / Test type / Technique
Comment / Functional / Equivalence Partitioning + Boundary Value Analysis on `page` (invalid / valid / beyond last)

## Preconditions
- Article 1 has several pages (last page number known from TC-COMMENT-007)
- Read-only test
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Invalid | `?page=0`, `-1`, `abc`, `1.5` |
| Valid | `?page=2` |
| Last page | `?page=<N>` (N = last), `?page=<N+1>`, `?page=999` |

## Test steps
1. Open `/articles/1?page=<value>` for each invalid value: check page 1 is shown and Prev is disabled.
2. Open the last page `?page=N`: check the comments and that Next is disabled.
3. Open `?page=N+1` and `?page=999`: note the list content and the pager.

## Expected result
- Invalid values behave like page 1.
- A page beyond the last shows the last page or a clear "no more comments" state, with Next disabled on the last page; no HTTP 5xx.

> Note: Analysis observed on the fixed build: `page=999` → empty list, `Prev(998) · 10 · 11 · 12 · Next(1000)` with Next enabled. Expectation is `Student Confirmed` (standard pager).

## Status / Related bugs
Not Run / None
