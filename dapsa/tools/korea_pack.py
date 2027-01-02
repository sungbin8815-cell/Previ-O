#!/usr/bin/env python3
"""전국 답사 지도 마지막 단계: 뽑아 둔 요소를 묶음 파일로 만든다.

순서: korea_read.py → korea_buildings.py → korea_split.py → korea_admin.py → korea_dem.py → korea_pack.py → korea_sights.py → korea_index.py → korea_address.py
그다음 생김새: look/의 도구들 → korea_look.py(kr/x) → korea_far.py(kr/far, index.json의 빈 곳 목록)
  look/의 순서(SCOUT=작업폴더를 환경 변수로 준다. 이 묶음과 korea_read.py의 결과가 먼저 있어야 한다):
    sat.py(위성 색) → sat_pack.py ../kr/sat 72(kr/sat) → base.py(건물 표) → trees.py(나무 꼭대기) → sat_autumn.py(그림자와 표면 높이)
    → places.py → shops.py(가게) → feat.py(단서) → floors.py(층수 학습) → use.py(쓰임 학습). 외벽 그림은 make_walls.py, 바닥 그림은 make_look.py
  나무 그림과 모형(look/t_*, c_*, bark.webp, trees.bin)은 trees/의 get.py → bake.js → pack.py, near.py → tile.js → near_pack.py
쓰는 법: python3 korea_pack.py 작업폴더 ../kr [--only 동칸,북칸 ...]

- 20km 칸에서 시작해 내용이 많으면 10, 5, 2.5km로 쪼갠다. 파일 이름은 `조각번호동_조각번호북_한 변의 조각 수`(조각 = 250m, EPSG:5179).
- 파일 = gzip( 정수 바이트 수(4바이트) + 지그재그 가변 길이 정수들 + 이름들(줄바꿈으로 구분) ). 읽는 쪽은 dapsa/pack.js.
- 좌표는 20cm, 높이 격자는 50m 간격에 50cm, 건물 높이는 10cm 단위다.
"""
import glob, gzip, json, math, os, pickle, random, sys
from multiprocessing import Pool
import numpy as np, shapely
from PIL import Image
from pyproj import Transformer
from shapely import STRtree
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import polygonize, unary_union
from make_tiles import FOOT, LAYER_H, RAIL_H, T, WIDTH, height, num

ROOT, U, HS = 80, .2, 50            # 바탕 칸의 조각 수(20km), 좌표 단위(m), 땅 높이 간격(m)
LIMIT, LEAST = 620000, 10           # 묶음 하나의 크기 한도(압축 뒤 바이트)와 가장 작은 칸(2.5km)
WOOD = {'wood'}; LIVE = ('rail', 'subway', 'light_rail')
TREE_GRASS, WORK = {}, None


def vint(a):
    """정수들을 지그재그 가변 길이 바이트로"""
    a = np.asarray(a, np.int64); z = ((a << 1) ^ (a >> 63)).astype(np.uint64); n = np.ones(len(z), int)
    for k in range(1, 5): n += z >= (1 << (7 * k))
    at = np.concatenate([[0], np.cumsum(n)]); out = np.zeros(at[-1], np.uint8)
    for k in range(5):
        m = n > k; out[at[:-1][m] + k] = ((z[m] >> np.uint64(7 * k)) & np.uint64(127)).astype(np.uint8) | np.where(n[m] > k + 1, 128, 0).astype(np.uint8)
    return out.tobytes()


_dem = {}
def dem(x, y):
    k = (x, y)
    if k not in _dem:
        f = f'{WORK}/dem/{x}_{y}.png'
        if len(_dem) > 400: _dem.clear()
        if os.path.exists(f): im = np.asarray(Image.open(f).convert('RGB'), float); _dem[k] = im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768
        else: _dem[k] = np.zeros((256, 256))
    return _dem[k]


class Ground:
    """50m 격자의 땅 높이(50cm 단위). 앱과 똑같은 방법(캣멀롬)으로 사이를 읽는다"""
    def __init__(s, i0, j0, n, inv, sea):
        s.i0, s.j0, m = i0, j0, 6; N = n * T // HS + 1 + 2 * m; s.m = m; ax = np.arange(N) - m
        X, Y = np.meshgrid(i0 * T + ax * HS, j0 * T + ax * HS); lo, la = inv.transform(X, Y); q = 256 * 2 ** 12
        u = (lo + 180) / 360 * q - .5; v = (1 - np.arcsinh(np.tan(np.radians(la))) / np.pi) / 2 * q - .5; a, b = int(u.min()) // 256, int(v.min()) // 256
        M = np.block([[dem(x, y) for x in range(a, int(u.max() + 2) // 256 + 1)] for y in range(b, int(v.max() + 2) // 256 + 1)])
        u -= a * 256; v -= b * 256; i, j = u.astype(int), v.astype(int); fu, fv = u - i, v - j; H = (M[j, i] * (1 - fu) + M[j, i + 1] * fu) * (1 - fv) + (M[j + 1, i] * (1 - fu) + M[j + 1, i + 1] * fu) * fv
        for _ in range(2): P = np.pad(H, 1, 'edge'); H = sum(P[1 + p:P.shape[0] - 1 + p, 1 + r:P.shape[1] - 1 + r] * w for p, r, w in [(0, 0, 4), (0, 1, 2), (0, -1, 2), (1, 0, 2), (-1, 0, 2), (1, 1, 1), (1, -1, 1), (-1, 1, 1), (-1, -1, 1)]) / 16
        H = np.maximum(H, 1)
        if sea is not None and not sea.is_empty: H[shapely.contains_xy(sea, X, Y)] = 0
        s.Q = np.round(H * 2).astype(int); s.H = s.Q / 2

    def at(s, x, y):
        u = (x - s.i0 * T) / HS + s.m; v = (y - s.j0 * T) / HS + s.m; i, j = int(u), int(v); w = lambda t: (-.5 * t + t * t - .5 * t ** 3, 1 - 2.5 * t * t + 1.5 * t ** 3, .5 * t + 2 * t * t - 1.5 * t ** 3, -.5 * t * t + .5 * t ** 3); a, b = w(u - i), w(v - j)
        if not (1 <= i < s.H.shape[1] - 2 and 1 <= j < s.H.shape[0] - 2): return float(s.H[min(max(j, 0), s.H.shape[0] - 1), min(max(i, 0), s.H.shape[1] - 1)])
        return float(np.dot(b, s.H[j - 1:j + 3, i - 1:i + 3] @ np.array(a)))

    def part(s, i0, j0, n):          # 묶음에 넣을 몫: 둘레 한 칸씩 더
        a, b, N = (i0 - s.i0) * T // HS + s.m - 1, (j0 - s.j0) * T // HS + s.m - 1, n * T // HS + 3; return s.Q[b:b + N, a:a + N]


def cells(i, j, folder='cells'):
    for f in sorted(glob.glob(f'{WORK}/{folder}/{i}_{j}.pkl') if folder == 'cells' else glob.glob(f'{WORK}/{folder}/{i}_{j}_*.pkl')):
        with open(f, 'rb') as h:
            while True:
                try: yield pickle.load(h)
                except EOFError: break


def polys(g, least):
    return [p for p in shapely.get_parts(g, return_index=False) if p.geom_type == 'Polygon' and p.area >= least] if not g.is_empty else []


def chop(p, size, x0, y0):
    """큰 면을 size m 바둑판으로 자른다(반씩 갈라 가며)"""
    a, b, c, d = p.bounds; i0, i1, j0, j1 = (int((a - x0) // size), int((c - x0 - 1e-6) // size), int((b - y0) // size), int((d - y0 - 1e-6) // size))
    if i0 == i1 and j0 == j1: return [p]
    if i1 - i0 >= j1 - j0: m = x0 + (i0 + i1 + 1) // 2 * size; L = [box(a - 1, b - 1, m, d + 1), box(m, b - 1, c + 1, d + 1)]
    else: m = y0 + (j0 + j1 + 1) // 2 * size; L = [box(a - 1, b - 1, c + 1, m), box(a - 1, m, c + 1, d + 1)]
    return [r for h in L for g in polys(p.intersection(h), 1) for r in chop(g, size, x0, y0)]


def root(a):
    """20km 칸 하나를 만든다"""
    ri, rj, out = a; i0, j0 = ri * ROOT, rj * ROOT; x0, y0, size = i0 * T, j0 * T, ROOT * T; whole = box(x0, y0, x0 + size, y0 + size); inv = Transformer.from_crs(5179, 4326, always_xy=True); names, seen = [], set()
    own, ways = [], []
    for di in range(-1, 3):
        for dj in range(-1, 3):
            inner = 0 <= di < 2 and 0 <= dj < 2
            for L in cells(ri * 2 + di, rj * 2 + dj):
                for e in L:
                    if not inner and e[0] not in 'lc': continue
                    key = (e[0], len(e[2][0]), *e[2][0][0], *e[2][0][-1], e[2][0][:, 0].sum())
                    if key in seen: continue
                    seen.add(key); (ways if e[0] == 'l' else own).append(e)
    del seen
    if not own and not ways: return []
    # 바다: 해안선은 뭍이 왼쪽이다. 해안선과 칸 테두리로 나눈 면마다 어느 쪽인지 본다
    wide = box(x0 - 400, y0 - 400, x0 + size + 400, y0 + size + 400); sea = Polygon(); C = [LineString(e[2][0]) for e in own if e[0] == 'c']; C = [c.intersection(wide) for c in C]; C = [g for c in C for g in shapely.get_parts(c) if g.geom_type == 'LineString' and g.length > .5]
    if C:
        faces = list(polygonize(unary_union([*C, wide.exterior]))); tree = STRtree(faces); vote = [0] * len(faces)
        for c in C:
            p, q = np.array(c.coords[:-1]), np.array(c.coords[1:]); d = q - p; l = np.hypot(d[:, 0], d[:, 1]); k = np.argsort(-l)[:12]
            for n in k:
                if l[n] < .5: continue
                m = (p[n] + q[n]) / 2; u = np.array([-d[n][1], d[n][0]]) / l[n] * .2
                for s, w in ((u, 1), (-u, -1)):
                    for f in tree.query(Point(*(m + s)), 'within'): vote[f] += w * l[n]
        sea = unary_union([f for f, v in zip(faces, vote) if v < 0])
    G = Ground(i0, j0, ROOT, inv, sea)
    if not C and G.H.max() < 3: sea = wide; G = Ground(i0, j0, ROOT, inv, sea)   # 해안선 없이 온통 바다인 칸
    sea = sea.intersection(whole); feats = dict(b=[], r=[], d=[], g=[], w=[], t=[], p=[])

    # ── 건물 ──
    def ring(e): p = Polygon(e[2][0], e[2][1:]); p = p if p.is_valid else p.buffer(0); return max(p.geoms, key=lambda g: g.area) if p.geom_type == 'MultiPolygon' else p
    B = [(ring(e), e[1]) for e in own if e[0] == 'b']; B = [b for b in B if not b[0].is_empty]; parts = [(p, t) for p, t in B if t.get('building', 'no') == 'no']; body = [(p, t) for p, t in B if t.get('building', 'no') != 'no' and t.get('location') != 'underground']
    R = [LineString(e[2][0]) for e in ways if e[1].get('railway') in LIVE and e[1].get('bridge', 'no') != 'no']; rails = STRtree(R); tree = STRtree([p for p, _ in parts]); use = set(); made = []
    def add(p, t, part=False, h=None):
        c = p.centroid
        if not (x0 <= c.x < x0 + size and y0 <= c.y < y0 + size) or p.area < 4: return
        if h is None: hh, src = height(t, p.area, part)
        elif h == h and h > 0: hh, src = h, 2
        else: hh, src = height(t, p.area)
        low = num(t.get('min_height')) or num(t.get('building:min_level')) * 3.3
        if t.get('building', t.get('building:part')) in ('roof', 'carport'): low = max(low, hh - .6)
        if low >= hh: low = 0
        if R and not low and any(R[i].intersection(p).length > 40 for i in rails.query(p)): low = RAIL_H - 3; hh = max(hh, RAIL_H + 7)
        q = p.simplify(.3); q = p if q.is_empty or q.geom_type != 'Polygon' else q; feats['b'].append((c.x, c.y, q, hh, src, low, t.get('building') == 'apartments', t.get('name', '').replace('\n', ' ')))
    for p, t in body:
        mine = [i for i in tree.query(p) if parts[i][0].representative_point().within(p)] if parts else []
        if mine and unary_union([parts[i][0] for i in mine]).area > .7 * p.area:
            use |= set(mine)
            if t.get('name'): feats['p'].append((p.centroid.x, p.centroid.y, 2, t['name']))
        else: add(p, t)
    for i in use: add(*parts[i], True)
    for di in range(2):
        for dj in range(2):
            for W, H in cells(ri * 2 + di, rj * 2 + dj, 'zen'):
                for p, h in zip(shapely.from_wkb(W), H):
                    if p.area >= 18: add(p, {}, h=h)

    # ── 풀밭·숲·물 ── (2.5km로 잘라 둔다)
    for e in own:
        if e[0] not in 'gw': continue
        t = e[1]; wood = e[0] == 'g' and (t.get('natural') == 'wood' or t.get('landuse') == 'forest'); p = ring(e)
        if p.is_empty or p.area < (400 if wood else 60): continue
        p = p.simplify(3 if wood else 1); p = p if p.is_valid else p.buffer(0); p = p.intersection(whole)
        for g in polys(p, 60): feats['w' if e[0] == 'w' else 'g'] += [(q, int(wood)) for q in chop(g, 2500, x0, y0)]
    for g in polys(sea.simplify(1.5), 30): feats['w'] += [(q, 1) for q in chop(g if g.is_valid else g.buffer(0), 2500, x0, y0)]

    # ── 길. 다리와 고가는 상판 높이를 계산한다 ──
    def okay(t): return t.get('tunnel', 'no') in ('no', 'building_passage') and t.get('indoor') != 'yes' and not t.get('layer', '').startswith('-')
    def goal(t): return RAIL_H if t.get('railway') in LIVE else LAYER_H * min(3, max(1, num(t.get('layer', '1'))))
    up, ground, info, label = {}, set(), [], {}
    for k, t, (g,), refs in ways:
        rail = t.get('railway') in LIVE; kind = t.get('highway', '').replace('_link', ''); ok = okay(t) and (rail or kind in WIDTH) and t.get('area') != 'yes' and len(g) > 1
        if not ok: continue
        high = t.get('bridge', 'no') != 'no' and num(t.get('layer', '1')) >= 1; info.append((t, g, refs, rail, kind, high))
        for r in (refs[0], refs[-1]) if high else refs: up.setdefault(r, []).append(goal(t)) if high else ground.add((r, rail))
    for t, g, refs, rail, k, high in info:
        L = LineString(g)
        if L.length < 1 or not L.intersects(whole): continue
        w = 3.6 if rail else max(WIDTH[k], num(t.get('lanes')) * 3.2 if k not in FOOT else 0); kind = 2 if rail else 1 if k in FOOT else 0
        if not high:
            for q in shapely.get_parts(L.simplify(.5).intersection(whole)):
                if q.geom_type == 'LineString' and q.length > .5: feats['r'].append((q, w, kind))
                if t.get('name') and not rail and k not in FOOT and q.length > label.get(t['name'], (0,))[0]: c = q.interpolate(.5, normalized=True); label[t['name']] = (q.length, c.x, c.y)
            continue
        # 20m마다 높이를 둔다
        n = max(1, math.ceil(L.length / 20)); pts = [L.interpolate(i / n, normalized=True) for i in range(n + 1)]; g0, g1 = G.at(pts[0].x, pts[0].y), G.at(pts[-1].x, pts[-1].y); h = goal(t); slope = .035 if rail else .06; z = []
        ends = [a + (0 if (r, rail) in ground else sum(up[r]) / len(up[r])) for a, r in ((g0, refs[0]), (g1, refs[-1]))]
        for i, p in enumerate(pts):
            d = L.length * i / n; gr = G.at(p.x, p.y); z.append(max(gr + .15, min(max(g0 + (g1 - g0) * i / n, gr) + h, ends[0] + slope * d, ends[1] + slope * (L.length - d))))
        z[0], z[-1] = ends; feats['d'].append(([(p.x, p.y, v) for p, v in zip(pts, z)], w, kind))

    for e in own:
        if e[0] != 'n': continue
        (x, y), t = e[2][0][0], e[1]
        if not (x0 <= x < x0 + size and y0 <= y < y0 + size): continue
        if t.get('natural') == 'tree': feats['t'].append((x, y))
        elif t.get('railway') in ('station', 'halt') and t.get('name'): feats['p'].append((x, y, 0, t['name'] + ('' if t['name'].endswith('역') else '역')))
        elif t.get('name') and 'railway' not in t: feats['p'].append((x, y, 4 if 'place' in t else 3, t['name']))
    feats['p'] += [(x, y, 1, n) for n, (_, x, y) in label.items()]
    done = set(); P = []
    for x, y, k, n in sorted(feats['p'], key=lambda p: (p[2], p[3])):
        key = (n, k, int(x // 150), int(y // 150))
        if key not in done: done.add(key); P.append((x, y, k, n.replace('\n', ' ')))
    feats['p'] = P

    L = []
    def leaf(f, i, j, n):
        raw = encode(f, i, j, n, G); z = gzip.compress(raw, 9)
        if len(z) > LIMIT and n > LEAST:
            m = n // 2
            for a in (i, i + m):
                for b in (j, j + m): leaf(cut(f, box(a * T, b * T, (a + m) * T, (b + m) * T)), a, b, m)
            return
        if not any(f.values()) and not sea.is_empty and sea.contains(box(i * T + 1, j * T + 1, (i + n) * T - 1, (j + n) * T - 1)): return
        open(f'{out}/{i}_{j}_{n}.bin', 'wb').write(z); L.append([i, j, n, len(z), len(f['b'])])
    leaf(feats, i0, j0, ROOT); print(ri, rj, len(L), sum(l[3] for l in L), flush=True); return L


def cut(f, q):
    a, b, c, d = q.bounds; inn = lambda x, y: a <= x < c and b <= y < d; o = dict(b=[e for e in f['b'] if inn(e[0], e[1])], t=[e for e in f['t'] if inn(*e)], p=[e for e in f['p'] if inn(e[0], e[1])], d=[], r=[], g=[], w=[])
    for L, w, k in f['r']:
        x, y, X, Y = L.bounds
        if x >= a and X <= c and y >= b and Y <= d: o['r'].append((L, w, k))
        elif X >= a and x <= c and Y >= b and y <= d: o['r'] += [(g, w, k) for g in shapely.get_parts(L.intersection(q)) if g.geom_type == 'LineString' and g.length > .5]
    for pts, w, k in f['d']:
        if any(inn(x, y) for x, y, _ in pts): o['d'].append((pts, w, k))           # 상판은 자르지 않는다. 읽는 쪽이 토막의 가운데가 든 조각에만 넣는다
    for kind in 'gw':
        for p, k in f[kind]:
            x, y, X, Y = p.bounds
            if x >= a - .01 and X <= c + .01 and y >= b - .01 and Y <= d + .01: o[kind].append((p, k))
    return o


def encode(f, i0, j0, n, G):
    x0, y0 = i0 * T, j0 * T; V, S = [1, i0, j0, n], []; last = [0, 0]; u = lambda v, o: round((v - o) / U)
    def line(C, first=True):
        nonlocal last
        q = [(u(c[0], x0), u(c[1], y0)) for c in C]; V.extend((q[0][0] - last[0], q[0][1] - last[1])); last = q[0]
        for a, b in zip(q, q[1:]): V.extend((b[0] - a[0], b[1] - a[1]))
    zone = lambda x, y: (int((y - y0) // 1000), int((x - x0) // 1000), int((y - y0) // T), int((x - x0) // T))
    H = G.part(i0, j0, n); P = np.pad(H, ((1, 0), (1, 0))); V.extend((H - P[1:, :-1] - P[:-1, 1:] + P[:-1, :-1]).ravel().tolist())
    B = sorted(f['b'], key=lambda e: (*zone(e[0], e[1]), e[0])); V.append(len(B)); last = [0, 0]
    for x, y, p, h, src, low, apt, name in B:
        R = [r.coords[:-1] for r in (p.exterior, *p.interiors) if len(r.coords) > 3]; V.append(src | apt << 2 | (low > 0) << 3 | bool(name) << 4 | (len(R) > 1) << 5); V.append(round(h * 10))
        if low > 0: V.append(round(low * 10))
        if name: S.append(name)
        if len(R) > 1: V.append(len(R))
        for r in R: V.append(len(r)); line(r)
    R = sorted(f['r'], key=lambda e: zone(*e[0].coords[0])); V.append(len(R)); last = [0, 0]
    for L, w, k in R: V.append(round(w * 10) * 4 + k); V.append(len(L.coords)); line(L.coords)
    V.append(len(f['d'])); last = [0, 0]
    for pts, w, k in f['d']: V.append(round(w * 10) * 4 + k); V.append(len(pts)); line(pts); z = [round(p[2] * 10) for p in pts]; V.append(z[0]); V.extend(b - a for a, b in zip(z, z[1:]))
    for kind in 'gw':
        V.append(len(f[kind])); last = [0, 0]
        for p, k in f[kind]:
            R = [r.coords[:-1] for r in (p.exterior, *p.interiors)]; V.append(k); V.append(len(R))
            for r in R: V.append(len(r)); line(r)
    V.append(len(f['t'])); last = [0, 0]
    for p in sorted(f['t'], key=lambda p: zone(*p)): line([p])
    V.append(len(f['p'])); last = [0, 0]
    for x, y, k, name in sorted(f['p'], key=lambda p: zone(p[0], p[1])): V.append(k); line([(x, y)]); S.append(name)
    b = vint(V); return len(b).to_bytes(4, 'little') + b + '\n'.join(S).encode()


def main():
    global WORK
    WORK, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); R = sorted({tuple(int(v) // 2 for v in f[:-4].split('_')) for f in os.listdir(WORK + '/cells')})
    if '--only' in sys.argv: R = [tuple(map(int, a.split(','))) for a in sys.argv[sys.argv.index('--only') + 1:]]
    R.sort(key=lambda r: -sum(os.path.getsize(f'{WORK}/cells/{r[0] * 2 + a}_{r[1] * 2 + b}.pkl') for a in (0, 1) for b in (0, 1) if os.path.exists(f'{WORK}/cells/{r[0] * 2 + a}_{r[1] * 2 + b}.pkl')))
    with Pool(4, maxtasksperchild=4) as p: L = sorted(l for r in p.imap_unordered(root, [(*r, out) for r in R]) for l in r)
    json.dump(L, open(WORK + '/packs.json', 'w')); print('묶음', len(L), 'MB', round(sum(l[3] for l in L) / 1e6, 1), '건물', sum(l[4] for l in L))


if __name__ == '__main__': main()
