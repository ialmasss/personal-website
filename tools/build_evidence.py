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
             "The AI-use record table and review decisions are in docs/05-ai-workflow.md.</p>")
for i, ex in enumerate(exchanges, 1):
    phase, evaluation = EVAL[i - 1] if i <= len(EVAL) else ("Follow-up", "Reviewed by me.")
    parts.append(f"<h2>Exchange {i} — {esc(phase)}</h2><p class='meta'>{esc(ex['time'][:19].replace('T', ' '))} UTC</p>")
    parts.append("<p><b>Prompt (exact):</b></p><div class='prompt'>" + esc(ex["prompt"]) + "</div>")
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
