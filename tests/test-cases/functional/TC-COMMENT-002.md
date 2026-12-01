# TC-COMMENT-002: Empty and whitespace-only comments are rejected by the browser and by the server

## Requirement ID
FR-COMMENT-03

## Module / Test type / Technique
Comment / Functional / Equivalence Partitioning (valid text / empty / whitespace-only) + error guessing (bypass client validation)

## Preconditions
- DevTools available (to remove `required` or send a direct POST)
- **Writes to the shared SUT** – run only with the student's explicit go-ahead (Rule R-02). Every test comment starts with its TC ID, e.g. `[HW03-TC-COMMENT-001]`.
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Empty | `` (nothing) |
| Whitespace | `   ` (3 spaces) |
| Direct POST body | `comment=&articleId=1` and `comment=%20%20%20&articleId=1` |

## Test steps
1. On `/articles/1` click Post with an empty field: note the browser message (client `required`).
2. Type 3 spaces and click Post: note what happens.
3. In DevTools remove the `required` attribute (or send the POST in Console with `fetch`), then submit the empty and the whitespace-only comment.
4. Reload `/articles/1` and check whether a new empty comment was added; note total count before and after.

## Expected result
- The browser blocks the empty submit.
- The server also rejects empty / whitespace-only comments (error message or ignored); no empty comment appears in the list.

> Note: Existing data already has empty comments (ids 74, 70, 65, 49, 48), so server-side validation is unproven. Whitespace-only handling is an assumed expectation (basis: whitespace is not meaningful content).

## Status / Related bugs
Not Run / None
