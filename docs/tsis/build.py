"""Builds docs/tsis/build/report.html (→ 01_Report.pdf) from the markdown files in docs/tsis.

Usage: python docs/tsis/build.py      (then print the HTML to PDF, see README in this folder)
"""
import io
import os
import re

import markdown

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "build")
os.makedirs(OUT, exist_ok=True)

PARTS = [
    "01-requirements.md",
    "02-content-and-privacy.md",
    "03-design.md",
    "04-implementation.md",
    "05-testing.md",
    "06-agentic-review.md",
    "07-launch.md",
]

CSS = """
@page { size: A4; margin: 16mm 14mm 18mm; }
body { font-family: 'Segoe UI', system-ui, sans-serif; font-size: 10pt; color: #1d2433; line-height: 1.45; }
h1 { color: #0f5257; border-bottom: 3px solid #0f766e; padding-bottom: 4px; font-size: 18pt; margin-top: 0; page-break-before: always; }
h1.first { page-break-before: avoid; }
h2 { color: #0f5257; font-size: 13pt; margin-top: 18px; border-bottom: 1px solid #cfe3e1; padding-bottom: 2px; }
h3 { font-size: 11pt; margin-bottom: 4px; }
table { border-collapse: collapse; width: 100%; margin: 6px 0 10px; font-size: 8.6pt; page-break-inside: auto; }
tr { page-break-inside: avoid; }
th { background: #0f766e; color: #fff; text-align: left; }
th, td { border: 1px solid #cfdcdc; padding: 3px 5px; vertical-align: top; }
tr:nth-child(even) td { background: #f3f8f7; }
code { background: #eef3f3; padding: 0 3px; border-radius: 3px; font-size: 8.4pt; word-break: break-word; }
pre { background: #f6f8f8; border: 1px solid #dde7e6; padding: 6px 8px; font-size: 8pt; white-space: pre-wrap; word-break: break-word; }
pre code { background: none; padding: 0; }
blockquote { border-left: 4px solid #0f766e; margin: 6px 0; padding: 3px 10px; background: #f3f8f7; }
img { max-width: 100%; border: 1px solid #d5e0df; page-break-inside: avoid; }
td img { max-width: 100%; }
a { color: #0f5257; }
.cover { text-align: left; margin-top: 40mm; }
.cover h1 { border: none; font-size: 26pt; page-break-before: avoid; }
.cover table { width: 100%; font-size: 10pt; margin-top: 18mm; }
.cover td:first-child { width: 32%; font-weight: 600; }
"""

COVER = """
<div class="cover">
<h1 class="first">Software Engineering — TSIS #01<br>Vibe-Coded Personal Website</h1>
<p style="font-size:13pt;color:#475569">koishybek.me — requirements, design, implementation, testing, AI workflow and launch</p>
<table>
<tr><td>Student</td><td>Olzhas Koishybek</td></tr>
<tr><td>Student ID</td><td>24B032153</td></tr>
<tr><td>Programme</td><td>KBTU, Information Systems, 3rd year</td></tr>
<tr><td>Public URL</td><td><a href="https://koishybek.me">https://koishybek.me</a> (HTTPS)</td></tr>
<tr><td>Repository</td><td><a href="https://github.com/koishybek/me">github.com/koishybek/me</a></td></tr>
<tr><td>Release</td><td>tag <code>{tag}</code>, commit <code>{commit}</code></td></tr>
<tr><td>Languages</td><td>Kazakh, Russian, English</td></tr>
<tr><td>Vibe-coding platform / AI</td><td>Lovable (first version); Claude Code with Claude Opus 5.5 (TSIS iteration)</td></tr>
<tr><td>Date</td><td>{date}</td></tr>
</table>
</div>
"""


def md_to_html(text: str) -> str:
    html = markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"])
    return html


def small_copy(rel: str) -> str:
    """Large screenshots go into the PDF as compressed JPEGs (max 1400 px wide)."""
    src = os.path.join(HERE, rel)
    if not rel.startswith("evidence/screenshots/") or not os.path.exists(src):
        return "../" + rel
    from PIL import Image

    img_dir = os.path.join(OUT, "img")
    os.makedirs(img_dir, exist_ok=True)
    name = os.path.splitext(os.path.basename(rel))[0] + ".jpg"
    dst = os.path.join(img_dir, name)
    im = Image.open(src).convert("RGB")
    if im.width > 1400:
        im = im.resize((1400, round(im.height * 1400 / im.width)))
    im = im.crop((0, 0, im.width, min(im.height, 2600)))
    im.save(dst, "JPEG", quality=72, optimize=True)
    return "img/" + name


def build(tag: str, commit: str, date: str, fills: dict) -> str:
    body = [COVER.format(tag=tag, commit=commit, date=date)]
    for name in PARTS:
        path = os.path.join(HERE, name)
        if not os.path.exists(path):
            continue
        text = io.open(path, encoding="utf-8").read().replace("{{COMMIT}}", commit)
        for key, value in fills.items():
            text = text.replace("{{%s}}" % key, value)
        html = md_to_html(text)
        # image paths in the markdown are relative to docs/tsis; the HTML lives in docs/tsis/build
        html = re.sub(r'src="(?!https?:)([^"]+)"', lambda m: 'src="%s"' % small_copy(m.group(1)), html)
        body.append(html)
    doc = (
        "<!doctype html><html lang='en'><head><meta charset='utf-8'>"
        "<title>01_Report — Olzhas Koishybek — TSIS #01</title><style>" + CSS + "</style></head><body>"
        + "\n".join(body)
        + "</body></html>"
    )
    out = os.path.join(OUT, "report.html")
    io.open(out, "w", encoding="utf-8").write(doc)
    return out


if __name__ == "__main__":
    import subprocess
    import sys

    tag = sys.argv[1] if len(sys.argv) > 1 else "v1.0-tsis01"
    commit = sys.argv[2] if len(sys.argv) > 2 else subprocess.check_output(["git", "rev-parse", "--short", "HEAD"], text=True).strip()
    date = sys.argv[3] if len(sys.argv) > 3 else "4 December 2026"
    # Optional: a JSON file with values for {{TESTER}}, {{DATE}}, {{DEVICE}}, {{RESULT}}, {{FEEDBACK}}, {{CORRECTION}}
    fills = {}
    if len(sys.argv) > 4:
        import json

        fills = json.load(io.open(sys.argv[4], encoding="utf-8"))
    print(build(tag, commit, date, fills))
