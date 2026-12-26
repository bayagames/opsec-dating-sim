/* step two of making the world: who lives there. Reads the baked shapes and lore.js, writes src/41_atlas.js.
     node tools/planet/bake.js && node tools/planet/make.js
   Rivers run downhill from where the rain falls. Countries grow out from where their group is until a mountain, a sea or a neighbour stops
   them. Cities take the good spots first: river mouths, bays, farmland. Railways and roads go round what they can't go over. */
const{GLOBE:G,R,fs}=require('./lib.js'),L=require('./lore.js'),z=require('zlib');const t0=Date.now(),say=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',...a);
const S=G.R0/4000,W=4000,H=1580,ZT=-H/2*S,N=W*H,cl=G.cl,sm=G.sm,rng=G.rngOf;const wx=i=>((i%W)+W)%W,XX=i=>(i+.5)*S,ZZ=j=>ZT+(j+.5)*S;
/* ---------- the ground, 10 km a square ---------- */
const h=new Float32Array(N).fill(-500),bio=new Uint8Array(N).fill(255),wet=new Float32Array(N),mtn=new Float32Array(N),o={};
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,y=G.height(XX(i),ZZ(j),S*1000,o);h[k]=y;if(y>0){const c=G.climate(XX(i),ZZ(j),y,o);bio[k]=c.b;wet[k]=c.r;mtn[k]=o.mt}}
say('ground');
/* ---------- rivers ---------- */
const lev=new Float32Array(N),dir=new Int32Array(N).fill(-1),order=[],B=[];{const seen=new Uint8Array(N);const push=(k,l)=>{const b=Math.max(0,Math.floor(l));(B[b]||(B[b]=[])).push(k)};
 for(let k=0;k<N;k++)if(h[k]<=0){seen[k]=1;const i=k%W,j=k/W|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=j+b;if(q<0||q>=H)continue;const n=q*W+wx(i+a);if(h[n]>0&&!seen[n]){seen[n]=1;lev[n]=h[n];dir[n]=k;push(n,h[n])}}}
 for(let b=0;b<B.length;b++){const q=B[b];if(!q)continue;for(let c=0;c<q.length;c++){const k=q[c];order.push(k);const i=k%W,j=k/W|0,s=G.hash(i,j,5)&7;for(let e=0;e<8;e++){const d=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]][(e+s)&7],y=j+d[1];if(y<0||y>=H)continue;const n=y*W+wx(i+d[0]);if(seen[n])continue;seen[n]=1;lev[n]=Math.max(h[n],lev[k]+.02);dir[n]=k;push(n,lev[n])}}B[b]=null}}
const Q=new Float32Array(N);for(let c=order.length-1;c>=0;c--){const k=order[c],b=bio[k];Q[k]+=Math.max(0,wet[k]-.1)*5.2+(b===0?.2:0);if(h[dir[k]]>0)Q[dir[k]]+=Q[k]}
const QT=520,RIV=[];{const up=new Uint8Array(N);for(const k of order)if(Q[k]>=QT&&h[dir[k]]>0&&Q[dir[k]]>=QT)up[dir[k]]=1;const done=new Uint8Array(N);const src=order.filter(k=>Q[k]>=QT&&!up[k]).sort((a,b)=>Q[b]-Q[a]);
 // longest first: walk down until the sea or a river already drawn
 const len=k=>{let n=0;while(h[k]>0){n++;k=dir[k]}return n};src.sort((a,b)=>len(b)-len(a));
 for(const k0 of src){const P=[];let k=k0,X0=null;while(true){const i=k%W,j=k/W|0;let x=XX(i)+(G.h01(i,j,81)-.5)*7,y=ZZ(j)+(G.h01(i,j,82)-.5)*7;if(X0!==null)x=X0+G.dX(x-X0);X0=x;P.push([x,y,h[k]>0?lev[k]:0,Q[k]]);if(h[k]<=0||done[k])break;done[k]=1;k=dir[k]}if(P.length>5)RIV.push(P.filter((p,i)=>!i||i===P.length-1||i%2===0||P.length<8))}}
say('rivers',RIV.length,'points',RIV.reduce((a,p)=>a+p.length,0),'widest',Math.round(Q.reduce((a,b)=>Math.max(a,b),0)));
/* ---------- countries ---------- */
const CW=1000,CH=Math.floor(H/4),CS=S*4;const cland=new Uint8Array(CW*CH),cm=new Float32Array(CW*CH);for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){let n=0,m=0;for(let b=0;b<4;b++)for(let a=0;a<4;a++){const k=(j*4+b)*W+i*4+a;if(h[k]>0)n++;m+=mtn[k]}cland[j*CW+i]=n>0?n:0;cm[j*CW+i]=m/16}
const crv=new Uint8Array(CW*CH);for(let k=0;k<N;k++)if(Q[k]>2600)crv[(k/W>>2)*CW+(k%W>>2)]=1;
class Heap{constructor(){this.k=[];this.v=[]}push(v,k){const K=this.k,V=this.v;let i=K.length;K.push(k);V.push(v);while(i>0){const p=i-1>>1;if(K[p]<=k)break;K[i]=K[p];V[i]=V[p];i=p}K[i]=k;V[i]=v}pop(){const K=this.k,V=this.v,r=V[0];this.top=K[0];const k=K.pop(),v=V.pop(),n=K.length;if(n){let i=0;for(;;){let c=i*2+1;if(c>=n)break;if(c+1<n&&K[c+1]<K[c])c++;if(K[c]>=k)break;K[i]=K[c];V[i]=V[c];i=c}K[i]=k;V[i]=v}return r}get n(){return this.k.length}}
const cidx=(X,Z)=>cl(Math.floor((Z-ZT)/CS),0,CH-1)*CW+cl(Math.floor(G.wrap(X)/CS),0,CW-1);const cx=k=>(k%CW+.5)*CS,cz=k=>ZT+((k/CW|0)+.5)*CS;
/* spread out from seeds: [cell, owner, how fast, how far at most]. Over mountains slowly, over the sea slower still */
function grow(seeds,ok){const own=new Int16Array(CW*CH).fill(-1),best=new Float64Array(CW*CH).fill(1e9),H_=new Heap();seeds.forEach((s,n)=>{if(best[s[0]]>0){best[s[0]]=0;own[s[0]]=n;H_.push([s[0],n,0],0)}});while(H_.n){const[k,n,c]=H_.pop();if(own[k]!==n||best[k]<c-1e-6)continue;const s=seeds[n],i=k%CW,j=k/CW|0;for(let e=0;e<8;e++){const a=[1,1,0,-1,-1,-1,0,1][e],b=[0,1,1,1,0,-1,-1,-1][e],y=j+b;if(y<0||y>=CH)continue;const q=y*CW+((i+a)%CW+CW)%CW;if(ok&&!ok(q,s[1]))continue;const land=cland[q]>0,st=(a&&b?1.414:1)*(land?(1+cm[q]/700+1.1*G.h01(q,7,3)+(crv[q]?1.6:0))/s[2]:s[4]||3.4),d=c+st;if(d>s[3])continue;if(d<best[q]){best[q]=d;own[q]=n;H_.push([q,n,d],d)}}}return own}
const GR=L.GROUPS;const gs=[];GR.forEach((g,n)=>g.at.forEach(a=>gs.push([cidx(a[0],a[1]),n,g.small?.55:1,g.small?(g.id==='eyec'?30:9):95])));
/* the ice stays nobody's */
const nobody=k=>cz(k)>7350;const go=grow(gs,(k)=>!nobody(k));const gown=new Int16Array(CW*CH).fill(-1);for(let k=0;k<gown.length;k++)if(go[k]>=0)gown[k]=gs[go[k]][1];
const CT=[],cs=[],DISC=[];
/* how big each is to be. Biggest are put down first, each where it has room, small ones for choice on a coast or in the hills */
{const all=[];GR.forEach((g,n)=>{const r=rng('size '+g.id),md={hes:.085,qad:.13,tal:.11,col:.16,cor:.2,umb:.22,nor:.3,ost:.4,aur:.16,she:.2,ara:.16}[g.c];g.names.forEach((nm,q)=>{const e=(r()+r()+r()+r()-2)*1.72;CT.push({n:nm,g:n});all.push({i:CT.length-1,n,nm,t:L.SIZE[nm]||(L.TINY[nm]?L.TINY[nm][0]**2*3.14e-6:md*Math.exp(e*1.15))})})});
 const cells=GR.map(()=>[]);for(let k=0;k<gown.length;k++)if(gown[k]>=0&&cland[k]>5)cells[gown[k]].push(k);const S_=[];const shore=k=>{let n=0;for(const d of[1,-1,CW,-CW])if(!cland[k+d])n++;return n};
 for(const a of[...all].sort((a,b)=>b.t-a.t)){const C=cells[a.n],r=rng('seat '+a.nm),R1=Math.sqrt(a.t*1e6/3.14);let b=C[0],bs=-1e9;if(!C.length)console.log('no room',a.nm);if(a.nm==='Tarrow')b=cidx(G.HOME.X,G.HOME.Z);else for(let t=0;t<500&&C.length;t++){const k=C[r()*C.length|0];let m=1.2;for(const s of S_){const d=G.dist(cx(k),cz(k),cx(s.k),cz(s.k))/(R1+s.r+30);if(d<m)m=d}const sh=shore(k),v=m*2+r()*.25+(a.t<.05?(sh===1||sh===2?.35:0)+Math.min(.3,cm[k]/3000):a.t>1.5?-sh*.4:0);if(v>bs){bs=v;b=k}}S_.push({k:b,r:R1});a.k=b;CT[a.i].seat=b;CT[a.i].t=a.t}
 all.sort((a,b)=>a.i-b.i);for(const a of all){const T=L.TINY[a.nm];if(T)DISC.push([a.i,cx(a.k),cz(a.k),T[0],T[1]]);cs.push([a.k,a.n,T?1e-6:cl(Math.pow(a.t/.3,.42),.12,4.5),1e9,6])}}
/* the land is cut into provinces along rivers and ranges, and the countries collect them the way countries did: whoever is furthest short of its
   size takes the neighbour that suits it best. So shapes come out like real ones, with corners and tails and the odd bit across the water */
let cown;{const free=[];for(let k=0;k<CW*CH;k++)if(cland[k]&&!nobody(k))free.push(k);const r=rng('provinces'),taken=new Uint8Array(CW*CH),P=[];
 cs.forEach((c,n)=>{if(!taken[c[0]]&&!L.TINY[CT[n].n]){taken[c[0]]=1;P.push([c[0],0,1,7])}else P.push(null)});const NC=P.length;
 for(let t=0;t<40000&&P.length<3700;t++){const k=free[r()*free.length|0];if(taken[k])continue;let near_=0;const w=cz(k)<-6800?3:GR[gown[k]>=0?gown[k]:0].c==='hes'||GR[gown[k]>=0?gown[k]:0].c==='she'?1:2;for(let b=-w;b<=w&&!near_;b++)for(let a=-w;a<=w;a++)if(taken[k+b*CW+a]){near_=1;break}if(near_&&r()>.03)continue;taken[k]=1;P.push([k,0,.8+.5*r(),7])}
 const live=P.map((p,i)=>p?i:-1).filter(i=>i>=0),prov=grow(live.map(i=>P[i]),k=>!nobody(k)),NP=live.length;for(let k=0;k<prov.length;k++)if(prov[k]>=0)prov[k]=live[prov[k]];
 const sz=new Float64Array(P.length),edge=P.map(()=>new Map()),per=new Float64Array(P.length),mount=new Float64Array(P.length),gv=P.map(()=>new Map());
 for(let k=0;k<prov.length;k++){const a=prov[k];if(a<0)continue;if(cland[k]){sz[a]+=cland[k]/16*CS*CS/1e6;mount[a]+=cm[k];gv[a].set(gown[k],(gv[a].get(gown[k])||0)+1)}for(const e of[1,CW]){const q=k+e,b=prov[q];if(q>=prov.length||b<0||b===a)continue;const w=cland[k]&&cland[q]?1/(1+Math.max(cm[k],cm[q])/900)/(crv[k]||crv[q]?1.8:1):.05;edge[a].set(b,(edge[a].get(b)||0)+w);edge[b].set(a,(edge[b].get(a)||0)+w);per[a]+=w;per[b]+=w}}
 const grp=gv.map(m=>{let b=-1,n=0;for(const[g,c]of m)if(c>n){n=c;b=g}return b});
 const own=new Int16Array(P.length).fill(-1),have=new Float64Array(CT.length);cs.forEach((c,n)=>{if(P[n]){own[n]=n;have[n]=sz[n]}});
 /* what's left on each continent after the ones set by hand is shared out among the rest */
 const land={},hand={},rest={};for(let i=0;i<P.length;i++)if(P[i]&&grp[i]>=0){const c=GR[grp[i]].c;land[c]=(land[c]||0)+sz[i]}CT.forEach(c=>{const m=GR[c.g].c;if(L.TINY[c.n])return;if(L.SIZE[c.n])hand[m]=(hand[m]||0)+c.t;else rest[m]=(rest[m]||0)+c.t});CT.forEach(c=>{const m=GR[c.g].c,f=Math.max(.35,(land[m]-(hand[m]||0))/rest[m]);if(!L.SIZE[c.n])c.t*=f});say('shares',Object.keys(land).map(m=>m+' '+land[m].toFixed(1)+' x'+((land[m]-(hand[m]||0))/rest[m]).toFixed(2)).join(', '));
 const stuck=new Uint8Array(CT.length);for(;;){let c=-1,f=1e9;for(let n=0;n<CT.length;n++)if(P[n]&&!stuck[n]){const v=(have[n]+.012)/CT[n].t;if(v<f){f=v;c=n}}if(c<0)break;
  const cand=new Map();for(let i=0;i<P.length;i++)if(own[i]===c)for(const[b,w]of edge[i])if(own[b]<0)cand.set(b,(cand.get(b)||0)+w);if(!cand.size){stuck[c]=1;continue}
  let best=-1,bs=-1e9;const s=cs[c][0],R1=Math.sqrt(CT[c].t*1e6/3.14);for(const[b,w]of cand){const v=w/(per[b]+.01)*1.5+(grp[b]===CT[c].g?.55:GR[grp[b]>=0?grp[b]:0].c===GR[CT[c].g].c?0:-.9)-G.dist(cx(P[b][0]),cz(P[b][0]),cx(s),cz(s))/R1*.5-(have[c]+sz[b]>CT[c].t*2.2?1.2:0)+r()*.22;if(v>bs){bs=v;best=b}}
  own[best]=c;have[c]+=sz[best]}
 cown=new Int16Array(CW*CH).fill(-1);for(let k=0;k<prov.length;k++)if(prov[k]>=0&&own[prov[k]]>=0)cown[k]=own[prov[k]];
 /* rocks too far out for anybody belong to whoever is nearest */
 for(const k of free)if(cown[k]<0){let b=-1;for(let R_=1;R_<90&&b<0;R_++)for(let a=-R_;a<=R_&&b<0;a++)for(const q of[k+a+R_*CW,k+a-R_*CW,k+R_+a*CW,k-R_+a*CW])if(q>=0&&q<cown.length&&cown[q]>=0&&cland[q]){b=cown[q];break}cown[k]=b}}
/* the border between two is a line drawn by the wobble in the squares, the same way the game draws it */
const ctry=(X,Z)=>{const i=Math.floor(X/CS),j=Math.floor((Z-ZT)/CS);let b=-1,bd=1e9;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const y=j+q;if(y<0||y>=CH)continue;const a=((i+p)%CW+CW)%CW,w=cown[y*CW+a];if(w<0)continue;const d=(i+p+.5+(G.h01(a,y,91)-.5)*.8)*CS-X,e=ZT+(j+q+.5+(G.h01(a,y,92)-.5)*.8)*CS-Z,f=d*d+e*e;if(f<bd){bd=f;b=w}}return b};
const area=new Float64Array(CT.length),cellsOf=CT.map(()=>[]);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i;if(h[k]<=0)continue;const c=ctry(XX(i),ZZ(j));if(c>=0){area[c]+=S*S;cellsOf[c].push(k)}}
for(const d of DISC){/* stand it on dry land */const r=rng('dot '+d[0]);let b=null,bs=-1e9;for(let t=0;t<260;t++){const X=d[1]+(r()-.5)*CS*3,Z=d[2]+(r()-.5)*CS*3,y=G.height(X,Z,900,o);if(y<2)continue;const v=Math.min(60,o.f)*(d[3]>12?.02:.004)-(CT[d[0]].n==='Costa Chiara'||CT[d[0]].n==='Aomei'?o.f*.2:0)-y*.0004+r()*.2;if(v>bs){bs=v;b=[X,Z]}}if(b){d[1]=b[0];d[2]=b[1]}area[d[0]]=3.1416*d[3]*d[3];const i=Math.floor(G.wrap(d[1])/S),j=Math.floor((d[2]-ZT)/S);cellsOf[d[0]]=[j*W+i]}
{const q=[...area].sort((a,b)=>a-b);say('countries',CT.length,'km2 at 0 10 25 50 75 90 100%:',[0,.1,.25,.5,.75,.9,.9999].map(f=>Math.round(q[q.length*f|0])).join(' '))}
/* ---------- people ---------- */
const HAB=[0,.02,.10,.55,1,.4,.9,.3,.13,.035,.42,.95,.3,.05,.3],DENS={hes:1.1,nor:.5,qad:.9,umb:1.05,ara:2.6,she:1.7,tal:1.5,ost:.45,aur:.4,col:.75,cor:.8};const hab=new Float32Array(N);
for(let j=1;j<H-1;j++)for(let i=0;i<W;i++){const k=j*W+i;if(h[k]<=0)continue;let sea=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(h[(j+b)*W+wx(i+a)]<=0)sea++;let v=HAB[bio[k]];if(sea&&sea<7)v=(v+.12)*2;if(Q[k]>300)v=(v+.18)*(1.6+Math.min(1.8,Q[k]/9000));if(sea&&Q[k]>300)v*=1.5;v*=Math.exp(-mtn[k]/900);v*=Math.exp(1.5*G.gn(XX(i)/130,ZZ(j)/130,801)+.8*G.gn(XX(i)/45,ZZ(j)/45,802));hab[k]=v}
let tot=0;CT.forEach((c,n)=>{const g=GR[c.g];c.hab=cellsOf[n].reduce((a,k)=>a+hab[k],0)*DENS[g.c]*(g.small?14:1);tot+=c.hab});CT.forEach((c,n)=>{c.pop=c.hab/tot*7.6e9;c.pop=Math.max(c.pop,4e4)});for(const d of DISC)CT[d[0]].pop=d[4];
/* ---------- cities ---------- */
const CI=[],used=new Set(),grid=new Map(),gk=(X,Z)=>Math.floor(G.wrap(X)/60)+','+Math.floor(Z/60);const near=(X,Z,r)=>{const i=Math.floor(G.wrap(X)/60),j=Math.floor(Z/60),m=Math.ceil(G.R0/60),out=[];const q=Math.ceil(r/60);for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++)for(const c of grid.get((((i+a)%m)+m)%m+','+(j+b))||[])if(G.dist(X,Z,c.x,c.z)<r)out.push(c);return out};
const word=(r,cu)=>{const C=L.CUL[cu],A=C.a.split(' ').filter(Boolean),E=cu==='viet'?C.b.trim().split(/ +/).map(s=>' '+s):C.b.split(' ').filter(Boolean);for(let t=0;t<80;t++){let a=A[r()*A.length|0],b=E[r()*E.length|0];if(!a)continue;let w=a+b;if(a.endsWith('-'))w=a+b[0].toUpperCase()+b.slice(1);w=w.replace(/(.)\1\1/g,'$1$1').replace(/([aeiou])\1(?=[aeiou])/g,'$1');if(cu!=='suom'&&cu!=='poly'&&cu!=='maor'&&cu!=='nuna'&&cu!=='mong')w=w.replace(/aa+/g,'a').replace(/ii+/g,'i').replace(/uu+/g,'u');if(w.length<4||w.length>13)continue;if(/[bcdfghjklmnpqrstvwxz]{5}/i.test(w))continue;const q=r();if(q<.12&&C.w){const f=C.w[r()*C.w.length|0];w=f.includes('%')?f.replace('%',w).replace('% ','').trim():w}if(!used.has(w)){used.add(w);return w}}const w='New '+A[r()*A.length|0]+'ford '+CI.length;return w};

/* the exact spot: dry, level, by the water if there is any */
function spot(k,r,big){let b=null,bs=-1e9;for(let t=0;t<28;t++){const X=XX(k%W)+(r()-.5)*S,Z=ZZ(k/W|0)+(r()-.5)*S,y=G.height(X,Z,900,o);if(y<1.5)continue;const f=o.f;const e=G.height(X+2,Z,900,o),w=G.height(X-2,Z,900,o),n=G.height(X,Z-2,900,o),s=G.height(X,Z+2,900,o);const sl=Math.abs(e-w)+Math.abs(n-s);const sea=(e<0)+(w<0)+(n<0)+(s<0);const v=-sl*.02-y*.0006+(sea===1?1.2:sea>1?-.5:0)-(sea>2?3:0);if(v>bs){bs=v;b=[X,Z]}}return b}
CT.forEach((c,n)=>{const g=GR[c.g],r=rng('cities '+c.n),cs=cellsOf[n];if(!cs.length){console.log('no land',c.n);return}const pm=c.pop/1e6;let want=Math.round(cl(2.4*Math.pow(pm,.54)+2.5,g.small?1:3,150));if(L.TINY[c.n])want=L.TINY[c.n][0]>25?3:1;const urb=cl(.34+.5*g.rich,.3,.92)*c.pop*(g.small?.95:.8);let sh=0;const zs=[];for(let q=0;q<want;q++){const v=Math.pow(q+1,-1.12)*(.8+.4*r());zs.push(v);sh+=v}const D=.42*Math.sqrt(area[n]/want);c.ci=[];
 const mine=[];const top=cs.length>5000?cs.filter(k=>(hab[k]>.12||r()<.05)&&(cs.length<3e4||r()<3e4/cs.length)):cs;
 const T=DISC.find(d=>d[0]===n);if(T){for(let q=0;q<want;q++){let X=T[1],Z=T[2];if(q)for(let t=0;t<60;t++){const a=r()*6.283,e=T[3]*(.45+.4*r());X=T[1]+Math.cos(a)*e;Z=T[2]+Math.sin(a)*e;if(G.height(X,Z,900,o)>2)break}const m={x:X,z:Z,p:Math.round(c.pop*(want>1?[.5,.2,.1][q]:.92)),n:q?word(r,g.cul):c.n,c:n};CI.push(m);mine.push(m);const kk=gk(X,Z);(grid.get(kk)||grid.set(kk,[]).get(kk)).push(m)}mine[0].cap=1;return}
 for(let q=0;q<want;q++){let p=Math.min(urb*zs[q]/sh,3.1e7*(.8+.4*r()));if(p<9e3)p=9e3*(1+r());let b=-1,bs=0;const pf=Math.max(12,D*(q<3?1.2:.8));for(const k of top){let v=Math.pow(hab[k]+.0005,.9)*(.35+.65*G.h01(k,q,33));if(v<=bs)continue;const X=XX(k%W),Z=ZZ(k/W|0);for(const m of mine){const d=G.dist(X,Z,m.x,m.z)/pf;if(d<2.2)v*=1-Math.exp(-d*d)}if(v>bs){if(near(X,Z,24+Math.sqrt(p/1e5)*3).length)continue;bs=v;b=k}}
  if(c.n==='Tarrow'&&q===1){const m={x:G.HOME.X,z:G.HOME.Z,p:1.42e6,n:'Brannock',c:n,home:1};CI.push(m);mine.push(m);(grid.get(gk(m.x,m.z))||grid.set(gk(m.x,m.z),[]).get(gk(m.x,m.z))).push(m);continue}
  if(b<0)break;const s=spot(b,r,p>1e6)||[XX(b%W),ZZ(b/W|0)];const m={x:s[0],z:s[1],p:Math.round(p),n:c.n==='Tarrow'&&!q?'Aldminster':word(r,g.cul),c:n};CI.push(m);mine.push(m);const kk=gk(m.x,m.z);(grid.get(kk)||grid.set(kk,[]).get(kk)).push(m)}
 mine.sort((a,b)=>b.p-a.p);const cap=mine[r()<.72||mine.length<4||c.n==='Tarrow'?0:1+(r()*2|0)];if(cap)cap.cap=1});
say('cities',CI.length,'over a million',CI.filter(c=>c.p>1e6).length,'over ten',CI.filter(c=>c.p>1e7).length);
/* ---------- roads and railways ---------- */
const E=[];{const n=CI.length,nb=CI.map((c,i)=>{let r=250,a=[];while(a.length<10&&r<2500){a=near(c.x,c.z,r).filter(q=>q!==c);r*=1.7}return a.map(q=>[CI.indexOf(q),G.dist(c.x,c.z,q.x,q.z)]).sort((p,q)=>p[1]-q[1]).slice(0,14)});
 const seen=new Set();const add=(i,j,d)=>{const k=i<j?i*1e5+j:j*1e5+i;if(seen.has(k))return;seen.add(k);E.push([i,j,d])};
 for(let i=0;i<n;i++)for(const[j,d]of nb[i]){let ok=1;for(const[k,e]of nb[i]){if(e>=d||k===j)continue;if(G.dist(CI[k].x,CI[k].z,CI[j].x,CI[j].z)<d*.93){ok=0;break}}if(ok)add(i,j,d)}
 say('edges',E.length)}
const cell=(X,Z)=>cl(Math.floor((Z-ZT)/S),0,H-1)*W+wx(Math.floor(G.wrap(X)/S));const gc=new Float32Array(N),gt=new Int32Array(N),from=new Int32Array(N);let tick=0;
function path(a,b){const s=cell(a.x,a.z),t=cell(b.x,b.z),tx=t%W,tz=t/W|0;tick++;const Hq=new Heap();const est=k=>{let d=Math.abs(k%W-tx);if(d>W/2)d=W-d;const e=Math.abs((k/W|0)-tz);return Math.hypot(d,e)};gc[s]=0;gt[s]=tick;from[s]=-1;Hq.push([s,0],est(s));let n=0;const lim=est(s)*3.2+14;while(Hq.n){const[k,c]=Hq.pop();if(k===t){const P=[];let q=k;while(q>=0){P.push(q);q=from[q]}return P.reverse()}if(gt[k]===tick&&c>gc[k]+1e-6)continue;if(++n>26000)return null;const i=k%W,j=k/W|0;for(let e=0;e<8;e++){const p=[1,1,0,-1,-1,-1,0,1][e],q=[0,1,1,1,0,-1,-1,-1][e],y=j+q;if(y<0||y>=H)continue;const m=y*W+wx(i+p);const l=p&&q?1.414:1;let st;if(h[m]<=0){if(h[k]<=0&&from[k]>=0&&h[from[k]]<=0)continue;st=l*11}else{const dh=Math.abs(h[m]-Math.max(0,h[k]));st=l*(1+dh*dh/9e4+mtn[m]/1500+(bio[m]===0?2:0))}const d=c+st;if(d>lim*3)continue;if(gt[m]!==tick||d<gc[m]){gt[m]=tick;gc[m]=d;from[m]=k;Hq.push([m,d],d+est(m))}}}return null}
const RT=[];let sea=0;for(const[i,j,d]of E){const a=CI[i],b=CI[j];if(d<1)continue;const P=path(a,b);if(!P)continue;let len=0;for(let q=1;q<P.length;q++)len++;if(len*S>d*2.6+60)continue;
 // keep only the bends that matter
 let pts=P.map(k=>[XX(k%W)+(G.h01(k,1,61)-.5)*5,ZZ(k/W|0)+(G.h01(k,2,62)-.5)*5]);pts[0]=[a.x,a.z];pts[pts.length-1]=[b.x,b.z];for(let q=1;q<pts.length;q++)pts[q][0]=pts[q-1][0]+G.dX(pts[q][0]-pts[q-1][0]);if(pts.length>3){pts.splice(1,1);pts.splice(pts.length-2,1)}
 const keep=(s,e)=>{let m=0,b=-1;const[ax,az]=pts[s],[bx,bz]=pts[e],l=Math.hypot(bx-ax,bz-az)||1;for(let q=s+1;q<e;q++){const v=Math.abs((bx-ax)*(az-pts[q][1])-(ax-pts[q][0])*(bz-az))/l;if(v>m){m=v;b=q}}return m>5.5?[...keep(s,b),b,...keep(b,e)]:[]};const K=[0,...keep(0,pts.length-1),pts.length-1].map(q=>pts[q]);
 const g1=GR[CT[a.c].g],g2=GR[CT[b.c].g],rich=(g1.rich+g2.rich)/2,mp=Math.min(a.p,b.p);let cls=1;if(mp>2.2e4*(1.6-rich)&&G.h01(i,j,63)<.55+rich*.5)cls|=2;if(rich>.55&&mp>4e5&&d>50)cls|=4|2;if(a.home||b.home)cls|=2;RT.push([i,j,cls,K])}
say('routes',RT.length,'with rail',RT.filter(r=>r[2]&2).length,'fast',RT.filter(r=>r[2]&4).length,'points',RT.reduce((a,r)=>a+r[3].length,0));
/* ---------- airports ---------- */
const AP=[],codes=new Set();{const ord=CI.map((c,i)=>i).sort((a,b)=>CI[b].p*(.3+GR[CT[CI[b].c].g].rich)-CI[a].p*(.3+GR[CT[CI[a].c].g].rich));for(const i of ord){const c=CI[i],g=GR[CT[c.c].g],w=c.p*(.3+g.rich);let nd=1e9;for(const a of AP)nd=Math.min(nd,G.dist(c.x,c.z,a.x,a.z));if(!(c.cap||c.home||w>4e6&&nd>40||w>7e5&&nd>95||w>2.2e5&&nd>230||nd>420&&c.p>2.5e4||nd>800))continue;const r=rng('air '+c.n),rad=1.1+Math.sqrt(c.p/3.1416/5200)*1.25;let b=null,bs=-1e9;for(let t=0;t<40;t++){const an=r()*6.283,d=rad+4+r()*(8+rad*.4),X=c.x+Math.cos(an)*d,Z=c.z+Math.sin(an)*d;let mn=1e9,mx=-1e9;for(const[p,q]of[[0,0],[2.6,0],[-2.6,0],[0,2.6],[0,-2.6],[1.8,1.8],[-1.8,-1.8]]){const y=G.height(X+p,Z+q,900,o);mn=Math.min(mn,y);mx=Math.max(mx,y)}const s=(mn<2?-9:0)-(mx-mn)*.02-d*.02;if(s>bs){bs=s;b=[X,Z]}}
  const cd=c.n.normalize('NFD').replace(/[^A-Za-z]/g,'').toUpperCase();let k=null;for(const t of[[0,1,2],[0,1,3],[0,2,3],[0,1,4],[0,2,4],[0,3,4],[0,1,5],[0,3,5],[0,2,5],[0,1,6]]){const q=t.map(e=>cd[e]||'X').join('');if(!codes.has(q)){k=q;break}}while(!k||codes.has(k))k=cd[0]+String.fromCharCode(65+r()*26|0)+String.fromCharCode(65+r()*26|0);codes.add(k);
  const size=c.home?2:w>7e6?5:w>2.6e6?4:w>8e5?3:w>2e5?2:1;AP.push({x:b[0],z:b[1],c:i,k,s:size,h:Math.floor(r()*18)*10})}}
say('airports',AP.length,[1,2,3,4,5].map(s=>AP.filter(a=>a.s===s).length).join('/'));
/* ---------- writing it down ---------- */
/* numbers as signed varints in base64: small steps cost a byte */
const by=[];const vi=n=>{n=Math.round(n);let u=n<0?-n*2-1:n*2;while(u>127){by.push(u%128|128);u=Math.floor(u/128)}by.push(u)};
/* countries: raster first */
{let p=-1,run=0;for(let k=0;k<cown.length;k++){if(cown[k]===p)run++;else{vi(p);vi(run);p=cown[k];run=1}}vi(p);vi(run);vi(-9)}
vi(DISC.length);for(const d of DISC){vi(d[0]);vi(d[1]*20);vi(d[2]*20);vi(d[3]*20)}
vi(CI.length);let lx=0,lz=0;for(const c of CI){const x=Math.round(c.x*20),q=Math.round(c.z*20);vi(x-lx);vi(q-lz);lx=x;lz=q;vi(Math.log2(c.p)*16);vi(c.c*4+(c.cap?1:0)+(c.home?2:0))}
vi(RIV.length);for(const P of RIV){vi(P.length);let x0=0,z0=0,l0=0,q0=0;for(const p of P){const x=Math.round(p[0]*4),q=Math.round(p[1]*4),l=Math.round(p[2]/4),w=Math.round(Math.sqrt(p[3]));vi(x-x0);vi(q-z0);vi(l-l0);vi(w-q0);x0=x;z0=q;l0=l;q0=w}}
vi(RT.length);let li=0;for(const[i,j,c,P]of RT){vi(i-li);li=i;vi(j-i);vi(c);const K=P.slice(1,-1);vi(K.length);let x0=Math.round(CI[i].x*4),z0=Math.round(CI[i].z*4);for(const p of K){const x=Math.round(p[0]*4),q=Math.round(p[1]*4);vi(x-x0);vi(q-z0);x0=x;z0=q}}
vi(AP.length);for(const a of AP){vi(a.c);vi((a.x-CI[a.c].x)*50);vi((a.z-CI[a.c].z)*50);vi(a.s);vi(a.h/10)}
const deflate=u=>z.deflateRawSync(Buffer.from(u),{level:9}).toString('base64');const shapes=fs.readFileSync(__dirname+'/.shapes.bin').toString('base64'),nums=deflate(by),names=CI.map(c=>c.n).join('|');
const lore=GR.map(g=>({c:g.c,id:g.id,n:g.n,cul:g.cul,arch:g.arch,rank:g.rank,rich:g.rich,gov:g.gov,cars:g.cars||'R',small:g.small?1:0,names:g.names,d:g.d}));
const cu={};for(const k in L.CUL)cu[k]=L.CUL[k];
fs.writeFileSync(R+'/src/41_atlas.js',`/* ============ THE WORLD: THE FACTS ============
   Written by tools/planet/make.js. Don't edit: change lore.js or world.js there and run it again. 41b_atlas.js reads it. */
const ATLASD={shapes:'${shapes}',nums:'${nums}',names:${JSON.stringify(names)},codes:'${AP.map(a=>a.k).join('')}',pop:[${CT.map(c=>Math.round(c.pop/1e4)).join(',')}],groups:${JSON.stringify(lore)},govs:${JSON.stringify(L.GOVS)},conts:${JSON.stringify(L.CONTS)},cul:${JSON.stringify(cu)}};
`);
say('written',fs.statSync(R+'/src/41_atlas.js').size,'bytes; numbers',nums.length,'names',names.length);
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify({CI,CT:CT.map((c,i)=>({n:c.n,g:GR[c.g].id,rank:GR[c.g].rank,area:Math.round(area[i]),pop:Math.round(c.pop)})),RT,AP,RIV:RIV.map(P=>P.map(p=>[p[0],p[1],p[3]])),cown:Array.from(cown),CW,CH,CS,ZT}));
