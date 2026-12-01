# Requirements – Performance (NFR-PERF)

> Draft by AI (session 2026-12-02_requirements-analysis-buggy-build, Turn 2) – needs review.
> **Reference build: fixed.** Numbers are **single-sample measurements** (browser Performance API / `fetch` timing from the
> tester's network) used only to choose realistic targets. They are **not** test results; thresholds are *proposed*.

| Field | Value |
|---|---|
| Module / area | Performance |
| Explored on | fixed build, 2026-12-02 ~00:45 UTC+07, built-in browser, one load of `/` plus single requests |
| Explored by | AI-assisted (session: `2026-12-02_requirements-analysis-buggy-build`) |
| Technique basis | Web-vitals style page timing (DevTools/Lighthouse); small load test planned with k6/Artillery (≤ 20 VUs, ≤ 2 min, CLAUDE.md §9) |

## Observed behaviour (baseline, single sample – NOT EXECUTED as a test)
| Metric | Observation |
|---|---|
| Home document: TTFB / DOMContentLoaded / load | ≈ 386 ms / 613 ms / 630 ms (first load incl. connection setup) |
| Other page fetches (`/register`, `/articles/n`, error pages) | ≈ 28–36 ms each, 2.5–7.9 KB |
| Home weight | 11 requests, ≈ 320 KB: `bootstrap.min.css` 121 KB, `jquery.min.js` 86 KB, `bootstrap.min.js` 37 KB, `mobile.png` 32 KB |
| Compression | no `Content-Encoding` on HTML/CSS/JS |
| Caching | static `Cache-Control: public, max-age=0` (+ ETag/Last-Modified); HTML ETag only |
| Protocol | HTTP/1.1 |
| Third-party dependency | Font Awesome CSS from `maxcdn.bootstrapcdn.com` (render-blocking) |
| Failing request | `/images/misson.jpeg` → 404 on every Home and `/articles/4` load |
| Article 1 paging | `?page=1…4` and `?page=999` answer in ≈ 30–40 ms (single fetch each) |

## Requirements / test conditions
| ID | Requirement / test condition (proposed target) | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-PERF-01 | Home and article pages load-complete in ≤ 2 s on normal broadband (p95 of 20 sequential loads) | Assumed expectation – web-performance guidance; baseline ≈ 0.63 s | High | Formal run **NOT EXECUTED** |
| NFR-PERF-02 | HTML TTFB ≤ 600 ms (p95) | Assumed expectation – Web Vitals "good" ≤ 800 ms | Medium | Baseline 386 ms; **NOT EXECUTED** |
| NFR-PERF-03 | LCP ≤ 2.5 s, CLS ≤ 0.1 (images lack `width/height`) | Assumed expectation – Core Web Vitals | Medium | Lighthouse **NOT EXECUTED** |
| NFR-PERF-04 | Text assets (HTML/CSS/JS) are compressed | Assumed expectation – best practice | Medium | ⚠ Fixed build deviates: no `Content-Encoding` |
| NFR-PERF-05 | Static assets cacheable for repeat visits (`max-age` > 0) | Assumed expectation – best practice | Low | ⚠ Fixed build deviates: `max-age=0` |
| NFR-PERF-06 | No failing resource requests on a normal page load | Assumed expectation – efficiency | Low | ⚠ Fixed build deviates: 404 for `misson.jpeg` |
| NFR-PERF-07 | Comment paging stays fast on deep pages (≤ 1 s) | Assumed expectation – scalability | Medium | ≈ 35 ms to page 999 (single sample); larger data **NOT EXECUTED** |
| NFR-PERF-08 | Light concurrent load (5→10→20 VUs, read-only GETs of Home + articles, ≤ 2 min): 0 % errors, p95 ≤ 1 s, no lasting degradation | Assumed expectation; limits from CLAUDE.md §9 | High | **NOT EXECUTED**; script → `tests/test-scripts/` |
| NFR-PERF-09 | Concurrent comment posts are not lost or duplicated | Assumed expectation – data integrity | Low | **NOT EXECUTED** – writes shared data; ≤ 10 labelled comments only if approved |
| NFR-PERF-10 | Error responses (404/"not found" page) are as fast as normal pages | Assumed expectation – robustness | Low | ≈ 30 ms single sample; **NOT EXECUTED** |
| NFR-PERF-11 | Page usable when the third-party CDN is slow/blocked | Assumed expectation – resilience | Low | CDN CSS render-blocking; throttled test **NOT EXECUTED** |
| NFR-PERF-12 | Repeat views benefit from conditional requests (ETag → 304) | Assumed expectation – HTTP caching | Low | ETag present; 304 behaviour **NOT EXECUTED** |

## Out of scope
- Stress/spike/soak beyond 20 virtual users or 2 minutes (shared server, CLAUDE.md §9); capacity planning; database profiling.
- Absolute SLAs – none exist; targets are proposals needing approval in the test plan.
- Buggy-vs-fixed comparison – covered later in the test-run phases, not in these requirements.
