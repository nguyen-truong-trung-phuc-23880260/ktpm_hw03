# Requirements – <Module or Area>

> One file per module (e.g. `login.md`) or non-functional area (e.g. `security.md`).
> There is no formal spec: every item states where it comes from.

| Field | Value |
|---|---|
| Module / area | e.g. Login |
| Explored on | build (buggy / fixed), date, browser |
| Explored by | human / AI-assisted (session: `YYYY-MM-DD_<topic>`) |

## Observed behaviour
Short description of what the page/feature actually does, with evidence file names.

## Requirements / test conditions
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| FR-LOGIN-01 | A registered user can log in with a valid email and password and is taken to the Home page | Observed on buggy build | High | `FR-LOGIN-01_buggy_login-ok.png` |
| FR-LOGIN-02 | … | Assumed expectation – common web convention: … | Medium | – |

**Source values:** `Observed` (seen on the site) · `Assumed expectation – <basis>` (convention, OWASP, WCAG, heuristic …)

## Out of scope
- … and why
