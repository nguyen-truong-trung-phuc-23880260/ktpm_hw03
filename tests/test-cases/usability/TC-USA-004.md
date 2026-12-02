# TC-USA-004: Error prevention and message for invalid comment input

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: the browser's native `required`/`maxlength` stop empty and over-long input before the server sees it. Whether the server shows a clear message is unknown (requirement says so), so step 3 sends the data directly and is optional.

## Requirement ID
NFR-USA-05

## Module / Test type / Technique
COMMENT / Usability / Equivalence Partitioning (empty / valid / over 255 chars) combined with Nielsen H5 (error prevention) and H9 (recover from errors).

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- Steps 1-2 are client-side only and write nothing. **Step 3 sends a POST to the shared SUT and needs the student's explicit go-ahead (rule R-02)**; any comment created carries `[HW03-TC-USA-004]` and is deleted afterwards.

## Test data
| Field | Value |
|---|---|
| Article | `<base>/articles/2` |
| Empty input | (nothing) |
| Too long input | 256 characters, starting with `[HW03-TC-USA-004]` then `x` repeated |
| Typed text to keep | `[HW03-TC-USA-004] keep me` |

## Test steps
1. Leave the comment field empty and click Post. Record what the user sees (message, focus).
2. Paste the 256-character text; record how many characters the field accepts and whether the user is told about the limit.
3. (Needs go-ahead) Bypass the browser checks (disable `required` / `maxlength` in DevTools), submit an empty comment and a 256-character comment; record the server response and whether the typed text is kept.

## Expected result
Invalid input (empty, too long) produces a clear message or an obvious cue that explains the problem, and the text the user typed is not lost (NFR-USA-05).

## Status / Related bugs
Not Run / None
