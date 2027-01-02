/* ============ THE WORLD: ITS SHAPE ============
   A planet the size of the Earth: 40,030 km round, from one seed. This file is the geography as pure functions: ask it about any
   spot and it answers the same every time, so nothing has to be stored. How high, how wet, how warm, what grows there.

   The big shapes come from tools/planet/world.js (outlines and ranges drawn by hand, then weathered and rained on), baked at 28 km a dot into
   41_atlas.js. Everything finer is worked out here. Who lives there (countries, cities, rivers, railways, airports) is in the atlas too.

   Places are in kilometres: X east from 0 to 40,030 and round again, Z south from the equator (north is negative). Written as a
   function so that a worker can be given its text. */
function globeOf(){
const SEED=20480313,R0=40030.208,KD=111.195,W=1440,H=720,KM=R0/W;
const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t;
/* ---------- noise: whole numbers in, the same answer on every machine ---------- */
const hash=(i,j,s)=>{let n=(Math.imul(i|0,374761393)+Math.imul(j|0,668265263)+Math.imul((s|0)+SEED,1442695041))|0;n=Math.imul(n^(n>>>13),1274126177);n^=n>>>16;n=Math.imul(n,2246822519);return(n^(n>>>13))>>>0};
const h01=(i,j,s)=>hash(i,j,s)/4294967296;
const GX=[1,.7071,0,-.7071,-1,-.7071,0,.7071,.9239,.3827,-.3827,-.9239,-.9239,-.3827,.3827,.9239],GZ=[0,.7071,1,.7071,0,-.7071,-1,-.7071,.3827,.9239,.9239,.3827,-.3827,-.9239,-.9239,-.3827];
/* gradient noise, -1 to 1 */
function gn(x,z,s){const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j,u=a*a*a*(a*(a*6-15)+10),v=b*b*b*(b*(b*6-15)+10);let k=hash(i,j,s)&15;const n0=GX[k]*a+GZ[k]*b;k=hash(i+1,j,s)&15;const n1=GX[k]*(a-1)+GZ[k]*b;k=hash(i,j+1,s)&15;const n2=GX[k]*a+GZ[k]*(b-1);k=hash(i+1,j+1,s)&15;const n3=GX[k]*(a-1)+GZ[k]*(b-1);const p=n0+(n1-n0)*u,q=n2+(n3-n2)*u;return 1.5*(p+(q-p)*v)}
const ridge=(x,z,s,o)=>{let t=0,a=.5,w=0,p=1;for(let k=0;k<o;k++){let n=1-Math.abs(gn(x,z,s+k));n*=n;t+=a*n*p;w+=a;p=cl(n*1.6,0,1);a*=.5;x=x*2.07+5.1;z=z*2.07-3.3}return t/w};
/* a stream of numbers from a word */
const rngOf=w=>{w=String(w);let h=2166136261^SEED;for(let i=0;i<w.length;i++)h=Math.imul(h^w.charCodeAt(i),16777619);return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
/* ---------- the baked shapes ---------- */
/* F kilometres in from the shore (minus: out to sea), M how high the mountains want to be, P how high the plain lies, W how wet 0 to 1 */
let F=null,M=null,P=null,Q=null;const load=o=>{F=o.f;M=o.mt;P=o.pl;Q=o.wet;return api};
/* squeezing them into bytes and back. The shore is kept finely, the deep sea is not */
const enc={f:v=>{const a=Math.sqrt(Math.min(1,Math.abs(v)/900))*127,b=a<42?Math.round(a):a<70?42+Math.round((a-42)/4)*4:v<0?82:70+Math.min(3,Math.round((a-70)/16))*16;return(v<0?-b:b)+128},mt:v=>Math.round(cl(v/120,0,63))*4,pl:v=>Math.round(cl(v/120,0,42))*6,wet:v=>Math.round(cl(v,0,1)*36)*7};
const dec={f:b=>{const v=(b-128)/127;return Math.sign(v)*v*v*900},mt:b=>b*30,pl:b=>b*20,wet:b=>b/252};
const KEY=['f','mt','pl','wet'];
function unpack(u){const n=W*H,o={};KEY.forEach((k,q)=>{const a=o[k]=new Float32Array(n),T=new Float32Array(256);for(let b=0;b<256;b++)T[b]=dec[k](b);for(let j=0;j<H;j++){let p=0;for(let i=0;i<W;i++){p=(p+u[q*n+j*W+i])&255;a[j*W+i]=T[p]}}});return o}
function pack(o){const n=W*H,u=new Uint8Array(n*4);KEY.forEach((k,q)=>{for(let j=0;j<H;j++){let p=0;for(let i=0;i<W;i++){const b=enc[k](o[k][j*W+i]);u[q*n+j*W+i]=(b-p)&255;p=b}}});return u}
/* smooth reading between the dots */
const cu=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
function macro(X,Z,o){const wx=X+gn(X/95,Z/95,1)*17+gn(X/38,Z/38,2)*7.5,wz=Z+gn(X/95+31,Z/95,3)*17+gn(X/38+17,Z/38,4)*7.5;
 const x=wx/KM-.5,z=cl(wz/KM+H/2-.5,1,H-3),i=Math.floor(x),j=Math.floor(z),t=x-i,v=z-j,m=q=>((q%W)+W)%W,a=m(i-1),b=m(i),c=m(i+1),d=m(i+2),r0=(j-1)*W,r1=r0+W,r2=r1+W,r3=r2+W;
 const g=A=>cu(cu(A[r0+a],A[r0+b],A[r0+c],A[r0+d],t),cu(A[r1+a],A[r1+b],A[r1+c],A[r1+d],t),cu(A[r2+a],A[r2+b],A[r2+c],A[r2+d],t),cu(A[r3+a],A[r3+b],A[r3+c],A[r3+d],t),v),l=A=>(A[r1+b]*(1-t)+A[r1+c]*t)*(1-v)+(A[r2+b]*(1-t)+A[r2+c]*t)*v;
 o.f=g(F);o.mt=Math.max(0,l(M));o.pl=Math.max(0,l(P));o.wet=l(Q);o.f+=gn(X/47,Z/47,7)*7*Math.exp(-Math.abs(o.f)/60);return home(X,Z,o)}
/* round home the shore is bent to suit the town: sea to the east of it, a river mouth, gentle land to the west */
const HOME={X:17062,Z:-5905};
function home(X,Z,o){const dx=X-HOME.X,dz=Z-HOME.Z;if(dx>90||dx<-90||dz>90||dz<-90||!HOME.X)return o;const d=Math.hypot(dx,dz);if(d>90)return o;const k=sm((90-d)/50),want=cl(1.35-dx+1.1*Math.sin(dz*.23+.6)*sm((Math.abs(dz)-1.6)/4)+4.6*gn(dz/13,2.5,77)*sm((Math.abs(dz)-3)/9)+Math.abs(dz)*.05,-60,70);o.f=mix(o.f,want,k);o.mt*=1-k;o.pl*=1-k;if(d<60)o.pl=0;return o}

/* ---------- how high the ground is, in metres above the sea ----------
   lod: how many metres apart the caller's points are; finer noise than that is left out */
const T_={f:0,mt:0,pl:0,wet:0};
const height=(X,Z,lod,o)=>{o=o||T_;macro(X,Z,o);return relief(X,Z,o,lod||0)};
/* the same, when the big shapes are already known (they change slowly, so callers keep them on a coarse grid).
   flat: 0 wild, 1 a place somebody has levelled for a city */
function relief(X,Z,o,lod,flat){const L=lod||0,s=100;let dc=o.f;dc+=gn(X/19,Z/19,s+8)*3.4*Math.exp(-Math.abs(dc)/50)+gn(X/7.3,Z/7.3,s+9)*1.5;if(L<900)dc+=gn(X/2.6,Z/2.6,s+10)*.5;if(L<300)dc+=gn(X/.9,Z/.9,s+11)*.15;
 if(dc<0){const q=-dc;if(q<.014)return-q*93.7;/* the land goes into the sea at a slope, so that there's a beach */return-(q<14?1.2+q*8+(q>2?(q-2)*2.2:0):Math.min(5200,140+(q-14)*24))}
 const rough=.5+.5*gn(X/150,Z/150,s+20),cliff=sm((gn(X/26,Z/26,s+21)-.12)/.3),in3=sm(dc/2.6),in60=1-Math.exp(-dc/70),w1=flat?1-flat:1;
 let h=1.2+cliff*22*sm((dc-.015)/.05)*w1+(1-cliff*w1)*5*sm(dc/.5)+46*in60+o.pl*sm(dc/190);
 const mt=o.mt*(flat?1-.85*flat:1),ah=(10+92*rough*rough+mt*.10)*in3;let n=0,a=.5,x=X/6.4,z=Z/6.4,w=6400;for(let k=0;k<8;k++){if(w<L*1.6)break;n+=a*(k>1&&flat?1-flat:1)*gn(x,z,s+30+k);a*=.47;x=x*2.03+3.1;z=z*2.03-8.7;w/=2.03}h+=ah*n*1.5;
 if(mt>40){const q=ridge(X/34,Z/34,s+40,L>1500?3:L>400?5:L>60?7:9);h+=mt*(.16+1.05*q*q)*sm(dc/14)}
 // canyons and tables where it is high and dry
 if(o.pl>500&&o.wet<.3&&!flat){const v=Math.abs(gn(X/21,Z/21,s+60)+.3*gn(X/6,Z/6,s+61));h-=o.pl*.34*sm((.12-v)/.1)*sm((.3-o.wet)/.1)}
 /* seas of sand: ridge behind ridge, square to the wind, a long back and a short steep face, bigger in some places than others and gone in between */
 if(L<130&&o.wet<.34&&mt<900&&dc>.4){const rn=o.wet+(o.f<90?.10*(1-Math.max(0,o.f)/90):0)+gn(X/260,Z/260,71)*.10+gn(X/90,Z/90,72)*.05,k=sm((.19-rn)/.065)*w1*sm((dc-.4)/1.2)*(1-sm((mt-250)/600));if(k>.01)h+=k*dune(X,Z)}
 return Math.max(h,.6)*(dc<.014?dc/.014:1)}
function dune(X,Z){const wx=X+.13*gn(X/.75,Z/.75,181)+.30*gn(X/2.6,Z/2.6,182),wz=Z+.12*gn(X/.6,Z/.6,183),u=wx*.932+wz*.362,am=cl(.62+.70*gn(X/2.1,Z/2.1,184)+.40*gn(X/.62,Z/.62,185),0,1.1),pf=(p,c)=>{p-=Math.floor(p);if(p<c){const q=p/c;return .35*q*q*(3-2*q)+.65*Math.pow(q,1.35)}return Math.pow(1-(p-c)/(1-c),1.18)};/* the brink is sharp: that's the line where the light stops */return 25*am*am*pf(u/.33,.75)+am*3.4*pf((u*.94-wz*.3)/.074+.3,.71)*(1-am*.35)}

/* ---------- climate ---------- */
const latOf=Z=>-Z/KD;
const BIO=['ice','tundra','taiga','forest','farmland','heath','med','steppe','semidesert','desert','savanna','monsoon','jungle','alpine','wetland'],BI={};BIO.forEach((b,i)=>BI[b]=i);
/* t: mean temperature, r: rain 0..1, b: what grows */
/* The rain that was baked is how much falls next to how much falls elsewhere, and that made half the warm world jungle. This is how far it goes
   once the sun has had its share: about a sixth of the warm land is desert, another sixth nearly, and a quarter is jungle. Cool places keep most of theirs. */
const HOTR=[[0,0],[.30,.05],[.47,.13],[.67,.26],[.89,.50],[.975,.72],[1,1]],COOLR=[[0,0],[.21,.10],[.27,.20],[.37,.32],[.50,.50],[1,1]],bend=(T,r)=>{for(let i=1;i<T.length;i++)if(r<=T[i][0]){const a=T[i-1],b=T[i];return a[1]+(b[1]-a[1])*(r-a[0])/(b[0]-a[0])}return 1};
/* and where the people who settled somewhere would have known better: [X, Z, how far, how wet, how firmly]. Rice country gets its rain, olive country
   gets just enough, and the grass sea is grass */
const TUNE=[[29700,-3900,1900,.90,.8],[30743,-2384,1000,.96,.85],[28438,-2100,1400,.95,.8],[33144,-2231,1300,.96,.8],[8505,3648,1700,.88,.75],[10600,2200,1300,.96,.7],[34844,3915,1100,.80,.7],[17500,-3750,1500,.80,.7],[14600,-4150,1000,.76,.7],[20257,-4372,800,.74,.5],[26466,-5159,1700,.33,.8],[25379,-2000,1300,.90,.55],[15997,967,1500,1,.7],[17900,902,1300,.86,.7]],wetAt=(X,Z,r)=>{for(const q of TUNE){const m=q[2]*1.25,z=Z-q[1];if(z>m||z<-m)continue;const x=dX(X-q[0]);if(x>m||x<-m)continue;const d=Math.sqrt(x*x+z*z);if(d<m)r=mix(r,q[3],q[4]*sm((m-d)/(q[2]*.7)))}return r};
function climate(X,Z,h,o){const la=latOf(Z),al=Math.abs(la);const t=27.8-Math.pow(al/90,2.05)*61+gn(X/420,Z/420,70)*2.2-Math.max(0,h)*.0062+(o.f<150&&al>38?3.4*(1-Math.max(0,o.f)/150):0);
 const r0=cl(wetAt(X,Z,o.wet)+(o.f<90?.10*(1-Math.max(0,o.f)/90):0)+gn(X/260,Z/260,71)*.10+gn(X/90,Z/90,72)*.05,0,1),r=mix(bend(COOLR,r0),bend(HOTR,r0),sm((t-13)/7));
 let b;if(t<-12)b=BI.ice;else if(t<-1.2)b=h>1500?BI.alpine:BI.tundra;else if(h>1900&&t<8.5)b=BI.alpine;else if(t<5)b=r<.2?BI.steppe:BI.taiga;else if(t<16.5)b=r<.10?BI.desert:r<.2?BI.semidesert:r<.32?BI.steppe:al<45&&r<.5&&t>12.5?BI.med:r>.8&&gn(X/110,Z/110,74)>.16?BI.heath:gn(X/64,Z/64,73)>.18+(r-.6)*-.8?BI.forest:BI.farmland;
 else if(t<21.5)b=r<.13?BI.desert:r<.25?BI.semidesert:r<.46?BI.med:r<.62?BI.farmland:BI.forest;else b=r<.13?BI.desert:r<.26?BI.semidesert:r<.5?BI.savanna:r<.72?BI.monsoon:BI.jungle;
 return{t,r,b,k:BIO[b],la}}
/* seasons: how much warmer or colder than usual it is. d day of the year (0 is the first of January), la latitude */
const season=(la,d)=>-Math.cos((d-20)/365*6.2832)*(la>=0?1:-1)*Math.min(1,Math.abs(la)/52)*12;
/* ---------- round the world ---------- */
const wrap=X=>((X%R0)+R0)%R0,dX=d=>{d%=R0;return d>R0/2?d-R0:d<-R0/2?d+R0:d};
const dist=(x1,z1,x2,z2)=>Math.hypot(dX(x1-x2),z1-z2);
const api={SEED,R0,KD,W,H,KM,HOME,BIO,BI,hash,h01,gn,ridge,rngOf,load,pack,unpack,macro,height,relief,climate,season,latOf,wrap,dX,dist,cl,sm,mix,get ok(){return!!F}};return api}
const GLOBE=globeOf();
