// 답사 지도의 생김새: 건물의 쓰임과 층수에 맞춰 외벽·창·지붕을 짓는다.
// 창문은 그림을 붙이지 않고 화소마다 계산해서 그린다(칸 하나 = 창 하나). 그래서 똑같은 무늬가 되풀이되지 않고 가까이 가도 뭉개지지 않는다.
// 벽돌·돌·타일 같은 재질은 look/walls_d.jpg, walls_n.jpg(tools/make_walls.py)에 16가지가 세로로 들어 있다.
import * as THREE from 'three';

// 건물 쓰임(tools/korea_look.py와 같은 번호)
export const USE = { any: 0, house: 1, villa: 2, apt: 3, shop: 4, office: 5, plant: 6, school: 7, church: 8, hanok: 9, stay: 10, public: 11, green: 12, shed: 13, hall: 14, canopy: 15 };
// 재질 띠의 순서와 한 장의 크기(m)
const M = { brick: 0, facing: 1, granite: 2, stucco: 3, paint: 4, tile: 5, panel: 6, sandwich: 7, concrete: 8, wood: 9, membrane: 10, floor: 11, giwa: 12, steel: 13, cement: 14, shutter: 15 }, SIZE = [1.4, 1.2, 1.8, 1.8, 3.2, 1, 2.4, 2, 2.7, 1.57, 5, 2.5, 1.5, 2, 2, 1.8];
// 창 모양
const ST = { villa: 0, apt: 1, shop: 2, grid: 3, curtain: 4, ribbon: 5, plant: 6, school: 7, house: 8, hanok: 9, blind: 10, church: 11, stay: 12 };
// 1층 모양
const GT = { same: 0, shop: 1, piloti: 2, door: 3, lobby: 4, shut: 5, roll: 6, blank: 7 };
// 벽의 쪽: 앞(길 쪽), 옆, 뒤, 납작한 지붕, 그냥 면, 비탈 지붕
const K = { front: 0, side: 1, back: 2, flat: 4, plain: 5, slope: 6, cross: 7 };

const GLSL = `
uniform highp sampler2DArray tA,tN;uniform float night,why,wet,snow,SZ[16];uniform vec3 EV[4];
varying vec2 vU;varying float vG;varying vec3 vWP,vWN;flat varying vec4 vA,vB,vC,vD;
float hs(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
vec3 hs3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float bx(float x,float a,float b,float w){return clamp((x-a)/w+.5,0.,1.)*clamp((b-x)/w+.5,0.,1.);}
vec3 g2(vec3 c){return pow(c,vec3(2.2));}
// 재질 결: 색 배율과 요철, 줄눈
void grain(float l,vec2 p,out vec3 d,out vec2 n,out float j){vec3 q=vec3(p/SZ[int(l)],l),m=texture(tN,q).rgb;d=g2(texture(tA,q).rgb*2.);n=m.xy*2.-1.;j=m.z;}
// 방 하나를 들여다본다: 벽 면의 자리 p(0~1)와 보는 방향 r로 뒷벽·옆벽·바닥·천장 가운데 먼저 닿는 곳을 찾는다
vec4 room(vec2 p,vec3 r,vec3 c,float s){vec3 i=vec3(1./(abs(r.x)+1e-3),1./(abs(r.y)+1e-3),1./(r.z+1e-3));float tx=(r.x>0.?1.-p.x:p.x)*i.x,ty=(r.y>0.?1.-p.y:p.y)*i.y,t=min(min(tx,ty),i.z),e,kd=hs(vec3(s*97.,3.,s*31.));vec3 h=vec3(p+r.xy*t,r.z*t),o;e=(1.-h.z*.3)*(.5+.55*h.y);
  if(t==ty)o=r.y>0.?mix(vec3(.42),vec3(1.5),step(.35,fract(h.x*2.+.2))*step(.45,fract(h.z*3.))*step(fract(h.x*2.+.2),.85)):vec3(.34,.28,.22)*(.6+.3*fract(s*7.));
  else{ // 벽: 물건이 꽂힌 선반, 옷걸이, 계산대와 차림표
    vec2 k=vec2(t==tx?h.z*4.5+1.7:h.x*3.4,h.y*3.5);o=c*(t==tx?.72:.95);
    if(kd<.45){float ro_=floor(k.y/.4),f=k.y/.4-ro_,x=k.x/.13+ro_*3.7,id=floor(x),gp=floor(id/4.+ro_*.37);x-=id;vec3 q=hs3(vec3(gp,ro_,s*91.)),g=mix(vec3(q.y),hs3(vec3(gp,ro_+9.,s*17.)),.42)*.8+.05;g=mix(g,vec3(.85),step(.3,fract(f*3.1+q.z))*step(fract(f*3.1+q.z),.45)*.5);if(k.y<2.05)o=mix(c*.24,g*(.85+.3*hs(vec3(id,ro_,2.))),step(f,.42+.42*q.x)*step(.05,x)*step(x,.95)*step(.06,q.z));o=mix(o,c*.9,step(.9,f)*step(k.y,2.05));}
    else if(kd<.62){float id=floor(k.x/.075);vec3 q=hs3(vec3(id,floor(k.x/1.5),s*53.));float in_=step(.14,fract(k.x/1.5));o=mix(o,mix(vec3(q.x),hs3(vec3(floor(id/5.),s*29.,2.)),.45)*.5+.03,in_*step(.55+.5*q.y,k.y)*step(k.y,1.62));o=mix(o,vec3(.08),in_*step(1.62,k.y)*step(k.y,1.66));}
    else{o=mix(o,vec3(.3,.2,.125)*(.75+.25*step(.05,fract(k.x/.3))),step(k.y,1.02));o=mix(o,vec3(.55,.5,.44),step(1.02,k.y)*step(k.y,1.08));if(t!=tx&&kd<.86){float b=step(.18,h.x)*step(h.x,.82)*step(1.85,k.y)*step(k.y,2.55);o=mix(o,vec3(.05)+.5*step(.62,fract(k.y/.13))*step(.3,hs(vec3(floor(k.x/.11),floor(k.y/.13),s*71.))),b);}}
  }
  // 바닥에 놓인 것들, 매달린 등
  float f=floor(h.x*6.);o*=1.-.5*step(h.y,.1+.2*hs(vec3(f,s*37.,8.)))*step(t,i.z+.001)*step(.3,h.z);
  if(kd>.62&&.45*i.z<t){vec2 a=p+r.xy*.45*i.z,l=vec2((fract(a.x*2.)-.5)*1.7,(a.y-.66)*3.5);o=mix(o,vec3(.06),step(abs(l.x),.012)*step(0.,l.y));o=mix(o,vec3(2.1,1.6,1.),smoothstep(.15,.12,length(l)));}
  return vec4(o*e,h.z);}
float sK=1.;
void surf(out vec3 C,out vec3 Nw,out float Ro,out float Me,out float Gl,out vec3 Em,out float Ao){
  float kind=floor(vC.w*255.+.5),gc=floor(vD.w*255.+.5),gt=mod(gc,16.),bs=floor(vA.w),ws=fract(vA.w),L=vA.x,H=vA.y,l1=vB.z,l2=mod(vB.w,16.),gf=floor(vB.w/16.)/10.,st=vB.x;
  vec3 N=normalize(vWN),T=abs(N.y)>.99?vec3(1,0,0):normalize(cross(vec3(0,1,0),N)),B=cross(N,T),Vw=cameraPosition-vWP;float di=length(Vw);Vw/=di;vec3 vt=vec3(dot(Vw,T),dot(Vw,B),max(abs(dot(Vw,N)),.1));
  vec2 w=vec2(length(vec2(dFdx(vU.x),dFdy(vU.x))),length(vec2(dFdx(vU.y),dFdy(vU.y))))+1e-4;float u=vU.x,v=vU.y,bh=hs(vec3(bs,7.,1.));vec3 tint=vC.rgb,t2=vD.rgb;
  float ly=l1;bool low=kind<3.&&v<gf;if(low&&gt>.5||st==1.&&v<gf+vA.z*2.&&l2!=l1){ly=l2;tint=t2;}
  vec3 d;vec2 n;float j;grain(ly,vU,d,n,j);vec3 jc=ly<1.5?vec3(.36,.345,.32):ly==5.?vec3(.45):ly==10.?vec3(.3,.29,.27):tint*.35;C=mix(tint*d,jc*(.6+.4*d),j*(ly<1.5?.85:ly==10.?.6:.5));
  Ro=ly==2.||ly==6.?.5:ly==5.?.38:ly==13.||ly==7.||ly==15.?.55:.92;Me=ly==6.||ly==15.?.25:0.;Gl=0.;Em=vec3(0);Ao=mix(.5,1.,smoothstep(-.3,2.2,vG));
  float age=.25+.75*bh,sk=texture(tA,vec3(u/2.7+ws*3.,v/37.+ws,4.)).g*2.-1.,sm=texture(tA,vec3(u/23.+ws*5.,v/17.+bh,10.)).g*2.-1.;
  if(kind>3.5){ // 지붕과 그냥 면
    if(kind<4.5){C*=1.+sm*.9;C*=.86+.14*smoothstep(0.,.5,abs(fract(u/9.1)-.5)*2.);}
    if(kind>5.5)C*=1.+sm*.5;
  }else{
    C*=1.-age*clamp(sk*2.6+.25,0.,1.)*(.12+.4*smoothstep(H-2.2,H,v));
    C*=1.-.3*exp(-max(vG,0.)*2.2)*(.6+sk);
    float n0=max(1.,floor(L/vB.y+.5)),bw=L/n0,cu=clamp(u/bw,0.,n0-.0001),ci=floor(cu),x=(cu-ci)*bw,fh=vA.z,fl=0.,y=v,fy=gf;if(v>=gf){float q=(v-gf)/fh;fl=floor(q)+1.;y=(q-fl+1.)*fh;fy=fh;}
    bool top=v>H-.001||v<-.02;vec4 R=vec4(0);float pn=2.,dp=.13,fw=.045,ro=0.,rail=0.,shut=0.,P0=.42,paper=0.;vec3 fc=bh<.45?vec3(.62,.62,.6):bh<.75?vec3(.09,.09,.095):vec3(.27,.25,.22);
    float r1=hs(vec3(ci,bs,ws*50.+1.)),r2=hs(vec3(ci,fl,bs+ws*9.)),mid=floor(n0*.5);vec3 r3=hs3(vec3(ci+ws*31.,fl,bs));
    if(!top&&L>1.3){
      if(fl<.5&&gt>.5){
        if(gt==1.&&kind<.5){float r=.1+.35*step(.6,r1);R=vec4(.07,bw-.07,r,min(2.75,gf-.55));pn=bw>3.4?3.:2.;ro=1.;P0=.93;dp=.2;fc=r2<.55?vec3(.05):r2<.8?vec3(.5):vec3(.2,.13,.08);if(r2>.93){shut=1.;dp=.08;ro=0.;}}
        else if(gt==2.&&kind<2.5){R=vec4(.22,bw-.22,0.,min(2.5,gf-.35));ro=2.;pn=1.;fw=0.;dp=.0;}
        else if(gt==3.){if(kind<.5&&ci==mid){R=vec4(bw*.5-.85,bw*.5+.85,0.,2.25);pn=2.;fc=vec3(.35);dp=.35;ro=1.;P0=.8;}else if(r1<.75){R=vec4(bw*.5-.65,bw*.5+.65,1.,2.1);rail=2.;}}
        else if(gt==4.&&kind<1.5){R=vec4(.05,bw-.05,.05,gf-.55);pn=max(2.,floor(bw/1.4));ro=1.;P0=.95;dp=.25;fc=vec3(.12);}
        else if(gt==5.&&kind<.5){R=vec4(.12,bw-.12,.02,min(2.8,gf-.5));shut=1.;dp=.1;}
        else if(gt==6.){if(kind<.5&&mod(ci+floor(bs),2.)<.5){R=vec4(bw*.5-min(1.9,bw*.42),bw*.5+min(1.9,bw*.42),0.,min(4.2,gf-.6));shut=1.;dp=.12;}else if(r1<.5){R=vec4(bw*.5-.8,bw*.5+.8,1.3,2.3);}}
        else if(gt!=7.&&r1<.6){R=vec4(bw*.5-.6,bw*.5+.6,1.,2.15);}
      }else if(st==0.){ // 빌라
        if(kind<.5){if(ci==mid&&L>6.5){R=vec4(bw*.5-.45,bw*.5+.45,1.5,2.5);pn=1.;}else if(r1<.55){R=vec4(.3,bw-.3,.5,2.38);pn=bw>3.2?4.:3.;rail=1.;}else{R=vec4(bw*.5-.85,bw*.5+.85,.95,2.25);}}
        else if(kind<1.5){if(r1<.78){float s=r1<.3?.9:.55;R=vec4(bw*.5-s,bw*.5+s,1.05,2.2);}}else if(r1<.92){float s=r1<.5?1.05:.75;R=vec4(bw*.5-s,bw*.5+s,.95,2.25);}
      }else if(st==1.){ // 아파트
        if(kind<.5){bool nu=bh>.5;R=nu?vec4(.3,bw-.3,.38,2.5):vec4(.1,bw-.1,1.12,2.56);pn=bw>3.?4.:2.;rail=nu?1.:0.;dp=.16;P0=.5;fc=nu&&bh>.75?vec3(.16):vec3(.6);}
        else if(kind>1.5){if(bh<.28){R=vec4(0.,bw,1.15,2.6);ro=3.;pn=1.;fw=0.;dp=0.;}else if(mod(ci,4.)==2.){R=vec4(bw*.5-.6,bw*.5+.6,.3,2.4);pn=1.;}else{R=vec4(bw*.5-.7,bw*.5+.7,1.05,2.3);}P0=.45;}
      }else if(st==2.){ // 근린생활시설
        if(kind<.5){R=vec4(.22,bw-.22,.85,min(2.5,fh-.5));pn=max(2.,floor(bw/1.2));P0=.5;}else if(kind<1.5){if(r1<.62){float s=r1<.3?1.1:.7;R=vec4(bw*.5-s,bw*.5+s,1.,2.3);}}else if(r1<.85)R=vec4(bw*.5-1.1,bw*.5+1.1,.95,2.35);
      }else if(st==3.){R=vec4(bw*.13,bw*.87,.75,fh-.75);pn=bw>2.?2.:1.;P0=.4;dp=.22;fw=.04;
      }else if(st==4.){R=vec4(.025,bw-.025,.95,fh-.03);pn=1.;fw=.02;dp=.03;P0=.42;fc=vec3(.2,.21,.22);
      }else if(st==5.){R=vec4(0.,bw,.85,fh-.75);pn=max(1.,floor(bw/1.3+.5));P0=.42;dp=.14;fc=vec3(.14);
      }else if(st==6.){if(v>H-2.6&&v<H-.6||H>9.&&fl>.5){y=v>H-2.6?v-(H-2.6):y;if(r1<.6)R=vec4(.5,bw-.5,.5,1.7);pn=4.;P0=.2;fc=vec3(.5);}
      }else if(st==7.){if(kind<.5||kind>1.5){R=vec4(.25,bw-.25,.85,fh-.45);pn=4.;fc=vec3(.66);P0=.12;dp=.18;}else if(r1<.3)R=vec4(bw*.5-.7,bw*.5+.7,1.,2.2);
      }else if(st==8.){if(kind<.5?r1<.8:r1<.55){float s=kind<.5?1.:.6;R=vec4(bw*.5-s,bw*.5+s,.9,2.1);}
      }else if(st==9.){if(kind<.5||r1<.5){R=vec4(.14,bw-.14,kind<.5?.35:.9,min(2.15,fy-.25));pn=max(2.,floor(bw/.62));paper=1.;dp=.09;fw=.035;fc=vec3(.16,.095,.055);P0=.5;}
      }else if(st==11.){y=v;fy=H;R=vec4(bw*.5-.55,bw*.5+.55,1.6,max(2.4,H*.72));pn=2.;dp=.25;P0=.5;
      }else if(st==12.){if(kind<1.5||r1<.7){R=vec4(bw*.18,bw*.82,.75,min(2.4,fh-.35));pn=2.;P0=.5;dp=.15;}}
    }
    if(st==9.&&!top){float o=bx(x,.0,.1,w.x)+bx(x,bw-.1,bw,w.x)+bx(y,fy-.22,fy-.02,w.y)+bx(y,.0,.16,w.y);C=mix(C,vec3(.085,.05,.03)*(.7+.6*d.g),clamp(o,0.,1.));}
    if(R.y>R.x){
      float cov=(R.y-R.x)*(R.w-R.z)/(bw*fy),fa=smoothstep(.22,.6,max(w.x/bw,w.y/fy)),ne=1.-smoothstep(.04,.13,max(w.x,w.y)),op=mix(bx(x,R.x,R.y,w.x)*bx(y,R.z,R.w,w.y),cov,fa);
      if(st==11.){float k=length(vec2(x-bw*.5,max(0.,y-(R.w-.55))));op*=clamp((.55-k)/w.x+.5,0.,1.);}
      vec2 g=vec2(x,y)-vt.xy/vt.z*dp*ne;float ig=mix(bx(g.x,R.x,R.y,w.x)*bx(g.y,R.z,R.w,w.y),1.,fa),pw=(R.y-R.x)/pn,pi_=floor((g.x-R.x)/pw),fx=g.x-R.x-pi_*pw;
      float fr=mix(1.-bx(fx,fw,pw-fw,w.x)*bx(g.y,R.z+fw,R.w-fw,w.y),min(.8,2.*fw/pw+2.*fw/(R.w-R.z)),fa),aw=step(.5,fl)*step(st,2.5)*step(r3.y,.2);
      vec3 q=hs3(vec3(ci+pi_*.31,fl+ws*7.,bs+3.)),gl=vec3(.045,.052,.058)*(.6+.8*q.z),e=vec3(0);float gy01=(g.y-R.z)/(R.w-R.z),gx01=(g.x-R.x)/(R.y-R.x),lit=step(r3.x,P0),cu2=0.;vec3 lamp=hs(vec3(fl,ci,bs+5.))<(st==1.||st==0.?.5:.3)?vec3(1.,.66,.35):vec3(.84,.92,1.);
      if(st==4.&&fl>.5)gl=mix(vec3(.04,.058,.07),vec3(.062,.082,.085),fract(bh*7.));
      if(ro>.5&&ro<1.5){vec3 c=hs3(vec3(ci,bs,11.));c=mix(vec3(c.x),c,.22)*vec3(.62,.56,.48)+.12;vec4 o=ne>.02?room(vec2(x/bw,y/fy),vec3(-vt.x/bw,-vt.y/fy,vt.z/4.5),c,r1):vec4(c*.55,0.);gl=mix(c*.5,o.rgb,ne)*mix(.42,.6,night)+.02;e=o.rgb*lit*lamp*(.55+.75*q.z);}
      else if(ro>1.5&&ro<2.5){vec4 o=ne>.02?room(vec2(x/bw,y/fy),vec3(-vt.x/bw,-vt.y/fy,vt.z/6.),vec3(.4),.01):vec4(.2);gl=vec3(.34,.33,.31)*exp(-o.w*2.6)*(.35+.3*(1.-gy01));e=vec3(.95,.97,1.)*.1*step(.4,bh);fr=0.;}
      else if(ro>2.5){vec2 k=vec2(x,y)-vt.xy/vt.z*1.3*ne;float dr=bx(k.x,bw*.5-.45,bw*.5+.45,w.x)*step(k.y,2.05);gl=mix(vec3(.36),vec3(.14,.17,.19),dr)*(.35+.25*gy01);e=vec3(.9,.95,1.)*.22*(1.-dr*.6);fr=0.;}
      else if(shut>.5){vec3 sd;vec2 sn;float sj;grain(15.,vec2(u,v),sd,sn,sj);vec3 sc=r3.z<.5?vec3(.42,.43,.43):r3.z<.75?vec3(.52,.5,.44):vec3(.18,.26,.36);gl=sc*sd;n=sn;fr*=.3;}
      else{ // 커튼과 블라인드
        float h0=1.-(.25+.7*q.y),s0=.12+.3*q.y;if(q.x<.3){cu2=step(h0,gy01);gl=mix(gl,vec3(.27,.26,.24)*(.55+.45*q.z)*(.9+.1*step(.5,fract(g.y*18.))),cu2);}else if(q.x<.66){cu2=clamp(step(gx01,s0)+step(1.-s0,gx01),0.,1.);gl=mix(gl,(q.z<.5?vec3(.27,.25,.22):vec3(.2,.215,.235))*(.72+.28*sin(g.x*46.)),cu2);}
        cu2=mix(cu2,.35,fa);e=lit*lamp*(.16+.75*mix(.35+.65*gy01*gy01,.42,cu2))*(.22+.72*q.z*q.z);
        if(st==4.||st==5.||st==3.){float of=hs(vec3(fl,bs,21.));e*=step(.35,of)*.9;}
      }
      if(paper>.5){vec2 k=abs(fract(vec2((g.x-R.x)/.155,(g.y-R.z)/.2))-.5);float la=max(smoothstep(.5-.011/.155-w.x/.155,.5,k.x),smoothstep(.5-.011/.2-w.y/.2,.5,k.y))*(1.-smoothstep(.02,.05,w.x));gl=mix(vec3(.6,.56,.47)*.8,fc,la*.9);e=lit*vec3(1.,.74,.45)*.55*(1.-la);}
      // 창틀, 난간, 창턱
      vec3 wi=mix(gl,fc*(.8+.2*ig),fr);float glz=(1.-fr)*step(shut,.5)*step(paper,.5)*(ro>1.5?0.:1.);
      vec3 jam=C*mix(.62,.4,step(R.w,g.y));wi=mix(jam,wi,ig);glz*=ig;e*=ig*(1.-fr);
      if(rail>.5&&rail<1.5){float ry=R.z+.72,ra=mix(bx(y,ry-.05,ry,w.y)+step(y,ry)*bx(fract(x/.11),.0,.16,w.x/.11),.22,smoothstep(.02,.07,w.x))*step(y,ry+.02);wi=mix(wi,bh>.5?vec3(.5):vec3(.12),clamp(ra,0.,1.)*.9);glz*=1.-clamp(ra,0.,1.)*.8;}
      if(rail>1.5){float ra=bx(fract(x/.13),.0,.14,w.x/.13);ra=mix(ra,.14,smoothstep(.02,.07,w.x));wi=mix(wi,vec3(.55),ra*.8);glz*=1.-ra;}
      C=mix(C,wi,op);Gl=glz*op;Ro=mix(Ro,shut>.5||paper>.5?.6:mix(.35,.055,glz),op);Me=mix(Me,0.,op);Em=e*op*night;n=mix(n,shut>.5?n:vec2(0),op);
      // 판유리마다 조금씩 기울어 비친 모습이 어긋난다
      n+=(q.xy-.5)*.05*Gl;Ao=mix(Ao,1.,Gl);
      if(st==4.&&fl>.5){float sp=mix(bx(y,.0,.93,w.y),.28,fa);C=mix(C,vec3(.035,.045,.052)*(1.+.6*bh),sp*(1.-op));Gl=max(Gl,sp*.8*(1.-op));Ro=mix(Ro,.12,sp*(1.-op));}
      // 창 밑 빗물 자국과 창턱
      float un=bx(x,R.x-.05,R.y+.05,w.x)*step(y,R.z)*smoothstep(R.z-1.1,R.z,y)*(1.-op)*(1.-fa);C*=1.-un*age*clamp(sk*3.+.3,0.,1.)*.4;if(st<3.||st==8.||st==12.){float si=bx(x,R.x-.06,R.y+.06,w.x)*bx(y,R.z-.07,R.z,w.y)*(1.-fa)*step(.5,R.z);C=mix(C,mix(C*1.25,vec3(.4),.3),si);C*=1.-.35*bx(x,R.x-.06,R.y+.06,w.x)*bx(y,R.z-.16,R.z-.07,w.y)*(1.-fa)*step(.5,R.z);}
      // 벽에 단 실외기
      if(aw>.5&&kind>.5&&ro<.5&&st!=1.&&R.z>.8){float a=bx(x,bw*.5-.42,bw*.5+.42,w.x)*bx(y,.12,.72,w.y);float c=length(vec2(x-bw*.5-.12,y-.42));vec3 ac=mix(vec3(.55,.54,.5),vec3(.1),smoothstep(.25+w.x,.25-w.x,c)*.8);ac*=.75+.25*bx(x,bw*.5-.4,bw*.5+.4,w.x);C=mix(C,ac,a);C*=1.-.4*bx(x,bw*.5-.42,bw*.5+.42,w.x)*bx(y,.0,.12,w.y);}
    }else if(st==4.&&!top&&fl>.5){C=vec3(.04);Ro=.15;Gl=.7;}
    // 층마다의 띠
    if(!top&&fl>.5&&st!=4.&&st!=6.&&st!=9.&&st!=11.){float b=mix(bx(y,0.,st==1.?.06:.14,w.y),.03,smoothstep(.2,.6,w.y/fh));if(st==1.)C*=1.-.28*b;else if(bh>.55)C=mix(C,t2*.9,b*.9);}
    if(st==1.&&kind<.5&&fl>.5){float b=mix(bx(x,0.,.14,w.x)+bx(x,bw-.14,bw,w.x),0.,smoothstep(.2,.6,w.x/bw));C*=1.-.12*b;}
    // 벽을 타고 내려오는 가스관
    if(st==0.&&kind>.5&&L>3.){float g=abs(u-L*.5-.9);C=mix(C,vec3(.5,.46,.34),bx(g,-.03,.03,w.x)*step(1.,v)*(1.-smoothstep(.03,.1,w.x)));}
  }
  if(kind>3.5&&kind<4.5||kind>5.5&&kind<6.5){float s=snow*smoothstep(.35,.75,N.y)*(.75+.25*sm*4.);C=mix(C,vec3(.82,.86,.92),clamp(s,0.,1.));Ro=mix(Ro,.95,snow);}
  if(kind>6.5){C=vec3(.5,.1,.09);Em=vec3(1.,.05,.04)*night*3.;Ro=.5;}
  Em+=C*vec3(1.,.8,.58)*night*(.045+.3*exp(-max(vG,0.)/6.5))*(1.-Gl);
  Ro=mix(Ro,Ro*.55,wet*(1.-Gl));C*=1.-.25*wet*(1.-Gl);
  Nw=normalize(N+(T*n.x+B*n.y)*(1.-smoothstep(.01,.05,max(w.x,w.y)))*(1.-Gl*.8)+(T*n.x+B*n.y)*Gl*.5);
  // 유리에는 하늘만이 아니라 맞은편 건물도 비친다
  if(Gl>.01){vec3 r=reflect(-Vw,Nw);float az=atan(r.z,r.x)*7.+bs,a0=floor(az),s0=.1+.34*hs(vec3(a0,bs,5.)),s1=.1+.34*hs(vec3(a0+1.,bs,5.)),h0=fract(az)>.5?s1:s0;sK=mix(1.,mix(.42+.3*hs(vec3(a0,9.,bs)),1.,smoothstep(h0-.03,h0+.03,r.y)),Gl*(1.-.5*smoothstep(20.,90.,vWP.y-vG)));}
  if(why>.5){float ev=floor(gc/16.);C=EV[int(ev)]*(.35+dot(C,vec3(.3,.55,.15))*1.2);Gl=0.;Em=vec3(0);Me=0.;Ro=.9;sK=1.;}
}`;

export function wallMaterial(W, coarse) {
  const px = coarse ? 256 : 512, n = SIZE.length, strip = f => { const t = new THREE.DataArrayTexture(new Uint8Array(4 * n).fill(128), 1, 1, n); t.needsUpdate = true; new THREE.ImageLoader().load(f, im => { const s = im.width, c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d', { willReadFrequently: true }), d = new Uint8Array(px * px * 4 * n); x.imageSmoothingQuality = 'high'; for (let i = 0; i < n; i++) { x.setTransform(1, 0, 0, -1, 0, px); x.drawImage(im, 0, i * s, s, s, 0, 0, px, px); d.set(x.getImageData(0, 0, px, px).data, i * px * px * 4); } t.dispose(); t.image = { data: d, width: px, height: px, depth: n }; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = coarse ? 2 : 8; t.needsUpdate = true; ready(); }); return { value: t }; };
  let left = 2, done; const loaded = new Promise(y => done = y), ready = () => { if (!--left) done(); };
  const U = { tA: strip('look/walls_d.jpg'), tN: strip('look/walls_n.jpg'), SZ: { value: SIZE }, EV: { value: [] } }, m = new THREE.MeshStandardMaterial({ side: THREE.FrontSide }); m.userData.loaded = loaded; m.userData.u = U;
  m.onBeforeCompile = q => { Object.assign(q.uniforms, W, U);
    q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aU;attribute vec4 aA,aB,aC,aD;attribute float aG;varying vec2 vU;varying float vG;varying vec3 vWP,vWN;flat varying vec4 vA,vB,vC,vD;vec3 soft(vec3 c){c=pow(c,vec3(2.2));return mix(vec3(dot(c,vec3(.3,.59,.11))),c,.68)*.86+.006;}').replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aU;vA=aA;vB=aB;vC=vec4(soft(aC.rgb),aC.w);vD=vec4(soft(aD.rgb),aD.w);vG=position.y-aG;vWP=(modelMatrix*vec4(position,1.)).xyz;vWN=normal;');
    q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\n' + GLSL).replace('#include <map_fragment>', 'vec3 sC,sN,sE;float sR,sM,sG,sA;surf(sC,sN,sR,sM,sG,sE,sA);diffuseColor.rgb=sC*sA;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=sR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=sM;')
      .replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(sN,0.)).xyz);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=sE;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vec3(.27,.295,.315),sG);').replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\nradiance*=sK;'); };
  return m; }

// ── 꼭짓점 모으기 ──
const F = 15;
class Bag { constructor() { this.n = 0; this.f = new Float32Array(F * 8192); this.c = new Uint8Array(8 * 8192); this.m = new Int8Array(4 * 8192); this.X = []; }
  room(k) { while ((this.n + k) * F > this.f.length) { const a = new Float32Array(this.f.length * 2); a.set(this.f); this.f = a; const b = new Uint8Array(this.c.length * 2); b.set(this.c); this.c = b; const c = new Int8Array(this.m.length * 2); c.set(this.m); this.m = c; } }
  // 꼭짓점 하나: 자리, 방향, 벽 위의 자리(u, v), 땅 높이. 나머지는 o(면의 성질)
  v(x, y, z, nx, ny, nz, u, v, g, o) { const i = this.n * F, f = this.f; f[i] = x; f[i + 1] = y; f[i + 2] = z; f[i + 3] = u; f[i + 4] = v; f[i + 5] = o.L; f[i + 6] = o.H; f[i + 7] = o.fh; f[i + 8] = o.sd; f[i + 9] = o.st; f[i + 10] = o.bay; f[i + 11] = o.l1; f[i + 12] = o.l2 + 16 * Math.round(o.gf * 10); f[i + 13] = g; const k = this.n * 8, c = this.c; c[k] = o.c1[0]; c[k + 1] = o.c1[1]; c[k + 2] = o.c1[2]; c[k + 3] = o.kind; c[k + 4] = o.c2[0]; c[k + 5] = o.c2[1]; c[k + 6] = o.c2[2]; c[k + 7] = o.gt + 16 * o.ev; const q = this.n * 4; this.m[q] = nx * 127; this.m[q + 1] = ny * 127; this.m[q + 2] = nz * 127; return this.n++; }
  quad(a, b, c, d) { this.X.push(a, b, c, a, c, d); }
  geometry() { const g = new THREE.BufferGeometry(), f = new THREE.InterleavedBuffer(this.f.slice(0, this.n * F), F), c = new THREE.InterleavedBuffer(this.c.slice(0, this.n * 8), 8), m = new THREE.InterleavedBuffer(this.m.slice(0, this.n * 4), 4), A = (n, b, k, o, z) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(b, k, o, z)); A('position', f, 3, 0); A('aU', f, 2, 3); A('aA', f, 4, 5); A('aB', f, 4, 9); A('aG', f, 1, 13); A('aC', c, 4, 0, true); A('aD', c, 4, 4, true); A('normal', m, 3, 0, true); g.setIndex(this.X); g.computeBoundingSphere(); return g; } }

const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)], pal = s => s.split(' ').map(rgb);
const C = { red: pal('#9a5a46 #a5654f #8d5142 #ab705a #935c4b'), brown: pal('#6f4f40 #7c5a48 #5f463b'), beige: pal('#c0a888 #b59c7e #cbb697'), gray: pal('#8d8b87 #77767a #a09d97'), pale: pal('#cbc5b9 #c0baac #d3cec2'), stone: pal('#bdb6a9 #aca69c #b3a596 #c6c0b4'), dark: pal('#4b4b4e #3c3d41 #5a5651'), stucco: pal('#d0c9ba #c3b9a5 #b0b0ac #d6d1c4 #97979a #b29c7f #bdac96'), tile: pal('#d7d2c5 #bd9479 #9ba9a6 #80909b #c9b79d #b3a494'), paint: pal('#dcd7ca #d2cdc1 #ded6c2 #cdcfcd #e0dcd3 #cfc5b2'), pastel: pal('#e6dcc4 #b9cfd4 #ddc2b0 #c3d2b6 #e2d6a8 #a9c0cf #d8b2a2 #e4e0d4 #a8c4ba #cdb9c6 #d9cbb0 #93b1c4'), band: pal('#8ea2af #b4997a #7f9183 #a8735d #70808f #c0a066 #97857a #5f6e7c'), metal: pal('#afb3b6 #8d9296 #d4d6d6 #5a5e63 #c3c0b8'), sheet: pal('#cad1d3 #b8c5cc #dad5c6 #a2b5c0 #d5d8d6'), color: pal('#3f6fa6 #4678ad #989ea1 #7e4036 #3f6d5a #c9cccb #5b88b5 #6f757a'), green: pal('#6a9078 #7a9a86 #64876f #84a08c #6f9283 #8b9d8c'), cement: pal('#a4a39c #96948d #b0ada5'), giwa: pal('#4a4c50 #43464a #54555a'), ground: pal('#8c8a85'), tankY: pal('#c9b45a #d8cfae #7fa3bd #b9bdbd'), church: pal('#a25f48 #c9c2b5 #8b8d90') };
const pick = (L, n) => L[Math.abs(n) % L.length];
// 곧게 이어지는 점을 지운다(창문이 토막 나지 않게)
function clean(r) { let o = r; for (let t = 0; t < 2; t++) { const L = []; for (let i = 0; i < o.length; i++) { const a = o[(i + o.length - 1) % o.length], b = o[i], c = o[(i + 1) % o.length], x = b[0] - a[0], y = b[1] - a[1], u = c[0] - b[0], v = c[1] - b[1], l = Math.hypot(x, y), m = Math.hypot(u, v); if (l < .12) continue; if (m > .12 && Math.abs(x * v - y * u) / (l * m) < .05 && x * u + y * v > 0) continue; L.push(b); } if (L.length < 3) return o; if (L.length === o.length) break; o = L; } return o; }
// 안쪽으로 t만큼 들인 고리. 꼭짓점 수는 그대로다
function inset(r, t) { const n = r.length; return r.map((b, i) => { const a = r[(i + n - 1) % n], c = r[(i + 1) % n], x = b[0] - a[0], y = b[1] - a[1], u = c[0] - b[0], v = c[1] - b[1], l = Math.hypot(x, y) || 1, m = Math.hypot(u, v) || 1, n1 = [-y / l, x / l], n2 = [-v / m, u / m], k = 1 + n1[0] * n2[0] + n1[1] * n2[1], s = t / Math.max(k, .35); return [b[0] + (n1[0] + n2[0]) * s, b[1] + (n1[1] + n2[1]) * s]; }); }
const inside = (x, y, p) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; };
// 가장 작은 둘레 네모: 가운데, 긴 쪽 방향, 긴 변, 짧은 변, 채운 비율
function frame(r, ar) { let best = null; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .4) continue; const c = (b[0] - a[0]) / l, s = (b[1] - a[1]) / l; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of r) { const u = p[0] * c + p[1] * s, v = p[1] * c - p[0] * s; if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v; } const A = (x1 - x0) * (y1 - y0); if (!best || A < best.A) best = { A, c, s, W: x1 - x0, V: y1 - y0, u: (x0 + x1) / 2, v: (y0 + y1) / 2 }; } if (!best) return null; const o = best; o.x = o.u * o.c - o.v * o.s; o.y = o.u * o.s + o.v * o.c; if (o.V > o.W) { [o.W, o.V] = [o.V, o.W]; [o.c, o.s] = [-o.s, o.c]; } o.fill = ar / o.A; return o; }

// 지붕 색 표. tools/korea_look.py의 ROOFS와 같은 차례(위성 사진에서 고른 번호 − 1)
const ROOFS = pal('#6a9078 #7a9a86 #587d68 #a4a39c #8b8a85 #c9c9c5 #e6e6e2 #4a78a8 #6f9cc0 #3b5b82 #a6584a #8a5040 #5f6063 #3f4246 #b6a58c #9a8a76 #7f8f8c #b9c4c8 #53705f #8f9e6c'), METAL = new Set([8, 9, 10, 11, 12]);
// 동네마다 지어진 때가 비슷하다: 200m 칸마다 정한 수에 건물마다의 차이를 더해 시기(0 = 80년대, 1 = 2010년대)를 짐작한다
const hash = (a, b) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
// 쓰임 → 짓는 법. s는 건물마다 다른 수, n은 층수. 벽돌 색, 창 모양, 층 높이, 1층, 지붕을 정한다
function recipe(b, ar, fr) { const s = b.sd, u = b.use, n = b.n, r = k => (s >> k) & 15, era = b.era, o = { st: ST.shop, bay: 3.3, l1: M.granite, c1: pick(C.stone, r(2)), l2: M.granite, c2: pick(C.stone, r(5)), gt: GT.same, gf: 3.3, fh: 3.3, roof: 'flat', rl: M.membrane, rc: r(3) < 7 ? pick(C.green, r(6)) : pick(C.cement, r(6)), par: 1 };
  const W = (l, c) => { o.l1 = M[l]; o.c1 = c; }, G = (l, c) => { o.l2 = M[l]; o.c2 = c; }, same = () => { o.l2 = o.l1; o.c2 = o.c1; };
  if (u === USE.apt) { o.st = ST.apt; o.bay = n < 7 ? 3.4 : 3.9; o.fh = 2.85; o.gf = 2.85; const k = b.pal || r(0); W('paint', pick(C.paint, k)); G(k % 3 ? 'granite' : 'paint', k % 3 ? pick(C.stone, k) : pick(C.band, k)); o.par = 1.4; o.rc = k % 2 ? pick(C.green, k) : pick(C.cement, k); }
  else if (u === USE.villa) { o.st = ST.villa; o.bay = 3.1; o.fh = 2.85; o.gf = 2.9; const k = r(0); if (b.sea && era < .7 && k < 9) { W('paint', pick(C.pastel, r(4))); r(7) < 6 ? G('granite', pick(C.stone, r(5))) : same(); o.gt = GT.door; } else if (era < .45) { k < 11 ? W(k < 8 ? 'facing' : 'brick', pick(C.red, r(4))) : k < 14 ? W('facing', pick(C.brown, r(4))) : W('stucco', pick(C.stucco, r(4))); r(7) < 6 ? G('granite', pick(C.stone, r(5))) : same(); o.gt = GT.door; } else if (era < .7) { k < 5 ? W('facing', pick(C.beige, r(4))) : k < 9 ? W('granite', pick(C.stone, r(4))) : k < 13 ? W('stucco', pick(C.stucco, r(4))) : W('facing', pick(C.red, r(4))); G('granite', pick(C.stone, r(5))); o.gt = n > 3 && r(8) < 9 ? GT.piloti : GT.door; } else { k < 6 ? W('facing', pick(C.gray, r(4))) : k < 11 ? W('granite', pick(C.stone, r(4))) : k < 13 ? W('stucco', pick(C.stucco, r(4))) : W('facing', pick(C.beige, r(4))); G('granite', pick(C.dark, r(5))); o.gt = n > 3 ? GT.piloti : GT.door; } }
  else if (u === USE.house) { o.st = ST.house; o.bay = 3.2; o.fh = 2.8; o.gf = 2.8; const k = r(0); b.sea && k < 12 ? W('stucco', pick(C.pastel, r(4))) : k < 6 ? W('brick', pick(C.red, r(4))) : k < 11 ? W('stucco', pick(C.stucco, r(4))) : k < 13 ? W('tile', pick(C.tile, r(4))) : W('facing', pick(C.beige, r(4))); same(); o.gt = GT.door; o.par = .7; }
  else if (u === USE.office) { const k = r(0); if (n > 9 ? k < 8 : k < 4) { o.st = ST.curtain; o.bay = 1.4; W('panel', pick(C.metal, r(4))); } else if (k < 12) { o.st = ST.grid; o.bay = k < 10 ? 1.8 : 3; k % 2 ? W('granite', pick(C.stone, r(4))) : W('panel', pick(C.metal, r(4))); } else { o.st = ST.ribbon; o.bay = 4; W(k % 2 ? 'tile' : 'panel', pick(k % 2 ? C.tile : C.metal, r(4))); } o.fh = 3.7; o.gf = 4.6; o.gt = GT.lobby; G('granite', pick(r(5) < 7 ? C.dark : C.stone, r(6))); o.par = 1.3; o.rc = pick(C.cement, r(6)); }
  else if (u === USE.plant) { o.st = ST.plant; o.bay = 5.5; o.fh = 4; o.gf = ar > 500 ? 7.2 : 5; const k = r(0) < 11; W(k ? 'sandwich' : 'brick', k ? pick(C.sheet, r(4)) : pick(C.red, r(4))); same(); o.gt = GT.roll; o.par = .3; if (n < 2.5) { o.roof = 'gable'; o.rl = M.steel; o.rise = .18; } o.rc = pick(C.color, r(5)); }
  else if (u === USE.school) { o.st = ST.school; o.bay = 3.2; o.fh = 3.4; o.gf = 3.6; const k = r(0) < 6; W(k ? 'facing' : 'paint', pick(k ? C.red : C.paint, r(4))); G('granite', pick(C.stone, r(5))); }
  else if (u === USE.church) { o.st = ST.church; o.bay = 3.6; o.fh = 4; o.gf = 4; W(r(0) < 9 ? 'facing' : 'granite', pick(C.church, r(4))); same(); o.par = .8; o.spire = true; }
  else if (u === USE.hanok) { o.st = ST.hanok; o.bay = 2.5; o.fh = o.gf = 2.7; W('stucco', rgb('#e2ddd0')); G('granite', pick(C.stone, r(5))); o.roof = 'hanok'; o.rl = M.giwa; o.rc = pick(C.giwa, r(5)); o.par = .05; o.rise = .42; }
  else if (u === USE.stay) { o.st = ST.stay; o.bay = 3.3; o.fh = 3; o.gf = 4; W(['granite', 'panel', 'stucco', 'facing'][r(0) % 4], pick([C.stone, C.metal, C.stucco, C.beige][r(0) % 4], r(4))); G('granite', pick(C.dark, r(5))); o.gt = GT.lobby; }
  else if (u === USE.public) { o.st = r(0) < 9 ? ST.ribbon : ST.grid; o.bay = 3; o.fh = 3.6; o.gf = 4; W('granite', pick(C.stone, r(4))); G('granite', pick(C.stone, r(5))); o.gt = GT.lobby; }
  else if (u === USE.shed) { o.st = ST.blind; const k = r(0) < 8; o.fh = o.gf = 2.8; W(k ? 'sandwich' : 'concrete', pick(k ? C.sheet : C.cement, r(4))); same(); o.par = .15; o.roof = n < 2 && r(6) < 9 ? 'gable' : 'flat'; o.rl = M.steel; o.rc = pick(C.color, r(5)); o.rise = .14; }
  else if (u === USE.hall) { o.st = ST.ribbon; o.bay = 4.5; o.fh = 5; o.gf = 7; W('panel', pick(C.metal, r(4))); G('granite', pick(C.stone, r(5))); o.gt = GT.lobby; o.rl = M.steel; o.rc = pick(C.metal, r(5)); }
  else if (u === USE.green) { o.st = ST.blind; o.fh = o.gf = 3.2; W('stucco', rgb('#dfe3e0')); same(); o.roof = 'arch'; o.par = 0; }
  else if (u === USE.canopy) { o.st = ST.blind; o.fh = o.gf = 4.6; W('panel', pick(C.metal, r(4))); same(); o.par = .2; o.rc = pick(C.metal, r(5)); }
  else { const k = r(0), small = n < 2.5; if (era < .5) { k < 5 ? W('tile', pick(C.tile, r(4))) : k < 9 ? W(k < 8 ? 'facing' : 'brick', pick(C.red, r(4))) : k < 12 ? W('granite', pick(C.stone, r(4))) : k < 14 ? W('facing', pick(C.beige, r(4))) : W('stucco', pick(C.stucco, r(4))); } else { k < 7 ? W('granite', pick(C.stone, r(4))) : k < 10 ? W('panel', pick(C.metal, r(4))) : k < 12 ? W('facing', pick(r(5) < 8 ? C.gray : C.beige, r(4))) : k < 14 ? W('stucco', pick(C.stucco, r(4))) : W('tile', pick(C.tile, r(4))); } o.st = !small && k % 5 === 4 ? ST.ribbon : ST.shop; o.bay = 3.6; o.fh = 3.45; o.gf = small ? 3.4 : 3.9; G('granite', pick(r(5) < 6 ? C.dark : C.stone, r(6))); o.gt = GT.shop; }
  // 위성 사진에서 읽은 지붕 색. 쇠 지붕 색이면 재질도 바꾼다. 지도에 색이 적혀 있으면 그것을 쓴다
  if (b.roof && o.roof !== 'hanok' && o.roof !== 'arch') { o.rc = ROOFS[b.roof - 1]; if (METAL.has(b.roof) && (o.roof === 'flat' && ar < 900 && n < 3.5 && fr.fill > .86 && u !== USE.school)) { o.roof = 'gable'; o.rl = b.roof > 10 ? M.cement : M.steel; o.rise = b.roof > 10 ? .42 : .2; } else if (METAL.has(b.roof) && (b.roof < 11 || ar > 350)) o.rl = M.steel; }
  const t = b.tag; if (t) { if (t.wall) { o.c1 = t.wall; if (u !== USE.apt) o.c2 = t.wall; } if (t.roof) o.rc = t.roof; if (t.shape) { o.roof = t.shape === 1 || t.shape === 2 ? 'gable' : t.shape === 3 ? (ar < 2500 ? 'arch' : 'flat') : 'flat'; o.rise ??= .4; if (o.roof === 'gable' && o.rl === M.membrane) o.rl = M.cement; if (u === USE.hanok) o.roof = 'hanok'; } }
  return o; }
// 쓰임과 층수로 높이를 정한다. 지도에 높이가 적혀 있으면 그 높이에 층을 맞춘다
export function dress(b) { const R = b.ring = b.R.map(clean), ar = b.ar = Math.abs(area(R[0])); b.fr = frame(R[0], ar) || { W: 1, V: 1, c: 1, s: 0, x: b.c[0], y: b.c[1], fill: 0 }; const X = b.q.i * 250 + b.c[0], Y = b.q.j * 250 + b.c[1]; b.sd = Math.floor(hash(Math.round(X * 2), Math.round(Y * 2)) * 65521); b.era = clamp(.5 + (hash(Math.floor(X / 220), Math.floor(Y / 220)) - .5) * .9 + (hash(b.sd, 77) - .5) * .6, 0, 1); b.sea = X > 1.122e6 && X < 1.166e6 && Y > 1.655e6 && Y < 1.706e6; b.use ||= guess(b); b.n0 = b.fl || Math.max(1, Math.round((b.h - 1) / 3.4)); tall(b); return b; }
export function tall(b) { b.n = b.fix || b.n0; const o = b.o = recipe(b, b.ar, b.fr); let par = o.roof === 'flat' ? o.par : 0; if (b.src === 2 && !b.fix) b.h = Math.min(b.h0, 560); else b.h = o.roof === 'flat' ? o.gf + (b.n - 1) * o.fh + par : o.gf + (b.n - 1) * o.fh + Math.min(b.fr.V * (o.rise || .2), 4.5); if (b.use === USE.canopy && b.src < 2 && !b.fix) b.h = 5.2; if (b.low >= b.h) b.low = b.fix ? 0 : Math.max(0, b.h - .6); return b.h; }
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// q: 조각, env: { gy(x, z) 땅 높이, base(b), EV 근거 색, why 켜짐, near(가까운 조각인가) }
export function buildBuildings(q, env, mat, lod = 2) { if (!q.b.length) return null; const B = new Bag(), { gy, base, roadAt } = env, sun = lod > 1;
  for (const b of q.b) { base(b); const R = b.ring, ar = b.ar, fr = b.fr, ev = b.fix ? 2 : b.src ? 1 : 0;
    // 벽마다 길과의 거리
    const E = []; for (const r of R) for (let i = 0; i < r.length; i++) { const a = r[i], e = r[(i + 1) % r.length], dx = e[0] - a[0], dy = e[1] - a[1], l = Math.hypot(dx, dy); if (l < .05) continue; const nx = dy / l, ny = -dx / l, mx = (a[0] + e[0]) / 2, my = (a[1] + e[1]) / 2; E.push({ a, e, l, nx, ny, mx, my, rd: l > 2 ? roadAt(q, mx, my, nx, ny) : null, hole: r !== R[0] }); }
    let main = null, ms = -1; for (const w of E) { const s = w.rd ? w.l ** .5 * (1 + w.rd.w * .25) / (2 + w.rd.d) : w.l * .002 * (1.2 - w.ny); w.s = s; if (!w.hole && s > ms) { ms = s; main = w; } } const o = { ...b.o }, road = main?.rd?.w || 0, apt = b.use === USE.apt, tower = apt && fr.W / fr.V < 1.7;
    const g0 = main ? Math.max(gy(q.x + main.a[0], q.z - main.a[1]), gy(q.x + main.e[0], q.z - main.e[1])) : b.g1, bent = o.roof === 'hanok' && (fr.fill < .84 || R.length > 1) && !b.low, flat = o.roof === 'flat' || (!bent && fr.fill < .8) || b.low, roof = flat ? 'flat' : o.roof, par = flat ? Math.min(o.par, b.h * .25) : 0, rise = roof === 'gable' ? Math.min(b.h * .35, fr.V * o.rise) : roof === 'hanok' ? b.h - o.gf : 0, top = b.g1 + b.h, eave = roof === 'flat' ? top : top - rise, bot = b.low ? b.g1 + b.low : b.g0 - .5, H = eave - par - g0;
    // 가게가 있거나 큰길 가의 상가면 1층은 가게, 아니면 현관이나 셔터
    const first = b.shops?.some(e => e[2] === 1 || e[2] === 0); if (o.gt === GT.shop && !first && road < 7) o.gt = (b.sd >> 7 & 15) < 5 ? GT.shut : (b.sd >> 7 & 15) < 10 ? GT.door : GT.shop; if ((b.use === USE.villa || b.use === USE.house) && first) { o.gt = GT.shop; o.gf = Math.max(o.gf, 3.3); } if (b.use === USE.apt && b.n < 7 && first) o.gt = GT.shop;
    let gf = o.gf, fh = o.fh, up = Math.max(0, b.src === 2 && !b.fl && !b.fix ? Math.round((H - gf) / fh) : b.n - 1); if (!up || H < gf + 2) { gf = Math.max(1, H); up = 0; } else { fh = (H - gf) / up; if (fh > 6) { up = Math.round((H - gf) / o.fh); fh = (H - gf) / up; } } if (up === 0 && (o.gt === GT.piloti || o.gt === GT.lobby && b.h < 5)) o.gt = GT.door; if (b.low) o.gt = GT.blank;
    b.face = { gf, fh, up, g0, shop: o.gt === GT.shop }; b.front = E.filter(w => !w.hole && w.l > 2.8 && (w === main || w.rd && w.rd.d < 9 && w.s > ms * .45)).sort((a, c) => c.s - a.s).slice(0, 4);
    const base0 = { st: o.st, bay: o.bay, l1: o.l1, l2: o.l2, c1: o.c1, c2: o.c2, gt: o.gt, gf: Math.max(0, gf), fh, H, ev };
    if (roof === 'arch') { arch(B, q, b, fr, base0, gy); continue; }
    E.forEach((w, i) => { const f = main && w.nx * main.nx + w.ny * main.ny; w.kind = apt ? (tower ? (w.l > 3.5 ? K.front : K.side) : w.l > fr.W * .3 && Math.abs(w.nx * fr.s - w.ny * fr.c) > .8 ? (w.ny < .2 ? K.front : K.back) : w.l > 5 && Math.abs(w.nx * fr.s - w.ny * fr.c) > .8 ? (w.ny < .2 ? K.front : K.back) : K.side) : w === main || (w.rd && w.rd.d < 7 && w.l > 3 && (o.gt === GT.shop || o.gt === GT.lobby || o.st > 2)) ? K.front : f < -.7 ? K.back : f > .7 && w.l > 2 ? K.front : K.side;
      if (o.st === ST.curtain || o.st === ST.grid) w.kind = w.kind === K.side ? (o.st === ST.curtain ? K.front : w.kind) : K.front;
      const p = { ...base0, L: w.l, sd: b.sd % 4093 + (i * .37 % 1) * .98 + .01, kind: w.kind }, za = gy(q.x + w.a[0], q.z - w.a[1]), ze = gy(q.x + w.e[0], q.z - w.e[1]), h = [w.nx, 0, -w.ny], y1 = roof === 'flat' ? top : eave; if (p.gt === GT.shop && w.kind === K.side && w.rd && w.rd.d < 6) p.kind = K.front;
      // u는 바깥에서 볼 때 왼쪽에서 오른쪽으로 는다
      const A = B, s = (B.room(4), A.v(w.a[0], bot, -w.a[1], ...h, 0, bot - g0, za, p)); A.v(w.e[0], bot, -w.e[1], ...h, w.l, bot - g0, ze, p); A.v(w.e[0], y1, -w.e[1], ...h, w.l, y1 - g0, ze, p); A.v(w.a[0], y1, -w.a[1], ...h, 0, y1 - g0, za, p); A.quad(s, s + 1, s + 2, s + 3); });
    if (apt) b.gable = E.filter(w => w.kind === K.side && w.l > 5).sort((a, c) => c.l - a.l); const pl = { ...base0, L: 1, H: 99, sd: b.sd % 4093 + .5, kind: K.plain, st: ST.blind, gt: 0, gf: 0, l2: o.l1 };
    if (roof === 'flat') { const t = Math.min(.24, fr.V * .06), I = R.map(r => par && sun ? inset(r, t) : r), y0 = top - par, rp = { ...pl, kind: K.flat, l1: o.rl, c1: o.rc };
      if (par) R.forEach((r, k) => { const s = I[k]; for (let i = 0; i < r.length; i++) { const j = (i + 1) % r.length, a = r[i], e = r[j], c = s[i], d = s[j], l = Math.hypot(e[0] - a[0], e[1] - a[1]); if (l < .05) continue; const nx = -(e[1] - a[1]) / l, ny = (e[0] - a[0]) / l; B.room(8); if (sun) { const m = B.v(a[0], top, -a[1], 0, 1, 0, 0, 0, top - 9, pl); B.v(e[0], top, -e[1], 0, 1, 0, l, 0, top - 9, pl); B.v(d[0], top, -d[1], 0, 1, 0, l, t, top - 9, pl); B.v(c[0], top, -c[1], 0, 1, 0, 0, t, top - 9, pl); B.quad(m, m + 1, m + 2, m + 3); } const n = B.v(d[0], y0, -d[1], nx, 0, -ny, 0, 0, y0 - .8, pl); B.v(c[0], y0, -c[1], nx, 0, -ny, l, 0, y0 - .8, pl); B.v(c[0], top, -c[1], nx, 0, -ny, l, par, y0 - .8, pl); B.v(d[0], top, -d[1], nx, 0, -ny, 0, par, y0 - .8, pl); B.quad(n, n + 1, n + 2, n + 3); } });
      const V = I.map(r => r.map(p => new THREE.Vector2(p[0], p[1]))), T3 = THREE.ShapeUtils.triangulateShape(V[0], V.slice(1)), n = B.n; B.room(I.reduce((a, r) => a + r.length, 0) * 2); for (const p of I.flat()) B.v(p[0], y0, -p[1], 0, 1, 0, p[0] * fr.c + p[1] * fr.s, p[1] * fr.c - p[0] * fr.s, y0 - 9, rp); for (const t3 of T3) B.X.push(n + t3[0], n + t3[1], n + t3[2]);
      if (b.low) { const m = B.n; for (const p of I.flat()) B.v(p[0], bot, -p[1], 0, -1, 0, p[0], p[1], bot - 9, pl); for (const t3 of T3) B.X.push(m + t3[0], m + t3[2], m + t3[1]); }
      if (sun) rooftop(B, b, o, fr, I[0], y0, pl, rp, ar, up); }
    else if (bent) hipped(B, R, o, eave, Math.min(rise, 1.9), pl); else pitched(B, b, o, fr, eave, rise, roof, pl);
    if (o.spire && sun) spire(B, b, fr, top, pl); }
  if (!B.n) return null; const m = new THREE.Mesh(B.geometry(), mat); m.castShadow = m.receiveShadow = true; return m; }

const area = p => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; };
// 쓰임 자료가 없을 때
const guess = b => b.apt ? USE.apt : b.h > 24 ? USE.office : b.h < 4 ? USE.shed : USE.shop;
// 상자 하나: 가운데(x, y), 방향(c, s), 크기, 바닥 높이
function box(B, x, y, c, s, w, v, y0, h, o, lid = o) { const P = [[-w, -v], [w, -v], [w, v], [-w, v]].map(([a, b]) => [x + (a * c - b * s) / 2, y + (a * s + b * c) / 2]); B.room(20); for (let i = 0; i < 4; i++) { const a = P[i], e = P[(i + 1) % 4], l = i % 2 ? v : w, nx = (e[1] - a[1]) / l, ny = -(e[0] - a[0]) / l, k = B.v(a[0], y0, -a[1], nx, 0, -ny, 0, 0, y0, o); B.v(e[0], y0, -e[1], nx, 0, -ny, l, 0, y0, o); B.v(e[0], y0 + h, -e[1], nx, 0, -ny, l, h, y0, o); B.v(a[0], y0 + h, -a[1], nx, 0, -ny, 0, h, y0, o); B.quad(k, k + 1, k + 2, k + 3); } const k = B.n; for (const [a, e] of P) B.v(a, y0 + h, -e, 0, 1, 0, a, e, y0 - 9, lid); B.quad(k, k + 1, k + 2, k + 3); }
function drum(B, x, y, r, y0, h, o) { const n = 10; B.room(n * 4 + n + 1); for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, e = (i + 1) / n * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), k = B.v(x + ca * r, y0, -(y + sa * r), ca, 0, -sa, a * r, 0, y0, o); B.v(x + ce * r, y0, -(y + se * r), ce, 0, -se, e * r, 0, y0, o); B.v(x + ce * r, y0 + h, -(y + se * r), ce, 0, -se, e * r, h, y0, o); B.v(x + ca * r, y0 + h, -(y + sa * r), ca, 0, -sa, a * r, h, y0, o); B.quad(k, k + 1, k + 2, k + 3); } const k = B.n; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; B.v(x + Math.cos(a) * r, y0 + h, -(y + Math.sin(a) * r), 0, 1, 0, 0, 0, y0 - 9, o); } for (let i = 1; i < n - 1; i++) B.X.push(k, k + i, k + i + 1); }
// 옥상에 있는 것들: 옥탑, 물탱크, 실외기
function rooftop(B, b, o, fr, ring, y, pl, rp, ar, up) { const s = b.sd, fits = (u, v, w, h) => { const P = [[-w, -h], [w, -h], [w, h], [-w, h], [0, 0]].map(([a, c]) => [u + a / 2, v + c / 2]).map(([a, c]) => [fr.x + a * fr.c - c * fr.s, fr.y + a * fr.s + c * fr.c]); return P.every(p => inside(p[0], p[1], ring)) ? P[4] : null; }, W = fr.W, V = fr.V, wall = { ...pl, l1: o.l1, c1: o.c1 }; if (b.low || b.use === USE.canopy || b.use === USE.shed || ar < 45) return;
  if (b.use === USE.apt) { const n = Math.max(1, Math.round(W / 26)); for (let i = 0; i < n; i++) { const u = (i + .5) / n * W - W / 2, p = fits(u, 0, 7, Math.min(6, V * .6)); if (p) { box(B, ...p, fr.c, fr.s, 7, Math.min(6, V * .6), y, 4.2, wall, rp); box(B, ...p, fr.c, fr.s, 3.4, Math.min(4, V * .4), y + 4.2, 2, wall, rp); } } return; }
  if (up >= 1) { const w = Math.min(ar > 300 ? 6 : 3.4, W * .4), v = Math.min(ar > 300 ? 5 : 3, V * .5), side = s & 1 ? 1 : -1; for (const [a, c] of [[.5, .5], [.5, 0], [0, .5], [0, 0]]) { const p = fits(side * (W - w - .8) * a, (s & 2 ? 1 : -1) * (V - v - .8) * c, w + .2, v + .2); if (p) { box(B, ...p, fr.c, fr.s, w, v, y, 2.6, wall, { ...rp }); break; } } }
  const put = (k, w, v, f) => { for (let t = 0; t < 4; t++) { const q = Math.imul(s + k * 131 + t * 977, 2654435761) >>> 0, u = ((q & 1023) / 1023 - .5) * (W - w - 1), z = ((q >> 10 & 1023) / 1023 - .5) * (V - v - 1), p = fits(u, z, w, v); if (p) return f(p, q); } };
  if (o.st === ST.villa || o.st === ST.house || o.st === ST.shop && ar < 260) { if (s % 5 < 3) put(1, 1.8, 1.8, (p, q) => drum(B, p[0], p[1], .7 + (q >> 20 & 3) * .1, y + .3, 1.5, { ...pl, l1: M.stucco, c1: pick(C.tankY, q >> 22) })); }
  const ac = b.use === USE.villa || b.use === USE.house ? s % 3 : Math.min(9, 1 + Math.round(ar / 70)), g = { ...pl, l1: M.panel, c1: [196, 196, 190] }; for (let i = 0; i < ac; i++) put(10 + i, 1.1, .6, p => box(B, ...p, fr.c, fr.s, .95, .38, y + .12, ar > 300 ? 1.5 : .85, g));
  if (ar > 420) put(40, 3, 3, p => box(B, ...p, fr.c, fr.s, 3, 2.4, y + .4, 2.2, { ...pl, l1: M.panel, c1: [214, 212, 200] })); }
// 비탈 지붕. 처마를 조금 내밀고, 한옥은 처마 끝을 들어 올린다
function pitched(B, b, o, fr, y, rise, kind, pl) { const h = kind === 'hanok', ov = h ? .9 : .35, W = fr.W / 2 + ov, V = fr.V / 2 + ov, r = { ...pl, kind: K.slope, l1: o.rl, c1: o.rc }, at = (u, v) => [fr.x + u * fr.c - v * fr.s, fr.y + u * fr.s + v * fr.c], n = h ? 8 : 1, yb = y - (h ? .1 : ov * rise / (fr.V / 2)), yt = y + rise, lift = u => h ? .55 * Math.abs(u) ** 3 : 0, gab = h ? W * .78 : W, sl = Math.hypot(V, yt - yb);
  for (const s of [1, -1]) { const nx = -fr.s * s, ny = fr.c * s, k = (yt - yb) / sl, e = V / sl; B.room((n + 1) * 2); const m = B.n; for (let i = 0; i <= n; i++) { const t = (i / n * 2 - 1) * s, a = at(-t * W, V * s), c = at(-t * gab, 0); B.v(a[0], yb + lift(t), -a[1], nx * k, e, -ny * k, (i / n) * W * 2, 0, yb - 9, r); B.v(c[0], yt + lift(t) * .5, -c[1], nx * k, e, -ny * k, (i / n) * W * 2, sl, yb - 9, r); } for (let i = 0; i < n; i++) B.X.push(m + i * 2, m + i * 2 + 2, m + i * 2 + 1, m + i * 2 + 1, m + i * 2 + 2, m + i * 2 + 3); }
  for (const s of [1, -1]) { const a = at(W * s, -V * s), c = at(W * s, V * s), d = at(gab * s, 0), e = at(s * fr.W / 2, -fr.V / 2 * s), f = at(s * fr.W / 2, fr.V / 2 * s), g = at(s * fr.W / 2, 0), nx = fr.c * s, ny = fr.s * s; B.room(6); if (h) { const k = B.v(a[0], yb + .55, -a[1], nx * .7, .7, -ny * .7, 0, 0, yb - 9, r); B.v(c[0], yb + .55, -c[1], nx * .7, .7, -ny * .7, V * 2, 0, yb - 9, r); B.v(d[0], yt + .27, -d[1], nx * .7, .7, -ny * .7, V, sl * .8, yb - 9, r); B.X.push(k, k + 1, k + 2); } else { const wl = { ...pl, l1: o.l1, c1: o.c1 }, k = B.v(e[0], y, -e[1], nx, 0, -ny, 0, 0, y - 9, wl); B.v(f[0], y, -f[1], nx, 0, -ny, fr.V, 0, y - 9, wl); B.v(g[0], yt, -g[1], nx, 0, -ny, fr.V / 2, rise, y - 9, wl); B.X.push(k, k + 1, k + 2); } }
  // 처마 밑과 용마루
  const c = [at(-W, -V), at(W, -V), at(W, V), at(-W, V)]; B.room(4); const k = B.n; for (const p of c) B.v(p[0], yb + (h ? .18 : -.02), -p[1], 0, -1, 0, p[0], p[1], yb - 1.2, { ...pl, l1: h ? M.wood : o.rl, c1: h ? [122, 84, 58] : o.rc }); B.X.push(k, k + 2, k + 1, k, k + 3, k + 2); if (h) box(B, fr.x, fr.y, fr.c, fr.s, gab * 2, .34, yt - .05, .5, { ...pl, l1: M.cement, c1: [70, 72, 76] }); }
// 네모가 아닌 한옥의 지붕: 둘레를 처마로 내밀고 안쪽으로 올려 모은다
function hipped(B, R, o, y, rise, pl) { const per = R.reduce((a, r) => a + r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0), 0), ar = Math.abs(area(R[0])) - R.slice(1).reduce((a, r) => a + Math.abs(area(r)), 0), t = Math.min(2.2, ar / per * .9), g = { ...pl, kind: K.slope, l1: o.rl, c1: o.rc }, I = [], h = rise * Math.min(1, t / 1.6), sl = Math.hypot(t + .8, h);
  for (const r of R) { const a = inset(r, -.8), c = inset(r, t); I.push(c); for (let i = 0; i < r.length; i++) { const j = (i + 1) % r.length, dx = r[j][0] - r[i][0], dy = r[j][1] - r[i][1], l = Math.hypot(dx, dy); if (l < .05) continue; const nx = dy / l * h / sl, ny = -dx / l * h / sl, up = (t + .8) / sl; B.room(8); const k = B.v(a[i][0], y - .1, -a[i][1], nx, up, -ny, 0, 0, y - 9, g); B.v(a[j][0], y - .1, -a[j][1], nx, up, -ny, l, 0, y - 9, g); B.v(c[j][0], y + h, -c[j][1], nx, up, -ny, l, sl, y - 9, g); B.v(c[i][0], y + h, -c[i][1], nx, up, -ny, 0, sl, y - 9, g); B.quad(k, k + 1, k + 2, k + 3); const e = { ...pl, l1: M.wood, c1: [122, 84, 58] }, m = B.v(a[i][0], y - .12, -a[i][1], 0, -1, 0, 0, 0, y - 1.2, e); B.v(r[i][0], y - .02, -r[i][1], 0, -1, 0, 0, .8, y - 1.2, e); B.v(r[j][0], y - .02, -r[j][1], 0, -1, 0, l, .8, y - 1.2, e); B.v(a[j][0], y - .12, -a[j][1], 0, -1, 0, l, 0, y - 1.2, e); B.quad(m, m + 1, m + 2, m + 3); } }
  const V = I.map(r => r.map(p => new THREE.Vector2(p[0], p[1]))), n = B.n; B.room(I.reduce((a, r) => a + r.length, 0)); for (const p of I.flat()) B.v(p[0], y + h, -p[1], 0, 1, 0, p[0], p[1], y - 9, g); for (const f of THREE.ShapeUtils.triangulateShape(V[0], V.slice(1))) B.X.push(n + f[0], n + f[1], n + f[2]); }
// 비닐하우스: 반원 기둥
function arch(B, q, b, fr, o, gy) { const n = 8, p = { ...o, L: 1, H: 99, sd: 1.5, kind: K.plain, st: ST.blind, gt: 0, gf: 0, l1: M.steel, c1: [204, 211, 208] }, at = (u, v) => [fr.x + u * fr.c - v * fr.s, fr.y + u * fr.s + v * fr.c], rows = Math.max(1, Math.round(fr.V / 7)), V = fr.V / rows, h = Math.min(3.6, V * .5); for (let r = 0; r < rows; r++) { const v0 = (r + .5) * V - fr.V / 2; for (let i = 0; i < n; i++) { const a = i / n * Math.PI, e = (i + 1) / n * Math.PI, P = [[-1, a], [1, a], [1, e], [-1, e]].map(([s, t]) => { const [x, y] = at(s * fr.W / 2, v0 - Math.cos(t) * V / 2), g = gy(q.x + x, q.z - y), ny = -Math.cos(t), k = [-fr.s * ny, fr.c * ny]; return [x, g - .1 + Math.sin(t) * h, -y, k[0], Math.sin(t), -k[1], s * fr.W / 2, t * V / 2, g]; }); B.room(4); const k = B.n; for (const c of P) B.v(...c, p); B.quad(k, k + 1, k + 2, k + 3); }
    for (const s of [1, -1]) { const [x, y] = at(s * fr.W / 2, v0), g = gy(q.x + x, q.z - y); B.room(n + 2); const k = B.v(x, g - .2, -y, fr.c * s, 0, -fr.s * s, 0, 0, g, p); for (let i = 0; i <= n; i++) { const t = i / n * Math.PI, [a, c] = at(s * fr.W / 2, v0 - s * Math.cos(t) * V / 2); B.v(a, g - .1 + Math.sin(t) * h, -c, fr.c * s, 0, -fr.s * s, i, 0, g, p); } for (let i = 1; i <= n; i++) B.X.push(k, k + i, k + i + 1); } } }
// 교회 첨탑과 십자가(밤에 붉게 켜진다)
function spire(B, b, fr, top, pl) { const e = s => [fr.x + s * (fr.W / 2 - 1.6) * fr.c, fr.y + s * (fr.W / 2 - 1.6) * fr.s], [x, y] = e(b.sd & 1 ? 1 : -1), h = Math.min(9, 4 + b.h * .35), w = Math.min(3, fr.V * .4), m = { ...pl, l1: M.panel, c1: [196, 198, 198] }; box(B, x, y, fr.c, fr.s, w, w, top - 1, 2.4, { ...pl }); const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, c]) => [x + (a * fr.c - c * fr.s) * w / 2, y + (a * fr.s + c * fr.c) * w / 2]), t = top + 1.4; B.room(12); for (let i = 0; i < 4; i++) { const a = P[i], c = P[(i + 1) % 4], nx = (c[1] - a[1]) / w, ny = -(c[0] - a[0]) / w, k = B.v(a[0], t, -a[1], nx * .95, .3, -ny * .95, 0, 0, t - 9, m); B.v(c[0], t, -c[1], nx * .95, .3, -ny * .95, w, 0, t - 9, m); B.v(x, t + h, -y, nx * .95, .3, -ny * .95, w / 2, h, t - 9, m); B.X.push(k, k + 1, k + 2); } const k = { ...pl, kind: K.cross }; box(B, x, y, fr.c, fr.s, .16, .16, t + h - .3, 2.3, k); box(B, x, y, fr.c, fr.s, 1.15, .16, t + h + 1.05, .16, k); }
