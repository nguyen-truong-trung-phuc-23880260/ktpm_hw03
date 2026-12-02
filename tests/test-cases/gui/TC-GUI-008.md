# TC-GUI-008: Error pages keep the site layout with a readable alert

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-12

## Module / Test type / Technique
GUI / GUI / Equivalence Partitioning on error types (unknown route, invalid article id): one representative per class

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.

## Test data
| Field | Value |
|---|---|
| Unknown route | `/no-such-page` |
| Invalid article | `/articles/6` |

## Test steps
1. Open each URL and compare the page with a normal page: navbar, footer, fonts.
2. Check the message shows in a red alert, centred and readable (contrast, size).

## Expected result
Both pages show the usual navbar and footer and a readable red centred alert message.

## Status / Related bugs
Not Run / None
