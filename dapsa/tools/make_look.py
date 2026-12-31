#!/usr/bin/env python3
"""답사 지도의 외벽과 바닥 그림을 만든다: Poly Haven의 실사 재질(CC0) 위에 창문, 난간, 가게 앞면을 그린다.
쓰는 법: python3 make_look.py <Poly Haven 1k 그림 폴더> ../look      (pip install numpy pillow)
외벽 한 장 = 가로 4칸(12m) × 세로 4층(13.2m). 나오는 것: *_d 색, *_n 요철, *_m (빨강 = 거친 정도, 초록 = 금속·유리, 파랑 = 밤에 켜지는 창)"""
import os, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC, OUT = sys.argv[1:3]; os.makedirs(OUT, exist_ok=True); PX = 128; W = 12 * PX; FH = W // 4; BAY = W // 4
im = lambda n, s: Image.open(os.path.join(SRC, f'{n}_{s}.jpg')).convert('RGB')
def tiled(n, s, m, w=W, h=W):
    t = max(8, round(m * PX)); t = w // max(1, round(w / t)); a = im(n, s).resize((t, t), Image.LANCZOS); o = Image.new('RGB', (w, h)); [o.paste(a, (x, y)) for x in range(0, w, t) for y in range(0, h, t)]; return o
def tint(a, mul, gain=1.0, flat=.0):
    v = np.asarray(a, float) / 255; m = v.mean((0, 1), keepdims=True); v = m + (v - m) * gain; g = v.mean(2, keepdims=True); v = v * (1 - flat) + g * flat; return Image.fromarray((np.clip(v * np.array(mul), 0, 1) * 255).astype('uint8'))
def grime(a, seed, amt):       # 얼룩과 빗물 자국
    r = np.random.default_rng(seed); w, h = a.size; big = Image.fromarray((r.random((9, 9)) * 255).astype('uint8')); n = np.zeros((h, w))
    b = r.random((8, 8)); b = np.tile(b, (2, 2)); n = np.asarray(Image.fromarray((b * 255).astype('uint8')).resize((w * 2, h * 2), Image.BICUBIC).crop((w // 2, h // 2, w // 2 + w, h // 2 + h)), float) / 255
    s = r.random((1, w // 6)); s = np.asarray(Image.fromarray((s * 255).astype('uint8')).resize((w, 1), Image.BICUBIC), float) / 255
    k = 1 - amt * (.6 * n + .4 * s ** 3); return Image.fromarray((np.asarray(a, float) * k[..., None]).clip(0, 255).astype('uint8'))
class Wall:
    def __init__(s, base, m, mul, gain=1, flat=0, dirt=.18, w=W, h=W, seed=1, rough=.92):
        s.w, s.h = w, h; s.r = random.Random(seed); s.d = grime(tint(tiled(base, 'd', m, w, h), mul, gain, flat), seed, dirt); s.n = tiled(base, 'n', m, w, h); s.m = Image.new('RGB', (w, h), (int(rough * 255), 0, 0)); s.z = Image.new('L', (w, h), 100)
        s.D, s.M, s.Z = ImageDraw.Draw(s.d), ImageDraw.Draw(s.m), ImageDraw.Draw(s.z)
    def box(s, x0, y0, x1, y1, c, rough=.6, z=0, metal=0):
        q = [round(v) for v in (x0, y0, x1 - 1, y1 - 1)]
        if q[2] < q[0] or q[3] < q[1]: return
        s.D.rectangle(q, fill=c); s.M.rectangle(q, fill=(int(rough * 255), int(metal * 255), 0)); s.Z.rectangle(q, fill=100 + z)
    def shade(s, x0, y0, x1, y1, a):       # 그늘 한 겹
        q = tuple(round(v) for v in (x0, y0, x1, y1)); c = s.d.crop(q); s.d.paste(Image.fromarray((np.asarray(c, float) * a).clip(0, 255).astype('uint8')), q[:2]); s.D = ImageDraw.Draw(s.d)
    def glass(s, x0, y0, x1, y1, lit=.35, dark=1., z=-9):
        x0, y0, x1, y1 = (round(v) for v in (x0, y0, x1, y1)); w, h = x1 - x0, y1 - y0; r = s.r
        if w < 2 or h < 2: return
        t = r.random(); v = np.linspace(.75, 1.25, h)[:, None, None] * np.array([46, 56, 64]) * dark * r.uniform(.75, 1.25); a = np.repeat(v, w, 1)
        if t < .28: k = int(h * r.uniform(.25, .9)); a[:k] = np.array([168, 164, 154]) * r.uniform(.45, .7); a[:k:7] *= .85                        # 블라인드
        elif t < .5: k = int(w * r.uniform(.2, .45)); c = np.array(r.choice([[170, 160, 145], [120, 125, 130], [150, 130, 115]])) * .55; a[:, :k] = c; a[:, -k // 2:] = c; a[:, :k:9] *= .8       # 커튼
        a[:max(2, h // 14)] *= .45; s.d.paste(Image.fromarray(a.clip(0, 255).astype('uint8')), (x0, y0)); on = r.random() < lit; s.M.rectangle((x0, y0, x1 - 1, y1 - 1), fill=(22, 200, int(r.uniform(120, 255)) if on else 0)); s.Z.rectangle((x0, y0, x1 - 1, y1 - 1), fill=100 + z)
    def window(s, x0, y0, x1, y1, panes=2, frame=(214, 214, 210), sill=None, lit=.35, f=7):
        s.shade(x0 - 3, y0 - 3, x1 + 3, y0, .6); s.box(x0, y0, x1, y1, frame, .45, -6)
        for i in range(panes): a = x0 + f + (x1 - x0 - f) * i / panes; b = x0 + (x1 - x0 - f) * (i + 1) / panes; s.glass(a, y0 + f, b, y1 - f, lit)
        if sill: s.box(x0 - 9, y1, x1 + 9, y1 + 9, sill, .8, 5); s.shade(x0 - 9, y1 + 9, x1 + 9, y1 + 15, .72)
    def save(s, name):
        z = np.asarray(s.z.filter(ImageFilter.GaussianBlur(1.1)), float); gx = (np.roll(z, 1, 1) - np.roll(z, -1, 1)) * .16; gy = (np.roll(z, -1, 0) - np.roll(z, 1, 0)) * .16
        n = np.asarray(s.n, float) / 127.5 - 1; g = np.asarray(s.m.getchannel('G'), float)[..., None] / 255; flat = (np.asarray(s.z) != 100)[..., None] | (g > .1); n = np.where(flat, np.array([0, 0, 1.]), n); n[..., 0] += gx; n[..., 1] -= gy; n /= np.linalg.norm(n, axis=2, keepdims=True)
        s.d.save(f'{OUT}/{name}_d.jpg', quality=80); k = lambda i, f: i.resize((int(s.w * f), int(s.h * f)), Image.LANCZOS); k(Image.fromarray(((n + 1) * 127.5).astype('uint8')), .5).save(f'{OUT}/{name}_n.jpg', quality=82); k(s.m, .5).save(f'{OUT}/{name}_m.jpg', quality=82, subsampling=0)
cells = [(i, j, i * BAY, j * FH) for j in range(4) for i in range(4)]
M = lambda v: v * PX; V = lambda v: v / 3.3 * FH          # 가로 m, 세로 m → 점

w = Wall('factory_brick', 1.2, (1.02, .74, .62), 1.15, 0, .3, seed=2)        # 붉은 벽돌 빌라와 공장
for i, j, x, y in cells: a = M(.62 if (i + j) % 3 else .85); w.window(x + a, y + V(.85), x + BAY - a, y + V(2.25), 2, (205, 206, 202), (150, 146, 138))
for j in range(4): w.box(0, j * FH + V(3.12), W, j * FH + V(3.3), (148, 142, 132), .9, 3); w.shade(0, j * FH + V(3.3) - 1, W, min(W, j * FH + V(3.3) + 6), .8)
w.save('brick')
w = Wall('white_stucco_02', 2.4, (1.12, 1.07, .98), .8, .3, .3, seed=5)      # 화강석 판 붙인 근린생활시설
for x in range(0, W, W // 16): w.box(x, 0, x + 2, W, (120, 116, 108), .9, -2)
for y in range(0, W, FH // 4): w.box(0, y, W, y + 2, (120, 116, 108), .9, -2)
for i, j, x, y in cells: w.window(x + M(.4), y + V(.8), x + BAY - M(.4), y + V(2.45), 3 if i % 2 else 2, (74, 76, 78), None, .4, 6)
w.save('stone')
w = Wall('rectangular_facade_tiles', 1.6, (1.25, 1.2, 1.12), 1, .1, .22, seed=8, rough=.55)      # 타일 건물, 띠창
for j in range(4):
    y = j * FH; w.box(0, y + V(.75), W, y + V(2.35), (58, 60, 63), .4, -6)
    for k in range(12): a = k * W / 12; w.glass(a + 4, y + V(.75) + 5, a + W / 12 - 3, y + V(2.35) - 5, .4)
w.save('tile')
w = Wall('painted_plaster_wall', 3, (1.13, 1.14, 1.1), .7, .5, .2, seed=11)      # 아파트
for i, j, x, y in cells:
    if i % 4 == 3: w.window(x + M(.9), y + V(1.1), x + BAY - M(.9), y + V(2.1), 2, (222, 223, 220), None, .3)
    else:
        w.window(x + M(.18), y + V(.55), x + BAY - M(.18), y + V(2.65), 3, (226, 227, 225), None, .4, 7); r0 = y + V(1.75)
        for k in range(int(M(.18)), int(BAY - M(.18)), 14): w.box(x + k, r0, x + k + 2, y + V(2.65), (196, 198, 198), .5, 4)
        w.box(x + M(.18), r0 - 4, x + BAY - M(.18), r0, (196, 198, 198), .5, 5)
for j in range(4): w.box(0, j * FH + V(3.02), W, j * FH + V(3.1), (176, 178, 176), .9, 3)
w.save('apt')
w = Wall('concrete_tile_facade', 3, (.8, .82, .86), .6, .4, .05, seed=14, rough=.4)      # 유리 사옥
for j in range(4):
    y = j * FH; w.box(0, y + V(2.6), W, y + FH, (52, 58, 64), .3, -2, .5)
    for k in range(8): a = k * W / 8; w.glass(a + 3, y + 3, a + W / 8 - 3, y + V(2.6), .45, 1.35, -3)
    w.box(0, y, W, y + 4, (92, 97, 102), .35, 4, .4)
for k in range(8): a = k * W / 8; w.box(a - 3, 0, a + 4, W, (92, 97, 102), .35, 4, .4)
w.save('glass')
w = Wall('concrete_wall_008', 2, (1.05, 1.05, 1.02), .8, .5, .3, h=FH, seed=21)      # 1층 가게 앞면. 간판 글씨는 넣지 않는다
sign = [(38, 40, 43), (150, 62, 48), (222, 218, 206), (48, 82, 74)]
for i in range(4):
    x = i * BAY; w.box(x + 8, V(.18), x + BAY - 8, V(.75), sign[i], .6, 9); w.shade(x + 8, V(.75), x + BAY - 8, V(.9), .55)
    if i == 2:
        for k in range(int(V(.9)), FH - 8, 9): w.box(x + 20, k, x + BAY - 20, k + 7, (158, 160, 160) if k // 9 % 2 else (146, 148, 149), .5, 2, .3)      # 셔터
    else:
        w.box(x + 14, V(.9), x + BAY - 14, FH - 8, (46, 47, 49), .4, -4); d = x + BAY * (.62 if i % 2 else .36); w.glass(x + 20, V(.9) + 6, d - 4, FH - V(.35), .85, 1.1); w.glass(d + 4, V(.9) + 6, x + BAY - 20, FH - 14, .85, 1.1); w.box(d + 12, V(2), d + 16, V(2.5), (190, 190, 188), .3, 5, .6)
w.box(0, FH - 8, W, FH, (110, 108, 103), .9, 2); w.save('shop')

def ground(name, src, mul, gain=1, flat=0, size=768):
    tint(im(src, 'd').resize((size, size), Image.LANCZOS), mul, gain, flat).save(f'{OUT}/{name}_d.jpg', quality=80)
def balance(name, src, to, gain, flat):
    a = np.asarray(im(src, 'd'), float).mean((0, 1)); ground(name, src, tuple(np.array(to) / a), gain, flat)
balance('road', 'asphalt_04', (84, 85, 87), 1.2, .6); balance('pave', 'concrete_pavers', (150, 144, 135), .85, .5); balance('grass', 'leafy_grass', (92, 104, 62), 1, .1); balance('land', 'white_stucco_02', (150, 146, 138), 1.1, .3)
