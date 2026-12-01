# TC-ARTICLE-003: Invalid article ids give a 404 "not found" page and never a server error

## Requirement ID
FR-ARTICLE-05, FR-ARTICLE-06

## Module / Test type / Technique
Article / Functional / Equivalence Partitioning (invalid ids: out of range low, out of range high, non-numeric) + error guessing

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Invalid ids | `0`, `6`, `abc`, `-1`, `1.5` |
| Reference | valid id `1` |

## Test steps
1. Open `<base>/articles/<id>` for each invalid id.
2. For each, note the HTTP status (DevTools Network) and the message shown.
3. Check the navbar and footer are still shown and no stack trace or internal path appears.
4. Open `/articles/1` to confirm valid ids still work.

## Expected result
- Every invalid id returns HTTP 404 with a friendly "not found" page (navbar + footer kept).
- No request returns 5xx and no internal details are shown.

> Note: Analysis observed on the fixed build: HTTP 200 with "Request NOT found!" (soft-404). Expectation (404) is `Student Confirmed` per RFC 9110; ids `-1` and `1.5` are additional probes not yet observed.

## Status / Related bugs
Not Run / None
