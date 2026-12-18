#!/usr/bin/env python3
"""ELMO 노트 핀 이미지(1000x1500 JPEG) 만들기.
사용: python3 tools/pin_card.py --title "제목" --sub "한 줄" [--photo 사진경로] --tag "봄바타" --out img/pins/slug.jpg
사진이 있으면 위쪽 60%에 채우고, 없으면 글자만 크게 넣습니다."""
import argparse, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageOps
F_B = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
F_M = "/usr/share/fonts/opentype/noto/NotoSansCJK-Medium.ttc"
NEON, INK, MUTE = (200, 255, 46), (17, 17, 17), (110, 110, 110)
a = argparse.ArgumentParser()
a.add_argument("--title", required=True); a.add_argument("--sub", default="")
a.add_argument("--photo"); a.add_argument("--tag", default="ELMO NOTE"); a.add_argument("--out", required=True)
o = a.parse_args()
W, H = 1000, 1500
im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
def font(path, size): return ImageFont.truetype(path, size, index=1)  # index 1 = Korean face in the .ttc
def wrap(text, f, maxw):
    lines, cur = [], ""
    for ch in text:
        if d.textlength(cur + ch, font=f) > maxw and cur:
            cut = cur.rfind(" ")
            if cut > len(cur) * 0.5: lines.append(cur[:cut]); cur = cur[cut + 1:] + ch
            else: lines.append(cur); cur = ch
        else: cur += ch
    if cur: lines.append(cur)
    return lines
y = 0
if o.photo:
    ph = Image.open(o.photo).convert("RGB")
    ph = ImageOps.fit(ph, (W, 860), method=Image.LANCZOS)
    im.paste(ph, (0, 0)); y = 860
    tsize, top = 64, y + 70
else:
    d.text((70, 120), "EL", font=font(F_B, 260), fill=INK)
    x2 = 70 + d.textlength("EL", font=font(F_B, 260))
    d.rectangle([x2, 190, x2 + d.textlength("MO", font=font(F_B, 260)), 470], fill=NEON)
    d.text((x2, 120), "MO", font=font(F_B, 260), fill=INK)
    tsize, top = 84, 640
tf = font(F_B, tsize)
d.rectangle([70, top - 46, 70 + d.textlength(o.tag, font=font(F_M, 30)) + 28, top - 6], fill=NEON)
d.text((84, top - 44), o.tag, font=font(F_M, 30), fill=INK)
yy = top + 10
for ln in wrap(o.title, tf, W - 140)[:4]:
    d.text((70, yy), ln, font=tf, fill=INK); yy += int(tsize * 1.28)
if o.sub:
    sf = font(F_M, 36); yy += 14
    for ln in wrap(o.sub, sf, W - 140)[:3]:
        d.text((70, yy), ln, font=sf, fill=MUTE); yy += 52
d.rectangle([0, H - 110, W, H], fill=INK)
d.text((70, H - 82), "ELMO  |  공간 디렉터 · Space Director", font=font(F_M, 34), fill="white")
d.rectangle([W - 150, H - 80, W - 70, H - 30], fill=NEON)
im.save(o.out, "JPEG", quality=88)
print(o.out)
