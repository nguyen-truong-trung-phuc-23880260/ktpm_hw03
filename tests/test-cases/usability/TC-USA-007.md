# TC-USA-007: Text contrast and readability (size, zoom, mobile)

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: grey `#808080` on white is about 3.95:1 by calculation on the fixed build (not tool-verified); the 200 % zoom check has never been executed.

## Requirement ID
NFR-USA-10, NFR-USA-15

## Module / Test type / Technique
ARTICLE / Usability (accessibility) / WCAG checklist (1.4.3 contrast, 1.4.4 resize text, 1.4.10 reflow) with viewport variation. Both judge whether body text is readable, so one visual case.

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- Read-only. Chromium. Contrast is computed from the real computed styles (or an axe/Lighthouse report if the student has one).

## Test data
| Field | Value |
|---|---|
| Pages | `<base>/` and `<base>/articles/1` |
| Viewports | 1280x800 (desktop), 375x812 (mobile) |
| Zoom | 200 % on the desktop viewport |

## Test steps
1. On both pages read the computed colour, background colour and font size of the body text and compute the contrast ratio.
2. Set the browser zoom to 200 %; check for horizontal scrolling, overlapping or cut-off text.
3. At 375x812 view `<base>/articles/1`: does the justified article text show very wide word gaps or horizontal scroll?

## Expected result
- Normal text has a contrast ratio of at least 4.5:1 (NFR-USA-10).
- Text size is at least 16 px; at 200 % zoom nothing is cut off or overlapping; justified text does not make mobile reading hard (NFR-USA-15).

## Status / Related bugs
Not Run / None
