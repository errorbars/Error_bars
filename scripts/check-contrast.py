#!/usr/bin/env python3
"""Check every text/background pair in every theme against WCAG AA.

Reads src/_data/themes.json. Prints a Markdown table and exits with status 1
if any pair fails, so it can run before publishing.

    python3 scripts/check-contrast.py            # table + pass/fail
    python3 scripts/check-contrast.py --failures # failures only
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
THEMES = json.loads((ROOT / "src/_data/themes.json").read_text(encoding="utf-8"))

def lum(hex_color):
    h = hex_color.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)

TEXT, LARGE, UI = 4.5, 3.0, 3.0

def pairs(t):
    c, s = t["colors"], t["subjects"]
    out = []
    for bg in ("bg", "bg2", "card"):
        out.append((f"Body text on {bg}", c["fg"], c[bg], TEXT))
        out.append((f"Secondary text on {bg}", c["fg2"], c[bg], TEXT))
        out.append((f"Field border on {bg}", c["field"], c[bg], UI))
        out.append((f"Focus ring on {bg}", c["focus"], c[bg], UI))
        out.append((f"Error text on {bg}", c["danger"], c[bg], TEXT))
        out.append((f"Error field border on {bg}", c["danger"], c[bg], UI))
    out += [
        ("Text on dark band", c["invFg"], c["invBg"], TEXT),
        ("Secondary text on dark band", c["invFg2"], c["invBg"], TEXT),
        ("Focus ring on dark band", c["invFocus"], c["invBg"], UI),
        ("Button text", c["btnFg"], c["btnBg"], TEXT),
        ("Light button on dark band", c["invBg"], c["invFg"], TEXT),
        ("Selected text", c["selectFg"], c["selectBg"], TEXT),
    ]
    for name, v in s.items():
        for bg in ("bg", "bg2", "card"):
            out.append((f"{name.title()} label on {bg}", v["ink"], c[bg], TEXT))
        out.append((f"{name.title()} label on dark band", v["inv"], c["invBg"], TEXT))
    return out

failures = []
only_fail = "--failures" in sys.argv
print("| Theme | Pair | Colors | Ratio | Needs | Result |")
print("|---|---|---|---|---|---|")
for t in THEMES:
    for label, fg, bg, need in pairs(t):
        r = ratio(fg, bg)
        ok = r >= need
        if not ok:
            failures.append((t["name"], label, fg, bg, r, need))
        if ok and only_fail:
            continue
        print(f"| {t['name']} | {label} | `{fg}` on `{bg}` | {r:.2f} | {need} | {'pass' if ok else 'FAIL'} |")

print()
print(f"{len(failures)} failing pair(s)")
sys.exit(1 if failures else 0)
