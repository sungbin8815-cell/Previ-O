#!/usr/bin/env python3
"""전국 답사 지도의 생김새 층: 지도 묶음(kr/*.bin)마다 짝이 되는 파일(kr/x/*.bin)을 만든다.

쓰는 법: python3 korea_look.py 작업폴더 ../kr [--only 동칸,북칸 ...]     (작업폴더에는 korea_learn.py·korea_trees.py·korea_shops.py의 결과가 있어야 한다)

- 건물은 묶음에 든 차례 그대로 쓰임·층수·지붕 색을 한 줄씩 적는다. 지붕 색과 땅 색은 위성 사진, 층수는 지도에 적힌 것이나 계산한 값이다.
- 가게는 [건물 차례, 자리, 층, 갈래, 이름], 나무는 [조각 안의 자리, 높이], 거리 시설은 [종류, 자리, 글자]다.
- 작업폴더의 .pkl과 .npz는 앞 단계 도구가 만든 것만 읽는다(pickle은 믿는 파일에만 쓴다. 남이 준 파일을 넣지 않는다).
- 파일 = gzip( 정수 바이트 수(4) + 지그재그 가변 길이 정수들 + 나무 바이트들 + 이름들 ). 읽는 쪽은 dapsa/pack.js.
"""
import glob, gzip, json, math, os, pickle, re, sys, time
from collections import Counter, defaultdict
from multiprocessing import Pool
import numpy as np, shapely
from scipy.spatial import cKDTree
from shapely import STRtree
from korea_pack import vint
from make_tiles import FOOT, WIDTH, num

T, ROOT = 250, 80; WORK, OUT = (sys.argv + ['', ''])[1:3]
HOUSE, VILLA, APT, SHOP, OFFICE, PLANT, SCHOOL, CHURCH, HANOK, STAY, PUBLIC, GREEN, SHED, HALL, CANOPY = range(1, 16)
# 학습이 가른 갈래(0~9) → 쓰임
LEARNED = [HOUSE, VILLA, APT, SHOP, OFFICE, PLANT, SCHOOL, CHURCH, GREEN, SHED]
TAG = {k: u for u, g in {HOUSE: 'house detached semidetached_house hut bungalow cabin', VILLA: 'residential terrace dormitory', APT: 'apartments', SHOP: 'commercial retail supermarket kiosk', OFFICE: 'office', PLANT: 'industrial warehouse factory manufacture hangar storage_tank', SCHOOL: 'school kindergarten university college', CHURCH: 'church religious chapel cathedral', HANOK: 'temple shrine monastery pagoda', STAY: 'hotel', PUBLIC: 'hospital government public civic fire_station museum', GREEN: 'greenhouse', SHED: 'shed barn farm_auxiliary cowshed garage garages service toilets guardhouse gatehouse container bunker sty stable', HALL: 'train_station transportation stadium sports_hall sports_centre', CANOPY: 'roof carport'}.items() for k in g.split()}
NAMES = [(SCHOOL, r'학교|초등|유치원|어린이집|대학'), (CHURCH, r'교회|성당|수녀원'), (HANOK, r'(전|각|루|정|당|문|궁|사)$'), (APT, r'아파트|APT|자이|래미안|푸르지오|힐스테이트|롯데캐슬|e편한|더샵|아이파크|센트레빌|휴먼시아|주공'), (STAY, r'호텔|모텔|여관|오피스텔|레지던스'), (VILLA, r'빌라|연립|빌리지|하이츠|주택|맨션'), (PLANT, r'공장|물류|창고'), (PUBLIC, r'경로당|회관|구청|시청|군청|주민센터|행정복지|면사무소|우체국|파출소|지구대|경찰|소방|법원|병원|보건소|도서관|박물관|미술관'), (OFFICE, r'빌딩|타워|센터|사옥|B/?D$|BLDG|Building|Tower')]
# 한옥이 모인 곳: 경도, 위도, 둘레(m)
HANOKS = [(126.9852, 37.5822, 330), (126.9893, 37.5743, 100), (127.1528, 35.8148, 330), (126.9940, 37.5592, 90), (126.9335, 37.6409, 220), (129.2120, 35.8362, 260), (129.2163, 35.8300, 170), (128.5172, 36.5392, 330), (129.2548, 36.0020, 380), (127.3413, 34.9071, 200), (127.0135, 36.7305, 230), (127.1103, 36.4640, 130)]
SPOT = {('highway', 'crossing'): 1, ('highway', 'traffic_signals'): 2, ('highway', 'bus_stop'): 3, ('highway', 'street_lamp'): 4, ('railway', 'subway_entrance'): 5, ('power', 'tower'): 6, ('power', 'pole'): 7, ('power', 'portal'): 6, ('amenity', 'fuel'): 8, ('man_made', 'chimney'): 10, ('man_made', 'tower'): 11, ('man_made', 'mast'): 11, ('man_made', 'lighthouse'): 12, ('man_made', 'water_tower'): 13}
# 땅의 쓰임: 1 운동장 2 농구·배드민턴장 3 테니스장 4 축구장 5 트랙 6 놀이터 7 주차장 8 논밭 9 과수원 10 공사장 11 학교 마당 12 철길 13 콘크리트(부두·방파제) 14 염전 15 수영장 16 태양광 17 공장·상가 마당 18 야구장 19 모래·흙
LAND = {('leisure', 'playground'): 6, ('amenity', 'parking'): 7, ('landuse', 'farmland'): 8, ('landuse', 'orchard'): 9, ('landuse', 'construction'): 10, ('landuse', 'brownfield'): 10, ('landuse', 'quarry'): 19, ('amenity', 'school'): 11, ('landuse', 'railway'): 12, ('man_made', 'pier'): 13, ('man_made', 'breakwater'): 13, ('landuse', 'salt_pond'): 14, ('leisure', 'swimming_pool'): 15, ('amenity', 'fuel'): 13, ('landuse', 'industrial'): 17, ('landuse', 'commercial'): 17, ('landuse', 'retail'): 17, ('amenity', 'bus_station'): 13}
SPORT = {'tennis': 3, 'soccer': 4, 'futsal': 4, 'basketball': 2, 'badminton': 2, 'volleyball': 2, 'multi': 2, 'baseball': 18}
LINE = {('barrier', 'wall'): 1, ('barrier', 'retaining_wall'): 1, ('barrier', 'city_wall'): 2, ('barrier', 'fence'): 3, ('barrier', 'guard_rail'): 3, ('barrier', 'hedge'): 4, ('power', 'line'): 5, ('power', 'minor_line'): 6}
# 지붕 색 표. 앱(look.js)의 ROOFS와 같은 차례
ROOFS = np.array([[int(h[k:k + 2], 16) for k in (1, 3, 5)] for h in '#6a9078 #7a9a86 #587d68 #a4a39c #8b8a85 #c9c9c5 #e6e6e2 #4a78a8 #6f9cc0 #3b5b82 #a6584a #8a5040 #5f6063 #3f4246 #b6a58c #9a8a76 #7f8f8c #b9c4c8 #53705f #8f9e6c'.split()], float)
CLASS = dict(motorway=0, trunk=0, primary=1, secondary=2, tertiary=3, unclassified=4, residential=4, road=4, service=5, living_street=6, pedestrian=6, busway=2)


def cells(i, j):
    p = f'{WORK}/cells/{i}_{j}.pkl'
    if os.path.exists(p):
        with open(p, 'rb') as h:
            while True:
                try: yield from pickle.load(h)
                except EOFError: break


def unpack(path):
    """묶음에서 길만 읽는다: 줄마다 (너비·종류, 점들)과 가운데 자리"""
    z = gzip.decompress(open(path, 'rb').read()); n = int.from_bytes(z[:4], 'little'); b = np.frombuffer(z[4:4 + n], np.uint8); e = np.flatnonzero(b < 128); s = np.concatenate([[0], e[:-1] + 1]); L = e - s + 1; v = np.zeros(len(e), np.uint64)
    for k in range(int(L.max())): m = L > k; v[m] |= (b[s[m] + k] & np.uint8(127)).astype(np.uint64) << np.uint64(7 * k)
    a = v.astype(np.int64); V = np.where(a & 1, -((a + 1) >> 1), a >> 1); F = V.tolist(); m = F[3]; p = 4 + (m * 5 + 3) ** 2; nb = F[p]; p += 1
    for _ in range(nb):
        f = F[p]; p += 2; r = 1
        if f & 8: p += 1
        if f & 32: r = F[p]; p += 1
        for _ in range(r): p += 1 + 2 * F[p]
    nr = F[p]; p += 1; x = y = 0; R = []
    for _ in range(nr): k, c = F[p], F[p + 1]; p += 2; a = V[p:p + 2 * c].reshape(c, 2).copy(); p += 2 * c; a[0] += (x, y); x, y = int(a[0, 0]), int(a[0, 1]); R.append((k, a.cumsum(0) * .2 + (F[1] * T, F[2] * T)))
    return F[1], F[2], m, nb, R


def rgb(v): r = (v / 255.) ** 2 * .4; return 255 * np.clip(r * 1.25, 0, 1) ** (1 / 2.2)      # 위성 값 → 화면 색


COL = dict(white=6, mintcream=6, lightgrey=5, grey=3, gray=3, black=13, green=0, brown=11, red=10, blue=7, skyblue=8, beige=14)
def nearest(c): return int(np.argmin(((ROOFS - c) ** 2).sum(1)))
def colour(t):
    t = (t or '').strip().lower()
    if re.fullmatch('#[0-9a-f]{6}', t): return [int(t[k:k + 2], 16) for k in (1, 3, 5)]
    return ROOFS[COL[t]].astype(int).tolist() if t in COL else None


def thin(x, y, h):
    """가까이 붙은 나무는 큰 것만 남긴다"""
    if len(x) < 2: return np.ones(len(x), bool)
    dead = np.zeros(len(x), bool); P = cKDTree(np.stack([x, y], 1)).query_pairs(6, output_type='ndarray')
    if len(P):
        a, b = P.T; hi = np.where((h[a] > h[b]) | ((h[a] == h[b]) & (a < b)), a, b); lo = a + b - hi; d = np.hypot(x[a] - x[b], y[a] - y[b]); dead[lo[d < np.clip(.42 * h[hi], 3.5, 6)]] = True
    return ~dead


def one(r):
    ri, rj = r; f = f'{WORK}/feat/{ri}_{rj}.pkl'; D = pickle.load(open(f, 'rb')); N = len(D['h']); X0, Y0 = ri * ROOT * T, rj * ROOT * T; size = ROOT * T; M = D['M']; c = {k: i for i, k in enumerate(D['cols'])}; area = M[:, c['area']] if N else np.zeros(0); xy = D['xy']
    fl = np.maximum(1, np.load(f'{WORK}/pred/{ri}_{rj}.npy')); pr = np.load(f'{WORK}/use/{ri}_{rj}.npy'); tags = D['tags']; base = [pickle.load(open(f'{WORK}/base/{a}_{b}_{n}.pkl', 'rb')) for a, b, n in D['packs']]; names = [n for d in base for n in d[1]]
    C = np.concatenate([d[2] for d in base]) / 5; off = np.concatenate([[0], np.cumsum(np.concatenate([np.diff(d[3]) for d in base]))]).astype(int); P = shapely.polygons([shapely.linearrings(C[off[i]:off[i + 1]]) if off[i + 1] - off[i] > 2 else shapely.linearrings([(0, 0), (0, 1), (1, 1)]) for i in range(N)]); bt = STRtree(P)
    E = defaultdict(list); near = defaultdict(list)
    for a in range(-1, 3):
        for b in range(-1, 3):
            inn = 0 <= a < 2 and 0 <= b < 2
            for e in cells(ri * 2 + a, rj * 2 + b): (E if inn else near)[e[0]].append(e) if inn or e[0] in 'lu' else None
    # ── 쓰임 ──
    use = np.array(LEARNED)[pr.argmax(1)] if N else np.zeros(0, int); fl = fl.copy(); V = M[:, c['V']]; W = M[:, c['W']]; known = np.zeros(N, bool)
    use[(use == HOUSE) & (fl > 2.6)] = VILLA; use[(use == VILLA) & (fl < 2.5) & (area < 170)] = HOUSE
    for i, t in enumerate(tags):
        if t and (k := TAG.get(t.get('building', t.get('building:part', '')))): use[i] = k; known[i] = True
    polys = [(e[1], e[2]) for e in E['u'] + near['u']]; poly = lambda a: shapely.Polygon(np.asarray(a)); inside = lambda key, val: [poly(R[0]) for t, R in polys if t.get(key) in val and len(R[0]) > 3]
    for key, val, u in (('amenity', ('school', 'kindergarten'), SCHOOL), ('amenity', ('hospital',), PUBLIC), ('landuse', ('greenhouse_horticulture',), GREEN)):
        G = inside(key, val)
        if G and N: a, b = STRtree(G).query(shapely.points(xy), 'within'); use[a[(area[a] > 180) & (use[a] != SHED) & (use[a] != CANOPY)]] = u
    for i, n in enumerate(names):
        if not n: continue
        for u, w in NAMES:
            if re.search(w, n):
                if u == HANOK and not (fl[i] < 2.6 and area[i] < 900 and V[i] > 4 and len(n) < 9 and not re.search('빌|상가|식당|정문|후문|관$', n)): continue
                if u == APT and (area[i] < 180 or fl[i] < 4.5): u = VILLA
                if u == OFFICE and fl[i] < 5.5: u = SHOP
                if u in (SCHOOL, PUBLIC) and area[i] < 60: break
                if u == VILLA and use[i] == APT: break
                use[i] = u; break
    lo, la = np.array(HANOKS)[:, 0], np.array(HANOKS)[:, 1]; from pyproj import Transformer; hx, hy = Transformer.from_crs(4326, 5179, always_xy=True).transform(lo, la)
    for x, y, d in zip(hx, hy, np.array(HANOKS)[:, 2]): m = (np.hypot(xy[:, 0] - x, xy[:, 1] - y) < d) & (area < 420) & (D['src'] == 0) & ((use == HOUSE) | (use == VILLA) | (use == SHOP) | (use == SHED) & (area > 30)); use[m] = HANOK; fl[m] = 1
    for e in E['s']:                                        # 점으로 찍힌 교회·절·관공서
        t = e[1]; a = t.get('amenity'); u = {'place_of_worship': HANOK if t.get('religion') == 'buddhist' else CHURCH, 'townhall': PUBLIC, 'police': PUBLIC, 'fire_station': PUBLIC, 'hospital': PUBLIC, 'school': SCHOOL, 'kindergarten': SCHOOL}.get(a)
        if u and N:
            for i in bt.query(shapely.points(e[2][0][0]), 'within'):
                if not known[i] and area[i] > 80: use[i] = u
    use[(use == APT) & (fl < 4.5) & ~known] = VILLA; use[(use == SHOP) & (fl > 9.5)] = OFFICE; use[(use == GREEN) & (fl > 1.9)] = SHED; fl[(use == GREEN) | (use == CANOPY)] = 1; use[(use == CHURCH) & (area < 50)] = SHED
    m = (use == SHED) & (D['src'] == 0); fl[m] = np.minimum(fl[m], 1.4); m = (use == HANOK) & (D['src'] == 0); fl[m] = 1; m = (use == PLANT) & (D['src'] == 0); fl[m] = np.minimum(fl[m], 4.4)
    # ── 가게: 건물에 잇고, 적힌 층보다 건물이 낮으면 올린다 ──
    Z = np.load(f'{WORK}/shops.npz', allow_pickle=True); q = Z['xy']; m = (q[:, 0] >= X0) & (q[:, 0] < X0 + size) & (q[:, 1] >= Y0) & (q[:, 1] < Y0 + size); si = np.flatnonzero(m); sxy = q[si]; link = np.full(len(si), -1)
    if len(si) and N:
        ok = use != GREEN; L = np.flatnonzero(ok); t2 = STRtree(P[L]); a, b = t2.query_nearest(shapely.points(sxy), max_distance=14, all_matches=False); link[a] = L[b]
    sf, sk, sn, sb, sc = Z['floor'][si], Z['kind'][si], Z['name'][si], Z['brand'][si], Z['conf'][si]; m = (link >= 0) & (sf > 0) & (sf < 60)
    if m.any(): top = np.zeros(N); np.maximum.at(top, link[m], sf[m]); up = (D['src'] == 0) & (top > np.round(fl)) & (top < np.maximum(12, fl * 2.2)); fl[up] = top[up]
    cnt = np.bincount(link[link >= 0], minlength=N); m = (cnt >= 3) & ((use == HOUSE) | (use == SHED) & (area > 90)); use[m] = SHOP; floors = np.clip(np.round(fl), 1, 123).astype(int)
    # ── 지붕 색: 위성 사진 한 점(10m)에 지붕이 꽉 차는 큰 건물은 그 색, 작은 건물은 동네 색에서 고른다 ──
    s = np.stack([M[:, c['s' + k]] for k in 'RGB'], 1); px = rgb(s); nd = ((v := (M[:, c['sN']] / 255.) ** 2 * .4) - (w := (s[:, 0] / 255.) ** 2 * .4)) / np.maximum(v + w, 1e-3); big = (V > 13) & (area > 260); roof = np.zeros(N, int)
    if big.any(): roof[big] = np.argmin(((px[big][:, None] - ROOFS[None]) ** 2).sum(2), 1) + 1
    lin = (s / 255.) ** 2 * .4; sm = lin.sum(1) + 1e-4; g, b_, r_ = (lin[:, 1] * 2 - lin[:, 0] - lin[:, 2]) / sm, (lin[:, 2] * 2 - lin[:, 0] - lin[:, 1]) / sm, (lin[:, 0] * 2 - lin[:, 1] - lin[:, 2]) / sm; h = (np.abs(np.round(xy[:, 0] * 10) * 7919 + np.round(xy[:, 1] * 10) * 104729) % 9973) / 9973
    small = ~big & (V > 6) & (nd < .32) & (area > 60); clear = lambda a, t: small & (a > t + (h - .5) * .05); roof[clear(g, .035)] = 1 + (h[clear(g, .035)] * 3).astype(int); roof[clear(b_, .07)] = 8 + (h[clear(b_, .07)] * 3).astype(int); roof[clear(r_, .17)] = 11 + (h[clear(r_, .17)] * 2).astype(int); roof[(use == GREEN) | (use == HANOK)] = 0
    # ── 아파트: 단지 이름과 단지마다의 색 ──
    apt = np.flatnonzero((use == APT) & (floors >= 5)); pal = np.zeros(N, int); estate = {}
    if len(apt):
        G = [(t['name'], poly(R[0])) for t, R in polys if t.get('landuse') == 'residential' and t.get('name') and len(R[0]) > 3]
        if G: a, b = STRtree([p for _, p in G]).query(shapely.points(xy[apt]), 'within'); estate = {int(apt[i]): G[j][0] for i, j in zip(a, b)}
        root = list(range(len(apt)))
        def find(a):
            while root[a] != a: root[a] = root[root[a]]; a = root[a]
            return a
        nm = [estate.get(int(i), '') for i in apt]
        for a, b in cKDTree(xy[apt]).query_pairs(75, output_type='ndarray').tolist():
            if nm[a] == nm[b] and abs(floors[apt[a]] - floors[apt[b]]) < 14: root[find(a)] = find(b)
        pal[apt] = [1 + (find(a) * 2654435761 >> 7) % 15 for a in range(len(apt))]
    # ── 나무: 건물 위, 큰길 한가운데, 숲 안의 것은 뺀다 ──
    tx, ty, th = [], [], []; forest = np.zeros((ROOT, ROOT), int)
    for a in range(4):
        for b in range(4):
            p = f'{WORK}/tree/{ri * 4 + a}_{rj * 4 + b}.npz'
            if os.path.exists(p): z = np.load(p); tx.append(z['x'] + X0 + a * 5000); ty.append(z['y'] + Y0 + b * 5000); th.append(z['h']); forest[b * 20:b * 20 + 20, a * 20:a * 20 + 20] = np.where(z['cov'] > 90, z['mean'], 0)
    tx, ty, th = (np.concatenate(v) if v else np.zeros(0) for v in (tx, ty, th)); roads = [(e[1], e[2][0]) for e in E['l'] + near['l'] if e[1].get('highway', '').replace('_link', '') in WIDTH and e[1].get('tunnel', 'no') == 'no']; rg = [shapely.linestrings(a) for _, a in roads]; rw = np.array([max(WIDTH[t['highway'].replace('_link', '')], num(t.get('lanes')) * 3.2) for t, _ in roads]); rt = STRtree(rg)
    if len(tx):
        k = thin(tx, ty, th.astype(float)); tx, ty, th = tx[k], ty[k], th[k]; pt = shapely.points(tx, ty); bad = np.zeros(len(tx), bool)
        if N: bad[bt.query(pt, 'within')[0]] = True
        G = [poly(e[2][0]) for e in E['g'] + near['g'] if (e[1].get('natural') == 'wood' or e[1].get('landuse') == 'forest') and len(e[2][0]) > 3]
        if G: bad[STRtree(G).query(pt, 'within')[0]] = True
        wide = np.flatnonzero(rw >= 9)
        if len(wide): t3 = STRtree([rg[i] for i in wide]); (a, b), d = t3.query_nearest(pt, max_distance=14, return_distance=True, all_matches=False); bad[a[d < rw[wide[b]] / 2 - 1.2]] = True
        bad |= th < 3; k = ~bad; tx, ty, th = tx[k], ty[k], th[k]
        # 조각마다 큰 나무부터: 건물이 있는 조각(과 그 이웃)은 110그루, 없는 조각은 20그루까지
        home = np.zeros((ROOT + 2, ROOT + 2), bool)
        if N: cx, cy = (np.clip(((xy[:, i] - o) // T).astype(int), 0, ROOT - 1) + 1 for i, o in ((0, X0), (1, Y0))); [home.__setitem__((cx + i, cy + j), True) for i in (-1, 0, 1) for j in (-1, 0, 1)]
        cx, cy = ((tx - X0) // T).astype(int).clip(0, ROOT - 1), ((ty - Y0) // T).astype(int).clip(0, ROOT - 1); cell = cx * ROOT + cy; od = np.lexsort((-th.astype(int), cell)); c = cell[od]; rank = np.arange(len(c)) - np.searchsorted(c, c); k = od[rank < np.where(home[cx[od] + 1, cy[od] + 1], 110, 20)]; tx, ty, th = tx[k], ty[k], th[k]
    # ── 거리 시설, 땅 쓰임, 담장·송전선 ──
    spots = []; seen = set()
    for e in E['s']:
        t = e[1]; k = next((v for (a, b), v in SPOT.items() if t.get(a) == b), 0); x, y = e[2][0][0]
        if k and (k, round(x), round(y)) not in seen: seen.add((k, round(x), round(y))); spots.append((k, x, y, (t.get('name', '') if k in (3, 8) else t.get('ref', '') if k == 5 else '').replace('\n', ' ')[:24]))
    land = []
    for t, R in [(e[1], e[2]) for e in E['u']]:
        k = SPORT.get((t.get('sport') or '').split(';')[0], 1) if t.get('leisure') == 'pitch' else 5 if t.get('leisure') == 'track' else 16 if t.get('power') == 'plant' and 'solar' in str(t) else next((v for (a, b), v in LAND.items() if t.get(a) == b), 0)
        if k and len(R[0]) > 3: land.append((k, R))
    lines = [(next(v for (a, b), v in LINE.items() if e[1].get(a) == b), e[2][0]) for e in E['v'] if any(e[1].get(a) == b for a, b in LINE) and len(e[2][0]) > 1]
    # ── 묶음마다 적는다 ──
    total = 0; stat = Counter()
    for (i0, j0, n), at, d in zip(D['packs'], D['at'], base):
        x0, y0, sz = i0 * T, j0 * T, n * T; nb = len(d[0]); S = []; _, _, _, nb2, R = unpack(f'{OUT}/{i0}_{j0}_{n}.bin'); assert nb == nb2, (i0, j0, n, nb, nb2); k = slice(at, at + nb); inn = lambda x, y: x0 <= x < x0 + sz and y0 <= y < y0 + sz
        Q = [2, nb, *use[k].tolist(), *floors[k].tolist(), *roof[k].tolist(), *pal[k].tolist()]; u = lambda v, o: round((v - o) * 2); last = [0, 0]
        ex = [(i - at, colour(tags[i].get('building:colour')), colour(tags[i].get('roof:colour')), {'gabled': 1, 'hipped': 2, 'half-hipped': 2, 'pyramidal': 2, 'round': 3, 'dome': 3, 'skillion': 4, 'flat': 5}.get(tags[i].get('roof:shape'), 0)) for i in range(at, at + nb) if tags[i] and ('building:colour' in tags[i] or 'roof:colour' in tags[i] or 'roof:shape' in tags[i])]; ex = [e for e in ex if any(e[1:])]
        Q.append(len(ex)); p = 0
        for i, a, b, s_ in ex: Q += [i - p, s_ + 8 * bool(a) + 16 * bool(b), *(a or ()), *(b or ())]; p = i
        es = sorted((i - at, v) for i, v in estate.items() if at <= i < at + nb); Q.append(len(es)); p = 0; book = {}
        for i, v in es: Q += [i - p, book.setdefault(v, len(book))]; p = i
        S.append('\t'.join(book))
        m = np.flatnonzero((link >= at) & (link < at + nb)); by = defaultdict(list)
        for a in m.tolist(): by[int(link[a])].append(a)
        L = []                                              # 건물마다 많아야 24곳: 층이 적힌 것, 믿을 만한 것부터
        for i in sorted(by): L += [(i - at, a) for a in sorted(by[i], key=lambda a: -(sc[a] + .6 * (sf[a] != 0) + .3 * sb[a]))[:24]]
        Q.append(len(L)); p = 0
        for i, a in L: o = C[off[i + at]]; Q += [i - p, round(sxy[a, 0] - o[0]), round(sxy[a, 1] - o[1]), int(sf[a]), int(sk[a]) * 2 + int(sb[a])]; p = i; S.append(re.sub(r'\s+', ' ', sn[a]).strip()[:28])
        G = sorted((e for e in spots if inn(e[1], e[2])), key=lambda e: ((e[2] - y0) // 1000, (e[1] - x0) // 1000, e[1])); Q.append(len(G)); last = [0, 0]
        for a, x, y, t in G: X, Y = u(x, x0), u(y, y0); Q += [a * 2 + bool(t), X - last[0], Y - last[1]]; last = [X, Y]; t and S.append(t)
        G = []
        for a, q_ in land:
            b = q_[0].min(0); e = q_[0].max(0)
            if e[0] < x0 or b[0] > x0 + sz or e[1] < y0 or b[1] > y0 + sz: continue
            g_ = shapely.Polygon(q_[0], [h_ for h_ in q_[1:] if len(h_) > 3]); g_ = g_ if g_.is_valid else g_.buffer(0); g_ = g_.intersection(shapely.box(x0, y0, x0 + sz, y0 + sz)) if b[0] < x0 or e[0] > x0 + sz or b[1] < y0 or e[1] > y0 + sz else g_; g_ = g_.simplify(.8)
            G += [(a, v_) for v_ in shapely.get_parts(g_) if v_.geom_type == 'Polygon' and v_.area > 20]
        Q.append(len(G)); last = [0, 0]
        def line(A):
            nonlocal last
            A = [(u(x, x0), u(y, y0)) for x, y in A]; Q.append(len(A)); px_, py_ = last
            for x, y in A: Q.extend((x - px_, y - py_)); px_, py_ = x, y
            last = list(A[0])
        for a, g_ in G:
            H = [g_.exterior, *g_.interiors]; Q += [a, len(H)]
            for h_ in H: line(list(h_.coords)[:-1])
        G = [(a, v_) for a, v_ in lines if inn(*v_[0])]; Q.append(len(G)); last = [0, 0]
        for a, v_ in G: Q.append(a); line(v_)
        # 길: 일방통행 1, 갈래 ×2(0~7), 주차장 통로 16, 차로 ×32
        fg = []
        if R:
            mid = np.array([(a[(len(a) - 1) // 2] + a[len(a) // 2]) / 2 if len(a) > 2 else a.mean(0) for _, a in R]); (a, b), dd = rt.query_nearest(shapely.points(mid), max_distance=2.5, return_distance=True, all_matches=False) if len(rg) else ((np.zeros(0, int),) * 2, 0); hit = dict(zip(a.tolist(), b.tolist()))
            for i, (kk, _) in enumerate(R):
                if kk & 3 or i not in hit: fg.append(0); continue
                t = roads[hit[i]][0]; fg.append((t.get('oneway') in ('yes', '-1', '1')) | CLASS.get(t['highway'].replace('_link', ''), 7) << 1 | (t.get('service') in ('parking_aisle', 'driveway')) << 4 | min(7, int(num(t.get('lanes')))) << 5)
        Q.append(len(fg)); Q += fg; Q += forest[(j0 - rj * ROOT):(j0 - rj * ROOT) + n, (i0 - ri * ROOT):(i0 - ri * ROOT) + n].ravel().tolist()
        # 나무: 조각마다 수, 그다음 바이트 셋(동쪽으로 는 만큼, 북쪽 m, 높이 m)
        m = (tx >= x0) & (tx < x0 + sz) & (ty >= y0) & (ty < y0 + sz); X, Y, H = tx[m] - x0, ty[m] - y0, th[m]; cx, cy = (X // T).astype(int), (Y // T).astype(int); cell = cy * n + cx; X, Y = np.minimum(249, X - cx * T).astype(int), np.minimum(249, Y - cy * T).astype(int); od = np.lexsort((-H.astype(int), cell)); cell, X, Y, H = cell[od], X[od], Y[od], H[od]; st = np.searchsorted(cell, np.arange(n * n)); rank = np.arange(len(cell)) - st[cell] if len(cell) else np.zeros(0, int); k_ = rank < 70; cell, X, Y, H = cell[k_], X[k_], Y[k_], H[k_]; od = np.lexsort((X, cell)); cell, X, Y, H = cell[od], X[od], Y[od], H[od]; dx = np.diff(X, prepend=0); dx[np.flatnonzero(np.diff(cell, prepend=-1))] = X[np.flatnonzero(np.diff(cell, prepend=-1))]
        Q += np.bincount(cell, minlength=n * n).tolist(); tr = np.concatenate([dx, Y, H]).astype(np.uint8).tobytes(); b = vint(Q); z = gzip.compress(len(b).to_bytes(4, 'little') + b + tr + '\n'.join(S).encode(), 9); open(f'{OUT}/x/{i0}_{j0}_{n}.bin', 'wb').write(z); total += len(z); stat.update(나무=len(X), 가게=len(L), 시설=sum(1 for e in spots if inn(e[1], e[2])), 땅=len(G))
    return r, N, total, stat, Counter(use.tolist()), Counter(roof.tolist())


def main():
    os.makedirs(OUT + '/x', exist_ok=True); R = sorted({tuple(map(int, os.path.basename(f)[:-4].split('_'))) for f in glob.glob(WORK + '/feat/*.pkl')}); t0 = time.time(); n = b = 0; S, U, C = Counter(), Counter(), Counter()
    if '--only' in sys.argv: R = [tuple(map(int, a.split(','))) for a in sys.argv[sys.argv.index('--only') + 1:]]
    R.sort(key=lambda r: -os.path.getsize(f'{WORK}/feat/{r[0]}_{r[1]}.pkl'))
    with Pool(4, maxtasksperchild=6) as p:
        for q, (r, k, z, s, u, c) in enumerate(p.imap_unordered(one, R)):
            n += k; b += z; S += s; U += u; C += c
            if q % 20 == 0 or len(R) < 9: print(q + 1, len(R), n, f'{b / 1e6:.1f}MB', dict(S), round(time.time() - t0), flush=True)
    print('끝', n, f'{b / 1e6:.1f}MB', dict(S), sorted(U.items()), sorted(C.items()), round(time.time() - t0))


if __name__ == '__main__': main()
