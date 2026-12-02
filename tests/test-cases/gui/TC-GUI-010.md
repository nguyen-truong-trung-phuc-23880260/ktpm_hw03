# TC-GUI-010: Rendering is equivalent in Chrome, Edge and Firefox

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-13

## Module / Test type / Technique
GUI / GUI (cross-browser) / Checklist with a browser matrix (CLAUDE.md §8): same pages and checks in each browser

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.
- Chrome, Edge and Firefox (latest), or the Playwright equivalents (Chromium, msedge channel, Firefox). If a browser is missing the case is Blocked for it.

## Test data
| Field | Value |
|---|---|
| Browsers | Chrome, Edge, Firefox |
| Pages | `/`, `/articles/1`, `/register`, `/no-such-page` |
| Viewport | 1280×800 |

## Test steps
1. In each browser open each page and take a screenshot.
2. Compare navbar, card grid, article text, footer, pager and alert across browsers; record differences in layout, fonts and images.

## Expected result
Layout, text and images are equivalent in all three browsers, with no browser-specific breakage.

> Note: "equivalent" means no visible layout or functional difference; minor font anti-aliasing is not a failure.

## Status / Related bugs
Not Run / None
