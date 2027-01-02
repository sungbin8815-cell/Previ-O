# 높이(층수) 학습: 지도에 층수나 높이가 적힌 건물로 배우고, 5km 덩어리로 나눠 시험한다
import numpy as np, pickle, glob, os, re, time, sys, lightgbm as lgb
from scipy.spatial import cKDTree
S=os.environ['SCOUT']+'/'; t0=time.time(); rng=np.random.default_rng(7); num=lambda v:(lambda m:float(m[1]) if m else 0)(re.match(r'\s*(\d+(\.\d+)?)',v or ''))
X=[];H=[];Q=[];T=[];US=[];key=[]
for f in sorted(glob.glob(S+'real/feat/*.pkl')):
    d=pickle.load(open(f,'rb')); cols=d['cols']; n=len(d['h']); lv=np.zeros(n,np.float32)
    for i in np.flatnonzero(d['src']>0):
        g=d['tags'][i]; l=num(g.get('building:levels')) if g else 0; lv[i]=l if 0<l<124 else min(123,max(1,(d['h'][i]-1)/(2.95 if d['M'][i,cols.index('apt')] else 3.6)))
    lv[d['h']>600]=0; X.append(d['M']); H.append(lv); Q.append(d['src']); key.append((f,n)); US.append(rng.random(n)<.03)
X=np.concatenate(X); L=np.concatenate(H); Q=np.concatenate(Q); pick=np.concatenate(US); c={k:i for i,k in enumerate(cols)}; print(X.shape,(L>0).sum(),round(time.time()-t0),flush=True)
xy=X[:,[c['x'],c['y']]].astype(np.float64)*1000; K=np.flatnonzero(L>0); U=np.flatnonzero((L==0)&pick); tree=cKDTree(xy[K]); lk=np.log(L[K]); ak=np.log(X[K,c['area']]+1); dU=tree.query(xy[U])[0]; print('모르는 건물에서 가장 가까운 아는 건물까지(m)',np.percentile(dU,[10,25,50,75,90]).round())
def near(idx,r,k=48):
    o=np.full((len(idx),4),np.nan,np.float32)
    for s in range(0,len(idx),200000):
        q=idx[s:s+200000]; d,i=tree.query(xy[q],k=k,workers=4); ok=d>np.maximum(r[s:s+200000,None],.5); w=ok/(d+20); h=lk[i]; W=w.sum(1); o[s:s+200000,0]=np.where(W>0,(w*h).sum(1)/np.maximum(W,1e-9),np.nan); o[s:s+200000,1]=np.where(ok.any(1),np.min(np.where(ok,d,1e9),1),np.nan); w2=w*np.exp(-np.abs(ak[i]-np.log(X[q,c['area']]+1)[:,None])*2.5); W=w2.sum(1); o[s:s+200000,2]=np.where(W>1e-6,(w2*h).sum(1)/np.maximum(W,1e-9),np.nan); w3=w*(X[K[i],c['apt']]==X[q,c['apt']][:,None]); W=w3.sum(1); o[s:s+200000,3]=np.where(W>1e-6,(w3*h).sum(1)/np.maximum(W,1e-9),np.nan)
    return o
r=rng.choice(dU,len(K)); NK=near(K,r); bad=[c['x'],c['y']]; use=[i for i in range(len(cols)) if i not in bad]; A=np.concatenate([X[K][:,use],NK],1); names=[cols[i] for i in use]+['kh','kd','ks','ka']
g=(np.floor(xy[K,0]/5000).astype(int)*7919+np.floor(xy[K,1]/5000).astype(int)*104729)%4; cat=[names.index('type'),names.index('land'),names.index('nm')]
# 적힌 건물이 치우쳐 있으므로(큰 건물, 몇몇 동네) 모르는 건물과 닮은 것을 더 무겁게 본다
pu=[i for i in use if cols[i] not in ('type','osm','nm','year','apt','poi','pf','low')]; P=lgb.train(dict(objective='binary',num_leaves=31,learning_rate=.1,verbose=-1,min_data_in_leaf=300,num_threads=1),lgb.Dataset(np.concatenate([X[K][:,pu],X[U][:,pu]]),np.r_[np.ones(len(K)),np.zeros(len(U))]),80); p=np.clip(P.predict(X[K][:,pu]),.02,.98); w=np.clip((1-p)/p*len(K)/len(U),.1,8); print('무게',np.percentile(w,[5,25,50,75,95]).round(2))
par=dict(objective='l1',num_leaves=63,learning_rate=.1,verbose=-1,min_data_in_leaf=60,feature_fraction=.6,bagging_fraction=.8,bagging_freq=1,lambda_l2=5,num_threads=1); pr=np.zeros(len(K))
def fold(k):
    m=g!=k if k<4 else np.ones(len(K),bool); b=lgb.train(par,lgb.Dataset(A[m],lk[m],weight=w[m],categorical_feature=cat),260); return b.model_to_string() if k>3 else b.predict(A[~m],num_threads=1)
from multiprocessing import get_context
with get_context('fork').Pool(4) as p_: out=p_.map(fold,range(5),1)
for k in range(4): pr[g==k]=out[k]
print('배움',round(time.time()-t0),flush=True)
def rule(a,ap): return np.where((ap>0)&(a>260),15,np.where(a<50,1,np.where(a<110,2,np.where(a<300,3,4))))
a=X[K,c['area']]; ap=X[K,c['apt']]; base=rule(a,ap); F=L[K]; pf=np.exp(pr)
def rep(n,m):
    if m.sum()<30: return
    e0,e1=np.abs(base[m]-F[m]),np.abs(pf[m]-F[m]); q0,q1=np.abs(np.log(base[m])-lk[m]),np.abs(pr[m]-lk[m]); W=w[m]; av=lambda v:(v*W).sum()/W.sum(); print(f'{n:14s} {m.sum():7d}채  실제 {av(F[m]):5.1f}층 | 지금 규칙 {av(base[m]):5.1f} 어긋남 {av(e0):5.2f}층 배율 {np.exp(av(q0)):.2f} | 학습 {av(pf[m]):5.1f} 어긋남 {av(e1):5.2f}층 배율 {np.exp(av(q1)):.2f} | 한 층 안 {100*av(e0<=1.01):.0f}% → {100*av(np.abs(np.round(pf[m])-F[m])<=1.01):.0f}%')
rep('모두',np.ones(len(K),bool)); rep('아파트>260',(ap>0)&(a>260)); rep('아파트 작음',(ap>0)&(a<=260))
for lo,hi in ((0,60),(60,120),(120,300),(300,800),(800,3000),(3000,1e9)): rep(f'{lo}~{hi:.0f}㎡',(ap==0)&(a>=lo)&(a<hi))
seoul=(X[K,c['x']]>935)&(X[K,c['x']]<975)&(X[K,c['y']]>1935)&(X[K,c['y']]<1965); rep('서울',seoul); rep('서울 300㎡+',seoul&(a>300)&(ap==0)); rep('12층 넘는',F>12)
print(round(time.time()-t0),flush=True); print('순위 상관',np.corrcoef(np.argsort(np.argsort(base)),np.argsort(np.argsort(lk)))[0,1].round(3),np.corrcoef(np.argsort(np.argsort(pr)),np.argsort(np.argsort(lk)))[0,1].round(3))
bins=[1,1.5,2,2.5,3,3.5,4,4.5,5,6,7,8,10,12,14,16,18,20,23,26,30,40,200]; cx=[];cy=[]
for a_,b_ in zip(bins,bins[1:]):
    m=(pf>=a_)&(pf<b_)
    if m.sum()>80: cx.append(np.average(pf[m],weights=w[m])); cy.append(np.average(F[m],weights=w[m]))
print('계산한 층 → 실제 평균',[(round(a_,1),round(b_,1)) for a_,b_ in zip(cx,cy)]); cx,cy=np.array(cx),np.maximum.accumulate(np.array(cy)); fix=lambda v:np.where(v<4.5,v,v+np.clip((v-4.5)/2,0,1)*(np.interp(v,cx,cy)-v)); v2=fix(pf); W=w; print('고친 뒤 평균',np.average(F,weights=W).round(2),np.average(pf,weights=W).round(2),np.average(v2,weights=W).round(2),'12층 넘는 곳',np.average(F[F>12],weights=W[F>12]).round(1),np.average(v2[F>12],weights=W[F>12]).round(1),'어긋남',np.average(np.abs(pf-F),weights=W).round(2),np.average(np.abs(v2-F),weights=W).round(2))
B=lgb.Booster(model_str=out[4]); im=B.feature_importance('gain'); od=np.argsort(-im)[:16]; print([(names[i],round(100*im[i]/im.sum(),1)) for i in od]); pickle.dump(dict(m=B.model_to_string(),names=names,use=use,cols=cols),open(S+'real/height.pkl','wb')); print('걸린 시간',round(time.time()-t0))
if len(sys.argv)>1: # 전국에 적용
    allp=np.zeros(len(X),np.float32); idx=np.flatnonzero(L==0); NN=near(idx,np.zeros(len(idx))); 
    def part(s): q=idx[s:s+150000]; return np.exp(B.predict(np.concatenate([X[q][:,use],NN[s:s+150000]],1),num_threads=1))
    with get_context('fork').Pool(4) as p_: allp[idx]=np.concatenate(p_.map(part,range(0,len(idx),150000),1))
    allp[idx]=fix(allp[idx]); allp[L>0]=L[L>0]; at=0
    os.makedirs(S+'real/pred',exist_ok=True)
    for f,n in key: np.save(S+'real/pred/'+os.path.basename(f)[:-4]+'.npy',allp[at:at+n]); at+=n
    v=allp[L==0]; print('모르는 건물 층수 분포',{k:round(100*np.mean((np.round(v)>=a)&(np.round(v)<=b)),1) for k,a,b in (('1',0,1),('2',2,2),('3',3,3),('4',4,4),('5',5,5),('6-10',6,10),('11-20',11,20),('21+',21,200))}); print('끝',round(time.time()-t0))
