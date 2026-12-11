"""Instance and subset the self-hosted fonts.

Run from the repo root:
    python -m pip install -r scripts/requirements-dev.txt   (fonttools, brotli, uharfbuzz)
    python scripts/fonts.py

Inputs (Google Fonts, SIL Open Font License, see assets/fonts/src/*-OFL.txt):
    assets/fonts/src/Archivo-VF.ttf          wght 100-900 x wdth 62-125
    assets/fonts/src/AnekDevanagari-VF.ttf   wght 100-800 x wdth 75-125

Outputs:
    src/fonts/archivo.woff2        variable, wdth 100-125 x wght 400-650, Latin + rupee sign
    src/fonts/anek-hindi.woff2     static wdth 110 / wght 500, only the glyphs our Hindi lines use
    assets/og/archivo-display.ttf  static wdth 116 / wght 560 (next/og cannot read variable fonts)
    assets/og/archivo-text.ttf     static wdth 100 / wght 500

The Hindi subset is built from every Devanagari character found in src/content,
so editing a Hindi line and re-running this script keeps the font in step.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "fonts" / "src"
OUT_WEB = ROOT / "src" / "fonts"
OUT_OG = ROOT / "assets" / "og"

LATIN = (
    "U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,"
    "U+2009-200A,U+2010-2015,U+2018-201E,U+2020-2022,U+2026,U+2030,"
    "U+2032-2033,U+2039-203A,U+2044,U+20B9,U+2122,U+2190-2193,U+2212,U+2215"
)
LATIN_FEATURES = [
    "kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "rvrn",
    "case", "lnum", "tnum", "pnum",
]
DEVANAGARI_FEATURES = [
    "kern", "ccmp", "locl", "mark", "mkmk", "rvrn", "nukt", "akhn", "rphf",
    "rkrf", "blwf", "half", "vatu", "cjct", "pres", "abvs", "blws", "psts",
    "abvm", "blwm", "dist", "liga", "calt",
]


def parse_ranges(spec: str) -> list[int]:
    codepoints: list[int] = []
    for part in spec.split(","):
        part = part.strip().removeprefix("U+")
        if "-" in part:
            lo, hi = part.split("-")
            codepoints.extend(range(int(lo, 16), int(hi, 16) + 1))
        else:
            codepoints.append(int(part, 16))
    return codepoints


def subset(font: TTFont, *, unicodes: list[int] | None = None, text: str | None = None,
           features: list[str]) -> TTFont:
    options = Options()
    options.layout_features = features
    options.hinting = False
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6]
    options.notdef_outline = True
    options.glyph_names = False
    sub = Subsetter(options=options)
    sub.populate(unicodes=unicodes or [], text=text or "")
    sub.subset(font)
    return font


def save(font: TTFont, path: Path, flavor: str | None) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    font.flavor = flavor
    font.save(path)
    print(f"  {path.relative_to(ROOT)}  {path.stat().st_size / 1024:.1f} KB")


DEVANAGARI_RUN = re.compile(r"[ऀ-ॿ‌‍][ऀ-ॿ‌‍0-9,.!?\s]*")


def hindi_strings() -> list[str]:
    """Every run of Devanagari text in src/content, as written."""
    runs: list[str] = []
    for file in sorted((ROOT / "src" / "content").rglob("*.ts")):
        runs += [m.group(0).strip() for m in DEVANAGARI_RUN.finditer(file.read_text(encoding="utf-8"))]
    if not runs:
        sys.exit("No Devanagari text found in src/content. Add the Hindi lines first.")
    return runs


def shaped_glyphs(font: TTFont, strings: list[str]) -> set[str]:
    """Glyph names HarfBuzz produces for our exact strings, so conjuncts we never use are dropped."""
    import io

    import uharfbuzz as hb

    buf = io.BytesIO()
    font.save(buf)
    face = hb.Face(buf.getvalue())
    hb_font = hb.Font(face)
    order = font.getGlyphOrder()
    ids: set[int] = set()
    for text in strings:
        b = hb.Buffer()
        b.add_str(text)
        b.guess_segment_properties()
        in_layout = False

        # Conjuncts form in several GSUB steps. Trace every lookup and keep each
        # intermediate glyph too, or the subset font cannot finish the chain.
        def trace(message: str, buffer: hb.Buffer = b) -> bool:
            nonlocal in_layout
            if message.startswith("start table GSUB"):
                in_layout = True
            if in_layout:
                ids.update(info.codepoint for info in buffer.glyph_infos)
            return True

        b.set_message_func(trace)
        hb.shape(hb_font, b, {})
        ids.update(info.codepoint for info in b.glyph_infos)
    return {order[i] for i in ids}


def subset_hindi(font: TTFont, strings: list[str]) -> TTFont:
    glyphs = shaped_glyphs(font, strings)
    options = Options()
    options.layout_features = DEVANAGARI_FEATURES
    options.layout_closure = False  # keep only what shaping produced
    options.hinting = False
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6]
    options.notdef_outline = True
    sub = Subsetter(options=options)
    sub.populate(glyphs=sorted(glyphs), text="".join(strings) + "  ")
    sub.subset(font)
    print(f"  {len(strings)} Hindi lines, {len(glyphs)} shaped glyphs")
    return font


def main() -> None:
    latin = parse_ranges(LATIN)
    print("Archivo (variable, web)")
    vf = TTFont(SRC / "Archivo-VF.ttf")
    vf = instancer.instantiateVariableFont(vf, {"wdth": (100, 125), "wght": (400, 650)})
    save(subset(vf, unicodes=latin, features=LATIN_FEATURES), OUT_WEB / "archivo.woff2", "woff2")

    print("Anek Devanagari (static, web)")
    anek = TTFont(SRC / "AnekDevanagari-VF.ttf")
    anek = instancer.instantiateVariableFont(anek, {"wdth": 110, "wght": 500})
    save(subset_hindi(anek, hindi_strings()), OUT_WEB / "anek-hindi.woff2", "woff2")

    print("Archivo (static, Open Graph)")
    for name, wdth, wght in (("archivo-display", 116, 560), ("archivo-text", 100, 500)):
        static = TTFont(SRC / "Archivo-VF.ttf")
        static = instancer.instantiateVariableFont(static, {"wdth": wdth, "wght": wght})
        save(subset(static, unicodes=latin, features=["kern", "liga", "lnum", "tnum"]),
             OUT_OG / f"{name}.ttf", None)


if __name__ == "__main__":
    main()
