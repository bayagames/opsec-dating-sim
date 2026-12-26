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
class Heap{constructor(){this.k=[];this.v=[]}push(v,k){const K=this.k,V=this.v;let i=K.length;K.push(k);V.push(v);while(i>0){const p=i-1>>1;if(K[p]<=k)break;K[i]=K[p];V[i]=V[p];i=p}K[i]=k;V[i]=v}pop(){const K=this.k,V=this.v,r=V[0];this.top=K[0];const k=K.pop(),v=V.pop(),n=K.length;if(n){let i=0;for(;;){let c=i*2+1;if(c>=n)break;if(c+1<n&&K[c+1]<K[c])c++;if(K[c]>=k)break;K[i]=K[c];V[i]=V[c];i=c}K[i]=k;V[i]=v}return r}get n(){return this.k.length}}
const cidx=(X,Z)=>cl(Math.floor((Z-ZT)/CS),0,CH-1)*CW+cl(Math.floor(G.wrap(X)/CS),0,CW-1);const cx=k=>(k%CW+.5)*CS,cz=k=>ZT+((k/CW|0)+.5)*CS;
/* spread out from seeds: [cell, owner, how fast, how far at most]. Over mountains slowly, over the sea slower still */
function grow(seeds,ok){const own=new Int16Array(CW*CH).fill(-1),best=new Float32Array(CW*CH).fill(1e9),H_=new Heap();seeds.forEach((s,n)=>{if(best[s[0]]>0){best[s[0]]=0;own[s[0]]=n;H_.push([s[0],n,0],0)}});while(H_.n){const[k,n,c]=H_.pop();if(own[k]!==n||best[k]<c-1e-6)continue;const s=seeds[n],i=k%CW,j=k/CW|0;for(let e=0;e<8;e++){const a=[1,1,0,-1,-1,-1,0,1][e],b=[0,1,1,1,0,-1,-1,-1][e],y=j+b;if(y<0||y>=CH)continue;const q=y*CW+((i+a)%CW+CW)%CW;if(ok&&!ok(q,s[1]))continue;const land=cland[q]>0,st=(a&&b?1.414:1)*(land?1+cm[q]/900+1.1*G.h01(q,7,3):3.4)/s[2],d=c+st;if(d>s[3])continue;if(d<best[q]){best[q]=d;own[q]=n;H_.push([q,n,d],d)}}}return own}
const GR=L.GROUPS;const gs=[];GR.forEach((g,n)=>g.at.forEach(a=>gs.push([cidx(a[0],a[1]),n,g.small?.55:1,g.small?(g.id==='eyec'?30:9):95])));
/* the ice stays nobody's */
const nobody=k=>cz(k)>7350;const go=grow(gs,(k)=>!nobody(k));const gown=new Int16Array(CW*CH).fill(-1);for(let k=0;k<gown.length;k++)if(go[k]>=0)gown[k]=gs[go[k]][1];
const CT=[],cs=[];GR.forEach((g,n)=>{const cells=[];for(let k=0;k<gown.length;k++)if(gown[k]===n&&cland[k])cells.push(k);const r=rng(g.id),K=g.names.length;if(cells.length<K){console.log('too small',g.id,cells.length);while(cells.length<K)cells.push(cells[0]||cidx(...g.at[0]))}
 let S_=[];for(let q=0;q<K;q++){let b=null,bd=-1;for(let t=0;t<60;t++){const c=cells[r()*cells.length|0];let d=1e9;for(const s of S_)d=Math.min(d,G.dist(cx(c),cz(c),cx(s),cz(s)));d*=.5+r();if(S_.length===0)d=r();if(d>bd){bd=d;b=c}}S_.push(b)}
 const home=g.id==='wold';if(home)S_[0]=cidx(G.HOME.X,G.HOME.Z);
 for(let it=0;it<5;it++){const A=S_.map(()=>[0,0,0]);for(const c of cells){let b=0,bd=1e9;for(let q=0;q<K;q++){const d=G.dist(cx(c),cz(c),cx(S_[q]),cz(S_[q]));if(d<bd){bd=d;b=q}}const s=S_[b];A[b][0]+=G.dX(cx(c)-cx(s));A[b][1]+=cz(c)-cz(s);A[b][2]++}S_=S_.map((s,q)=>{if(home&&!q||!A[q][2])return s;const X=cx(s)+A[q][0]/A[q][2]*.6,Z=cz(s)+A[q][1]/A[q][2]*.6;let b=s,bd=1e9;for(const c of cells){const d=G.dist(cx(c),cz(c),X,Z);if(d<bd){bd=d;b=c}}return b})}
 S_=S_.map((s,q)=>{while(S_.indexOf(s)<q)s=cells[r()*cells.length|0];return s});g.names.forEach((nm,q)=>{cs.push([S_[q],n,home&&!q?1.15:.72+.75*r()*r()+.1,1e9]);CT.push({n:nm,g:n})})});
const co=grow(cs,(k,n)=>gown[k]===n);const cown=new Int16Array(CW*CH).fill(-1);for(let k=0;k<co.length;k++)cown[k]=co[k];
/* the border between two is a line drawn by the wobble in the squares, the same way the game draws it */
const ctry=(X,Z)=>{const i=Math.floor(X/CS),j=Math.floor((Z-ZT)/CS);let b=-1,bd=1e9;for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const y=j+q;if(y<0||y>=CH)continue;const a=((i+p)%CW+CW)%CW,w=cown[y*CW+a];if(w<0)continue;const d=(i+p+.5+(G.h01(a,y,91)-.5)*.8)*CS-X,e=ZT+(j+q+.5+(G.h01(a,y,92)-.5)*.8)*CS-Z,f=d*d+e*e;if(f<bd){bd=f;b=w}}return b};
const area=new Float64Array(CT.length),cellsOf=CT.map(()=>[]);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i;if(h[k]<=0)continue;const c=ctry(XX(i),ZZ(j));if(c>=0){area[c]+=S*S;cellsOf[c].push(k)}}
say('countries',CT.length,'smallest',Math.round(Math.min(...area)),'biggest',Math.round(Math.max(...area)));
/* ---------- people ---------- */
const HAB=[0,.02,.10,.55,1,.4,.9,.3,.13,.035,.42,.95,.3,.05,.3],DENS={hes:1.1,nor:.5,qad:.9,umb:1.05,ara:2.6,she:1.7,tal:1.5,ost:.45,aur:.4,col:.75,cor:.8};const hab=new Float32Array(N);
for(let j=1;j<H-1;j++)for(let i=0;i<W;i++){const k=j*W+i;if(h[k]<=0)continue;let sea=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)if(h[(j+b)*W+wx(i+a)]<=0)sea++;let v=HAB[bio[k]];if(sea&&sea<7)v=(v+.12)*2;if(Q[k]>300)v=(v+.18)*(1.6+Math.min(1.8,Q[k]/9000));if(sea&&Q[k]>300)v*=1.5;v*=Math.exp(-mtn[k]/900);v*=Math.exp(1.5*G.gn(XX(i)/130,ZZ(j)/130,801)+.8*G.gn(XX(i)/45,ZZ(j)/45,802));hab[k]=v}
let tot=0;CT.forEach((c,n)=>{const g=GR[c.g];c.hab=cellsOf[n].reduce((a,k)=>a+hab[k],0)*DENS[g.c]*(g.small?14:1);tot+=c.hab});CT.forEach((c,n)=>{c.pop=c.hab/tot*7.6e9;c.pop=Math.max(c.pop,4e4)});
/* ---------- cities ---------- */
const CI=[],used=new Set(),grid=new Map(),gk=(X,Z)=>Math.floor(G.wrap(X)/60)+','+Math.floor(Z/60);const near=(X,Z,r)=>{const i=Math.floor(G.wrap(X)/60),j=Math.floor(Z/60),m=Math.ceil(G.R0/60),out=[];const q=Math.ceil(r/60);for(let a=-q;a<=q;a++)for(let b=-q;b<=q;b++)for(const c of grid.get((((i+a)%m)+m)%m+','+(j+b))||[])if(G.dist(X,Z,c.x,c.z)<r)out.push(c);return out};
const word=(r,cu)=>{const C=L.CUL[cu],A=C.a.split(' ').filter(Boolean),E=cu==='viet'?C.b.trim().split(/ +/).map(s=>' '+s):C.b.split(' ').filter(Boolean);for(let t=0;t<80;t++){let a=A[r()*A.length|0],b=E[r()*E.length|0];if(!a)continue;let w=a+b;if(a.endsWith('-'))w=a+b[0].toUpperCase()+b.slice(1);w=w.replace(/(.)\1\1/g,'$1$1').replace(/([aeiou])\1(?=[aeiou])/g,'$1');if(cu!=='suom'&&cu!=='poly'&&cu!=='maor'&&cu!=='nuna'&&cu!=='mong')w=w.replace(/aa+/g,'a').replace(/ii+/g,'i').replace(/uu+/g,'u');if(w.length<4||w.length>13)continue;if(/[bcdfghjklmnpqrstvwxz]{5}/i.test(w))continue;const q=r();if(q<.12&&C.w){const f=C.w[r()*C.w.length|0];w=f.includes('%')?f.replace('%',w).replace('% ','').trim():w}if(!used.has(w)){used.add(w);return w}}const w='New '+A[r()*A.length|0]+'ford '+CI.length;return w};
/* the exact spot: dry, level, by the water if there is any */
function spot(k,r,big){let b=null,bs=-1e9;for(let t=0;t<28;t++){const X=XX(k%W)+(r()-.5)*S,Z=ZZ(k/W|0)+(r()-.5)*S,y=G.height(X,Z,900,o);if(y<1.5)continue;const f=o.f;const e=G.height(X+2,Z,900,o),w=G.height(X-2,Z,900,o),n=G.height(X,Z-2,900,o),s=G.height(X,Z+2,900,o);const sl=Math.abs(e-w)+Math.abs(n-s);const sea=(e<0)+(w<0)+(n<0)+(s<0);const v=-sl*.02-y*.0006+(sea===1?1.2:sea>1?-.5:0)-(sea>2?3:0);if(v>bs){bs=v;b=[X,Z]}}return b}
CT.forEach((c,n)=>{const g=GR[c.g],r=rng('cities '+c.n),cs=cellsOf[n];if(!cs.length){console.log('no land',c.n);return}const pm=c.pop/1e6,want=Math.round(cl(2.4*Math.pow(pm,.54)+2.5,g.small?1:3,64));const urb=cl(.34+.5*g.rich,.3,.92)*c.pop*(g.small?.95:.8);let sh=0;const zs=[];for(let q=0;q<want;q++){const v=Math.pow(q+1,-1.12)*(.8+.4*r());zs.push(v);sh+=v}const D=.42*Math.sqrt(area[n]/want);c.ci=[];
 const mine=[];const top=cs.length>5000?cs.filter(k=>hab[k]>.12||r()<.05):cs;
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
