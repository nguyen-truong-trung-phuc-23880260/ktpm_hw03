# Traceability Matrix

> Built from `requirements/`, `tests/test-cases/`, `tests/test-runs/` and `tests/bugs/`. Every cell must match those files.

## Matrix
| Requirement | Description (short) | Test case(s) | RUN-01-buggy | Bug(s) | RUN-02-fixed (re-test / regression) | Final status |
|---|---|---|---|---|---|---|
| FR-LOGIN-01 | Valid login | TC-LOGIN-001 | Pass | – | Pass (regression) | Covered – OK |
| FR-REGISTER-03 | … | TC-REGISTER-004, TC-REGISTER-005 | Fail | BUG-002 | Pass (re-test) | Covered – Fixed |

## Coverage summary
| Area | Requirements | With ≥ 1 test case | Coverage % | Passed in final run |
|---|---|---|---|---|
| Functional | | | | |
| GUI | | | | |
| Usability | | | | |
| Security | | | | |
| Performance | | | | |
| **Total** | | | | |

## Gaps
- Requirements without test cases (and why)
- Bugs not linked to a test case (should be none)
