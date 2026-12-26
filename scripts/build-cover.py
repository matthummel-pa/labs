#!/usr/bin/env python3
"""Draw the light profile cover (public/cover.webp, 3000x1000).

Needs Playwright and Pillow. Run after `npm ci`: python3 scripts/build-cover.py
Keep the headline inside the middle 1600px, because phones crop the sides.
"""
import base64, html, io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]

def face(family, pkg, weight):
    data = (ROOT / f"node_modules/@fontsource/{pkg}/files/{pkg}-latin-{weight}-normal.woff2").read_bytes()
    return f"@font-face{{font-family:'{family}';font-weight:{weight};src:url(data:font/woff2;base64,{base64.b64encode(data).decode()})}}"

FONTS = "".join([face("Inter", "inter", 800), face("Inter", "inter", 900), face("Mono", "ibm-plex-mono", 400), face("Mono", "ibm-plex-mono", 500)])

K, S, F = "#9d174d", "#166534", "#1650b8"  # keyword, string, function
def c(color, text):
    return f'<span style="color:{color}">{html.escape(text)}</span>'

# (x, y, width, tilt, file name, lines)
CARDS = [
    (60, 40, 500, -4, "functions.php", [c(F, "add_action") + "( " + c(S, "'init'") + ", fn() =>", "  " + c(F, "ship_it") + "(" + c(S, "'fast'") + ")", ");"]),
    (810, 28, 440, 2, "single.blade.php", [c(K, "@extends") + "(" + c(S, "'layouts.app'") + ")", c(K, "@section") + "(" + c(S, "'content'") + ")", "  &lt;h1&gt;" + c(F, "{{ $title }}") + "&lt;/h1&gt;", c(K, "@endsection")]),
    (1555, 20, 390, -2, "block.json", ["{", "  " + c(F, '"name"') + ": " + c(S, '"mh/hero"') + ",", "  " + c(F, '"apiVersion"') + ": 3", "}"]),
    (2350, 34, 550, 3, "terminal", ["$ npm run build", c(S, "✓ built in 1.2s"), "$ wp theme activate " + c(S, "matthummel")]),
    (55, 405, 450, -7, "app.css", [c(K, "@import") + " " + c(S, '"tailwindcss"') + ";", c(K, "@theme") + " {", "  " + c(F, "--color-accent") + ": #1d5fd6;", "}"]),
    (2610, 415, 340, 6, "rest", ["GET /wp/v2/posts", "?per_page=5", c(S, "200 OK · 48 ms")]),
    (80, 760, 560, -3, "git", ["$ git commit -m " + c(S, '"feat: ship it"'), "$ git push origin main"]),
    (810, 775, 560, 2, "app.js", [c(K, "import") + " { " + c(F, "initNav") + " } " + c(K, "from") + " " + c(S, "'./nav'"), c(F, "initNav") + "({ root: " + c(S, "'[data-nav]'") + " })"]),
    (1620, 735, 520, -2, "hero.blade.php", ["&lt;section " + c(F, "class") + "=" + c(S, '"grid gap-6"') + "&gt;", "  " + c(K, "{!! $content !!}"), "&lt;/section&gt;"]),
]
cards = "".join(
    f'<div class="card" style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg)"><div class="bar"><i></i><i></i><i></i><b>{n}</b></div><pre>{"<br>".join(lines)}</pre></div>'
    for x, y, w, r, n, lines in CARDS
)
ticks = "".join(f'<li><span>✓</span>{t}</li>' for t in ("Build it", "Break it", "Ship it"))

PAGE = f"""<meta charset="utf-8"><style>{FONTS}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:3000px;height:1000px;overflow:hidden;position:relative;background:radial-gradient(1200px 700px at 8% 0%,#dbe8fc,transparent 70%),radial-gradient(1100px 700px at 96% 100%,#e0f5e6,transparent 70%),#f4f7fb}}
body::before{{content:"";position:absolute;inset:0;background:radial-gradient(#1d5fd6 2px,transparent 2.5px) 0 0/40px 40px;opacity:.13}}
.card{{position:absolute;background:#fff;border:2px solid #bcc8dc;border-top:5px solid #1d5fd6;border-radius:22px;padding:22px 30px 26px;box-shadow:0 22px 44px -18px rgba(10,18,34,.22)}}
.bar{{display:flex;gap:10px;align-items:center;margin-bottom:14px}}.bar i{{width:15px;height:15px;border-radius:50%;background:#c5d0e2}}
.bar b{{font:400 24px Mono;color:#4a5670;margin-left:12px}}
pre{{font:400 28px/1.5 Mono;color:#0a1222}}
.mid{{position:absolute;left:700px;width:1600px;top:335px;text-align:center}}
.name{{font:800 45px Inter;letter-spacing:.24em;color:#15803d}}
h1{{font:900 138px/1.2 Inter;letter-spacing:-.045em;color:#0a1222;white-space:nowrap;margin-top:18px}}
h1 span{{background:linear-gradient(90deg,#15803d,#1d5fd6);-webkit-background-clip:text;color:transparent}}
.tag{{font:500 36px Mono;letter-spacing:.42em;color:#1650b8;margin-top:28px}}
ul{{position:absolute;left:2560px;top:685px;width:340px;list-style:none;background:#fff;border:2px solid #bcc8dc;border-top:5px solid #15803d;border-radius:22px;padding:26px 36px;box-shadow:0 22px 44px -18px rgba(10,18,34,.22);transform:rotate(3deg);font:800 36px/2 Inter;color:#0a1222}}
li span{{display:inline-block;width:38px;height:38px;border:3px solid #15803d;border-radius:9px;color:#15803d;font:800 26px/32px Inter;text-align:center;margin-right:20px;vertical-align:4px}}
</style>{cards}<ul>{ticks}</ul>
<div class="mid"><p class="name">MATT HUMMEL</p><h1>WordPress <span>Developer</span></h1><p class="tag">CODE. · SHIP. · AUTOMATE.</p></div>"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 3000, "height": 1000})
    page.set_content(PAGE)
    page.evaluate("document.fonts.ready")
    shot = page.screenshot()
    browser.close()
Image.open(io.BytesIO(shot)).convert("RGB").save(ROOT / "public/cover.webp", "WEBP", quality=86, method=6)
