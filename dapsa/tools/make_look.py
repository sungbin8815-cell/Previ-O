#!/usr/bin/env python3
"""답사 지도의 바닥 그림 네 장(look/road_d, pave_d, grass_d, land_d)을 만든다: Poly Haven의 실사 재질(CC0)을 한국 길과 마당의 밝기로 맞춘다.
쓰는 법: python3 make_look.py <Poly Haven 1k 그림 폴더> ../look      (pip install numpy pillow)
외벽은 make_walls.py가, 나무는 trees/의 도구들이 만든다."""
import os, sys
import numpy as np
from PIL import Image
SRC, OUT = sys.argv[1:3]; os.makedirs(OUT, exist_ok=True)


def ground(name, src, to, gain, flat, size=768):
    """to: 맞출 평균 색, gain: 무늬의 세기, flat: 색을 뺀 정도"""
    a = Image.open(os.path.join(SRC, src + '_d.jpg')).convert('RGB'); v = np.asarray(a.resize((size, size), Image.LANCZOS), float) / 255; m = v.mean((0, 1), keepdims=True); v = m + (v - m) * gain; v = v * (1 - flat) + v.mean(2, keepdims=True) * flat
    Image.fromarray((np.clip(v * np.array(to) / np.asarray(a, float).mean((0, 1)), 0, 1) * 255).astype('uint8')).save(f'{OUT}/{name}_d.jpg', quality=80)


ground('road', 'asphalt_04', (84, 85, 87), 1.2, .6); ground('pave', 'concrete_pavers', (150, 144, 135), .85, .5); ground('grass', 'leafy_grass', (92, 104, 62), 1, .1); ground('land', 'white_stucco_02', (150, 146, 138), 1.1, .3)
