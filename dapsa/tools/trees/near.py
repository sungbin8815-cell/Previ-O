# 가까이서 볼 나무: 줄기는 면을 줄이고, 잎은 다발로 묶어 다발 그림(카드)으로 바꾼다.
# python3 near.py <모형> <고를 이름|-> <leaf|bare> <이름> <다발 수> <줄기 면 수>
import json, os, re, sys, numpy as np, fast_simplification as fs
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from sklearn.cluster import MiniBatchKMeans
S = os.environ['SCOUT'] + '/'; n, pick, kind, out, K, NT = sys.argv[1:7]; K, NT = int(K), int(NT); D = f'{S}dl/ph/m/{n}/'
g = json.load(open(D + n + '.gltf')); B = {i: np.memmap(D + b['uri'], np.uint8, 'r') for i, b in enumerate(g['buffers'])}
def acc(i):
    a = g['accessors'][i]; v = g['bufferViews'][a['bufferView']]; t = {5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}[a['componentType']]; c = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); sz = np.dtype(t).itemsize * c; st = v.get('byteStride', sz)
    b = B[v['buffer']]
    r = np.frombuffer(b[o:o + a['count'] * sz].tobytes(), t) if st == sz else np.lib.stride_tricks.as_strided(np.frombuffer(b[o:o + a['count'] * st].tobytes(), 'u1'), (a['count'], sz), (st, 1)).copy().view(t)
    return r.reshape(-1, c) if c > 1 else r.ravel()
parts = []
for nd in g['nodes']:
    if 'mesh' not in nd or (pick != '-' and not nd['name'].startswith(pick)): continue
    for pi, p in enumerate(g['meshes'][nd['mesh']]['primitives']):
        m = g['materials'][p['material']]['name']; leaf = bool(re.search(r'leaves|twig(?!s?_dead)', m)); parts.append((m, leaf, acc(p['attributes']['POSITION']), acc(p['indices']).astype(np.int64).reshape(-1, 3), pi))
meta = json.load(open(f'{S}trees/raw/{out}.json')) if os.path.exists(f'{S}trees/raw/{out}.json') else None
# 덩어리(잎 하나, 가지 하나)로 나누기
def comps(P, F):
    k = connected_components(coo_matrix((np.ones(len(F) * 2, np.int8), (np.r_[F[:, 0], F[:, 1]], np.r_[F[:, 1], F[:, 2]])), (len(P), len(P))), False)[1]; c = k[F[:, 0]]; u, c = np.unique(c, return_inverse=True); return c, len(u)
def tri(P, F):
    a, b, c = P[F[:, 0]], P[F[:, 1]], P[F[:, 2]]; return (a + b + c) / 3, np.linalg.norm(np.cross(b - a, c - a), axis=1) / 2
# 카드로 바꿀 것: 잎 나무는 잎, 겨울나무는 가는 가지. 잔가지는 잎 다발 그림에도 함께 들어간다
bare = kind == 'bare'; card = [p for p in parts if (p[1] and not bare) or (bare and re.search('branches$', p[0]))]; wood = [p for p in parts if not p[1]]
C, A, ID = [], [], []
for w, (m, leaf, P, F, pi) in enumerate(card):
    tc, ta = tri(P, F); c, k = comps(P, F); a = np.bincount(c, ta, k) + 1e-12; cc = np.stack([np.bincount(c, tc[:, i] * ta, k) / a for i in range(3)], 1); C.append(cc); A.append(a); ID.append((w, c, k)); print(m, '면', len(F), '덩어리', k, '넓이', round(float(a.sum()), 2), flush=True)
C = np.concatenate(C); A = np.concatenate(A)
# 겨울나무에서 굵은 가지가 한 덩어리로 크게 묶이면 세모마다 나눈다
if bare:
    C, A, ID = [], [], []
    for w, (m, leaf, P, F, pi) in enumerate(card): tc, ta = tri(P, F); C.append(tc); A.append(ta); ID.append((w, np.arange(len(F)), len(F)))
    C = np.concatenate(C); A = np.concatenate(A)
rng = np.random.default_rng(3); sub = rng.choice(len(C), min(len(C), 60000), False, A / A.sum()) if len(C) > 60000 else np.arange(len(C)); km = MiniBatchKMeans(K, random_state=1, n_init=3, batch_size=4096).fit(C[sub]); lab = km.predict(C.astype(km.cluster_centers_.dtype)); mass = np.bincount(lab, A, K); cen = np.stack([np.bincount(lab, C[:, i] * A, K) / np.maximum(mass, 1e-12) for i in range(3)], 1)
rad = np.zeros(K); d = np.linalg.norm(C - cen[lab], axis=1); 
for k in range(K): q = d[lab == k]; rad[k] = np.quantile(q, .93) if len(q) else 0
top = max(p[2][:, 1].max() for p in parts); crown = np.average(C, axis=0, weights=A); axis = np.array([0, 0]) 
# 다발마다 하늘이 보이는 정도: 위쪽 여러 방향으로 다른 다발이 얼마나 가리는지
v = (np.arange(40) + .5) / 40; a = np.arange(40) * 2.399963; sy = np.sqrt(1 - v * .94); ch = np.sqrt(1 - sy * sy); dirs = np.stack([np.cos(a) * ch, sy, np.sin(a) * ch], 1); R0 = np.median(rad); sky = np.zeros(K)
for dd in dirs:
    q = cen[None] - cen[:, None]; t = q @ dd; h = np.linalg.norm(q - t[..., None] * dd, axis=2); sky += np.exp(-1.1 * ((t > R0 * .5) * np.exp(-(h / (R0 * 1.1)) ** 2) * (mass / np.median(mass))[None]).sum(1))
sky /= len(dirs)
# 그림으로 만들 다발 9개: 알맞게 차 있고 서로 다른 것
score = mass / np.median(mass); ok = np.argsort(-np.minimum(score, 1.6) + .25 * np.abs(rad / np.median(rad) - 1)); ok = [k for k in ok if score[k] > .7][:max(9, K // 3)]; rep = [ok[0]]
while len(rep) < 9: rep.append(max((k for k in ok if k not in rep), key=lambda k: min(np.linalg.norm(cen[k] - cen[r]) for r in rep)))
E = float(np.median(rad) * (1.35 if not bare else 1.3)); tiles = []; blob = bytearray()
base = np.array([0, 0.])
for k in rep:
    o = cen[k] - np.array([crown[0], cen[k][1] - .35 * abs(top * .2), crown[2]]); o = cen[k] - (crown - [0, top * .12, 0]); up = o / np.linalg.norm(o); pts = C[lab == k] - cen[k]; w = A[lab == k]; cov = (pts * w[:, None]).T @ pts; ev, evec = np.linalg.eigh(cov); z = evec[:, 0]; z = z - up * (z @ up); z = z / np.linalg.norm(z) if np.linalg.norm(z) > .1 else np.cross(up, [0, 1, 0.01]) / np.linalg.norm(np.cross(up, [0, 1, 0.01])); z *= 1 if z[1] >= 0 else -1; x = np.cross(up, z); sets = []; at = 0
    for w_, c, kk in ID: f = np.nonzero(lab[at:at + kk][c] == k)[0]; at += kk; sets.append((card[w_][4], f))
    for m, leaf, P, F, pi in wood:   # 다발 안의 잔가지
        if bare and any(pi == s[0] for s in sets): continue
        tc, ta = tri(P, F); f = np.nonzero((np.linalg.norm(tc - cen[k], axis=1) < rad[k] * 1.02))[0]; sets.append((pi, f))
    L = []
    for pi, f in sets:
        if len(f): L.append([pi, len(blob), len(f)]); blob += f.astype('<u4').tobytes()
    tiles.append(dict(c=cen[k].tolist(), x=x.tolist(), y=up.tolist(), z=z.tolist(), parts=L))
open(f'{S}trees/raw/{out}.tri', 'wb').write(blob); json.dump(dict(E=E, tiles=tiles), open(f'{S}trees/raw/{out}.tiles.json', 'w'))
# 줄기와 굵은 가지: 재료마다 넓이에 맞춰 면 수를 나눠 줄인다
areas = [tri(P, F)[1].sum() for _, _, P, F, _ in wood]; V, N, I, base_n = [], [], [], 0
for (m, leaf, P, F, pi), ar in zip(wood, areas):
    c, k = comps(P, F); tc, ta = tri(P, F); size = np.bincount(c, ta, k); keep = size >= np.sort(size)[::-1][min(k - 1, 110 if bare else 46)]
    F = F[keep[c]]; u, inv = np.unique(np.round(P[F.ravel()] / (top * 2e-4)).astype(np.int64), axis=0, return_inverse=True); inv = inv.reshape(-1, 3); q = (u * (top * 2e-4)).astype(np.float32); inv = inv[(inv[:, 0] != inv[:, 1]) & (inv[:, 1] != inv[:, 2]) & (inv[:, 0] != inv[:, 2])]; goal = max(200, int(NT * ar / sum(areas))) if not m.endswith('dead_branches') and 'dead' not in m else 120
    for ag in (5, 8, 10):
        if len(inv) > goal * 1.15: q, inv = fs.simplify(q, inv.astype(np.int32), target_count=goal, agg=ag)
    a, b, cc = q[inv[:, 0]], q[inv[:, 1]], q[inv[:, 2]]; fn = np.cross(b - a, cc - a); nn = np.zeros_like(q)
    for i in range(3): np.add.at(nn, inv[:, i], fn)
    nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-12; V.append(q); N.append(nn); I.append(inv + base_n); base_n += len(q); print(m, '줄기', len(F), '→', len(inv), flush=True)
V = np.concatenate(V); N = np.concatenate(N); I = np.concatenate(I)
np.savez(f'{S}trees/raw/{out}.near.npz', V=V, N=N, I=I, cen=cen, rad=rad, mass=mass, sky=sky, crown=crown, top=top, E=E); print(out, '다발', K, '반지름', round(float(np.median(rad)), 3), 'E', round(E, 3), '하늘', sky.min().round(2), sky.max().round(2), '줄기 면', len(I), '꼭짓점', len(V))
