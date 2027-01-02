# 가까운 나무의 줄기, 잎 다발, 다발 그림, 껍질 그림을 앱용 묶음으로: look/trees.bin, c_<이름>.webp, bark.webp
import json, os, struct, sys, numpy as np
from PIL import Image
from importlib import util
S = os.environ['SCOUT'] + '/'; R = S + 'trees/raw/'; OUT = sys.argv[1]; sp = util.spec_from_file_location('tp', os.path.dirname(os.path.abspath(__file__)) + '/pack.py'); sys.argv = ['x', OUT]; tp = util.module_from_spec(sp); sp.loader.exec_module(tp); lin, srgb, box, grow = tp.lin, tp.srgb, tp.box, tp.grow
T, blob = {}, bytearray()
def put(a): 
    while len(blob) % 4: blob.append(0)
    o = len(blob); blob.extend(a.tobytes()); return [o, a.size]
for n in ('z_leaf', 's_leaf', 'p_leaf', 'f_leaf', 'z_bare', 's_bare', 'b_leaf'):
    M = json.load(open(R + n + '.meta.json')); J = json.load(open(R + n + '.json')); top = 2 * J['hh'] / 1.01; o = dict(rh=J['rh'] / top, hh=J['hh'] / top, cx=J['c'][0] / top, cz=J['c'][2] / top, col=M['col'])
    if n != 'b_leaf':
        z = np.load(R + n + '.near.npz'); q = lambda a, s, t: np.clip(np.round(a * s), np.iinfo(t).min, np.iinfo(t).max).astype(t); o.update(V=put(q(z['V'] / top, 20000, np.int16).ravel()), N=put(q(z['N'], 127, np.int8).ravel()), I=put(z['I'].astype(np.uint16).ravel()), cen=put(q(z['cen'] / top, 20000, np.int16).ravel()), size=put(q(np.clip(z['rad'] / np.median(z['rad']), .6, 1.7) ** .6, 100, np.uint8)), sky=put(q(z['sky'], 255, np.uint8)), E=float(z['E'] / top), crown=(z['crown'] / top).round(4).tolist()); assert len(z['V']) < 65536
        W = 3072; a = np.fromfile(R + n + '.tile.0', np.uint8).reshape(W, W, 4); b = np.fromfile(R + n + '.tile.1', np.uint8).reshape(W, W, 4); on = a[..., 3] > 0; d = (b[..., 2].astype(np.float32) + b[..., 3] / 255.) / 255 * 2 - 1; rgb = lin(np.arange(256) / 255).astype(np.float32)[a[..., :3]] * (np.where(a[..., 3] > 200, tp.GAIN[n[0]], 1) * np.clip(.86 + d * .5, .55, 1.15))[..., None]; al = box(on[..., None].astype(np.float32), 3)[..., 0]; c = grow(box(rgb * on[..., None], 3) / np.maximum(al, 1e-6)[..., None], al); f = lambda v: np.clip(v * 255 + .5, 0, 255).astype(np.uint8); Image.fromarray(np.concatenate([f(srgb(c)), np.repeat(f(al)[..., None], 3, 2)], 0)).save(f'{OUT}/c_{n}.webp', quality=82, method=6); print(n, '그림', os.path.getsize(f'{OUT}/c_{n}.webp') // 1024, 'KB 덮임', round(float(al.mean()), 3), '줄기 면', len(z['I']))
    T[n] = o
h = json.dumps({'t': T}, separators=(',', ':')).encode(); pad = b'\0' * ((4 - len(h) % 4) % 4); open(OUT + '/trees.bin', 'wb').write(struct.pack('<I', len(h)) + h + pad + bytes(blob)); print('모형', os.path.getsize(OUT + '/trees.bin') // 1024, 'KB')
im = Image.new('RGB', (1024, 512))
for i, (n, g) in enumerate((('japanese_zelkova_bark', 1.0), ('sakura_bark', 1.0), ('pine_bark', 1.0), ('metasequoia_bark', .9))): a = np.asarray(Image.open(f'{S}dl/bark/{n}_d.jpg').convert('RGB').resize((256, 512), Image.LANCZOS)).astype(np.float32); im.paste(Image.fromarray(np.clip(a * g, 0, 255).astype(np.uint8)), (i * 256, 0)); print(n, a.mean((0, 1)).round())
im.save(OUT + '/bark.webp', quality=82, method=6)
