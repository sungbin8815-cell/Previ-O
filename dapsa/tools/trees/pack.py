# 구운 재료를 앱이 쓰는 그림과 모형 묶음으로 만든다.
# look/t_<이름>.webp: 위에서부터 색(2048×1024), 알파(2048×1024), 결 가로|세로(1024×512씩), 하늘|잎 여부(1024×512씩). 휴대폰용 t_<이름>_s.webp는 절반 크기
import json, os, sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
S = os.environ['SCOUT'] + '/trees/raw/'; OUT = sys.argv[1]; NC, NR, EL = 12, 6, np.radians(16.4)
lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4); srgb = lambda a: np.where(a <= .0031308, a * 12.92, 1.055 * np.clip(a, 0, None) ** (1 / 2.4) - .055)
box = lambda a, k: a.reshape(a.shape[0] // k, k, a.shape[1] // k, k, -1).mean((1, 3))
def grow(c, m, n=5):   # 빈 곳을 둘레 색으로 채운다(작은 그림에서 검은 테가 생기지 않게)
    c = c * m[..., None]; w = m.copy(); lv = [(c, w)]
    while min(lv[-1][1].shape) > 8: a, b = lv[-1]; lv.append((box(a, 2), box(b[..., None], 2)[..., 0]))
    r = lv[-1][0] / np.maximum(lv[-1][1], 1e-6)[..., None]
    for a, b in lv[-2::-1]: r = np.repeat(np.repeat(r, 2, 0), 2, 1); k = np.clip(b * 4, 0, 1)[..., None]; r = a / np.maximum(b, 1e-6)[..., None] * k + r * (1 - k)
    return r
GAIN = dict(z=1.0, s=1.0, p=1.9, f=1.25, b=1.5)
def sheet(n):
    J = json.load(open(S + n + '.json')); W, H = J['W'], J['H']; a = np.fromfile(S + n + '.0', np.uint8).reshape(H, W, 4); b = np.fromfile(S + n + '.1', np.uint8).reshape(H, W, 4); s = np.fromfile(S + n + '.s', np.uint8).reshape(H // 2, W // 2); k = W // 2048
    on = a[..., 3] > 0; leaf = a[..., 3] > 200; T = np.arange(256) / 255; rgb = lin(T).astype(np.float32)[a[..., :3]]; al = box(on[..., None].astype(np.float32), k)[..., 0]; col = box(rgb * on[..., None], k) / np.maximum(al, 1e-6)[..., None]; lf = box((leaf & on)[..., None].astype(np.float32), k)[..., 0] / np.maximum(al, 1e-6); col *= (1 + (GAIN[n[0]] - 1) * lf)[..., None]; col = grow(col, al)
    # 결: 잎은 나무 모양 전체의 둥근 결과 섞어 부드럽게, 줄기는 그대로
    nx = b[..., 0].astype(np.float32) / 127.5 - 1; ny = b[..., 1].astype(np.float32) / 127.5 - 1; K = k * 2; w = on.astype(np.float32); a2 = box(w[..., None], K)[..., 0]; N = np.stack([box((v * w)[..., None], K)[..., 0] / np.maximum(a2, 1e-6) for v in (nx, ny, np.sqrt(np.clip(1 - nx * nx - ny * ny, 0, 1)))], -1)
    z = box(((b[..., 2].astype(np.float32) + b[..., 3] / 255.) / 255 * 2 - 1)[..., None] * w[..., None], K)[..., 0] / np.maximum(a2, 1e-6); hh, ww = a2.shape; v, u = np.mgrid[0:hh, 0:ww]; c, r = u * NC // ww, v * NR // hh; fx = (u + .5) / ww * NC - c; fy = (v + .5) / hh * NR - r; e = r * EL; RH, HH = J['rh'], J['hh']; hy = HH * np.cos(e) + RH * np.sin(e); hz = HH * np.sin(e) + RH * np.cos(e); X, Y, Z = (fx * 2 - 1) * RH, (fy * 2 - 1) * hy, z * hz; up = .28 * HH; Y = Y - up * np.cos(e); Z = Z - up * np.sin(e); q = np.stack([X / RH, Y / (HH * .8), Z / RH], -1); q[..., 2] = np.maximum(q[..., 2], .05); q /= np.linalg.norm(q, axis=-1, keepdims=True) + 1e-6
    l2 = box((leaf & on)[..., None].astype(np.float32), K)[..., 0] / np.maximum(a2, 1e-6); m = l2[..., None] * .62; N = N * (1 - m) + q * m; N /= np.linalg.norm(N, axis=-1, keepdims=True) + 1e-6; N = grow(N, a2); ss = s.astype(np.float32) / 255; o2 = on[::2, ::2].astype(np.float32); sk = grow((box((ss * o2)[..., None], k) / np.maximum(box(o2[..., None], k), 1e-6)), box(o2[..., None], k)[..., 0])[..., 0]; lf = grow(l2[..., None], a2)[..., 0]
    f = lambda v: np.clip(v * 255 + .5, 0, 255).astype(np.uint8); g3 = lambda v: np.repeat(f(v)[..., None], 3, 2); im = np.concatenate([f(srgb(col)), g3(al), np.concatenate([g3(N[..., 0] * .5 + .5), g3(N[..., 1] * .5 + .5)], 1), np.concatenate([g3(sk), g3(lf)], 1)], 0)
    Image.fromarray(im).save(f'{OUT}/t_{n}.webp', quality=78, method=6); half = np.concatenate([f(srgb(box(lin(im[:1024] / 255.) * al[..., None], 2) / np.maximum(box(al[..., None], 2), 1e-3) * (box(al[..., None], 2) > 1e-3) + box(lin(im[:1024] / 255.), 2) * (box(al[..., None], 2) <= 1e-3))), np.asarray(Image.fromarray(im[1024:]).resize((1024, 1024), Image.BOX))], 0); Image.fromarray(half).save(f'{OUT}/t_{n}_s.webp', quality=78, method=6); lc = (col * (al * lf.repeat(2, 0).repeat(2, 1))[..., None]).sum((0, 1)) / (al * lf.repeat(2, 0).repeat(2, 1)).sum().clip(1e-6)
    print(n, im.shape, os.path.getsize(f'{OUT}/t_{n}.webp') // 1024, 'KB', os.path.getsize(f'{OUT}/t_{n}_s.webp') // 1024, 'KB 덮임', round(float(al.mean()), 3), '잎 색', lc.round(3), '하늘', round(float((sk * a2).sum() / a2.sum()), 2)); return dict(rh=J['rh'], hh=J['hh'], cx=J['c'][0], cz=J['c'][2], col=lc.round(4).tolist())
if __name__ == '__main__':
    for n in sys.argv[2:]: json.dump(sheet(n), open(f'{S}{n}.meta.json', 'w'))
