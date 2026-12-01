# TC-ARTICLE-002: Article text is well-formed and the brand name is written consistently

## Requirement ID
FR-ARTICLE-03, FR-ARTICLE-04

## Module / Test type / Technique
Article / Functional / Checklist (content quality: HTML structure, spelling/consistency)

## Preconditions
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).
- DevTools Elements panel (or View Source) is available

## Test data
| Field | Value |
|---|---|
| URLs | `<base>/articles/1` … `/articles/5` |
| Brand spelling | NodeJS |

## Test steps
1. Open each article and view the page source of the body block.
2. Check the body is split into proper paragraphs (`<p>…</p>`, each opened and closed) and long text is not one single block.
3. Search each article text for the brand name and note every spelling (e.g. NodeJS, NodeJs, NodejS).

## Expected result
- Every article body consists of well-formed paragraphs.
- The brand name is always written "NodeJS".

> Note: Analysis observed on the fixed build: article 5 starts without `<p>`, article 4 is a single block, article 5 uses "NodeJs"/"NodejS". Expectation is `Student Confirmed`; record the actual result.

## Status / Related bugs
Not Run / None
