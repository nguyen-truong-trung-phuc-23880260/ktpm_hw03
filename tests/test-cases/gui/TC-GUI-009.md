# TC-GUI-009: Layout survives failure of the third-party icon font CDN

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-14

## Module / Test type / Technique
GUI / GUI (resilience) / Error guessing: block the CDN requests and observe

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.
- Requests to `maxcdn.bootstrapcdn.com` are blocked in the browser (Playwright route abort); the SUT itself is not changed.

## Test data
| Field | Value |
|---|---|
| Blocked host | `maxcdn.bootstrapcdn.com` (Font Awesome 4.7.0; verify whether Bootstrap CSS/JS also come from there) |
| Pages | `/`, `/articles/1` |

## Test steps
1. With the block active load each page and record which resources failed.
2. Check the ✕ delete button, navbar and cards: still usable, text readable, no overlap.

## Expected result
The page stays usable: layout intact and controls still identifiable when the icon font is missing.

> Note: graceful degradation is a convention (Student Confirmed in NFR-GUI-14). If Bootstrap itself also comes from the CDN, its loss is recorded separately and the student decides how to judge it.

## Status / Related bugs
Not Run / None
