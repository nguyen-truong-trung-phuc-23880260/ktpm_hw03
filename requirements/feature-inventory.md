# Feature inventory – NodeJS Website (fixed build)

> Draft by AI (session 2026-12-02_requirements-analysis-buggy-build, Turn 2) – needs review.
> Observed on the live **fixed** build. The buggy build was **not** used as a source for this document.
> Items not executed are marked `NOT EXECUTED`.

| Field | Value |
|---|---|
| Build explored | fixed – https://nodejs1-fixed.ttbhanh.com/ (footer shows "Build 1 (fixed)") |
| Explored on | 2026-12-02, built-in browser (Chromium-based), desktop + 375×812 emulation |
| Method | Page text / DOM inspection, same-origin GET/OPTIONS requests (status, headers, timing), browser Performance API, console. No data was written to the site. |
| Explored by | AI-assisted |

## ⚠️ Correction to the starting hypothesis (CLAUDE.md §1)
CLAUDE.md assumed working Register/Login forms and a logged-in state. On the fixed build `/register` and `/login` are still
placeholders ("This page is under construction. Please comeback later!"): no form, no session, no cookie, no logout.
The real interactive feature is the **article comment board** (post, delete with confirmation, paging). The student should
decide whether to update CLAUDE.md §1/§8 and the module list (`COMMENT` and `ERR` are proposed new modules).

## Pages / routes
| # | Route | Status | Observed content |
|---|---|---|---|
| 1 | `/` | 200 | Navbar (logo → `/`, Home, Register, Login), 5 article cards (image, title link, summary), footer "Copyright © by TTBHanh / Build 1 (fixed)". `<title>` "NodeJS Website". No `<h1>`. |
| 2 | `/register` | 200 | `<title>` "Register"; `<h1>Register</h1>` + under-construction text; menu item Register highlighted |
| 3 | `/login` | 200 | `<title>` "Login"; same pattern |
| 4–8 | `/articles/1`…`/5` | 200 | `<title>` = article title (Design Research, Web & Mobile, Usability, Our Mission, Customer Support); `<h2>` title, image, justified body text, "Comments" section |
| 9 | `/articles/0`, `/6`, `/abc` | **200** | Layout + red alert "Request NOT found!" (HTTP status 200, `<title>` "NodeJS Website") |
| 10 | unknown routes (`/nonexistent`, `/logout`, `/profile`, `/admin`, `/robots.txt`, `/images/favicon.jpeg`) | 404 | Layout + red alert "Request not Found!" |
| 11 | `POST /comments` | NOT EXECUTED | Target of the "Add a new comment" form |
| 12 | `POST /comments/:id` | NOT EXECUTED | Target of each delete (✕) form |

`/logout`, `/profile`, `/admin` → 404: no such features exist.

## Components
### Navbar (all pages)
- Logo (`alt="NodeJS Website"`) → `/`; Home `/`, Register `/register`, Login `/login`. Fixed to top; collapses to a hamburger toggle at 375 px.
- `setActiveMenu()` (`/js/script.js`) highlights the item whose URL equals the current URL (verified on `/` and `/register`).
  The hamburger button works through Bootstrap's data-API (opening **NOT EXECUTED**).

### Home – article cards
| Card | Title → link | Image | Summary |
|---|---|---|---|
| 1 | Design Research → `/articles/1` | `design.jpg` loads | plain text |
| 2 | Web & Mobile → `/articles/2` | `mobile.png` loads | plain text |
| 3 | Usability → `/articles/3` | `usability.jpg` loads | plain text |
| 4 | Our Mission → `/articles/4` | `misson.jpeg` → **404 (broken image)** – note the file `/images/mission.jpeg` exists (200) | plain text |
| 5 | Customer Support → `/articles/5` | `customer.jpg` loads | text begins with literal **`<p>`** |

No `alt` on the 5 card images; image and title are two separate links to the same article.

### Article page
- Body in `<div class="text-justify">`; article 5 markup starts without an opening `<p>` yet contains `</p><p>`; article 4 is one block.
- Comment form: `POST /comments`, text input `comment` with **`required`** and **`maxlength="255"`**, hidden `articleId`, button Post. Label `for="comment"` but the input has no `id`. No CSRF token.
- Comment items: delete form `POST /comments/<id>` (`onsubmit="onDeleteComment(event)"`: `preventDefault()` + `confirm("Delete comment?")`, submits only on OK), icon-only ✕ button, comment text in a `word-wrap: break-word` block, date `(M/D/YYYY, h:mm:ss AM)`.
- **Order: newest first** (descending id) on page 1 of article 1 (ids 75, 74, 73). Ids are global across articles.
- Comment text is **HTML-encoded** on output: existing comments containing `<script>…`, `<img … onerror=…>`, `<h1>…DEFACED…` appear as escaped text (`&lt;script&gt;`), i.e. not executed.
- Existing data also contains **empty comments** (ids 74, 70, 65, 49, 48 on article 1; no text). Whether the server accepts empty input (vs. only the browser's `required`) is unknown – **NOT EXECUTED**.

### Pagination (`?page=n`, 3 comments per page)
- Pager appears only when there is more than one page (articles 2, 3, 4, 5 show none; article 1 shows one).
- Page 1: `Prev (disabled) · 1 · 2 · 3 · Next(?page=2)`; page 2: `Prev(1) · 1 · 2 · 3 · Next(3)`; page 3: `Prev(2) · 2 · 3 · 4 · Next(4)`; page 4: `3 · 4 · 5`. Arithmetic is correct (no string concatenation).
- Window of numbers slides (prev, current, next). Article 1 has at least 4 pages; total page count is not shown.
| `page=` | Result |
|---|---|
| `0`, `-1`, `abc`, `1.5` | treated as page 1 (comments 75–73), Prev disabled |
| `999` | 200, empty list; pager `Prev(998) · 10 · 11 · 12 · Next(1000)` – Next not disabled, numbers inconsistent |
| `articles/4?page=2` (single page article) | 200, empty list, no pager |

### Static assets & stack
- `Server: nginx/1.24.0 (Ubuntu)`, `X-Powered-By: Express`; no other security/caching headers on HTML.
- Bootstrap 3.3.6, jQuery 2.2.3, Font Awesome 4.7.0 from `maxcdn.bootstrapcdn.com`, Glyphicons local.
- `styles.css`: body font "Sentinel SSm A/B" (never loaded → default serif), colour `gray`, 18 px; `h1` 70 px; `h2` 25 px.
- Favicon `<link href="/images/favico.jpeg">` → 200 `image/jpeg` (the `type="image/icon"` attribute is not a valid MIME type).
- Static files: `Cache-Control: public, max-age=0`, ETag, Last-Modified; no `Content-Encoding`.
- No cookies readable by JS (`document.cookie` empty). `Set-Cookie` cannot be read via `fetch` – confirm in DevTools.

## Not found
No registration/login form, logout, profile, search, admin area, JSON API, `robots.txt`, `sitemap.xml`.

## Not verified
- HTTP→HTTPS redirect, HSTS, certificate (browser pane only reaches HTTPS; shell is blocked by the network allowlist).
- Behaviour of `POST /comments` and delete (would change shared data) – planned for execution with the student's go-ahead.
- Cross-browser rendering; mobile layout only seen on `/articles/1` (fixed) at 375 px.
- Comment data on this build was written by other testers (labels like `[HW03-QA]`, `[PERF_PROBE]`); treat as read-only.
