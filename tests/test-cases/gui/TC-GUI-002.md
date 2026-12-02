# TC-GUI-002: Visible text has no raw markup and spelling/brand name is consistent

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-02, NFR-GUI-03

## Module / Test type / Technique
GUI / GUI / Checklist (text content): read all visible text on every content page for stray markup, spelling and brand consistency

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.

## Test data
| Field | Value |
|---|---|
| Pages | `/`, `/articles/1` … `/articles/5`, `/register`, `/login` |
| Markup patterns | `<p>`, `</p>`, `&lt;`, `&amp;` in visible text of cards and articles (not in user comments) |
| Brand spellings to compare | "NodeJS Website" (title, logo alt, footer) vs "NodeJs", "NodejS" |

## Test steps
1. For each page read the visible text (card summaries, article bodies, headings, footer) and search it for the markup patterns above.
2. Collect every occurrence of the brand name (page title, headings, text, footer, alt text) and compare spelling and capitalisation.
3. Check visible words for typos and record them.

## Expected result
- No raw or escaped HTML tags appear as visible text in site content (NFR-GUI-02).
- The brand name is spelled identically everywhere and there are no typos (NFR-GUI-03).

> Note: the requirements record that the fixed build still deviates (Home card 5 shows `<p>`; "NodeJs"/"NodejS" variants). The expected result follows the checklist, not the fixed build. "Identical spelling" is a convention (Student Confirmed in the requirements).

## Status / Related bugs
Not Run / None
