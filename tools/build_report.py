"""Build 01_Report.html from the repo docs. Usage: python -I build_report.py <repo> <out.html>"""
import base64
import html
import pathlib
import re
import sys

import markdown

repo, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
docs = repo / "docs"
md = markdown.Markdown(extensions=["tables", "fenced_code", "sane_lists"])


def render(path):
    md.reset()
    text = path.read_text(encoding="utf-8")
    return md.convert(text).replace("<h1>", '<h1 class="ptitle">', 1)


def img(name, caption):
    data = base64.b64encode((docs / "screenshots" / name).read_bytes()).decode()
    return f"<figure><img src='data:image/png;base64,{data}' alt='{html.escape(caption)}'><figcaption>{html.escape(caption)}</figcaption></figure>"


USE_CASE = """flowchart LR
  V([Visitor]):::actor
  AT([Keyboard / screen-reader user]):::actor
  A([Author]):::actor
  subgraph S[Personal website]
    UC1((View introduction))
    UC2((Read education))
    UC3((Browse subjects & projects))
    UC4((Read activities & plans))
    UC5((Switch language KK/RU/EN))
    UC6((Send contact message))
    UC7((Validate form input))
    UC8((Navigate with keyboard))
    UC9((Update content & deploy))
  end
  V --> UC1 & UC2 & UC3 & UC4 & UC5 & UC6
  UC6 -. include .-> UC7
  AT -- is a Visitor --> V
  AT --> UC8
  A --> UC9
  classDef actor fill:#eef2ff,stroke:#4338ca"""

diagrams = [
    ("Use-case diagram (source: docs/diagrams/use-case.puml)", USE_CASE),
    ("Sequence diagram — language switch (docs/diagrams/sequence-language-switch.mmd)",
     (docs / "diagrams" / "sequence-language-switch.mmd").read_text(encoding="utf-8")),
    ("Component diagram (docs/diagrams/components.mmd)",
     (docs / "diagrams" / "components.mmd").read_text(encoding="utf-8")),
]

sections = [
    ("T1 — Requirements", "01-requirements.md"),
    ("T2 — Content and privacy", "02-content-privacy.md"),
    ("T3 — Design and architecture", "03-design.md"),
    ("T5/T6 — Testing and traceability", "04-testing.md"),
    ("T4/T7 — AI workflow and agentic review", "05-ai-workflow.md"),
    ("T8 — Deployment and launch", "06-deployment.md"),
]

p = ["""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>01_Report — Zhaksybay Almas — TSIS #01</title>
<style>
@page{size:A4;margin:16mm 14mm}
body{font:10.5pt/1.5 'Segoe UI',Arial,sans-serif;color:#111}
h1{font-size:22pt;margin:0}h2{font-size:15pt;border-bottom:2px solid #4338ca;padding-bottom:3px;margin-top:22px}
h3{font-size:12pt;margin-top:16px}h4{font-size:11pt}
.part{page-break-before:always}
.part>h1.ptitle{font-size:17pt;color:#4338ca;margin-bottom:6px}
table{border-collapse:collapse;width:100%;margin:6px 0;font-size:9pt;page-break-inside:auto}
tr{page-break-inside:avoid}td,th{border:1px solid #bbb;padding:3px 6px;text-align:left;vertical-align:top}th{background:#eef2ff}
pre{background:#f4f6fb;padding:8px;font-size:8.5pt;white-space:pre-wrap;border-radius:4px}code{font-family:Consolas,monospace;font-size:9pt}
blockquote{border-left:4px solid #0f766e;margin:6px 0;padding:4px 10px;background:#f0fdfa}
figure{margin:10px 0;text-align:center;page-break-inside:avoid}figure img{max-width:100%;border:1px solid #ccc}figcaption{font-size:9pt;color:#555}
.cover{height:250mm;display:flex;flex-direction:column;justify-content:center}
.cover .sub{font-size:13pt;color:#444}.mermaid{page-break-inside:avoid;text-align:center;margin:8px 0}
.kv th{width:30%}
</style></head><body>"""]

p.append("""<section class="cover"><p class="sub">Kazakh-British Technical University · Software Engineering</p>
<h1>TSIS #01 — Personal Website</h1><p class="sub">01_Report</p>
<table class="kv"><tr><th>Student</th><td>Zhaksybay Almas (Жақсыбай Алмас)</td></tr>
<tr><th>Faculty / major</th><td>SITE · Information Systems</td></tr>
<tr><th>Public HTTPS URL</th><td>https://almaszhaksybay.infinityfree.me</td></tr>
<tr><th>Repository</th><td>https://github.com/ialmasss/personal-website</td></tr>
<tr><th>Release</th><td>tag v1.0.0 (first launch) + redesign iteration 2, 2026-12-04</td></tr>
<tr><th>Hosting</th><td>InfinityFree (free subdomain, automatic SSL)</td></tr>
<tr><th>Vibe-coding platform</th><td>Claude Code (Claude desktop app, Code tab) · model Claude Opus 5.5</td></tr>
<tr><th>AI use</th><td>Full AI use allowed (course rule). AI-use record: section T4/T7 and 03_AI_Evidence.pdf</td></tr>
<tr><th>Tester</th><td>Nurislam Syrgabaev (manual test, see T5/T6)</td></tr></table>
<h3>Contents</h3><ol>""" + "".join(f"<li>{html.escape(t)}</li>" for t, _ in sections) +
         "<li>UML diagrams</li><li>Screenshots</li><li>Reflection</li></ol></section>")

for title, fname in sections:
    p.append(f"<section class='part'>{render(docs / fname)}</section>")

p.append("<section class='part'><h1 class='ptitle'>UML diagrams</h1>")
for cap, src in diagrams:
    p.append(f"<h3>{html.escape(cap)}</h3><pre class='mermaid'>{html.escape(src)}</pre>")
p.append("</section>")

p.append("<section class='part'><h1 class='ptitle'>Screenshots (live site, iteration 2)</h1>")
p.append(img("desktop-home-en-light.png", "Home page, English, light theme, 1280 px"))
p.append(img("desktop-home-en-dark.png", "Home page, English, dark theme, 1280 px"))
p.append(img("desktop-home-kk-dark.png", "Home page, Kazakh, dark theme, 1280 px"))
p.append("</section>")

p.append(f"<section class='part'>{render(repo / 'submission' / 'reflection.md')}</section>")
p.append("""<script src="https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js"></script>
<script>mermaid.initialize({startOnLoad:true,theme:'neutral',securityLevel:'strict'});</script></body></html>""")
out.write_text("\n".join(p), encoding="utf-8")
print("written", out, out.stat().st_size)
