#!/usr/bin/env python3
"""Process the owner's PNG photo set into the site's jpg+webp images.

Pure Pillow — no OpenCV. Crop windows are informed by face positions
captured earlier (see /tmp/face_scan or prior session output):

  slot            source file               ratio  target px    face (cx, cy)
  hero-interior   01_hero_background.png    16:11  1600x1100    (0.47, 0.50)
  barber-marcus   02_marcus.png             4:5    880x1100     (0.49, 0.28)
  barber-dana     03_dana.png               4:5    880x1100     (0.27, 0.30)
  barber-otis     04_otis.png               4:5    880x1100     (0.45, 0.30)
  barber-theo     05_theo.png               4:5    880x1100     (0.64, 0.28)
  style-fade      06_skin_fade.png          4:5    900x1125     (0.89, 0.72)
  style-pompadour 08_classic_pompadour.png  1:1    920x920      (0.52, 0.44)
  style-taper     09_high_taper.png         1:1    920x920      (0.50, 0.52)
  style-scissor   10_scissor_haircut.png    4:3    1024x768     (0.50, 0.48)

Usage: python3 tools/process_photos.py
"""
import os
from PIL import Image, ImageEnhance, ImageOps

SRC = "/home/team/shared"
OUT = "/home/team/shared/site/www/images"

SLOTS = [
    # (png, out_name, ratio w/h, target (w,h), face center (cx, cy))
    ("01_hero_background.png", "hero-interior", 16 / 11, (1600, 1100), (0.47, 0.50)),
    ("02_marcus.png", "barber-marcus", 4 / 5, (880, 1100), (0.49, 0.28)),
    ("03_dana.png", "barber-dana", 4 / 5, (880, 1100), (0.27, 0.30)),
    ("04_otis.png", "barber-otis", 4 / 5, (880, 1100), (0.45, 0.30)),
    ("05_theo.png", "barber-theo", 4 / 5, (880, 1100), (0.64, 0.28)),
    ("06_skin_fade.png", "style-fade", 4 / 5, (900, 1125), (0.89, 0.72)),
    ("08_classic_pompadour.png", "style-pompadour", 1 / 1, (920, 920), (0.52, 0.44)),
    ("09_high_taper.png", "style-taper", 1 / 1, (920, 920), (0.50, 0.52)),
    ("10_scissor_haircut.png", "style-scissor", 4 / 3, (1024, 768), (0.50, 0.48)),
]


def crop_to_ratio(im, ratio, cx, cy):
    """Center crop on (cx, cy) to the target aspect ratio, clamped to edges."""
    w, h = im.size
    src_ratio = w / h
    if src_ratio > ratio:
        # too wide: crop width
        cw = int(round(h * ratio))
        x0 = int(round(cx * w - cw / 2))
        x0 = max(0, min(x0, w - cw))
        return im.crop((x0, 0, x0 + cw, h))
    # too tall: crop height
    ch = int(round(w / ratio))
    y0 = int(round(cy * h - ch / 2))
    y0 = max(0, min(y0, h - ch))
    return im.crop((0, y0, w, y0 + ch))


def warm_grade(im):
    """Gentle uniform warm grade shared by the whole set."""
    im = ImageEnhance.Color(im).enhance(1.06)
    im = ImageEnhance.Contrast(im).enhance(1.03)
    warm = Image.new("RGB", im.size, (199, 152, 104))
    im = Image.blend(im, warm, 0.05)
    im = ImageEnhance.Brightness(im).enhance(0.995)
    return im


def main():
    os.makedirs(OUT, exist_ok=True)
    for png, name, ratio, target, (cx, cy) in SLOTS:
        src = os.path.join(SRC, png)
        im = Image.open(src)
        im = ImageOps.exif_transpose(im)          # honor EXIF orientation
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, (250, 247, 240))
            im = Image.alpha_composite(bg.convert("RGBA"), im).convert("RGB")
        else:
            im = im.convert("RGB")
        im = crop_to_ratio(im, ratio, cx, cy)
        im = im.resize(target, Image.LANCZOS)
        im = warm_grade(im)

        jpg_path = os.path.join(OUT, name + ".jpg")
        webp_path = os.path.join(OUT, name + ".webp")
        im.save(jpg_path, "JPEG", quality=80, optimize=True, progressive=True)
        im.save(webp_path, "WEBP", quality=80, method=4)
        print(f"wrote {name}.jpg {im.size} {os.path.getsize(jpg_path)//1024}KB  "
              f"{name}.webp {os.path.getsize(webp_path)//1024}KB")


if __name__ == "__main__":
    main()
