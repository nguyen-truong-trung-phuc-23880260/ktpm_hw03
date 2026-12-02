# TC-GUI-006: Existing comments render with aligned delete icon, uniform dates and no overflow

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-10

## Module / Test type / Technique
GUI / GUI / Checklist (alignment, formatting) on existing data; the write part of NFR-GUI-10 is TC-GUI-007

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: existing comments (written by other testers) are only read.

## Test data
| Field | Value |
|---|---|
| Pages | `/articles/1?page=1`, `/articles/1?page=2`, `/articles/2` |
| Viewports | 375×812, 1280×800 |

## Test steps
1. Open each page and look at every comment row: position of the ✕ icon relative to the text, date format, empty comments, comments containing escaped markup.
2. Compare the date format and style across all rows.
3. Check no comment text runs outside its container at 375 px.

## Expected result
- The ✕ icon is aligned with its comment text in each row.
- Date style is uniform on all rows.
- No text overflows the comment area; empty comments do not break the row layout.

## Status / Related bugs
Fail / None (student: not a defect, accepted behaviour)
