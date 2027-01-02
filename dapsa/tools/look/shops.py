# 가게 자료 둘을 합친다: Overture 장소(층·상표 있음)와 지도(OpenStreetMap)의 이름 있는 가게
import os, numpy as np, pickle, glob, re, collections, time
from scipy.spatial import cKDTree
S=os.environ['SCOUT']+'/'; t0=time.time(); d=np.load(S+'real/poi.npz',allow_pickle=True)
# 간판 갈래: 0 그 밖 1 음식점 2 카페·빵 3 술집 4 편의점 5 마트·식료 6 약국 7 병원·의원 8 학원·교육 9 미용 10 부동산 11 은행 12 옷·잡화 13 휴대폰·전자 14 자동차 15 운동 16 숙박 17 교회·종교 18 회사·사무 19 관공서 20 세탁·수선 21 노래방·놀이 22 주유소 23 꽃·선물 24 인테리어·자재 25 동물
RULE=[(6,'pharmacy|drugstore'),(4,'convenience'),(22,'gas_station|fuel|charging'),(2,'cafe|coffee|bakery|dessert|tea|ice_cream|donut|pastry|juice|confection'),(3,'bar$|^bar|pub|beer|izakaya|nightlife|nightclub|brewery|wine'),(21,'karaoke|arcade|internet_cafe|amusement|billiard|game|cinema|theat'),(1,'restaurant|food|pizza|chicken|noodle|bbq|barbecue|steak|burger|sushi|soup|diner|eat|seafood|buffet|kitchen'),(7,'hospital|clinic|doctor|dentist|medical|health|optic|physio|dermat|veterin_|acupunct|surgeon|pediatr'),(25,'veterin|pet_|animal|^pet'),(8,'school|education|tutor|college|academy|kindergarten|child|preschool|learning|library|driving_school|university'),(9,'hair|beauty|nail|barber|spa|salon|skin|massage|cosmetic|sauna|tattoo'),(10,'real_estate|estate_agent|property'),(11,'bank|atm|credit_union|financ|insurance'),(13,'mobile|phone|electronic|computer|telecom|appliance'),(14,'car_|auto|motor|tire|tyre|vehicle|car$|bicycle'),(15,'gym|fitness|sport|yoga|pilates|martial|golf|swim|dance|taekwondo|climbing'),(16,'hotel|motel|accommodation|guest_house|hostel|lodging|inn$'),(17,'church|worship|temple|religious|buddhist|cathedral|mosque'),(19,'government|townhall|police|post_office|fire|public|community|court|embassy|civic'),(20,'laundry|dry_clean|tailor|shoe_repair|alteration|repair'),(23,'florist|flower|gift|stationery|book|toy|craft|art_|gallery|photo|print|sign'),(24,'furniture|hardware|interior|paint|building_supply|construction|contractor|home_|lighting|glass|plumb|electric'),(5,'supermarket|grocery|market|butcher|greengrocer|deli|seafood|rice|health_food|liquor|alcohol'),(12,'clothes|fashion|apparel|shoe|jewel|boutique|bag|eyewear|underwear|accessor|department|variety|outlet|shop|store|retail|mall'),(18,'office|company|business|service|corporate|lawyer|account|agency|industry|manufact|consult|software|advert|logistic|engineer|firm')]
NR=[(6,'약국$'),(10,'부동산|공인중개'),(7,'의원$|병원$|치과|한의원|정형외과|내과|피부과|안과|이비인후과|소아과'),(8,'학원$|교습소|어학원|유치원|어린이집|독서실|스터디|공부방'),(4,'^(GS25|CU|씨유|세븐일레븐|이마트24|미니스톱|emart24)'),(9,'헤어|미용실|네일|살롱|이발|피부|에스테틱|왁싱'),(21,'노래|코인|PC방|피시방|당구'),(17,'교회$|성당$|[가-힣]{2,}사$|선교'),(2,'커피|카페|coffee|베이커리|제과|빵|디저트'),(3,'호프|포차|맥주|주점|이자카야|비어|펍'),(20,'세탁|수선|크리닝|클리닝'),(16,'모텔|호텔|여관|여인숙|게스트하우스|펜션'),(11,'은행|새마을금고|신협|농협$'),(5,'마트$|슈퍼|정육|반찬|과일|청과|수산$|상회'),(14,'카센타|카센터|타이어|공업사|모터스|세차|정비'),(1,'식당|국밥|갈비|치킨|김밥|분식|냉면|국수|칼국수|족발|보쌈|횟집|초밥|피자|반점|삼겹|곱창|순대|찌개|떡볶이|해장국|짬뽕|감자탕|닭|막창|설렁탕|버거|돈까스|돈가스|회관|밥상|해물|쭈꾸미|낙지|아구|추어탕|샤브'),(15,'태권도|헬스|휘트니스|피트니스|요가|필라테스|골프|짐$|체육관'),(23,'꽃|플라워|문구|사진관|스튜디오|인쇄|서점|공방'),(24,'인테리어|가구|철물|페인트|샷시|창호|유리$|조명|타일|설비|목공|철강|금속|상사$'),(13,'텔레콤|휴대폰|모바일|폰$|컴퓨터|전자$|SK텔레콤|LG유플러스|KT'),(18,r'\(주\)|주식회사|㈜|컴퍼니|사무소|법무|세무|회계|노무|건축사|디자인$|코리아|산업$|상사|물류')]
def group(k,n):
    for g,r in NR:
        if re.search(r,n,re.I): return g
    for g,r in RULE:
        if re.search(r,k): return g
    return 0
X=[];N=[];K=[];C=collections.Counter()
for f in sorted(glob.glob(S+'kr2/cells/*.pkl')):
    with open(f,'rb') as h:
        while True:
            try: L=pickle.load(h)
            except EOFError: break
            for e in L:
                if e[0]!='n': continue
                t=e[1]; k=next((f'{a}:{t[a]}' for a in ('shop','amenity','office','craft','healthcare','tourism','leisure') if a in t),None)
                if not k or re.search('place_of_worship$|school$|parking|toilets|shelter|information|viewpoint|attraction|artwork|bicycle_rental|picnic|camp|park$|garden|pitch|playground|drinking|bench|vending|recycling|theatre$|university|townhall|grave|fountain|ferry|monument|clock|telephone|post_box|waste|locker|nature_reserve|museum|taxi|bus_station',k): continue
                X.append(e[2][0][0]); N.append(t['name']); K.append(k.split(':',1)[1]); C[k]+=1
print(len(N),C.most_common(25),round(time.time()-t0),flush=True); nz=lambda s:re.sub(r'[\s()\[\]·.,\-_&/]|(본점|직영점|점)$','',s).lower()
xy=np.concatenate([d['xy'],np.array(X).reshape(-1,2)]); name=list(d['name'])+N; kind=list(d['kind'])+K; n0=len(d['name']); floor=np.r_[d['floor'],np.zeros(len(N),int)]; brand=np.array([bool(b) for b in d['brand']]+[False]*len(N)); conf=np.r_[d['conf'],np.full(len(N),.72)]
# 같은 가게(40m 안, 이름이 같거나 한쪽이 다른 쪽을 품음)는 하나만
key=[nz(s) for s in name]; od=np.argsort(-(conf+(floor!=0)*.5+brand*.2)); rank=np.empty(len(od),int); rank[od]=np.arange(len(od)); dead=np.zeros(len(name),bool)
for a,b in cKDTree(xy).query_pairs(40,output_type='ndarray'):
    p,q=key[a],key[b]
    if p and q and (p==q or len(p)>2 and p in q or len(q)>2 and q in p): dead[a if rank[a]>rank[b] else b]=True
# 간판을 달지 않는 곳(산, 공원, 역, 다리, 아파트 이름, 유적 …)
NOSIGN=re.compile('^(historic|landmark|monument|park$|.*_park$|geographic|campground|rv_|mountain|beach|lake|river|island|forest|hiking|trail|train_station|metro|subway|bus_s|transport|airport|bridge|parking|condominium|apartment|housing|neighborhood|structure|dam$|road|street|topic|tourist|attraction|scenic|natur|garden|plaza$|public_plaza|cemetery|farm$|agricult|port|pier|marina|castle|palace|fort|observ|waterfall|cave|hot_spring|stadium|arena|public_fountain|sculpture|statue|memorial|village|region|locality|topic_)')
ok=~dead&np.array([1<len(s)<40 for s in name]); g=np.array([group(k,n) for k,n in zip(kind,name)]); no=(g==0)&np.array([bool(NOSIGN.match(str(k))) for k in kind]); print('간판 없는 곳',(ok&no).sum()); ok&=~no; print('남은 가게',ok.sum(),'겹친 것',dead.sum(),'갈래',np.bincount(g[ok]).tolist()); print('갈래 못 찾은 것',collections.Counter(np.array(kind,object)[ok&(g==0)]).most_common(30))
np.savez_compressed(S+'real/shops.npz',xy=xy[ok],name=np.array(name,object)[ok],kind=g[ok].astype(np.uint8),floor=floor[ok],brand=brand[ok],conf=conf[ok],osm=(np.arange(len(name))>=n0)[ok]); print('끝',round(time.time()-t0))
