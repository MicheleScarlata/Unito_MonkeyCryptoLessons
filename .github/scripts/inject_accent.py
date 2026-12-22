#!/usr/bin/env python3
"""Inline assets/accent.js (the blue/red/green accent switcher) into every page of a MyST HTML build.

MyST has no option for custom JavaScript, so this runs after `myst build --html`:
    python3 .github/scripts/inject_accent.py _build/html
Idempotent: pages that already contain the script are left alone (the script deletes its own
tag at runtime so React's hydration sees the original markup).
"""
import pathlib
import sys

root = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "_build/html")
js = (pathlib.Path(__file__).resolve().parents[2] / "assets" / "accent.js").read_text(encoding="utf-8")
tag = '<script id="mcl-accent-script">' + js + "</script>"

n = 0
for page in root.rglob("*.html"):
    html = page.read_text(encoding="utf-8")
    if 'id="mcl-accent-script"' in html or "</head>" not in html:
        continue
    page.write_text(html.replace("</head>", tag + "</head>", 1), encoding="utf-8")
    n += 1
print(f"accent switcher injected into {n} page(s) under {root}")
