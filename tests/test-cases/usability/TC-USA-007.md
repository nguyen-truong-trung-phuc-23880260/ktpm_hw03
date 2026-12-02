# TC-USA-007: Heading structure

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: the analysis saw on the fixed build that Home and article pages have no `h1` (they use `h2`). The expected result follows the requirement.

## Requirement ID
NFR-USA-12

## Module / Test type / Technique
HOME, ARTICLE / Usability (accessibility) / WCAG 1.3.1 and 2.4.6 checklist on the heading outline of each page type.

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- Read-only.

## Test data
| Field | Value |
|---|---|
| Pages | `<base>/`, `<base>/register`, `<base>/login`, `<base>/articles/1`, `<base>/articles/3` |

## Test steps
1. On each page list all headings (`h1`..`h6`) in document order with their text.
2. Count the `h1` elements and check the levels do not skip (e.g. `h1` then `h3`).

## Expected result
Each page has exactly one descriptive `h1` and a logical heading hierarchy without skipped levels (NFR-USA-12).

## Status / Related bugs
Not Run / None
