# TC-COMMENT-001: Post a valid comment: it appears first on the right article and pushes older ones to the next page

## Requirement ID
FR-COMMENT-02, FR-COMMENT-06, FR-COMMENT-13

## Module / Test type / Technique
Comment / Functional / Use-case testing (main success flow) + state transition (page 1 content before/after)

## Preconditions
- Article 1 has more than 3 comments (pager visible); article 2 is the control article
- **Writes to the shared SUT** – run only with the student's explicit go-ahead (Rule R-02). Every test comment starts with its TC ID, e.g. `[HW03-TC-COMMENT-001]`.
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Comment text | `[HW03-TC-COMMENT-001] Test comment 1` |
| Article | `/articles/1` |

## Test steps
1. Open `/articles/1` and write down the 3 comments on page 1 (A, B, C – newest first) and the first comment on page 2 (D).
2. Type the comment text in "Add a new comment" and click Post.
3. Check you land on article 1 and the new comment is at the top of page 1 with a date-time.
4. Check page 1 now shows new, A, B and page 2 now starts with C.
5. Open `/articles/2` and check the new comment is not listed there.

## Expected result
- The comment is saved on article 1 only, shown first with its date-time.
- Older comments shift: C moves to the top of page 2; ordering stays newest-first across pages.

> Note: Keep the posted comment for TC-COMMENT-005 (delete).

## Status / Related bugs
Not Run / None
