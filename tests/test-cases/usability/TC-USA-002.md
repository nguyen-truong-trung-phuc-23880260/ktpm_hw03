# TC-USA-002: Messages for unavailable features and error pages

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: the requirement says the fixed build's wording is "Request NOT found!" (invalid article id) vs "Request not Found!" (unknown route) and "comeback" in the under-construction text; the expected result below is derived from the requirement (consistent, clear, way forward), not from that wording.

## Requirement ID
NFR-USA-03, NFR-USA-14

## Module / Test type / Technique
NAV / Usability / Nielsen H1 + H9 (help users recover) heuristic checklist on message text. Both requirements judge whether a message says what happened and how to continue, so one pass over all message pages fits.

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- Read-only: only GET requests.

## Test data
| Field | Value |
|---|---|
| Under-construction pages | `<base>/register`, `<base>/login` |
| Error pages (invalid id) | `<base>/articles/0`, `<base>/articles/6`, `<base>/articles/abc` |
| Error pages (unknown route) | `<base>/nonexistent` |

## Test steps
1. Open `<base>/register` and `<base>/login`. Record the message text and whether the page offers a link or hint to go back or to an alternative.
2. Open each error page in the test data. Record the message text, wording and capitalisation, and whether it offers a way to continue (link, menu).
3. Read each message for spelling and clarity.

## Expected result
- Register and Login explain that the feature is not available and give the user a way forward (visible menu or link back) (NFR-USA-03).
- Error pages state what happened (page or article not found) and how to continue; the same style and wording is used for both kinds of not-found (NFR-USA-14).
- Messages contain no spelling mistakes.

## Status / Related bugs
Not Run / None
