# TC-HOME-002: Home card summaries are plain text and every card image loads

## Requirement ID
FR-HOME-03, FR-HOME-04

## Module / Test type / Technique
Home / Functional / Checklist / content inspection (content quality of rendered output)

## Preconditions
- Home page is open
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Home URL | `<base>/` |
| Tool | Browser DevTools → Network tab (filter Img) |

## Test steps
1. Open `<base>/` with DevTools Network tab open and reload.
2. Read each of the 5 card summaries and look for visible markup such as `<p>` or `&amp;`.
3. Check that all 5 card images are displayed (no broken-image icon) and that no image request returns 4xx/5xx.

## Expected result
- No card summary shows literal HTML tags/entities.
- All 5 images load (HTTP 200).

> Note: Analysis observed on the fixed build: card 5 shows literal `<p>`, card 4 image `/images/misson.jpeg` returns 404. This is a requirement-based expectation (`Student Confirmed`); record the actual result.

## Status / Related bugs
Not Run / None
