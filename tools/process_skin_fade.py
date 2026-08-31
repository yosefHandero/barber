#!/usr/bin/env python3
"""Process the owner's new skin-fade.jpg into style-fade.{jpg,webp} for the
gallery. Same warm grade + jpg/webp q80 conventions as process_photos.py.
The gallery card is CSS aspect-ratio 4/5 (object-fit cover), so the source
is pre-cropped to 4:5. The source (458x617, ~3:4 portrait) is narrower than
4:5, so we trim top/bottom evenly — a clean center crop (skin fade should
be the focus; owner should visually QC the framing).
Pure Pillow — no OpenCV.
"""
import os
from PIL import Image, ImageEnhance, ImageOps

SRC = "/home/team/shared/skin-fade.jpg"
OUT = "/home/team/shared/site/www/images/style-fade"
TARGET = (900, 1125)  # 4:5, matches the old style-fade slot in process_photos.py


def warm_grade(im):
    im = ImageEnhance.Color(im).enhance(1.06)
    im = ImageEnhance.Contrast(im).enhance(1.03)
    warm = Image.new("RGB", im.size, (199, 152, 104))
    im = Image.blend(im, warm, 0.05)
    im = ImageEnhance.Brightness(im).enhance(0.995)
    return im


def crop_center_to_ratio(im, ratio):
    """Center crop to target aspect ratio, clamped to edges."""
    w, h = im.size
    src_ratio = w / h
    if src_ratio > ratio:
        cw = int(round(h * ratio))
        x0 = max(0, min((w - cw) // 2, w - cw))
        return im.crop((x0, 0, x0 + cw, h))
    ch = int(round(w / ratio))
    y0 = max(0, min((h - ch) // 2, h - ch))
    return im.crop((0, y0, w, y0 + ch))


def main():
    im = Image.open(SRC)
    im = ImageOps.exif_transpose(im)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (250, 247, 240))
        im = Image.alpha_composite(bg.convert("RGBA"), im).convert("RGB")
    else:
        im = im.convert("RGB")
    im = crop_center_to_ratio(im, 4 / 5)
    im = im.resize(TARGET, Image.LANCZOS)
    im = warm_grade(im)
    jpg_path = OUT + ".jpg"
    webp_path = OUT + ".webp"
    im.save(jpg_path, "JPEG", quality=80, optimize=True, progressive=True)
    im.save(webp_path, "WEBP", quality=80, method=4)
    print(f"wrote {jpg_path} {im.size} {os.path.getsize(jpg_path)//1024}KB  "
          f"{webp_path} {os.path.getsize(webp_path)//1024}KB")


if __name__ == "__main__":
    main()
