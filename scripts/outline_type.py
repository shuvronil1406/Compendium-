"""One-off build script: turn licensed display text into outlined SVG paths.

The fonts are NOT shipped as web fonts. Only the generated SVGs are committed.

Usage:
  python scripts/outline_type.py

Requires fontTools (already present in the local Python environment).
"""
from __future__ import annotations

import os
from pathlib import Path

from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "type"
SRC = ROOT / ".asset-src"

FONTS = {
    "alqaisumah": SRC / "Alqaisumah" / "Alqaisumah .otf",
    "hecta": SRC / "Hecta-Ahera" / "Regular" / "Hecta Ahera-Regular.otf",
    "hecta-italic": SRC / "Hecta-Ahera" / "Italic" / "Hecta Ahera-Italic.otf",
}

# name -> (font key, text)
PIECES = {
    "signature": ("alqaisumah", "Shuvronil"),
    "signature-tagline": ("alqaisumah", "Building myself Brick by Brick"),
    "word-work": ("hecta", "Work"),
    "word-contact": ("hecta", "Contact"),
    "word-research": ("hecta-italic", "Research"),
}


def outline(font_path: Path, text: str) -> tuple[str, tuple[float, float, float, float]]:
    font = TTFont(str(font_path))
    cmap = font.getBestCmap()
    glyph_set = font.getGlyphSet()

    path_pen = SVGPathPen(glyph_set)
    bounds_pen = BoundsPen(glyph_set)

    x = 0.0
    for char in text:
        code = ord(char)
        if code not in cmap:
            raise SystemExit(f"Missing glyph for {char!r} in {font_path.name}")
        glyph_name = cmap[code]
        glyph = glyph_set[glyph_name]

        transform = Transform(1, 0, 0, -1, x, 0)
        glyph.draw(TransformPen(path_pen, transform))
        glyph.draw(TransformPen(bounds_pen, transform))
        x += glyph.width

    bounds = bounds_pen.bounds
    if bounds is None:
        raise SystemExit(f"No outline produced for {text!r}")
    return path_pen.getCommands(), bounds


def write_svg(name: str, font_key: str, text: str) -> None:
    path, (min_x, min_y, max_x, max_y) = outline(FONTS[font_key], text)
    pad = 24
    width = max_x - min_x + pad * 2
    height = max_y - min_y + pad * 2
    view_box = f"{min_x - pad:.1f} {min_y - pad:.1f} {width:.1f} {height:.1f}"
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}" '
        f'role="img" aria-label="{text}">\n'
        f"  <path d=\"{path}\" fill=\"currentColor\" />\n"
        f"</svg>\n"
    )
    (OUT / f"{name}.svg").write_text(svg, encoding="utf-8")
    print(f"{name}.svg  {len(svg) / 1024:.1f} KB  {text!r}")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (font_key, text) in PIECES.items():
        write_svg(name, font_key, text)


if __name__ == "__main__":
    main()
