# TC-LOGOUT-001: There is no logout feature and `/logout` returns 404

## Requirement ID
FR-LOGOUT-01

## Module / Test type / Technique
Logout / Functional / Checklist (absence of feature) + error guessing (direct URL)

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| URL | `<base>/logout` |

## Test steps
1. Check the navbar and footer on Home for any Logout link or button.
2. Open `<base>/logout` directly and note the HTTP status and the page shown.

## Expected result
- No logout control exists anywhere.
- `/logout` returns HTTP 404 with the standard not-found page.

## Status / Related bugs
Not Run / None
