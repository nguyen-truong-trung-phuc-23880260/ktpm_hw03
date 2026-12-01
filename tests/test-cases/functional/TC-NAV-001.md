# TC-NAV-001: Navbar and footer are present and correct on every page type

## Requirement ID
FR-NAV-01, FR-NAV-04

## Module / Test type / Technique
Navigation / Functional / Equivalence Partitioning on page types (home, article, placeholder, error) – one representative per class

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Pages (one per class) | `/`, `/articles/1`, `/register`, `/login`, `/no-such-page` (error page) |
| Expected navbar | logo → `/`, Home → `/`, Register → `/register`, Login → `/login` |
| Expected footer | copyright + build label |

## Test steps
1. Open each page in the list.
2. On each page check the navbar shows the logo, Home, Register and Login.
3. Click each navbar item (logo, Home, Register, Login) from one page and verify it opens the right URL.
4. On each page scroll to the bottom and check the footer shows the copyright text and the build label (buggy / fixed).

## Expected result
- Navbar with the 4 links and correct hrefs appears on all 5 pages, including the error page.
- Footer with copyright and build label appears on all 5 pages.

## Status / Related bugs
Not Run / None
