/* ============ TRAINS, ALL OF THEM ============
   Four thousand lines and every train on them. Nothing is remembered: a train is a sum. Each line has so many units shuttling to and fro
   with a pause at either end, so where any of them is at any minute is a matter of dividing the time by the length of a round trip.
   RAIL.at() answers for the whole planet; the ones near you are drawn, at the speed a real one goes, and you can get on.

   Two clocks: a game minute is a second, which would make a train a blur. Near a station a train leaves and arrives on the minute but moves at
   its true speed; on board, the clock runs at its true speed as well, until you let the journey pass. */
const RAIL=(()=>{
const W=WORLD,G2=GLOBE,cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),hyp=Math.hypot,PI=Math.PI,CL=25,ACC=.9,FLY=1.06;let T=null;
/* ---------- the timetable ---------- */
const info=new Map();
const LIV=[['#c8242f','#f2efe8'],['#1f4e8c','#f0c230'],['#eceae4','#c8242f'],['#1d6b57','#e8dcc0'],['#f08a1d','#2b2f38'],['#4a2f6e','#e6d9f2'],['#0f6fa8','#ffffff'],['#e9c12a','#1d2b4f'],['#7a1f2b','#e7cf9a'],['#d9dee2','#1f8a70'],['#2b2f38','#e2543a'],['#8ab833','#f4f4ee']];
function company(C){if(!C.rco){const r=G2.rngOf('rail'+C.i),w=ATLAS.word(r,C.G.cul),k=r();C.rco={n:k<.4?w+' Rail':k<.7?C.n+' Railways':k<.85?w+' Line':w+' Trains',liv:LIV[Math.floor(r()*LIV.length)]}}return C.rco}
/* a train needs a minute and a bit of real time to be out of the way before the next one comes in behind it */
const DW=26,GAPT=76,durOf=r=>Math.max(14,Math.round(r.len/(r.fast?245:112)*60+5));
function line(r){let q=info.get(r.i);if(q)return q;const p=Math.min(r.a.p,r.b.p),H0=p>3e6?110:p>8e5?120:p>2e5?150:p>5e4?200:260,n=Math.min(8,room(r.a),room(r.b)),dur=durOf(r),C0=2*dur+2*DW;let H,N;const hm=r.a===ATLAS.home||r.b===ATLAS.home;
 if(hm){/* at home they all share two tracks, so they all keep the same time */H=0;for(const x of ATLAS.home.rt)if(x.rail){const c=2*durOf(x)+2*DW;H=Math.max(H,Math.ceil(c/Math.max(1,Math.floor(c/150))))}N=Math.max(1,Math.ceil(C0/H))}else{N=Math.max(1,Math.floor(C0/H0));H=Math.ceil(C0/N)}
 const Cy=N*H,dw=(Cy-2*dur)/2,co=company((r.a.p>=r.b.p?r.a:r.b).C);info.set(r.i,q={r,H,Cy,dur,dw,N,ph:Math.floor(G2.h01(r.i,7,3)*H),n,L:n*CL/1000,v:r.fast?62:44,co,fast:r.fast,side:r.a.C.G.cars==='L'?-1:1});if(hm)homeLine(r,q);return q}
/* one stands on each track, and nobody leaves as somebody else comes in */
function homeLine(r,q){const H=ATLAS.home,R=H.rt.filter(x=>x.rail),k=R.indexOf(r);q.fa=r.a===H&&(k&1);q.fb=r.b===H&&(k&1);if(!k)return;const p=line(R[0]),ev=(z,y)=>y.a===H?[z.ph,z.ph+2*z.dur+z.dw]:[z.ph+z.dur+z.dw,z.ph+z.dur];let best=-1,ph=q.ph;for(let c=0;c<q.H;c++){let m=1e9;const E=ev({...q,ph:c},r),F=ev(p,R[0]),g=(a,b)=>b?g(b,a%b):a,G=g(q.H,p.H);for(const a of E)for(const b of F){const d=((a-b)%G+G)%G;m=Math.min(m,d,G-d)}if(m>best){best=m;ph=c}}q.ph=ph}
const TWd=c=>W.T?W.T.depot(c):null,room=c=>{const g=W.T?W.T.station(c).g:.2,HL=Math.min(g*1000-6,206);return Math.max(2,Math.floor((HL+350*g-35)/CL))};
/* unit j of a line at minute t: which way, how far through, or which end it's standing at */
function at(q,j,t){let u=(t-q.ph-j*q.H)%q.Cy;if(u<0)u+=q.Cy;if(u<q.dur)return{d:1,u,f:u/q.dur};if(u<q.dur+q.dw)return{d:0,e:1,u:u-q.dur,go:q.dur+q.dw-u,f:1};if(u<2*q.dur+q.dw)return{d:-1,u:u-q.dur-q.dw,f:1-(u-q.dur-q.dw)/q.dur};return{d:0,e:0,u:u-2*q.dur-q.dw,go:q.Cy-u,f:0}}
/* everything leaving a town in the next while */
function board(c,t,n){const o=[];for(const r of c.rt){if(!r.rail)continue;const q=line(r),A=r.a===c,ph=q.ph+(A?0:q.dur+q.dw);let k=Math.ceil((t-ph)/q.H);for(let i=0;i<3;i++)o.push({t:ph+(k+i)*q.H,to:A?r.b:r.a,r,q,p:plat(c,r)})}return o.sort((a,b)=>a.t-b.t).slice(0,n||8)}
/* platforms are numbered from the street */const plat=(c,r)=>{const R=c.rt.filter(x=>x.rail),i=R.indexOf(r),q=line(r);if(c===ATLAS.home){const e=r.a===c?0:1;return stand(q,e)*(e?-1:1)>0?1:2}const sd=r.a===c?-1:1,Q=TWd(c),t=Q&&Q.trk[i];return i*2+1+(t&&sd*q.side*(t.sd>0?1:-1)*(r.a===c?1:-1)>0?1:0)};
/* the quickest way between two towns by train: a list of lines */
function path(a,b){const D=new Map([[a,0]]),P=new Map(),Q=[[0,a]];while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[d,c]=Q.splice(m,1)[0];if(c===b){const o=[];let x=b;while(x!==a){const[r,y]=P.get(x);o.unshift({r,from:y,to:x});x=y}return{min:d,legs:o}}if(d>D.get(c))continue;for(const r of c.rt){if(!r.rail)continue;const e=r.a===c?r.b:r.a,q=line(r),w=d+q.dur+q.H/2;if(D.has(e)&&D.get(e)<=w)continue;D.set(e,w);P.set(e,[r,c]);Q.push([w,e])}if(D.size>5000)return null}return null}
const fare=p=>{let k=0;for(const l of p.legs)k+=1.2+l.r.len*(l.r.fast?.19:.11)*(.45+.75*l.from.C.rich);return Math.round(k*2)/2};
/* ---------- where on the ground ---------- */
const idx=(l,s)=>{let a=0,b=l.n-1;while(b-a>1){const m=a+b>>1;if(l.s[m]<=s)a=m;else b=m}return a};
function pt(l,s,off){const i=idx(l,cl(s,0,l.s[l.n-1])),k=l.s[i+1]-l.s[i]||1,f=cl((s-l.s[i])/k,0,1),dir=j=>{const a=Math.max(0,j-1),b=Math.min(l.n-1,j+1),x=l.x[b]-l.x[a],z=l.z[b]-l.z[a],q=hyp(x,z)||1;return[x/q,z/q]},A=dir(i),B=dir(Math.min(l.n-1,i+1)),dx=A[0]+(B[0]-A[0])*f,dz=A[1]+(B[1]-A[1])*f,m=hyp(dx,dz)||1,o=off/1000;return[l.x[i]+(l.x[i+1]-l.x[i])*f-dz/m*o,l.y[i]+(l.y[i+1]-l.y[i])*f,l.z[i]+(l.z[i+1]-l.z[i])*f+dx/m*o]}
/* metres from a standing start after t seconds, up to v */
const run=(t,v)=>{if(t<=0)return 0;const a=v/ACC;return t<a?.5*ACC*t*t:v*(t-a/2)},runV=(t,v)=>t<=0?0:Math.min(v,ACC*t);
const ends=(q,l)=>[.035+q.L/2,l.s[l.n-1]-.035-q.L/2];
/* the middle of a unit along its line, in km, if it's anywhere near sp; how fast; how shut the doors are */
function local(q,l,j,t,sp){const S=at(q,j,t),[A0,B0]=ends(q,l);if(S.d===0){const s=S.e?B0:A0;if(Math.abs(s-sp)>5)return null;return{s,v:0,d:S.e?-1:1,off:stand(q,S.e),door:S.u>1.5&&S.go>2.2?1:0,go:S.go,e:S.e,up:S.u}}
 const back=S.d<0,from=back?B0:A0,to=back?A0:B0,sg=S.d,left=q.dur-S.u,fr=back?1:0;let s=null,v=q.v;const near0=Math.abs(sp-from)<Math.abs(sp-to);
 if(near0&&Math.abs(sp-from)<5.5){const d=run(S.u,q.v);if(d>6500)return null;s=from+sg*d/1000;v=runV(S.u,q.v)}else if(!near0&&Math.abs(sp-to)<5.5){const d=run(left,q.v);if(d>6500)return null;s=to-sg*d/1000;v=runV(left,q.v)}
 else{const z=Math.round(sp/3)*3,tz=q.dur*Math.abs((z-from)/(to-from||1)),d=(S.u-tz)*q.v/1000;if(Math.abs(d)>5)return null;s=z+sg*d}
 void fr;return{s,v,d:sg,off:sway(q,sg,s,from,to),door:0}}
/* which side of the middle a unit stands on at an end, and how it gets from there to the side it runs on, over the points */
const stand=(q,e)=>e?(q.fb?-q.side:q.side):(q.fa?q.side:-q.side);
const sway=(q,sg,s,from,to)=>{const o=q.side*sg,a=stand(q,sg>0?0:1),b=stand(q,sg>0?1:0),w=d=>sm((d-q.L*500-150)/260),d0=Math.abs(s-from)*1000,d1=Math.abs(to-s)*1000;return d0<d1?a+(o-a)*w(d0):b+(o-b)*w(d1)};
/* ---------- what they look like ---------- */
const GEO=new Map();
const bays=e=>{const o=[];for(let u=e?-11.2:-11.2;u<-7.5;u+=1.9)o.push(u);for(let u=-5.7;u<5.6;u+=1.9)o.push(u);if(!e)for(let u=7.5;u<11.1;u+=1.9)o.push(u);return o};
function coach(liv,kind){const k=liv.join()+kind;let c=GEO.get(k);if(c)return c;const[A,B]=liv,g=new CGL.Geo(),fast=kind.includes('f'),cab=kind.includes('c'),dk='#24262b',lin='#e9e4d8',HW=1.45,sill=1.92,head=2.96,roofY=3.52;const bx=(u0,y0,v0,u1,y1,v1,c2,o)=>g.box('pl',u0,y0,v0,u1,y1,v1,c2,o||{});
 // underneath
 bx(-11.6,.62,-1.15,cab?9:11.6,1.0,1.15,dk,{r:.8,f:'nsewb'});for(const u of[-8.6,8.2]){bx(u-1.7,.3,-1.05,u+1.7,.62,1.05,'#1b1c1f',{r:.8,f:'nsewtb'});for(const w of[-1.2,1.2])for(const v of[-.76,.76])for(const v of[-1,1]){for(let i=0;i<10;i++){const a=i/10*6.2832,b=(i+1)/10*6.2832,R=.46,y=.61,p=(t,z)=>[u+w+Math.cos(t)*R,y+Math.sin(t)*R,z];const o=v*.86,q=v*.70;v>0?g.tri('pl',[u+w,y,o],p(a,o),p(b,o),[.4,.7,.4,.7,.4,.7],'#6b6e74'):g.tri('pl',[u+w,y,o],p(b,o),p(a,o),[.4,.7,.4,.7,.4,.7],'#6b6e74');v>0?g.q('pl',p(a,o),p(a,q),p(b,q),p(b,o),[.35,.85,.35,.85],'#8a8d92'):g.q('pl',p(b,o),p(b,q),p(a,q),p(a,o),[.35,.85,.35,.85],'#8a8d92')}}}
 // sides
 const BY=bays(cab),e1=cab?8.1:12;for(const s of[-1,1]){const V=s*HW,face=(cls,u0,y0,u1,y1,c2,uv,d,inn)=>{const z=inn?V-s*.09:V,a=(s>0)!==!!inn;g.q(cls,a?[u0,y0,z]:[u1,y0,z],a?[u1,y0,z]:[u0,y0,z],a?[u1,y1,z]:[u0,y1,z],a?[u0,y1,z]:[u1,y1,z],uv||[.32,.15,.32,.15],c2,d)};
  const segs=[[-12,-7.3],[-5.9,5.9],...(cab?[[7.3,8.1]]:[[7.3,12]])];for(const[u0,u1]of segs){face('pl',u0,.72,u1,1.28,B);face('pl',u0,1.28,u1,sill,A);face('pl',u0,head,u1,roofY,A);face('pl',u0,1.0,u1,sill,lin,[.8,0,.8,0],null,1);face('pl',u0,head,u1,roofY,lin,[.8,0,.8,0],null,1)}
  for(const[u0,u1]of segs){const w=BY.filter(u=>u>=u0-.01&&u<u1-.5);let p=u0;for(const u of[...w,null]){const a=u===null?u1:u+.14;if(a>p){face('pl',p,sill,a,head,fast?dk:A);face('pl',p,sill,a,head,lin,[.8,0,.8,0],null,1)}if(u===null)break;p=u+1.76;face('gl:x:2',a,sill,p,head,'#a8bcc4',[.08,.2,.08,.2],[.32,0,0,0]);g.box('pl',a,sill-.02,s>0?HW-.1:-HW,p,sill+.03,s>0?HW:-HW+.1,lin,{r:.6,f:'t'})}}
  // over the doors
  for(const u of[-6.6,6.6]){face('pl',u-.7,3.12,u+.7,roofY,A);face('pl',u-.7,3.12,u+.7,roofY,lin,[.8,0,.8,0],null,1);for(const q of[-.7,.7])g.q('pl:x:2',[u+q,1.0,V],[u+q,1.0,V-s*.1],[u+q,3.12,V-s*.1],[u+q,3.12,V],[.5,.4,.5,.4],B);g.box('pl',u-.72,.98,s>0?1.2:-1.47,u+.72,1.07,s>0?1.47:-1.2,'#c9b23a',{r:.6,f:'nsewt'})}
  // the shoulder of the roof
  const R=[[HW,roofY],[1.3,3.74],[.9,3.9],[0,3.98]];for(let i=0;i<3;i++){const a=R[i],b=R[i+1],q=[[-12,a[1],s*a[0]],[e1,a[1],s*a[0]],[e1,b[1],s*b[0]],[-12,b[1],s*b[0]]];s>0?g.q('pl',q[0],q[1],q[2],q[3],[.5,.2,.5,.2],i?'#c3c6c8':A):g.q('pl',q[1],q[0],q[3],q[2],[.5,.2,.5,.2],i?'#c3c6c8':A)}}
 // floor, ceiling, lights
 g.box('pl',-12,1.0,-1.44,e1,FLY,1.44,'#5b5e66',{r:.85,f:'t'});g.q('pl',[-12,3.5,-1.36],[e1,3.5,-1.36],[e1,3.5,1.36],[-12,3.5,1.36],[.8,0,.8,0],'#f2efe8',null,[0,-1,0]);for(const v of[-.62,.62])g.box('em',-11.6,3.44,v-.07,e1-.4,3.49,v+.07,'#fff2dc',{f:'nsb',d:[0,0,3.2,0]});
 // seats
 const sc=[A,'#3a4668','#4d5a52','#5b3f56'][Math.abs(A.charCodeAt(2)+A.charCodeAt(5))%4];for(const u of BY)for(const s of[-1,1])for(const f of[0,1]){const a=u+(f?1.36:.08),v0=s>0?.47:-1.35,v1=s>0?1.35:-.47;g.box('pl',a,FLY+.36,v0,a+.46,FLY+.48,v1,sc,{r:.9,f:'nsewtb'});g.box('pl',f?a+.4:a-.03,FLY+.42,v0,f?a+.5:a+.07,FLY+1.18,v1,sc,{r:.9,f:'nsewt'});g.box('pl',f?a+.39:a-.04,FLY+1.18,v0+.04,f?a+.51:a+.08,FLY+1.3,v1-.04,B,{r:.8,f:'nsewt'});g.box('pl',a+.18,FLY,(v0+v1)/2-.04,a+.26,FLY+.36,(v0+v1)/2+.04,'#8a8d92',{r:.4,m:.6})}
 for(const u of[-7.24,-5.96,5.96,7.24])if(!cab||u<7)for(const v of[-.52,.52])g.box('pl',u-.02,FLY,v-.02,u+.02,3.5,v+.02,'#e0b52e',{r:.35,f:'nsew'});
 // ends
 const end=(u,s)=>{const f=s>0?'e':'w',i=s>0?'w':'e';for(const[z0,z1]of[[-HW,-.45],[.45,HW]]){g.box('pl',u-.06,.72,z0,u+.06,roofY,z1,A,{r:.4,f:'ew'})}g.box('pl',u-.06,3.1,-.45,u+.06,roofY,.45,A,{r:.4,f:'ew'});g.q('pl:x:2',[u,roofY,-HW],[u,roofY,HW],[u,3.98,0],[u,3.98,0],[.4,.2,.4,.2],A);void f;void i;for(const[z0,z1,y0,y1]of[[-.62,-.5,1,3.1],[.5,.62,1,3.1],[-.62,.62,3.02,3.14],[-.62,.62,.98,1.05]])g.box('pl',s>0?u:u-.52,y0,z0,s>0?u+.52:u,y1,z1,'#2b2d33',{r:.95,f:'nsewtb'})};end(-12,-1);if(!cab)end(12,1);
 else{g.box('pl',8.04,FLY,-1.36,8.12,3.5,1.36,lin,{r:.8,f:'ew'});g.box('pl',7.98,FLY,-.4,8.06,3.02,.4,B,{r:.5,f:'w'});
  // the front: a face, or a nose
  const S=fast?[[8.1,1,1,0],[9.6,.985,.985,0],[11,.93,.9,.02],[12.4,.8,.7,.05],[13.5,.6,.48,.09],[14.1,.3,.3,.16]]:[[8.1,1,1,0],[11.4,1,1,0],[11.95,.95,.94,0]],ring=([u,w,h,lo])=>{const y0=.72+lo,Y=y=>y0+(y-.72)*h;return[[u,y0,1.4*w],[u,Y(1.28),1.45*w],[u,Y(sill),1.45*w],[u,Y(head),1.45*w*.985],[u,Y(3.52),1.42*w],[u,Y(3.84),1.05*w],[u,Y(3.98),0]]};
  for(let i=0;i<S.length-1;i++){const a=ring(S[i]),b=ring(S[i+1]);for(let e=0;e<6;e++){const wn=e===2&&(fast?i>0&&i<3:0)||fast&&(i===2||i===3)&&(e===3||e===4||e===5)&&i===2,c2=wn?'#14171c':e===0?B:e===5?'#c3c6c8':A,uv=wn?[.08,.3,.08,.3]:[.3,.15,.3,.15];g.q('pl',a[e],b[e],b[e+1],a[e+1],uv,c2);const m=p=>[p[0],p[1],-p[2]];g.q('pl',m(b[e]),m(a[e]),m(a[e+1]),m(b[e+1]),uv,c2)}}
  const F=ring(S[S.length-1]),n=F.length;for(let e=0;e<n-1;e++){const m=p=>[p[0],p[1],-p[2]];g.q('pl',F[e],m(F[e]),m(F[e+1]),F[e+1],fast?[.3,.15,.3,.15]:e>1&&e<4?[.08,.3,.08,.3]:[.3,.15,.3,.15],fast?A:e>1&&e<4?'#14171c':e===0?dk:'#e8c12e')}
  const hx=fast?13.1:11.98,hy=fast?1.42:1.36,hz=fast?.62:1.05;for(const s of[-1,1]){g.box('em',hx,hy,s*hz-.16,hx+(fast?.36:.05),hy+.16,s*hz+.16,'#fff6e0',{f:'nsewt',d:[0,0,5,0]})}}
 const gr=g.group();CGL.roots.delete(gr);const parts=gr.children.map(m=>({geo:m.geometry,mat:m.material,cls:m.userData.cls,noAO:m.userData.noAO,ro:m.renderOrder}));for(const p of parts){p.geo.boundingSphere=new T.Sphere(new T.Vector3(0,2.2,0),14.4)}
 // doors, one side at a time
 const dg=s=>{const h=new CGL.Geo();for(const u of[-6.6,6.6])for(const q of[-1,1]){const u0=q<0?u-.69:u+.01,u1=q<0?u-.01:u+.69,z=s*1.43;h.box('pl',u0,1.02,z-.03,u1,1.9,z+.03,B,{r:.35,f:'nsew'});h.box('gl:x:2',u0+.1,1.9,z-.01,u1-.1,2.9,z+.01,'#a8bcc4',{f:'s'});h.box('pl',u0,2.9,z-.03,u1,3.12,z+.03,B,{r:.35,f:'nsewb'});h.box('pl',u0,1.9,z-.03,u0+.1,2.9,z+.03,B,{r:.35,f:'nsew'});h.box('pl',u1-.1,1.9,z-.03,u1,2.9,z+.03,B,{r:.35,f:'nsew'})}const x=h.group();CGL.roots.delete(x);return x.children.map(m=>({geo:m.geometry,mat:m.material,cls:m.userData.cls,noAO:m.userData.noAO,ro:m.renderOrder}))};
 c={parts,doors:[dg(-1),dg(1)]};GEO.set(k,c);return c}
/* the same thing from a long way off */
let FAR0=null;
function farMesh(){if(FAR0)return FAR0;const g=new CGL.Geo();g.box('pl:x:i',-12.3,.7,-1.45,12.3,1.92,1.45,'#ffffff',{r:.35,f:'nsew'});g.box('pl:x:i',-12.3,2.96,-1.45,12.3,3.6,1.45,'#ffffff',{r:.35,f:'nsew'});g.box('pl:x:i',-12.3,3.6,-1.2,12.3,3.95,1.2,'#c3c6c8',{r:.5,f:'nsewt'});g.box('pl:x:i',-12,.2,-1.1,12,.7,1.1,'#26282c',{r:.8,f:'nsew'});g.box('pl:x:i',-12.28,1.92,-1.44,12.28,2.96,1.44,'#2a333c',{r:.12,f:'nsew'});const gr=g.group();CGL.roots.delete(gr);const m=gr.children[0],o=new T.InstancedMesh(m.geometry,m.material,120);o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(360).fill(1),3);o.count=0;o.frustumCulled=false;o.matrixAutoUpdate=false;o.userData={cls:'pl'};W.root.add(o);
 const sh=new T.InstancedMesh(m.geometry,CGL.dynMat(),1);sh.instanceMatrix=o.instanceMatrix;sh.count=0;sh.frustumCulled=false;sh.matrixAutoUpdate=false;(CGL.dyn.s=CGL.dyn.s||new T.Scene()).add(sh);return FAR0={o,sh}}
const POOL=[];
function near(i){while(POOL.length<=i){const g=new T.Group();g.matrixAutoUpdate=false;g.visible=false;W.root.add(g);POOL.push({g,k:null})}return POOL[i]}
function dress(p,liv,kind){const k=liv.join()+kind;if(p.k===k)return;p.k=k;const c=coach(liv,kind),mk=(q,into)=>{const m=new T.Mesh(q.geo,q.mat);m.matrixAutoUpdate=false;m.userData={cls:q.cls,noAO:q.noAO,keep:1};m.renderOrder=q.ro||0;into.add(m)};p.g.clear();for(const q of c.parts)mk(q,p.g);p.d=c.doors.map(D=>{const g=new T.Group();g.matrixAutoUpdate=false;for(const q of D)mk(q,g);p.g.add(g);return g})}
/* ---------- the ones near you ---------- */
let LV=[],vt=null,lT=0,NR=[];const M4=()=>new T.Matrix4();let mA=null;
const clock=()=>vt===null?CT.t:vt;
function lines(){const o=[];const L=W.E.lines(W.X-3,W.Z-3,W.X+3,W.Z+3,0);for(const l of L){if(l.k!=='rail')continue;const q=W.E.nearest(l,W.X,W.Z,8);if(q&&q.d<4500)o.push([l,line(l.r),l.s[q.i]+(l.s[q.i+1]-l.s[q.i])*q.t,q.d])}return o}
/* where each coach of a unit is, in metres round here */
function pose(u){const{l,q}=u,n=q.n;u.C=u.C||[];for(let k=0;k<n;k++){const sc=u.s+(k-(n-1)/2)*CL/1000*u.fw,a=pt(l,sc-.0084*u.fw,u.off*2.3),b=pt(l,sc+.0084*u.fw,u.off*2.3),A=W.toHere(a[0],a[2]),B=W.toHere(b[0],b[2]),dx=B[0]-A[0],dy=b[1]-a[1],dz=B[1]-A[1],h=hyp(dx,dz)||1,c=u.C[k]||(u.C[k]={});c.x=(A[0]+B[0])/2;c.z=(A[1]+B[1])/2;c.y=(a[1]+b[1])/2+.15+W.oy;c.dx=dx/h;c.dz=dz/h;c.pt=dy/h;c.k=k}return u.C}
/* k 0 is the b end's far coach: fw 1 means coaches count towards b */
const inC=(c,x,z)=>{const X=x-c.x,Z=z-c.z;return[X*c.dx+Z*c.dz,-X*c.dz+Z*c.dx]};
let ride=null;/* {u:unit,k,s,v,phase,...} */
function step(dt){if(!T)T=G.T;if((lT-=dt)<0){lT=1.2;NR=lines()}
 /* where you're standing in a train, before it moves */
 let me=null;for(const u of LV)if(u.C)for(const c of u.C){if(Math.abs(WD.x-c.x)>14||Math.abs(WD.z-c.z)>14||Math.abs(WD.y-c.y-FLY)>1.3)continue;const p=inC(c,WD.x,WD.z);if(Math.abs(p[0])<12.5&&Math.abs(p[1])<1.42){me={u,k:c.k,p,yaw:Math.atan2(c.dx,c.dz)};break}}
 if(ride){vt+=dt}else vt=null;const t=clock(),old=new Map(LV.map(u=>[u.id,u]));LV=[];
 for(const[l,q,sp]of NR){for(let j=0;j<q.N;j++){const id=q.r.i+':'+j;if(ride&&ride.id===id)continue;const o=local(q,l,j,t,sp);if(!o)continue;const u=old.get(id)||{id,l,q,j,fw:1};Object.assign(u,o);pose(u);LV.push(u)}}
 if(ride){const r=ride;drive(dt);LV.push(r)}
 if(me){const u=LV.find(u=>u.id===me.u.id);if(u){const c=u.C[me.k],p=me.p;WD.x=c.x+p[0]*c.dx-p[1]*c.dz;WD.z=c.z+p[0]*c.dz+p[1]*c.dx;const y=c.y+FLY-.15+c.pt*p[0];WD.eye+=y-WD.y;WD.y=y;const a=Math.atan2(c.dx,c.dz)-me.yaw;WD.yaw+=Math.atan2(Math.sin(a),Math.cos(a));RAIL.in=u;if(!ride&&u.d&&!u.door&&(u.v>.01||u.go<2.2))aboard(u,me)}else RAIL.in=null}else{RAIL.in=null;if(ride&&!ride.busy)off()}
 W.ride=!!ride;draw();if((dT-=dt)<0){dT=1;boards()}}
let dT=0;
/* ---------- on board ---------- */
function aboard(u,me){const q=u.q,S=at(q,u.j,CT.t);ride={...u,C:u.C,id:u.id,me,d:S.d||(S.e?-1:1),t0:CT.t,ph:'out',v:u.v||0};ride.from=ride.d>0?q.r.a:q.r.b;ride.to=ride.d>0?q.r.b:q.r.a;vt=CT.t;ride.keep=CT.rate;CT.rate=1/60;const[A0,B0]=ends(q,u.l);ride.s0=ride.d>0?A0:B0;ride.s1=ride.d>0?B0:A0;RAIL.on('leave',ride)}
function off(){if(!ride)return;CT.rate=ride.keep||1;const r=ride;ride=null;vt=null;RAIL.on('off',r)}
function drive(dt){const r=ride,q=r.q,left=Math.abs(r.s1-r.s)*1000,vm=Math.min(q.v,Math.sqrt(Math.max(0,2*.75*(left-.05))));if(r.ph==='out'){r.door=0;r.go=9;if(r.v<vm)r.v=Math.min(vm,r.v+ACC*dt);else r.v=Math.max(vm,r.v-1.6*dt);r.s+=r.d*r.v*dt/1000;r.off=sway(q,r.d,r.s,r.s0,r.s1);if(left<.12||r.v<.02&&left<2){r.s=r.s1;r.v=0;r.ph='in';r.wait=0;
   /* the clock goes back to being the timetable's */const S=at(q,r.j,CT.t),tt=nextArr(q,r.j,r.t0,r.d);CT.t=Math.max(CT.t,tt+2);void S;CT.rate=r.keep||1;RAIL.on('arrive',r)}}
 else{r.wait+=dt;r.door=r.wait>.8?1:0;if(r.wait>1.5&&at(q,r.j,CT.t).d===0){/* hand it back to the timetable */const rr=ride;ride=null;vt=null;rr.C=rr.C;pose(rr);return}}pose(r)}
const nextArr=(q,j,t0,d)=>{const base=q.ph+j*q.H+(d>0?q.dur:2*q.dur+q.dw);return base+Math.ceil((t0-base+.01)/q.Cy)*q.Cy};
/* let the journey pass: the last minute of it, in real time */
async function skip(){const r=ride;if(!r||r.busy||r.ph!=='out')return;const left=Math.abs(r.s1-r.s)*1000;if(left<2600)return;r.busy=1;await fade(1);const q=r.q,tt=nextArr(q,r.j,r.t0,r.d);CT.t=Math.max(CT.t,tt-34);vt=CT.t;r.s=r.s1-r.d*1.75;r.v=q.v*.9;r.off=q.side*r.d;const k=0,m=placeOf(r);const p=pt(r.l,r.s,r.off*2.3);/* the same seat, facing the same way */const f0=m?Math.atan2(r.C[m.k].dx,r.C[m.k].dz):0,yw=WD.yaw,pt0=WD.pit;await W.go(p[0],p[2],{raw:1,y:p[1]+2,max:20000});pose(r);void k;const c=r.C[m?m.k:0],o=m?m.p:[0,0];WD.yaw=yw+Math.atan2(c.dx,c.dz)-f0;WD.pit=pt0;WD.x=c.x+o[0]*c.dx-o[1]*c.dz;WD.z=c.z+o[0]*c.dz+o[1]*c.dx;WD.y=c.y+FLY-.15;WD.eye=WD.y+1.6;LV=[r];r.busy=0;await fade(0)}
let last=null;const placeOf=r=>{for(const c of r.C){const p=inC(c,WD.x,WD.z);if(Math.abs(p[0])<12.5&&Math.abs(p[1])<1.5)return last={k:c.k,p}}return last};
const fade=v=>new Promise(ok=>{let e=$('wfade');if(!e){e=document.createElement('div');e.id='wfade';e.style.cssText='position:fixed;inset:0;background:#0b0912;opacity:0;transition:opacity .45s;pointer-events:none;z-index:40';document.body.appendChild(e)}void e.offsetWidth;e.style.opacity=v;setTimeout(ok,480)});
/* ---------- walls and floors ---------- */
W.FL.push((x,z,cy)=>{let h=null;for(const u of LV)for(const c of u.C){if(Math.abs(x-c.x)>14||Math.abs(z-c.z)>14)continue;const p=inC(c,x,z);if(Math.abs(p[0])<12.6&&Math.abs(p[1])<1.47){const y=c.y+FLY-.15+c.pt*p[0];if(y<=cy+.62&&(h===null||y>h))h=y}}return h});
W.HIT.push((x,z,r,a,b)=>{for(const u of LV)for(const c of u.C){if(Math.abs(x-c.x)>16||Math.abs(z-c.z)>16)continue;const p=inC(c,x,z),U=p[0],V=Math.abs(p[1]),y=c.y;if(b<y+.3||a>y+3.9||Math.abs(U)>12.6+(c.k===0||c.k===u.q.n-1?1.6:0)||V>1.46+r)continue;const cab=c.k===0?-1:c.k===u.q.n-1?1:0;if(a<y+.72)return true;/* the outside, and under it */
  const uu=Math.abs(U),dr=Math.abs(uu-6.6)<.7-r*.55,ves=uu>5.9+r&&uu<7.3-r;if(cab&&U*cab>8.05-r)return true;if(V>1.36-r){if(u.door&&dr)continue;return true}if(ves||V<.5-r*.25+.16)continue;if(uu>12-.1)return true;return true}return false});
/* ---------- drawing ---------- */
function draw(){const F=farMesh(),c=G.cam.position,NQ=[];if(!mA)mA=[M4(),new T.Color()];let nf=0,nn=0;for(const u of LV)for(const k of u.C){const d=hyp(k.x-WD.x,k.z-WD.z);NQ.push([d,u,k])}NQ.sort((a,b)=>a[0]-b[0]);const MX=G.q==='low'?6:10,m=mA[0];for(const[d,u,k]of NQ){const cab=k.k===0||k.k===u.q.n-1,fl=k.k===0?-1:1,cx=k.dx*fl,cz=k.dz*fl,p=k.pt*fl;m.set(cx,-cx*p,-cz,k.x,p,1,0,k.y-.15,cz,-cz*p,cx,k.z,0,0,0,1);
  if(d<170&&nn<MX){const P=near(nn++);dress(P,u.q.co.liv,(u.q.fast?'f':'r')+(cab?'c':'m'));P.g.matrix.copy(m);P.g.visible=true;P.g.updateMatrixWorld(true);/* doors open on the platform side */const s=u.off*fl>0?1:0;P.d[s].visible=!u.door;P.d[1-s].visible=true;const o=nf;if(o<120){m.toArray(F.sh.instanceMatrix.array,o*16);const q=F.o.instanceMatrix.array;q[o*16+13]-=900;/* only its shadow */nf++}}
  else if(d<9000&&nf<120){m.toArray(F.o.instanceMatrix.array,nf*16);const v=CGL.hex(u.q.co.liv[0]);for(let i=0;i<3;i++)F.o.instanceColor.array[nf*3+i]=Math.pow(v[i]/255,2.2);nf++}}
 for(let i=nn;i<POOL.length;i++)POOL[i].g.visible=false;F.o.count=nf;F.o.visible=nf>0;F.sh.count=0;F.o.instanceMatrix.needsUpdate=F.o.instanceColor.needsUpdate=true;void c;
 if(RAIL.in&&CGL.lit>.05){const u=RAIL.in,k=u.C.reduce((a,b)=>hyp(a.x-WD.x,a.z-WD.z)<hyp(b.x-WD.x,b.z-WD.z)?a:b);for(const q of[-5,5])CGL.DL.push({p:[k.x+k.dx*q,k.y+3.1,k.z+k.dz*q],r:9,c:[1.5,1.35,1.1],pri:12})}}
W.onLights=W.onLights||[];
/* ---------- the boards and the name on the wall ---------- */
let bC=null,sC=null,bSig='',sCity=null;
function boards(){let c=null,bd=1.2;for(const q of ATLAS.cities(W.X,W.Z,30)){if(!q.rt.some(r=>r.rail))continue;const S=W.T.station(q),d=G2.dist(W.X,W.Z,S.x-(S.home?0:0),S.z);if(d<bd){bd=d;c=q}}RAIL.here=c;if(!c)return;if(sCity!==c){sCity=c;sign(c)}
 const L=board(c,CT.t-.2,8),off=G2.dX(c.x-ATLAS.home.x)/G2.R0*1440,sig=c.i+L.map(q=>q.t).join()+Math.floor(CT.t);if(sig===bSig)return;bSig=sig;if(!bC){bC=document.createElement('canvas');bC.width=1024;bC.height=512;CGL.setTex('wdep',CGL.tex2(bC))}const x=bC.getContext('2d');x.fillStyle='#0d1016';x.fillRect(0,0,1024,512);x.textBaseline='middle';const f=(s,w)=>`${w||600} ${s}px "Atkinson Hyperlegible Next","Atkinson Hyperlegible",sans-serif`;
 L.slice(0,8).forEach((q,i)=>{const y=32+i*64,g=q.t-CT.t;if(i&1){x.fillStyle='#151a23';x.fillRect(0,y-32,1024,64)}x.fillStyle='#ffc24a';x.font=f(40,700);x.textAlign='left';x.fillText(CT.hm(q.t+off),24,y);x.fillStyle='#f4f1e8';x.font=f(38);let n=q.to.n;if(q.to.C!==c.C)n+=', '+q.to.C.n;x.save();x.beginPath();x.rect(160,y-32,560,64);x.clip();x.fillText(n,160,y);x.restore();x.textAlign='center';x.fillStyle='#2f6fb0';x.fillRect(742,y-24,58,48);x.fillStyle='#fff';x.font=f(34,700);x.fillText(q.p,771,y);x.textAlign='right';x.fillStyle=g<14?'#7df0b8':'#aeb6c4';x.font=f(30);x.fillText(g<2.4?'Doors closing':g<14?'Boarding':'On time',1004,y)});CGL.TX.wdep.needsUpdate=true}
function sign(c){if(!sC){sC=document.createElement('canvas');sC.width=sC.height=1024;CGL.setTex('wstn',CGL.tex2(sC))}const x=sC.getContext('2d'),bg=['#1d3a6e','#0f5a46','#7a1f2b','#20242c','#f2efe6','#0f6fa8','#e2a41e'][c.C.i%7],fg=bg==='#f2efe6'||bg==='#e2a41e'?'#1b1e26':'#ffffff',F='"Atkinson Hyperlegible Next","Atkinson Hyperlegible",sans-serif';x.fillStyle=bg;x.fillRect(0,0,1024,1024);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const put=(s,y,h,kx,ky,mw)=>{x.save();x.translate(512,y);x.scale(kx,ky);x.font=`700 ${h}px ${F}`;let w=x.measureText(s).width;if(w>mw/kx){x.font=`700 ${h*mw/kx/w}px ${F}`}x.fillText(s,0,4);x.restore()};put(c.n,128,104,1,1.8,940);put(c.n,384,128,1,1,960);x.fillRect(0,250,1024,3);CGL.TX.wstn.needsUpdate=true}
const LS2={};const on=(k,...a)=>{for(const f of LS2[k]||[])f(...a)};
W.pre=dt=>{if(!W.mode||W.wait||WD.reg!=='world'&&WD.reg!=='city'||(WD.reg==='city')!==(W.mode==='home'))return;for(const f of W.PRE||[])f(dt)};(W.PRE=W.PRE||[]).push(dt=>{if(W.E&&W.R&&(G.cam.position.y-(W.gy||0)<3000||ride))step(dt);else if(FAR0){FAR0.o.count=0;LV=[]}});
(W.onOrigin=W.onOrigin||[]).push((dx,dz,dy)=>{for(const u of LV)for(const c of u.C||[]){c.x-=dx;c.z-=dz;c.y-=dy||0}});
return{in:null,here:null,ends,stand,pose,nextArr,line,at,board,path,fare,company,plat,local,pt,skip,fade,on,listen:(k,f)=>(LS2[k]=LS2[k]||[]).push(f),get ride(){return ride},get units(){return LV},get lines(){return NR},off}})();
