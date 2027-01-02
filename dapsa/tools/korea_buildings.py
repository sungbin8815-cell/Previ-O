#!/usr/bin/env python3
"""전국 답사 지도: Overture Maps의 건물 윤곽(OpenStreetMap + Microsoft 등)에서 한국 둘레만 받아 둔다.

준비:   pip install pyarrow shapely pyproj numpy
쓰는 법: python3 korea_buildings.py 작업폴더 [릴리스]
"""
import concurrent.futures as cf, os, sys, time
import pyarrow as pa, pyarrow.compute as pc, pyarrow.fs as fs, pyarrow.parquet as pq

BOX = (124.5, 33.0, 131.95, 38.65)
COLS = ['names', 'sources', 'height', 'min_height', 'num_floors', 'min_floor', 'is_underground', 'class', 'geometry', 'has_parts', 'bbox']


def main():
    out, rel = sys.argv[1], (sys.argv + ['2026-12-16.0'])[2] if len(sys.argv) > 2 else '2026-12-16.0'; os.makedirs(out + '/ov', exist_ok=True); t = time.time()
    ca = os.environ.get('SSL_CERT_FILE') or os.environ.get('REQUESTS_CA_BUNDLE'); s3 = fs.S3FileSystem(anonymous=True, region='us-west-2', proxy_options=os.environ.get('HTTPS_PROXY') or None, **({'tls_ca_file_path': ca} if ca else {}))
    files = [f.path for f in s3.get_file_info(fs.FileSelector(f'overturemaps-us-west-2/release/{rel}/theme=buildings/type=building')) if f.size]
    def look(p):
        m = pq.ParquetFile(s3.open_input_file(p)).metadata; at = {m.schema.column(i).path: i for i in range(m.num_columns)}; L = []
        for g in range(m.num_row_groups):
            s = lambda n: m.row_group(g).column(at[n]).statistics
            if s('bbox.xmin').min <= BOX[2] and s('bbox.xmax').max >= BOX[0] and s('bbox.ymin').min <= BOX[3] and s('bbox.ymax').max >= BOX[1]: L.append((p, g))
        return L
    with cf.ThreadPoolExecutor(24) as ex: G = [g for L in ex.map(look, files) for g in L]
    def get(a):
        n, (p, g) = a; f = f'{out}/ov/{n:04d}.parquet'
        if os.path.exists(f): return 0
        T = pq.ParquetFile(s3.open_input_file(p), pre_buffer=True).read_row_group(g, columns=COLS); b = T['bbox'].combine_chunks()
        keep = pc.and_(pc.and_(pc.less_equal(b.field('xmin'), BOX[2]), pc.greater_equal(b.field('xmax'), BOX[0])), pc.and_(pc.less_equal(b.field('ymin'), BOX[3]), pc.greater_equal(b.field('ymax'), BOX[1])))
        T = T.filter(keep); pq.write_table(T, f + '.part'); os.replace(f + '.part', f); return T.num_rows
    with cf.ThreadPoolExecutor(6) as ex: n = sum(ex.map(get, enumerate(G)))
    print('묶음', len(G), '건물', n, round(time.time() - t), '초')


if __name__ == '__main__': main()
