# T1 — Requirements baseline and Agile plan

## 1. Context
| Item | Value |
|------|-------|
| Product | Trilingual personal website of a KBTU student |
| Target audience | KBTU teachers and classmates; internship recruiters; exchange/master's admissions; friends and family (KZ/RU speakers) |
| User goals | Learn who the author is, what they study, what they can do, and how to contact them — in their own language, on any device |
| Constraints | InfinityFree free hosting (static files + PHP, no SSH, no paid domain); individual work; 3 languages mandatory; no purchased services |
| Exclusions | Login/authentication, private photo gallery, blog/CMS, comments, analytics/trackers, grades and documents |

## 2. Risks
| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|-----------|--------|-----------|
| R-01 | Oversharing personal data | M | H | Privacy classification (T2); check script forbids phone/IIN patterns |
| R-02 | AI generates fabricated achievements | H | H | All facts come from author; `TODO:` markers block release |
| R-03 | Poor Kazakh translation | M | M | Author reviews every string; native speaker check |
| R-04 | InfinityFree outage / suspension | L | M | Source backed up in Git + GitHub; redeploy in minutes |
| R-05 | Cyrillic/Kazakh glyphs broken on host | L | M | UTF-8 meta + `AddDefaultCharset UTF-8`; test on deployed site |
| R-06 | Scope creep (auth, blog) | M | M | Exclusions list; backlog priority |

## 3. Functional requirements
| ID | Requirement | Priority |
|----|-------------|----------|
| FR-01 | Home page shows a short introduction (name, university, major, one-line identity) and a visible language selector. | Must |
| FR-02 | Education page shows KBTU, major, year of study and previous high school. | Must |
| FR-03 | Portfolio page lists completed subjects with accurate one-sentence descriptions. | Must |
| FR-04 | Portfolio page lists projects / evidence of skills; external links only when safe to publish. | Must |
| FR-05 | Activities page shows hobbies, achievements and extracurricular activities. | Must |
| FR-06 | Plans page shows future study and career plans. | Must |
| FR-07 | Contact page provides professional links and a contact form that validates input and does not reveal unnecessary personal data. | Must |
| FR-08 | Contact page contains a short privacy statement. | Must |
| FR-09 | A language switcher (ҚАЗ / РУС / ENG) is available on every page; switching keeps the user on the same page and is remembered on next visit. | Must |
| FR-10 | Page `<title>`, meta description, `<html lang>`, navigation, buttons and validation messages change with the selected language. | Must |
| FR-11 | Navigation bar with all main pages on every page; current page highlighted; collapsible on mobile. | Must |
| FR-12 | Unknown URLs show a custom, translated 404 page with a link home. | Should |
| FR-13 | Subtle entrance animations on scroll. | Could |

## 4. Non-functional requirements
| ID | Category | Requirement | Measure |
|----|----------|-------------|---------|
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px wide without horizontal scrolling. | Manual test at 360, 768, 1280 px |
| NFR-02 | Usability | Any page reachable in ≤ 1 click from any other page; language switch in ≤ 1 click. | Navigation test |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: contrast ≥ 4.5:1, keyboard navigation, visible focus, skip link, alt text, labelled form fields, reduced motion respected. | Lighthouse a11y ≥ 90 + manual keyboard test |
| NFR-04 | Privacy | No phone, address, ID numbers, grades or documents; contact without exposing a personal email in page source. | Check script + review |
| NFR-05 | Security | HTTPS only; security headers; no secrets in repo; form input validated and length-limited; no `innerHTML` with user input. | Header check on deployed URL |
| NFR-06 | Performance | Total page weight < 300 KB, no external runtime dependencies, Lighthouse performance ≥ 90 on mobile. | Lighthouse |
| NFR-07 | Maintainability | Content separated from markup in one file; check script validates translation completeness; AGENTS.md documents conventions. | `node tests/check.mjs` |
| NFR-08 | Compatibility | Works in latest Chrome, Firefox, Edge, Safari (iOS). | Browser test |
| NFR-09 | Internationalisation | UTF-8 everywhere; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) render correctly. | Deployed check |

## 5. User stories and acceptance criteria
| Story | Acceptance criteria (Given / When / Then) |
|-------|-------------------------------------------|
| **US-01** As a teacher, I want to see the student's education quickly, so that I can verify the brief is covered. | **AC-01** Given I am on any page, when I click "Education", then I see KBTU, the major and the previous high school. |
| **US-02** As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I understand it fully. | **AC-02** Given the site is in English, when I click "ҚАЗ", then all navigation, headings, text and the page title are in Kazakh and `<html lang="kk">`. <br>**AC-03** Given I chose Kazakh, when I open another page or return later, then the site is still in Kazakh. |
| **US-03** As a recruiter on a phone, I want a readable layout, so that I can review skills on the go. | **AC-04** Given a 360 px wide screen, when I open any page, then there is no horizontal scroll and the menu opens with a button. |
| **US-04** As a recruiter, I want to see projects and skills, so that I can judge practical ability. | **AC-05** Given I open Portfolio, when the page loads, then I see completed subjects and projects, each with a description; external links open safely (`rel="noopener"`). |
| **US-05** As a visitor, I want to contact the author without needing their phone number, so that I can reach out safely. | **AC-06** Given I submit the form with an empty name or invalid email, then a translated error appears next to the field and nothing is sent. <br>**AC-07** Given valid input, when I submit, then my mail client opens with the message pre-filled and a success notice is shown. |
| **US-06** As a keyboard / screen-reader user, I want to navigate without a mouse, so that the site is accessible. | **AC-08** Given I press Tab on page load, then a "Skip to content" link appears and every interactive element has a visible focus outline. <br>**AC-09** Given any image, then it has meaningful `alt` text; given "reduce motion" is on, then animations are disabled. |
| **US-07** As a visitor who mistypes a URL, I want a helpful error page, so that I am not lost. | **AC-10** Given a non-existent URL on the deployed site, then a translated 404 page with a home link is shown. |
| **US-08** As the author, I want the site served securely, so that visitors trust it. | **AC-11** Given I open `http://` URL, then I am redirected to `https://`. <br>**AC-12** Given the release, when `node tests/check.mjs` runs, then it passes (all keys in 3 languages, no TODO, links valid). |

## 6. Prioritised backlog
| # | Item | Links | Priority | Iteration |
|---|------|-------|----------|-----------|
| 1 | Repo, README, AGENTS.md | NFR-07 | Must | 1 |
| 2 | Requirements, privacy, design docs | T1–T3 | Must | 1 |
| 3 | Page skeletons + navigation | FR-11, NFR-02 | Must | 1 |
| 4 | Responsive CSS | NFR-01, NFR-03 | Must | 1 |
| 5 | i18n engine + 3 dictionaries | FR-09, FR-10 | Must | 1 |
| 6 | Real personal content (author-provided) | FR-01…FR-06 | Must | 2 |
| 7 | Contact form + privacy statement | FR-07, FR-08 | Must | 2 |
| 8 | Animations, reduced motion | FR-13 | Could | 2 |
| 9 | 404 + .htaccess security | FR-12, NFR-05 | Should | 2 |
| 10 | Automated checks + test log | NFR-07, AC-12 | Must | 2 |
| 11 | Deploy to InfinityFree + deployed tests | T8 | Must | 2 |

## 7. Iterations and supervision checkpoints
| Iteration | Goal | Delivered | Changes after teacher checkpoint *(fill in)* |
|-----------|------|-----------|----------------------------------------------|
| 1 | Foundations: docs, skeleton, styles, i18n | Backlog items 1–5 | *(fill in after checkpoint)* |
| 2 | Content, quality and launch | Backlog items 6–11; real content in 3 languages; year of study and dates left out (not needed, less personal data) | *(fill in after checkpoint)* |
