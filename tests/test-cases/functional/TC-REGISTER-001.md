# TC-REGISTER-001: Register page is reachable and shows only an "under construction" message

## Requirement ID
FR-REGISTER-01, FR-REGISTER-02

## Module / Test type / Technique
Register / Functional / Use-case testing (reach the page from the navbar) + checklist

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| URL | `<base>/register` |

## Test steps
1. On Home click "Register" in the navbar.
2. Check the URL is `/register` (HTTP 200), a heading and the "under construction" text are shown, and the Register menu item is highlighted.
3. Check the page contains no form, input fields or submit button (DevTools → Elements).

## Expected result
- `/register` opens from the navbar, shows heading + "under construction" text, Register highlighted, no registration form.

## Status / Related bugs
Not Run / None
