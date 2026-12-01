# TC-LOGIN-001: Login page is reachable, has no form and creates no session

## Requirement ID
FR-LOGIN-01, FR-LOGIN-02

## Module / Test type / Technique
Login / Functional / Use-case testing + checklist (state: no session before and after visiting)

## Preconditions
- Browser has no cookies for the site (new private window)
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| URL | `<base>/login` |

## Test steps
1. Open DevTools → Application → Cookies and note it is empty. On Home click "Login" in the navbar.
2. Check the URL is `/login` (HTTP 200) with a heading and "under construction" text.
3. Check there is no login form, field or button, and the Login menu item is highlighted.
4. Check cookies again (and `document.cookie` in Console): no cookie/session was set.

## Expected result
- `/login` opens from the navbar with heading + "under construction" text, no form, and no cookie or session is created.

## Status / Related bugs
Not Run / None
