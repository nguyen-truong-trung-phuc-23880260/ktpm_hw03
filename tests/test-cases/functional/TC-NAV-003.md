# TC-NAV-003: Menu collapses to a working toggle on a narrow screen

## Requirement ID
FR-NAV-03

## Module / Test type / Technique
Navigation / Functional / Boundary Value Analysis on viewport width (desktop vs. mobile breakpoint) + state transition (closed ↔ open)

## Preconditions
- Browser window can be resized or DevTools device mode is available
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Widths | 1200 px (desktop), 768 px, 375 px (mobile) |

## Test steps
1. Open `<base>/` at 1200 px and check the links are shown inline with no toggle button.
2. Resize to 375 px and check the links are hidden and a toggle (hamburger) button is shown.
3. Click the toggle: the links appear. Click a link (e.g. Register) and verify navigation works.
4. Go back, open the toggle again, click it once more to close it: the links hide again.

## Expected result
- Desktop: inline menu, no toggle.
- Mobile: toggle shown; it opens and closes the menu and the links work.

> Note: Opening the toggle was NOT EXECUTED during analysis. The exact breakpoint (768 px?) is an assumption – record where the menu actually collapses.

## Status / Related bugs
Not Run / None
