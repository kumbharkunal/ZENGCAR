"""Vectorise the ZenGcar ribbon mark from the client's 547 px JPEG.

The mark is organic (road ribbons and blue swooshes), so it is traced rather than redrawn:
1. upscale 8x and split pixels into grey / royal / azure / paper by hue and lightness,
2. vote with blurred one-hot maps so neighbouring colours share one boundary (no hairlines),
3. let lower layers tuck under upper ones, extract sub-pixel contours,
4. simplify and fit smooth Catmull-Rom curves, keeping sharp ribbon tips as corners.

Run from the repo root:  python scripts/logo_mark.py [--preview out.png]
Writes src/components/brand/mark-paths.ts and public/brand/mark.svg.
"""

from __future__ import annotations

import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from skimage import measure

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_client-assets" / "logo.jpg"
OUT_TS = ROOT / "src" / "components" / "brand" / "mark-paths.ts"
OUT_SVG = ROOT / "public" / "brand" / "mark.svg"

CROP = (15, 222, 186, 326)  # mark region in JPEG px
S = 8
PAPER, GREY, BLUE = 0, 1, 2


def classify(rgb: np.ndarray) -> np.ndarray:
    """Confident pixels by hue; soft anti-aliased edges take the nearest confident colour."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    ink = 255 - rgb.min(axis=2)
    blueness = b - (r + g) / 2
    lab = np.full(rgb.shape[:2], PAPER, dtype=np.uint8)
    # Blueness relative to ink density: about 0.4 for the blues, under 0.1 for the greys,
    # at any blend with the white paper (so faint ribbon tips stay blue).
    chroma = blueness / np.maximum(ink, 1)
    sure = ink > 125
    lab[sure & (chroma > 0.2)] = BLUE
    lab[sure & (chroma <= 0.2)] = GREY
    soft = (ink > 70) & ~sure
    _, (iy, ix) = ndi.distance_transform_edt(~sure, return_indices=True)
    lab[soft] = lab[iy[soft], ix[soft]]
    return lab


def vote(lab: np.ndarray, sigma: float) -> np.ndarray:
    probs = np.stack([ndi.gaussian_filter((lab == k).astype(float), sigma) for k in range(3)])
    return probs.argmax(axis=0).astype(np.uint8)


def absorb_tips(lab: np.ndarray) -> np.ndarray:
    """JPEG chroma subsampling greys out thin blue tips. Small grey islands that touch blue
    and are detached from the road go back to blue; the wheel-arch arc touches no blue."""
    grey_cc, n = ndi.label(lab == GREY)
    if n == 0:
        return lab
    areas = ndi.sum(np.ones_like(grey_cc), grey_cc, index=range(1, n + 1))
    blue = lab == BLUE
    out = lab.copy()
    for i, area in enumerate(areas, start=1):
        if area < 0.02 * areas.sum():
            comp = grey_cc == i
            if (ndi.binary_dilation(comp, iterations=2) & blue).any():
                out[comp] = BLUE
    return out


def layer_masks(lab: np.ndarray) -> dict[str, np.ndarray]:
    grey, blue = lab == GREY, lab == BLUE
    # Grey extends a little under the blue painted above it, so no hairline shows between them.
    return {"grey": grey | (ndi.binary_dilation(grey, iterations=3) & blue), "blue": blue}


def contours(mask: np.ndarray) -> list[np.ndarray]:
    padded = np.pad(mask.astype(float), 2)
    smooth = ndi.gaussian_filter(padded, 1.4)
    found = measure.find_contours(smooth, 0.5)
    out = []
    for c in found:
        c = c - 2  # undo padding
        if len(c) < 12:
            continue
        area = 0.5 * abs(np.dot(c[:, 0], np.roll(c[:, 1], 1)) - np.dot(c[:, 1], np.roll(c[:, 0], 1)))
        if area < 60:  # specks (8x px²)
            continue
        out.append(c[:, ::-1])  # (row, col) -> (x, y)
    return out


def corner_flags(pts: np.ndarray, limit_deg: float = 118) -> np.ndarray:
    prev = np.roll(pts, 1, axis=0) - pts
    nxt = np.roll(pts, -1, axis=0) - pts
    cos = (prev * nxt).sum(1) / (np.linalg.norm(prev, axis=1) * np.linalg.norm(nxt, axis=1) + 1e-9)
    angle = np.degrees(np.arccos(np.clip(cos, -1, 1)))
    return angle < limit_deg


def fit_path(c: np.ndarray, tol: float, scale: float, ox: float, oy: float) -> str:
    simple = measure.approximate_polygon(c, tolerance=tol)
    if np.allclose(simple[0], simple[-1]):
        simple = simple[:-1]
    pts = (simple / scale) - np.array([ox, oy])
    n = len(pts)
    if n < 3:
        return ""
    corners = corner_flags(pts)
    f = lambda v: f"{v:.2f}".rstrip("0").rstrip(".")  # noqa: E731
    d = [f"M{f(pts[0][0])} {f(pts[0][1])}"]
    for i in range(n):
        p0, p1, p2, p3 = pts[(i - 1) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        if corners[i]:
            p0 = p1
        if corners[(i + 1) % n]:
            p3 = p2
        c1 = p1 + (p2 - p0) / 6
        c2 = p2 - (p3 - p1) / 6
        d.append(f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}")
    return "".join(d) + "Z"


def main() -> None:
    img = Image.open(SRC).convert("RGB").crop(CROP)
    big = np.asarray(img.resize((img.width * S, img.height * S), Image.LANCZOS)).astype(float)
    lab = absorb_tips(vote(classify(big), sigma=3.0))
    masks = layer_masks(lab)

    ys, xs = np.where(lab != PAPER)
    ox, oy = xs.min() / S, ys.min() / S  # trim to the ink
    w, h = (xs.max() - xs.min()) / S, (ys.max() - ys.min()) / S

    paths = {}
    for name, m in masks.items():
        paths[name] = "".join(fit_path(c, tol=3.0, scale=S, ox=ox, oy=oy) for c in contours(m))

    vb = f"0 0 {w:.2f} {h:.2f}"
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)
    OUT_TS.write_text(
        "// Generated by scripts/logo_mark.py from the client's logo JPEG. Do not edit by hand.\n"
        f'export const MARK_VIEWBOX = "{vb}";\n'
        f"export const MARK_WIDTH = {w:.2f};\nexport const MARK_HEIGHT = {h:.2f};\n"
        "/** Top-left of the mark in the original JPEG, to place the wordmark as the client did. */\n"
        f"export const MARK_ORIGIN = {{ x: {CROP[0] + ox:.2f}, y: {CROP[1] + oy:.2f} }};\n"
        f'export const MARK_GREY = "{paths["grey"]}";\n'
        f'export const MARK_BLUE = "{paths["blue"]}";\n',
        encoding="utf-8",
    )
    OUT_SVG.parent.mkdir(parents=True, exist_ok=True)
    OUT_SVG.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w * 4:.0f}" height="{h * 4:.0f}">'
        '<defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0">'
        '<stop offset="0" stop-color="#3D4045"/><stop offset="1" stop-color="#8A8F94"/></linearGradient>'
        '<linearGradient id="b" x1=".3" y1="1" x2=".7" y2="0">'
        '<stop offset="0" stop-color="#1E4F92"/><stop offset=".55" stop-color="#2A78B4"/><stop offset="1" stop-color="#1A9AD3"/></linearGradient></defs>'
        f'<path fill="url(#g)" fill-rule="evenodd" d="{paths["grey"]}"/>'
        f'<path fill="url(#b)" fill-rule="evenodd" d="{paths["blue"]}"/></svg>\n',
        encoding="utf-8",
    )
    sizes = {k: len(v) for k, v in paths.items()}
    print(f"viewBox {vb}; path chars {sizes}; wrote {OUT_TS.relative_to(ROOT)} and {OUT_SVG.relative_to(ROOT)}")

    if "--preview" in sys.argv:
        out = sys.argv[sys.argv.index("--preview") + 1]
        from PIL import ImageDraw

        P = 10
        base = Image.open(SRC).convert("RGB").crop(CROP).resize((img.width * P, img.height * P), Image.LANCZOS)
        ov = Image.new("RGBA", base.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        colours = {"grey": (255, 0, 90, 255), "blue": (0, 200, 110, 255)}
        for name, m in masks.items():
            for c in contours(m):
                simple = measure.approximate_polygon(c, tolerance=3.0) / S * P
                d.line([tuple(p) for p in simple] + [tuple(simple[0])], fill=colours[name], width=2)
        Image.alpha_composite(base.convert("RGBA"), ov).convert("RGB").save(out)
        print("preview", out)


if __name__ == "__main__":
    main()
