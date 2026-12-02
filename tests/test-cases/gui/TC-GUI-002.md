# TC-GUI-002: Responsive layout at mobile, tablet and desktop viewports

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-04, NFR-GUI-05, NFR-GUI-08

## Module / Test type / Technique
GUI / GUI (responsive) / Boundary value analysis on Bootstrap 3 breakpoints (767/768 px, 1199/1200 px) plus a viewport matrix: layouts break at breakpoint edges

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.

## Test data
| Field | Value |
|---|---|
| Viewports (w×h) | 375×812, 767×1024, 768×1024, 1199×800, 1200×800, 1280×800 |
| Pages | `/`, `/articles/1`, `/articles/4`, `/register`, `/no-such-page` |

## Test steps
1. For each viewport open each page.
2. Record: horizontal scroll present (`scrollWidth > clientWidth`)? any text or image overlapping or cut off?
3. On Home record the card grid (columns, aligned tops, image sizes and spacing between cards).
4. At 375 and 767 px check the navbar shows the hamburger toggle; click it and check the menu opens with all links. At 768 px and above check the full menu shows.
5. On article pages at 375 px look at the justified body text and record uneven word spacing or hard-to-read lines.

## Expected result
- No horizontal scroll, overlap or cut-off at any viewport (NFR-GUI-05).
- Card grid is aligned with consistent image sizes and spacing and reflows at each breakpoint (NFR-GUI-04).
- Hamburger appears below 768 px and works; body text stays readable on narrow screens (NFR-GUI-08).

> Note: exact column counts per breakpoint and the "readable" threshold for justified text are not specified; the case records them and the student judges. The fixed build was seen with wide word gaps at 375 px (requirement evidence for NFR-GUI-08).

## Status / Related bugs
Not Run / None
