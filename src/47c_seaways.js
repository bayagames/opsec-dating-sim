/* ============ SEAWAYS ============
   Two thousand lanes and every ship on them. The same trick as the trains: nothing is remembered, a ship is a sum. Each lane has so many ships
   going to and fro with a stay at either end, so where any of them is at any minute is a matter of dividing. Kinds: 0 a few hours, 1 overnight,
   2 an ocean, days of it.

   A game minute is a second, and a ship leaves harbour slowly. So a sailing leaves and arrives on the minute, and what you see from the quay is it
   going at its own pace, however long that takes. */
const SEAS=(()=>{
const G2=GLOBE,cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),hyp=Math.hypot,mod=(a,n)=>((a%n)+n)%n,DAY=1440;
const KMH=[40,44,47],VM=12.4;/* what a ship does, and what it looks like it does, metres a second */
const LIV=[['#16335c','#c8242f'],['#8f1d2c','#f0c230'],['#0f5b52','#e9b21e'],['#e9ecea','#1f4e8c'],['#23262d','#e2672a'],['#1f6f8f','#f4f1ea'],['#5a2f5c','#e8b04a'],['#d9dedf','#c8102e'],['#2f4a2f','#d9c06a'],['#b5402c','#f4f1ea'],['#101f3a','#8fc4e0'],['#e6dfcf','#0b5d4e']];
const FN=['Queen of','Spirit of','Star of','Pride of','Lady of','Maid of','Duchess of'],SN=['Constance','Marguerite','Ottoline','Perpetua','Valiant','Halcyon','Evening Star','Good Intent','Patience','Endeavour','Aurora','Kittiwake','Morning Tide','Fair Wind','Saint Brannoc','Long Memory','Second Wind','Unsinkable Molly','Northern Light','Magnolia'];
/* every country with a coast has a line, and a colour for it */
function company(C){if(!C.sco){const r=G2.rngOf('sea'+C.i),w=ATLAS.word(r,C.G.cul),k=r();C.sco={n:k<.3?w+' Line':k<.55?w+' Ferries':k<.75?C.n+' Steam Packet':k<.9?w+' & Daughters':w+' Navigation',liv:LIV[Math.floor(r()*LIV.length)],r:r()}}return C.sco}
let ready=false;
function lay(){if(ready||!ATLAS||!ATLAS.LANE)return;ready=true;const busy=new Map(),slots=h=>{let a=busy.get(h.i);if(!a)busy.set(h.i,a=[]);return a};
 for(const l of ATLAS.LANE){const k=l.k,p=Math.min(l.a.c.p,l.b.c.p),min=Math.round(l.len/KMH[k]*60+16),H=k===0?(p>6e5||l.len<70?480:720):k===1?DAY:DAY*(p>8e6?2:p>3e6?3:p>1.2e6?4:5),lo=[110,240,1080][k],hi=[180,620,2300][k],N=Math.max(1,Math.ceil((2*min+2*lo)/H)),dw=cl(Math.floor((N*H-2*min)/2),lo,Math.min(hi,H-290)),dur=(N*H-2*dw)/2;
  /* nobody goes out as somebody else comes in. Over a harbour bar one at a time, the hours chosen lane by lane */const ev=[[l.a,0,1],[l.a,2*dur+dw,-1],[l.b,dur,-1],[l.b,dur+dw,1]],r=G2.rngOf('tide'+l.i);let ph=0,bs=-1e9;const n=k===0?48:48,st=k===0?H/48:k===1?30:H/48;for(let q=0;q<n;q++){const c=Math.round(k===1?q*30:q*st);let m=240;for(const[h,o]of ev)for(const x of slots(h)){const d=mod(c+o-x,480);m=Math.min(m,d,480-d)}const hr=mod(c,DAY)/60,hr2=mod(c+dur+dw,DAY)/60,nice=k===0?(hr>6&&hr<21?18:0)+(hr2>6&&hr2<22?14:0):(hr>16&&hr<23?40:hr>8?10:0)+(hr2>16&&hr2<23?26:hr2>8?8:0);const s=Math.min(m,46)*1.6+nice+r()*6;if(s>bs){bs=s;ph=c}}
  for(const[h,o]of ev)slots(h).push(mod(ph+o,480));const hm=l.a===ATLAS.home.hb||l.b===ATLAS.home.hb,co=company((l.a.c.p>=l.b.c.p?l.a:l.b).C);l.q={l,k,H,N,dw,dur,Cy:N*H,ph,co,min,home:hm,names:Array.from({length:N},(_,j)=>{const e=j&1?l.a:l.b;return k===0&&r()<.62||k===1&&r()<.4?FN[Math.floor(r()*FN.length)]+' '+e.c.n:SN[Math.floor(r()*SN.length)]})}}}
const line=l=>{lay();return l.q};
/* ship j at minute t: which way it's going (d), or standing at which end (e) */
function at(q,j,t){const u=mod(t-q.ph-j*q.H,q.Cy);if(u<q.dur)return{d:1,u,f:u/q.dur};if(u<q.dur+q.dw)return{d:0,e:1,u:u-q.dur,go:q.dur+q.dw-u};if(u<2*q.dur+q.dw)return{d:-1,u:u-q.dur-q.dw,f:1-(u-q.dur-q.dw)/q.dur};return{d:0,e:0,u:u-2*q.dur-q.dw,go:q.Cy-u}}
/* ---------- the way through the water ---------- */
/* corners rounded off, wide at sea, tight by the quay. x,z kilometres from the first harbour's side of the map, s along it */
const TR=new Map();
function track(l){let w=TR.get(l.i);if(w)return w;const T=WORLD.T,A=T.harbour(l.a),B=T.harbour(l.b),ba=A.berths[l.a.ln.indexOf(l)],bb=B.berths[l.b.ln.indexOf(l)],at2=(o,u,v,x)=>{const p=T.hbXZ(o,u,v);return[x+G2.dX(p[0]-x),p[1]]},x0=l.P[0][0],x1=l.P[l.P.length-1][0],K=[at2(A,ba.u,ba.v,x0),at2(A,ba.u,A.V1+90,x0),...l.P,at2(B,bb.u,B.V1+90,x1),at2(B,bb.u,bb.v,x1)],n=K.length,o=[K[0]];
 for(let i=1;i<n-1;i++){const p=K[i-1],c=K[i],q=K[i+1],a=hyp(p[0]-c[0],p[1]-c[1]),b=hyp(q[0]-c[0],q[1]-c[1]),R=i<3||i>n-4?.34:4,ka=Math.min(.46,R/a),kb=Math.min(.46,R/b),P=[c[0]+(p[0]-c[0])*ka,c[1]+(p[1]-c[1])*ka],Q=[c[0]+(q[0]-c[0])*kb,c[1]+(q[1]-c[1])*kb];for(let e=0;e<=10;e++){const t=e/10,m=1-t;o.push([m*m*P[0]+2*m*t*c[0]+t*t*Q[0],m*m*P[1]+2*m*t*c[1]+t*t*Q[1]])}}o.push(K[n-1]);
 const m=o.length,X=new Float64Array(m),Z=new Float64Array(m),D=new Float64Array(m);o.forEach((p,i)=>{X[i]=p[0];Z[i]=p[1];if(i)D[i]=D[i-1]+hyp(p[0]-o[i-1][0],p[1]-o[i-1][1])});w={x:X,z:Z,s:D,n:m,L:D[m-1],A,B,ba,bb};if(TR.size>90)TR.delete(TR.keys().next().value);TR.set(l.i,w);return w}
const idx=(w,s)=>{let a=0,b=w.n-1;while(b-a>1){const m=a+b>>1;if(w.s[m]<=s)a=m;else b=m}return a};
/* where s kilometres along is, and which way that runs. off: metres to the right */
function pt(w,s,off){s=cl(s,0,w.L);const i=idx(w,s),L=w.s[i+1]-w.s[i]||1e-6,f=(s-w.s[i])/L,dir=k=>{const a=Math.max(0,k-1),b=Math.min(w.n-1,k+1),x=w.x[b]-w.x[a],z=w.z[b]-w.z[a],q=hyp(x,z)||1;return[x/q,z/q]},p=dir(i),q=dir(i+1);let dx=p[0]+(q[0]-p[0])*f,dz=p[1]+(q[1]-p[1])*f;const m=hyp(dx,dz)||1;dx/=m;dz/=m;const o=(off||0)/1000;return[w.x[i]+(w.x[i+1]-w.x[i])*f-dz*o,w.z[i]+(w.z[i+1]-w.z[i])*f+dx*o,dx,dz]}
/* the nearest bit of a track to X,Z, if it's within r */
function close(w,X,Z,r){let b=null,bd=r;for(let i=0;i<w.n-1;i++){const ax=G2.dX(X-w.x[i]),az=Z-w.z[i],dx=w.x[i+1]-w.x[i],dz=w.z[i+1]-w.z[i],l=dx*dx+dz*dz;if(!l)continue;const t=cl((ax*dx+az*dz)/l,0,1),d=hyp(ax-dx*t,az-dz*t);if(d<bd){bd=d;b=w.s[i]+Math.sqrt(l)*t}}return b===null?null:{s:b,d:bd}}
/* metres from the berth t seconds after letting go, and how fast by then. Slow for as long as there's anything to hit */
const K1=.021,V0=.55,TV=Math.log(VM/V0)/K1,DV=(VM-V0)/K1;const run=t=>t<=0?0:t<TV?V0/K1*(Math.exp(K1*t)-1):DV+VM*(t-TV),spd=d=>Math.min(VM,V0+K1*Math.max(0,d));
/* how it points: out of its berth backwards, then round in open water. d metres from the berth it left, 0 bow first all the way */
const swing=(d,L)=>sm((d-L*.95)/Math.max(240,L*1.5));
/* ---------- the board ---------- */
function board(h,t,n){lay();const o=[];for(const l of h.ln){const q=l.q,A=l.a===h,ph=q.ph+(A?0:q.dur+q.dw);let k=Math.ceil((t-ph)/q.H);for(let i=0;i<(q.k===0?4:2);i++)o.push({t:ph+(k+i)*q.H,to:A?l.b:l.a,l,q,d:A?1:-1,j:mod(k+i,q.N),no:WORLD.T?WORLD.T.harbour(h).berths[h.ln.indexOf(l)].no:1})}return o.sort((a,b)=>a.t-b.t).slice(0,n||9)}
const name=(q,j)=>q.names[j];
/* what it costs. Bunk or cabin is extra; cars by the metre */
const fare=(l,from,cls)=>{const r=(from||l.a).C.rich,b=(l.k===2?46+l.len*.042:l.k===1?16+l.len*.062:5+l.len*.075)*(.5+.8*r);return Math.round(b*(cls===2?3.4:cls===1?1.7:1)*2)/2},carFare=l=>Math.round((18+l.len*(l.k===2?.05:.09))/5)*5;
/* harbour to harbour, changing where you have to: lines and minutes */
function path(a,b,may){lay();const D=new Map([[a,0]]),P=new Map(),Q=[[0,a]];while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[d,h]=Q.splice(m,1)[0];if(h===b){const o=[];let x=b;while(x!==a){const[l,y]=P.get(x);o.unshift({l,from:y,to:x});x=y}return{min:d,legs:o}}if(d>D.get(h))continue;for(const l of h.ln){const e=l.a===h?l.b:l.a;if(may&&e!==b&&!may(e.C))continue;const w=d+l.q.dur+l.q.H/2+30;if(D.has(e)&&D.get(e)<=w)continue;D.set(e,w);P.set(e,[l,h]);Q.push([w,e])}if(D.size>1400)return null}return null}
const near=(X,Z,r)=>ATLAS.harbours(X,Z,r).map(h=>({h,d:G2.dist(X,Z,h.x,h.z)})).sort((a,b)=>a.d-b.d);
return{line,at,track,pt,close,run,spd,swing,board,name,fare,carFare,path,near,company,VM,KMH,mod,DAY,get ready(){return ready},lay}})();
