#!/usr/bin/env python3
"""Analyze the owner's PNG set: face positions, brightness, dominant colors —
to plan crops for the site's aspect ratios. Run with python3."""
import cv2
import numpy as np
import sys, os

SRC = "/home/team/shared"
FILES = [
    "01_hero_background.png", "02_marcus.png", "03_dana.png", "04_otis.png",
    "05_theo.png", "06_skin_fade.png", "08_classic_pompadour.png",
    "09_high_taper.png", "10_scissor_haircut.png",
]
RATIOS = {"01": (16/11, "hero backdrop + frame"), "02": (4/5, "portrait"),
          "03": (4/5, "portrait"), "04": (4/5, "portrait"), "05": (4/5, "portrait"),
          "06": (4/5, "gallery"), "08": (1/1, "gallery"), "09": (1/1, "gallery"),
          "10": (4/3, "gallery")}

face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml")

for f in FILES:
    path = os.path.join(SRC, f)
    img = cv2.imread(path)
    if img is None:
        print(f, "READ FAIL"); continue
    h, w = img.shape[:2]
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.1, 5, minSize=(int(w*0.10), int(h*0.10)))
    # brightness stats
    small = cv2.resize(gray, (80, 54))
    mean = small.mean(); std = small.std()
    # dominant color (rough warm check) — average in middle band
    mid = img[h//4:3*h//4, :, :].reshape(-1, 3).mean(axis=0)
    b, g, r = mid
    key = f[:2]
    ratio, use = RATIOS.get(key, (None, ""))
    print(f"\n=== {f}  {w}x{h}  brightness mean={mean:.0f} std={std:.0f}  mid RGB=({r:.0f},{g:.0f},{b:.0f})  target={use} ratio={ratio:.3f}")
    if len(faces):
        for (x, y, fw, fh) in faces:
            print(f"  FACE at x={x} y={y} w={fw} h={fh}  center=({x+fw/2:.0f},{y+fh/2:.0f})  frac=({(x+fw/2)/w:.2f},{(y+fh/2)/h:.2f})")
    else:
        # try profile cascade
        prof = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_profileface.xml")
        pf = prof.detectMultiScale(gray, 1.1, 5, minSize=(int(w*0.10), int(h*0.10)))
        if len(pf):
            for (x, y, fw, fh) in pf:
                print(f"  PROFILE at x={x} y={y} w={fw} h={fh}  frac=({(x+fw/2)/w:.2f},{(y+fh/2)/h:.2f})")
        else:
            print("  no face found — subject likely not a face or too small")
    # 3x3 brightness grid to see composition
    g3 = cv2.resize(gray, (3, 3))
    print("  3x3 brightness:", np.round(g3, 0).tolist())
