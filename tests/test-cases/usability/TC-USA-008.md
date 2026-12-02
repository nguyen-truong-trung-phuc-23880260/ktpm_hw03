# TC-USA-008: Comment pager is understandable and consistent

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: the analysis saw on the fixed build that a page beyond the last shows an empty list with no "no more comments" cue and Next still enabled. The expected result follows the requirement. Article 1 is assumed to have at least 4 pages of comments (other testers' data, may change).

## Requirement ID
NFR-USA-13

## Module / Test type / Technique
COMMENT / Usability / BVA on the page parameter (first, middle, last, beyond last, invalid) combined with Nielsen H4 (consistency) and H1 (status).

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- Read-only (GET only).

## Test data
| Field | Value |
|---|---|
| Base URL | `<base>/articles/1` |
| Page values | `?page=1`, `?page=2`, last real page, `?page=999`, `?page=0`, `?page=abc` |

## Test steps
1. Open each page value; record the pager buttons (Prev, numbers, Next), which one is marked current, and their link targets.
2. Click Next and Prev and number links and confirm each goes to the page it names.
3. On `?page=999`, `?page=0` and `?page=abc` record what the user sees (empty list, message, fallback page).

## Expected result
The current page is clearly marked, every pager link goes to the page it names, Prev/Next are disabled at the ends, and a page that does not exist is explained (message or fallback) instead of an unexplained empty list (NFR-USA-13).

## Status / Related bugs
Not Run / None
