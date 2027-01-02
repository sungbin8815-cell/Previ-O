# 지금 묶음(kr/*.bin)을 풀어 건물 표로 만든다
import gzip, numpy as np, json, os, pickle, sys, time
from multiprocessing import Pool
S=os.environ['SCOUT']+'/'; K=os.path.dirname(os.path.abspath(__file__))+'/../../kr/'; T=250
def ints(b):
    b=np.frombuffer(b,np.uint8); end=np.flatnonzero(b<128); st=np.concatenate([[0],end[:-1]+1]); n=end-st+1; v=np.zeros(len(end),np.uint64)
    for k in range(int(n.max())): m=n>k; v[m]|=(b[st[m]+k]&np.uint8(127)).astype(np.uint64)<<np.uint64(7*k)
    z=v.astype(np.int64); return np.where(z&1,-((z+1)>>1),z>>1)
def decode(k):
    z=gzip.decompress(open(K+k+'.bin','rb').read()); n=int.from_bytes(z[:4],'little'); V=ints(z[4:4+n]); S_=z[4+n:].decode().split('\n'); i0,j0,m=int(V[1]),int(V[2]),int(V[3]); N=m*5+3; p=4; H=V[p:p+N*N].reshape(N,N).cumsum(0).cumsum(1); p+=N*N
    nb=int(V[p]); p+=1; L=V.tolist(); lx=ly=0; B=[]; s=0; X0,Y0=i0*T,j0*T
    for _ in range(nb):
        f=L[p]; h=L[p+1]; p+=2; low=0; name=''; r=1
        if f&8: low=L[p]; p+=1
        if f&16: name=S_[s]; s+=1
        if f&32: r=L[p]; p+=1
        R=[]
        for q in range(r):
            c=L[p]; p+=1; a=V[p:p+2*c].reshape(c,2).copy(); p+=2*c; a[0]+=(lx,ly); lx,ly=int(a[0,0]),int(a[0,1]); R.append(a.cumsum(0))
        B.append((f,h,low,name,R))
    return dict(key=k,i0=i0,j0=j0,n=m,H=H,B=B,L=L,V=V,p=p,S=S_,s=s)
def table(k):
    """열: x y 넓이 높이 근거 바닥 아파트 둘레 꼭짓점수 | 긴변 짧은변 방향(긴 변, 라디안) 직사각형 비율"""
    d=decode(k); X0,Y0=d['i0']*T,d['j0']*T; o=np.zeros((len(d['B']),13)); nm=[]; C=[]; off=[0]
    for i,(f,h,low,name,R) in enumerate(d['B']):
        a=R[0]*.2; x,y=a[:,0],a[:,1]; x2,y2=np.roll(x,-1),np.roll(y,-1); cr=x*y2-x2*y; A=cr.sum()/2
        cx,cy=(((x+x2)*cr).sum()/6/A,((y+y2)*cr).sum()/6/A) if A else (x.mean(),y.mean()); ar=abs(A); dx,dy=x2-x,y2-y; l=np.hypot(dx,dy); m=l>.3; u=np.stack([dx[m]/l[m],dy[m]/l[m]],1)
        p=a@u.T; q=a@np.stack([-u[:,1],u[:,0]]); w=np.ptp(p,0); v=np.ptp(q,0); g=int(np.argmin(w*v)) if len(w) else 0; W,V,an=(w[g],v[g],np.arctan2(u[g,1],u[g,0])) if len(w) else (1,1,0)
        if W<V: W,V,an=V,W,an+np.pi/2
        for q in R[1:]: b=q*.2; ar-=abs((b[:,0]*np.roll(b[:,1],-1)-np.roll(b[:,0],-1)*b[:,1]).sum()/2)
        o[i]=(cx+X0,cy+Y0,ar,h/10,f&3,low/10,f>>2&1,l.sum(),len(a),W,V,an%np.pi,abs(A)/max(W*V,.1)); nm.append(name); C.append(R[0]+(X0*5,Y0*5)); off.append(off[-1]+len(a))
    pickle.dump((o,nm,np.concatenate(C).astype(np.int32) if C else np.zeros((0,2),np.int32),np.array(off)),open(f'{S}real/base/{k}.pkl','wb')); return len(o)
if __name__=='__main__':
    I=json.load(open(K+'index.json'))['packs']; P=['_'.join(map(str,I[n:n+3])) for n in range(0,len(I),3)]; t=time.time(); P.sort(key=lambda k:-os.path.getsize(K+k+'.bin')); n=0
    if len(sys.argv)>1: P=P[int(sys.argv[1])::int(sys.argv[2])]
    with Pool(2) as p:
        for c in p.imap_unordered(table,P,4): n+=c
    print(len(P),n,round(time.time()-t))
