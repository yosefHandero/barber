#!/usr/bin/env python3
"""YuNet face detection on the owner's PNGs — plan portrait/gallery crops."""
import cv2, os

SRC = "/home/team/shared"
FILES = ["01_hero_background.png","02_marcus.png","03_dana.png","04_otis.png",
         "05_theo.png","06_skin_fade.png","08_classic_pompadour.png",
         "09_high_taper.png","10_scissor_haircut.png"]

net = cv2.FaceDetectorYN.create("/tmp/yunet.onnx", "", (320, 320), score_threshold=0.6)

for f in FILES:
    img = cv2.imread(os.path.join(SRC, f))
    h, w = img.shape[:2]
    net.setInputSize((w, h))
    ok, faces = net.detect(img)
    print(f"\n=== {f}  {w}x{h}")
    if not ok or faces is None or len(faces) == 0:
        print("  no faces")
    for fc in faces:
        x, y, fw, fh = fc[:4].astype(int)
        # 5 landmarks: [right eye, left eye, nose, right mouth, left mouth]
        lm = fc[4:14].reshape(5, 2).astype(int)
        cx = (x + fw/2) / w; cy = (y + fh/2) / h
        print(f"  face x={x} y={y} w={fw} h={fh} center=({cx:.2f},{cy:.2f}) score={fc[-1]:.2f}")
