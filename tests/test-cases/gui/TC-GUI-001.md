# TC-GUI-001: Page content: images, favicon, no raw markup, consistent spelling

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-01, NFR-GUI-02, NFR-GUI-03, NFR-GUI-11

## Module / Test type / Technique
GUI / GUI / Checklist (content): one pass over the same set of pages checking images, visible text and brand spelling; the page set is small, so all pages are checked rather than sampled

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.
- Browser with cache disabled or a fresh context.

## Test data
| Field | Value |
|---|---|
| Pages | `/`, `/articles/1` … `/articles/5`, `/register`, `/login` |
| Images (inventory) | Home: design.jpg, mobile.png, usability.jpg, misson.jpeg (card 4), customer.jpg; each article page: its own image |
| Favicon | `/images/favico.jpeg` |
| Markup patterns | `<p>`, `</p>`, `&lt;`, `&amp;` in visible text of cards and articles (not in user comments) |
| Brand spellings to compare | "NodeJS Website" (title, logo alt, footer) vs "NodeJs", "NodejS" |

## Test steps
1. Open `<base>/` and wait for load. For every `<img>` record the URL, HTTP status and whether `naturalWidth > 0` (loaded) or the broken-image icon is shown.
2. Repeat step 1 for `<base>/articles/1` … `<base>/articles/5`.
3. Request the favicon URL from the page `<link rel="icon">` and record the status and content type.
4. On each page in the list read the visible text (card summaries, article bodies, headings, footer) and search it for the markup patterns.
5. Collect every occurrence of the brand name (page title, headings, text, footer, alt text), compare spelling and capitalisation, and record visible typos.

## Expected result
- Every image on every page loads (2xx, `naturalWidth > 0`); no broken-image icon (NFR-GUI-01).
- No raw or escaped HTML tags appear as visible text in site content (NFR-GUI-02).
- The brand name is spelled identically everywhere and there are no typos (NFR-GUI-03).
- The favicon is found and is an image (NFR-GUI-11).

> Note: the requirements record that the fixed build still deviates (`/images/misson.jpeg` 404 on Home card 4 and `/articles/4`; Home card 5 shows `<p>`; "NodeJs"/"NodejS" variants). The expected results follow the checklist, not the fixed build. "Identical spelling" is a convention (Student Confirmed in the requirements). Whether the browser tab shows the icon is not checked by script.

## Status / Related bugs
Fail / BUG-021, BUG-022, BUG-023, BUG-024
