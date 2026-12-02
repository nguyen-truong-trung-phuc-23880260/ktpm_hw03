# TC-GUI-007: Long and unbroken comment text wraps inside the comment area

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-10

## Module / Test type / Technique
GUI / GUI / Error guessing (boundary: 255-character maxlength, text without spaces)

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- **Writes to the SUT: needs the student's explicit go-ahead (R-02)**; run only with `--allow-writes`.
- Test label prefix `[HW03-TC-GUI-007]` on every comment posted; delete only the comments this case created.

## Test data
| Field | Value |
|---|---|
| Comment A | `[HW03-TC-GUI-007] ` + 230 × `W` (one unbroken word, total ≤ 255) |
| Comment B | `[HW03-TC-GUI-007] ` + repeated words up to 255 characters |
| Article / viewports | `/articles/5`; 375×812 and 1280×800 |

## Test steps
1. Post comment A on `/articles/5`; load the page and check wrapping at both viewports (horizontal scroll, overflow, overlap with ✕).
2. Post comment B and repeat the check.
3. Delete both comments created by this case (confirm dialog OK).

## Expected result
Long text wraps within the comment area at both viewports; no horizontal scroll, overlap or cut-off; the ✕ icon stays aligned.

## Status / Related bugs
Fail / BUG-029
