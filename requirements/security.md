# Requirements – Security (NFR-SEC)

> Draft by AI (session 2026-12-02_requirements-analysis-buggy-build, Turn 2) – needs review.
> **Reference build: fixed.** Analysis only: **no attack payload was sent** in this session. `⚠ Fixed build deviates` = observed
> on the fixed build and contradicting the requirement (possible remaining weakness, unconfirmed). Probes must stay harmless and
> low-volume (CLAUDE.md §9).

| Field | Value |
|---|---|
| Module / area | Security |
| Explored on | fixed build, 2026-12-02, passive observation (headers, HTML source, static files, comments already stored by other testers) |
| Explored by | AI-assisted (session: `2026-12-02_requirements-analysis-buggy-build`) |
| Technique basis | OWASP Top 10 (2021), WSTG categories, OWASP Secure Headers Project |

## Observed behaviour
- No authentication/session; no cookies visible to JS. Anonymous visitors can post comments and see a delete form per comment.
- Stored comments that contain `<script>…`, `<img onerror=…>` and `<h1>` markup are rendered **HTML-encoded** (shown as text) – evidence that output encoding is in place; only reads were done.
- Comment form: `required`, `maxlength="255"` (client-side), hidden `articleId`, **no CSRF token**.
- Invalid article ids (`0`, `6`, `abc`) and invalid `page` values are handled without a 5xx; the pager is computed numerically (no raw echo of `page`).
- Headers: `Server: nginx/1.24.0 (Ubuntu)`, `X-Powered-By: Express`; **no** HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- Libraries: Bootstrap 3.3.6, jQuery 2.2.3 (old; known issues reported for these lines – to verify with retire.js / OWASP Dependency-Check); Font Awesome from a third-party CDN without SRI.

## Requirements / test conditions
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-SEC-01 | All pages served over HTTPS; `http://` redirects to HTTPS; valid certificate; HSTS set | Assumed expectation – OWASP A02, WSTG-CRYP-01 | High | HTTPS works; ⚠ no HSTS header; redirect/certificate **NOT VERIFIED** |
| NFR-SEC-02 | Comment text is output-encoded: HTML/JS typed into a comment is displayed as text and never executed (no stored XSS) | Assumed expectation – OWASP A03, WSTG-INPV-02 | **High** | Stored payloads already show as `&lt;script&gt;…` (observed, read-only). Live harmless probe **NOT EXECUTED** |
| NFR-SEC-03 | Only authorised users can delete comments; anonymous delete is refused | Assumed expectation – OWASP A01, WSTG-ATHZ | **High** | ⚠ Fixed build deviates: delete forms offered to anonymous visitors; no auth exists. Test only on own labelled comment – **NOT EXECUTED** |
| NFR-SEC-04 | State-changing requests are CSRF-protected (token / SameSite / Origin check) | Assumed expectation – OWASP A01, WSTG-SESS-05 | Medium | ⚠ Fixed build deviates: no token in forms. **NOT EXECUTED** |
| NFR-SEC-05 | `articleId` and delete `<id>` cannot be tampered to affect data the user should not touch (IDOR) | Assumed expectation – OWASP A01, WSTG-ATHZ-04 | Medium | Sequential global ids (2…75) observed. **NOT EXECUTED** |
| NFR-SEC-06 | No SQL/NoSQL injection via `comment`, `articleId`, `page`, `/articles/<id>` | Assumed expectation – OWASP A03, WSTG-INPV-05 | High | Non-numeric/invalid ids and `page` handled gracefully (observed); `'` / `' OR '1'='1` probes **NOT EXECUTED** |
| NFR-SEC-07 | Invalid or unexpected input never yields 5xx or leaks internals | Assumed expectation – OWASP A05, WSTG-ERRH | Medium | Observed OK for ids/`page`; POST edge cases **NOT EXECUTED** |
| NFR-SEC-08 | Server-side validation enforces the same limits as the browser (non-empty, ≤ 255 chars) | Assumed expectation – OWASP A04/A03; client controls are bypassable | Medium | Existing data contains empty comments (ids 74, 70, 65, 49, 48) → unproven. **NOT EXECUTED** (direct POST of empty and 256-char text, once each) |
| NFR-SEC-09 | Query parameters are not reflected unencoded in pages | Assumed expectation – OWASP A03, WSTG-INPV-01 | Medium | `?page=abc` → page 1, no reflection seen; marker test **NOT EXECUTED** |
| NFR-SEC-10 | Security headers present: HSTS, CSP, X-Content-Type-Options, X-Frame-Options/`frame-ancestors`, Referrer-Policy | Assumed expectation – OWASP Secure Headers, WSTG-CONF-07 | Medium | ⚠ Fixed build deviates: none present |
| NFR-SEC-11 | Server does not disclose technology/version | Assumed expectation – OWASP A05, WSTG-INFO-02 | Low | ⚠ `nginx/1.24.0 (Ubuntu)`, `X-Powered-By: Express` |
| NFR-SEC-12 | Client libraries are current/free of known critical issues; CDN assets use SRI | Assumed expectation – OWASP A06/A08 | Medium | Bootstrap 3.3.6, jQuery 2.2.3, FA 4.7 CDN, no `integrity`. CVE mapping **NOT EXECUTED** |
| NFR-SEC-13 | If cookies/sessions are introduced: `Secure`, `HttpOnly`, `SameSite`; new id on login; invalidation on logout | Assumed expectation – WSTG-SESS | – | `N/A` (no session). Confirm absence of `Set-Cookie` in DevTools |
| NFR-SEC-14 | Anti-automation: repeated posting is rate-limited/spam-protected | Assumed expectation – OWASP A04 | Low | Not observed; **NOT EXECUTED** (a few requests only, no flooding) |
| NFR-SEC-15 | Authentication hardening (weak passwords, brute force, user enumeration) | Assumed expectation – OWASP A07, WSTG-ATHN | – | `N/A` – Login not implemented |
| NFR-SEC-16 | Dangerous HTTP methods disabled; unknown methods rejected | Assumed expectation – WSTG-CONF-06 | Low | `OPTIONS /` → `Allow: GET,HEAD`; other routes **NOT EXECUTED** |
| NFR-SEC-17 | No sensitive/administrative paths exposed | Assumed expectation – WSTG-CONF | Low | `/admin`, `/profile`, `/logout`, `/robots.txt` → 404 (observed OK); named guesses only, no brute force |
| NFR-SEC-18 | Error pages do not distinguish internal causes (same response for different invalid ids) | Assumed expectation – WSTG-ERRH | Low | `0`, `6`, `abc` give the same page (observed OK) |

## Out of scope
- Infrastructure testing (port scans, nginx/OS hardening), DoS, brute force at volume, other hosts – CLAUDE.md §9.
- Altering or deleting other people's comments; any real personal data.
- Authentication requirements until a login exists (kept `N/A`).
