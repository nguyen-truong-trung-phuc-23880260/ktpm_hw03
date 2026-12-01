# TC-HOME-001: Home page lists 5 article cards and each card links to its article

## Requirement ID
FR-HOME-01, FR-HOME-02

## Module / Test type / Technique
Home / Functional / Use-case testing (main navigation flow; one scenario covers listing + links)

## Preconditions
- Browser is open, no previous state needed
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Home URL | `<base>/` |
| Expected card order | 1 Design Research, 2 Web & Mobile, 3 Usability, 4 Our Mission, 5 Customer Support |

## Test steps
1. Open `<base>/`. Note the HTTP status.
2. Count the article cards and check each has an image, a title link and a summary, in order 1→5.
3. For each card, click the image and check the URL is `/articles/<n>` and the article title matches the card; go back.
4. For each card, click the title link and check the same result.

## Expected result
- `/` returns 200 and shows exactly 5 cards in order 1→5, each with image, title link and summary.
- Image and title of card n both open `/articles/<n>` with the matching article.

## Status / Related bugs
Not Run / None
