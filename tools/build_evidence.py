"""Build 03_AI_Evidence.html from the exported Claude Code transcript.
Usage: python -I build_evidence.py <transcript.jsonl> <out.html>
Each exchange = one prompt typed by the student + the assistant's complete text replies
and the list of tool actions it performed until the next prompt."""
import html
import json
import sys

sys.stdout.reconfigure(encoding="utf-8")
src, out = sys.argv[1], sys.argv[2]

EVAL = [
    ("Planning + implementation", "Accepted. The agent read the PDF, chose a static multi-page site with client-side i18n, created the repository and 14 meaningful commits, and refused to invent personal facts (TODO markers + release check). Problem found later: the first PDF read stopped before the 'Submission details' pages; corrected in exchange 7."),
    ("Content", "Accepted after review. Project descriptions were taken from my own GitHub READMEs, not invented. The agent left out facts I had not given (year of study, clubs). It also caught that its own check C-04 was too strict and fixed it. I re-read all three languages."),
    ("Deployment question", "Accepted. The agent refused to log in with my password (security) and proposed safer options: I sign in myself, and an FTP script that asks for the password locally."),
    ("Deployment debugging (SSL page)", "Accepted. It explained that the .com domain was wrong (not owned, 'Hosted on: Not Found') and gave correct steps for a free subdomain."),
    ("Debugging (FTP 530)", "Corrected. The agent admitted its script wrongly offered unencrypted FTP after an authentication error, fixed it, and prepared manual-upload folders instead."),
    ("Deployment (agent in browser)", "Accepted and verified: SSL is automatic for free subdomains, files moved from a subfolder into htdocs, .htaccess created from the GitHub copy, then every page/asset/header checked on the live site."),
    ("Testing feedback, redesign, review, documentation", "Accepted with verification: redesign after my classmate's feedback, agentic review (3 accepted, 1 corrected, 1 rejected), reflection draft, screenshots and this evidence file. I checked the redesigned pages myself on desktop and phone."),
]


# English translation / clarified wording of each original prompt. Written afterwards for readability;
# the AI received only the original text shown verbatim below each one.
CLARIFIED = [
    "(Attached: the TSIS #01 assignment PDF.)\nFollowing the requirements in this file, build the personal website. "
    "Also create a Git repository, organise it into logical parts and make roughly 10–15 commits. "
    "Follow every condition of the assignment and deploy the site to the hosting provider named in the file.",
    "Here is my personal information for the website:\n"
    "1. Name: Zhaksybay Almas (Жақсыбай Алмас). Faculty: SITE (School of Information Technology and Engineering); "
    "major: Information Systems. School: Gymnasium No. 13, Aktau.\n"
    "Completed disciplines: the 21 KBTU courses listed in the original (Calculus 1 … Software Engineering).\n"
    "Projects: a real-time chat application and JobFlow.\n"
    "Hobbies and achievements: football, reading books, the Altyn Belgi award.\n"
    "Future plans: a master's degree abroad (Europe or USA), then work as a software engineer at a large company.\n"
    "Contacts: e-mail and GitHub profile.\n"
    "2. Repository for the project: https://github.com/ialmasss/personal-website",
    "If I send you my hosting account credentials, can you do the deployment for me?",
    "(Attached: screenshot of the InfinityFree SSL certificate page.)\nWhat should I do on this page? "
    "Can you continue the deployment yourself from here?",
    "(Pasted: terminal output of tools/deploy_ftp.py.)\nThe FTP upload failed with \"530 Login authentication failed\". "
    "Alternatively, send me the files and I will upload them through the hosting website myself — "
    "I could not find the SSL settings.",
    "I have signed in to my hosting account in your built-in browser. Please complete the deployment yourself.",
    "(Attached: screenshot of the course rule \"Full AI use allowed\".)\nCheck the assignment file: what exactly must be "
    "submitted to Kibo — do I need to prepare the report and the AI evidence? If so, give me a complete guide on what "
    "to submit and what to do.\nMy classmate Nurislam Syrgabaev has already tested the site: everything works "
    "correctly, but the design is not attractive.\nYou may also draft my reflection — the instructor allowed AI to "
    "write it, and the assignment says \"Full AI use allowed\".",
]

SUMMARY = [
    ("T1, T3, T4, T6, T8", "Build the whole project from the assignment", "Docs T1–T3, 7 pages, i18n, checks, repo with commits", "Accepted; later found the PDF was read only partly → re-read"),
    ("T2, T5", "Fill in real personal content in 3 languages", "Trilingual content; projects from my READMEs", "Accepted after my review; check C-04 corrected"),
    ("T8", "Delegate deployment with my password", "Refused for security; safer options", "Accepted"),
    ("T8", "Understand the SSL page", "Wrong .com domain identified; free subdomain used", "Accepted"),
    ("T6, T8", "Fix FTP 530 failure", "Script stops on 530; manual-upload folders", "Corrected (script was unsafe)"),
    ("T8", "Finish deployment in the browser", "Files moved to htdocs, .htaccess, live checks", "Accepted, verified on live site"),
    ("T6, T7", "Submission, redesign after user test, reflection", "Redesign, review R-1…R-5, report, evidence", "Accepted with verification"),
]


def text_of(content):
    if isinstance(content, str):
        return content
    parts = []
    for block in content or []:
        if block.get("type") == "text":
            parts.append(block.get("text", ""))
    return "\n".join(parts)


def is_human_prompt(entry):
    if entry.get("type") != "user" or entry.get("isMeta") or entry.get("isSidechain"):
        return None
    content = entry["message"].get("content")
    if isinstance(content, list) and any(b.get("type") == "tool_result" for b in content):
        return None
    raw = text_of(content)
    kept = []
    for chunk in raw.split("<system-reminder>"):
        if "</system-reminder>" in chunk:
            chunk = chunk.split("</system-reminder>", 1)[1]
        kept.append(chunk)
    text = "".join(kept).strip()
    if not text or text.startswith("<local-command") or text.startswith("<command-name>") or text == "Tool loaded.":
        return None
    return text


def tool_line(block):
    name = block.get("name", "")
    inp = block.get("input") or {}
    detail = inp.get("description") or inp.get("action_summary") or inp.get("file_path") or inp.get("url") or inp.get("query") or ""
    if name == "mcp__Claude_Browser__browser_batch":
        acts = [a.get("input", {}).get("action_summary") or a.get("name") for a in inp.get("actions", [])]
        detail = "; ".join(a for a in acts if a)[:300]
    short = name.replace("mcp__Claude_Browser__", "browser.").replace("mcp__ccd_turn__", "app.").replace("mcp__", "")
    return f"{short}: {detail}"[:320]


exchanges = []
for line in open(src, encoding="utf-8"):
    entry = json.loads(line)
    prompt = is_human_prompt(entry)
    if prompt is not None:
        exchanges.append({"prompt": prompt, "time": entry.get("timestamp", ""), "replies": [], "tools": []})
        continue
    if not exchanges or entry.get("type") != "assistant" or entry.get("isSidechain"):
        continue
    for block in entry["message"].get("content") or []:
        if block.get("type") == "text" and block.get("text", "").strip():
            exchanges[-1]["replies"].append(block["text"].strip())
        elif block.get("type") == "tool_use":
            exchanges[-1]["tools"].append(tool_line(block))

esc = html.escape
parts = ["""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>03_AI_Evidence — Zhaksybay Almas</title>
<style>
body{font:11pt/1.5 'Segoe UI',Arial,sans-serif;color:#111;max-width:900px;margin:24px auto;padding:0 16px}
h1{font-size:20pt;margin:0 0 4px}h2{font-size:14pt;margin:28px 0 8px;border-bottom:2px solid #4338ca;padding-bottom:4px;page-break-after:avoid}
table{border-collapse:collapse;width:100%;margin:8px 0}td,th{border:1px solid #ccc;padding:4px 8px;text-align:left;vertical-align:top}
.prompt{background:#eef2ff;border-left:4px solid #4338ca;padding:8px 12px;white-space:pre-wrap;font-family:Consolas,monospace;font-size:9.5pt}
.reply{background:#f8fafc;border-left:4px solid #0f766e;padding:8px 12px;white-space:pre-wrap;font-size:10pt;margin:6px 0}
.tools{font-family:Consolas,monospace;font-size:8.5pt;color:#334155;white-space:pre-wrap;background:#f1f5f9;padding:6px 10px}
.clar{background:#fff;border:1px solid #c7d2fe;border-left:4px solid #4338ca;padding:8px 12px;white-space:pre-wrap;font-size:10.5pt}
.eval{background:#fffbeb;border-left:4px solid #d97706;padding:8px 12px}
.meta{color:#555;font-size:9.5pt}
</style></head><body>"""]
parts.append("<h1>03_AI_Evidence — TSIS #01 Personal Website</h1>")
parts.append("<p class='meta'>Software Engineering · KBTU · Zhaksybay Almas · generated from the exported session transcript on 2026-12-04</p>")
parts.append("<table><tr><th>Platform</th><td>Claude Code — Claude desktop app (Windows), Code tab</td></tr>"
             "<tr><th>Model</th><td>Claude Opus 5.5 (claude-opus-5-5)</td></tr>"
             "<tr><th>Date</th><td>2026-12-04</td></tr>"
             f"<tr><th>Exchanges</th><td>{len(exchanges)} prompts typed by the student (≥ 6 required)</td></tr>"
             "<tr><th>Course rule</th><td>Full AI use allowed</td></tr></table>")
parts.append("<p>Each exchange shows the <b>exact prompt</b>, the assistant's <b>complete written responses</b>, the "
             "<b>actions</b> it performed with tools (commands, file edits, browser steps), and <b>my evaluation</b>. "
             "Raw tool outputs are omitted for length; they are in the exported transcript (available on request). "
             "The AI-use record table and review decisions are in docs/05-ai-workflow.md.</p>"
             "<p><b>About the prompts.</b> I typed my prompts in Russian, quickly, as in a normal working session. "
             "For readability each exchange first gives an <i>English translation / clarified wording</i> that I wrote "
             "afterwards; directly below it is the <i>original prompt, verbatim and unedited</i> (typos included) — "
             "this original is exactly what the AI received.</p>")
parts.append("<h2>Summary of exchanges</h2><table><tr><th>#</th><th>Tasks</th><th>Goal</th><th>Result</th><th>Decision</th></tr>"
             + "".join(f"<tr><td>{i}</td>" + "".join(f"<td>{esc(c)}</td>" for c in row) + "</tr>"
                       for i, row in enumerate(SUMMARY[:len(exchanges)], 1)) + "</table>")
for i, ex in enumerate(exchanges, 1):
    phase, evaluation = EVAL[i - 1] if i <= len(EVAL) else ("Follow-up", "Reviewed by me.")
    parts.append(f"<h2>Exchange {i} — {esc(phase)}</h2><p class='meta'>{esc(ex['time'][:19].replace('T', ' '))} UTC</p>")
    if i <= len(CLARIFIED):
        parts.append("<p><b>Prompt — English translation / clarified wording</b> <span class='meta'>(written afterwards for "
                     "readability; not sent to the AI)</span>:</p><div class='clar'>" + esc(CLARIFIED[i - 1]) + "</div>")
    parts.append("<p><b>Original prompt — verbatim, unedited</b> <span class='meta'>(typed in Russian; exactly what the AI "
                 "received)</span>:</p><div class='prompt'>" + esc(ex["prompt"]) + "</div>")
    parts.append("<p><b>Response (complete text):</b></p>")
    for r in ex["replies"]:
        parts.append("<div class='reply'>" + esc(r) + "</div>")
    if ex["tools"]:
        parts.append(f"<p><b>Actions performed ({len(ex['tools'])}):</b></p><div class='tools'>" + esc("\n".join(ex["tools"])) + "</div>")
    parts.append("<p><b>My evaluation:</b></p><div class='eval'>" + esc(evaluation) + "</div>")
parts.append("</body></html>")
open(out, "w", encoding="utf-8").write("\n".join(parts))
print(len(exchanges), "exchanges")
for ex in exchanges:
    print("-", ex["prompt"][:70].replace("\n", " "), "| replies:", len(ex["replies"]), "| tools:", len(ex["tools"]))
