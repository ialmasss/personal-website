# Personal Website — Almas Zhaksybay (TSIS #01, Software Engineering, KBTU)

A trilingual (Kazakh / Russian / English) personal website built through a documented
vibe-coding workflow: requirements → design → coding → testing → launch.

- **Live (HTTPS):** https://almaszhaksybay.infinityfree.me
- **Repository:** https://github.com/ialmasss/personal-website
- **Hosting:** InfinityFree free plan + free InfinityFree subdomain
- **Stack:** semantic HTML5, plain CSS (custom properties, no framework), vanilla JavaScript. No build step, no npm runtime dependencies.

## Repository map

```
src/                    → the release; upload the CONTENTS of this folder to InfinityFree htdocs/
  *.html                → one file per page (home, education, portfolio, activities, plans, contact, 404)
  assets/css/style.css  → all presentation
  assets/js/content.js  → ALL text in kk / ru / en (content is separate from markup)
  assets/js/i18n.js     → language detection, switching, persistence, <html lang>, titles, meta
  assets/js/main.js     → navigation, rendering of lists, animations, contact form validation
  .htaccess             → HTTPS redirect, UTF-8, security headers, custom 404
docs/                   → engineering evidence for the report (T1–T8)
  diagrams/             → editable Mermaid / PlantUML sources
tests/check.mjs         → automated static checks (node, no dependencies)
tools/deploy_ftp.py     → uploads src/ to InfinityFree htdocs/ (asks for the FTP password, never stores it)
AGENTS.md               → instructions for AI coding agents working in this repo
```

## Commands

```bash
# run automated checks (translations complete, no TODO left, links/assets exist, a11y basics)
node tests/check.mjs

# preview locally (any static server works)
npx --yes serve src        # or: python -m http.server 8080 --directory src
```

## Documentation

| Task | File |
|------|------|
| T1 Requirements & Agile plan | [docs/01-requirements.md](docs/01-requirements.md) |
| T2 Content, privacy & ethics | [docs/02-content-privacy.md](docs/02-content-privacy.md) |
| T3 Design & UML | [docs/03-design.md](docs/03-design.md), [docs/diagrams](docs/diagrams) |
| T4/T7 AI workflow & review | [docs/05-ai-workflow.md](docs/05-ai-workflow.md) |
| T6 Testing & traceability | [docs/04-testing.md](docs/04-testing.md) |
| T8 Deployment & launch | [docs/06-deployment.md](docs/06-deployment.md) |

## License

Code: MIT (see [LICENSE](LICENSE)). Personal text and photos: © the author, all rights reserved.
