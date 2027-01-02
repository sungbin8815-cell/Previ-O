#!/usr/bin/env python3
"""전국 답사 지도 1단계: OpenStreetMap 전국 파일(.osm.pbf)에서 쓸 요소를 뽑아 10km 칸마다 나눠 둔다.

쓰는 법: python3 korea_read.py south-korea-latest.osm.pbf 작업폴더
"""
import os, pickle, sys, time
import numpy as np, osmium
from pyproj import Transformer

CELL, PAD = 10000, 60
AREA = ['building', 'building:part', 'natural', 'leisure', 'landuse', 'waterway', 'amenity', 'man_made', 'power']
KEYS = AREA + ['highway', 'railway', 'shop', 'tourism', 'place', 'barrier', 'office', 'historic']
KEEP = {'building', 'building:part', 'building:levels', 'building:min_level', 'height', 'min_height', 'location', 'layer', 'bridge', 'tunnel', 'indoor', 'area', 'lanes',
        'highway', 'railway', 'natural', 'leisure', 'landuse', 'waterway', 'amenity', 'shop', 'tourism', 'place', 'name', 'population',
        # 생김새(korea_look.py가 쓴다)
        'building:colour', 'building:material', 'roof:shape', 'roof:colour', 'roof:material', 'roof:levels', 'roof:height', 'start_date', 'religion', 'office', 'historic', 'man_made', 'power', 'barrier',
        'parking', 'service', 'surface', 'oneway', 'width', 'footway', 'cycleway', 'crossing', 'crossing:markings', 'crossing:island', 'traffic_signals:direction', 'direction', 'junction', 'ref', 'sport', 'crop', 'residential', 'generator:source', 'shelter', 'building:flats', 'maxspeed', 'lit', 'material', 'fence_type', 'substance', 'content'}
# 면으로 둘 땅 쓰임, 점으로 둘 거리 시설, 선으로 둘 담장·가로수·송전선
LAND = {'landuse': {'residential', 'industrial', 'commercial', 'retail', 'farmland', 'farmyard', 'greenhouse_horticulture', 'construction', 'brownfield', 'railway', 'military', 'religious', 'plant_nursery', 'quarry', 'port', 'orchard', 'salt_pond', 'education'},
        'amenity': {'school', 'university', 'college', 'kindergarten', 'hospital', 'parking', 'place_of_worship', 'fuel', 'bus_station', 'marketplace', 'townhall', 'police', 'fire_station'},
        'leisure': {'playground', 'pitch', 'sports_centre', 'stadium', 'swimming_pool', 'track'}, 'power': {'substation', 'plant'}, 'man_made': {'storage_tank', 'silo', 'chimney', 'water_tower', 'gasometer', 'pier', 'breakwater'}}
SPOT = {'highway': {'crossing', 'traffic_signals', 'bus_stop', 'street_lamp'}, 'railway': {'subway_entrance'}, 'power': {'tower', 'pole', 'portal'}, 'man_made': {'chimney', 'mast', 'tower', 'lighthouse', 'water_tower'},
        'amenity': {'place_of_worship', 'fuel', 'school', 'hospital', 'police', 'fire_station', 'townhall', 'kindergarten', 'university', 'bank', 'marketplace'}, 'barrier': {'bollard', 'toll_booth'}}
ROW = {'barrier': {'wall', 'fence', 'hedge', 'retaining_wall', 'city_wall', 'guard_rail'}, 'natural': {'tree_row'}, 'power': {'line', 'minor_line'}, 'man_made': {'pier', 'breakwater'}}
pick = lambda t, D: any(t.get(k) in v for k, v in D.items())
NAMED = ('natural', 'leisure', 'landuse', 'waterway', 'building', 'building:part', 'highway', 'railway', 'amenity', 'shop', 'tourism', 'place')   # 이름을 지도에 적을 점
WET = {'water', 'riverbank'}; GREEN = {'wood', 'grassland', 'scrub', 'heath', 'wetland', 'beach', 'sand'}


def want(t):
    if t.get('building', 'no') != 'no' or t.get('building:part', 'no') != 'no': return 'b'
    if t.get('natural') in WET or t.get('waterway') == 'riverbank' or t.get('landuse') in ('reservoir', 'basin'): return 'w'
    if t.get('natural') in GREEN or t.get('leisure') in ('park', 'garden', 'pitch', 'golf_course') or t.get('landuse') in ('grass', 'forest', 'meadow', 'farmland', 'orchard', 'recreation_ground', 'cemetery'): return 'g'


def main():
    pbf, out = sys.argv[1:3]; os.makedirs(out + '/cells', exist_ok=True)
    fw = Transformer.from_crs(4326, 5179, always_xy=True); cells, buf, count, t0 = {}, [], {}, time.time()

    def flush():
        """모아 둔 요소를 한꺼번에 좌표로 바꾸고, 걸치는 칸마다 넣는다"""
        if not buf: return
        allp = np.array([p for e in buf for r in e[2] for p in r]); X, Y = fw.transform(allp[:, 0], allp[:, 1]); xy = np.round(np.stack([X, Y], 1), 2); at = 0
        for k, t, rings, refs in buf:
            R = []
            for r in rings: R.append(xy[at:at + len(r)]); at += len(r)
            a, b = R[0].min(0), R[0].max(0); pad = 0 if k in 'ncs' else PAD; e = (k, t, R, refs)
            for i in range(int((a[0] - pad) // CELL), int((b[0] + pad) // CELL) + 1):
                for j in range(int((a[1] - pad) // CELL), int((b[1] + pad) // CELL) + 1): cells.setdefault((i, j), []).append(e)
        buf.clear()
        for (i, j), L in cells.items():
            with open(f'{out}/cells/{i}_{j}.pkl', 'ab') as f: pickle.dump(L, f, protocol=5)
        cells.clear()

    def put(k, t, rings, refs=None):
        count[k] = count.get(k, 0) + 1; buf.append((k, {a: b for a, b in t.items() if a in KEEP}, rings, refs))
        if len(buf) >= 250000: flush(); print(round(time.time() - t0), count, flush=True)

    F = osmium.filter.KeyFilter; pts = lambda r: [(n.lon, n.lat) for n in r if n.location.valid()]
    for o in osmium.FileProcessor(pbf).with_areas(F(*AREA)).with_filter(F(*KEYS)):
        t = dict(o.tags)
        if o.is_node():
            if t.get('natural') == 'tree' or ('name' in t and any(k in t for k in NAMED)): put('n', t, [[(o.location.lon, o.location.lat)]])
            if pick(t, SPOT): put('s', t, [[(o.location.lon, o.location.lat)]], [o.id])
        elif o.is_way():
            if pick(t, ROW) and 'highway' not in t:
                g = pts(o.nodes)
                if len(g) > 1: put('v', t, [g])
            if 'highway' in t or 'railway' in t or t.get('natural') == 'coastline':
                L = [(n.lon, n.lat, n.ref) for n in o.nodes if n.location.valid()]
                if len(L) > 1: put('c' if t.get('natural') == 'coastline' else 'l', t, [[p[:2] for p in L]], [p[2] for p in L])
        elif o.is_area() and (want(t) or pick(t, LAND)):
            k = want(t); u = pick(t, LAND)
            for r in o.outer_rings():
                g = pts(r)
                if len(g) > 3:
                    R = [g] + [q for q in (pts(h) for h in o.inner_rings(r)) if len(q) > 3]
                    if k: put(k, t, R)
                    if u: put('u', t, R)
    flush(); print('끝', round(time.time() - t0), count, len(os.listdir(out + '/cells')))


if __name__ == '__main__': main()
