# TC-USA-006: Accessible names, labels and alt text

> Draft by AI (session 2026-12-02_usability-pipeline-buggy) – needs review. Nothing has been executed.

> Note: on the fixed build the analysis already saw deviations (delete button has no `aria-label`/`title`, `label for="comment"` without matching input `id`, card images without `alt`, image link without text). The expected result follows the requirements (WCAG), not the observed markup.

## Requirement ID
NFR-USA-07, NFR-USA-08, NFR-USA-09

## Module / Test type / Technique
COMMENT, HOME / Usability (accessibility) / WCAG 2.1 checklist (4.1.2, 1.3.1/3.3.2, 1.1.1, 2.4.4) checked on the DOM. These are the same kind of static markup check, so they share one case.

## Preconditions
- Runs on both builds (`<base>` = buggy or fixed URL).
- Read-only. Desktop viewport. The delete-button check needs at least one existing comment on the page (use `<base>/articles/1`, which has comments); no comment is created or deleted.

## Test data
| Field | Value |
|---|---|
| Home | `<base>/` |
| Article with comments | `<base>/articles/1` |

## Test steps
1. On `<base>/articles/1`, inspect the delete (X) button of a comment: record its accessible name (text, `aria-label`, `title`).
2. On the same page, inspect the comment input and its `<label>`: does the label's `for` match the input's `id`? Click the label text and observe whether the field gets focus.
3. On `<base>/` and the article page list every `<img>` and whether it has an `alt` attribute; list every link and whether it has an accessible name (text, aria-label, or image alt).

## Expected result
- The delete button has an accessible name or tooltip (NFR-USA-07).
- The comment field has a programmatically associated label (NFR-USA-08).
- Every content image has `alt` text (empty `alt` allowed if purely decorative) and every link has an accessible name (NFR-USA-09).

## Status / Related bugs
Not Run / None
