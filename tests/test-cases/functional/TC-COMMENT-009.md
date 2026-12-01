# TC-COMMENT-009: Comment routes accept POST only (GET `/comments` and `/comments/<id>` are not usable)

## Requirement ID
FR-COMMENT-15

## Module / Test type / Technique
Comment / Functional / Error guessing (HTTP method misuse) + checklist

## Preconditions
- Read-only: only GET and OPTIONS requests are sent
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| URLs | `<base>/comments`, `<base>/comments/1` |
| Tool | browser address bar + DevTools Network |

## Test steps
1. Open `<base>/comments` in the address bar and note status and page.
2. Open `<base>/comments/1` and note status and page.
3. Check no comment is created or deleted and no stack trace/internal details are shown.

## Expected result
- GET on both URLs is not served as a feature: a 404 (or 405) friendly error page, no data change, no internal details.

> Note: Exact status (404 vs 405) is an assumed expectation (basis: RFC 9110 – method not supported by the route); either is acceptable, 200 or 5xx is not.

## Status / Related bugs
Not Run / None
