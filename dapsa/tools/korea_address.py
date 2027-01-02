#!/usr/bin/env python3
"""전국 답사 지도: 도로명주소를 찾는 자료(addr/*.bin)를 만든다.

준비:   pip install osmium pyproj numpy shapely
쓰는 법: python3 korea_address.py 전국.osm.pbf 작업폴더 ../kr   (끝에 --check를 붙이면 아는 주소 다섯 중 하나를 숨기고 얼마나 맞히는지 잰다)

두 가지를 담는다. 지도에 적힌 건물 주소(정확한 자리)와, 길마다 「몇 번이면 어디쯤」인 표다.
도로명주소의 번호는 길이 시작하는 곳에서 20m마다 2씩 커진다(왼쪽 홀수, 오른쪽 짝수). 시작은 갈라져 나온 큰길 쪽이고, 큰길은 서쪽이나 남쪽이다.
아는 주소가 있는 길은 그 번호에 맞춰 방향과 어긋남을 바로잡는다.
"""
import gzip, heapq, json, math, os, pickle, re, sys, zlib
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
import numpy as np

ROAD = re.compile(r'(대로|로|길)$'); SUB = re.compile(r'^(.*(?:대로|로|길))(\d+)[가-힣]?(?:번[가-힣]?)?길$'); NUM = re.compile(r'^(\d{1,5})(?:-(\d{1,4}))?$')
clean = lambda n: re.sub(r'\s', '', n or '')


def read(pbf, W):
    f = W + '/addr_raw.pkl'
    if os.path.exists(f): return pickle.load(open(f, 'rb'))
    import osmium
    from pyproj import Transformer
    fw = Transformer.from_crs(4326, 5179, always_xy=True); L, K = defaultdict(list), defaultdict(list)
    P = osmium.FileProcessor(pbf).with_locations().with_filter(osmium.filter.KeyFilter('highway', 'addr:housenumber'))
    names, pts, cut, adr, at = [], [], [0], [], []
    for o in P:
        if o.is_relation(): continue
        t = o.tags; hw = not o.is_node() and t.get('highway'); n, s, h = clean(t.get('name')), clean(t.get('addr:street')), NUM.match(clean(t.get('addr:housenumber')))
        if not (hw and ROAD.search(n)) and not (h and ROAD.search(s)): continue
        p = [(o.location.lon, o.location.lat)] if o.is_node() else [(a.lon, a.lat) for a in o.nodes if a.location.valid()]
        if hw and ROAD.search(n) and len(p) > 1: names.append(n); pts += p; cut.append(len(pts))
        if h and ROAD.search(s) and p: adr.append((s, int(h[1]), int(h[2] or 0))); at.append(np.mean(p[:-1] or p, 0))
    q = np.stack(fw.transform(*np.array(pts).T), 1).round(1); a = np.stack(fw.transform(*np.array(at).T), 1).round(1)
    for i, n in enumerate(names): L[n].append(q[cut[i]:cut[i + 1]])
    for (s, n, m), p in zip(adr, a): K[s].append((n, m, p[0], p[1]))
    pickle.dump((dict(L), dict(K)), open(f, 'wb')); return dict(L), dict(K)


def split(G, gap=400):
    """이름이 같아도 떨어져 있으면 다른 길이다"""
    B = np.array([[*g.min(0), *g.max(0)] for g in G]); n = len(G); up = list(range(n))
    def root(i):
        while up[i] != i: up[i] = up[up[i]]; i = up[i]
        return i
    o = np.argsort(B[:, 0])
    for a in range(n):
        i = o[a]
        for b in range(a + 1, n):
            j = o[b]
            if B[j, 0] > B[i, 2] + gap: break
            if B[j, 1] <= B[i, 3] + gap and B[j, 3] >= B[i, 1] - gap: up[root(j)] = root(i)
    D = defaultdict(list)
    for i in range(n): D[root(i)].append(G[i])
    return list(D.values())


def graph(G):
    """선들을 그물로. 끊긴 데는 가장 가까운 끝끼리 잇는다"""
    at, N = {}, defaultdict(list)
    def key(p): return at.setdefault((p[0], p[1]), len(at))
    for g in G:
        k = [key(p) for p in g.tolist()]; d = np.hypot(*np.diff(g, axis=0).T)
        for a, b, l in zip(k, k[1:], d.tolist()):
            if a != b: N[a].append((b, l)); N[b].append((a, l))
    P = np.array(list(at)); left = set(range(len(P))); parts = []
    while left:
        s = [left.pop()]; c = [s[0]]
        while s:
            for b, _ in N[s.pop()]:
                if b in left: left.discard(b); s.append(b); c.append(b)
        parts.append(c)
    parts.sort(key=len, reverse=True); main = list(parts[0]); rest = parts[1:60]
    while rest:
        M = P[main]; best = None
        for q, c in enumerate(rest):
            e = [v for v in c if len(N[v]) == 1] or c[:4]; d = np.hypot(P[e][:, None, 0] - M[None, :, 0], P[e][:, None, 1] - M[None, :, 1]); i = d.argmin()
            if best is None or d.flat[i] < best[0]: best = (float(d.flat[i]), q, e[i // len(M)], main[i % len(M)])
        l, q, a, b = best; N[a].append((b, l)); N[b].append((a, l)); main += rest.pop(q)
    return P, N, main


def walk(N, s, n):
    D = [math.inf] * n; U = [-1] * n; D[s] = 0; H = [(0, s)]
    while H:
        d, a = heapq.heappop(H)
        if d > D[a]: continue
        for b, l in N[a]:
            if d + l < D[b]: D[b] = d + l; U[b] = a; heapq.heappush(H, (d + l, b))
    return D, U


def far(D, main): return max((v for v in main if D[v] < math.inf), key=lambda v: D[v])


def line(P, N, main):
    """길의 두 끝을 잇는 가장 긴 줄기"""
    a = far(walk(N, main[0], len(P))[0], main); D, U = walk(N, a, len(P)); v = far(D, main); L = [v]
    while U[v] >= 0: v = U[v]; L.append(v)
    return P[L[::-1]]


def project(Q, L):
    a, b = L[:-1], L[1:]; d = b - a; l = np.maximum(1e-6, np.hypot(*d.T)); S = np.concatenate([[0], np.cumsum(l)])
    t = np.clip(((Q[:, None] - a) * d).sum(2) / l ** 2, 0, 1); e = np.hypot(*np.moveaxis(Q[:, None] - a - t[..., None] * d, 2, 0)); i = e.argmin(1); r = np.arange(len(Q))
    return S[i] + t[r, i] * l[i], e[r, i]


def fit(n, L, K, parent):
    """번호 → 자리 표. K: 아는 주소 [n, 부번, x, y]"""
    S = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(L, axis=0).T))]); long = S[-1]; m = SUB.match(n); turn = None
    k = np.array([a for a in K], float).reshape(-1, 4); s = np.zeros(0)
    if len(k): s, e = project(k[:, 2:], L); g = e < 150; k, s = k[g], s[g]
    if len(k) >= 2 and np.ptp(s) > 40:
        a, b = np.median(np.abs(k[:, 0] - s / 10 - np.median(k[:, 0] - s / 10))), np.median(np.abs(k[:, 0] - (long - s) / 10 - np.median(k[:, 0] - (long - s) / 10)))
        if abs(a - b) > .5: turn = b < a
    if turn is None and m and parent is not None:
        d = [min(np.hypot(*(g - p).T).min() for g in parent) for p in (L[0], L[-1])]
        if min(d) < 400 and abs(d[0] - d[1]) > 15: turn = d[1] < d[0]
    if turn is None: v = L[-1] - L[0]; turn = (v[0] if abs(v[0]) > abs(v[1]) else v[1]) < 0
    if turn: L = L[::-1]; S = long - S[::-1]; s = long - s
    off = np.zeros(0)
    if len(k):
        o = np.argsort(s); s, r = s[o], (k[:, 0] - s / 10)[o]; off = np.array([np.median(r[max(0, i - 2):i + 3]) for i in range(len(r))])
    at = np.unique(np.concatenate([np.arange(0, long, 50), [long]])); num = at / 10 + (np.interp(at, s, off) if len(off) else 1); num = np.maximum.accumulate(np.maximum(num, 1))
    xy = np.stack([np.interp(at, S, L[:, 0]), np.interp(at, S, L[:, 1])], 1); keep = [0]; i = 0   # 반듯한 데는 점을 뺀다
    while i < len(at) - 1:
        j = len(at) - 1
        while j > i + 1:
            f = (num[i + 1:j] - num[i]) / max(1e-6, num[j] - num[i]); q = xy[i] + (xy[j] - xy[i]) * f[:, None]
            if np.hypot(*(q - xy[i + 1:j]).T).max() < 12: break
            j = i + 1 + (j - i - 1) // 2 if j - i > 2 else i + 1
        keep.append(j); i = j
    return np.column_stack([num, xy])[keep]


def place(T, n): return np.array([np.interp(n, T[:, 0], T[:, 1]), np.interp(n, T[:, 0], T[:, 2])])


def work(a):
    items, check = a; out, err = [], []
    for n, G, K, parent in items:
        for C in split(G):
            b = np.concatenate(C); lo, hi = b.min(0) - 250, b.max(0) + 250; k = [q for q in K if lo[0] < q[2] < hi[0] and lo[1] < q[3] < hi[1]]
            if check: hid = [q for q in k if zlib.crc32(repr(q).encode()) % 5 == 0]; k = [q for q in k if q not in hid]
            if sum(np.hypot(*np.diff(g, axis=0).T).sum() for g in C) < 15: continue
            T = fit(n, line(*graph(C)), k, parent)
            if check: err += [(len(k), float(np.hypot(*(place(T, q[0]) - q[2:])))) for q in hid]
            else: out.append((n, T, k))
    return out, err


def main():
    pbf, W, O = sys.argv[1:4]; check = '--check' in sys.argv; L, K = read(pbf, W); print('길 이름', len(L), '건물 주소', sum(map(len, K.values())), flush=True)
    J = [(n, G, K.get(n, []), L.get(m[1]) if (m := SUB.match(n)) else None) for n, G in L.items()]; J.sort(key=lambda j: -sum(map(len, j[1]))); J = [J[i::64] for i in range(64)]
    with ProcessPoolExecutor() as ex: R = list(ex.map(work, [(j, check) for j in J]))
    if check:
        E = [e for r in R for e in r[1]]
        for t, f in (('아는 주소 없는 길', lambda n: n == 0), ('1~3개', lambda n: 0 < n < 4), ('4개부터', lambda n: n > 3)):
            d = np.array([e for n, e in E if f(n)]); print(t, len(d), '가운데값', np.median(d).round(), 'm, 열에 아홉', np.percentile(d, 90).round(), 'm, 100m 안', (d < 100).mean().round(3))
        return
    save([x for r in R for x in r[0]], W, O)


def save(R, W, O, CHUNK=330000):
    """addr/index.bin: gzip한 글. 첫 줄은 지역들, 그 뒤 길마다 [앞 이름과 겹치는 글자 수(32진 한 글자)+나머지 이름, 지역 번호들, 가운데 동·북(10m), 끝 번호, 책, 책 안 자리]를 탭으로
    addr/N.bin: gzip한 정수 줄(korea_pack.py의 vint). 길마다 [점 수, 점(번호 x 10, 동, 북의 차이)..., 주소 수, 주소(번호 차이, 부번, 표에서 벗어난 동·북)...]. 자리는 1m"""
    import shapely
    from shapely import STRtree
    from korea_index import short
    from korea_pack import vint
    A = pickle.load(open(W + '/admin.pkl', 'rb')); do = [(short(n), g) for l, n, g in A if l == 4]; gu = [(n, g) for l, n, g in A if l == 6]; old = [(n, g) for l, n, g in A if l == 7 and n.endswith('구')]
    at = np.concatenate([t[:, 1:] for _, t, _ in R]); cut = np.cumsum([0] + [len(t) for _, t, _ in R]); P = shapely.points(at); part = []
    for L in (do, gu, old):
        v = np.full(len(at), -1); i, j = STRtree([g for _, g in L]).query(P, 'intersects'); v[i] = j; part.append([L[k][0] if k >= 0 else '' for k in v])
    full = [' '.join(dict.fromkeys(x for x in q if x)) for q in zip(*part)]; regs, rows = {}, []
    for i, (n, t, k) in enumerate(R):
        g = list(dict.fromkeys(f for f in full[cut[i]:cut[i + 1]] if ' ' in f)) or [full[cut[i]]]
        if not g[0]: continue   # 나라 밖
        c = t[len(t) // 2, 1:]; rows.append((n, [regs.setdefault(x, len(regs)) for x in g], c, max([t[-1, 0]] + [q[0] for q in k]), t, sorted(k)))
    for i in sorted(range(len(rows)), key=lambda i: (g := rows[i][1][0], rows[i][0])): rows[i] = (*rows[i], i)
    os.makedirs(O + '/addr', exist_ok=True); [os.remove(f'{O}/addr/{f}') for f in os.listdir(O + '/addr')]; buf, n, where = b'', 0, {}
    def flush():
        nonlocal buf, n
        if buf: open(f'{O}/addr/{n}.bin', 'wb').write(gzip.compress(buf, 9, mtime=0)); n += 1; buf = b''
    for i in sorted(range(len(rows)), key=lambda i: (rows[i][1][0], rows[i][0])):
        _, _, _, _, t, k, _ = rows[i]; q = np.round(np.column_stack([t[:, 0] * 10, t[:, 1:]])).astype(int); u = np.column_stack([q[:, 0] / 10, q[:, 1:]]); v = [len(q), *np.diff(q, axis=0, prepend=0).ravel(), len(k)]; last = 0
        if k: w = np.array(k, float); e = np.round(w[:, 2:] - np.floor(np.column_stack([np.interp(w[:, 0], u[:, 0], u[:, d]) for d in (1, 2)]) + .5)).astype(int).tolist()
        for (a, m, *_), (x, y) in zip(k, e if k else []): v += [int(a) - last, int(m), x, y]; last = int(a)
        if len(buf) > CHUNK: flush()
        where[i] = (n, len(buf)); buf += vint(v)
    flush(); out, prev = ['\t'.join(regs)], ''
    for i in sorted(range(len(rows)), key=lambda i: rows[i][0]):
        m, g, c, top, *_ = rows[i]; s = 0
        while s < min(len(prev), len(m), 31) and prev[s] == m[s]: s += 1
        out.append('\t'.join([np.base_repr(s, 32).lower() + m[s:], ','.join(map(str, g)), str(round(c[0] / 10)), str(round(c[1] / 10)), str(int(top)), str(where[i][0]), str(where[i][1])])); prev = m
    b = gzip.compress('\n'.join(out).encode(), 9, mtime=0); open(O + '/addr/index.bin', 'wb').write(b); z = [os.path.getsize(f'{O}/addr/{f}') for f in os.listdir(O + '/addr')]
    print('길', len(rows), '주소', sum(len(r[5]) for r in rows), '책', n, '색인', len(b) >> 10, 'KB, 모두', sum(z) >> 10, 'KB, 지역', len(regs), list(regs)[:8])


if __name__ == '__main__': main()
