# 건물마다 높이를 짐작할 단서를 모은다(20km 칸씩)
import numpy as np, pickle, glob, json, os, sys, re, time, collections, shapely, pyarrow.parquet as pq
from multiprocessing import Pool
from scipy.spatial import cKDTree
from shapely import STRtree
S=os.environ['SCOUT']+'/'; T=250; ROOT=80; SIZE=20000
WIDTH=dict(motorway=14,trunk=14,primary=14,secondary=11,tertiary=9,unclassified=6,residential=6,living_street=5,service=4,road=5,busway=8)
TYPE={k:i+1 for i,g in enumerate(['house detached semidetached_house hut bungalow cabin farm_auxiliary shed barn','residential terrace dormitory','apartments','commercial retail supermarket kiosk','office government public civic','industrial warehouse factory manufacture hangar storage_tank','school university college kindergarten','church temple shrine mosque religious monastery chapel cathedral','hotel','hospital','greenhouse','train_station transportation','garage garages parking carport roof','construction','stadium sports_hall sports_centre','service toilets guardhouse gatehouse']) for k in g.split()}
LU={k:i+1 for i,k in enumerate(['residential','industrial','commercial','retail','farmland','school','university','hospital','military','construction','farmyard','greenhouse_horticulture','railway','religious','parking'])}
num=lambda v:(lambda m:float(m[1]) if m else 0)(re.match(r'\s*(\d+(\.\d+)?)',v or ''))
def cells(i,j):
    p=f'{S}kr2/cells/{i}_{j}.pkl'
    if os.path.exists(p):
        with open(p,'rb') as h:
            while True:
                try: yield from pickle.load(h)
                except EOFError: break
NAME=[('아파트|APT|맨션|자이|래미안|푸르지오|힐스테이트|롯데캐슬|e편한|이편한|더샵|아이파크|SK뷰|SK VIEW|센트레빌|휴먼시아|주공|LH|뜨란채|데시앙|위브|호반|스위첸|꿈에그린|포레나|하늘채|베르디움|리슈빌|어울림|코아루',1),(r'^\s*(제)?\d{2,4}\s*동\b|^\d{2,4}$',2),('빌딩|타워|빌$|B/?D|BLDG|Building|Tower|센터|프라자|플라자',3),('빌라|연립|빌리지|하이츠|주택',4),('오피스텔|레지던스|시티|팰리스',5),('학교|초등|유치원|어린이집',6),('교회|성당|사찰|[가-힣]사$',7),('공장|산업|물류|창고|정공|기계|테크',8),('호텔|모텔|여관|Hotel',9),('경로당|회관|마을|노인정',10),('관리|상가|경비|주차',11),('병원|의원',12),('구청|시청|군청|주민|면사무소|우체국|파출소|경찰|소방',13)]
def one(r):
    ri,rj=r; X0,Y0=ri*SIZE,rj*SIZE; I=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../../kr/index.json'))['packs']; K=[(I[n],I[n+1],I[n+2]) for n in range(0,len(I),3) if (I[n]//80,I[n+1]//80)==r]; D=[pickle.load(open(f'{S}real/base/{a}_{b}_{c}.pkl','rb')) for a,b,c in K]
    O=np.concatenate([d[0] for d in D]); nm=[n for d in D for n in d[1]]; n=len(O)
    if not n: return 0
    C=np.concatenate([d[2] for d in D])/5; off=np.concatenate([[0],np.cumsum(np.concatenate([np.diff(d[3]) for d in D]))]); P=shapely.polygons([shapely.linearrings(C[off[i]:off[i+1]]) if off[i+1]-off[i]>2 else shapely.linearrings([(0,0),(0,1),(1,1)]) for i in range(n)]); xy=O[:,:2]
    # 둘레 건물(옆 칸 것도)
    A=np.load(S+'real/all.npy',mmap_mode='r'); m=(A[:,0]>X0-400)&(A[:,0]<X0+SIZE+400)&(A[:,1]>Y0-400)&(A[:,1]<Y0+SIZE+400); N=np.asarray(A[m][:,:9]); t=cKDTree(N[:,:2])
    F={}
    for d in (30,80,200): F[f'n{d}']=t.query_ball_point(xy,d,return_length=True)
    dd,ii=t.query(xy,k=min(9,len(N))); ii=ii.reshape(n,-1); dd=dd.reshape(n,-1); na=N[:,2][np.minimum(ii,len(N)-1)]; F['na']=np.median(na[:,1:],1) if na.shape[1]>1 else O[:,2]; F['nd']=dd[:,1] if dd.shape[1]>1 else np.full(n,999.); F['napt']=N[:,6][np.minimum(ii,len(N)-1)][:,1:].mean(1) if na.shape[1]>1 else np.zeros(n)
    # 표시: 지도의 건물과 자리·넓이가 같은 것
    L=[e for a in range(2) for b in range(2) for e in cells(ri*2+a,rj*2+b)]; B=[]; BT=[]; U=[]; UT=[]; W=[]; WT=[]
    for k,tg,R,_ in L:
        if k=='b': B.append(R[0]); BT.append(tg)
        elif k=='u':
            c=LU.get(tg.get('landuse') or '') or LU.get(tg.get('amenity') or '')
            if c: U.append(R[0]); UT.append(c)
        elif k=='l' and tg.get('highway','').replace('_link','') in WIDTH and tg.get('tunnel','no')=='no': W.append(R[0]); WT.append(max(WIDTH[tg['highway'].replace('_link','')],num(tg.get('lanes'))*3.2))
    F['type']=np.zeros(n); F['year']=np.zeros(n); tags=[None]*n
    if B:
        cx=[]
        for a in B:
            x,y=a[:,0]-X0,a[:,1]-Y0; x2,y2=np.roll(x,-1),np.roll(y,-1); cr=x*y2-x2*y; q=cr.sum()/2; cx.append(((x+x2)*cr).sum()/6/q+X0 if q else a[:,0].mean()); cx.append(((y+y2)*cr).sum()/6/q+Y0 if q else a[:,1].mean())
        d,i=cKDTree(np.array(cx).reshape(-1,2)).query(xy); ok=d<1.2
        for a in np.flatnonzero(ok): g=BT[i[a]]; tags[a]=g; F['type'][a]=TYPE.get(g.get('building') if g.get('building','no')!='no' else g.get('building:part'),0); y=num(g.get('start_date','')[:4]); F['year'][a]=y if 1900<y<2028 else 0
    F['osm']=np.array([x is not None for x in tags],float); F['land']=np.zeros(n)
    if U:
        u=STRtree(shapely.polygons([shapely.linearrings(a) for a in U])); a,b=u.query(shapely.points(xy),'within'); ar=shapely.area(u.geometries); od=np.argsort(-ar[b]); F['land'][a[od]]=np.array(UT)[b[od]]
    F['rd']=np.full(n,99.); F['rw']=np.zeros(n); F['rmax']=np.zeros(n); F['rbig']=np.full(n,500.)
    if W:
        G=np.array([shapely.linestrings(a) for a in W]); WT=np.array(WT); u=STRtree(G); (a,b),d=u.query_nearest(P,max_distance=99,return_distance=True,all_matches=False); F['rd'][a]=d; F['rw'][a]=WT[b]; a,b=u.query(P,'dwithin',distance=25); np.maximum.at(F['rmax'],a,WT[b]); g=WT>=11
        if g.any(): u=STRtree(G[g]); (a,b),d=u.query_nearest(P,max_distance=500,return_distance=True,all_matches=False); F['rbig'][a]=d
    # 가게: 건물 안이나 12m 안
    F['poi']=np.zeros(n); F['pf']=np.zeros(n); pf=np.load(S+'real/poi.npz',allow_pickle=True); px=pf['xy']; m=(px[:,0]>=X0)&(px[:,0]<X0+SIZE)&(px[:,1]>=Y0)&(px[:,1]<Y0+SIZE); link=np.full(int(m.sum()),-1)
    if m.any(): u=STRtree(P); a,b=u.query_nearest(shapely.points(px[m]),max_distance=12,all_matches=False); np.add.at(F['poi'],b,1); np.maximum.at(F['pf'],b,pf['floor'][m][a]); link[a]=b
    # 위성 사진과 표면 높이
    q2=np.load(f'{S}real/s2/{ri}_{rj}.npy'); q4=np.load(f'{S}real/q4/{ri}_{rj}.npy'); H=np.load(f'{S}real/dsm/{ri}_{rj}.npy')
    def at(M,c,x,y): return M[np.clip(((Y0+SIZE-y)/c).astype(int),0,M.shape[0]-1),np.clip(((x-X0)/c).astype(int),0,M.shape[1]-1)]
    x,y=xy.T; hw=O[:,10]/2; az=np.radians(-20)     # 늦가을 오전 11시의 그림자는 북북서로 진다
    v=at(q2,10,x,y).astype(float)
    for k,c in enumerate('RGBN'): F['s'+c]=v[:,k]
    from scipy.ndimage import uniform_filter
    l4=uniform_filter(q4[...,0].astype(np.float32),21); b0=at(l4,10,x,y); F['l4']=b0
    for d in (0,12,24,36,50,70,95): F[f'h{d}']=at(q4[...,0],10,x+np.sin(az)*(d+hw),y+np.cos(az)*(d+hw))-b0; F[f'k{d}']=at(q4[...,1],10,x+np.sin(az)*(d+hw),y+np.cos(az)*(d+hw)).astype(float)
    F['hs']=at(q4[...,0],10,x-np.sin(az)*15,y-np.cos(az)*15)-b0
    from scipy.ndimage import minimum_filter,maximum_filter
    z=at(H,25,x,y); F['d3']=at(maximum_filter(H,3),25,x,y)-at(minimum_filter(H,5),25,x,y); F['d9']=z-at(minimum_filter(H,9),25,x,y); F['d15']=z-at(minimum_filter(H,15),25,x,y); F['dm']=z-at(uniform_filter(H,9),25,x,y); F['dp']=at(maximum_filter(H,3),25,x,y)-at(uniform_filter(H,13),25,x,y)
    gz=np.hypot(*np.gradient(uniform_filter(H,9),25)); F['slope']=at(gz,25,x,y); F['z']=z
    F['nm']=np.array([next((c for r_,c in NAME if re.search(r_,a)),14) if a else 0 for a in nm],float)
    for k,c in (('area',2),('peri',7),('nv',8),('W',9),('V',10),('rect',12),('apt',6),('low',5)): F[k]=O[:,c]
    F['ang']=np.minimum(O[:,11]%np.pi,np.pi-O[:,11]%np.pi); F['x']=x/1000; F['y']=y/1000
    cols=sorted(F); M=np.stack([np.asarray(F[c],np.float32) for c in cols],1); at_=np.concatenate([[0],np.cumsum([len(d[0]) for d in D])])
    pickle.dump(dict(cols=cols,M=M,h=O[:,3],src=O[:,4].astype(np.int8),xy=xy,packs=K,at=at_,tags=tags,link=link,poi=np.flatnonzero(m)),open(f'{S}real/feat/{ri}_{rj}.pkl','wb'),protocol=5); return n
if __name__=='__main__':
    os.makedirs(S+'real/feat',exist_ok=True); I=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../../kr/index.json'))['packs']; R=sorted({(I[n]//80,I[n+1]//80) for n in range(0,len(I),3)}); R=[r for r in R if not os.path.exists(f'{S}real/feat/{r[0]}_{r[1]}.pkl')]
    if len(sys.argv)>1: R=[tuple(map(int,a.split(','))) for a in sys.argv[1:]]
    sz=lambda r:sum(os.path.getsize(f) for f in glob.glob(f'{S}kr2/cells/{r[0]*2}_{r[1]*2}.pkl')); R.sort(key=lambda r:-sz(r)); t=time.time(); n=c=0
    with Pool(4,maxtasksperchild=6) as p:
        for k in p.imap_unordered(one,R): n+=k; c+=1; (c%20==0 or len(R)<9) and print(c,len(R),n,round(time.time()-t),flush=True)
    print('끝',n,round(time.time()-t))
