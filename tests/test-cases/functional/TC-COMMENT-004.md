# TC-COMMENT-004: Special characters, emoji and Vietnamese text are stored and shown literally

## Requirement ID
FR-COMMENT-05

## Module / Test type / Technique
Comment / Functional / Equivalence Partitioning on character classes (markup, entities/quotes, emoji, diacritics) + error guessing

## Preconditions
- **Writes to the shared SUT** – run only with the student's explicit go-ahead (Rule R-02). Every test comment starts with its TC ID, e.g. `[HW03-TC-COMMENT-001]`.
- Run on both builds: buggy `https://nodejs1.ttbhanh.com` and fixed `https://nodejs1-fixed.ttbhanh.com` (`<base>` below = the build under test).

## Test data
| Field | Value |
|---|---|
| Markup/quotes | `[HW03-TC-COMMENT-004] <b>bold</b> & "q" 'q'` |
| Emoji | `[HW03-TC-COMMENT-004] 😀👍` |
| Vietnamese | `[HW03-TC-COMMENT-004] Kiểm thử phần mềm – Hà Nội` |

## Test steps
1. Post each of the three comments on `/articles/1`.
2. After each post check how the text is displayed (not interpreted as HTML, no `&amp;` artefacts).
3. Reload the page and check the text is unchanged after being read back from storage.

## Expected result
- All characters are displayed exactly as typed; `<b>` is shown as text, not rendered in bold.
- Emoji and diacritics are intact, with no `?` or garbled characters, also after reload.

> Note: Only harmless payloads are used (CLAUDE.md §9). XSS/injection depth belongs to the Security area, not to this case.

## Status / Related bugs
Not Run / None
