#!/usr/bin/env python3
"""전국 답사 지도: 검색 색인(names.json), 전국·도시 단계 개요 지도(over0.bin, over1.bin), 묶음 목록(index.json)을 만든다.
쓰는 법: python3 korea_index.py 작업폴더 ../kr   (korea_pack.py, korea_sights.py 다음에. 끝에 --names를 붙이면 검색 색인만)

개요 지도는 korea_pack.py와 같은 정수 줄이고, [종류, 굵기, 점 수, 점...]이 이어진다. 좌표 단위는 over0 = 100m, over1 = 10m.
over1의 땅은 20km로 잘라 두었다. 종류: 7 나라 밖 땅, 0 땅, 1 시도 경계, 2 시군구 경계, 3 고속도로, 4 철도, 5 큰길, 6 물
"""
import gzip, json, math, os, pickle, re, sys, urllib.request
import numpy as np, shapely
from shapely import STRtree
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import linemerge, polygonize, unary_union
from PIL import Image
from pyproj import Transformer
from korea_pack import LIVE, chop, polys, vint
from make_tiles import num

BIG = {'motorway': 3, 'trunk': 5, 'primary': 5, 'secondary': 5}
SIGHT = {'attraction', 'museum', 'viewpoint', 'theme_park', 'zoo', 'aquarium', 'gallery'}
TOWN = {'city': 1, 'borough': 1, 'county': 1, 'town': 2, 'suburb': 2, 'quarter': 2, 'village': 3, 'neighbourhood': 3, 'hamlet': 3, 'island': 2}


def short(n):
    """서울특별시 → 서울, 경상남도 → 경남"""
    for a, b in (('전라남도', '전남'), ('전라북도', '전북'), ('경상남도', '경남'), ('경상북도', '경북'), ('충청남도', '충남'), ('충청북도', '충북'), ('전남광주통합특별시', '전남광주')):
        if n == a: return b
    for s in ('통합특별시', '특별자치시', '특별자치도', '특별시', '광역시', '도'):
        if n.endswith(s): return n[:-len(s)]
    return n


def abroad(W, nation):
    """나라 밖 땅(북쪽, 일본): 공개 땅 높이 z8에서 0.5m보다 높은 곳. 지도에서 갈 수 없는 땅으로 어둡게 칠한다"""
    Z = 8; fw = Transformer.from_crs(4326, 5179, always_xy=True); R = []; tx = lambda lon: (lon + 180) / 360 * 2 ** Z; ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * 2 ** Z
    for x in range(int(tx(123)), int(tx(134)) + 1):
        for y in range(int(ty(41)), int(ty(32)) + 1):
            f = f'{W}/dem/z8_{x}_{y}.png'
            if not os.path.exists(f): open(f, 'wb').write(urllib.request.urlopen(urllib.request.Request(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{Z}/{x}/{y}.png', headers={'User-Agent': 'scout-tiles/1.0'}), timeout=60).read())
            im = np.asarray(Image.open(f).convert('RGB'), float); h = im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768; h = h.reshape(128, 2, 128, 2).mean((1, 3)) > .5
            for j, row in enumerate(h):
                d = np.flatnonzero(np.diff(np.concatenate([[0], row.astype(int), [0]])))
                for a, b in zip(d[::2], d[1::2]):
                    lon = [(x + v / 128) / 2 ** Z * 360 - 180 for v in (a, b)]; lat = [math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + v / 128) / 2 ** Z)))) for v in (j - .05, j + 1.05)]; R.append(Polygon([fw.transform(lon[p], lat[q]) for p, q in ((0, 0), (1, 0), (1, 1), (0, 1))]))
    return [p.simplify(700) for p in polys(unary_union(R).difference(nation.buffer(1500)), 4e6)]


def main():
    W, out = sys.argv[1:3]; A = pickle.load(open(W + '/admin.pkl', 'rb')); do = [(short(n), g) for l, n, g in A if l == 4]; gu = [(n, g) for l, n, g in A if l == 6]; old = [(n, g) for l, n, g in A if l == 7]; only = '--names' in sys.argv
    coast, rail, road, water, nodes, seen = [], [], {3: [], 5: []}, [], [], set()
    for f in sorted(os.listdir(W + '/cells')):
        i, j = map(int, f[:-4].split('_'))
        with open(f'{W}/cells/{f}', 'rb') as h:
            while True:
                try: L = pickle.load(h)
                except EOFError: break
                for k, t, R, refs in L:
                    g = R[0]
                    if k == 'n':
                        x, y = g[0]
                        if int(x // 10000) == i and int(y // 10000) == j and t.get('name'): nodes.append((t, x, y))
                        continue
                    if only: continue
                    hw = t.get('highway'); want = k == 'c' or k == 'l' and (hw in BIG or t.get('railway') in LIVE) or k == 'w' and len(g) > 8 and np.ptp(g[:, 0]) * np.ptp(g[:, 1]) > 60000
                    if not want: continue
                    key = (k, len(g), *g[0], *g[-1], g[:, 0].sum())
                    if key in seen: continue
                    seen.add(key)
                    if k == 'c': coast.append(LineString(g))
                    elif k == 'w': p = Polygon(g, R[1:]); water.append(p if p.is_valid else p.buffer(0))
                    elif hw in BIG: road[BIG[hw]].append(LineString(g))
                    elif t.get('tunnel', 'no') == 'no' or t.get('railway') != 'subway': rail.append(LineString(g))
    print('해안', len(coast), '철도', len(rail), '길', {k: len(v) for k, v in road.items()}, '물', len(water), '이름', len(nodes), flush=True)
    if only: land = pickle.load(open(W + '/land.pkl', 'rb'))
    else:
        # 땅 = 시도 경계 안 - 바다. 해안선으로 나눈 면 가운데 시도에 드는 것
        allb = unary_union([g for _, g in do]); nation = allb.buffer(0); faces = list(polygonize(unary_union([*coast, *[l for l in shapely.get_parts(nation.boundary)]]))); tree = STRtree(faces); vote = np.zeros(len(faces))
        for c in coast:
            p = np.array(c.coords); d = np.diff(p, axis=0); l = np.hypot(d[:, 0], d[:, 1])
            for n in np.argsort(-l)[:6]:
                if l[n] < .5: continue
                m = (p[n] + p[n + 1]) / 2; v = np.array([-d[n][1], d[n][0]]) / l[n] * .2
                for s, w in ((v, 1), (-v, -1)):
                    for q in tree.query(Point(*(m + s)), 'within'): vote[q] += w * l[n]
        shapely.prepare(nation); land = unary_union([f for f, v in zip(faces, vote) if v > 0 and nation.contains(f.representative_point())]); print('땅 km²', round(land.area / 1e6))
        pickle.dump(land, open(W + '/land.pkl', 'wb'))

    def over(name, unit, tol, items):
        V = [2, unit]; last = [0, 0]; n = 0
        for kind, w, g in items:
            for q in shapely.get_parts(g.simplify(tol)):
                rings = [r.coords for r in (q.exterior, *q.interiors)] if q.geom_type == 'Polygon' else [q.coords]
                for r in rings:
                    C = [(round(c[0] / unit), round(c[1] / unit)) for c in r]; C = [c for a, c in enumerate(C) if not a or c != C[a - 1]]
                    if len(C) < (4 if q.geom_type == 'Polygon' else 2): continue
                    V += [kind, w, len(C), C[0][0] - last[0], C[0][1] - last[1]]; last = C[0]; n += 1
                    for a, b in zip(C, C[1:]): V += [b[0] - a[0], b[1] - a[1]]
        z = gzip.compress(vint(V), 9); open(f'{out}/{name}.bin', 'wb').write(z); print(name, n, '줄', len(z) >> 10, 'KB', flush=True)
    merge = lambda L: linemerge(unary_union(L)) if L else LineString()
    line = lambda G, tol: merge([g.boundary for _, g in G]).intersection(land.buffer(tol))
    if not only: far = [(7, 0, p) for p in abroad(W, nation)]; L0 = [p for p in polys(land, 300000)]; over('over0', 100, 250, far + [(0, 0, p) for p in L0] + [(1, 0, line(do, 200))] + [(3, 0, merge(road[3]))])
    if not only: over('over1', 10, 18, far + [(0, 0, q) for p in polys(land, 2000) for q in chop(p.simplify(18), 20000, 0, 0)] + [(6, 0, p) for w in water for p in polys(w, 20000)] + [(1, 0, line(do, 50)), (2, 0, line(gu, 50)), (4, 0, merge(rail)), (5, 0, merge(road[5])), (3, 0, merge(road[3]))])

    # ── 이름: [이름, 종류, 동, 북, 지역 번호, 무게] ──
    dt, gt, ot = STRtree([g for _, g in do]), STRtree([g for _, g in gu]), STRtree([g for _, g in old]); P, regs = [], {}
    def where(x, y, me=''):
        p = Point(x, y); a = [do[i][0] for i in dt.query(p, 'within')]; b = [gu[i][0] for i in gt.query(p, 'within')]; c = [old[i][0] for i in ot.query(p, 'within')]
        if not a and not b: return None
        s = ' '.join(w for w in dict.fromkeys(a[:1] + b[:1] + c[:1]) if w and w != me); return regs.setdefault(s, len(regs))
    got, big = {}, {n for n, _ in do}; clean = lambda n: re.sub(r'\s*(\([^)가-힣]*\)|[\u0400-\u04ff].*)', '', n).strip() or n
    def put(n, kind, x, y, w):
        n = clean(n)
        if kind == 1 and w and short(n) in big: return
        r = regs.setdefault('', len(regs)) if kind == 1 and not w else where(x, y, n)
        if r is None: return
        k = (n, kind, r)
        if k in got and (kind == 1 and w < 3 or n[-1] in '구시군' or abs(got[k][0] - x) + abs(got[k][1] - y) < 3000): return
        got[k] = (x, y); P.append([n, kind, round(x), round(y), r, w])
    for n, g in do: c = max(polys(g.intersection(land), 1), key=lambda p: p.area).representative_point(); put(n, 1, c.x, c.y, 0)
    for l, n, g in A:
        if l in (6, 7):
            q = polys(g.intersection(land), 1)
            if q: c = max(q, key=lambda p: p.area).centroid; put(n, 1, c.x, c.y, 1)
    for l, n, g in A:
        if l == 8 and n:
            q = polys(g.intersection(land), 1)
            if q: c = max(q, key=lambda p: p.area).centroid; put(n, 1, c.x, c.y, 2)
    for t, x, y, a in sorted(pickle.load(open(W + '/sights.pkl', 'rb')), key=lambda e: -e[3]): put(t['name'], 2, x, y, 2 if t.get('tourism') == 'attraction' or t.get('natural') == 'beach' or 'historic' in t or a > 1e6 else 3)
    for t, x, y in sorted(nodes, key=lambda e: (TOWN.get(e[0].get('place'), 9), e[0]['name'])):
        n = t['name']
        if t.get('railway') in ('station', 'halt'): put(n + ('' if n.endswith('역') else '역'), 0, x, y, 2)
        elif t.get('place') in TOWN: put(n, 1, x, y, max(1, TOWN[t['place']]))
        elif t.get('tourism') in SIGHT or t.get('leisure') in ('park', 'stadium') or t.get('natural') in ('peak', 'beach'): put(n, 2, x, y, 3)
    json.dump(dict(regions=list(regs), names=P), open(out + '/names.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    L = json.load(open(W + '/packs.json')); b = land.bounds; i = [min(p[0] for p in L), min(p[1] for p in L), max(p[0] + p[2] for p in L) - 1, max(p[1] + p[2] for p in L) - 1]
    json.dump(dict(name='한국', size=250, step=10, i0=i[0], j0=i[1], i1=i[2], j1=i[3], packs=[v for p in L for v in p[:3]], source='OpenStreetMap 2026-07-03, Overture Maps 2026-12-16'), open(out + '/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    from collections import Counter; print('이름', len(P), Counter(p[1] for p in P), '지역', len(regs), {f: os.path.getsize(f'{out}/{f}') >> 10 for f in ('names.json', 'index.json', 'over0.bin', 'over1.bin')})


if __name__ == '__main__': main()
