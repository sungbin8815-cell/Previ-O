# 위성 사진(Sentinel-2 분기 모음 2025년 4~6월)을 20km 칸마다 10m 간격으로 옮겨 담는다. 값은 반사율의 제곱근(1 = 반사율 .4)
import rasterio, numpy as np, os, sys, json, time, warnings; warnings.filterwarnings('ignore')
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_origin
from rasterio.enums import Resampling
from concurrent.futures import ThreadPoolExecutor
from multiprocessing import Pool
from pyproj import Transformer
os.environ.update(AWS_NO_SIGN_REQUEST='YES',GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE='/root/.ccr/ca-bundle.crt',GDAL_HTTP_MAX_RETRY='4',GDAL_HTTP_RETRY_DELAY='2',GDAL_CACHEMAX='256',VSI_CACHE='FALSE')
S=os.environ['SCOUT']+'/'; B='https://s3.us-west-2.amazonaws.com/us-west-2.opendata.source.coop/tge-labs/sentinel-2-quarterly-cloudless-mosaics/2025/Q2/'
# 한국을 덮는 위성 사진 네모(MGRS): 이름, 서쪽 남쪽 동쪽 북쪽
BOX={a.split()[0]:[float(v) for v in a.split()[1:]] for a in '''51SXA 124.11 36.12 125.25 37.04;51SXB 124.12 37.02 125.28 37.94;51SXT 124.08 33.42 125.17 34.34;51SXU 124.09 34.32 125.2 35.24;51SXV 124.1 35.22 125.22 36.14;51SYA 125.22 36.1 126.37 37.03;51SYB 125.25 37 126.41 37.93;51SYC 125.28 37.9 126.45 38.83;51SYS 125.13 32.5 126.23 33.42;51SYT 125.15 33.4 126.26 34.32;51SYU 125.17 34.3 126.3 35.22;51SYV 125.2 35.2 126.33 36.12;52SBB 125.77 32.5 126.87 33.42;52SBC 125.74 33.4 126.85 34.32;52SBD 125.7 34.3 126.83 35.22;52SBE 125.67 35.2 126.8 36.12;52SBF 125.63 36.1 126.78 37.03;52SBG 125.59 37 126.75 37.93;52SBH 125.55 37.9 126.73 38.83;52SCB 126.85 32.52 127.94 33.43;52SCC 126.83 33.42 127.93 34.34;52SCD 126.8 34.32 127.91 35.24;52SCE 126.78 35.22 127.9 36.14;52SCF 126.75 36.12 127.89 37.04;52SCG 126.72 37.02 127.88 37.94;52SCH 126.7 37.93 127.86 38.84;52SDC 127.91 33.43 129 34.34;52SDD 127.9 34.34 129 35.24;52SDE 127.89 35.24 129 36.14;52SDF 127.88 36.14 129 37.05;52SDG 127.86 37.04 129 37.95;52SDH 127.85 37.94 129 38.85;52SEC 129 33.43 130.09 34.34;52SED 129 34.34 130.1 35.24;52SEE 129 35.24 130.11 36.14;52SEF 129 36.14 130.13 37.05;52SEG 129 37.04 130.14 37.95;52SEH 129 37.94 130.15 38.85;52SFF 130.11 36.12 131.25 37.04;52SFG 130.12 37.02 131.28 37.94;52SGG 131.25 37 132.41 37.93;53SKB 131.59 37 132.75 37.93'''.split(';')}; bk=Transformer.from_crs(5179,4326,always_xy=True)
def one(r):
    i,j=r; o=f'{S}real/s2/{i}_{j}.npy'
    if os.path.exists(o): return 0
    X,Y=i*20000,j*20000; lo,la=bk.transform([X,X+20000,X,X+20000,X+10000],[Y,Y,Y+20000,Y+20000,Y+10000]); q=(min(lo),min(la),max(lo),max(la)); T=[k for k,b in BOX.items() if b[0]<q[2] and b[2]>q[0] and b[1]<q[3] and b[3]>q[1]]
    # 가운데가 가까운 사진부터
    T.sort(key=lambda k:abs((BOX[k][0]+BOX[k][2])/2-lo[4])+abs((BOX[k][1]+BOX[k][3])/2-la[4])); tr=from_origin(X,Y+20000,10,10)
    def band(b):
        out=np.zeros((2000,2000),np.float32); need=np.ones((2000,2000),bool)
        for k in T:
            for _ in range(3):
                try:
                    with rasterio.open(f'{B}{k}_0_0/{b}.tif') as f:
                        with WarpedVRT(f,crs='EPSG:5179',transform=tr,width=2000,height=2000,resampling=Resampling.bilinear,src_nodata=-32768,nodata=-32768) as v: a=v.read(1)
                    break
                except Exception as e: a=None; time.sleep(1)
            if a is None: print('못 받음',k,b,r,flush=True); continue
            m=need&(a>-30000); out[m]=a[m]; need&=~m
            if not need.any(): break
        return out
    with ThreadPoolExecutor(4) as ex: A=list(ex.map(band,('B04','B03','B02','B08')))
    np.save(o,(np.sqrt(np.clip(np.stack(A,-1)/4000,0,1))*255+.5).astype(np.uint8)); return 1
if __name__=='__main__':
    L=json.load(open(S+'kr/packs.json')); R=sorted({(l[0]//80,l[1]//80) for l in L})
    if len(sys.argv)>1: R=[tuple(map(int,a.split(','))) for a in sys.argv[1:]]
    t=time.time(); n=0
    with Pool(4) as p:
        for k in p.imap_unordered(one,R): n+=1; (n%20==0 or len(R)<9) and print(n,len(R),round(time.time()-t),flush=True)
