# TC-GUI-001: Images and favicon load on Home and article pages

> Draft by AI (session 2026-12-02_gui-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-GUI-01, NFR-GUI-11

## Module / Test type / Technique
GUI / GUI / Checklist (images): one pass over every page that shows images; the page set is small, so all pages are checked rather than sampled

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- Read-only: no data is written to the SUT.
- Browser with cache disabled or a fresh context.

## Test data
| Field | Value |
|---|---|
| Pages | `/`, `/articles/1` … `/articles/5` |
| Images (inventory) | Home: design.jpg, mobile.png, usability.jpg, misson.jpeg (card 4), customer.jpg; each article page: its own image |
| Favicon | `/images/favico.jpeg` |

## Test steps
1. Open `<base>/` and wait for load. For every `<img>` record the URL, HTTP status and whether `naturalWidth > 0` (loaded) or the broken-image icon is shown.
2. Repeat for `<base>/articles/1` … `<base>/articles/5`.
3. Request the favicon URL from the page `<link rel="icon">` and record the status and content type.

## Expected result
- Every image on every page loads (2xx, `naturalWidth > 0`); no broken-image icon (NFR-GUI-01).
- The favicon is found and is an image (NFR-GUI-11).

> Note: the requirements record that the fixed build still deviates (`/images/misson.jpeg` 404 on Home card 4 and `/articles/4`). The expected result follows the checklist, not the fixed build. Whether the browser tab shows the icon is not checked by script.

## Status / Related bugs
Not Run / None
