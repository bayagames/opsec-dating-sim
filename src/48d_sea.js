/* ============ THE SEA ============
   Every ship near you, and the one you're on. The timetable (47c) says which; this puts them in the water, moves them, lets you walk aboard,
   and carries you. While you're aboard a ship under way it is where you live: you walk about on a floor that never tips, and then the whole
   thing, eye included, is put through the motion of the sea.

   Near a harbour ships go by the minute they sail. Out at sea they go by a slow clock of their own, a second for a second. */
const SEA=(()=>{
const W=WORLD,G2=GLOBE,Y=SEAS,M=SHIPS,PI=Math.PI,cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),hyp=Math.hypot,mod=Y.mod,h01=G2.h01;let T=null;
const EV={},on=(k,...a)=>{for(const f of EV[k]||[])f(...a)},K=()=>{const c=typeof S!=='undefined'&&S&&S.city;return c?(c.sea||(c.sea={tix:[],boats:[],no:0})):null};
const RNG=900,FARK=11;/* seconds either side of a sailing that a ship is still about; kilometres out that it is by then */
let LV=[],NR=[],LN=[],lT=0,ride=null,inn=null,vt=null,sc=null,tt=0;
const clock=()=>vt===null?CT.t:vt;
/* ---------- which lanes go past here ---------- */
let GR=null;const GK=60;/* kilometres to a square */
function grid(){GR=new Map();const n=Math.round(G2.R0/GK);for(const l of ATLAS.LANE)for(let i=1;i<l.P.length;i++){const a=l.P[i-1],b=l.P[i],d=hyp(b[0]-a[0],b[1]-a[1]),m=Math.max(1,Math.ceil(d/18));for(let e=0;e<=m;e++){const k=mod(Math.floor((a[0]+(b[0]-a[0])*e/m)/GK),n)*1e4+Math.floor((a[1]+(b[1]-a[1])*e/m)/GK)+5000;let s=GR.get(k);if(!s)GR.set(k,s=new Set());s.add(l)}}GR.n=n}
function lanes(X,Z,r){if(!GR)grid();const o=[],seen=new Set(),i0=Math.floor(X/GK),j0=Math.floor(Z/GK);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const s=GR.get(mod(i0+i,GR.n)*1e4+j0+j+5000);if(s)for(const l of s){if(seen.has(l))continue;seen.add(l);const w=Y.track(l),c=Y.close(w,X,Z,r);if(c)o.push({l,w,q:l.q,s:c.s,d:c.d})}}return o}
function find(){if(!W.T||!W.T.harbour||!ATLAS.LANE)return;Y.lay();const[X,Z]=W.toMap(WD.x,WD.z);NR=Y.near(X,Z,17).map(q=>({h:q.h,d:q.d,o:W.T.harbour(q.h)}));const was=LN.length;LN=G.cam.position.y>9000?[]:lanes(X,Z,30);if(!was||sc===null)sc=CT.t;lT=performance.now()}
/* ---------- where a ship is, and which way round ---------- */
const PT=(w,s,off)=>{if(s>=0&&s<=w.L)return Y.pt(w,s,off);const e=s<0?0:w.L,p=Y.pt(w,e,off);return[p[0]+p[2]*(s-e),p[1]+p[3]*(s-e),p[2],p[3]]};
const side=(l,m)=>90*sm((m-620)/1100)+(240+(l.i%7)*150)*sm((m-7000)/9000);
/* g metres from where it began, d which way along the track; back: it started with its nose to the wall */
function pose(u,w,g,d,back){const D=w.L*1000,off=side(u.l,Math.min(g,D-g))*d,s=d>0?g/1000:w.L-g/1000,e=u.P.L*.32/1000,a=PT(w,s+e*d,off),b=PT(w,s-e*d,off);let dx=G2.dX(a[0]-b[0]),dz=a[1]-b[1];const m=hyp(dx,dz)||1;dx/=m;dz/=m;if(back){const t=(1-Y.swing(g,u.P.L))*PI*(u.be?u.be.e:1),c=Math.cos(t),n=Math.sin(t);[dx,dz]=[dx*c-dz*n,dx*n+dz*c]}u.X=G2.wrap(b[0]+G2.dX(a[0]-b[0])/2);u.Z=(a[1]+b[1])/2;u.dx=dx;u.dz=dz;const h=W.toHere(u.X,u.Z);u.x=h[0];u.z=h[1];u.y=W.oy}
const inU=(u,x,z)=>{const X=x-u.x,Z=z-u.z;return[X*u.dx+Z*u.dz,-X*u.dz+Z*u.dx]},outU=(u,a,c)=>[u.x+a*u.dx-c*u.dz,u.z+a*u.dz+c*u.dx];
/* how it sits in the sea: up and down, nose, sides. Harbours are calm and big ships don't care */
const rough=()=>{const w=typeof WX!=='undefined'&&WX.wind?hyp(WX.wind[0],WX.wind[1]):.6;return cl(.35+w*.42,.4,2.4)};
function lurch(u,op,L){const k=op*rough()*cl(60/L,.16,3),a=tt*(5.2/Math.sqrt(L))+u.sd*9;u.hv=k*.34*Math.sin(a*1.3+1)*(L<24?.55:1);u.pi=k*.011*Math.sin(a*1.17)+k*.006*Math.sin(a*2.3+2);u.ro=k*.021*Math.sin(a*.83+.7)+k*.008*Math.sin(a*1.9)}
/* ---------- the ones near you ---------- */
const old=new Map();
function unit(id,l,q,j){let u=old.get(id);if(!u)u={id,l,q,j,k:l.k,P:M.plan(l.k),liv:q.co.liv,nm:Y.name(q,j),sd:h01(l.i,j,77),v:0};return u}
function live(){old.clear();for(const u of LV)old.set(u.id,u);LV=[];const t=clock();
 for(const n of NR){const o=n.o;n.h.ln.forEach((l,i)=>{const q=l.q,A=l.a===n.h,w=Y.track(l),ph=q.ph+(A?0:q.dur+q.dw),k=Math.floor((t-ph)/q.H),dep=ph+k*q.H,nx=dep+q.H,arr=nx-q.dw,b=o.berths[i],mk=(j,st)=>{const id=l.i+':'+j;if(ride&&ride.id===id)return null;const u=unit(id,l,q,j);u.w=w;u.h=n.h;u.o=o;u.be=b;u.st=st;u.d=A?1:-1;LV.push(u);return u};
   if(t-dep<RNG){const u=mk(mod(k,q.N),'out');if(u){const g=Y.run(t-dep);pose(u,w,g,A?1:-1,1);u.v=Y.spd(g);u.go=0;u.since=t-dep;u.door=0;u.op=sm((g-1500)/6000);u.dep=dep}}
   if(t>=arr-RNG){const j=mod(k+1,q.N),u=mk(j,t<arr?'in':'on');if(u){if(t<arr){const g=Y.run(arr-t),D=w.L*1000;pose(u,w,D-g,A?-1:1,0);u.v=Y.spd(g);u.door=0;u.go=1e3;u.up=0;u.op=sm((g-1500)/6000)}else{pose(u,w,0,A?1:-1,1);u.v=0;u.up=t-arr;u.go=nx-t;u.door=u.up>5&&u.go>2?1:0;u.op=0;u.dep=nx}}}})}
 /* passing */for(const n of LN){const{l,w,q,s}=n;for(let j=0;j<q.N;j++){const id=l.i+':'+j;if(ride&&ride.id===id||LV.some(u=>u.id===id))continue;const a=Y.at(q,j,sc);if(!a.d)continue;const x=a.f*w.L;if(Math.abs(x-s)>30||x<FARK||x>w.L-FARK)continue;const u=unit(id,l,q,j);u.w=w;u.st='sea';u.d=a.d;u.be=null;u.door=0;u.v=Y.VM;u.op=1;pose(u,w,(a.d>0?x:w.L-x)*1000,a.d,0);LV.push(u)}}
 others()}
/* ---------- everybody else out there: boxes going round the world, and people after fish ---------- */
const OC=new Map(),OG=22;
function cell(i,j){const k=i*4096+j;let c=OC.get(k);if(c!==undefined)return c;c=[];const X0=(i+.5)*OG,Z0=(j+.5)*OG,r=G2.rngOf('tramp'+i+','+j),deep=(x,z)=>W.E.base(G2.wrap(x),z,900);if(deep(X0,Z0)<-9){const sh=ATLAS.nearest(G2.wrap(X0),Z0),cd=sh?G2.dist(X0,Z0,sh.x,sh.z):400,n=(r()<(cd<160?.62:.2)?1:0)+(cd<60&&r()<.5?1:0);for(let e=0;e<n;e++){const fish=cd<130&&r()<.6,R=fish?.7+r()*1.6:3.5+r()*3.5,x=X0+(r()-.5)*(OG-R*2)*.8,z=Z0+(r()-.5)*(OG-R*2)*.8;let ok=1;for(let a=0;a<10&&ok;a++)if(deep(x+Math.cos(a*.628)*R,z+Math.sin(a*.628)*R)>(fish?-7:-14))ok=0;if(ok)c.push({id:'o'+k+':'+e,k:fish?'trawl':'cargo',x,z,R,w:(r()<.5?-1:1)*(fish?2.4:8.4)/(R*1000),a:r()*6.283,liv:[['#1f3f63','#b5402c'],['#2a5a46','#d8a23a'],['#7a2a26','#e6e0d0'],['#23262d','#d18a2a'],['#33506b','#e6e0d0']][Math.floor(r()*5)],s:r()})}}if(OC.size>260)OC.clear();OC.set(k,c);return c}
function others(){if(!W.E||G.cam.position.y>7000)return;const[X,Z]=W.toMap(WD.x,WD.z),i0=Math.floor(X/OG),j0=Math.floor(Z/OG);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const c of cell(i0+i,j0+j)){const id=c.id,u=old.get(id)||{id,k:c.k,P:M.plan(c.k),liv:c.liv,nm:'',sd:c.s,st:'sea',oth:1,l:null};const a=c.a+c.w*tt,x=c.x+Math.cos(a)*c.R,z=c.z+Math.sin(a)*c.R,g=Math.sign(c.w);u.X=G2.wrap(x);u.Z=z;u.dx=-Math.sin(a)*g;u.dz=Math.cos(a)*g;const h=W.toHere(u.X,z);u.x=h[0];u.z=h[1];u.y=W.oy;u.v=Math.abs(c.w)*c.R*1000;u.op=1;u.door=0;LV.push(u)}}
/* ---------- every frame ---------- */
const TX2=[0,0,0];
function aboard(){/* which one, and where in it. y is up from the water */for(const u of LV){if(typeof u.k!=='number')continue;const dx=WD.x-u.x,dz=WD.z-u.z;if(Math.abs(dx)>150||Math.abs(dz)>150)continue;const p=inU(u,WD.x,WD.z),y=WD.y-u.y;if(y<M.A0-.22||y>u.P.top+3||Math.abs(p[0])>u.P.L/2)continue;if(Math.abs(p[1])>M.hb(u.P.L,u.P.B,p[0])+.08)continue;return{u,p,y,yaw:Math.atan2(u.dx,u.dz)}}return null}
function step(dt){if(!T)T=G.T;tt+=dt;if(performance.now()-lT>1300)find();if(sc!==null)sc+=dt/60;const me=ride&&ride.busy?null:aboard();if(vt!==null)vt+=dt;
 if(ride&&!ride.busy)drive(dt);live();if(ride)LV.push(ride);
 for(const u of LV){if(u.op>.01||u.oth)lurch(u,u.op,u.P.L);else u.hv=u.pi=u.ro=0}
 if(me){const u=LV.find(u=>u.id===me.u.id);if(u){const w=outU(u,me.p[0],me.p[1]);WD.x=w[0];WD.z=w[1];const y=u.y+me.y;WD.eye+=y-WD.y;WD.y=y;const a=Math.atan2(u.dx,u.dz)-me.yaw;WD.yaw+=Math.atan2(Math.sin(a),Math.cos(a));if(WD.vx||WD.vz){const c=Math.cos(a),s=Math.sin(a),x=WD.vx;WD.vx=x*c+WD.vz*s;WD.vz=WD.vz*c-x*s}inn=u;u.me=[...me.p,me.y];if(!ride&&u.st==='out')leave(u)}else if(!ride)inn=null}else if(!ride||!ride.busy)inn=null;
 if(ride){W.ride=true;if(!inn&&!ride.busy&&(ride.miss=(ride.miss||0)+dt)>1.5)back();else if(inn)ride.miss=0}
 draw(dt);const E=EV.tick;if(E)for(const f of E)f(dt)}
/* however it happened, you aren't on your ship any more. The crew are used to it */
function back(){const r=ride;r.miss=0;const c=outU(r,r.P.gx-2.6,0);WD.x=c[0];WD.z=c[1];WD.y=r.y+M.A0;WD.eye=WD.y+1.62;WD.vx=WD.vz=WD.vy=0}
/* ---------- tickets ---------- */
const holds=u=>{const k=K();return k&&u&&u.l&&u.h?k.tix.find(x=>x.l===u.l.i&&x.h===u.h.i&&x.x>CT.t)||null:null};
/* ---------- going ---------- */
function leave(u){const tk=holds(u);if(!tk)return ashore(u);const l=u.l,q=l.q,w=u.w,d=u.d;tk.x=0;ride=Object.assign(u,{st:'ride',tk,from:u.h,to:d>0?l.b:l.a,D:w.L*1000,g:Y.run(u.since||0),t0:u.dep,Ta:u.dep+q.dur,keep:CT.rate||1,busy:0,miss:0,day:0});vt=CT.t;sc=CT.t;CT.rate=1/60;W.ride=true;on('leave',ride)}
function drive(dt){const r=ride,left=r.D-r.g;r.v=Math.min(Y.spd(r.g),Y.spd(left));if(r.g<r.D-.08)r.g=Math.min(r.D,r.g+r.v*dt);const n=r.D-r.g;r.door=0;r.op=sm((Math.min(r.g,n)-1500)/6000);r.be=null;r.be=beOf(r,r.g<r.D/2);pose(r,r.w,r.g,r.d,r.g<4e3);if(n<=.09)land()}
const beOf=(r,a)=>{const h=a?r.from:r.to;return W.T.harbour(h).berths[h.ln.indexOf(r.l)]};
function land(){const r=ride;CT.t=Math.max(CT.t,r.Ta+.6);CT.rate=r.keep;ride=null;vt=null;W.ride=false;find();const k=K();if(k){k.been=k.been||{};k.been[r.to.i]=Math.round(CT.t);k.km=(k.km||0)+Math.round(r.w.L);k.n=(k.n||0)+1}on('arrive',r)}
/* no ticket: you're on the quay, watching it go */
function ashore(u){const o=u.o,b=u.be,p=W.T.hbXZ(o,b.p.u,b.gv-6),h=W.toHere(p[0],p[1]);WD.x=h[0];WD.z=h[1];WD.y=2.65+W.oy;WD.eye=WD.y+1.62;WD.vx=WD.vz=0;inn=null;on('out',u)}
/* what you could sleep through from here */
function next(){const r=ride;if(!r||r.busy)return[];const n=r.D-r.g,o=[];if(r.g>8&&n>5200){const dy=(r.Ta-CT.t)/1440;if(r.l.k===2&&dy>1.4)o.push({k:'night',n:'Turn in for the night'});o.push({k:'land',n:r.l.k===2?'Stay below until there is land':r.l.k===1?'Sleep until it is nearly in':'Let the crossing pass'})}else if(n<=5200&&n>120||r.g<=8)o.push(r.g<=8?null:{k:'dock',n:'Wait for the gangway'});return o.filter(Boolean)}
async function skip(kd){const r=ride;if(!r||r.busy)return;const was=r.me||[r.P.gx-2.6,0,M.A0],yr=WD.yaw+Math.atan2(r.dx,r.dz),pt=WD.pit;r.busy=1;WD.active=false;await W.fade(1);let n=r.D-r.g;
 if(kd==='night'){const m=(480-W.t()%1440+1440)%1440||1440,k=m<240?m+1440:m,v=(r.D-6000)/(r.Ta-r.t0-10);r.g=Math.min(r.D-3200,r.g+v*k);CT.t+=k;r.day++}else if(kd==='land'){r.g=r.D-760;CT.t=Math.max(CT.t,r.Ta-3)}else r.g=r.D-14;
 vt=CT.t;sc=CT.t;n=r.D-r.g;pose(r,r.w,r.g,r.d,0);await W.go(r.X,r.Z,{raw:1,y:12,max:22000,yaw:0});if(ride!==r)return;pose(r,r.w,r.g,r.d,0);find();const w=outU(r,was[0],was[1]);WD.x=w[0];WD.z=w[1];WD.y=r.y+was[2];WD.eye=WD.y+1.62;WD.yaw=yr-Math.atan2(r.dx,r.dz);WD.pit=pt;WD.vx=WD.vz=WD.vy=0;W.ride=true;inn=r;r.busy=0;await W.fade(0);WD.active=true;on('woke',r,kd)}
function quit(){ride=null;inn=null;vt=null;W.ride=false;LV.length=0;NR=[];LN=[];CT.rate=1;on('quit')}
/* ---------- the eye goes with the ship ---------- */
let q1=null;const tilt0=W.tilt;
W.tilt=cam=>{if(tilt0)tilt0(cam);const u=inn;if(!u||!u.hv&&!u.ro&&!u.pi)return;if(!q1)q1=[new T.Quaternion(),new T.Quaternion(),new T.Vector3(),new T.Vector3()];const[a,b,x,p]=q1;x.set(-u.dz,0,u.dx);a.setFromAxisAngle(x,u.pi);x.set(u.dx,0,u.dz);b.setFromAxisAngle(x,u.ro);a.multiply(b);p.set(cam.position.x-u.x,cam.position.y-u.y,cam.position.z-u.z).applyQuaternion(a);cam.position.set(u.x+p.x,u.y+p.y+u.hv,u.z+p.z);cam.quaternion.premultiply(a)};
/* ---------- floors and walls ---------- */
const rampY=(b,u,v)=>{const s=(u-b.gu)*b.e;return s>-1.5&&s<1.85&&Math.abs(v-b.gv)<1.15?mix(2.645,M.A0,cl((s+1.2)/2.7,0,1)):null};
W.FL.push((x,z,cy)=>{let h=null;for(const u of LV){if(typeof u.k!=='number')continue;const dx=x-u.x,dz=z-u.z;if(Math.abs(dx)>150||Math.abs(dz)>150)continue;const p=inU(u,x,z),y=M.floor(u.P,p[0],p[1],cy-u.y);if(y!==null&&(h===null||y+u.y>h))h=y+u.y;if(u.door&&u.be){const m=W.toMap(x,z),q=W.T.hbUV(u.o,m[0],m[1]),r=rampY(u.be,q[0],q[1]);if(r!==null&&r+W.oy<=cy+.62&&(h===null||r+W.oy>h))h=r+W.oy}}return h});
W.HIT.push((x,z,r,a,b)=>{for(const u of LV){const dx=x-u.x,dz=z-u.z;if(Math.abs(dx)>150||Math.abs(dz)>150)continue;const p=inU(u,x,z),P=u.P,y=a-u.y;if(typeof u.k!=='number'){if(Math.abs(p[0])<P.L/2+r&&Math.abs(p[1])<M.hb(P.L,P.B,p[0])+r&&y<P.dk+4)return true;continue}
  const hw=M.hb(P.L,P.B,p[0]);if(u===inn){const dr=Math.abs(p[0]-P.gx)<1.3-r*.7&&y<P.dk-1;/* the way out is only there when it's there */if(dr&&Math.abs(p[1])>P.B/2-.5-r){if(!u.door||Math.sign(p[1])!==gSide(u))return true;continue}if(M.hit(P,p[0],p[1],r,y,b-u.y))return true;continue}
  if(Math.abs(p[0])<P.L/2+r&&Math.abs(p[1])<hw+r&&y<P.dk+2){/* from outside it's a wall with one hole in it, if you've paid */if(u.door&&Math.abs(p[0]-P.gx)<1.3-r*.6&&Math.sign(p[1])===gSide(u)&&y>M.A0-.6&&y<M.A0+1&&holds(u))continue;return true}
  if(u.door&&u.be&&!holds(u)){const m=W.toMap(x,z),q=W.T.hbUV(u.o,m[0],m[1]),s=(q[0]-u.be.gu)*u.be.e;if(s>-.5-r&&s<1.9&&Math.abs(q[1]-u.be.gv)<1.2+r&&y<4)return true}}return false});
/* which side of the ship the quay is: the bow is to the wall, so it depends on the side of the pier */
const gSide=u=>{if(u.gs===undefined||u.gb!==u.be){u.gb=u.be;const o=u.o,b=u.be,m=W.T.hbXZ(o,b.gu,b.gv),h=W.toHere(m[0],m[1]);u.gs=Math.sign(inU(u,h[0],h[1])[1])||1}return u.gs};
/* ---------- drawing ---------- */
const POOL=[],FARS={};let mA=null,mB=null;
function farOf(k){let f=FARS[k];if(f)return f;const[a,b]=M.far(k),mk=q=>{const o=new T.InstancedMesh(q.geo,q.mat,24);o.count=0;o.frustumCulled=false;o.matrixAutoUpdate=false;o.userData={cls:'pl'};W.root.add(o);return o},hull=mk(a),top=mk(b);hull.instanceColor=new T.InstancedBufferAttribute(new Float32Array(72).fill(1),3);top.instanceColor=new T.InstancedBufferAttribute(new Float32Array(72).fill(1),3);const sh=[a,b].map(q=>{const s=new T.InstancedMesh(q.geo,CGL.dynMat(),12);s.count=0;s.frustumCulled=false;s.matrixAutoUpdate=false;(CGL.dyn.s=CGL.dyn.s||new T.Scene()).add(s);return s});return FARS[k]={hull,top,sh,n:0,ns:0}}
function near(i){while(POOL.length<=i){const g=new T.Group();g.matrixAutoUpdate=false;g.visible=false;W.root.add(g);POOL.push({g,k:null})}return POOL[i]}
const mkM=(q,into)=>{const m=new T.Mesh(q.geo,q.mat);m.matrixAutoUpdate=false;m.userData={cls:q.cls,noAO:q.noAO,keep:1};m.renderOrder=q.ro||0;into.add(m);return m};
function dress(P,u){const c=M.shell(u.k,u.liv);if(P.c===c)return;P.c=c;P.g.clear();for(const q of c.main)mkM(q,P.g);P.d=new T.Group();P.d.matrixAutoUpdate=false;for(const q of c.door)mkM(q,P.d);P.g.add(P.d)}
/* x forward, y up, z right, and whatever the sea is doing */
function basis(m,x,y,z,dx,dz,hv,pi,ro){const cp=Math.cos(pi),sp=Math.sin(pi),cr=Math.cos(ro),sr=Math.sin(ro),F=[dx*cp,sp,dz*cp],U0=[-dx*sp,cp,-dz*sp],R0=[-dz,0,dx],U=[U0[0]*cr+R0[0]*sr,U0[1]*cr,U0[2]*cr+R0[2]*sr],R=[R0[0]*cr-U0[0]*sr,-U0[1]*sr,R0[2]*cr-U0[2]*sr];return m.set(F[0],U[0],R[0],x,F[1],U[1],R[1],y+hv,F[2],U[2],R[2],z,0,0,0,1)}
let RP=null;/* the way aboard: a ramp with rails, one per open door you can see */
function ramp(i){RP=RP||[];while(RP.length<=i){const g=new CGL.Geo();g.q('pl:x:2',[-1.1,-.255,-1.2],[1.1,-.255,-1.2],[1.1,.0,1.72],[-1.1,.0,1.72],[.75,.1,.75,.1],'#6b7177');g.q('pl:x:2',[-1.1,-.3,-1.2],[1.1,-.3,-1.2],[1.1,-.06,1.72],[-1.1,-.06,1.72],[.75,.1,.75,.1],'#33373b');for(const s of[-1,1]){for(const h of[.5,1])g.rod('pl:x:2',[s*1.1,h-.25,-1.2],[s*1.1,h,1.7],.025,'#e9b21e',{r:.4});for(const z of[-1.2,.2,1.7])g.box('pl',s*1.1-.03,-.25+(z+1.2)*.086,z-.03,s*1.1+.03,.8+(z+1.2)*.086,z+.03,'#e9b21e',{r:.4,f:'nsewt'})}const x=g.group();CGL.roots.delete(x);x.matrixAutoUpdate=false;x.traverse(o=>{o.matrixAutoUpdate=false;o.userData.keep=1});W.root.add(x);RP.push(x)}return RP[i]}
function draw(dt){if(!mA){mA=new T.Matrix4();mB=new T.Matrix4()}for(const k in FARS)FARS[k].n=FARS[k].ns=0;const c=G.cam.position,Q=[];for(const u of LV)Q.push([Math.max(0,hyp(u.x-c.x,u.y-c.y,u.z-c.z)-u.P.L*.5),u]);Q.sort((a,b)=>a[0]-b[0]);const MX=G.q==='low'?2:G.q==='medium'?3:5;let nn=0,nr=0,nf=0;
 for(const[d,u]of Q){if(d>60000)continue;basis(mA,u.x,u.y,u.z,u.dx,u.dz,u.hv||0,u.pi||0,u.ro||0);const f=farOf(u.k);if((d<(u.k==='trawl'?260:u.k===0?520:760)||u===inn)&&nn<MX){const P=near(nn++);dress(P,u);P.g.matrix.copy(mA);P.g.visible=true;P.d.visible=!u.door;P.g.updateMatrixWorld(true)}
  else if(f.n<24){mA.toArray(f.hull.instanceMatrix.array,f.n*16);mA.toArray(f.top.instanceMatrix.array,f.n*16);const h=CGL.hex(u.liv[0]);for(let i=0;i<3;i++)f.hull.instanceColor.array[f.n*3+i]=Math.pow(h[i]/255,2.2);f.n++}
  if(d<1400&&f.ns<12){const s=CGL.U.sunDir.value,o=f.ns++*16;for(const x of f.sh){const A=x.instanceMatrix.array;mA.toArray(A,o);A[o+12]-=s.x*.9;A[o+13]-=s.y*.9;A[o+14]-=s.z*.9}}
  if(u.v>.8&&d<5200&&nf<8)foam(nf++,u.x,u.y,u.z,u.dx,u.dz,u.P.L,u.P.B,cl(u.v/Y.VM,0,1)*(u.st==='out'&&u.since<150?.7:1));
  if(u.door&&u.be&&d<420&&nr<6){const g=ramp(nr++),m=W.T.hbXZ(u.o,u.be.gu,u.be.gv),h=W.toHere(m[0],m[1]),o=u.o,e=u.be.e;/* local z runs from the quay to the ship */g.matrix.set(-o.az*e*0+o.ox*-e,0,o.ax*e,h[0],0,1,0,W.oy+M.A0,o.oz*-e,0,o.az*e,h[1],0,0,0,1);g.visible=true;g.updateMatrixWorld(true)}
  if(d<500&&CGL.lit>.03&&typeof u.k==='number'){/* light coming off it */for(const x of[-u.P.L*.25,u.P.L*.12])for(const s of[-1,1]){const p=outU(u,x,s*(u.P.B/2+3));CGL.DL.push({p:[p[0],u.y+u.P.dk+4,p[1]],r:26,c:[1.5,1.3,1.0],pri:2-d*.004})}}}
 for(let i=nn;i<POOL.length;i++)POOL[i].g.visible=false;if(RP)for(let i=nr;i<RP.length;i++)RP[i].visible=false;for(let i=nf;i<FM.length;i++)FM[i].visible=false;
 for(const k in FARS){const f=FARS[k];for(const o of[f.hull,f.top]){o.count=f.n;o.visible=f.n>0;o.instanceMatrix.needsUpdate=true}f.hull.instanceColor.needsUpdate=true;for(const s of f.sh){s.count=f.ns;s.instanceMatrix.needsUpdate=true}}
 if(inn&&typeof inn.k==='number'){/* lamps on whichever deck you're on */const P=inn.P,y=WD.y-inn.y,p=inU(inn,WD.x,WD.z),low=y<P.dk-1,lo=y<P.top-1;const L=low?P.hl||[[P.gx+2.4,0,P.dk-.6],[P.gx-3.4,3.2,P.dk-.6]]:lo&&Math.abs(p[1])<P.Wi&&p[0]>P.l0&&p[0]<P.l1?[[cl(p[0],P.l0+3,P.l1-3),0,P.dk+2.7],[P.bar[0],P.bar[1]-1.4,P.dk+2.6]]:!lo&&P.tl&&CGL.lit>.03?P.tl.map(q=>[q[0],q[1],P.top+q[2],10]).sort((q,o)=>hyp(q[0]-p[0],q[1]-p[1])-hyp(o[0]-p[0],o[1]-p[1])).slice(0,3):CGL.lit>.03?[[p[0],(Math.sign(p[1])||1)*(P.Wi+1),(lo?P.dk:P.top)+3]]:[];for(const[a,c2,h,rr]of L){const w=outU(inn,a,c2);CGL.DL.push({p:[w[0],inn.y+h,w[1]],r:rr||(low||lo&&Math.abs(p[1])<P.Wi?11:13),c:[1.7,1.45,1.12],pri:11})}}
 SEA.wake&&SEA.wake(dt)}
/* ---------- white water ---------- */
/* one sheet a ship, lying on the sea: a band down each side of the hull, the bow wave spreading, and the churned road behind */
const FM=[];let fMat=null;
const FFS=k=>`uniform vec3 lt,fog;uniform float t,s,L,B,fk;varying vec2 q;varying vec3 wp;${k?'varying float al;':''}float h(vec2 p){p=mod(p,512.);return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
function foamMat(){if(fMat)return fMat;fMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{lt:{value:new T.Vector3(1,1,1)},fog:{value:new T.Vector3()},fk:{value:4e-5},t:{value:0},s:{value:1},L:{value:90},B:{value:17},bendK:CGL.U.bendK,org:{value:new T.Vector2()}},
 vertexShader:'uniform float bendK;varying vec2 q;varying vec3 wp;void main(){q=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec2 e=w.xz-cameraPosition.xz;w.y-=bendK*dot(e,e);gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:FFS()+`uniform vec2 org;
 void main(){float x=q.x,z=abs(q.y);/* x metres from the bow going back, z from the middle */
 float hw=B*.5*(x<L*.3?1.-pow(1.-x/(L*.3),2.1)*.98:x>L*.9?mix(1.,.86,clamp((x-L*.9)/(L*.1),0.,1.)):1.);vec2 g=wp.xz+org;float a=n(g*.55+t*.12),b=n(g*1.9-t*.2),c=n(g*.13);float grain=a*.55+b*.45;
 float f=0.;
 if(x<L){float d=z-hw;f=max(f,smoothstep(1.6+B*.05,0.,d)*step(-1.5,d)*(.55+.45*smoothstep(L*.35,0.,x)));}
 /* the wave off the bow, two arms of it */float arm=hw*0.+B*.18+x*.205,wd=1.3+x*.022;f=max(f,smoothstep(wd,0.,abs(z-arm))*exp(-x/(L*1.15))*.95);
 /* behind */if(x>L*.97){float u=x-L*.97,w2=B*.40+u*.032,e=smoothstep(w2,w2*.4,z);f=max(f,e*(exp(-u/(L*.5))*.95+exp(-u/(L*1.5))*.34));float ed=smoothstep(w2*.35,0.,abs(z-w2*.9));f=max(f,ed*exp(-u/(L*1.1))*.5);}
 float k=smoothstep(.34,.86,grain*.8+f*.5-.10*(1.-c))*f*s;k*=smoothstep(0.,.02*L,x)*smoothstep(1.,.8,x/(L*5.4));if(k<.012)discard;float dl=length(wp-cameraPosition),fg=1.-exp(-dl*fk);gl_FragColor=vec4(mix(lt*(.72+.28*b),fog,fg),k*.86);}`});return fMat}
function foam(i,x,y,z,dx,dz,L,B,s){while(FM.length<=i){const g=new T.PlaneGeometry(1,1,1,1),m=new T.Mesh(g,foamMat().clone());m.material.uniforms.bendK=CGL.U.bendK;m.matrixAutoUpdate=false;m.frustumCulled=false;m.userData.noAO=1;m.renderOrder=2;W.root.add(m);FM.push(m)}
 const m=FM[i],U=m.material.uniforms,len=L*5.4,hw=B*.6+len*.215;if(m.k!==L+B){m.k=L+B;const P=m.geometry.attributes.position.array,V=m.geometry.attributes.uv.array;/* bow at x=L/2 */[[L/2+2,-hw],[L/2+2,hw],[L/2-len,-hw],[L/2-len,hw]].forEach(([a,c],e)=>{P[e*3]=a;P[e*3+1]=0;P[e*3+2]=c;V[e*2]=L/2-a;V[e*2+1]=c});m.geometry.setIndex([0,2,1,2,3,1]);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.uv.needsUpdate=true;m.geometry.index.needsUpdate=true;m.material.side=T.DoubleSide}
 m.matrix.set(dx,0,-dz,x,0,1,0,y+.10,dz,0,dx,z,0,0,0,1);m.updateMatrixWorld(true);U.L.value=L;U.B.value=B;U.s.value=s;tone(U);m.visible=true}
/* white water is only as white as the light on it */
function tone(U){const D=CGL.tod(W.t()),a=D.amb||[.4,.4,.5],s=D.sun1||0,sc2=D.sc||[1,1,1],cd=typeof WX!=='undefined'?1-.6*WX.cloud:1,k=s*2.3*cl((CGL.U.sunDir.value.y||0)*1.6+.15,0,1)*cd;U.lt.value.set(a[0]*.62+sc2[0]*k*.36,a[1]*.62+sc2[1]*k*.36,a[2]*.62+sc2[2]*k*.36);U.fog.value.set(...(D.hz||[.5,.55,.6]));U.t.value=tt%600;const o=CGL.U.orgC.value;U.org.value.set(o.x%512,o.y%512)}
function hide(){LV.length=0;inn=null;for(const p of POOL)p.g.visible=false;for(const m of FM)m.visible=false;if(RP)for(const r of RP)r.visible=false;for(const k in FARS){const f=FARS[k];f.hull.visible=f.top.visible=false;f.hull.count=f.top.count=0;for(const s of f.sh)s.count=0}SEA.hush&&SEA.hush()}
W.PRE.push(dt=>{if(W.E&&W.R&&W.T&&W.T.harbour&&ATLAS.LANE&&!(typeof FLY!=='undefined'&&FLY.ride))step(dt);else if(LV.length)hide()});
W.onOrigin.push((dx,dz,dy)=>{for(const u of LV){u.x-=dx;u.z-=dz;u.y-=dy||0}});
return{quit,skip,next,holds,find,leave,inU,outU,gSide,clock,K,foam,tone,FFS,mkM,basis,lurch,rough,hide,ashore,lanes,listen:(k,f)=>(EV[k]=EV[k]||[]).push(f),get ride(){return ride},get in(){return inn},get units(){return LV},get near(){return NR},get tt(){return tt},wake:null,hush:null}})();
