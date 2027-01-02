# 가게 자료를 표로: 자리, 종류, 층, 이름
import os, pyarrow.parquet as pq, glob, numpy as np, re, struct
from pyproj import Transformer
S=os.environ['SCOUT']+'/'; fw=Transformer.from_crs(4326,5179,always_xy=True); X=[];Y=[];N=[];K=[];F=[];B=[];Q=[]
for f in sorted(glob.glob(S+'real/places/*.parquet')):
    t=pq.read_table(f,columns=['geometry','names','basic_category','confidence','brand','addresses','operating_status','sources'])
    for r in t.to_pylist():
        n=(r['names'] or {}).get('primary') or ''; a=r['addresses'] or []
        if not n or r['operating_status'] in ('permanently_closed','temporarily_closed') or not a or a[0].get('country') not in (None,'KR'): continue
        x,y=struct.unpack('<dd',r['geometry'][5:21]); 
        if not (124.5<x<132 and 33<y<38.7): continue
        s=(a[0].get('freeform') or ''); m=re.search(r'(지하|B|지)?\s*(\d{1,2})\s*(?:층|F\b)',s); fl=int(m[2])*(-1 if m[1] else 1) if m else 0
        if abs(fl)>70: fl=0
        X.append(x);Y.append(y);N.append(n);K.append(r['basic_category'] or '');F.append(fl);B.append(((r['brand'] or {}).get('names') or {}).get('primary') or '');Q.append((r['confidence'] or 0,len(s),s))
E_,N_=fw.transform(X,Y); np.savez_compressed(S+'real/poi.npz',xy=np.stack([E_,N_],1),name=np.array(N,object),kind=np.array(K,object),floor=np.array(F),brand=np.array(B,object),conf=np.array([q[0] for q in Q]),addr=np.array([q[2] for q in Q],object)); print(len(N),sum(1 for f in F if f),sum(1 for b in B if b))
