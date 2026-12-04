# AGENTS.md — instructions for AI coding agents

## Scope
Static personal website of a KBTU student, deployed to InfinityFree (Apache + PHP shared hosting).
In scope: the pages in `src/`, their styles, scripts and translations; docs in `docs/`.
Out of scope: backend databases, login, analytics, third-party trackers, paid services.

## Commands
- Checks: `node tests/check.mjs` — must print `ALL CHECKS PASSED` before any commit to `main`.
- Preview: `python -m http.server 8080 --directory src` then open http://localhost:8080

## Conventions
- **Content lives only in `src/assets/js/content.js`.** HTML holds structure and `data-i18n` keys, never visible copy.
- Every key must exist in all three languages: `kk`, `ru`, `en`. Same structure, same order.
- Semantic HTML: one `<h1>` per page, landmarks (`header`, `nav`, `main`, `footer`), `alt` on every `<img>`.
- CSS: custom properties in `:root`; mobile-first; no inline styles; respect `prefers-reduced-motion`.
- JS: vanilla ES2017+, no dependencies, no `innerHTML` with user input, no `eval`.
- Commit messages: Conventional Commits (`feat:`, `fix:`, `docs:`, `style:`, `test:`, `chore:`, `refactor:`).

## Privacy rules (hard constraints)
- Never add: phone number, home address, IIN/student ID, grades, transcripts, documents, photos of other people without consent.
- Never invent achievements, grades, employers or certificates. If a fact is unknown, leave a `TODO:` and ask the author — `tests/check.mjs` blocks release while any `TODO` remains.
- No secrets in the repo (FTP/hosting passwords live only in the author's password manager).

## Acceptance criteria
See `docs/01-requirements.md` (AC-01 … AC-12) and the traceability table in `docs/04-testing.md`.
