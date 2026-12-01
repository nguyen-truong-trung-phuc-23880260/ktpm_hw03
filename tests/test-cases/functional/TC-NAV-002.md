# TC-NAV-002: Active menu item is highlighted for the current page only

## Requirement ID
FR-NAV-02

## Module / Test type / Technique
Navigation / Functional / Decision table (page → expected highlighted item), plus error guessing for query strings

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Case A | `/` → Home highlighted |
| Case B | `/register` → Register highlighted |
| Case C | `/login` → Login highlighted |
| Case D | `/articles/1`, `/no-such-page` → no item highlighted |
| Case E | `/articles/1?page=2` → no item highlighted; `/?x=1` → check Home |

## Test steps
1. Open each URL in cases A–E.
2. Observe which menu item (if any) has the active style.
3. Record, for case E, whether the highlight is kept or lost when a query string is added.

## Expected result
- A–C: only the matching item is highlighted.
- D: no item is highlighted.
- E: highlight state is consistent with the page (Home still highlighted on `/?x=1`).

> Note: Assumed expectation for E (basis: convention that the active item follows the path, not the query). Analysis noted the highlight may be lost with a query string – verify.

## Status / Related bugs
Not Run / None
