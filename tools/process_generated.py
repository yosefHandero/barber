#!/usr/bin/env python3
"""Process the NEWLY GENERATED AI images (tools/generated/*.png) into the
site's jpg+webp pairs at exact slot dimensions, preserving layout.

Generated via the team's image-generation capability (gpt-image-1-mini) on
2026-08-21. Exports carry NO C2PA/EXIF/XMP metadata (verified), so nothing is
stripped in conversion; the original exports are kept as provenance records in
tools/generated/.

Pure Pillow. Uses center-based crops (face-agnostic) since the freshly
generated images are already composed for their slot aspect.
"""
import os
from PIL import Image, ImageEnhance

SRC = "/home/team/shared/site/tools/generated"
OUT = "/home/team/shared/site/www/images"

# (generated png, site file name, target ratio w/h, target px (w,h), vertical-anchor cy)
SLOTS = [
    ("style-buzz.png", "style-buzz", 4 / 5, (900, 1125), 0.47),
    ("style-high-tight.png", "style-high-tight", 4 / 5, (900, 1125), 0.47),
    ("style-caesar.png", "style-caesar", 4 / 5, (900, 1125), 0.47),
    ("style-pompadour.png", "style-pompadour", 4 / 5, (900, 1125), 0.47),
]


def crop_to_ratio(im, ratio, cy):
    w, h = im.size
    src_ratio = w / h
    if src_ratio > ratio:
        # too wide: crop width (center horizontally)
        cw = int(round(h * ratio))
        x0 = max(0, (w - cw) // 2)
        return im.crop((x0, 0, x0 + cw, h))
    # too tall: crop height anchored on (cy)
    ch = int(round(w / ratio))
    y0 = int(round(cy * h - ch / 2))
    y0 = max(0, min(y0, h - ch))
    return im.crop((0, y0, w, y0 + ch))


def warm_grade(im):
    im = ImageEnhance.Color(im).enhance(1.06)
    im = ImageEnhance.Contrast(im).enhance(1.03)
    warm = Image.new("RGB", im.size, (199, 152, 104))
    im = Image.blend(im, warm, 0.05)
    im = ImageEnhance.Brightness(im).enhance(0.995)
    return im


def main():
    os.makedirs(OUT, exist_ok=True)
    for png, name, ratio, target, cy in SLOTS:
        src = os.path.join(SRC, png)
        im = Image.open(src).convert("RGB")
        im = crop_to_ratio(im, ratio, cy)
        im = im.resize(target, Image.LANCZOS)
        im = warm_grade(im)
        jpg_path = os.path.join(OUT, name + ".jpg")
        webp_path = os.path.join(OUT, name + ".webp")
        im.save(jpg_path, "JPEG", quality=80, optimize=True, progressive=True)
        im.save(webp_path, "WEBP", quality=80, method=4)
        print(f"wrote {name}.jpg {im.size} {os.path.getsize(jpg_path)//1024}KB  "
              f"{name}.webp {os.path.getsize(webp_path)//1024}KB")
    print("DONE")


if __name__ == "__main__":
    main()
