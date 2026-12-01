# TC-COMMENT-005: Delete confirmation: Cancel keeps the comment, OK deletes only that comment

## Requirement ID
FR-COMMENT-07

## Module / Test type / Technique
Comment / Functional / State transition (confirm dialog: Cancel / OK) + use-case testing

## Preconditions
- A test comment created by this project exists on `/articles/1` (from TC-COMMENT-001 or -003/-004)
- **Writes to the shared SUT** – run only with the student's explicit go-ahead (Rule R-02). Every test comment starts with its TC ID, e.g. `[HW03-TC-COMMENT-001]`. **Delete only comments created by this project.**
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Target | one comment whose text starts with `[HW03-TC-...]` |
| Reference | the comment directly below/above it |

## Test steps
1. Note the number of comments and the text of the target and its neighbours.
2. Click the ✕ next to the target comment: a confirm dialog "Delete comment?" appears.
3. Click Cancel: the comment is still there and the list is unchanged.
4. Click ✕ again and click OK: you return to the same article and the target comment is gone.
5. Check the neighbouring comments and other articles are unchanged.

## Expected result
- Dialog text is "Delete comment?".
- Cancel changes nothing; OK removes only the selected comment and returns to the same article.

## Status / Related bugs
Not Run / None
