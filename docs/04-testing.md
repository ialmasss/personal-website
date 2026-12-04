# T6 — Testing, security and quality

## 1. Requirements traceability
| AC | Requirement(s) | Test(s) | Result (local) | Result (deployed) |
|----|----------------|---------|----------------|-------------------|
| AC-01 | FR-02, FR-11 | T-01, T-02 | Pass | Pass |
| AC-02 | FR-09, FR-10, NFR-09 | T-03, T-04 | Pass | Pass |
| AC-03 | FR-09 | T-05 | Pass | Pass |
| AC-04 | NFR-01, FR-11 | T-06, T-07 | Pass | ☐ check on a phone |
| AC-05 | FR-03, FR-04 | T-08 | Pass | Pass |
| AC-06 | FR-07, NFR-05 | T-09 | Pass | ☐ |
| AC-07 | FR-07 | T-10 | Partly: address assembled and shown via button; mail-client opening to verify on host | ☐ |
| AC-08 | NFR-03 | T-11 | Pass | ☐ |
| AC-09 | NFR-03, FR-13 | T-12, T-13 | Pass | ☐ |
| AC-10 | FR-12 | T-14 | Pass (`/404.html`) | ☐ (Apache `ErrorDocument`) |
| AC-11 | NFR-05 | T-15 | n/a locally | Pass (http → https) |
| AC-12 | NFR-07 | T-16 | Pass (`ALL CHECKS PASSED`, no TODO) | Pass |

## 2. Test cases
Environment (local): Windows 11, Chromium (Claude desktop browser pane), `python -m http.server`, 2026-12-04.

| ID | Area | Steps | Expected | Result |
|----|------|-------|----------|--------|
| T-01 | Navigation | From Home click each nav item | Each page opens, its nav item has `aria-current="page"` | Pass |
| T-02 | Links | `node tests/check.mjs` (C-08) | All local links/assets exist | Pass |
| T-03 | Language switch | On Home click ҚАЗ, РУС, ENG | Text, `<title>`, meta description and `<html lang>` change without reload | Pass — RU: title "Almas — студент КБТУ", lang=ru |
| T-04 | Translation completeness | check C-01, C-02, C-04, C-07 | Same keys in kk/ru/en, nothing empty, no English copies | Pass |
| T-05 | Language persistence | Choose РУС on Home, open Contact without `?lang` | Contact is in Russian; nav links carry `?lang=ru` | Pass |
| T-06 | Responsive 375 px | Mobile viewport, every page | No horizontal scroll (`scrollWidth == innerWidth`) | Pass — 375 = 375 |
| T-07 | Mobile menu | Tap ☰, then Escape | Menu opens, `aria-expanded=true`; Escape closes it and returns focus to ☰ | Pass |
| T-08 | Portfolio content | Open Portfolio | Subjects and projects rendered as cards; external links `rel="noopener noreferrer"` | Pass |
| T-09 | Form validation | Submit with empty name and e-mail `bad` | Translated errors under fields, focus moves to first invalid field, nothing sent | Pass — focus on `cf-name` |
| T-10 | Form success | Submit valid data | Mail client opens with pre-filled message, success notice | Blocked: `SITE_CONFIG.emailUser` is TODO |
| T-11 | Keyboard | Press Tab on page load, tab through page | Skip link appears first; visible focus outline everywhere | Pass |
| T-12 | Alt text / labels | check C-09 | All images have `alt`, all fields have `<label>` | Pass |
| T-13 | Reduced motion | Enable "reduce motion" in OS, reload | Content visible immediately, no animation | Pass (CSS + JS branch) |
| T-14 | Error handling | Open `/404.html` and an unknown URL on host | Translated 404 page with home link | Pass locally and on host (`/nope` → HTTP 404, our page) |
| T-15 | HTTPS | Open `http://almaszhaksybay.infinityfree.me/portfolio.html` | Redirect to `https://` | Pass (2026-12-04) |
| T-16 | Automated release gate | `node tests/check.mjs` | `ALL CHECKS PASSED` | Pass |
| T-17 | Error language re-render | Show an error in RU, switch to KK | Error text switches to Kazakh | Pass |
| T-18 | Browser compatibility | Open site in Chrome, Firefox, Edge, Safari iOS | Same layout and behaviour | ☐ to do by author |
| T-19 | Security headers | Response headers of `/index.html` on deployed site | CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, HSTS present | Pass (2026-12-04) |
| T-20 | Kazakh glyphs on host | Open `?lang=kk` on deployed site | ә ғ қ ң ө ұ ү һ і render correctly | Pass (2026-12-04), all files served `charset=utf-8` |
| T-21 | Lighthouse | Chrome DevTools → Lighthouse (mobile) on deployed URL | Performance ≥ 90, Accessibility ≥ 90 | ☐ deployed |

## 3. Automated checks (`node tests/check.mjs`)
| Check | What it verifies |
|-------|------------------|
| C-01 … C-04 | i18n: identical structure, no empty strings, no TODO (release gate), real translations, Kazakh letters present |
| C-05, C-06 | Every page: lang, charset, viewport, title, description, one `h1`, `main`, skip link, full nav, 3-language switcher |
| C-07 | Every `data-i18n` / `data-key` used in HTML exists in all languages |
| C-08 | Local links and assets exist |
| C-09 | `alt` on images, `<label>` for fields |
| C-10 | Privacy: no phone, IIN, home address or grades in the release |
| C-11 | Security: no `innerHTML`/`eval`, no inline scripts/styles (CSP-safe), HTTPS redirect present |
| C-12 | Performance budget: release < 300 KB (currently ≈ 80 KB) |

## 4. Manual user testing (with at least one other person)
| Tester | Date | Device / browser | Task given | Observation | Defect? | Fix |
|--------|------|------------------|------------|-------------|---------|-----|
| Nurislam S. (classmate, agreed to be named) | 2026-12-04 | Own device, deployed site | Browse all pages, switch languages, try the contact form | Everything works and all required content is present; the visual design looks plain and unattractive | Yes — D-09 (usability/visual) | Redesign in iteration 2 (see `docs/03-design.md` §6) |

## 5. Defects and corrections
| ID | Found by | Description | Fix (commit) |
|----|----------|-------------|--------------|
| D-01 | Self-review | Dead code in check C-06 (unused regex and meaningless condition) | Removed before commit `test: add dependency-free static checks…` |
| D-02 | Planning | `.reveal` content would stay invisible if JS is disabled | `class="no-js"` on `<html>`, removed by i18n.js; CSS shows `.no-js .reveal` |
| D-03 | Tooling | `git add` failed on Windows ("Filename too long") | `git config core.longpaths true` |
| D-04 | Check C-04 | Tech names ("Spring Boot", stack labels) flagged as untranslated English | C-04 now skips `meta` and `skills` (`fix(test): …`) |
| D-06 | Deployment | `deploy_ftp.py` offered plain FTP after a *wrong password* (530), not only after a TLS failure | 530 now stops with a clear message; plain-FTP fallback only for connection errors |
| D-07 | Deployment | Files first uploaded into `htdocs/1_upload_now/` instead of `htdocs/` | Moved all items into `htdocs/` with the File Manager |
| D-08 | Deployment | FTP login rejected (530) | Uploaded via File Manager; `.htaccess` created in the File Manager editor from the GitHub copy |
| D-09 | User test | Visual design judged unattractive by tester | Iteration-2 redesign: gradient accent, profile card, stats, filter, card styling |
| D-10 | Self-check after redesign | White text on pastel gradient in dark mode had low contrast | `--on-gradient` colour per theme |
| D-11 | Self-check after redesign | Old CSS would stay cached for 7 days after re-upload | `?v=2` on asset URLs (DD-05) |
| D-05 | Self-review | Russian text must not assume grammatical gender of the author | Neutral wording ("Гимназия окончена…", "Учусь…") |

## 6. Security and dependability review
| Topic | Status |
|-------|--------|
| HTTPS | `.htaccess` redirects HTTP→HTTPS (works behind InfinityFree proxy via `X-Forwarded-Proto`); HSTS when on HTTPS. InfinityFree issues free SSL — must be activated in the control panel. |
| Input validation | Name 2–80 chars, e-mail pattern ≤ 120, message 10–1500; trimmed; `maxlength` in HTML; everything URL-encoded into `mailto:`. No server-side processing. |
| Output encoding | All dynamic text inserted via `textContent` / `createElement` (C-11). |
| CSP | `default-src 'self'`; no inline scripts/styles, no third-party origins. |
| Secrets | None in repo; `.gitignore` blocks `.env` and credential files; FTP password only in password manager. |
| Authentication | Not implemented (out of scope; no restricted content is published). |
| Graceful failure | `<noscript>` notice; missing translation key falls back to English and logs a warning; `localStorage` errors ignored (private mode). |
| Backup | Git history locally + GitHub remote; release tag `v1.0.0`; zip of `src/` kept with submission. |
