# TC-ARTICLE-001: Each article page shows matching content and its own page title

## Requirement ID
FR-ARTICLE-01, FR-ARTICLE-02

## Module / Test type / Technique
Article / Functional / Equivalence Partitioning (5 valid ids are one class; check all 5 because content differs) + checklist

## Preconditions
- Home page card titles/images noted (see TC-HOME-001)
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| URLs | `<base>/articles/1` … `/articles/5` |
| Expected browser-tab titles | Design Research, Web & Mobile, Usability, Our Mission, Customer Support |
| Other titles | `/register` → Register, `/login` → Login |

## Test steps
1. Open each `/articles/<n>` and note the HTTP status.
2. Compare the article title and image with the Home card n; check the body text is present.
3. Read the browser-tab title for each article, then for `/register` and `/login`.

## Expected result
- All 5 pages return 200 and show title, image and body matching the Home card.
- Each page has its own `<title>` as listed above.

## Status / Related bugs
Not Run / None
