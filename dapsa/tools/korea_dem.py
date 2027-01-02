#!/usr/bin/env python3
"""전국 답사 지도: 뽑은 칸 둘레의 공개 땅 높이(Terrain Tiles z12)를 받아 둔다. 쓰는 법: python3 korea_dem.py 작업폴더"""
import concurrent.futures as cf, math, os, sys, time, urllib.request
from pyproj import Transformer

Z = 12


def main():
    w = sys.argv[1]; os.makedirs(w + '/dem', exist_ok=True); inv = Transformer.from_crs(5179, 4326, always_xy=True); need = set()
    for f in os.listdir(w + '/cells'):
        i, j = (int(v) // 2 * 20000 for v in f[:-4].split('_')); lo, la = inv.transform([i - 300, i - 300, i + 20300, i + 20300], [j - 300, j + 20300, j - 300, j + 20300])
        X = [(v + 180) / 360 * 2 ** Z for v in lo]; Y = [(1 - math.asinh(math.tan(math.radians(v))) / math.pi) / 2 * 2 ** Z for v in la]
        need |= {(x, y) for x in range(int(min(X)), int(max(X)) + 1) for y in range(int(min(Y)), int(max(Y)) + 1)}
    def get(k):
        f = f'{w}/dem/{k[0]}_{k[1]}.png'
        if os.path.exists(f): return
        for n in range(4):
            try: d = urllib.request.urlopen(urllib.request.Request(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{Z}/{k[0]}/{k[1]}.png', headers={'User-Agent': 'scout-tiles/1.0'}), timeout=60).read(); break
            except OSError: time.sleep(2 ** n)
        else: raise OSError(k)
        open(f + '.part', 'wb').write(d); os.replace(f + '.part', f)
    with cf.ThreadPoolExecutor(16) as ex: list(ex.map(get, sorted(need)))
    print('높이 그림', len(need))


if __name__ == '__main__': main()
