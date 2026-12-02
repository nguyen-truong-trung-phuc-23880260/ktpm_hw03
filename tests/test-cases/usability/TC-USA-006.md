# TC-USA-006: Keyboard operation, focus visibility and order

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: NFR-USA-11 has never been executed on any build.

## Requirement ID
NFR-USA-11

## Module / Test type / Technique
NAV, COMMENT / Usability (accessibility) / WCAG 2.1.1 and 2.4.7 keyboard checklist: walk the page with Tab only.

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- Read-only: the comment form is reached but not submitted (no write). Pointing devices are not used.

## Test data
| Field | Value |
|---|---|
| Desktop page | `<base>/articles/1` at 1280x800 |
| Mobile page | `<base>/` at 375x812 (hamburger menu) |

## Test steps
1. On `<base>/articles/1` press Tab repeatedly from the top; record the order of focused elements and whether each focus is visible.
2. Check that the menu links, the comment field, the Post button, the delete buttons and the pager links are all reachable. Do not press Enter on Post or delete.
3. At 375x812 on `<base>/`: reach the hamburger toggle by Tab and open it with Enter or Space; reach a menu link.

## Expected result
All interactive elements are reachable and operable by keyboard in a logical order, each focused element shows a visible focus indicator, and the hamburger toggle is focusable and opens the menu (NFR-USA-11).

## Status / Related bugs
Not Run / None
