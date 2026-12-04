# T3 — Software design

## 1. Sitemap
```
/ (index.html)  Home ──┬── education.html   Education (KBTU, major, high school)
                       ├── portfolio.html   Subjects + Projects
                       ├── activities.html  Hobbies, achievements, extracurricular
                       ├── plans.html       Future plans
                       └── contact.html     Contact form, links, privacy statement
404.html  (served by Apache for unknown URLs)
Language: ?lang=kk|ru|en on any page → remembered in localStorage
```

## 2. Low-fidelity wireframes

**Desktop (≥ 860 px)**
```
┌──────────────────────────────────────────────────────────────────┐
│ [A] Name        Home Education Portfolio Activities Plans Contact│ ҚАЗ|РУС|ENG
├──────────────────────────────────────────────────────────────────┤
│  eyebrow text                                                    │
│  H1 — Page title                                                 │
│  lead paragraph (max ~65ch)                                      │
│                                                                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐              │
│  │ card title   │ │ card title   │ │ card title   │   (grid,     │
│  │ text …       │ │ text …       │ │ text …       │   auto-fit)  │
│  │ tag  link →  │ │ tag          │ │ tag  link →  │              │
│  └──────────────┘ └──────────────┘ └──────────────┘              │
├──────────────────────────────────────────────────────────────────┤
│ © year Name · Privacy · source on GitHub                         │
└──────────────────────────────────────────────────────────────────┘
```

**Mobile (< 860 px)**
```
┌────────────────────────┐
│ [A] Name   ҚАЗ РУС ENG ☰│
├────────────────────────┤   ☰ opens a full-width
│ H1 — Page title        │     vertical menu
│ lead paragraph         │
│ ┌────────────────────┐ │
│ │ card               │ │   cards stack in
│ └────────────────────┘ │   one column
│ ┌────────────────────┐ │
│ │ card               │ │
│ └────────────────────┘ │
│ footer                 │
└────────────────────────┘
```

## 3. Architecture
Static multi-page site, no server-side code and no build step — a good fit for InfinityFree's
free plan (Apache shared hosting) and for a small, content-driven site.

| Component | File | Responsibility |
|-----------|------|----------------|
| Pages | `src/*.html` | Semantic structure, landmarks, `data-i18n` keys, `data-page` id |
| Content store | `src/assets/js/content.js` | `window.SITE_CONTENT = { kk, ru, en }` — every visible string and list |
| I18n module | `src/assets/js/i18n.js` | Resolve language (URL → localStorage → browser → `en`), apply strings, set `<html lang>`, title, meta description, switcher state |
| UI module | `src/assets/js/main.js` | Mobile menu, active link, list/card rendering, scroll animations, contact form validation |
| Styles | `src/assets/css/style.css` | Design tokens, mobile-first layout, focus styles, reduced-motion |
| Server config | `src/.htaccess` | HTTPS redirect, UTF-8, security headers, caching, `ErrorDocument 404` |

**Navigation.** Identical header on every page; the current page link gets `aria-current="page"`.
On narrow screens the nav collapses behind a button with `aria-expanded`.

**Language switching.** Each switcher button is a real link (`?lang=kk`), so it works even if JS is
blocked and it can be shared. When JS runs it intercepts the click, re-renders the page in place
without reload, updates the URL with `history.replaceState`, and stores the choice in
`localStorage`. All internal links are rewritten to carry the current language, so the visitor never
loses their language when moving between pages.

**Storage.** No database and no cookies. Only `localStorage["lang"]`. The contact form keeps no data:
it opens the visitor's mail client via `mailto:`.

Diagrams (editable sources):
- Use case: [`diagrams/use-case.puml`](diagrams/use-case.puml)
- Sequence — language switch: [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd)
- Components: [`diagrams/components.mmd`](diagrams/components.mmd)

## 4. Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off |
|----|----------|--------------|-----------|
| DD-01 | **Client-side i18n from one content file** instead of three copies of every HTML page. | (a) `/kk/`, `/ru/`, `/en/` folders with duplicated HTML; (b) PHP includes. | ➕ one source of truth, structure identical across languages, checkable by script, instant switching. ➖ text needs JavaScript; search engines index mainly the default language. Mitigated with a `<noscript>` notice and English defaults in `<title>`. |
| DD-02 | **No CSS framework**, hand-written CSS with custom properties. | Bootstrap / Tailwind CDN. | ➕ ~10 KB, no unused code, no third-party requests, full control of design. ➖ more CSS to write and maintain by hand. |
| DD-03 | **`mailto:` contact form** instead of a PHP mailer. | PHP `mail()` (disabled on InfinityFree free plan), third-party form services (send visitor data to another company). | ➕ no server-side storage of personal data, no third-party processor, works on free hosting. ➖ requires the visitor to have a mail client; fallback: address shown on request via a "show e-mail" button. |
| DD-05 | **Cache-busting query (`?v=N`) on CSS/JS links** instead of disabling caching. | No caching; hashed file names via a build step. | ➕ fast repeat visits and instant updates, no build tool. ➖ version must be bumped by hand on each release. |
| DD-04 | **Static header duplicated in each HTML file** instead of injecting it with JS. | JS-injected header/footer partials. | ➕ navigation works without JS, better for accessibility and SEO. ➖ changing nav means editing 7 files (mitigated: check script verifies every page has the same nav links). |

## 5. Reuse and licenses
No third-party code is included. Icons are simple inline SVG paths written for this project (MIT).
System fonts are used. If a library is added later it must be listed here with its license.

## 6. Visual design (iteration 2 — after user feedback)
User test feedback (Nurislam S., 2026-12-04): *content and functions are correct, but the design is not attractive.*
Changes made in iteration 2:
- Indigo→teal gradient accent (`--gradient`), soft radial glows behind the header area, larger display headings.
- Home: two-column hero with an initials avatar "profile card" and tags; a stats strip (21 courses, 3 projects, 11 skills, 3 languages).
- Cards with category badges and hover lift; timeline items as cards; checklist-style lists.
- Portfolio: category filter for the 21 subjects (buttons with `aria-pressed`, counts per category, re-translated on language switch).
- Hero sections no longer fade in (above-the-fold content must be visible immediately).
- `--on-gradient` text colour per theme keeps contrast ≥ 4.5:1 in dark mode.
- Asset URLs carry `?v=2` so the 7-day cache in `.htaccess` does not serve the old CSS after a release.

### Original visual design (iteration 1)
- Restrained palette inspired by the reference sites (karpathy.ai, mihaileric.com): off-white background,
  near-black text, one accent colour (KBTU-like deep blue `#1f4ea8`), dark mode via `prefers-color-scheme`.
- Typography: system UI stack, 1.0625 rem base, line-height 1.65, max line length ~68ch.
- Motion: elements fade/slide in once on scroll (IntersectionObserver), disabled under `prefers-reduced-motion`.
