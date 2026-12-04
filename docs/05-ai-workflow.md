# T4 / T7 — AI workflow and agentic review

## Vibe-coding platform
| Item | Value |
|------|-------|
| Platform / tool | **Claude Code** — Claude desktop app (Windows), *Code* tab, free use allowed by the course ("Full AI use allowed") |
| Model | **Claude Opus 5.5** (`claude-opus-5-5`) |
| Dates | 2026-12-04 (one continuous session, several iterations) |
| Other AI | none |
| Paid subscriptions bought for this work | none |

The exact prompts and complete responses are in `03_AI_Evidence.pdf` (exported from the session).

## 1. Initial prompt (exact, T4)
> *(attached: "Lesson #14 - Software Engineering - TSIS #01.pdf")*
> вот по этим условиям сделай сайт
> и еще создай репо и раздели на некоторые части
> и сделай примерно 10-15 коммитов
> и соблюдай все условия и еще размести сайт на хостинге который показан в этом файле

**First usable output:** commits `1d2a13f` (repo init) through `7246119` (static checks): 7 pages, CSS, i18n engine,
three dictionaries, contact form, `.htaccess`, automated checks and docs T1–T3. The AI did **not** invent personal
facts: it left `TODO:` markers and a release check (C-03) that failed until I supplied real information.

## 2. Context engineering
- Requirements source given to the agent: the assignment PDF.
- The agent wrote and then reused its own context files: `docs/01-requirements.md` (FR/NFR/US/AC IDs),
  `AGENTS.md` (scope, commands, conventions, privacy rules), repository map in `README.md`.
- Facts were given as a structured list (name, faculty, major, school, 21 subjects, projects, hobbies, plans, contacts);
  project descriptions were taken from my own GitHub READMEs rather than generated.
- Test evidence came from real runs: `node tests/check.mjs`, browser checks (local and deployed), HTTP headers.

## 3. AI-use record (tool · date · prompt summary · output used · problems found · changes made · verification)
| # | Phase | Prompt summary | Output used | Problems found | Changes made | Verification source |
|---|-------|----------------|-------------|----------------|--------------|---------------------|
| 1 | Planning | Build the site from the PDF, repo with parts, 10–15 commits, deploy to the host in the PDF | Plan: static multi-page site + client-side i18n, repo layout, docs per task | PDF text extraction first stopped at line 400, so the "Submission details" pages were missed | Re-read the full PDF later; added AI-use record and submission guide | PDF text, re-read 2026-12-04 |
| 2 | Implementation | (same) | HTML skeletons, CSS, `i18n.js`, `main.js`, `content.js`, `.htaccess` | Windows "Filename too long" on `git add` | `git config core.longpaths true` | Git commit succeeded |
| 3 | Testing | (same) | `tests/check.mjs` (12 checks), browser tests of language switch, persistence, mobile menu, form errors, 404 | Dead code in check C-06 | Removed before commit | `ALL CHECKS PASSED (draft)`; browser JS assertions |
| 4 | Content | My real facts + repo URL | Trilingual content; projects from GitHub READMEs | C-04 flagged tech names ("Spring Boot") as untranslated; Russian text must not assume grammatical gender | C-04 skips tech labels; neutral Russian wording | `ALL CHECKS PASSED`; my own reading of kk/ru/en |
| 5 | Deployment / debugging | Help with InfinityFree: SSL page, FTP upload, "do it for me" | FTP deploy script (password typed by me, never stored); File Manager steps; SSL finding | `.com` domain added by mistake; FTP 530; script offered plain FTP after a wrong password; files uploaded into a subfolder | Used free subdomain; script stops on 530; files moved to `htdocs/`; `.htaccess` created from the GitHub copy | Live checks: all assets 200, HTTP→HTTPS, headers, 404 |
| 6 | Redesign (user test) | Tester said "everything is correct but the design is not pretty" | Gradient palette, profile hero, stats, subject filter, card styles | Dark-mode contrast of white text on pastel gradient; old CSS cached 7 days | `--on-gradient` colour; `?v=2` cache-busting | Screenshots light/dark, desktop/375 px; no horizontal scroll |
| 7 | Review | Review the code against requirements, security, accessibility, maintainability | Findings R-1…R-5 below | — | See §4 | Re-tested in browser after each fix |
| 8 | Documentation | Write report, evidence, reflection, submission guide | `01_Report.pdf`, `03_AI_Evidence.pdf`, reflection draft | — | Reviewed by me before submission | — |

## 4. Agentic code review (T7)
Prompt: *"Review the repository against docs/01-requirements.md, security, accessibility and maintainability;
list findings with file:line; I will verify each one."* Every finding was verified by reading the code and
re-testing in the browser.

| # | Finding (agent) | Decision | Reason / evidence |
|---|-----------------|----------|-------------------|
| R-1 | `link()` in `main.js` appends `?lang=` **after** a `#anchor` (`page.html#x?lang=kk`), so the language would be lost for anchor links. | **Accepted** | Reproduced by reading the code; fixed to insert the query before `#`. Footer link renders `contact.html?lang=en#privacy`. |
| R-2 | Static fallbacks are stale: `<title>` "Portfolio", brand "Almas", empty `meta description` — what crawlers, link previews and no-JS visitors see. | **Accepted** | Fallbacks now generated from the English content (real name, titles, descriptions). Verified in page source. |
| R-3 | Mobile menu stays open when tapping outside it. | **Accepted** | Added outside-click close; test: open menu, click heading → `aria-expanded="false"`. |
| R-4 | `form.reset()` right after `mailto:` loses the message if no mail app is installed; agent proposed replacing `mailto:` with a PHP mailer. | **Corrected** | PHP `mail()` is disabled on InfinityFree free hosting (DD-03), so the PHP part was not possible. Instead: the form keeps the text, and the success message tells the visitor to use "Show e-mail" if nothing opened. |
| R-5 | Split `content.js` into one JSON file per language and fetch only the active one to reduce payload. | **Rejected** | Whole release is ≈ 115 KB, far under the 300 KB budget (C-12); saving ≈ 30 KB would add a request on every language switch, break `file://` preview and complicate the translation-completeness check. |

## 5. Generated-code inspection (T4)
- Dependencies: none (no npm packages, no CDN, no external fonts). ✔
- Unused code: dead branch in `tests/check.mjs` C-06 removed. ✔
- Placeholder text: all `TODO:` replaced; check C-03 passes. ✔
- Fabricated claims: none — facts from me; project descriptions from my own READMEs. ✔
- Secrets: none in the repository; FTP password only typed at the script prompt. ✔

## 6. My evaluation of the AI
The AI was strongest at structure and verification: it produced a consistent architecture, wrote checks that caught
its own mistakes, and refused to invent facts. Weak points: it missed the last PDF pages on the first read, its first
visual design was too plain (found by a human tester, not by the AI), and its first FTP script handled a wrong
password badly. Every AI change was verified by an automated check, a browser test, or a live HTTP check.
