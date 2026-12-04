// Automated static checks for the release in src/. No dependencies: `node tests/check.mjs`.
// Use `--draft` to report remaining TODO markers as warnings instead of failures.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "src");
const DRAFT = process.argv.includes("--draft");
const LANGS = ["kk", "ru", "en"];
const NAV = ["index.html", "education.html", "portfolio.html", "activities.html", "plans.html", "contact.html"];

let failures = 0;
let warnings = 0;
const results = [];
function check(id, name, problems, { warnOnly = false } = {}) {
  const ok = problems.length === 0;
  if (!ok && warnOnly) warnings++;
  else if (!ok) failures++;
  results.push({ id, name, ok, warnOnly, problems });
}

// ---------- load content.js in a sandbox ----------
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(SRC, "assets/js/content.js"), "utf8"), sandbox);
const CONTENT = sandbox.window.SITE_CONTENT;
const CONFIG = sandbox.window.SITE_CONFIG;

const get = (obj, key) => key.split(".").reduce((n, k) => (n == null ? n : n[k]), obj);

function shape(value, path, out) {
  if (Array.isArray(value)) {
    out.push(`${path}[${value.length}]`);
    value.forEach((v, i) => shape(v, `${path}.${i}`, out));
  } else if (value && typeof value === "object") {
    Object.keys(value).forEach((k) => shape(value[k], path ? `${path}.${k}` : k, out));
  } else out.push(path);
  return out;
}

function strings(value, path, out) {
  if (typeof value === "string") out.push([path, value]);
  else if (value && typeof value === "object") Object.entries(value).forEach(([k, v]) => strings(v, `${path}.${k}`, out));
  return out;
}

// ---------- C-01 identical structure in all languages ----------
{
  const base = shape(CONTENT.en, "", []);
  const problems = [];
  for (const lang of ["kk", "ru"]) {
    const s = new Set(shape(CONTENT[lang], "", []));
    base.filter((k) => !s.has(k)).forEach((k) => problems.push(`${lang}: missing ${k}`));
    [...s].filter((k) => !base.includes(k)).forEach((k) => problems.push(`${lang}: extra ${k}`));
  }
  check("C-01", "Same keys and list lengths in kk / ru / en", problems);
}

// ---------- C-02 no empty strings ----------
check("C-02", "No empty translation strings",
  LANGS.flatMap((l) => strings(CONTENT[l], l, [])).filter(([, v]) => !v.trim()).map(([p]) => p));

// ---------- C-03 no TODO left (release gate) ----------
{
  const all = [...LANGS.flatMap((l) => strings(CONTENT[l], l, [])), ...strings(CONFIG, "config", [])];
  const todos = all.filter(([, v]) => /TODO/.test(v)).map(([p]) => p);
  check("C-03", "No TODO markers left (author-supplied facts filled in)", todos, { warnOnly: DRAFT });
}

// ---------- C-04 translations really differ & Kazakh letters present ----------
{
  const problems = [];
  const kk = strings(CONTENT.kk, "", []).map(([, v]) => v).join(" ");
  if (!/[әғқңөұүһі]/i.test(kk)) problems.push("kk text contains no Kazakh-specific letters");
  const en = Object.fromEntries(strings(CONTENT.en, "", []));
  for (const lang of ["kk", "ru"]) {
    // technology names (card meta, skills, profile tags) are proper nouns and stay the same in every language
    strings(CONTENT[lang], "", []).filter(([p]) => !/\.meta$|\.skills\.|\.tags\./.test(p)).forEach(([p, v]) => {
      if (v === en[p] && /[a-z]{4,}\s[a-z]{4,}/i.test(v) && !/TODO/.test(v)) problems.push(`${lang}${p} is identical to English`);
    });
  }
  check("C-04", "Kazakh/Russian are real translations, not English copies", problems);
}

// ---------- page checks ----------
const pages = readdirSync(SRC).filter((f) => f.endsWith(".html"));
const html = Object.fromEntries(pages.map((f) => [f, readFileSync(join(SRC, f), "utf8")]));
const attrs = (src, re) => [...src.matchAll(re)].map((m) => m[1]);

check("C-05", "Every page: lang, UTF-8, viewport, title, description, one h1, main landmark, skip link",
  pages.flatMap((f) => {
    const s = html[f]; const p = [];
    if (!/<html lang="(kk|ru|en)"/.test(s)) p.push(`${f}: <html lang> missing`);
    if (!/<meta charset="utf-8">/i.test(s)) p.push(`${f}: charset`);
    if (!/name="viewport"/.test(s)) p.push(`${f}: viewport`);
    if (!/<title>[^<]+<\/title>/.test(s)) p.push(`${f}: title`);
    if (!/name="description"/.test(s)) p.push(`${f}: meta description`);
    if ((s.match(/<h1[\s>]/g) || []).length !== 1) p.push(`${f}: must have exactly one h1`);
    if (!/<main id="main"/.test(s)) p.push(`${f}: main#main`);
    if (!/class="skip-link" href="#main"/.test(s)) p.push(`${f}: skip link`);
    return p;
  }));

check("C-06", "Every page has the full navigation and the 3-language switcher",
  pages.flatMap((f) => {
    const p = NAV.filter((n) => !html[f].includes(`${n}" data-nav=`)).map((n) => `${f}: nav link to ${n} missing`);
    LANGS.forEach((l) => { if (!html[f].includes(`data-lang="${l}"`)) p.push(`${f}: switcher ${l} missing`); });
    return p;
  }));

check("C-07", "Every data-i18n / data-key used in HTML exists in all languages",
  pages.flatMap((f) => {
    const keys = [
      ...attrs(html[f], /data-i18n="([^"]+)"/g).map((k) => [k, "string"]),
      ...attrs(html[f], /data-i18n-attr="([^"]+)"/g).flatMap((v) => v.split(";").map((pair) => [pair.split(":")[1], "string"])),
      ...attrs(html[f], /data-key="([^"]+)"/g).map((k) => [k, "array"]),
    ];
    const page = (html[f].match(/data-page="([^"]+)"/) || [])[1];
    keys.push([`meta.${page}.title`, "string"], [`meta.${page}.description`, "string"]);
    return keys.flatMap(([k, type]) => LANGS.filter((l) => {
      const v = get(CONTENT[l], k);
      return type === "array" ? !Array.isArray(v) : typeof v !== "string";
    }).map((l) => `${f}: ${l}.${k}`));
  }));

check("C-08", "All local links and assets exist",
  pages.flatMap((f) => attrs(html[f], /(?:href|src)="([^"#?]+)[^"]*"/g)
    .filter((u) => !/^(https?:|mailto:)/.test(u) && u !== "")
    .filter((u) => !existsSync(join(SRC, u.replace(/^\//, ""))))
    .map((u) => `${f}: ${u}`))
    .concat(LANGS.flatMap((l) => strings(CONTENT[l], l, []).filter(([p, v]) => p.endsWith(".href") && /\.html$/.test(v) && !existsSync(join(SRC, v))).map(([p, v]) => `${p}: ${v}`))));

check("C-09", "Images have alt text; form fields have labels",
  pages.flatMap((f) => {
    const p = [];
    (html[f].match(/<img\b[^>]*>/g) || []).filter((t) => !/\salt="/.test(t)).forEach((t) => p.push(`${f}: ${t}`));
    attrs(html[f], /<(?:input|textarea)[^>]*id="([^"]+)"/g).forEach((id) => {
      if (!html[f].includes(`for="${id}"`)) p.push(`${f}: #${id} has no <label>`);
    });
    return p;
  }));

// ---------- C-10 privacy: no phone numbers, IIN or street addresses in the release ----------
{
  const files = ["assets/js/content.js", ...pages];
  const problems = [];
  files.forEach((f) => {
    const s = readFileSync(join(SRC, f), "utf8");
    if (/(\+7|8)[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/.test(s)) problems.push(`${f}: looks like a phone number`);
    if (/\b\d{12}\b/.test(s)) problems.push(`${f}: looks like an IIN (12 digits)`);
    if (/\b(ул\.|көшесі|street|мкр\.|кв\.)/i.test(s)) problems.push(`${f}: looks like a home address`);
    if (/\bGPA\b|\bсредний балл\b/i.test(s)) problems.push(`${f}: grades must not be published`);
  });
  check("C-10", "Privacy: no phone, IIN, address or grades", problems);
}

// ---------- C-11 security hygiene in JS ----------
{
  const problems = [];
  ["assets/js/i18n.js", "assets/js/main.js"].forEach((f) => {
    const s = readFileSync(join(SRC, f), "utf8");
    if (/\.innerHTML\s*=|eval\(|new Function\(|document\.write/.test(s)) problems.push(`${f}: unsafe DOM/eval API`);
  });
  pages.forEach((f) => { if (/\sstyle="|<script>(?!\s*<\/script>)|\son[a-z]+="/i.test(html[f])) problems.push(`${f}: inline style/script/handler (breaks CSP)`); });
  if (!existsSync(join(SRC, ".htaccess")) || !/X-Forwarded-Proto/.test(readFileSync(join(SRC, ".htaccess"), "utf8"))) problems.push(".htaccess HTTPS redirect missing");
  check("C-11", "Security: no innerHTML/eval, no inline code (CSP), HTTPS redirect", problems);
}

// ---------- C-12 performance budget ----------
{
  const size = (dir) => readdirSync(dir).reduce((sum, f) => {
    const p = join(dir, f); const st = statSync(p);
    return sum + (st.isDirectory() ? size(p) : st.size);
  }, 0);
  const total = size(SRC);
  check("C-12", `Release weight under 300 KB (now ${(total / 1024).toFixed(1)} KB)`, total > 300 * 1024 ? ["too large"] : []);
}

// ---------- report ----------
for (const r of results) {
  const mark = r.ok ? "PASS" : r.warnOnly ? "WARN" : "FAIL";
  console.log(`${mark}  ${r.id}  ${r.name}`);
  r.problems.slice(0, 15).forEach((p) => console.log(`        - ${p}`));
  if (r.problems.length > 15) console.log(`        … and ${r.problems.length - 15} more`);
}
console.log("");
if (failures) {
  console.log(`${failures} check(s) FAILED${warnings ? `, ${warnings} warning(s)` : ""}`);
  process.exit(1);
}
console.log(warnings ? `ALL CHECKS PASSED with ${warnings} warning(s) (draft mode)` : "ALL CHECKS PASSED");
