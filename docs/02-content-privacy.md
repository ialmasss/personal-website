# T2 — Content inventory, privacy and ethics

## 1. Content inventory (all three languages)
All visible text is stored once per language in `src/assets/js/content.js` under identical keys
(`kk`, `ru`, `en`). `tests/check.mjs` fails if a key is missing in any language.

| Page | Content block | KK | RU | EN | Source / owner |
|------|---------------|----|----|----|----------------|
| Home | Greeting, name, one-line identity, intro paragraph, quick links | ✔ | ✔ | ✔ | Written by author (AI-assisted draft, reviewed) |
| Education | KBTU, faculty/major, year, previous high school, timeline | ✔ | ✔ | ✔ | Author |
| Portfolio | Completed subjects + descriptions; projects + skills | ✔ | ✔ | ✔ | Author; descriptions checked against KBTU syllabi |
| Activities | Hobbies, achievements, extracurricular activities | ✔ | ✔ | ✔ | Author |
| Plans | Short-term and long-term study / career plans | ✔ | ✔ | ✔ | Author |
| Contact | Form labels, validation messages, links, privacy statement | ✔ | ✔ | ✔ | Author |
| All | Navigation, buttons, page titles, meta descriptions, footer, 404 | ✔ | ✔ | ✔ | Author |

### External items
| Item | Type | Source | Owner / license |
|------|------|--------|-----------------|
| Favicon / monogram `src/assets/img/favicon.svg` | Icon | Created in this repo | Author, MIT |
| Inline SVG icons (menu, arrow, GitHub, LinkedIn, mail) | Icons | Hand-written simple paths in this repo | Author, MIT |
| Fonts | System font stack | Operating system | No external font is loaded |
| Profile photo *(optional)* | Photograph | Author's own photo | Author, all rights reserved — publish only if comfortable |
| Certificates | — | **Not published** (documents excluded) | — |

No photographs of other people are used. If one is added later, written permission from that person
must be recorded in the table above before publishing.

## 2. Classification of personal details
| Detail | Classification | Where |
|--------|----------------|-------|
| First and last name | Public | Home, footer |
| University (KBTU), faculty, major, year of study | Public | Education |
| Previous high school (name + city only) | Public | Education |
| Completed subject names | Public | Portfolio |
| Grades / GPA / transcript | **Omitted** | — |
| Hobbies, achievements, extracurriculars | Public (author-chosen) | Activities |
| Professional links (GitHub, LinkedIn) | Public | Contact |
| Contact e-mail | Public (dedicated/academic address), assembled at runtime, not shown as plain text in HTML | Contact form |
| Personal e-mail used for hosting / GitHub login | Private | Not on site |
| Phone number | **Omitted** | — |
| Home address, exact date of birth | **Omitted** | — |
| IIN, student ID, passport data | **Omitted** | — |
| Family members, friends' names/photos | **Omitted** | — |
| Certificates / diplomas (scans) | **Omitted** | — |

## 3. Privacy and ethical risk assessment
| Risk | Description | Assessment | Control |
|------|-------------|-----------|---------|
| Oversharing | Personal site invites details that enable profiling or social engineering (birth date, school + home city + photo). | Medium | Only items marked *Public* above are published; no exact dates, no phone, no address. Content reviewed before each release. |
| Copyright | Icons, photos or text copied from the web. | Low | Only self-made SVGs and own text; no stock images; third-party items must be listed with license in §1. |
| False claims | AI assistants invent awards, internships or skill levels. | High | Every fact supplied by the author; unknown facts kept as `TODO:` and the release check fails until replaced. No skill "percentages". |
| Bias in generated text | AI text may be boastful, gendered, or culturally inaccurate in KZ/RU. | Medium | Author rewrote AI drafts in own voice; Kazakh text checked by a native speaker; neutral wording. |
| Account security | Loss of GitHub / InfinityFree / e-mail account would allow defacement. | Medium | Unique passwords in a password manager, 2FA on GitHub and e-mail, hosting password never committed (`.gitignore` blocks credential files). |
| Spam / harvesting | Public e-mail attracts spam. | Low | Address not present as plain text in HTML; form uses the visitor's own mail client; no server-side storage of visitor data. |

## 4. Contact method
The Contact page offers (1) a validated form that opens the visitor's own e-mail client with a
pre-filled message to the author's public address, and (2) professional links (GitHub, LinkedIn).
No phone number and no messenger accounts are published. The site stores no visitor data;
the only browser storage used is `localStorage.lang` (the chosen language).
