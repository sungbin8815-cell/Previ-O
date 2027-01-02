# Poly Haven 모형을 이름마다 새 폴더에 받는다(1k 그림, glTF). 크기와 md5를 확인한다.
import json, os, sys, hashlib, urllib.request
from concurrent.futures import ThreadPoolExecutor as X
D = os.environ['SCOUT'] + '/dl/ph/'
def get(u):
    for n in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'scout-tiles/1.0'}), timeout=240).read()
        except Exception as e: err = e
    raise err
def one(a):
    n, rel, u, md5, size = a; p = os.path.normpath(os.path.join(D, 'm', n, rel)); assert p.startswith(D + 'm/' + n + '/')
    if os.path.exists(p) and os.path.getsize(p) == size: return size
    b = get(u); assert hashlib.md5(b).hexdigest() == md5, (n, rel); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(b); return len(b)
L = []
for n in sys.argv[1:]:
    f = json.loads(get('https://api.polyhaven.com/files/' + n))['gltf']['1k']['gltf']; L.append((n, n + '.gltf', f['url'], f['md5'], f['size'])); L += [(n, r, v['url'], v['md5'], v['size']) for r, v in f['include'].items()]
L.sort(key=lambda a: -a[4]); print(len(L), sum(X(6).map(one, L)) / 1e6)
