# TC-GUI-003: Fixed navbar does not cover page content

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-06

## Module / Test type / Technique
GUI / GUI / Checklist (layout, overlap) with a viewport matrix: the navbar height differs between desktop and collapsed mobile

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.

## Test data
| Field | Value |
|---|---|
| Viewports | 375×812, 768×1024, 1280×800 |
| Pages | `/`, `/articles/1`, `/register`, `/login`, `/no-such-page` |

## Test steps
1. For each viewport and page load the page scrolled to the top.
2. Compare the bottom edge of the navbar with the top edge of the first content element (heading, first card, first paragraph, alert) using bounding boxes; also look at a screenshot.
3. Open the hamburger menu at 375 px and check it does not hide the page title.

## Expected result
The first content element starts at or below the navbar's bottom edge; title and first paragraph are fully visible without scrolling.

> Note: the requirements flag a possible overlap (body padding-top 50px vs logo height 130px with negative margin) as "verify"; no result is assumed.

## Status / Related bugs
Fail / None (student: open hamburger overlaying content is a convention, not a defect)
