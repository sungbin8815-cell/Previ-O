# 쓰임 학습: 지도에 종류가 적힌 건물로 배워서, 그냥 「건물」이라고만 적힌 곳의 쓰임을 가린다
import numpy as np, pickle, glob, os, re, time, sys, lightgbm as lgb
from scipy.spatial import cKDTree
S=os.environ['SCOUT']+'/'; t0=time.time(); rng=np.random.default_rng(5)
# 배우는 갈래: 0 단독 1 빌라·주거 2 아파트 3 상가 4 사무·관공 5 공장·창고 6 학교 7 종교 8 비닐하우스 9 창고·차고 10 그 밖
GR={1:0,2:1,3:2,4:3,5:4,6:5,7:6,8:7,10:4,11:8,13:9,16:9}; NM=['단독','빌라','아파트','상가','사무','공장','학교','종교','비닐','헛간']
X=[];P=[];key=[]
for f in sorted(glob.glob(S+'real/feat/*.pkl')): d=pickle.load(open(f,'rb')); cols=d['cols']; X.append(d['M']); P.append(np.load(S+'real/pred/'+os.path.basename(f)[:-4]+'.npy')); key.append((f,len(d['h'])))
X=np.concatenate(X); P=np.concatenate(P); c={k:i for i,k in enumerate(cols)}; n=len(X); ty=X[:,c['type']].astype(int); y=np.array([GR.get(k,-1) for k in range(20)])[ty]; K=np.flatnonzero(y>=0); xy=X[:,[c['x'],c['y']]].astype(np.float64)*1000
U=np.flatnonzero((y<0)&(rng.random(n)<.03)); tree=cKDTree(xy[K]); dU=tree.query(xy[U])[0]
def near(idx,r,k=40):
    o=np.zeros((len(idx),11),np.float32)
    for s in range(0,len(idx),200000):
        q=idx[s:s+200000]; d,i=tree.query(xy[q],k=k,workers=4); w=(d>np.maximum(r[s:s+200000,None],.5))/(d+25.); t=y[K][i]
        for g in range(10): o[s:s+200000,g]=(w*(t==g)).sum(1)
        W=o[s:s+200000,:10].sum(1); o[s:s+200000,:10]/=np.maximum(W,1e-9)[:,None]; o[s:s+200000,10]=W
    return o
sub=np.concatenate([rng.permutation(np.flatnonzero(y[K]==g))[:30000] for g in range(10)]); K2=K[sub]; drop=('type','osm','x','y'); use=[i for i,k in enumerate(cols) if k not in drop]; mk=lambda q,r:np.concatenate([X[q][:,use],np.log(np.maximum(P[q],1))[:,None],near(q,r)],1); A=mk(K2,rng.choice(dU,len(K2))); names=[cols[i] for i in use]+['fl']+['k'+m for m in NM]+['kw']; cat=[names.index('land'),names.index('nm')]
g=(np.floor(xy[K2,0]/5000).astype(int)*7919+np.floor(xy[K2,1]/5000).astype(int)*104729)%4; cnt=np.bincount(y[K2],minlength=10); w=(cnt.max()/cnt)[y[K2]]**.35
par=dict(objective='multiclass',num_class=10,num_leaves=31,learning_rate=.12,verbose=-1,min_data_in_leaf=60,feature_fraction=.5,bagging_fraction=.7,bagging_freq=1,num_threads=1); m=g!=0
from multiprocessing import get_context
def fit(a): k=m if a==0 else np.ones(len(K2),bool); return lgb.train({**par,'seed':a},lgb.Dataset(A[k],y[K2][k],weight=w[k],categorical_feature=cat),[90,45,45,45][a]).model_to_string()   # 0번은 시험용, 나머지 셋은 평균해서 쓴다
with get_context('fork').Pool(4) as p_: MS=p_.map(fit,range(4),1)
b=lgb.Booster(model_str=MS[0]); q=b.predict(A[~m],num_threads=1); h=q.argmax(1); t=y[K2][~m]; print('맞힌 비율',round((h==t).mean(),3),round(time.time()-t0),flush=True)
for a in range(10): print(f'{NM[a]:4s} {np.sum(t==a):6d} 맞힘 {100*np.mean(h[t==a]==a):.0f}% | 헷갈린 것 {[(NM[k],round(100*np.mean(h[t==a]==k))) for k in np.argsort(-np.bincount(h[t==a],minlength=10)) if k!=a][:3]}')
B=b; im=B.feature_importance('gain'); print([(names[i],round(100*im[i]/im.sum(),1)) for i in np.argsort(-im)[:14]],flush=True)
if len(sys.argv)>1:
    idx=np.flatnonzero(y<0); N=near(idx,np.zeros(len(idx))); R=np.zeros((n,10),np.uint8); R[K,y[K]]=255
    BB=[lgb.Booster(model_str=v) for v in MS[1:]]
    def part(s): q=idx[s:s+120000]; Z=np.concatenate([X[q][:,use],np.log(np.maximum(P[q],1))[:,None],N[s:s+120000]],1); return np.round(sum(v.predict(Z,num_threads=1) for v in BB)/3*255).astype(np.uint8)
    with get_context('fork').Pool(4) as p_: R[idx]=np.concatenate(p_.map(part,range(0,len(idx),120000),1))
    print('적용',round(time.time()-t0),flush=True)
    os.makedirs(S+'real/use',exist_ok=True); at=0
    for f,k in key: np.save(S+'real/use/'+os.path.basename(f)[:-4]+'.npy',R[at:at+k]); at+=k
    print('가린 쓰임',{NM[k]:round(100*v/len(idx),1) for k,v in enumerate(np.bincount(R[idx].argmax(1),minlength=10))}); print('끝',round(time.time()-t0))
