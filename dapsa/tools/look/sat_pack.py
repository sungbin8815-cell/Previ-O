# 위성 색 그림(10km 칸, 10m 간격)을 WebP로. 값 = sqrt(반사율/0.4)×255, 0행이 북쪽
import numpy as np, glob, os, sys, time, json
from PIL import Image
from multiprocessing import Pool
S=os.environ['SCOUT']+'/'; OUT=sys.argv[1]; Q=int(sys.argv[2])
I=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../../kr/index.json'))['packs']; need={(a//40+x,b//40+y) for a,b,n in zip(I[::3],I[1::3],I[2::3]) for x in range(max(1,n//40)) for y in range(max(1,n//40))}
def one(f):
    ri,rj=map(int,os.path.basename(f)[:-4].split('_')); A=np.load(f,mmap_mode='r'); z=c=0
    for a in range(2):
        for b in range(2):
            k=(ri*2+a,rj*2+b)
            if k not in need: continue
            B=np.asarray(A[1000*(1-b):1000*(2-b),1000*a:1000*(a+1),:3]); 
            if B.max()==0: continue
            o=f'{OUT}/{k[0]}_{k[1]}.webp'; Image.fromarray(B).save(o,quality=Q,method=6); z+=os.path.getsize(o); c+=1
    return z,c
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); F=[f"{S}real/s2/{a.replace(chr(44),chr(95))}.npy" for a in sys.argv[3:]] or sorted(glob.glob(S+"real/s2/*.npy")); t=time.time(); z=c=0
    with Pool(3) as p:
        for a,b in p.imap_unordered(one,F,2): z+=a; c+=b
    print(c,f'{z/1e6:.1f}MB',round(time.time()-t))
