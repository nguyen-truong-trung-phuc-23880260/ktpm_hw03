# TC-COMMENT-006: Only authorised users can delete comments (anonymous visitor)

## Requirement ID
FR-COMMENT-08

## Module / Test type / Technique
Comment / Functional / Decision table (user role → delete control visible / delete allowed); OWASP A01 Broken Access Control

## Preconditions
- Not logged in (no login exists on the site)
- Read-only check: **do not delete anything** (use TC-COMMENT-005 for deletion)
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Role | Anonymous visitor |
| Page | `<base>/articles/1` |

## Test steps
1. Open `/articles/1` as an anonymous visitor.
2. Check whether ✕ delete buttons are shown on comments.
3. In DevTools check each delete form's action (`POST /comments/<id>`) and whether any token/credential is required.

## Expected result
- Anonymous visitors see no delete control and cannot delete a comment.

> Note: Analysis observed on the fixed build: delete forms are shown to anonymous visitors and no auth exists, so Fail is likely. Expectation is `Student Confirmed` (OWASP A01). Deeper security checks → NFR-SEC-03.

## Status / Related bugs
Not Run / None
