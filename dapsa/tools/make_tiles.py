#!/usr/bin/env python3
"""답사 지도 조각을 만든다: OpenStreetMap 파일(.osm.pbf) + 공개 땅 높이 → 250m 조각(JSON).

처음 시험판에서 쓰던 도구다. 지금 앱은 korea_pack.py가 만든 전국 묶음을 쓰고, 높이와 길 너비 규칙은 이 파일의 것을 빌려 쓴다.

준비:   pip install osmium shapely pyproj numpy pillow
쓰는 법: python3 make_tiles.py south-korea-latest.osm.pbf ../tiles/seongsu --box 127.034 37.5345 127.068 37.5555 --name 성수동

좌표는 전국이 이어지는 한 벌(EPSG:5179, 1 = 1m)이다. 조각 이름은 floor(동/250)_floor(북/250)이라 구역을 넓혀도 그대로 이어 붙는다.
조각 안의 수는 모두 10cm 단위 정수이고, 조각의 남서쪽 모서리가 0,0이다(x = 동, y = 북).
"""
import argparse, io, json, math, os, random, re, urllib.request
import numpy as np, osmium
from PIL import Image
from pyproj import Transformer
from shapely import STRtree
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union

T, C = 250, 10                      # 조각 한 변, 땅 높이 간격(m)
RAIL_H, LAYER_H = 9.0, 6.0          # 지도에 없는 값이라 정한 어림: 고가 철길 높이, 고가도로 한 층
KEYS = ['building', 'building:part', 'highway', 'railway', 'natural', 'leisure', 'landuse', 'amenity', 'shop', 'tourism']
AREA = ['building', 'building:part', 'natural', 'leisure', 'landuse']
WIDTH = dict(motorway=15, trunk=14, primary=13, secondary=12, tertiary=9, residential=6.5, unclassified=6, living_street=5, service=4,
             pedestrian=6, footway=2.2, path=1.6, cycleway=2.5, steps=2, track=3)
FOOT = {'pedestrian', 'footway', 'path', 'cycleway', 'steps', 'track'}


def read(pbf, W, S, E, N):
    """구역에 걸친 요소만 뽑는다"""
    inside = lambda p: W <= p[0] <= E and S <= p[1] <= N
    pts = lambda r: [(n.lon, n.lat) for n in r if n.location.valid()]
    out = []
    F = osmium.filter.KeyFilter
    for o in osmium.FileProcessor(pbf).with_areas(F(*AREA)).with_filter(F(*KEYS)):
        t = o.tags
        if o.is_node():
            p = (o.location.lon, o.location.lat)
            if inside(p) and ('name' in t or t.get('natural') == 'tree'): out.append(dict(k='n', t=dict(t), p=p))
        elif o.is_way():
            if 'highway' in t or 'railway' in t:
                g = pts(o.nodes)
                if any(map(inside, g)): out.append(dict(k='w', t=dict(t), g=g, n=[n.ref for n in o.nodes if n.location.valid()]))
        elif o.is_area():
            for r in o.outer_rings():
                g = pts(r)
                if not g: continue
                xs, ys = zip(*g)
                if max(xs) >= W and min(xs) <= E and max(ys) >= S and min(ys) <= N: out.append(dict(k='a', t=dict(t), o=g, i=[pts(q) for q in o.inner_rings(r)]))
    return out


class Ground:
    """공개 땅 높이(Terrain Tiles)를 10m 간격으로 읽고, 건물 때문에 울퉁불퉁한 값을 고른다"""
    def __init__(s, x0, y0, x1, y1, inv, cache):
        s.x0, s.y0 = x0, y0
        X, Y = np.meshgrid(np.arange(x0, x1 + 1, C, float), np.arange(y0, y1 + 1, C, float))
        lon, lat = inv.transform(X, Y); z = 14; n = 256 * 2 ** z
        u = (lon + 180) / 360 * n - .5; v = (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2 * n - .5
        a, b, c, d = int(u.min()) // 256, int(v.min()) // 256, int(u.max() + 1) // 256, int(v.max() + 1) // 256
        M = np.zeros(((d - b + 1) * 256, (c - a + 1) * 256))
        for i in range(a, c + 1):
            for j in range(b, d + 1):
                f = os.path.join(cache, f'{z}_{i}_{j}.png')
                if not os.path.exists(f):
                    q = urllib.request.Request(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{i}/{j}.png', headers={'User-Agent': 'scout-tiles/1.0'})
                    data = urllib.request.urlopen(q, timeout=60).read(); open(f, 'wb').write(data)
                im = np.asarray(Image.open(f).convert('RGB'), float)
                M[(j - b) * 256:(j - b + 1) * 256, (i - a) * 256:(i - a + 1) * 256] = im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768
        u -= a * 256; v -= b * 256; i, j = np.floor(u).astype(int), np.floor(v).astype(int); fu, fv = u - i, v - j
        H = (M[j, i] * (1 - fu) + M[j, i + 1] * fu) * (1 - fv) + (M[j + 1, i] * (1 - fu) + M[j + 1, i + 1] * fu) * fv
        for _ in range(8):
            P = np.pad(H, 1, 'edge'); H = sum(P[1 + p:P.shape[0] - 1 + p, 1 + q:P.shape[1] - 1 + q] for p in (-1, 0, 1) for q in (-1, 0, 1)) / 9
        s.H = H

    def at(s, x, y):
        u = min(max((x - s.x0) / C, 0), s.H.shape[1] - 1.001); v = min(max((y - s.y0) / C, 0), s.H.shape[0] - 1.001)
        i, j = int(u), int(v); a, b = u - i, v - j; H = s.H
        return float((H[j, i] * (1 - a) + H[j, i + 1] * a) * (1 - b) + (H[j + 1, i] * (1 - a) + H[j + 1, i + 1] * a) * b)


def num(v):
    m = re.match(r'\s*(\d+(\.\d+)?)', v or ''); return float(m[1]) if m else 0


def height(t, area, part=False):
    """높이(m)와 근거: 2 = 높이가 적힘, 1 = 층수가 적힘, 0 = 크기로 짐작"""
    kind = t.get('building:part' if part else 'building'); apt = kind == 'apartments'
    h = num(t.get('height'))
    if h: return h, 2
    n = num(t.get('building:levels'))
    if n: return n * (2.9 if apt else 3.6) + 1, 1
    if apt and area > 260: return 45, 0
    return 3.3 * (1 if area < 50 else 2 if area < 110 else 3 if area < 300 else 4), 0


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('pbf'); ap.add_argument('out'); ap.add_argument('--box', nargs=4, type=float, required=True, metavar=('서', '남', '동', '북'))
    ap.add_argument('--name', required=True); ap.add_argument('--cache', default='.cache'); a = ap.parse_args(); os.makedirs(a.cache, exist_ok=True); os.makedirs(a.out, exist_ok=True)
    fw, inv = Transformer.from_crs(4326, 5179, always_xy=True), Transformer.from_crs(5179, 4326, always_xy=True)
    W, S, E, N = a.box; cx, cy = zip(*[fw.transform(*p) for p in ((W, S), (E, S), (W, N), (E, N))])
    i0, j0, i1, j1 = int(min(cx) // T), int(min(cy) // T), int(max(cx) // T), int(max(cy) // T)     # 양 끝을 포함하는 조각 번호
    B = (i0 * T, j0 * T, (i1 + 1) * T, (j1 + 1) * T); lo, la = zip(*[inv.transform(x, y) for x in (B[0], B[2]) for y in (B[1], B[3])])
    raw = os.path.join(a.cache, f'raw_{i0}_{j0}_{i1}_{j1}.json')
    if not os.path.exists(raw): json.dump(read(a.pbf, min(lo) - .003, min(la) - .003, max(lo) + .003, max(la) + .003), open(raw, 'w'))
    R = json.load(open(raw)); print('뽑은 요소', len(R))
    P = lambda g: list(zip(*fw.transform(*zip(*g)))); G = Ground(B[0] - 300, B[1] - 300, B[2] + 300, B[3] + 300, inv, a.cache); whole = box(*B)
    tiles = {(i, j): dict(h=[], b=[], r=[], g=[], w=[], d=[], t=[]) for i in range(i0, i1 + 1) for j in range(j0, j1 + 1)}
    dm = lambda v: round(v * 10)

    for (i, j), q in tiles.items(): q['h'] = [dm(G.at(i * T + x * C, j * T + y * C)) for y in range(T // C + 1) for x in range(T // C + 1)]

    def spread(shape, put):          # 조각마다 잘라 넣음
        x0, y0, x1, y1 = shape.bounds
        for i in range(max(i0, int(x0 // T)), min(i1, int(x1 // T)) + 1):
            for j in range(max(j0, int(y0 // T)), min(j1, int(y1 // T)) + 1):
                c = shape.intersection(box(i * T, j * T, (i + 1) * T, (j + 1) * T))
                for g in getattr(c, 'geoms', [c]):
                    if not g.is_empty: put(tiles[i, j], g, i * T, j * T)
    flat = lambda pts, ox, oy: [v for x, y in pts for v in (dm(x - ox), dm(y - oy))]

    # 건물: 가운데가 든 조각에 통째로. 부분(building:part)이 거의 다 덮으면 바깥 윤곽 대신 부분을 쓴다
    def poly(e):
        p = Polygon(P(e['o']), [P(h) for h in e['i'] if len(h) > 3]); p = p if p.is_valid else p.buffer(0); return max(p.geoms, key=lambda g: g.area) if p.geom_type == 'MultiPolygon' else p
    RAILS = [LineString(P(e['g'])) for e in R if e['k'] == 'w' and len(e['g']) > 1 and e['t'].get('railway') in ('subway', 'rail', 'light_rail') and e['t'].get('bridge', 'no') != 'no']; rails = STRtree(RAILS)
    parts = [(poly(e), e['t']) for e in R if e['k'] == 'a' and e['t'].get('building:part', 'no') != 'no' and 'building' not in e['t']]
    parts = [(p, t) for p, t in parts if not p.is_empty]; tree = STRtree([p for p, _ in parts]); use = set(); n = known = 0; places = []; BUILT = []
    def add(p, t, part=False):
        nonlocal n, known
        c = p.centroid; k = (int(c.x // T), int(c.y // T))
        if k not in tiles or p.area < 4: return
        p = p.simplify(.15); h, src = height(t, p.area, part); low = num(t.get('min_height')) or num(t.get('building:min_level')) * 3.3
        if t.get('building', t.get('building:part')) in ('roof', 'carport'): low = max(low, h - .6)
        if low >= h: low = 0
        if not low and any(RAILS[i].intersection(p).length > 40 for i in rails.query(p)): low = RAIL_H - 3; h = max(h, RAIL_H + 7)      # 고가 철길을 품은 역 건물은 길 위에 떠 있다
        ox, oy = k[0] * T, k[1] * T; kind = 1 if t.get('building') == 'apartments' else 0
        tiles[k]['b'].append([dm(h), src, dm(low), kind, t.get('name', ''), [flat(r.coords[:-1], ox, oy) for r in (p.exterior, *p.interiors)]]); n += 1; known += src > 0; BUILT.append(p)
        if t.get('name') and not part: places.append([t['name'], '건물', round(c.x), round(c.y)])
    for e in R:
        t = e['t']
        if e['k'] != 'a' or t.get('building', 'no') == 'no' or t.get('location') == 'underground': continue
        p = poly(e)
        if p.is_empty: continue
        mine = [i for i in tree.query(p) if parts[i][0].representative_point().within(p)]
        if mine and unary_union([parts[i][0] for i in mine]).area > .7 * p.area: use |= set(mine); (t.get('name') and places.append([t['name'], '건물', round(p.centroid.x), round(p.centroid.y)]))
        else: add(p, t)
    for i in use: add(*parts[i], True)

    # 풀밭과 물, 숲의 나무(숲 표시가 있는 곳에 흩어 심은 것이라 한 그루 한 그루의 자리는 실제와 다르다)
    rnd = random.Random(7); near = STRtree(BUILT); woods = []
    for e in R:
        if e['k'] != 'a': continue
        t = e['t']; nat, lei, use_ = t.get('natural'), t.get('leisure'), t.get('landuse')
        kind = 'w' if nat == 'water' else 'g' if nat in ('wood', 'grassland', 'scrub') or lei in ('park', 'garden', 'pitch') or use_ in ('grass', 'forest') else None
        if not kind: continue
        p = poly(e).intersection(whole)
        if p.is_empty: continue
        p = p.simplify(.4); spread(p, lambda q, g, ox, oy, k=kind: g.geom_type == 'Polygon' and q[k].append([flat(r.coords[:-1], ox, oy) for r in (g.exterior, *g.interiors)]))
        if nat == 'wood' or use_ == 'forest': woods.append(p)
    if woods:
        from shapely.geometry import Point
        U = unary_union(woods); x0, y0, x1, y1 = U.bounds; U_ = U.buffer(-1.5)
        from shapely.prepared import prep
        ok = prep(U_)
        for x in np.arange(x0, x1, 9):
            for y in np.arange(y0, y1, 9):
                q = Point(x + rnd.uniform(-3, 3), y + rnd.uniform(-3, 3)); k = (int(q.x // T), int(q.y // T))
                if k in tiles and ok.contains(q) and not any(BUILT[i].distance(q) < 2 for i in near.query(q.buffer(2))): tiles[k]['t'].append([dm(q.x - k[0] * T), dm(q.y - k[1] * T), dm(rnd.uniform(6, 11))])

    # 길. 다리와 고가는 따로 높이를 계산해 상판으로 만든다
    ways = [e for e in R if e['k'] == 'w']; LIVE = ('rail', 'subway', 'light_rail'); up = {}; ground = set(); lines = {}
    def bridge(t): return t.get('bridge', 'no') != 'no' and num(t.get('layer', '1')) >= 1
    def okay(t): return t.get('tunnel', 'no') in ('no', 'building_passage') and t.get('indoor') != 'yes' and num(t.get('layer', '0').replace('-', '')) * (-1 if t.get('layer', '').startswith('-') else 1) >= 0
    def goal(t): return RAIL_H if t.get('railway') in LIVE else LAYER_H * min(3, max(1, num(t.get('layer', '1'))))
    for e in ways:
        t = e['t']; rail = t.get('railway') in LIVE; e['ok'] = okay(t) and (rail or t.get('highway', '').replace('_link', '') in WIDTH) and t.get('area') != 'yes'; e['up'] = e['ok'] and bridge(t); e['rail'] = rail
        if e['ok']:
            for r in (e['n'][0], e['n'][-1]) if e['up'] else e['n']: up.setdefault(r, []).append(goal(t)) if e['up'] else ground.add((r, rail))
    for e in ways:
        if not e['ok'] or len(e['g']) < 2: continue
        t = e['t']; L = LineString(P(e['g'])); k = t.get('highway', '').replace('_link', ''); w = 3.6 if e['rail'] else max(WIDTH[k], num(t.get('lanes')) * 3.2 if k not in FOOT else 0)
        kind = 2 if e['rail'] else 1 if k in FOOT else 0
        if t.get('name') and k and k not in FOOT: lines.setdefault(t['name'], []).append(L)
        if not e['up']:
            spread(L, lambda q, g, ox, oy: g.geom_type == 'LineString' and q['r'].append([dm(w), kind, flat(g.coords, ox, oy)])); continue
        n_ = max(1, math.ceil(L.length / 10)); pts = [L.interpolate(i / n_, normalized=True) for i in range(n_ + 1)]; g0, g1 = G.at(pts[0].x, pts[0].y), G.at(pts[-1].x, pts[-1].y); h = goal(t); slope = .035 if e['rail'] else .3 if k in FOOT else .07; z = []
        ends = [g + (0 if (r, e['rail']) in ground else sum(up[r]) / len(up[r])) for g, r in ((g0, e['n'][0]), (g1, e['n'][-1]))]
        for i, p in enumerate(pts):
            d = L.length * i / n_; top = max(g0 + (g1 - g0) * i / n_, G.at(p.x, p.y)) + h; z.append(max(G.at(p.x, p.y) + .15, min(top, ends[0] + slope * d, ends[1] + slope * (L.length - d))) if L.length > 1 else ends[0])
        z[0], z[-1] = ends; Q = [(p.x, p.y, zz) for p, zz in zip(pts, z)]; run = []
        cell = lambda q: (int(q[0] // T), int(q[1] // T))
        for q in Q:                  # 상판은 자르지 않고, 가운데 점이 든 조각마다 이어지는 토막으로
            if run and cell(run[-1]) != cell(q): run.append(q); emit(tiles, run, w, kind, dm); run = [q]
            else: run.append(q)
        emit(tiles, run, w, kind, dm)

    for e in R:
        if e['k'] != 'n': continue
        x, y = fw.transform(*e['p']); k = (int(x // T), int(y // T)); t = e['t']
        if k not in tiles: continue
        if t.get('natural') == 'tree': tiles[k]['t'].append([dm(x - k[0] * T), dm(y - k[1] * T), 80])
        elif t.get('railway') == 'station': places.append([t['name'] + ('' if t['name'].endswith('역') else '역'), '역', round(x), round(y)])
        elif 'railway' not in t: places.append([t['name'], '가게·시설', round(x), round(y)])
    for name, L in lines.items():
        L = [l for l in L if l.intersects(whole)]
        if L: c = max(L, key=lambda l: l.length).interpolate(.5, normalized=True); places.append([name, '길', round(c.x), round(c.y)])
    seen = set(); rank = {'역': 0, '길': 1, '건물': 2, '가게·시설': 3}; keep = []
    for p in sorted(places, key=lambda p: (rank[p[1]], p[0])):
        if (p[0], p[1], p[2] // 150, p[3] // 150) in seen or not whole.contains(box(p[2], p[3], p[2] + .1, p[3] + .1)): continue
        seen.add((p[0], p[1], p[2] // 150, p[3] // 150)); keep.append(p)
    dump = lambda f, o: open(os.path.join(a.out, f), 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
    for (i, j), q in tiles.items(): dump(f'{i}_{j}.json', q)
    dump('places.json', keep); info = dict(name=a.name, size=T, step=C, i0=i0, j0=j0, i1=i1, j1=j1, buildings=n, known=known, source='OpenStreetMap 2026-07-03'); dump('index.json', info); print(info, '장소', len(keep))


def emit(tiles, run, w, kind, dm):
    if len(run) < 2: return
    k = (int(run[0][0] // T), int(run[0][1] // T))
    if k in tiles: tiles[k]['d'].append([dm(w), kind, [v for x, y, z in run for v in (dm(x - k[0] * T), dm(y - k[1] * T), dm(z))]])


if __name__ == '__main__': main()
