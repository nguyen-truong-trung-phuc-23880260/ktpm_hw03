# Requirements – GUI (NFR-GUI)

> Draft by AI (session 2026-12-02_requirements-analysis-buggy-build, Turn 2) – needs review.
> **Reference build: fixed.** `⚠ Fixed build deviates` = observed on the fixed build, contradicting a checklist/convention requirement.

| Field | Value |
|---|---|
| Module / area | GUI (layout, text, images, links, consistency, responsiveness, browser compatibility) |
| Explored on | fixed build, 2026-12-02, built-in browser (Chromium); mobile 375×812 emulation on `/articles/1` only |
| Explored by | AI-assisted (session: `2026-12-02_requirements-analysis-buggy-build`) |
| Technique basis | GUI checklist (content, images, links, layout, consistency, responsive); viewport/browser matrix from CLAUDE.md §8 |

## Observed behaviour
Bootstrap 3.3.6 layout: fixed navbar, 3-column card grid on Home, single-column justified article text, centred footer.
Grey (`#808080`) 18 px serif-fallback text; `h1` 70 px on Register/Login. Card 4 image broken; card 5 shows `<p>`.
Article 1 on a 375 px viewport: no horizontal overflow; justified text creates wide word gaps.

## Requirements / test conditions
| ID | Requirement / test condition | Source | Priority / risk | Evidence |
|---|---|---|---|---|
| NFR-GUI-01 | All images load; no broken-image icon | Student Confirmed – GUI checklist | High | ⚠ Fixed build deviates: `/images/misson.jpeg` 404 on Home card 4 and `/articles/4` |
| NFR-GUI-02 | No raw/escaped markup visible in content | Student Confirmed – GUI checklist (text) | Medium | ⚠ Fixed build deviates: Home card 5 shows `<p>We provide…` |
| NFR-GUI-03 | Spelling/brand name consistent | Student Confirmed – checklist (text) | Low | ⚠ "NodeJs"/"NodejS"; asset name "misson" |
| NFR-GUI-04 | Card grid aligned; consistent image sizes/spacing at desktop, tablet, mobile | Student Confirmed – layout consistency | Low | Images have different natural sizes; **verify at 3 viewports** |
| NFR-GUI-05 | Layout adapts to ≤375, 768 and ≥1200 px: no horizontal scroll, no overlap/cut-off, hamburger works | Student Confirmed – responsive design (viewport meta present) | High | `/articles/1` at 375 px OK; other pages/viewports **NOT EXECUTED** |
| NFR-GUI-06 | Fixed navbar does not cover page content (title/first paragraph) | Student Confirmed | Medium | `body{padding-top:50px}` vs logo `height:130px; margin-top:-60px` – **verify** |
| NFR-GUI-07 | Typography consistent: heading levels, sizes, fonts | Student Confirmed – consistency | Low | `h1` 70 px (Register/Login) vs `h2` 25 px; Home has no `h1`; declared font not loaded |
| NFR-GUI-08 | Body text alignment does not harm readability on narrow screens | Student Confirmed – typography | Low | ⚠ `text-justify` on 375 px shows uneven word spacing |
| NFR-GUI-09 | Pager shows current page highlighted, disabled Prev/Next visibly disabled | Observed (fixed): `active`/`disabled` classes | Medium | Disabled Prev on page 1 only; last-page Next disabled **not observed** (see FR-COMMENT-12) |
| NFR-GUI-10 | Comment area: ✕ icon aligned with text, date style uniform, long text wraps | Observed (fixed): `word-wrap: break-word` | Medium | Long/unbroken text **NOT EXECUTED** |
| NFR-GUI-11 | Favicon displays | Observed (fixed): `/images/favico.jpeg` 200 | Low | `type="image/icon"` invalid MIME – browser tab check **NOT EXECUTED** |
| NFR-GUI-12 | Error pages use the same layout with a readable red alert | Observed (fixed) | Low | `alert-danger text-center` |
| NFR-GUI-13 | Rendering equivalent in Chrome, Edge, Firefox (latest) | Student Confirmed – CLAUDE.md §8 | Medium | Only Chromium seen; **NOT EXECUTED** |
| NFR-GUI-14 | Icon font from third-party CDN failing does not break layout (graceful degradation) | Student Confirmed – resilience | Low | Font Awesome loads from CDN; offline case **NOT EXECUTED** |

## Out of scope
- Pixel-perfect comparison to a design (none exists); print/dark mode; browsers beyond Chrome/Edge/Firefox; real mobile devices.
- NFR-GUI-13 (rendering equivalent in Chrome, Edge, Firefox): not tested, no test case. Out of scope by student decision on 2026-12-02 (session `2026-12-02_gui-pipeline-buggy`: no extra browser installs). Its result is unknown.
