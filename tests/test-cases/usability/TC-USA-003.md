# TC-USA-003: Feedback after posting a comment

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: NFR-USA-04 was never executed on any build; the requirement allows "comment on page 1 or a confirmation".

## Requirement ID
NFR-USA-04

## Module / Test type / Technique
COMMENT / Usability / Nielsen H1 (visibility of system status), use-case style: one post task, check the user sees the result.

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- **Writes to the shared SUT (one comment). Needs the student's explicit go-ahead (rule R-02).** The comment carries the label `[HW03-TC-USA-003]`; only that comment is deleted afterwards (via TC-USA-004 or manually).
- Desktop viewport 1280x800.

## Test data
| Field | Value |
|---|---|
| Article | `<base>/articles/2` |
| Comment text | `[HW03-TC-USA-003] usability feedback check` |

## Test steps
1. Open `<base>/articles/2`; note the comments currently on page 1.
2. Type the comment text into the "Add a new comment" field and click Post.
3. Observe, without scrolling or reloading, what the page shows after the submit: the URL, whether the new comment is visible on page 1, any confirmation message, and where the viewport is.
4. Delete the comment created in this case (confirm the prompt) and note that it is gone.

## Expected result
After posting, the user sees the result: the new comment is visible on page 1 of the article (or a clear confirmation message is shown), and the user stays on the same article (NFR-USA-04).

## Status / Related bugs
Not Run / None
