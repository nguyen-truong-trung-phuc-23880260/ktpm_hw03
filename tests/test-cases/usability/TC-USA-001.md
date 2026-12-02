# TC-USA-001: Navigation walkthrough and "where am I" cues

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

## Requirement ID
NFR-USA-01, NFR-USA-02

## Module / Test type / Technique
NAV / Usability / Task-based walkthrough + Nielsen H1 (visibility of status) checklist. A first-time visitor task (reach an article, come back) is exactly what these two requirements describe; the checklist part verifies the orientation cues on each page.

## Preconditions
- Runs on both builds. `<base>` = `https://nodejs1.ttbhanh.com` (buggy) or `https://nodejs1-fixed.ttbhanh.com` (fixed).
- Read-only; no data is written. Desktop viewport 1280x800, logged-out (no login exists).

## Test data
| Field | Value |
|---|---|
| Start page | `<base>/` |
| Task | Reach each of the 5 articles from Home, then return to Home |
| Pages checked for cues | `/`, `/register`, `/login`, `/articles/1` .. `/articles/5` |

## Test steps
1. Open `<base>/`. Starting from Home, click the title link of each article card (1..5) in turn; count the clicks needed to reach each article and return to Home with the logo and with the Home menu item.
2. On each page listed above record: the `<title>`, and which menu item (if any) is highlighted.
3. Compare the titles: are they distinct per page?

## Expected result
- Every article is reachable from Home in at most 2 clicks, and Home is reachable from any page with the logo or the Home menu item (NFR-USA-01).
- On each page the menu item matching the current page is visibly highlighted, and Register, Login and each article have a distinct, descriptive title (NFR-USA-02).
- Home and error pages may share the generic title "NodeJS Website"; record it as an observation.

## Status / Related bugs
Not Run / None
