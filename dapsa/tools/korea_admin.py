#!/usr/bin/env python3
"""전국 답사 지도: 시도(4)·시군구(6)·일반구/읍면동(7, 8) 경계를 뽑아 둔다. 쓰는 법: python3 korea_admin.py 전국.osm.pbf 작업폴더"""
import pickle, sys
import osmium, shapely
from pyproj import Transformer


def main():
    fw = Transformer.from_crs(4326, 5179, always_xy=True); wkb = osmium.geom.WKBFactory(); out = []
    F = osmium.filter.KeyFilter('admin_level')
    for o in osmium.FileProcessor(sys.argv[1]).with_areas(F).with_filter(F):
        if not o.is_area() or o.tags.get('boundary') != 'administrative' or o.tags.get('admin_level') not in ('2', '4', '6', '7', '8'): continue
        try: g = shapely.from_wkb(bytes.fromhex(wkb.create_multipolygon(o)))
        except RuntimeError: continue
        out.append((int(o.tags['admin_level']), o.tags.get('name', ''), shapely.make_valid(shapely.transform(g, lambda a: __import__('numpy').stack(fw.transform(a[:, 0], a[:, 1]), 1)))))
    pickle.dump(out, open(sys.argv[2] + '/admin.pkl', 'wb'))
    from collections import Counter; print(Counter(a[0] for a in out), [a[1] for a in out if a[0] == 4])


if __name__ == '__main__': main()
