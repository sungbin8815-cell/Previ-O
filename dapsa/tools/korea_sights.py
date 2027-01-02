#!/usr/bin/env python3
"""전국 답사 지도: 넓이나 선으로 그려진 명소(해수욕장, 궁, 공원, 섬, 산)의 이름과 가운데를 뽑는다. 쓰는 법: python3 korea_sights.py 전국.osm.pbf 작업폴더"""
import pickle, sys
import osmium, shapely
from pyproj import Transformer

KEYS = ('tourism', 'leisure', 'natural', 'historic', 'place', 'amenity')
WANT = dict(tourism={'attraction', 'museum', 'viewpoint', 'theme_park', 'zoo', 'aquarium', 'gallery'}, leisure={'park', 'stadium', 'nature_reserve'}, natural={'beach', 'peak', 'cape'}, place={'island'}, amenity={'marketplace', 'university'})


def main():
    fw = Transformer.from_crs(4326, 5179, always_xy=True); wkb = osmium.geom.WKBFactory(); out = []
    for o in osmium.FileProcessor(sys.argv[1]).with_areas(osmium.filter.KeyFilter(*KEYS)).with_filter(osmium.filter.KeyFilter(*KEYS)).with_filter(osmium.filter.KeyFilter('name')):
        if not o.is_area(): continue
        t = dict(o.tags)
        if not ('historic' in t and t['historic'] not in ('tomb', 'grave') or any(t.get(k) in v for k, v in WANT.items())): continue
        try: g = shapely.from_wkb(bytes.fromhex(wkb.create_multipolygon(o)))
        except RuntimeError: continue
        p = max(shapely.get_parts(g), key=lambda q: q.area).representative_point(); x, y = fw.transform(p.x, p.y); out.append((t, x, y, g.area * 1e10))
    pickle.dump(out, open(sys.argv[2] + '/sights.pkl', 'wb')); print('명소', len(out))


if __name__ == '__main__': main()
