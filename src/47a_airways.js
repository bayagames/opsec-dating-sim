/* ============ WHO FLIES WHERE ============
   Airlines, routes and the timetable for every airport on the planet. Nothing is remembered here either. A route exists because two places
   want each other enough: how big they are, how rich, how far, whether there's a border in the way and how many floors of the House it
   crosses. Each flight is a particular aircraft going out, turning round and coming back, so whatever leaves a gate got there somehow, and
   the times at one end are the times at the other. Then every airport works out who gets which stand and whose turn it is on the runway. */
const WAYS=(()=>{
const G2=GLOBE,h01=G2.h01,cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),hyp=Math.hypot,PI=Math.PI,DAY=1440,mod=(x,m)=>((x%m)+m)%m;
/* what there is to fly. L long, R radius, sp span, d nose to door, xr nose to where it balances, vr lift off, seats a row, rows */
const MODEL={
 wren:{k:'wren',t:'s',n:'Wren 70',mk:'Hollis',L:27,R:1.55,sp:27,d:4.6,xr:12.6,vr:60,ac:2.5,rows:16,ab:[2,2],eng:2,v:210},
 kestrel:{k:'kestrel',t:'n',n:'Kestrel 180',mk:'Brandt-Ito',L:38.4,R:2,sp:35.4,d:5.5,xr:17.2,vr:73,ac:2.4,rows:28,ab:[3,3],eng:2,v:235},
 tern:{k:'tern',t:'n',n:'Tern 150',mk:'Ostrava & Daughters',L:39,R:1.9,sp:32,d:5.5,xr:19.4,vr:72,ac:2.3,rows:25,ab:[3,3],eng:3,v:235},
 heron:{k:'heron',t:'w',n:'Heron 330',mk:'Brandt-Ito',L:63.5,R:2.95,sp:60,d:8,xr:29.4,vr:80,ac:2.2,rows:44,ab:[2,4,2],eng:2,v:245},
 albatross:{k:'albatross',t:'w',n:'Albatross 500',mk:'Meridian Yard',L:66,R:3,sp:64,d:8,xr:30.6,vr:82,ac:2,rows:46,ab:[2,4,2],eng:4,v:245}};
/* ---------- airlines ---------- */
const lines=new Map(),codes=new Set();
const code=(n,r)=>{const w=n.toUpperCase().normalize('NFD').replace(/[^A-Z ]/g,'').split(' ').filter(Boolean),a=w[0]?w[0][0]:'X';let c=a+(w[1]?w[1][0]:w[0][1]||'X');for(let i=0;codes.has(c)&&i<60;i++)c=a+'ABCDEFGHIJKLMNOPQRSTUVWXYZ23456789'[Math.floor(r()*34)];codes.add(c);return c};
const WHITE='#f3f2ec',dark=h=>{const v=parseInt(h.slice(1),16);return(v>>16&255)*.3+(v>>8&255)*.59+(v&255)*.11<120};
function paintOf(r,a,b){/* how it's painted: mostly white with a tail, or the whole thing, or a belly, or a sash */const k=r(),W=/^#f4f1ea$/i;if(W.test(a))a='#1b3f8b';if(W.test(b)||b===a)b=dark(a)?'#e9b21e':'#1c2b4a';return k<.42?{b:WHITE,t:a,s:b,y:'#c9cdd0',k:0}:k<.62?{b:a,t:b,s:WHITE,y:a,k:1}:k<.82?{b:WHITE,t:a,s:a,y:a,k:2}:{b:'#dfe4e6',t:a,s:b,y:'#aab2b6',k:3}}
/* the one a country has, and in a big one, the one that's cheaper */
function flag(C,k){const id=C.i+':'+(k||0);let a=lines.get(id);if(a)return a;const r=G2.rngOf('airline'+id),w=ATLAS.word(r,C.G.cul),kg=/^k/.test(C.gov||''),v=r(),nm=C.n;const n=k?(v<.4?w+' Air':v<.7?w+'jet':w+' Airlines'):kg&&v<.4?'Royal '+nm:v<.62?'Air '+nm:v<.86?nm+' Airways':nm+' International',h=C.flag.h;a={id,n,code:code(n,r),C,cls:cl(Math.round(C.rich*3.2+(k?-.9:.2)),0,3),liv:paintOf(r,h[k?1:0],h[k?2:1]),seat:dark(h[0])?h[0]:h[1],late:cl(.5-C.rich*.45+r()*.2,.03,.5)};lines.set(id,a);return a}
/* the cheap ones, which belong to nobody and go everywhere twice a day at the wrong time */
const CHEAP=['Sardine','Tuppence','Magpie','Elbow','Biscuit','Hoppit','Pigeon','Wahey'],CL=['#ff5a2b','#ffd21f','#0fa3b1','#e5277e','#6bbf3b','#7b3ff2','#ef4136','#00a86b'];
function cheap(i){const id='c'+i;let a=lines.get(id);if(a)return a;const r=G2.rngOf('cheap'+i);const c=CL[i],w=dark(c)?WHITE:'#1b1f2a';a={id,n:CHEAP[i],code:code(CHEAP[i],r),C:null,cls:0,liv:i%2?{b:c,t:c,s:w,y:c,k:1}:{b:WHITE,t:c,s:c,y:c,k:2},seat:c,late:.3};lines.set(id,a);return a}
/* ---------- the network ---------- */
const CAP=[0,3,9,14,22,34],KN=[0,2,5,9,15,24],ASK=[0,2,2,4,6,9],REACH=[0,1000,2600,7000,20000,20000];let N=null;
function net(){if(N)return N;const L=ATLAS.AIR,n=L.length,R0=G2.R0,X=new Float64Array(n),Z=new Float64Array(n),S=new Uint8Array(n),C=new Int16Array(n),K=[],P=new Float64Array(n),rk=new Uint8Array(n),ct={},cid=new Uint8Array(n),top=[],tw=[];let m=0;L.forEach((a,i)=>{X[i]=a.x;Z[i]=a.z;S[i]=a.s;C[i]=a.c.C.i;P[i]=Math.sqrt(CAP[a.s])*(.55+.6*a.c.C.rich);rk[i]=a.c.C.rank;const c=a.c.C.c;if(ct[c]===undefined)ct[c]=m++;cid[i]=ct[c];top.push([]);tw.push([])});
 const put=(i,j,w)=>{const t=top[i],q=tw[i],k=KN[S[i]];if(t.length===k&&q[k-1]>=w)return;let e=t.length;while(e&&q[e-1]<w)e--;t.splice(e,0,j);q.splice(e,0,w);if(t.length>k){t.length=k;q.length=k}};
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let dx=Math.abs(X[i]-X[j]);if(dx>R0/2)dx=R0-dx;const dz=Z[i]-Z[j],lo=REACH[Math.min(S[i],S[j])];if(dx>lo||dz>lo||dz<-lo)continue;const d=hyp(dx,dz);if(d<150||d>lo)continue;const same=C[i]===C[j];if(S[i]+S[j]<3)continue;const w=P[i]*P[j]*(d<260?.5:1)/(1+Math.pow(d/(S[i]>3&&S[j]>3?4600:2200),1.35))*(same?3.2:cid[i]===cid[j]?1.35:1)*(same?1:Math.exp(-.13*Math.abs(rk[i]-rk[j])))*(.8+.4*h01(i,j,71));put(i,j,w);put(j,i,w)}
 const E=new Map();for(let i=0;i<n;i++)top[i].forEach((j,r)=>{const a=Math.min(i,j),b=Math.max(i,j),k=a*n+b;if(E.has(k))return;if(r<ASK[S[i]]||top[j].includes(i))E.set(k,[a,b,tw[i][r]])});
 for(let i=0;i<n;i++)if(!top[i].length){/* somewhere has to have you */let b=-1,bd=1e9;for(let j=0;j<n;j++){if(S[j]<3)continue;const d=G2.dist(X[i],Z[i],X[j],Z[j]);if(d>150&&d<bd){bd=d;b=j}}if(b>=0)E.set(Math.min(i,b)*n+Math.max(i,b),[Math.min(i,b),Math.max(i,b),1])}
 /* the long way: the great airports to each other over the sea, and every big one to at least one of them. Once a day, overnight, on the big aircraft */
 {const B=[],lh=(i,want,near)=>{const o=[],pc=new Map();for(const j of B){if(j===i||S[j]<5)continue;const d=G2.dist(X[i],Z[i],X[j],Z[j]);if(d<near||d>15400||cid[i]===cid[j]&&d<5200)continue;o.push([j,P[j]*Math.exp(-.1*Math.abs(rk[i]-rk[j]))*(.5+h01(Math.min(i,j),Math.max(i,j),91))/(1+d/8000)])}o.sort((x,y)=>y[1]-x[1]);let k=0;for(const[j]of o){if(k>=want)break;const c=pc.get(cid[j])||0;if(c>=2)continue;pc.set(cid[j],c+1);k++;const a=Math.min(i,j),b=Math.max(i,j);if(!E.has(a*n+b))E.set(a*n+b,[a,b,0])}};
  for(let i=0;i<n;i++)if(S[i]>4)B.push(i);for(const i of B)lh(i,5,3600);for(let i=0;i<n;i++)if(S[i]===4)lh(i,1,2400)}
 /* and nowhere that you can't get to: any handful of airports that only fly to each other get one flight out, from the biggest of them */
 {const pa=new Int32Array(n).map((_,i)=>i),root=i=>{while(pa[i]!==i)i=pa[i]=pa[pa[i]];return i};for(const[a,b]of E.values())pa[root(a)]=root(b);const G9=new Map();for(let i=0;i<n;i++){const r=root(i);if(!G9.has(r))G9.set(r,[]);G9.get(r).push(i)}const Q=[...G9.values()].sort((a,b)=>b.length-a.length),M=Q[0];for(const g of Q.slice(1)){const i=g.reduce((a,b)=>S[b]>S[a]?b:a);let b=-1,bd=1e9;for(const j of M){if(S[j]<2||S[i]<2&&S[j]<3)continue;const d=G2.dist(X[i],Z[i],X[j],Z[j]);if(d>120&&d<bd){bd=d;b=j}}if(b>=0){const x=Math.min(i,b),y=Math.max(i,b);E.set(x*n+y,[x,y,1])}}}
 const sum=new Float64Array(n);for(const[a,b,w]of E.values()){sum[a]+=w;sum[b]+=w}
 const RT=L.map(()=>[]),A=[];for(const[a,b,w]of E.values()){const f=Math.max(1,Math.round(Math.min(CAP[S[a]]*w/sum[a],CAP[S[b]]*w/sum[b])*1.12)),i=A.length,x=L[a],y=L[b],d=G2.dist(x.x,x.z,y.x,y.z),h=h01(a,b,72),h2=h01(a,b,73),lo=Math.min(x.s,y.s),same=x.c.C===y.c.C,m=lo>3&&(d>3800||d>1300&&h2<.2)?(h01(a,b,74)<.36&&lo>4?'albatross':'heron'):lo<2||lo<3&&d<1300&&h2<.75||d<420&&h2<.4?'wren':h01(a,b,75)<.5-(x.c.C.rich+y.c.C.rich)*.36?'tern':'kestrel';
  const al=m!=='heron'&&m!=='albatross'&&h<.26&&d<3200?cheap(Math.floor(h*4e3)%8):same?flag(x.c.C,x.s>2&&h>.7?1:0):flag((h<.64)===(x.s>=y.s)?x.c.C:y.c.C,0);
  /* whose aircraft it is decides where it sleeps */const own=al.C===y.c.C&&!same||same&&y.s>x.s;const r={i,a:own?y:x,b:own?x:y,d,f,al,m:MODEL[m],intl:!same,h};A.push(r);RT[a].push(r);RT[b].push(r)}
 return N={A,RT}}
/* ---------- the times ----------
   All on home's clock, the same every day. Route r leaves its base f times; each one goes, turns round and comes back */
const off=a=>G2.dX(a.x-ATLAS.home.x)/G2.R0*DAY;
const durOf=r=>Math.round((r.d/820*60+34)/5)*5,turnOf=r=>r.m.t==='w'?95:r.m.t==='s'?40:50,REST=38;
function legs(r){if(r.T)return r.T;const o=off(r.a),D=durOf(r),U=turnOf(r),T=[];for(let k=0;k<r.f;k++){const l=Math.round((300+(k+h01(r.i,3,76)*.94)*(1100/r.f)+(h01(r.i,k,77)-.5)*24)/5)*5;T.push(l-o)}/* after how many goes the aircraft that comes back takes the place of one that's leaving */let s=1;const at=k=>T[k%r.f]+DAY*Math.floor(k/r.f);for(;s<r.f*4;s++){let ok=true;for(let k=0;k<r.f&&ok;k++)if(at(k+s)<T[k]+2*D+U+REST)ok=false;if(ok)break}
 return r.T={T,D,U,s,at}}
const no=(r,k,leg)=>r.al.code+' '+(101+(r.i*13+k*2+leg)%8800);
/* one end of one flight. t is when it leaves or gets in, on day 0 */
const flight=(r,k,leg)=>{const q=legs(r),t=q.at(k)+(leg?q.D+q.U:0);return{r,k,leg,from:leg?r.b:r.a,to:leg?r.a:r.b,t,arr:t+q.D,no:no(r,mod(k,r.f),leg)}};
/* ---------- one airport's day ---------- */
const DAYS=new Map();
/* which end they're using. It depends on the wind, and the wind changes overnight */
const wind=(a,t)=>{const d=Math.floor((t+off(a)-215)/DAY),w=h01(a.i,3,78)<.5?1:-1;return h01(a.i,d,79)<.76?w:-w};
function day(a,e){const id=a.i+':'+e;let S=DAYS.get(id);if(S)return S;net();const o=WORLD.T.airport(a),V=[];for(const r of N.RT[a.i]){const q=legs(r);for(let k=0;k<r.f;k++){if(r.b===a){const x=flight(r,k,0),y=flight(r,k,1);V.push({r,in:x,out:y,A:x.arr,len:y.t-x.arr})}if(r.a===a){const x=flight(r,k,1),y=flight(r,k+q.s,0);V.push({r,in:x,out:y,A:x.arr,len:y.t-x.arr})}}}
 for(const v of V){v.n0=Math.floor(v.A/DAY);v.A=mod(v.A,DAY);v.id=v.r.i+(v.r.a===a?'a':'b')+mod(v.in.k,v.r.f)}V.sort((x,y)=>x.A-y.A||x.r.i-y.r.i);
 /* the runway: one at a time. Worked out first as if everybody parked in the middle, then again from where they really did */
 const queue=(L)=>{const ev=[];for(const v of L){v.li=v.lo=0;ev.push({v,k:1,rw:v.dp.rw,t:v.A+v.len+(v.xd||0)+v.dp.tl},{v,k:0,rw:v.ap.rw,t:v.A-v.ap.T+v.ap.td})}for(const w of new Set(ev.map(x=>x.rw))){const Q=ev.filter(x=>x.rw===w).map(x=>(x.m=mod(x.t,DAY),x)).sort((x,y)=>x.m-y.m);/* start after the longest gap */let g=0,gi=0;for(let i=0;i<Q.length;i++){const d=mod(Q[i].m-Q[(i+Q.length-1)%Q.length].m,DAY)||DAY;if(d>g){g=d;gi=i}}let last=-1e9,lk=0;const m0=Q[gi].m;let pt=0;for(let i=0;i<Q.length;i++){const x=Q[(gi+i)%Q.length];let t=mod(x.m-m0,DAY);if(t<pt)t+=DAY;pt=t;const nd=x.k?lk?30:20:lk?32:30,z=Math.max(t,last+nd),l=z-t;if(x.k)x.v.lo=l+(x.v.xd||0);else x.v.li=l;last=z;lk=x.k}}
  /* nobody leaves before they've properly arrived */for(const v of L)v.lo=Math.max(v.lo,v.li+30-v.len)};
 /* the two halves share the work: abroad on one side as far as it'll go, longest first */if(o.dbl){const R=[...new Set(V.map(v=>v.r))].sort((x,y)=>(y.intl-x.intl)||y.d-x.d),n=new Map();for(const v of V)n.set(v.r,(n.get(v.r)||0)+1);let c=0;for(const r of R){const s=c<V.length*.5?-1:1;c+=n.get(r);n.set(r,s)}for(const v of V)v.sd=n.get(v.r)}else for(const v of V)v.sd=1;
 const typ={};for(const v of V){const t=v.r.m.t,sg=v.sd,k=t+sg+v.r.m.k;if(!typ[k]){const F=o.stands.filter(s=>s.sg===sg&&(s.t==='w')===(t==='w')),st=F[F.length>>1]||o.stands[0];typ[k]=[out(o,{...v,st},e,1),inn(o,{...v,st},e,1)]}v.dp=typ[k][0];v.ap=typ[k][1]}queue(V);
 /* stands: the shortest stays choose first, because whoever's there all night can go anywhere that's left */const B=o.stands.map(()=>[]),a0=v=>v.A+v.li-24,a1=v=>v.A+v.len+v.lo+34,hit=(L,v)=>{for(const u of L)for(const k of[-DAY,0,DAY])if(a0(v)<a1(u)+k&&a0(u)+k<a1(v))return true;return false};
 for(const v of[...V].sort((x,y)=>x.len-y.len)){const w=v.r.m.t==='w',fit=o.stands.filter(s=>(s.t==='w')===w&&(s.t!=='s'||v.r.m.t==='s')),pr=fit.map(s=>[((o.dbl?s.sg===v.sd:s.intl===v.r.intl||a.s<3)?0:4)+h01(s.i,v.r.i,80),s]).sort((x,y)=>x[0]-y[0]);v.st=null;for(const[,s]of pr)if(!hit(B[s.i],v)){B[s.i].push(v);v.st=s;break}}
 let L=V.filter(v=>v.st);for(const v of L){v.dp=out(o,v,e);v.ap=inn(o,v,e)}queue(L);
 /* that was a guess, to give out stands by. Now ground control goes through the day and gives everybody the first moment when the runway's free
    and nobody's in the way between it and their stand. If somebody would pull in on top of somebody else they get another stand, and it goes again */
 const on=(s,v)=>L.some(u=>u!==v&&u.st===s&&hit([u],v));
 const fits=v=>{const w=v.r.m.t==='w';return o.stands.filter(s=>(s.t==='w')===w&&(s.t!=='s'||v.r.m.t==='s')&&(!o.dbl||s.sg===v.sd))},aim=v=>{v.dp=out(o,v,e);v.ap=inn(o,v,e)};
 const alt=(v,n)=>{const F=fits(v).filter(s=>s!==v.st&&!on(s,v)).sort((x,y)=>(x.lane===v.st.lane)-(y.lane===v.st.lane)||h01(x.i,v.r.i,81)-h01(y.i,v.r.i,81));return F.slice(0,n)};
 for(let n=0;n<7;n++){const no=new Set(control(L,alt,aim));L=L.filter(v=>!no.has(v));let ch=0;if(n<6)for(const v of[...L].sort((x,y)=>x.len-y.len))if(on(v.st,v)){const s=fits(v).find(s=>!on(s,v));if(!s)continue;ch++;v.st=s;v.gd=v.ga=null;aim(v)}
  if(!ch){for(const v of[...L])if(on(v.st,v))L=L.filter(u=>u!==v);break}}
 for(const b of B)b.length=0;for(const v of L)B[v.st.i].push(v);
 S={a,o,e,all:V,L,B,lost:V.length-L.length};DAYS.set(id,S);return S}
/* who'd touch whom on the ground. Where each one is every couple of seconds, going out as far as the runway and coming in from it, and a cross for each: nose to tail, tip to tip.
   What comes back is who has to wait: the one that hasn't left yet, or the later of two that haven't */
const PG={};
function trail(P,a,b){const T=[];for(let x=a;x<=b;x+=2){pose(P,x,PG);T.push(PG.u,PG.v,Math.cos(PG.h),Math.sin(PG.h))}return T}
/* how far a point is from a line, squared */
const pl=(px,py,x0,y0,x1,y1)=>{const vx=x1-x0,vy=y1-y0;let t=((px-x0)*vx+(py-y0)*vy)/(vx*vx+vy*vy||1);t=t<0?0:t>1?1:t;const a=px-x0-vx*t,b=py-y0-vy*t;return a*a+b*b},cr=(x0,y0,x1,y1,x2,y2)=>(x1-x0)*(y2-y0)-(y1-y0)*(x2-x0),GAP2=121;
const near2=(ax,ay,bx,by,cx,cy,dx,dy)=>cr(ax,ay,bx,by,cx,cy)*cr(ax,ay,bx,by,dx,dy)<0&&cr(cx,cy,dx,dy,ax,ay)*cr(cx,cy,dx,dy,bx,by)<0||pl(ax,ay,cx,cy,dx,dy)<GAP2||pl(bx,by,cx,cy,dx,dy)<GAP2||pl(cx,cy,ax,ay,bx,by)<GAP2||pl(dx,dy,ax,ay,bx,by)<GAP2;
function touch(m,A,i,n,B,j){const x=A[i],y=A[i+1],X=B[j],Y=B[j+1],b=m.L-m.xr,w=m.sp/2,D=n.L-n.xr,W=n.sp/2,r=(b>w?b:w)+(D>W?D:W)+11,ux=x-X,uy=y-Y;if(ux*ux+uy*uy>r*r)return false;const c=A[i+2],s=A[i+3],C=B[j+2],Z=B[j+3],
  a0=x+c*m.xr,a1=y+s*m.xr,a2=x-c*b,a3=y-s*b,b0=x-s*w,b1=y+c*w,b2=x+s*w,b3=y-c*w,c0=X+C*n.xr,c1=Y+Z*n.xr,c2=X-C*D,c3=Y-Z*D,d0=X-Z*W,d1=Y+C*W,d2=X+Z*W,d3=Y-C*W;
 return near2(a0,a1,a2,a3,c0,c1,c2,c3)||near2(a0,a1,a2,a3,d0,d1,d2,d3)||near2(b0,b1,b2,b3,c0,c1,c2,c3)||near2(b0,b1,b2,b3,d0,d1,d2,d3)}
/* everybody's day: who goes when. Sets how late each one is in and out, and gives back the ones there wasn't room for */
const SEP=[[30,20],[32,30]];/* after one in / out, how long before the next in / out */
const trails=v=>{v.gd=trail(v.dp.P,0,v.dp.up+2);v.ga=trail(v.ap.P,v.ap.td+6,v.ap.T)};
function control(L,alt,aim){const M=[],bad=[];for(const v of L){if(!v.gd)trails(v);v.li=v.lo=0;v.pi=v.po=0;const m=v.r.m;M.push({v,m,k:1,rw:v.dp.rw,r:mod(v.A+v.len+v.dp.tl,DAY),o:-v.dp.tl,g:v.gd,n:v.gd.length/4},{v,m,k:0,rw:v.ap.rw,r:mod(v.A-v.ap.T+v.ap.td,DAY),o:6,g:v.ga,n:v.ga.length/4})}
 M.sort((a,b)=>a.r-b.r);const N=M.length;if(!N)return bad;let g=0,gi=0;for(let i=0;i<N;i++){const d=mod(M[i].r-M[(i+N-1)%N].r,DAY)||DAY;if(d>g){g=d;gi=i}}
 const put=[],dif=(a,b)=>{const d=mod(a-b,DAY);return d>DAY/2?d-DAY:d},meet=(x,tx,y,ty)=>{/* start of x, start of y */let d=dif(ty+y.o,tx+x.o);if(d<0){const z=x;x=y;y=z;d=-d}if(d>=x.n*2)return false;const i0=Math.round(d/2);for(let j=0;j<y.n&&i0+j<x.n;j++)if(touch(x.m,x.g,(i0+j)*4,y.m,y.g,j*4))return true;return false};
 /* the first moment from d on that'll do, or nothing */
 const slot=(x,d,top)=>{const v=x.v;let lb=null;for(;d<=top;d+=3){const t=x.r+d;let no=0;for(const y of put)if(y.rw===x.rw){const q=dif(t,y.at);if(q>=0?q<SEP[y.k][x.k]:-q<SEP[x.k][y.k]){no=1;break}}if(no||lb&&meet(x,t,lb,lb.at))continue;/* whoever was in the way a moment ago probably still is */for(const y of put){if(y===lb||y.v===v||y.v.st.sg!==v.st.sg)continue;if(meet(x,t,y,y.at)){no=1;lb=y;break}}if(!no)return d}return-1};
 const set=(x,d)=>{const v=x.v;x.at=x.r+d;if(x.k){v.lo=d;v.po=1}else{v.li=d;v.pi=1}put.push(x)},off=x=>{const i=put.indexOf(x);if(i>=0)put.splice(i,1);if(x.k)x.v.po=0;else x.v.pi=0},two=new Map();for(const x of M){let q=two.get(x.v);if(!q)two.set(x.v,q=[]);q[x.k]=x}
 const base=x=>x.k&&x.v.pi?Math.max(0,x.v.li+30-x.v.len):0,late=x=>!x.k&&x.v.po?Math.min(200,x.v.len+x.v.lo-30):base(x)+200;
 /* nothing. Somewhere else, then: another gate, off another lane */const again=(v,n,mx)=>{const q=two.get(v),was=v.st,keep=[v.dp,v.ap,v.gd,v.ga];for(const y of q)off(y);for(const s of[v.st,...alt(v,n)]){if(s!==v.st){v.st=s;aim(v);trails(v)}q[1].g=v.gd;q[1].n=v.gd.length/4;q[1].o=-v.dp.tl;q[1].r=mod(v.A+v.len+v.dp.tl,DAY);q[1].rw=v.dp.rw;q[0].g=v.ga;q[0].n=v.ga.length/4;q[0].r=mod(v.A-v.ap.T+v.ap.td,DAY);q[0].rw=v.ap.rw;const a=slot(q[0],0,mx);if(a<0)continue;set(q[0],a);const b=slot(q[1],base(q[1]),base(q[1])+mx);if(b<0){off(q[0]);continue}set(q[1],b);return true}v.st=was;[v.dp,v.ap,v.gd,v.ga]=keep;return false};
 for(let i=0;i<N;i++){const x=M[(gi+i)%N],v=x.v;if(v.no||(x.k?v.po:v.pi))continue;const d=slot(x,base(x),late(x));if(d>=0){set(x,d);continue}
  if(!again(v,7,200)){v.no=1;bad.push(v)}}
 /* and a second go for the ones that missed out, once everybody else is settled: any gate, however late. The routes that only go once a day pick first */
 return bad.sort((x,y)=>x.r.f-y.r.f).filter(v=>{v.no=0;return!again(v,16,440)})}
/* the other end of a flight that leaves at t: the visit it turns into there, if that airport found room for it */
function far(f,t){const r=f.r,a=f.to,T2=t+legs(r).D,w=wind(a,T2),q=S=>S.L.find(v=>v.r===r&&v.in.leg===f.leg&&mod(v.in.k,r.f)===mod(f.k,r.f));const S=day(a,w),v=q(S);return v?{S,v}:null}
/* everything going from (or coming to) an airport in the next while */
function board(a,t,n,arr,S0){const S=S0||day(a,wind(a,t)),o=[];for(const v of S.L){const f=arr?v.in:v.out,l=arr?v.li:v.lo,t0=arr?v.A:v.A+v.len;let T=t0+DAY*Math.ceil((t-(arr?40:0)-t0-l)/DAY);o.push({t:T,late:l,f,v,o:arr?f.from:f.to,st:v.st,no:f.no,al:v.r.al,m:v.r.m,day:Math.round((T-t0)/DAY)})}return o.sort((x,y)=>x.t-y.t).slice(0,n||10)}
/* ---------- getting about on the ground and off it ----------
   A path is a list of places with a speed at each: x,y,z (metres on the airfield: u, height over it, v), which way it points, nose up, wing down,
   and when. Everything that moves at an airport, with you in it or not, runs along one of these. */
function track(P){/* P: {u,v,y,h,v0(speed wanted),p,r,rev}. Times come from the speeds, and speeds from what brakes can do */const n=P.length;for(let i=1;i<n;i++){const d=hyp(P[i].u-P[i-1].u,P[i].v-P[i-1].v);P[i].d=d;const a=P[i].ac||.9;P[i].w=Math.min(P[i].s,Math.sqrt((P[i-1].w===undefined?P[0].s:P[i-1].w)**2+2*a*d))}P[0].w=P[0].s;P[0].d=0;for(let i=n-2;i>=0;i--){const a=P[i+1].br||.9;P[i].w=Math.min(P[i].w,Math.sqrt(P[i+1].w**2+2*a*P[i+1].d))}let t=0;P[0].t=0;for(let i=1;i<n;i++){t+=P[i].d/Math.max(.35,(P[i].w+P[i-1].w)/2)+(P[i].hold||0);P[i].t=t}return P}
/* round the corners of a list of points */
function round(Q,R,st){const o=[];for(let i=0;i<Q.length;i++){const p=Q[i];if(!i||i===Q.length-1){o.push(p);continue}const a=Q[i-1],b=Q[i+1],l1=hyp(a[0]-p[0],a[1]-p[1]),l2=hyp(b[0]-p[0],b[1]-p[1]),r=Math.min(p[2]||R,l1*.48,l2*.48),u=[(a[0]-p[0])/l1,(a[1]-p[1])/l1],w=[(b[0]-p[0])/l2,(b[1]-p[1])/l2];for(let k=0;k<=6;k++){const t=k/6;o.push([p[0]+u[0]*r*(1-t)**2+w[0]*r*t*t,p[1]+u[1]*r*(1-t)**2+w[1]*r*t*t,1])}}/* and a point every so often */const f=[];for(let i=0;i<o.length-1;i++){const a=o[i],b=o[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/st));for(let k=0;k<n;k++)f.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,a[2]&&b[2]?1:0])}f.push(o[o.length-1]);return f}
const hd=(du,dv)=>Math.atan2(dv,du),near=(h,g)=>g+Math.atan2(Math.sin(h-g),Math.cos(h-g));
/* where it stands: the middle of balance, and which way */
function parked(o,v){const s=v.st,m=v.r.m,K=WORLD.T.KIND[s.t],ru=-s.fw,rw=s.fu,a=m.d-K.d-m.xr,b=-(K.R-m.R),u=s.u+s.fu*a+ru*b,w=s.w+s.fw*a+rw*b,p=WORLD.T.half(o,s.sg,u,w);return{u:p[0],v:p[1],hu:u,hw:w,h:hd(s.sg*s.fu,s.sg*s.fw)}}
const link=(o,E)=>{const tw=(o.s===1?12:o.s===2?18:23)/2;return E*(o.Lr/2+15-tw)};
/* off it goes: E is the end it starts from */
function out(o,v,e){const s=v.st,m=v.r.m,q=o.q,sg=s.sg,E=e*sg,P0=parked(o,v),HF=(u,w)=>WORLD.T.half(o,sg,u,w),rw=q.wR[0],lu=link(o,E),P=[];const back=s.lane===null?[P0.hu,q.wA]:[s.lane,P0.hw];/* pushed back, swung round */const pb=round([[P0.hu,P0.hw],back],0,4),h1=s.lane===null?hd(sg*E,0):hd(0,sg);let h=P0.h;pb.forEach((p,i)=>{const k=sm((i/(pb.length-1)-.62)/.38)*.55,z=near(h1,P0.h);const c=HF(p[0],p[1]);P.push({u:c[0],v:c[1],y:0,h:P0.h+(z-P0.h)*k,s:i?i===pb.length-1?.5:2.6:0,rev:1,ac:.35,br:.35})});h=P[P.length-1].h;
 {const z=near(h1,h),l=P[P.length-1];for(let k=1;k<=5;k++)P.push({u:l.u+Math.cos(h1)*k*.5,v:l.v+Math.sin(h1)*k*.5,y:0,h:h+(z-h)*sm(k/5),s:k===5?.6:.35,hold:k===5?5:.6,rev:1});h=z}
 const pts=s.lane===null?[[P0.hu+E*2.5,q.wA],[lu,q.wA,34],[lu,rw,34],[lu-E*130,rw]]:[[s.lane,P0.hw+2.5],[s.lane,q.wA,30],[lu,q.wA,34],[lu,rw,34],[lu-E*130,rw]];const T0=round(pts,30,16);T0.forEach((p,i)=>{if(!i)return;const c=HF(p[0],p[1]),l=P[P.length-1],a=near(hd(c[0]-l.u,c[1]-l.v),l.h);if(hyp(c[0]-l.u,c[1]-l.v)<.4)return;P.push({u:c[0],v:c[1],y:0,h:a,s:p[2]?7.5:15,ac:.7,br:.7})});
 const li=P.length-1;P[li].s=1.2;P[li].hold=3;/* the roll, and up */const f=[-e,0],c0=P[li],hr=hd(f[0],0),hr1=near(hr,c0.h);for(let i=li;i>li-6;i--)P[i].h+=0;let x=0,y=0,g=0,sp=1.2;const vr=m.vr,ac=m.ac,roll=vr*vr/2/ac;let hh=hr1;while(x<roll+4200){const dx=x<roll?28:60;x+=dx;if(x<=roll)sp=Math.sqrt(2*ac*x);else sp=Math.min(vr+34,sp+dx*.011);const rot=sm((x-roll+vr*2.4)/(vr*3)),cg=.135*sm((x-roll)/700);g=cg;y+=g*dx;P.push({u:c0.u+f[0]*x,v:c0.v,y,h:hr1,s:sp,ac:9,br:9,p:x<roll?rot*.12:Math.max(.08,.12*(1-sm((x-roll)/900))+(g+.05)*sm((x-roll)/500)),air:y>.3?1:0});if(!P.lift&&y>.3)P.lift=P.length-1}
 /* round towards where it's going, and away */const to=v.out.to,dst=()=>WORLD.T.airUV(o,to.x,to.z);air(P,dst(),1,{R:4300,v:vr+34,vmax:165,far:26000,cl:.1,top:3400});
 track(P);P.unshift.call;const td=P[li].t;return{P,T:P[P.length-1].t,tl:td,up:P[P.lift||li].t,rw:sg*2+0+(q.wR[1]?0:0),li}}
/* carry on from the last point: turn until it's pointing at a spot, then keep straight. sg 1 forwards */
function air(P,D,sg,o){let l=P[P.length-1],n=0,run=0,sp=l.s,h=l.h,y=l.y,rl=0;const want=()=>near(hd(D[0]-l.u,D[1]-l.v),h);let side=0;while(run<o.far&&n++<900){const w=want(),dh=w-h,ds=140;if(!side&&Math.abs(dh)>.02)side=Math.sign(dh);const mx=ds/o.R,tn=cl(dh,-mx,mx);const bk=cl(-tn/mx,-1,1)*.36;rl+=(bk-rl)*.16;h+=tn*cl(Math.abs(rl)/.36+.12,0,1);run+=ds;sp=Math.min(o.vmax,sp+.35);y=Math.min(o.top+200,y+ds*o.cl*(1-sm((y-o.top+900)/900)*.8));l={u:l.u+Math.cos(h)*ds,v:l.v+Math.sin(h)*ds,y,h,s:sp,ac:9,br:9,p:.05+o.cl*.55,r:rl,air:1};P.push(l)}return P}
/* and in: down the slope, along the runway, off it, home. Worked out backwards from the stand */
function inn(o,v,e){const s=v.st,m=v.r.m,q=o.q,sg=s.sg,E=e*sg,P0=parked(o,v),HF=(u,w)=>WORLD.T.half(o,sg,u,w),ri=q.wR[1]?1:0,rw=q.wR[ri],P=[],vt=m.vr*.93;/* touches down three hundred metres in, going the way they take off */const lk=[...(o.s>1?[-E*o.Lr*.21]:[]),link(o,-E)],tu=E*(o.Lr/2-(o.s<2?150:320));const br=1.75,need=vt*vt/2/br*.94;let ex=lk.find(u=>Math.abs(u-tu)>need&&!(ri&&Math.abs(u)<o.Lr*.3));if(ex===undefined)ex=lk[lk.length-1];
 /* in the air first, backwards from the threshold */const TD=HF(tu,rw),f=[-e,0],h0=hd(f[0],0),A=[];const slope=.0524;let l={u:TD[0],v:TD[1],y:0,h:h0,s:vt};const back=[];for(let x=60;x<=9600;x+=x<900?60:200){const y=x<260?x*x*slope/520:(x-130)*slope;back.push({u:TD[0]-f[0]*x,v:TD[1],y,h:h0,s:vt+Math.min(10,x*.002),p:x<420?.095-.05*sm(x/420):.045,air:1})}l=back[back.length-1];
 {const fr=v.in.from,D=WORLD.T.airUV(o,fr.x,fr.z);let h=h0,y=l.y,sp=l.s,rl=0,run=0,n=0;/* going backwards, so the way back points at where it came from */while(run<27000&&n++<700){const w=near(hd(l.u-D[0],l.v-D[1]),h),ds=150,mx=ds/4600,tn=cl(w-h,-mx,mx),bk=cl(tn/mx,-1,1)*.36;rl+=(bk-rl)*.16;h+=tn*cl(Math.abs(rl)/.36+.12,0,1);run+=ds;sp=Math.min(150,sp+.4);y=Math.min(3300,y+ds*(y<900?.02:.052));l={u:l.u-Math.cos(h)*ds,v:l.v-Math.sin(h)*ds,y,h,s:sp,p:.03,r:rl,air:1};back.push(l)}}
 for(let i=back.length-1;i>=0;i--)P.push({...back[i],ac:9,br:9});const td=P.length;P.push({u:TD[0],v:TD[1],y:0,h:h0,s:vt,p:.07,ac:9,br:9,td:1});/* along and off */const wI=q.wB||q.wA,pts=[[tu,rw],[ex,rw,o.s<2?16:42],[ex,wI,34],...(s.lane===null?[[P0.hu,wI,30],[P0.hu,P0.hw]]:[[s.lane,wI,30],[s.lane,P0.hw,30],[P0.hu,P0.hw]])];const T0=round(pts,30,16);let run=0;T0.forEach((p,i)=>{if(!i)return;const c=HF(p[0],p[1]),b=P[P.length-1],d=hyp(c[0]-b.u,c[1]-b.v);if(d<.4)return;run+=d;const on=Math.abs(p[1]-rw)<1&&!p[2],vm=on?Math.sqrt(Math.max(14*14,vt*vt-2*br*run)):p[2]?7.5:14;P.push({u:c[0],v:c[1],y:0,h:near(hd(c[0]-b.u,c[1]-b.v),b.h),s:vm,ac:.7,br:on?br:.8,p:.07*(1-sm(run/220))})});
 const z=P[P.length-1];z.s=0;z.h=near(P0.h,z.h);z.u=P0.u;z.v=P0.v;for(let k=1;k<5;k++)P[P.length-1-k].s=Math.min(P[P.length-1-k].s,1+k*1.1);track(P);return{P,T:z.t,td:P[td].t,rw:sg*2+ri*(ri?1:0),tdi:td}}
/* where along a path at t seconds */
function pose(P,t,o){const n=P.length;o=o||{};if(t<=0){const p=P[0];return Object.assign(o,{u:p.u,v:p.v,y:p.y,h:p.h,p:p.p||0,r:p.r||0,s:0,air:p.air||0,i:0})}if(t>=P[n-1].t){const p=P[n-1];return Object.assign(o,{u:p.u,v:p.v,y:p.y,h:p.h,p:p.p||0,r:p.r||0,s:p.s||0,air:p.air||0,i:n-1,end:1})}let a=0,b=n-1;while(b-a>1){const m=a+b>>1;if(P[m].t<=t)a=m;else b=m}const A=P[a],B=P[b],T=B.t-A.t||1,x=t-A.t,hold=B.hold||0,rn=T-hold;/* change speed smoothly across it, then wait if there's waiting */let k;if(x>=rn)k=1;else{const v0=A.w,v1=B.w,ac=(v1-v0)/rn,dd=v0*x+ac*x*x/2,D=v0*rn+ac*rn*rn/2;k=D>.01?cl(dd/D,0,1):x/rn}const q=(f)=>(A[f]||0)+((B[f]||0)-(A[f]||0))*k;return Object.assign(o,{u:q('u'),v:q('v'),y:q('y'),h:q('h'),p:q('p'),r:q('r'),s:x>=rn?0:A.w+(B.w-A.w)*k,air:A.air&&B.air?1:0,i:a,end:0,rev:B.rev||0})}
/* what a seat costs. Further is more, full is more, and so is somebody bringing you a drink */
const FULL=(f,day)=>cl(.42+.5*h01(f.r.i,f.k,81+(day%7))+(day%7>3?.08:0),.3,1);
function fare(f,day,c){const d=f.r.d,al=f.r.al;return Math.round((16+d*(d<1500?.072:.05)+(f.r.intl?18:0))*(.72+.2*al.cls)*(.7+.75*FULL(f,day))*(c===1?3.4:c===2?7.5:1))}
return{MODEL,net,flag,cheap,off,legs,flight,day,far,board,wind,parked,out,inn,pose,fare,full:FULL,CAP,sm,near,DAY,mod}})();
