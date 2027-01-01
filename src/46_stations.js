/* ============ STATIONS ============
   What people do with all those trains: buy a ticket, wait on the platform, get on when the doors open and off at the
   other end. And you: the machine that sells you one, the inspector who asks to see it, and what the journey says while
   you're on it. Everybody on a platform is drawn from the timetable, like the trains: nothing is remembered. */
const TKT=(()=>{
const W=WORLD,HI=1.02,cl=(x,a,b)=>x<a?a:x>b?b:x,hyp=Math.hypot,h01=GLOBE.h01,K=()=>typeof S!=='undefined'&&S&&S.city,gbp=n=>ECO.gbp(n);
const may=C=>typeof RANK==='undefined'||RANK.may(C);
/* ---------- a station, in metres round here ---------- */
function frame(c){const S=W.T.station(c),Q=W.T.depot(c);if(!S||!Q)return null;const o=W.toHere(S.x,S.z),y=(S.home?CB.PLAT?CB.PLAT.T:0:Q.y+HI+W.oy);return{c,S,Q,home:S.home,o,y,ax:S.ax,az:S.az,at:(u,v)=>[o[0]+u*S.ax-v*S.az,o[1]+u*S.az+v*S.ax],to:(x,z)=>{const a=x-o[0],b=z-o[1];return[a*S.ax+b*S.az,-a*S.az+b*S.ax]}}}
/* the cabs outside. Every country has its own idea of what colour a cab is, and is right */
W.BAYS=W.BAYS||[];W.BAYS.push((L,pk,k)=>{W.rank=null;const c=typeof RAIL!=='undefined'&&RAIL.here;if(!c||!W.T||WD.reg!=='world')return;const F=frame(c);if(!F||F.home||!F.Q.f)return;const Q=F.Q,v=Q.hv-Q.D/2-11.4,m=F.at(0,v);if(hyp(m[0]-WD.x,m[1]-WD.z)>220)return;const ci=c.C.i||0,paint=['#e8b820','#17181b','#f2f0ea','#2f7a4a','#c8302a','#2f62b0','#e8a0b4','#d8702a','#e8d44a','#7fc4c4'][Math.floor(h01(ci,3,71)*10)],h=Math.floor(W.t()/47);
 for(let u=-Q.W*.42,i=0;u<-Q.f.clear-1&&i<6;u+=5.4,i++){if(i&&h01(c.i+i*7,h,43)>.34+.6*k)continue;const id='rank'+c.i+':'+i;let q=pk.get(id);if(!q){q=VEH.make('cab',0,0,0,{r:seedR(id),world:1,paint});q.id0=id;pk.set(id,q)}const p=F.at(u,v);q.x=p[0];q.z=p[1];q.y=Q.y0+.15+W.oy;q.yaw=Math.atan2(-F.ax,-F.az);L.push(q);if(!i){const w=F.at(u,v+1.5);W.rank={x:w[0],z:w[1],y:q.y,c}}}});
/* where the machines are: under the boards */
function machines(F){if(F.home)return(CB.TVM||[]);const o=[];for(const[u,v]of W.T.tvm(F.c)){const p=F.at(u,v);o.push([p[0],p[1],F.y])}return o}
/* the platform a person standing beside this unit is on: how to get to it */
function way(F,x,z){const[u,v]=F.to(x,z);if(F.home)return v<0?{x:-152,z:138.4}:{x:-108.5,z:155.9};const pf=F.Q.pf;let b=0,bd=1e9;pf.forEach(([a,e],i)=>{const d=Math.max(a-v,v-e,0);if(d<bd){bd=d;b=i}});const[a,e]=pf[b],SL=F.Q.up?F.Q.y+HI-F.Q.y0-.13:F.Q.crY-F.Q.y-HI,run=SL*1.72,p=F.at(F.Q.up?7+run+1.2:-5.4,(a+e)/2+(v>(a+e)/2?1:-1)*Math.min(1.4,(e-a)/2-1));void u;return{x:p[0],z:p[1]}}
/* ---------- the people on a platform ---------- */
const PL=new Map(),EX=[];let pool=[];
/* everybody who means to catch one train, worked out once */
function plan(F,l,q,e,dep){const u={l,q,s:RAIL.ends(q,l)[e],off:RAIL.stand(q,e),fw:1};RAIL.pose(u);const sg=u.off>0?1:-1,C=u.C,m=C[C.length>>1],nx=-m.dz*sg,nz=m.dx*sg,tx=m.dx,tz=m.dz,L=q.n*25,sd=Math.floor(dep*7+q.r.i*131+e*17),r=k=>h01(sd,k,77);
 const bz=cl(.35+Math.log10(F.c.p/3e4)*.32,.25,1.15),day=[.05,.03,.03,.03,.06,.2,.6,1,1,.8,.6,.55,.6,.6,.55,.6,.8,1,1,.75,.5,.4,.3,.15][Math.floor((((dep+tz0(F.c))/60)%24+24)%24)],n=Math.round(30*bz*day*(G.q==='low'?.4:G.q==='medium'?.7:1)*(.8+.4*r(1))),nn=Math.round(n*.7);
 const at=(s,d)=>[m.x+tx*s+nx*d,m.z+tz*s+nz*d],w=way(F,...at(0,3)),ws=(w.x-m.x)*tx+(w.z-m.z)*tz,wd=cl((w.x-m.x)*nx+(w.z-m.z)*nz,2.9,6),doors=[];for(let i=0;i<q.n;i++)for(const o of[-6.6,6.6])doors.push((i-(q.n-1)/2)*25+o);
 const near=s=>doors.reduce((a,b)=>Math.abs(b-s)<Math.abs(a-s)?b:a),B=[],used=new Set(),busy=new Map(),slots=Math.floor((L-6)/1.35),mid=cl(ws,-L/2+20,L/2-20);
 for(let i=0;i<n;i++){let k=0,s=0,row=0;for(let t=0;t<9;t++){const g=(r(10+i*5+t)+r(400+i*3+t)-1);k=Math.floor((cl(mid+g*L*.75,-L/2+3,L/2-3)+L/2-3)/1.35);row=r(800+i+t)<.7?0:1;if(!used.has(k*2+row)&&k<slots){used.add(k*2+row);break}k=-1}if(k<0)continue;s=-L/2+3+k*1.35+.2*(r(50+i)-.5);const d=2.95+row*1.15+.15*r(60+i),dr=near(s);B.push({s,d,dr,go:.6+r(70+i)*1.6,k:Math.floor(r(20+i)*CROWDN),f:r(30+i)<.5?-1:1,ph:r(40+i)*.98,sp:1.25+.3*r(90+i),in:dep-q.H*(.05+.86*(i+.3*r(80+i))/Math.max(1,n))})}
 /* nobody goes through a door while somebody else is in it */for(const b of B)b.dd=(hyp(b.dr-b.s,b.d-1.9))/b.sp;B.sort((a,b)=>a.go+a.dd-b.go-b.dd);for(const b of B){const t=Math.max(b.go+b.dd,(busy.get(b.dr)||-9)+.95);busy.set(b.dr,t);b.go=t-b.dd}
 const O=[],bo=new Map();for(let i=0;i<nn;i++){const dr=doors[Math.floor(r(200+i)*doors.length)],t=(bo.get(dr)===undefined?.2:bo.get(dr)+1.05);if(t>9)continue;bo.set(dr,t);O.push({dr,go:t,k:Math.floor(r(230+i)*CROWDN),f:r(260+i)<.5?-1:1,ph:r(290+i)*.98,sp:1.3+.25*r(320+i),d:4.35+.5*r(350+i)})}
 return{B,O,m:{x:m.x,z:m.z},nx,nz,tx,tz,ws,wd,dep,org:W.org().join()}}
const tz0=c=>GLOBE.dX(c.x-ATLAS.home.x)/GLOBE.R0*1440;
function put(n,p,s,d,vs,vd,b,y){const o=pool[n]||(pool[n]={});o.x=p.m.x+p.tx*s+p.nx*d;o.z=p.m.z+p.tz*s+p.nz*d;if(hyp(o.x-WD.x,o.z-WD.z)<.62&&Math.abs(WD.y-y)<2)return n;o.y=y;o.k=b.k;o.f=b.f;o.ph=b.ph;const vx=p.tx*vs+p.nx*vd,vz=p.tz*vs+p.nz*vd,v=hyp(vx,vz);o.vn=v;o.a=v>.05?Math.atan2(vx,vz):Math.atan2(-p.nx,-p.nz);EX.push(o);return n+1}
/* how far along a string of points somebody has got */
function along(P,g){for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=hyp(b[0]-a[0],b[1]-a[1]);if(g<=l){const t=l?g/l:1;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,l?(b[0]-a[0])/l:0,l?(b[1]-a[1])/l:0]}g-=l}return null}
const len=P=>{let g=0;for(let i=1;i<P.length;i++)g+=hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return g};
let F0=null,Fc=null,Fo='';
function crowd(){EX.length=0;W.extras=EX;const c=RAIL.here;if(!c||RAIL.ride||!W.E)return;const org=W.org().join();if(Fc!==c||Fo!==org){F0=frame(c);Fc=c;Fo=org;PL.clear()}const F=F0;if(!F||hyp(F.o[0]-WD.x,F.o[1]-WD.z)>420||G.cam.position.y-F.y>140)return;const t=CT.t,y=F.y;let n=0;
 for(const r of c.rt){if(!r.rail)continue;const q=RAIL.line(r),e=r.a===c?0:1,ph=q.ph+(e?q.dur+q.dw:0),dep=ph+Math.ceil((t-ph)/q.H)*q.H,arr=dep-q.dw,l=RAIL.lines.find(x=>x[0].r===r);if(!l)continue;const key=r.i+':'+dep;let p=PL.get(key);if(!p){if(PL.size>24)PL.clear();PL.set(key,p=plan(F,l[0],q,e,dep))}
  const open=t-arr-1.5,shut=dep-2.2-arr-1.5;
  for(const b of p.B){if(n>=90)break;let g=t-b.in;if(g<0)continue;const P=[[p.ws,p.wd+1.2],[p.ws,b.d+.9],[b.s,b.d]],D=len(P);if(open<b.go){const a=along(P,g*b.sp);if(a)n=put(n,p,a[0],a[1],a[2]*b.sp,a[3]*b.sp,b,y);else n=put(n,p,b.s,b.d,0,0,b,y);void D}
   else if(open<shut){const a=along([[b.s,b.d],[b.dr,1.9],[b.dr,.3]],(open-b.go)*b.sp);if(a)n=put(n,p,a[0],a[1],a[2]*b.sp,a[3]*b.sp,b,y)}}
  if(open>0)for(const b of p.O){if(n>=90)break;if(open<b.go)continue;const a=along([[b.dr,.3],[b.dr,1.9],[b.dr+(p.ws>b.dr?1:-1)*1.2,b.d],[p.ws,b.d],[p.ws,p.wd+1.2]],(open-b.go)*b.sp);if(a)n=put(n,p,a[0],a[1],a[2]*b.sp,a[3]*b.sp,b,y)}}}
/* nobody steps off the edge: only through a door */
W.HIT.push((x,z,r,a,b)=>{const P=CB.PLAT;if(W.mode!=='home'||!P||x<P.x0-1||x>P.x1+1||b<P.T||a>P.T+2.2)return false;const n=z<150;if(n?z<P.a[1]-r||z>P.a[1]+.1:z>P.z[0]+r||z<P.z[0]-.1)return false;for(const u of RAIL.units){if(!u.door||!u.C)continue;for(const c of u.C){if((c.z<150)!==n||Math.abs(c.x-x)>9)continue;if(Math.abs(Math.abs(c.x-x)-6.6)<.72-r*.5)return false}}return true});
/* ---------- buying one ---------- */
const hm=t=>CT.hm(t),lt=(c,t)=>CT.hm(t+tz0(c));
const tix=()=>{const k=K();return k?(k.tix=(k.tix||[]).filter(t=>t.x>CT.t)):[]};
const covers=r=>tix().find(t=>t.l.includes(r.i));
function sell(c,b){const p=RAIL.path(c,b);if(!p)return'There is no way there by train.';const f=RAIL.fare(p),e=STREET.till(f,'10000020','Quarterline');if(e)return e;const D=RAIL.board(c,CT.t+2,40).find(d=>d.r===p.legs[0].r);tix().push({a:c.i,b:b.i,l:p.legs.map(l=>l.r.i),x:Math.round(CT.t+2880+p.min),n:b.n,f});ECO.stat('tickets');const ch=p.legs.slice(1).map(l=>l.from.n);return`One single to ${b.n}. ${D?`Platform ${D.p} at ${lt(c,D.t)}, for ${D.to.n}.`:''}${ch.length?` Change at ${ch.length>3?ch.slice(0,2).join(', ')+` and ${ch.length-2} more places`:ch.join(', then ')}.`:''} It is good for two days.`}
/* everywhere in this country you could get to, and the first place over each border */
const reach=new Map();
function around(c){let o=reach.get(c.i);if(o)return o;const D=new Map([[c,0]]),Q=[[0,c]],I=[],X=[];while(Q.length&&I.length<260){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[d,a]=Q.splice(m,1)[0];if(d>D.get(a))continue;if(a!==c)(a.C===c.C?I:X).push([a,d]);if(a.C!==c.C)continue;for(const r of a.rt){if(!r.rail)continue;const e=r.a===a?r.b:r.a,q=RAIL.line(r),w=d+q.dur+q.H/2;if(D.has(e)&&D.get(e)<=w)continue;D.set(e,w);Q.push([w,e])}}if(reach.size>12)reach.clear();reach.set(c.i,o={I,X});return o}
const dur=m=>m<100?`${Math.round(m)} minutes`:m<1440?`${Math.floor(m/60)} hours${Math.round(m%60)>4?' '+Math.round(m%60)+' minutes':''}`:`${(m/1440).toFixed(1)} days`;
function open(c){const it=STREET.it;sfx('tap');const it1=(b,d,o)=>{const p=RAIL.path(c,b);if(!p)return null;const f=RAIL.fare(p),own=tix().some(t=>t.b===b.i),ok=may(b.C);return it(b.n+(b.C!==c.C?`, ${b.C.n}`:''),d||`${dur(p.min)}${p.legs.length>1?`, ${p.legs.length-1} change${p.legs.length>2?'s':''}`:', direct'}`,f,()=>sell(c,b),{lab:gbp(f),off:own?'You have one':ok?'':typeof RANK==='undefined'?'':RANK.why(b.C),...o})};
 return STREET.sheet({n:c.n,d:RAIL.company(c.C).n,ic:'train',draw:()=>{const L=RAIL.board(c,CT.t+1,40),seen=new Set(),nx=[],{I,X}=around(c);for(const d of L){if(seen.has(d.to))continue;seen.add(d.to);nx.push(it1(d.to,`${lt(c,d.t)} from platform ${d.p}, gets in at ${lt(d.to,d.t+d.q.dur)}`,{big:1}))}
  const far=I.filter(([a])=>!seen.has(a)),big=far.slice().sort((a,b)=>b[0].p-a[0].p).slice(0,14).sort((a,b)=>a[1]-b[1]),T=tix();return{who:null,line:T.length?`You have ${T.length===1?'a ticket':'tickets'} to ${T.map(t=>t.n).join(', ')}.`:'It takes cards, coins and, for some reason, your postcode.',sec:[{h:'Next trains',rows:nx},big.length?{h:`Further away in ${c.C.n}`,rows:big.map(([a])=>it1(a))}:null,typeof PORT!=='undefined'&&PORT.airFor(c)?{h:'The airport',rows:PORT.rows(c)}:null,typeof QUAY!=='undefined'&&c.hb?{h:'The harbour',rows:QUAY.rows(c)}:null,X.length?{h:'Over the border',rows:X.slice(0,8).map(([a])=>it1(a))}:null,typeof RANK==='undefined'?null:{h:'Maps',rows:RANK.mapRows(c.C)}]}}})}
/* ---------- things to press ---------- */
let mT=0,MC=[],mk='';
function cands(L){const r=RAIL.ride,fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw);if(r){const left=Math.abs(r.s1-r.s)*1000;if(r.ph==='out'&&!r.busy&&left>2700&&RAIL.in)L.push({x:WD.x+fx*1.1,z:WD.z+fz*1.1,y:WD.y,h:1.3,r:2,label:'Let the journey pass',act:()=>skip(),col:'#ffd166'});return}
 const c=RAIL.here;if(!c||!K())return;const k=c.i+W.org().join();if(k!==mk){mk=k;const F=frame(c);MC=F?machines(F):[]}for(const m of MC)if(hyp(m[0]-WD.x,m[1]-WD.z)<2.6&&Math.abs(m[2]-WD.y)<1.2)L.push({x:m[0],z:m[1],y:m[2],h:1.3,r:2.3,label:'Buy a ticket',act:()=>open(c),col:'#7cc4ff'});
 if(W.mode==='home'&&CB.PLAT&&Math.abs(WD.y-CB.PLAT.T)<1.2&&hyp(WD.x+180,WD.z-132.2)<3.4)L.push({x:-180,z:132.3,y:CB.PLAT.T,h:1.4,r:2.8,label:'Down to the station hall',act:()=>PLAY.goIn('station',{pos:[0,734,5.6,Math.PI]}),col:'#fbf7ff'})}
W.CANDS=W.CANDS||[];W.CANDS.push(cands);
async function skip(){const r=RAIL.ride;if(!r)return;WD.active=false;await RAIL.skip();WD.active=true;bar(1)}
/* ---------- on the way ---------- */
let bS='',bT=0;
function bar(f){const r=RAIL.ride;let e=$('railbar');if(!r||!K()){if(e&&bS){e.classList.remove('on');bS=''}return}if(!f&&(bT-=G.dtL||.016)>0)return;bT=.5;if(!e){e=document.createElement('div');e.id='railbar';$('app').appendChild(e)}const km=Math.abs(r.s1-r.s),s=`<b>${esc(r.to.n)}</b><span>${r.ph==='in'?'This is it. Mind the gap':km>1.5?`${km<10?km.toFixed(1):Math.round(km)} km to go, in at ${lt(r.to,r.arr)}`:'Arriving now'}</span>`;if(s!==bS){bS=s;e.innerHTML=s}e.classList.add('on')}
RAIL.listen('leave',r=>{const k=K();r.arr=RAIL.nextArr(r.q,r.j,r.t0,r.d);if(!k)return;const n=r.to;ECO.note(`${RAIL.company(r.from.C).n} to ${n.n}`,'var(--butter)');
 if(!may(n.C)&&n.C!==r.from.C){setTimeout(()=>off(r,`Rank check. ${RANK.why(n.C)}.`),2600);return}
 if(!covers(r.q.r)){const h=h01(Math.floor(CT.t),r.q.r.i,9);if(h<.72)setTimeout(()=>inspect(r),5200+h*9000);else ECO.note('You have no ticket. Nobody has noticed yet','var(--coral)')}});
RAIL.listen('arrive',r=>{const k=K();if(!k)return;const n=r.to;k.tix=(k.tix||[]).filter(t=>t.b!==n.i);k.been=k.been||{};const first=!k.been[n.i];k.been[n.i]=Math.round(CT.t);ECO.stat('trains');setTimeout(()=>ECO.note(first?`${n.n}, ${n.C.n}. You have never been here before`:n.n,'var(--mint)'),600);bar(1)});
RAIL.listen('off',()=>bar(1));
function inspect(r){if(RAIL.ride!==r||covers(r.q.r)||!K())return;const f=Math.max(20,Math.round(RAIL.fare({legs:[{r:r.q.r,from:r.from}]})*3));if(WG.on||$('ov').classList.contains('on'))return setTimeout(()=>inspect(r),2500);
 STREET.quick({t:'"Tickets, please."',s:'The inspector has a machine on a strap and all the time in the world.',no:'"I must have dropped it"',o:[[`Pay the penalty fare, ${gbp(f)}`,()=>{const e=STREET.till(f,'10000020','Quarterline penalty');if(e){ECO.note(e,'var(--coral)');walk(r);return}K().tix.push({a:r.from.i,b:r.to.i,l:[r.q.r.i],x:Math.round(CT.t+1440),n:r.to.n,f});ECO.note('The inspector writes you a ticket by hand, slowly','var(--butter)')}],['Go and stand in the toilet',()=>{if(Math.random()<.45){ECO.note('Two sharp knocks, a pause, and footsteps going away','var(--mint)');K().tix.push({a:r.from.i,b:r.to.i,l:[r.q.r.i],x:Math.round(CT.t+240),n:r.to.n,f:0})}else{ECO.note('The inspector has seen that one before','var(--coral)');walk(r)}},'It might work. It has worked for other people']],})}
/* no ticket and no money: it costs you the evening, not your life */
function walk(r){const k=K();if(!k)return;k.railfine=(k.railfine||0)+1;ECO.stat('fares');ECO.note(k.railfine>2?'They know your face now. They take your name, and it goes in a book':'They take your name and let you ride to the next stop','var(--coral)');if(k.railfine>2&&typeof COP!=='undefined'&&COP.heat)COP.heat(.6);k.tix.push({a:r.from.i,b:r.to.i,l:[r.q.r.i],x:Math.round(CT.t+600),n:r.to.n,f:0})}
/* back on the platform you came from */
/* put down on a platform, wherever that is */
async function arrive(c){if(c===ATLAS.home){if(W.mode!=='home')await W.go(c.x,c.z,{raw:1,y:2});CTY.put(-176,141,0,CB.PLAT.T);return}const S=W.T.station(c);await W.go(S.x,S.z,{raw:1,y:W.E.base(S.x,S.z,60)+3,max:14000});await plat(c)}
/* a clear bit of platform: not down the stairs, not in a bench */
async function plat(c){{const S=W.T.station(c),M=W.toMap(WD.x,WD.z);if(GLOBE.dist(M[0],M[1],S.x,S.z)>.4)await W.go(S.x,S.z,{raw:1,y:W.E.base(S.x,S.z,60)+3,max:14000})}const F=frame(c),p=F.Q.pf[0],w=(p[0]+p[1])/2,y=F.Q.y+HI+W.oy;for(let i=0;i<40&&!(Math.abs(W.hs(...F.at(34,w),y+.8)-y)<.4);i++)await new Promise(r=>setTimeout(r,200));let b=null;for(const u of[34,42,50,-34,-42,-50,26,58,-58,20]){const q=F.at(u,w);if([[0,0],[1.6,0],[-1.6,0],[0,1.1],[0,-1.1]].every(d=>Math.abs(W.hs(q[0]+d[0],q[1]+d[1],y+.8)-y-0)<.35&&!W.hit(q[0]+d[0],q[1]+d[1],.3,y+.3,y+1.6))){b=q;break}}const q=b||F.at(20,w),M=W.toMap(q[0],q[1]);await W.go(M[0],M[1],{raw:1,y:y-W.oy+.05});return!!b}
async function off(r,why){if(RAIL.ride!==r)return;WD.active=false;await RAIL.fade(1);RAIL.off();const c=r.from;if(c===ATLAS.home&&W.mode==='home'){CTY.put(-176,141,0,CB.PLAT.T)}else await plat(c);CT.t+=4;await RAIL.fade(0);WD.active=true;ECO.note(why,'var(--coral)')}
W.PRE.push(()=>{crowd();bar()});
return{K:()=>K(),plat,arrive,open,sell,tix,covers,around,frame,crowd,cands,EX,plan,off}})();
