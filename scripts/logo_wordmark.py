"""Redraw the ZenGcar wordmark as clean vector geometry.

The only logo file we have is a 547 px JPEG (_client-assets/logo.jpg). Tracing it gives
wobbly 20 KB paths, so the letters are rebuilt from measurements taken off that JPEG at 10x:
uniform-weight squared letters, outer corners about R13 (R16 on the G), flat terminals.

Run from the repo root:  python scripts/logo_wordmark.py [--preview out.png]
Writes src/components/brand/wordmark-paths.ts (coordinates in the JPEG's pixel space,
shifted so the wordmark starts at 0,0).
"""

from __future__ import annotations

import math
import sys
from pathlib import Path

from shapely.geometry import Polygon, box
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "components" / "brand" / "wordmark-paths.ts"

# Vertical metrics measured off the JPEG (px).
CAP = 251.55
XH = 263.1
BASE = 299.2
ORIGIN_X = 200.9


def rr(x0: float, y0: float, x1: float, y1: float, tl=0.0, tr=0.0, br=0.0, bl=0.0, n=18) -> Polygon:
    """Rectangle with a separate radius per corner (y grows downwards)."""
    pts: list[tuple[float, float]] = []

    def arc(cx, cy, r, a0, a1):
        if r <= 0:
            pts.append((cx, cy))
            return
        for i in range(n + 1):
            a = math.radians(a0 + (a1 - a0) * i / n)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))

    arc(x0 + tl, y0 + tl, tl, 180, 270) if tl else pts.append((x0, y0))
    arc(x1 - tr, y0 + tr, tr, 270, 360) if tr else pts.append((x1, y0))
    arc(x1 - br, y1 - br, br, 0, 90) if br else pts.append((x1, y1))
    arc(x0 + bl, y1 - bl, bl, 90, 180) if bl else pts.append((x0, y1))
    return Polygon(pts)


def soften(shape, r=1.2):
    """Round every convex corner a little (an opening), keeping larger radii as they are."""
    return shape.buffer(-r, quad_segs=12, join_style="round").buffer(r, quad_segs=12, join_style="round")


def fillet(shape, r=1.6):
    """Round concave corners a little (a closing)."""
    return shape.buffer(r, quad_segs=12, join_style="round").buffer(-r, quad_segs=12, join_style="round")


def letter_z():
    top = rr(200.9, CAP, 246.25, 260.6, tl=2.5, tr=6, bl=1.5)
    bottom = rr(200.9, 289.9, 246.2, BASE, tr=1.5, br=1.5, bl=2.5)
    s, w = 1.49, 16.2  # diagonal slope (dx/dy) and horizontal width
    upper = lambda y: 243.2 - s * (y - 267)  # noqa: E731
    lower = lambda y: upper(y) - w  # noqa: E731
    y0, y1 = 255.0, 296.0
    band = Polygon([(upper(y0), y0), (upper(y1), y1), (lower(y1), y1), (lower(y0), y0)])
    band = band.intersection(box(200.9, CAP, 246.25, BASE))
    z = unary_union([top, bottom, band])
    return fillet(soften(z, 1.0), 0.6)


def letter_e():
    outer = rr(251.2, XH, 291.3, BASE, tl=13, tr=13, br=1.5, bl=13)
    counter = rr(260.8, 270.5, 282.5, 278.0, tl=5, tr=5, br=1.5, bl=1.5)
    opening = rr(260.8, 283.9, 296, 291.6, tl=3.5, bl=3.5)
    return outer.difference(counter).difference(opening)


def letter_n():
    outer = rr(298.1, XH, 340.1, BASE, tl=13, tr=13, br=0.8, bl=0.8)
    counter = rr(307.1, 271.4, 330.9, BASE + 5, tl=5, tr=5)
    return outer.difference(counter)


def letter_g():
    outer = rr(347.3, CAP, 396.5, BASE, tl=16, tr=1.2, br=9, bl=16)
    upper_cut = rr(357.3, 260.5, 400, 271.1, tl=6)
    left_cut = rr(357.3, 260.5, 369.0, 290.0, tl=6, bl=6)
    lower_cut = rr(357.3, 278.9, 387.0, 290.0, bl=6, br=2.5)
    g = outer.difference(unary_union([upper_cut, left_cut, lower_cut]))
    return soften(g, 0.8)


def letter_c():
    outer = rr(403.1, XH, 440.2, BASE, tl=13, tr=1.2, br=1.2, bl=13)
    counter = rr(412.3, 271.1, 445, 291.3, tl=5, bl=5)
    return outer.difference(counter)


def letter_a():
    from shapely.geometry import Point

    a = rr(445.8, XH, 486.2, BASE, tl=1.5, tr=13, br=2.5, bl=6.5)
    gap = rr(440.0, 271.1, 476.8, 278.0, tr=4.5)  # open to the left, between top bar and bowl
    counter = rr(455.3, 284.0, 476.8, 292.2, tl=2, tr=2, br=2, bl=2)
    # Round the bowl's top-left corner (R6.5).
    corner = box(445.8, 278.0, 452.3, 284.5).difference(Point(452.3, 284.5).buffer(6.5, quad_segs=18))
    a = a.difference(gap).difference(counter).difference(corner)
    return soften(a, 0.8)


def letter_r():
    outer = rr(492.9, XH, 523.1, BASE, tl=13, tr=1.2, br=0.8, bl=0.8)
    counter = rr(502.2, 271.2, 530, BASE + 5, tl=5)
    return outer.difference(counter)


LETTERS = {
    "Z": letter_z,
    "e": letter_e,
    "n": letter_n,
    "G": letter_g,
    "c": letter_c,
    "a": letter_a,
    "r": letter_r,
}


def ring_to_path(coords, dx, dy) -> str:
    pts = [(round(x - dx, 2), round(y - dy, 2)) for x, y in coords[:-1]]
    out = [f"M{pts[0][0]:g} {pts[0][1]:g}"]
    px, py = pts[0]
    for x, y in pts[1:]:
        out.append(f"l{round(x - px, 2):g} {round(y - py, 2):g}")
        px, py = x, y
    return "".join(out) + "z"


def to_path(geom, dx=ORIGIN_X, dy=CAP) -> str:
    geom = geom.simplify(0.02, preserve_topology=True)
    polys = list(geom.geoms) if hasattr(geom, "geoms") else [geom]
    parts = []
    for p in polys:
        parts.append(ring_to_path(list(p.exterior.coords), dx, dy))
        parts += [ring_to_path(list(i.coords), dx, dy) for i in p.interiors]
    return "".join(parts)


def main() -> None:
    shapes = {k: f() for k, f in LETTERS.items()}
    width = round(523.1 - ORIGIN_X, 2)
    height = round(BASE - CAP, 2)
    rest = "".join(to_path(shapes[k]) for k in "Zencar")
    g = to_path(shapes["G"])
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(
        "// Generated by scripts/logo_wordmark.py. Do not edit by hand.\n"
        "// The ZenGcar wordmark redrawn from measurements of the client's logo JPEG.\n"
        f"export const WORDMARK_VIEWBOX = \"0 0 {width:g} {height:g}\";\n"
        f"export const WORDMARK_WIDTH = {width:g};\n"
        f"export const WORDMARK_HEIGHT = {height:g};\n"
        f"/** Z, e, n, c, a, r */\nexport const WORDMARK_LETTERS = \"{rest}\";\n"
        f"/** The G, drawn in brand blue. */\nexport const WORDMARK_G = \"{g}\";\n"
        f"/** G bounds, for its gradient. */\nexport const WORDMARK_G_BOX = {{ x0: {346.88 - ORIGIN_X:.2f}, x1: {396.88 - ORIGIN_X:.2f}, y0: 0, y1: {height:g} }};\n",
        encoding="utf-8",
    )
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size / 1024:.1f} KB)")

    if "--preview" in sys.argv:
        from PIL import Image, ImageDraw

        out = sys.argv[sys.argv.index("--preview") + 1]
        S = 10
        src = Image.open(ROOT / "_client-assets" / "logo.jpg").convert("RGB")
        crop = src.crop((198, 246, 527, 303)).resize(((527 - 198) * S, (303 - 246) * S), Image.LANCZOS)
        overlay = Image.new("RGBA", crop.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(overlay)
        for k, shp in shapes.items():
            polys = list(shp.geoms) if hasattr(shp, "geoms") else [shp]
            for p in polys:
                d.polygon([((x - 198) * S, (y - 246) * S) for x, y in p.exterior.coords], outline=(255, 0, 80, 255), width=2)
                for i in p.interiors:
                    d.polygon([((x - 198) * S, (y - 246) * S) for x, y in i.coords], outline=(0, 200, 90, 255), width=2)
        merged = Image.alpha_composite(crop.convert("RGBA"), overlay).convert("RGB")
        merged.resize((merged.width // 2, merged.height // 2), Image.LANCZOS).save(out)
        print("preview", out)


if __name__ == "__main__":
    main()
