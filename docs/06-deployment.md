# T8 — Deployment and launch (InfinityFree)

## 1. One-time setup (done by the author — do not share passwords)
1. Sign up at <https://www.infinityfree.com> (free plan). Do **not** buy anything.
2. **Create Account** → choose a free subdomain, e.g. `yourname.free.nf` (any free InfinityFree domain extension is fine).
3. SSL: **not needed for free subdomains** — InfinityFree says they are "automatically protected by a system-wide certificate"
   (the SSL page refuses custom certificates for them). HTTPS worked immediately for `almaszhaksybay.infinityfree.me`.

## 2. Build the release
```bash
node tests/check.mjs          # must print ALL CHECKS PASSED (no --draft)
git tag -a v1.0.0 -m "TSIS #01 release"
git archive --format=zip -o release-v1.0.0.zip HEAD:src     # backup of exactly what is uploaded
```

## 3. Upload
**Option A — File Manager (simplest):** Control panel → *Online File Manager* → open `htdocs/` →
delete the default `index2.html` → upload every file and folder from `src/` (including the hidden `.htaccess`
and the `assets/` folder). The zip from step 2 can be uploaded and extracted in place.

**Option B — script:** `python tools/deploy_ftp.py` (host `ftpupload.net`, user `if0_43611968`; the password is typed at the prompt, TLS is tried first).

**Option C — FTP (FileZilla):** host/user/password from *Account → FTP Details* (keep them in your
password manager, never in the repo) → upload the contents of `src/` into `/htdocs/`.

## 4. Post-deployment checks (record results in `docs/04-testing.md`)
- [ ] `http://<subdomain>` redirects to `https://<subdomain>` (T-15)
- [ ] Every page in ҚАЗ / РУС / ENG, Kazakh letters correct (T-20)
- [ ] Every nav link, the 404 page (`/does-not-exist`), images/favicon load
- [ ] Contact form errors + success on a phone
- [ ] Response headers present (T-19), Lighthouse mobile (T-21)
- [ ] Screenshots: desktop + mobile, each language → for `01_Report.pdf`

## 5. Launch record
| Item | Value |
|------|-------|
| Public URL | `https://almaszhaksybay.infinityfree.me` |
| Final commit | see tag `v1.0.0` (`git rev-list -n 1 v1.0.0`) |
| Release tag | `v1.0.0` |
| Launch date | 2026-12-04 |
| Screenshots | `docs/screenshots/` |

## 6. Known hosting limitations (InfinityFree free plan)
- FTP login was rejected (530) on launch day; the release was uploaded through the web File Manager instead.
- `htdocs/` still contains InfinityFree's default `index2.html` and an empty `1_upload_now/` folder (harmless; `index.html` is served).
- The first visit may show a short browser check (InfinityFree anti-bot JavaScript); automated tools such as
  Lighthouse or `curl` may see that page instead of the site.
- PHP `mail()` is not available → contact form uses `mailto:` (DD-03).
- Daily hit / CPU limits; site can be suspended for inactivity; no SSH; propagation of a new subdomain can take up to 72 h.
- Free SSL must be renewed through the control panel if it is not auto-renewed.
