#!/usr/bin/env python3
"""Subset ET Book TTF faces into Latin WOFF2 files under assets/fonts/.

Usage:
  uv run --with "fonttools[woff]" python3 scripts/subset-fonts.py
"""
import hashlib
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
ET_BOOK_DIR = ROOT / "repos" / "tufte-css" / "et-book"
OUT_DIR = ROOT / "assets" / "fonts"

UNICODE_RANGES = [
    (0x0020, 0x00FF),  # Basic Latin, Latin-1 Supplement
    (0x0152, 0x0153),  # OE / oe
    (0x0160, 0x0161),  # S / s caron
    (0x0178, 0x0178),  # Y diaeresis
    (0x017D, 0x017E),  # Z / z caron
    (0x2013, 0x2013),  # en dash
    (0x2020, 0x2022),  # dagger, double dagger, bullet
    (0x20AC, 0x20AC),  # Euro
    (0x2122, 0x2122),  # Trademark
    (0x2190, 0x2199),  # Arrows
    (0x2212, 0x2212),  # Minus
    (0x2215, 0x2215),  # Division slash
]

COMMIT_MONO_RANGES = [
    (0x0020, 0x017F),  # Basic Latin, Latin-1, Latin Extended-A
    (0x2013, 0x2014),
    (0x2018, 0x2019),
    (0x201C, 0x201D),
    (0x2026, 0x2026),
    (0x2190, 0x2199),
    (0x2212, 0x2212),
    (0x2215, 0x2215),
]

UNICODES = [cp for start, end in UNICODE_RANGES for cp in range(start, end + 1)]
COMMIT_MONO_UNICODES = [cp for start, end in COMMIT_MONO_RANGES for cp in range(start, end + 1)]

FACES = [
    (
        ET_BOOK_DIR / "et-book-roman-old-style-figures" / "et-book-roman-old-style-figures.ttf",
        "et-book-400-roman-osf-latin.woff2",
    ),
    (
        ET_BOOK_DIR / "et-book-display-italic-old-style-figures" / "et-book-display-italic-old-style-figures.ttf",
        "et-book-400-italic-osf-latin.woff2",
    ),
    (
        ET_BOOK_DIR / "et-book-bold-line-figures" / "et-book-bold-line-figures.ttf",
        "et-book-700-bold-lf-latin.woff2",
    ),
]


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    total = 0
    for src, out_name in FACES:
        font = TTFont(src)
        options = subset.Options()
        options.flavor = "woff2"
        options.hinting = False
        options.desubroutinize = True
        options.layout_features = ["ccmp", "locl", "liga", "kern"]
        options.name_IDs = [1, 2, 4, 6]

        sub = subset.Subsetter(options=options)
        sub.populate(unicodes=UNICODES)
        sub.subset(font)

        out_path = OUT_DIR / out_name
        font.flavor = "woff2"
        font.save(out_path)
        size = out_path.stat().st_size
        total += size
        sha = hashlib.sha256(out_path.read_bytes()).hexdigest()
        print(f"[subset] {out_name}: {size / 1024:.2f} KB (sha256={sha[:16]}...)")

    print(f"[subset] ET Book total WOFF2: {total / 1024:.2f} KB")

    mono_total = 0
    for mono_name in ("commit-mono-400-latin.woff2", "commit-mono-700-latin.woff2"):
        mono_path = OUT_DIR / mono_name
        if not mono_path.exists():
            continue
        font = TTFont(mono_path)
        options = subset.Options()
        options.flavor = "woff2"
        options.hinting = False
        options.layout_features = ["calt", "liga", "ccmp"]
        options.name_IDs = [1, 2, 4, 6]

        sub = subset.Subsetter(options=options)
        sub.populate(unicodes=COMMIT_MONO_UNICODES)
        sub.subset(font)

        font.flavor = "woff2"
        font.save(mono_path)
        size = mono_path.stat().st_size
        mono_total += size
        sha = hashlib.sha256(mono_path.read_bytes()).hexdigest()
        print(f"[subset] {mono_name}: {size / 1024:.2f} KB (sha256={sha[:16]}...)")

    print(f"[subset] Commit Mono total WOFF2: {mono_total / 1024:.2f} KB")


if __name__ == "__main__":
    main()
