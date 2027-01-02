# 높이 학습에 쓸 것: 늦가을 위성 사진(그림자)과 30m 표면 높이(Copernicus DEM)
import sys; sys.argv=[sys.argv[0]]
import sat as s, numpy as np, os, time, json, math, rasterio
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_origin
from rasterio.enums import Resampling
from multiprocessing import Pool
S=s.S; Q='https://s3.us-west-2.amazonaws.com/us-west-2.opendata.source.coop/tge-labs/sentinel-2-quarterly-cloudless-mosaics/2025/Q4/'
D='https://copernicus-dem-30m.s3.amazonaws.com/'
def one(r):
    i,j=r; X,Y=i*20000,j*20000; lo,la=s.bk.transform([X,X+20000,X,X+20000,X+10000],[Y,Y,Y+20000,Y+20000,Y+10000]); q=(min(lo),min(la),max(lo),max(la)); o=f'{S}real/q4/{i}_{j}.npy'; e=f'{S}real/dsm/{i}_{j}.npy'
    if not os.path.exists(e):
        H=np.zeros((800,800),np.float32)
        for a in range(math.floor(q[1]),math.floor(q[3])+1):
            for b in range(math.floor(q[0]),math.floor(q[2])+1):
                n=f'Copernicus_DSM_COG_10_N{a:02d}_00_E{b:03d}_00_DEM'
                for t in range(3):
                    try:
                        with rasterio.open(f'{D}{n}/{n}.tif') as f:
                            with WarpedVRT(f,crs='EPSG:5179',transform=from_origin(X,Y+20000,25,25),width=800,height=800,resampling=Resampling.bilinear,src_nodata=-9999,nodata=-9999) as v: A=v.read(1)
                        m=(A>-900)&(H==0); H[m]=A[m]; break
                    except Exception as x:
                        if '404' in str(x) or 'not exist' in str(x): break
                        time.sleep(1)
        np.save(e,H)
    if not os.path.exists(o):
        T=[k for k,b in s.BOX.items() if b[0]<q[2] and b[2]>q[0] and b[1]<q[3] and b[3]>q[1]]; T.sort(key=lambda k:abs((s.BOX[k][0]+s.BOX[k][2])/2-lo[4])+abs((s.BOX[k][1]+s.BOX[k][3])/2-la[4])); L=[]
        for b in ('B04','B08'):
            out=np.zeros((2000,2000),np.float32); need=np.ones((2000,2000),bool)
            for k in T:
                a=None
                for t in range(3):
                    try:
                        with rasterio.open(f'{Q}{k}_0_0/{b}.tif') as f:
                            with WarpedVRT(f,crs='EPSG:5179',transform=from_origin(X,Y+20000,10,10),width=2000,height=2000,resampling=Resampling.bilinear,src_nodata=-32768,nodata=-32768) as v: a=v.read(1)
                        break
                    except Exception as x: time.sleep(1)
                if a is None: continue
                m=need&(a>-30000); out[m]=a[m]; need&=~m
                if not need.any(): break
            L.append(out)
        np.save(o,(np.sqrt(np.clip(np.stack(L,-1)/4000,0,1))*255+.5).astype(np.uint8))
    return 1
if __name__=='__main__':
    for d in ('q4','dsm'): os.makedirs(S+'real/'+d,exist_ok=True)
    L=json.load(open(S+'kr/packs.json')); R=sorted({(l[0]//80,l[1]//80) for l in L}); t=time.time(); n=0
    with Pool(4) as p:
        for k in p.imap_unordered(one,R): n+=1; n%20==0 and print(n,len(R),round(time.time()-t),flush=True)
