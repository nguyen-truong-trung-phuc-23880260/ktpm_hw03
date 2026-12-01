# TC-ERR-001: Unknown routes give a friendly 404 page without internal details and with consistent wording

## Requirement ID
FR-ERR-01, FR-ERR-02, FR-ERR-03

## Module / Test type / Technique
Error handling / Functional / Equivalence Partitioning on error triggers (unknown path, deep path, special characters) + error guessing

## Preconditions
- Read-only test
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| URLs | `/no-such-page`, `/a/b/c`, `/articles/1/extra`, `/%00`, `/<script>` |
| Compare with | invalid article id page: `/articles/abc` |

## Test steps
1. Open each URL and note the HTTP status and message.
2. Check the navbar and footer are still shown on the error page.
3. Check the page shows no stack trace, file path, framework name or error code detail (also in the HTML source).
4. Compare the wording/capitalisation of the unknown-route message with the invalid-article message.

## Expected result
- All unknown routes return HTTP 404 with a friendly page that keeps navbar + footer.
- No internal details are exposed.
- Error wording and capitalisation are the same for all error types.

> Note: Analysis observed on the fixed build: "Request not Found!" (unknown route) vs "Request NOT found!" (invalid article). Wording consistency is `Student Confirmed`. Harmless probes only (CLAUDE.md §9).

## Status / Related bugs
Not Run / None
