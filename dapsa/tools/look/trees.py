# 나무 높이 자료(Meta CHM v2, 약 1m)에서 도시 조각의 나무 꼭대기를 뽑는다. 5km 칸씩
import rasterio, numpy as np, os, sys, json, time, pickle, warnings; warnings.filterwarnings('ignore')
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_origin
from rasterio.enums import Resampling
from scipy import ndimage as nd
from multiprocessing import Pool
from pyproj import Transformer
import math
os.environ.update(AWS_NO_SIGN_REQUEST='YES',GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CURL_CA_BUNDLE='/root/.ccr/ca-bundle.crt',GDAL_HTTP_MAX_RETRY='4',GDAL_HTTP_RETRY_DELAY='2',GDAL_CACHEMAX='300')
S=os.environ['SCOUT']+'/'; B='https://s3.us-west-2.amazonaws.com/us-west-2.opendata.source.coop/tge-labs/meta-chm-v2/chm/'; M=5000
bk=Transformer.from_crs(5179,4326,always_xy=True)
def quad(lo,la,z=10):
    n=2**z; x=int((lo+180)/360*n); y=int((1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n); return ''.join(str((x>>i&1)|(y>>i&1)<<1) for i in range(z-1,-1,-1))
def one(a):
    (i,j),T=a; o=f'{S}real/tree/{i}_{j}.npz'
    if os.path.exists(o): return 0,0
    X,Y=i*M,j*M; P=20; N=M+2*P; lo,la=bk.transform([X-P,X+M+P,X-P,X+M+P],[Y-P,Y-P,Y+M+P,Y+M+P]); Q={quad(p,q) for p,q in zip(lo,la)}; A=np.zeros((N,N),np.uint8); tr=from_origin(X-P,Y+M+P,1,1)
    for q in Q:
        for t in range(4):
            try:
                with rasterio.open(B+q+'.tif') as f:
                    with WarpedVRT(f,crs='EPSG:5179',transform=tr,width=N,height=N,resampling=Resampling.nearest,src_nodata=255,nodata=0) as v: A=np.maximum(A,v.read(1))
                break
            except Exception as e:
                if '404' in str(e) or 'does not exist' in str(e): break
                time.sleep(1+t)
        else: print('못 받음',q,a[0],flush=True); return 0,0
    A[A>45]=0; F=A.astype(np.float32); G=nd.gaussian_filter(F,1.2); mx=nd.maximum_filter(G,size=7); y,x=np.nonzero((G==mx)&(G>=2.2)); h=nd.maximum_filter(A,5)[y,x]; ex=x-P+.5; ny=M+P-y-.5; ok=(ex>=0)&(ex<M)&(ny>=0)&(ny<M)&(h>=3); ex,ny,h=ex[ok],ny[ok],h[ok]
    tx,ty=(ex//250).astype(int),(ny//250).astype(int); T=set(T); m=np.array([(X//250+a_,Y//250+b_) in T for a_,b_ in zip(tx,ty)],bool) if len(ex) else np.zeros(0,bool)
    # 조각마다 나무가 덮은 넓이와 평균 높이
    C=A[P:-P,P:-P][::-1]; C=C.reshape(20,250,20,250).transpose(0,2,1,3).reshape(20,20,-1); cov=(C>=3).mean(-1); mean=np.where(cov>0,(C*(C>=3)).sum(-1)/np.maximum(1,(C>=3).sum(-1)),0)
    np.savez_compressed(o,x=ex[m].astype(np.float32),y=ny[m].astype(np.float32),h=h[m].astype(np.uint8),cov=(cov*255).astype(np.uint8),mean=mean.astype(np.uint8)); return int(m.sum()),len(T)
# 250m 조각마다 건물 수를 세어, 건물이 8채 넘는 곳과 그 둘레를 고른다
def crowded():
    C={}
    for f in os.listdir(S+'real/base'):
        o,_=pickle.load(open(S+'real/base/'+f,'rb'))
        if len(o):
            u,c=np.unique(np.floor(o[:,:2]/250).astype(int),axis=0,return_counts=True)
            for a,b in zip(u.tolist(),c.tolist()): C[tuple(a)]=C.get(tuple(a),0)+b
    return C,{k for k,c in C.items() if c>=8}
if __name__=='__main__':
    os.makedirs(S+'real/tree',exist_ok=True); C,U=crowded(); V={k for k,c in C.items() if c>=20}; U=U|{(a+i,b+j) for a,b in V for i in (-1,0,1) for j in (-1,0,1)}; G={}
    for a,b in U: G.setdefault((a//20,b//20),[]).append((a,b))
    L=sorted(G.items(),key=lambda e:-len(e[1])); print('조각',len(U),'5km 칸',len(L),flush=True); n=t=0; t0=time.time()
    if len(sys.argv)>1: L=[(tuple(map(int,a.split(','))),G.get(tuple(map(int,a.split(','))),[])) for a in sys.argv[1:]]
    with Pool(4) as p:
        for q,(a,b) in enumerate(p.imap_unordered(one,L)): n+=a; t+=b; (q%50==0 or len(L)<9) and print(q,len(L),n,t,round(time.time()-t0),flush=True)
    print('끝',n,t,round(time.time()-t0))
