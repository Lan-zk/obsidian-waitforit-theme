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
    (0x0000, 0x024F),  # Basic Latin, Latin-1 Supplement, Latin Extended-A/B
    (0x02BB, 0x02BC),
    (0x02C6, 0x02C6),
    (0x02DA, 0x02DA),
    (0x02DC, 0x02DC),
    (0x1E00, 0x1EFF),  # Latin Extended Additional
    (0x2000, 0x206F),  # General Punctuation
    (0x2074, 0x2074),
    (0x20AC, 0x20AC),  # Euro
    (0x2122, 0x2122),  # Trademark
    (0x2190, 0x2199),  # Arrows
    (0x2212, 0x2215),
    (0xFEFF, 0xFEFF),
    (0xFFFD, 0xFFFD),
]

UNICODES = [cp for start, end in UNICODE_RANGES for cp in range(start, end + 1)]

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
        options.layout_features = ["ccmp", "locl", "mark", "mkmk", "rlig", "clig", "liga", "calt", "kern"]
        options.name_IDs = ["*"]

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


if __name__ == "__main__":
    main()
