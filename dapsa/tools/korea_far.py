"""답사 지도의 먼 풍경: 만들어 둔 조각 바깥에 보이는 산줄기(200m 격자), 낮은 건물(25m 칸마다 가장 큰 한 채), 높거나 큰 건물.
쓰는 법: python3 korea_far.py 작업폴더 ../kr [--only 동칸,북칸 ...]     (korea_look.py 다음에 돌린다. 층수와 쓰임을 kr/x에서 읽는다)
- 쓰는 파일: kr/far/<동칸>_<북칸>.bin (20km 네모 하나씩)
- 파일 = gzip( 정수 바이트 수(4) + 지그재그 가변 길이 정수들 + 바이트들 ). 읽는 쪽은 dapsa/pack.js의 far().
  정수: [1, 낮은 건물 수 A, 큰 건물 수 B, 땅 높이 100×100(왼쪽+아래-왼쪽아래와의 차이, m), 낮은 건물 칸 번호의 차이 A(1km 네모×1600+25m 칸), 2km 네모 100개마다 큰 건물 수,
         큰 건물마다 네모 안 동쪽·북쪽(2m), 긴 변·짧은 변(m), 방향(3도), 높이(m), 갈래(0 아파트, 1 사무실·숙소, 2 그 밖)]
  바이트: 낮은 건물의 층수 A, 방향(11.25도) A, 크기(긴 변 단 × 8 + 짧은 변 단) A"""
import json, gzip, os, pickle, sys, time
from multiprocessing import Pool
import numpy as np, shapely
from pyproj import Transformer
import korea_pack as K

T, ROOT = 250, 80; SIZE = T * ROOT; STEP = np.array([5, 8, 11, 14, 18, 23, 30, 40]); APT, OFFICE, STAY, GREEN, SHED, CANOPY = 3, 5, 10, 12, 13, 15
WORK, OUT = (sys.argv + ['', ''])[1:3]; K.WORK = WORK


def ints(b, k):
    """가변 길이 정수의 앞 k개"""
    b = np.frombuffer(b, np.uint8).astype(np.uint64); end = np.flatnonzero(b < 128)[:k]; at = np.concatenate([[0], end[:-1] + 1]); n = end - at + 1; v = np.zeros(len(end), np.uint64)
    for i in range(int(n.max())): m = n > i; v[m] |= (b[at[m] + i] & np.uint64(127)) << np.uint64(7 * i)
    v = v.astype(np.int64); return (v >> 1) ^ -(v & 1)


def one(r):
    ri, rj = r; X0, Y0 = ri * SIZE, rj * SIZE; H = K.Ground(ri * ROOT, rj * ROOT, ROOT, Transformer.from_crs(5179, 4326, always_xy=True), None); q = H.Q[H.m:H.m + 400:4, H.m:H.m + 400:4] / 2; h = np.round(np.where(q < 1.01, 0, q)).astype(int)
    P = np.pad(h, ((1, 0), (1, 0))); d = h - P[1:, :-1] - P[:-1, 1:] + P[:-1, :-1]; A = B = 0; low = [np.zeros(0, int)] * 4; cnt = np.zeros(100, int); big = np.zeros((0, 7), int); f = f'{WORK}/feat/{ri}_{rj}.pkl'
    if os.path.exists(f):
        D = pickle.load(open(f, 'rb')); use, fl = [], []; base = [pickle.load(open(f'{WORK}/base/{a}_{b}_{n}.pkl', 'rb')) for a, b, n in D['packs']]
        for a, b, n in D['packs']: z = gzip.decompress(open(f'{OUT}/x/{a}_{b}_{n}.bin', 'rb').read()); k = int(ints(z[4:24], 2)[1]); v = ints(z[4:4 + int.from_bytes(z[:4], 'little')], 2 + 2 * k); use.append(v[2:2 + k]); fl.append(v[2 + k:])
        use, fl = np.concatenate(use), np.concatenate(fl); C = np.concatenate([d_[2] for d_ in base]) / 5; off = np.concatenate([[0], np.cumsum(np.concatenate([np.diff(d_[3]) for d_ in base]))]).astype(int); N = len(use); ok = np.flatnonzero((np.diff(off) > 2) & (use != GREEN) & (use != CANOPY))
        R = shapely.get_coordinates(shapely.oriented_envelope(shapely.polygons([shapely.linearrings(C[off[i]:off[i + 1]]) for i in ok]))).reshape(-1, 5, 2) if len(ok) else np.zeros((0, 5, 2)); e1, e2 = R[:, 1] - R[:, 0], R[:, 2] - R[:, 1]; l1, l2 = np.hypot(*e1.T), np.hypot(*e2.T); s = l1 >= l2; W, V = np.where(s, l1, l2), np.where(s, l2, l1); e = np.where(s[:, None], e1, e2); ang = np.degrees(np.arctan2(e[:, 1], e[:, 0])) % 180; c = R[:, :4].mean(1) - (X0, Y0)
        u, n = use[ok], np.maximum(fl[ok], 1); z = np.select([u == APT, u == OFFICE, u == 4, (u == 1) | (u == 2)], [2.85 * n + 1.4, 3.7 * n + 2.2, 3.45 * n + 1.4, 2.85 * n + 1], 3.4 * n + 1); hh = D['h'][ok]; kn = (D['src'][ok] == 2) & (hh < 560) & (hh > 2); z = np.where(kn, hh, z); inn = (c >= 0).all(1) & (c < SIZE).all(1); tall = (z > 23) | (W > 45); ar = W * V
        m = np.flatnonzero(inn & ~tall & (ar > 28) & ~((u == SHED) & (ar < 90))); i, j = (c[m, 0] // 25).astype(int), (c[m, 1] // 25).astype(int); key = (j // 40 * 20 + i // 40) * 1600 + j % 40 * 40 + i % 40; od = np.lexsort((-ar[m] * n[m], key)); key = key[od]; first = np.concatenate([[True], key[1:] != key[:-1]]) if len(key) else np.zeros(0, bool); m = m[od][first]; key = key[first]; A = len(m)
        near = lambda v: np.abs(v[:, None] - STEP).argmin(1); low = [np.diff(key, prepend=0), np.clip(np.round((z[m] - 1) / 3), 1, 7).astype(int), (ang[m] / 11.25).round().astype(int) % 16, near(W[m]) * 8 + near(V[m])]
        m = np.flatnonzero(inn & tall & (V > 5)); k = (c[m, 1] // 2000).astype(int) * 10 + (c[m, 0] // 2000).astype(int); od = np.lexsort((c[m, 0], k)); m, k = m[od], k[od]; B = len(m); cnt = np.bincount(k, minlength=100); big = np.stack([(c[m, 0] % 2000 // 2), (c[m, 1] % 2000 // 2), W[m].round(), V[m].round(), (ang[m] / 3).round() % 60, z[m].round(), np.where(u[m] == APT, 0, np.where((u[m] == OFFICE) | (u[m] == STAY), 1, 2))], 1).astype(int)
    Q = np.concatenate([[1, A, B], d.ravel(), low[0], cnt, big.T.ravel()]); b = K.vint(Q.astype(np.int64)); z = gzip.compress(len(b).to_bytes(4, 'little') + b + b''.join(np.asarray(v, np.uint8).tobytes() for v in low[1:]), 9); open(f'{OUT}/far/{ri}_{rj}.bin', 'wb').write(z); return ri, rj, A, B, len(z), int(h.max())


def main():
    os.makedirs(f'{OUT}/far', exist_ok=True); R = [tuple(map(int, a.split(','))) for a in sys.argv[sys.argv.index('--only') + 1:]] if '--only' in sys.argv else sorted({(int(f.split('_')[0]) // ROOT, int(f.split('_')[1]) // ROOT) for f in os.listdir(OUT) if f.count('_') == 2 and f.endswith('.bin')}); t = time.time(); S = np.zeros(3, int)
    with Pool(4, maxtasksperchild=20) as p:
        for k, r in enumerate(p.imap_unordered(one, R)):
            S += r[2:5]
            if len(R) < 9 or k % 40 == 0: print(k + 1, len(R), r, S.tolist(), round(time.time() - t), flush=True)
    # 생김새 묶음이 없는 곳과 위성 색 그림이 없는 곳(바다)을 목록에 적어, 앱이 헛되이 청하지 않게 한다
    I = json.load(open(OUT + '/index.json')); L = I['packs']; I['nolook'] = [k for k in (f'{L[i]}_{L[i + 1]}_{L[i + 2]}' for i in range(0, len(L), 3)) if not os.path.exists(f'{OUT}/x/{k}.bin')]; Q = {(L[i] // 80, L[i + 1] // 80) for i in range(0, len(L), 3)}
    I['nosat'] = [k for k in (f'{i * 2 + a}_{j * 2 + b}' for i, j in sorted(Q) for a in (0, 1) for b in (0, 1)) if not os.path.exists(f'{OUT}/sat/{k}.webp')]; json.dump(I, open(OUT + '/index.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('생김새 없음', len(I['nolook']), '위성 색 없음', I['nosat'])
    print('끝', len(R), '낮은', S[0], '큰', S[1], f'{S[2] / 1e6:.1f}MB', round(time.time() - t))


if __name__ == '__main__': main()
