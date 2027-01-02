#!/usr/bin/env python3
"""전국 답사 지도: Overture 건물에서 OpenStreetMap에 없는 것만 골라 10km 칸마다 나눠 둔다. 쓰는 법: python3 korea_split.py 작업폴더"""
import glob, os, pickle, sys
import numpy as np, pyarrow.parquet as pq, shapely
from multiprocessing import Pool
from pyproj import Transformer

CELL = 10000


def one(a):
    f, out = a; T = pq.read_table(f, columns=['sources', 'height', 'num_floors', 'geometry']); src = [s[0]['dataset'] for s in T['sources'].to_pylist()]
    keep = np.array([s != 'OpenStreetMap' for s in src])
    if not keep.any(): return 0
    G = shapely.from_wkb(T['geometry'].to_numpy(zero_copy_only=False)[keep]); h = T['height'].to_numpy(zero_copy_only=False)[keep]; G, at = shapely.get_parts(G, return_index=True); h = h[at].astype(float)
    fw = Transformer.from_crs(4326, 5179, always_xy=True); G = shapely.transform(G, lambda c: np.stack(fw.transform(c[:, 0], c[:, 1]), 1)); ok = shapely.area(G) >= 18; G, h = G[ok], h[ok]
    c = shapely.get_coordinates(shapely.centroid(G)) // CELL
    for i, j in np.unique(c, axis=0):
        k = (c[:, 0] == i) & (c[:, 1] == j); pickle.dump((shapely.to_wkb(G[k]), h[k]), open(f'{out}/zen/{int(i)}_{int(j)}_{os.path.basename(f)[:-8]}.pkl', 'wb'), protocol=5)
    return len(G)


if __name__ == '__main__':
    os.makedirs(sys.argv[1] + '/zen', exist_ok=True)
    with Pool(3) as p: print('더한 건물', sum(p.imap_unordered(one, [(f, sys.argv[1]) for f in sorted(glob.glob(sys.argv[1] + '/ov/*.parquet'))])))
