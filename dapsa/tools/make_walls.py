#!/usr/bin/env python3
"""답사 지도의 외벽·지붕 재질 띠를 만든다: 재질마다 512점 네모 하나씩, 세로로 이어 붙인 그림 두 장.
쓰는 법: python3 make_walls.py <Poly Haven 1k 그림 폴더> ../look      (pip install numpy pillow scipy)
walls_d = 밝기 결(128이 그 재질의 평균, 색은 앱이 건물마다 입힌다), walls_n = 빨강·초록 요철 방향, 파랑 줄눈(1이면 줄눈 색)"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
SRC, OUT = sys.argv[1:3]; N = 512; rng = np.random.default_rng(7)
def load(n, s, px=N, mode='RGB'): return np.asarray(Image.open(os.path.join(SRC, f'{n}_{s}.jpg')).convert(mode).resize((px, px), Image.LANCZOS), float) / 255
lum = lambda a: a @ np.array([.3, .59, .11])
def blur(a, s): return nd.gaussian_filter(a, s, mode='wrap')
def noise(*S):                    # 이어 붙여도 표가 안 나는 얼룩. (크기, 세기)들을 더한다
    o = np.zeros((N, N))
    for s, k in S: a = blur(rng.normal(size=(N, N)), s); o += a / a.std() * k
    return o
def slope(h, k):                  # 높이 그림 → 요철 방향(아래로 갈수록 v가 줄어드는 그림이라 세로는 뒤집는다)
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; z = 1 / np.sqrt(gx * gx + gy * gy + 1); return np.stack([-gx * z, gy * z], -1)
def photo(n, chroma=.25, gain=1., even=40, k=1.):
    """사진에서 결만: 큰 얼룩을 펴고 평균을 1로 맞춘다"""
    a = load(n, 'd'); l = lum(a); base = blur(l, even) if even else l.mean(); r = a / l[..., None]; r /= r.mean((0, 1)); d = (1 + (l / base - 1) * gain)[..., None] * (1 + (r - 1) * chroma); m = load(n, 'n') * 2 - 1; return d, m[..., :2] * k, l
def grid(w, h, gap, shift=0., jit=0.):
    """벽돌·타일 쌓기: 가로 w칸 세로 h칸, 줄눈 너비(칸 비율). 돌려주는 것: 줄눈 마스크, 칸마다의 난수"""
    y, x = np.mgrid[0:N, 0:N] / N; r = np.floor(y * h); u = x * w + (r % 2) * shift; c = np.floor(u) % w; fx, fy = u % 1, y * h % 1; ax, ay = gap / 2, gap / 2 * h / w if h > w else gap / 2
    R = rng.random((h, w, 3)); q = R[r.astype(int) % h, c.astype(int) % w]; e = np.minimum(np.minimum(fx, 1 - fx) / w, np.minimum(fy, 1 - fy) / h) * N; return e, q
L = []
def add(name, size, d, n, mask): L.append((name, size, np.clip(d, 0, 2), np.clip(n, -1, 1), np.clip(mask, 0, 1)))
flat = np.zeros((N, N)); one = lambda l: np.repeat(l[..., None], 3, -1)

# 0 낡은 붉은 벽돌(사진)
d, n, l = photo('red_brick', .35, 1.1, 60); a = load('red_brick', 'd'); s = (a.max(-1) - a.min(-1)) / a.max(-1); add('brick', 1.4, d, n, np.clip((blur(.44 - s, .8)) * 9, 0, 1))
# 1 치장 벽돌 190×57mm, 줄눈 10mm: 가로 6장 × 세로 18단 = 1.2m
e, q = grid(6, 18, .1, .5); m = np.clip((2.3 - e) / 1.1, 0, 1); f = noise((.7, .05), (2, .03)); v = 1 + (q[..., 0] - .5) * .34 + f; h = blur(np.clip(e / 3.2, 0, 1), .6) + f * .5; add('facing', 1.2, one(np.where(m > .5, 1.06 + f, v) * (1 - .25 * np.clip((3.2 - e) / 3, 0, 1) * (m < .5))) * (1 + (q - .5) * np.array([.05, .02, .07])), slope(h, 1.1), m)
# 2 화강석 판 0.9×0.6m, 물 자국: 1.8m
e, q = grid(2, 3, 0, 0); m = np.clip((1.6 - e) / .8, 0, 1); g, n, l = photo('granite_tile_03', .1, .8, 12); f = noise((.6, .07), (1.4, .05), (30, .02)); add('granite', 1.8, one((1 + f + (q[..., 0] - .5) * .1) * (1 - .45 * m)), slope(blur(np.clip(e / 2.4, 0, 1), .5), .5), m)
# 3 드라이비트(스타코)
d, n, l = photo('white_stucco_02', .1, .8, 50); add('stucco', 1.8, d + noise((1.1, .035))[..., None], n * .9 + slope(noise((1.3, .5)), .35), flat)
# 4 페인트칠한 콘크리트: 얼룩과 실금
d, n, l = photo('painted_plaster_wall', .2, .9, 0); add('paint', 3.2, d * (1 + noise((40, .03)))[..., None], n * .5, flat)
# 5 네모 타일 95mm
e, q = grid(10, 10, 0, 0); m = np.clip((2.6 - e) / 1.2, 0, 1); f = noise((20, .03)); add('tile', 1.0, one((1 + (q[..., 0] - .5) * .1 + f) * (1 - .1 * m)) * (1 + (q - .5) * .03), slope(blur(np.clip(e / 4, 0, 1), .9), 1.2), m)
# 6 금속 판넬 1.2×0.8m
e, q = grid(2, 3, 0, 0); m = np.clip((2.4 - e) / 1, 0, 1); add('panel', 2.4, one((1 + (q[..., 0] - .5) * .05 + noise((50, .012))) * (1 - .55 * m)), slope(blur(np.clip(e / 3, 0, 1), .7), .8), m * .6)
# 7 조립식 판넬: 잔 세로 골과 1m마다 이음
y, x = np.mgrid[0:N, 0:N] / N; r = np.abs((x * 20) % 1 - .5) * 2; j = np.minimum((x * 2) % 1, 1 - (x * 2) % 1) / 2 * N; h = np.clip(r * 3, 0, 1); st = blur(np.repeat(rng.normal(size=(1, N)), N, 0), (0, 1.5)); st = st / st.std() * .018; add('sandwich', 2.0, one((1 + st + noise((40, .02))) * (.9 + .1 * h) * (1 - .4 * np.clip((1.8 - j), 0, 1))), slope(blur(h, .8), .9), flat)
# 8 노출 콘크리트(거푸집 자국)
d, n, l = photo('concrete_wall_008', .2, 1, 70); add('concrete', 2.7, d, n, flat)
# 9 나무 널
d, n, l = photo('weathered_plank_siding', .5, .8, 60); add('wood', 1.57, d, n, flat)
# 10 옥상 방수 페인트: 물 고인 자국, 덧칠 자국
p = noise((24, 1)); ring = np.exp(-((p - .9) / .16) ** 2) * .1; w = np.clip((p - .9) * 2, 0, 1); f = noise((1, .03), (6, .04), (60, .05)); d, n, l = photo('painted_plaster_wall', .3, .8, 0); add('membrane', 5., d * (1 + f - ring - w * .13)[..., None], slope(noise((2, .5)), .12), np.clip(w * .6 + np.clip(noise((9, 1)) - 1.7, 0, 1) * .9, 0, 1))
# 11 거친 콘크리트 바닥
d, n, l = photo('brushed_concrete', .3, 1.1, 60); add('floor', 2.5, d * (1 + noise((30, .05)))[..., None], n, flat)
# 12 한식 기와: 수키와 등줄(가로 30cm)과 암키와 골, 세로 22cm마다 겹침. 1.5 × 1.5m(가로 5줄, 세로 7단)
u = (x * 5) % 1; c = np.abs(u - .5) * 2; cap = np.sqrt(np.clip(1 - (c / .46) ** 2, 0, 1)); dish = (1 - np.sqrt(np.clip(1 - ((1 - c) / .62) ** 2, 0, 1))) * .5; t = (y * 7) % 1; t2 = (y * 7 + .5) % 1; h = np.where(c < .46, .55 + cap * .6 + t * .1, dish + t2 * .18); k = rng.random((14, 10)); q = k[(np.floor(y * 14) % 14).astype(int), (np.floor(x * 10) % 10).astype(int)]; sh = np.where(c < .46, .8 + .5 * cap, .42 + .35 * np.clip((.9 - c) * -3 + 1, 0, 1)); edge = np.where(c < .46, np.clip(t * 9, 0, 1), np.clip(t2 * 7, 0, 1)); add('giwa', 1.5, one(sh * (.72 + .28 * edge) * (.86 + .28 * q) * (1 + noise((2, .05)))), slope(blur(h, 1.), 7.), flat)
# 13 칼라강판 지붕: 골 20cm
d, n, l = photo('box_profile_metal_sheet', .15, .7, 60); add('steel', 2.0, d * (1 + noise((50, .03)))[..., None], n, flat)
# 14 시멘트·오지 기와(S자). 가로 8장, 세로 6단 = 2m
u = (x * 8) % 1; t = (y * 6) % 1; h = np.sin(u * 2 * np.pi) * .5 + .5; q = rng.random((6, 8))[(np.floor(y * 6)).astype(int) % 6, (np.floor(x * 8)).astype(int) % 8]; add('cement', 2.0, one((.72 + .42 * h) * (.66 + .34 * np.clip(t * 8, 0, 1)) * (.88 + .24 * q) * (1 + noise((3, .05)))), slope(blur(h * .9 + t * .35, .9), 5.), flat)
# 15 셔터
y16 = (y * 24) % 1; h = np.sqrt(np.clip(1 - ((y16 - .5) / .52) ** 2, 0, 1)); add('shutter', 1.8, one((.72 + .36 * h) * (1 + noise((1, .02), (30, .03)))), slope(blur(h, .7), 3.), flat)

D = np.concatenate([d for _, _, d, _, _ in L]); M = np.concatenate([np.concatenate([n, m[..., None] * 2 - 1], -1) for _, _, _, n, m in L])
for i, (name, size, d, *_ ) in enumerate(L): print(i, name, size, d.mean((0, 1)).round(3))
Image.fromarray((np.clip(D / 2, 0, 1) * 255 + .5).astype('uint8')).save(f'{OUT}/walls_d.jpg', quality=78); Image.fromarray(((M + 1) * 127.5 + .5).clip(0, 255).astype('uint8')).save(f'{OUT}/walls_n.jpg', quality=82, subsampling=0)
print('재질', len(L), [s for _, s, *_ in L], [os.path.getsize(f'{OUT}/walls_{k}.jpg') >> 10 for k in 'dn'])
