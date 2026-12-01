# TC-COMMENT-003: Comment length boundary (254 / 255 / 256 chars) and long unbroken text wrapping

## Requirement ID
FR-COMMENT-04, FR-COMMENT-14

## Module / Test type / Technique
Comment / Functional / Boundary Value Analysis (limit 255, from `maxlength`)

## Preconditions
- Test comments from this case are deleted afterwards (see TC-COMMENT-005 steps)
- **Writes to the shared SUT** – run only with the student's explicit go-ahead (Rule R-02). Every test comment starts with its TC ID, e.g. `[HW03-TC-COMMENT-001]`.
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| 254 chars | `[HW03-TC-COMMENT-003-254]` + `A` repeated to a total of 254 (no spaces) |
| 255 chars | same prefix, total 255 |
| 256 chars | same prefix, total 256 (needs bypass of `maxlength`) |

## Test steps
1. Post the 254-char and then the 255-char comment through the form; check both are shown in full.
2. In the 255-char comment check the long unbroken text wraps inside its block (no horizontal scrolling or overflow).
3. Try typing/pasting the 256-char text in the form: note whether the browser truncates at 255.
4. Bypass `maxlength` (DevTools or direct POST) and send the 256-char comment; note whether it is rejected, truncated, or stored in full.

## Expected result
- 254 and 255 chars are accepted and displayed completely, wrapped inside the comment block.
- 256 chars is rejected or truncated with a notice; it is not stored beyond 255.

> Note: Behaviour for 256 chars is an assumed expectation (basis: documented limit of 255 in the form); the requirement allows reject or truncate with notice.

## Status / Related bugs
Not Run / None
