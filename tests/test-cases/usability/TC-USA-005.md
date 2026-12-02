# TC-USA-005: Delete comment is confirmed and cancellable

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-USA-06

## Module / Test type / Technique
COMMENT / Usability / Nielsen H5 (error prevention) with state transition (comment present -> cancel -> still present -> confirm -> deleted).

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- **Writes to the shared SUT (create one comment, delete it). Needs the student's explicit go-ahead (rule R-02).** Only the comment created here, labelled `[HW03-TC-USA-005]`, is deleted. Never delete another tester's comment.

## Test data
| Field | Value |
|---|---|
| Article | `<base>/articles/2` |
| Comment text | `[HW03-TC-USA-005] delete confirmation check` |

## Test steps
1. Open `<base>/articles/2` and post the comment text above.
2. Click the delete (X) button of that comment. Record the dialog text. Click Cancel; confirm the comment is still shown.
3. Click delete again and confirm (OK). Record the result.

## Expected result
Clicking delete asks for confirmation first. Cancel keeps the comment; OK removes it (NFR-USA-06).

## Status / Related bugs
Not Run / None
