# T4 / T7 — AI workflow and agentic review

**Tool:** Claude Code (Claude desktop app, Code tab) · **Model:** Claude Opus 5.5 (`claude-opus-5-5`)
The full transcripts go into `03_AI_Evidence.pdf` (export the session from the Claude app).

## 1. Initial prompt (exact, T4)
> *(attached: "Lesson #14 - Software Engineering - TSIS #01.pdf")*
> вот по этим условиям сделай сайт
> и еще создай репо и раздели на некоторые части
> и сделай примерно 10-15 коммитов
> и соблюдай все условия и еще размести сайт на хостинге который показан в этом файле

**First usable output:** commits `chore: initialize repository…` through `test: add dependency-free static checks…`
— the complete skeleton (7 pages, CSS, i18n engine, 3 dictionaries, contact form, `.htaccess`, checks, docs).
Personal facts were deliberately **not** generated: the agent left `TODO:` markers and a release check that
fails until the author supplies real information (prevents fabricated claims, see T2).

## 2. Context engineering
The agent was given the assignment PDF (requirements source). It then wrote its own context files and
used them for later steps: `docs/01-requirements.md` (FR/NFR/AC IDs), `AGENTS.md` (scope, commands,
conventions, privacy rules), and the repository map in `README.md`. Later prompts should reference these
files and IDs (e.g. "fix AC-07 in `src/assets/js/main.js`, keep rules in AGENTS.md").

## 3. Exchange log (≥ 6 meaningful exchanges)
| # | Phase | Prompt (summary — exact text in 03_AI_Evidence.pdf) | What the AI produced | My evaluation |
|---|-------|------|------|------|
| 1 | Planning | Initial prompt above + PDF | Read the 8 tasks, chose static multi-page + client i18n, planned repo layout and commits | ☐ fill in |
| 2 | Implementation | (same session) | Pages, CSS, i18n.js, main.js, content.js, .htaccess | ☐ |
| 3 | Testing | (same session) | `tests/check.mjs` (12 checks) + browser test of switching, mobile, form | ☐ |
| 4 | Debugging | (same session) | Fixed Windows "Filename too long" (`core.longpaths`), removed dead code in C-06 | ☐ |
| 5 | Content | Real facts: name, SITE / Information Systems, Gymnasium No. 13 Aktau, 21 subjects, projects *real-time chat* and *jobflow*, football, reading, Altyn Belgi, master's abroad, e-mail, GitHub, repo URL | Wrote kk/ru/en content; took project descriptions from the projects' own GitHub READMEs instead of inventing them; did not invent year of study, dates or clubs (not provided) | ☐ |
| 6 | Review | *"Review the repo against docs/01-requirements.md, security, accessibility and maintainability. List findings with file:line."* | ☐ | ☐ |
| 7 | Refactoring | *Apply accepted review findings* | ☐ | ☐ |

## 4. Agentic code review (T7)
Run a review agent (e.g. Claude Code `/code-review`, or a fresh chat given `AGENTS.md`, requirements and
the source). **Verify each finding yourself** before accepting it.

| # | Finding (from agent) | Decision | Reason / evidence |
|---|----------------------|----------|-------------------|
| 1 | | Accepted | |
| 2 | | Accepted | |
| 3 | | Accepted | |
| 4 | | Corrected *(agent's fix was wrong/partial — what I did instead)* | |
| 5 | | Rejected | |

## 5. Generated-code inspection (T4)
- Dependencies: none (no npm packages, no CDN). ✔
- Unused code: removed dead branch in `tests/check.mjs` C-06. ✔
- Placeholder text: all `TODO:` markers replaced; check C-03 passes. ✔
- Fabricated claims: none — facts only from the author. ✔
- Secrets: none in the repository. ✔
