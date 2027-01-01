/* ============ STREETS WITH SOMEBODY IN THEM ============
   Cars, vans, buses and people for wherever you happen to be on the planet. They're worked out from the streets of the squares
   round you, so every town has them: more at five o'clock than at five in the morning, more in a capital than a village, on
   the side of the road that country drives on. Everybody is a drawing, and nobody stands inside anybody else. */
(()=>{
const W=WORLD,cl=(x,a,b)=>x<a?a:x>b?b:x,hyp=Math.hypot,R=Math.random,wr=a=>Math.atan2(Math.sin(a),Math.cos(a)),MAX=340;
const CARSL=W.cars=[],PPL=W.people=[];let PM=null,tick0=0,paths=[],pathSig='',grid=new Map(),t=0,side=1,sT=0,PARK=[];
/* ---------- the streets round you ---------- */
function gather(){const S=W.shown.filter(r=>!r.L&&r.way),sig=S.map(r=>r.k).sort().join();if(sig===pathSig)return;pathSig=sig;const old=new Map(paths.map(p=>[p.id,p]));paths=[];grid=new Map();
 for(const r of S)r.way.forEach((w,i)=>{const id=r.k+':'+i;let p=old.get(id);if(!p){const s=[0];for(let q=1;q<w.p.length;q++)s.push(s[q-1]+hyp(w.p[q][0]-w.p[q-1][0],w.p[q][2]-w.p[q-1][2]));p={id,r,p:w.p,s,L:s[s.length-1],w:w.w,k:w.k,a:w.a,md:w.md||0,ed:w.ed||0,sp:w.sp,st:w.st,tr:w.tr,fast:w.fast,rail:w.k==='rail'||w.k==='el',up:w.up}}if(p.L<14||p.rail)return;paths.push(p);
  for(let q=0;q<p.p.length;q++){const k=Math.floor((p.p[q][0]+r.i*512)/24)+','+Math.floor((p.p[q][2]+r.j*512)/24);let l=grid.get(k);if(!l)grid.set(k,l=[]);l.push([p,q])}});
 const have=new Set(paths.map(p=>p.id));for(const L of[CARSL,PPL])for(let i=L.length-1;i>=0;i--)if(!have.has(L[i].path.id))L.splice(i,1)}
/* a point so far along one: x, y, z here, and the way it runs */
const at=(p,s,o)=>{let i=o&&o.i||1;const n=p.s.length-1;i=cl(i,1,n);while(i<n&&p.s[i]<s)i++;while(i>1&&p.s[i-1]>s)i--;if(o)o.i=i;const a=p.p[i-1],b=p.p[i],l=p.s[i]-p.s[i-1]||1,t=cl((s-p.s[i-1])/l,0,1),g=p.r.g.position;return[a[0]+(b[0]-a[0])*t+g.x,a[1]+(b[1]-a[1])*t+g.y,a[2]+(b[2]-a[2])*t+g.z,(b[0]-a[0])/l,(b[2]-a[2])/l]};
/* what you can turn into from the end of one */
function joins(p,end){const e=end?p.p[p.p.length-1]:p.p[0],X=e[0]+p.r.i*512,Z=e[2]+p.r.j*512,o=[],seen=new Set([p.id]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const[q,i]of grid.get((Math.floor(X/24)+a)+','+(Math.floor(Z/24)+b))||[]){if(seen.has(q.id))continue;let bd=1e9,bs=0;for(let k=Math.max(1,i-1);k<=Math.min(q.p.length-1,i+2);k++){const A=q.p[k-1],B=q.p[k],ax=A[0]+q.r.i*512,az=A[2]+q.r.j*512,dx=B[0]-A[0],dz=B[2]-A[2],l=dx*dx+dz*dz||1,t=cl(((X-ax)*dx+(Z-az)*dz)/l,0,1),d=hyp(ax+dx*t-X,az+dz*t-Z);if(d<bd&&Math.abs(A[1]+q.r.g.position.y-e[1]-p.r.g.position.y)<4.5){bd=d;bs=q.s[k-1]+(q.s[k]-q.s[k-1])*t}}if(bd<9){seen.add(q.id);o.push([q,bs])}}return o}
/* ---------- how busy ---------- */
const hour=()=>((W.t()/60)%24+24)%24;
const day=(h,K)=>{for(let i=1;i<K.length;i++)if(h<=K[i][0]){const a=K[i-1],b=K[i];return a[1]+(b[1]-a[1])*(h-a[0])/(b[0]-a[0])}return K[0][1]};
const FOOT=[[0,.10],[5,.03],[7,.4],[9,1],[11,.75],[13,1],[15,.8],[18,1],[21,.55],[24,.10]],WHEELS=[[0,.14],[5,.12],[7.5,.9],[9.5,1],[12,.75],[16,.9],[18.5,1],[21,.5],[24,.14]];
/* in the old town, which has a crowd of its own, only the edges need one from here */
const calm=()=>W.mode!=='home'?1:HOME.cityD(WD.x,WD.z)<=0?.12+.6*cl((Math.max(Math.abs(WD.x)/472,Math.abs(WD.z-16)/368)-.55)/.45,0,1):W.C&&W.city?1:1;
const busy=()=>W.city?cl(.35+Math.log10(W.city.p/2e4)*.3,.3,1.2):.12;
/* ---------- traffic ---------- */
const COMMON=['pip','pip','meridian','meridian','estate','tarn','volta','mallard','packhorse','post','cab','luton'],RICH=['tarn','volta','gt','meridian','tarn','volta','cab'],POOR=['pip','pip','mallard','packhorse','luton','moped','moped','moped','estate','mallard'];
const kindOf=()=>{const c=W.C?W.C.rich:.6,q=R();if(q<.05)return'bus';if(q<.05+.3*(1-c))return'moped';const L=R()<c-.25?RICH:R()<.75-c?POOR:COMMON;return L[Math.floor(R()*L.length)]};
const newCar=(k,o)=>VEH.make(k,0,0,0,{...o,world:1});
/* which bit of the road is theirs: a street with something down the middle or along its edges has less of it (42ba_avenue.js). A tram keeps to its rails while there are any */
const lane=c=>{const p=c.path,w=p.w,big=w>16;if(c.S.tram&&p.tr)return p.tr*side*c.dir;if(big&&p.a){const h=w/2-p.md-p.ed;return(p.md+(h>6.4?h*(c.outer?.76:.27):h>4.6?h*.42:h*.5))*side*c.dir}return(big?w*(c.outer?.36:.19):Math.min(2.6,w*.23))*side*c.dir};
function put(c){const q=at(c.path,c.s,c),o=lane(c);return[q[0]-q[4]*o,q[1],q[2]+q[3]*o,q[3]*c.dir,q[4]*c.dir]}
function spawnCar(first){const p=paths[Math.floor(R()*paths.length)];if(!p||p.k!=='road'&&p.w<9)return;const tm=p.tr&&R()<.3&&!CARSL.some(o=>o.S.tram&&hyp(o.x-WD.x,o.z-WD.z)<200&&R()<.5),c=newCar(tm?'tram':kindOf(),tm&&W.C&&W.T&&W.T.av?{paint:W.T.av.look(W.C).tram}:undefined);c.path=p;c.dir=R()<.5?1:-1;c.s=R()*p.L;c.outer=R()<.5;c.k0=.8+.35*R();const q=put(c),d=hyp(q[0]-WD.x,q[2]-WD.z);if(d>300||d<(first?14:110)||!first&&d<190&&LIFE.inView(q[0],q[2],60))return;for(const o of CARSL)if(hyp(o.x-q[0],o.z-q[2])<13)return;c.x=q[0];c.y=q[1];c.z=q[2];c.yaw=Math.atan2(-q[3],-q[4]);c.v=p.fast?26:9;CARSL.push(c)}
function drive(c,dt,lit){const p=c.path,fast=p.fast?29:p.k==='road'?19:p.w>16?13.5:8.6;let v0=fast*c.k0*(c.k==='bus'||c.k==='luton'?.85:1),end=c.dir>0?p.L-c.s:c.s;
 if(c.turn)v0=Math.min(v0,5.8);else if(end<34)v0=Math.min(v0,Math.max(5.5,end*.5));
 /* the one in front, somebody in the road, and you */const HL=VEH.L;
 const hx=-Math.sin(c.yaw),hz=-Math.cos(c.yaw),L=c.S.L/2,see=(x,z,r)=>{const dx=x-c.x,dz=z-c.z,f=dx*hx+dz*hz;if(f<0||f>46)return;const s=Math.abs(dx*hz-dz*hx);if(s<c.S.W/2+r+f*.035)v0=Math.min(v0,Math.max(0,(f-L-r-2.6)*.62))};
 for(const o of CARSL)if(o!==c){const dx=o.x-c.x,dz=o.z-c.z;if(dx*dx+dz*dz<2100){const same=Math.cos(o.yaw-c.yaw);if(same>-.35||c.turn)see(o.x,o.z,same>.8?o.S.L/2:1.1)}}
 if(HL)for(const o of HL){const dx=o.x-c.x,dz=o.z-c.z;if(dx*dx+dz*dz<2100)see(o.x,o.z,Math.cos(o.yaw-c.yaw)>.8?o.S.L/2:1.1)}
 if(Math.abs(WD.y-c.y)<3&&hyp(WD.x-c.x,WD.z-c.z)<46)see(WD.x,WD.z,.5);for(const q of PPL)if(q.road&&hyp(q.x-c.x,q.z-c.z)<30)see(q.x,q.z,.4);
 /* a tram stops where it says it does */if(c.S.tram&&p.st)for(const t of p.st){const d=(t-c.s)*c.dir,id=p.id+t;if(d<-2||d>42||c.sd===id)continue;v0=Math.min(v0,Math.max(0,(d-.4)*.5));if(d<1.4&&c.v<.8){c.wt=(c.wt===undefined?8:c.wt)-dt;v0=0;c.stuck=0;if(c.wt<=0){c.sd=id;c.wt=undefined}}}
 c.stuck=v0<.3?(c.stuck||0)+dt:0;if(c.stuck>14&&!LIFE.inView(c.x,c.z,30)||c.stuck>40){c.gone=1;return}
 const a=v0>c.v?2.6:c.v-v0>4?-8:-4;c.brk=v0<c.v-.6?1:0;c.v=a>0?Math.min(v0,c.v+a*dt):Math.max(v0,c.v+a*dt,0);c.s+=c.v*dt*c.dir;c.lit=lit;
 if(c.s>=p.L||c.s<=0){const J=joins(p,c.dir>0),opt=[];for(const[q,s]of J){if(q.w<9&&c.k!=='moped'||c.S.tram&&!q.tr)continue;for(const d of[1,-1]){const room=d>0?q.L-s:s;if(room<22)continue;const e=at(q,s),f=(e[3]*hx+e[4]*hz)*d;if(f<-.5)continue;opt.push([q,s,d,(f>.7?3:1)*(q.w>16||q.k==='road'?1.4:1)])}}
  if(!opt.length){if(W.mode==='home'&&VEH.adopt(c)){c.gone=1;return}if(LIFE.inView(c.x,c.z,25)&&hyp(c.x-WD.x,c.z-WD.z)<150){/* a dead end: round you go */c.dir=-c.dir;c.s=cl(c.s,.1,p.L-.1);c.turn=1}else{c.gone=1;return}}else{let w=opt.reduce((a,o)=>a+o[3],0)*R(),o=opt[0];for(const q of opt)if((w-=q[3])<=0){o=q;break}const e=at(o[0],o[1]),l=(hz*e[3]-hx*e[4])*o[2];c.path=o[0];c.s=cl(o[1]+o[2]*5,.1,o[0].L-.1);c.dir=o[2];c.i=0;c.turn=1;c.ind=Math.abs(l)>.5?(l>0?-1:1):0;c.outer=R()<.5}}
 /* follow the lane by looking a little way up it */
 const ah=c.turn?5.5:4+c.v*.55,sv=c.s;c.s=cl(c.s+ah*c.dir,0,c.path.L);const q=put(c);c.s=sv;const want=Math.atan2(-(q[0]-c.x),-(q[2]-c.z)),dy=wr(want-c.yaw),me=put(c),off=hyp(me[0]-c.x,me[2]-c.z);
 const mt=(c.v+.4)/(c.S.L*.75)*dt;c.steer=cl(dy*1.4,-.6,.6);c.yaw=wr(c.yaw+cl(dy*Math.min(1,dt*5),-mt,mt));c.x+=-Math.sin(c.yaw)*c.v*dt;c.z+=-Math.cos(c.yaw)*c.v*dt;if(c.turn&&Math.abs(dy)<.12&&off<1.6){c.turn=0;c.ind=0}if(off>16){c.x=me[0];c.z=me[2];c.yaw=Math.atan2(-me[3],-me[4])}
 const k=at(c.path,c.s,c);let g=W.hs(c.x,c.z,k[1]+1.2);if(g<k[1]-2)g=k[1];const f=at(c.path,cl(c.s+c.dir*3,0,c.path.L)),b=at(c.path,cl(c.s-c.dir*3,0,c.path.L));c.pit=Math.atan2(f[1]-b[1],6)*.9;c.y=k[1]+.02;c.spin=(c.spin+c.v/c.S.wr*dt)%6283}
/* ---------- parked ---------- */
function parked(){PARK=[];const h=GLOBE.h01,k=busy()*.62;for(const p of paths){if(!(p.k==='st'&&p.w>=7||p.sp))continue;const g=p.r.g.position,m=p.p[p.p.length>>1];if(hyp(m[0]+g.x-WD.x,m[2]+g.z-WD.z)>420)continue;const n=p.sp?p.sp.length/2:Math.floor((p.L-36)/6.6);for(let i=0;i<n;i++)for(const sd of p.sp?[p.sp[i*2+1]>0?1:-1]:[-1,1]){const u=Math.round(p.p[0][0])+p.r.i*9,v=Math.round(p.p[0][2])+p.r.j*9,q=h(u+i*3,v+sd*7,41);if(q>k)continue;const s=p.sp?p.sp[i*2]:18+i*6.6,a=at(p,s),po=p.sp?Math.abs(p.sp[i*2+1]):p.w/2-1.15,x=a[0]-a[4]*sd*po,z=a[2]+a[3]*sd*po;if(hyp(x-WD.x,z-WD.z)>240)continue;const id=p.id+i+sd;let c=pk.get(id);if(!c){const r=seedR(id);const L=(W.C?W.C.rich:.6)>.7&&r()<.5?RICH:COMMON;let kd=L[Math.floor(r()*L.length)];if(VEH.KIND(kd).L>5.4)kd='pip';c=VEH.make(kd,0,0,0,{r,world:1});c.id0=id;pk.set(id,c)}c.x=x;c.z=z;c.y=a[1]+.02;c.yaw=Math.atan2(-a[3],-a[4])+(sd*side>0?0:Math.PI);PARK.push(c)}}for(const f of W.BAYS||[])f(PARK,pk,k/.62);if(pk.size>900){const k2=new Set(PARK.map(c=>c.id0));for(const q of pk.keys())if(!k2.has(q))pk.delete(q)}}
const pk=new Map();
/* the stretches of street you could see somebody on */
let NEAR=[];function nearby(){NEAR=[];for(const p of paths){const g=p.r.g.position;let a=null;for(let i=0;i<p.p.length;i++){const d=hyp(p.p[i][0]+g.x-WD.x,p.p[i][2]+g.z-WD.z);if(d<150){if(a===null)a=p.s[Math.max(0,i-1)]}else if(a!==null){NEAR.push([p,a,p.s[i]]);a=null}}if(a!==null)NEAR.push([p,a,p.L])}
 /* and how many there's room for: a town's streets are full of people, a country lane has nobody on it and a car now and then */let st=0,rd=0,fs=0;for(const[p,a,b]of NEAR){if(p.fast)fs+=b-a;else if(p.k==='road')rd+=b-a;else st+=b-a}const u=st/(st+rd+120);PMAX=st*.085+rd*(.002+.05*u);CMAX=st*.03+rd*(.011+.02*u)+fs*.05}
let PMAX=0,CMAX=0;
/* you can't walk through one */
const inCar=(c,x,z,r)=>{const s=Math.sin(c.yaw),k=Math.cos(c.yaw),dx=x-c.x,dz=z-c.z;return Math.abs(dx*k-dz*s)<c.S.W/2+r&&Math.abs(dx*s+dz*k)<c.S.L/2+r};
W.HIT.push((x,z,r,a,b)=>{for(const L of[PARK,CARSL])for(const c of L)if(Math.abs(c.x-x)<4+c.S.L/2&&Math.abs(c.z-z)<4+c.S.L/2&&b>c.y&&a<c.y+c.S.H&&(L===PARK||c.v<.6)&&inCar(c,x,z,r))return true;return false});
/* ---------- people ---------- */
const walkY=(x,z,y)=>{const h=W.hs(x,z,(y||0)+.5),g=W.mode==='home'?CTY.ground(x,z):W.hAt(x,z);return h>-1e8?h:g===null?y:g};
const edge=p=>p.w/2+(p.k==='road'?1.4:1.25);
function spot(p){const q=at(p.path,p.s,p),o=(edge(p.path)+p.off)*p.sd;return[q[0]-q[4]*o,q[2]+q[3]*o,q[3]*p.dir,q[4]*p.dir]}
function spawnMan(first){const N=NEAR[Math.floor(R()*NEAR.length)];if(!N)return;const w=N[0];if(w.fast||w.k==='road'&&R()<(W.city?.7:.93))return;const p={path:w,s:N[1]+R()*(N[2]-N[1]),dir:R()<.5?1:-1,sd:R()<.5?1:-1,k:Math.floor(R()*CROWDN),f:R()<.5?-1:1,v:1+R()*.55,ph:R()*.98,vn:1,y:0,wait:0};p.off=(p.dir>0?.1:.95)+R()*.25;const q=spot(p),d=hyp(q[0]-WD.x,q[1]-WD.z);if(d>150||d<(first?7:42)||!first&&d<100&&LIFE.inView(q[0],q[1],36))return;for(const o of PPL)if(hyp(o.x-q[0],o.z-q[1])<1.5)return;const g=W.hAt(q[0],q[1]);if(g===null||blockedAt(WD.reg,q[0],q[1],g,.25))return;if(W.mode==='home')for(const o of LIFE.PP)if(hyp(o.x-q[0],o.z-q[1])<1.4)return;p.x=q[0];p.z=q[1];p.y=walkY(q[0],q[1],g);p.a=Math.atan2(q[2],q[3]);PPL.push(p)}
function step(p,dt){if(p.wait>0){p.wait-=dt;p.vn=Math.max(0,p.vn-dt*4);return}
 let v=p.v;const fx=Math.sin(p.a),fz=Math.cos(p.a);for(const o of PPL){if(o===p)continue;const dx=o.x-p.x,dz=o.z-p.z,d=dx*dx+dz*dz;if(d>4)continue;const f=dx*fx+dz*fz;if(f>0&&d<2.6&&Math.abs(dx*fz-dz*fx)<.6){v=Math.min(v,o.dir===p.dir?o.vn*o.v*.95:v*.6);const s=dx*fz-dz*fx>0?-1:1;p.off=cl(p.off+dt*.5*s*p.sd*p.dir,.05,1.5)}}
 {const dx=WD.x-p.x,dz=WD.z-p.z,f=dx*fx+dz*fz;if(f>0&&f<1.7&&Math.abs(dx*fz-dz*fx)<.6)p.off=cl(p.off+dt*1.1*(p.off<.7?-1:1),-.1,1.7),v*=.5}
 p.vn=v/p.v;p.s+=v*p.dir*dt;if(p.s<=0||p.s>=p.path.L){const J=joins(p.path,p.dir>0).filter(j=>!j[0].fast);if(!J.length||R()<.15){p.dir=-p.dir;p.s=cl(p.s,.01,p.path.L-.01)}else{const[q,s]=J[Math.floor(R()*J.length)];let best=null;for(const sd of[1,-1])for(const o of[-1,1]){const t={path:q,s:cl(s+o*(p.path.w/2+2),.1,q.L-.1),sd,off:p.off,dir:o},w=spot(t),d=hyp(w[0]-p.x,w[1]-p.z);if(!best||d<best[0])best=[d,t]}if(best[0]>16){p.dir=-p.dir;p.s=cl(p.s,.01,p.path.L-.01)}else{p.path=q;p.s=best[1].s;p.sd=best[1].sd;p.dir=best[1].dir;p.i=0;p.go=1}}}
 const q=spot(p),dx=q[0]-p.x,dz=q[1]-p.z,d=hyp(dx,dz),m=Math.min(d,(d>.6?p.v*1.15:v+.4)*dt);if(d>.6)p.s-=v*p.dir*dt;p.road=d>1.4;if(d>.001){p.x+=dx/d*m;p.z+=dz/d*m;const w=d>.4?Math.atan2(dx,dz):Math.atan2(q[2],q[3]);p.a+=wr(w-p.a)*Math.min(1,dt*6)}if(d>26)p.gone=1;p.y=walkY(p.x,p.z,p.y)}
/* nobody inside anybody */
function apart(){for(let i=0;i<PPL.length;i++)for(let j=i+1;j<PPL.length;j++){const a=PPL[i],b=PPL[j],dx=b.x-a.x,dz=b.z-a.z;if(Math.abs(dx)>.62||Math.abs(dz)>.62)continue;const d=hyp(dx,dz)||.01;if(d<.62){const k=(.62-d)/2/d;a.x-=dx*k;a.z-=dz*k;b.x+=dx*k;b.z+=dz*k}}}
function draw(dt){if(!PM){PM=LIFE.crowdMesh(MAX);W.root.add(PM)}const A=PM.at.a0.array,B=PM.at.a1.array;let n=0;for(const p of PPL.concat(W.extras||[])){if(n>=MAX)break;const i=n*4;A[i]=p.x;A[i+1]=p.y;A[i+2]=p.z;A[i+3]=p.a;B[i]=p.k+.1;B[i+1]=p.f;B[i+2]=0;B[i+3]=Math.min(99,Math.floor((p.vn||0)*60))+p.ph;n++}PM.at.a0.needsUpdate=PM.at.a1.needsUpdate=true;PM.geometry.instanceCount=n;PM.own.ttp.value=t%1000;PM.own.eyeP.value.copy(G.cam.position);PM.visible=PM.sh.visible=n>0;W.nPeople=n}
function lights(lit){if(!lit)return;const D=CGL.DL,c=G.cam.position,N=CARSL.map(o=>[hyp(o.x-c.x,o.z-c.z),o]).filter(a=>a[0]<90).sort((a,b)=>a[0]-b[0]).slice(0,4);for(const[d,o]of N){const fx=-Math.sin(o.yaw),fz=-Math.cos(o.yaw),h=o.S.L/2;D.push({p:[o.x+fx*(h+.2),.75+o.y,o.z+fz*(h+.2)],r:34,d:[fx*.985,-.12,fz*.985],cos:.8,c:[4,3.7,3],pri:3-d*.02})}}
/* ---------- every frame ---------- */
W.HK.push((dt,D)=>{t+=dt;if(G.cam.position.y-(W.gy||0)>420){if(CARSL.length||PPL.length){CARSL.length=PPL.length=0;PARK=[]}if(PM)draw(dt);show([]);return}
 const lit=D.day*(1-.32*WX.cloud)<.42||CGL.U.rainC&&CGL.U.rainC.value>.35?1:0;if((tick0-=dt)<0){tick0=.7;gather();side=W.C&&W.C.G.cars==='L'?-1:1;nearby();parked()}
 if((sT-=dt)<0){sT=.3;const h=hour(),q=G.q==='low'?.4:G.q==='med'?.7:1,c=Math.min(CMAX*(.3+.7*day(h,WHEELS)),day(h,WHEELS)*busy()*46)*q*calm(),m=Math.min(PMAX*day(h,FOOT),day(h,FOOT)*busy()*190)*q*calm()*(1-.75*(CGL.U.rainC?CGL.U.rainC.value:0));for(let i=0;i<8&&CARSL.length<c;i++)spawnCar(0);for(let i=0;i<14&&PPL.length<m;i++)spawnMan(0)}
 for(let i=CARSL.length-1;i>=0;i--){const c=CARSL[i];drive(c,dt,lit);if(c.gone||hyp(c.x-WD.x,c.z-WD.z)>330)CARSL.splice(i,1)}for(let i=PPL.length-1;i>=0;i--){const p=PPL[i];step(p,dt);if(p.gone||hyp(p.x-WD.x,p.z-WD.z)>165)PPL.splice(i,1)}apart();draw(dt);
 show([...CARSL,...PARK,...(W.wheels||[])]);lights(lit)});
/* at home the old town's own traffic is drawn in the same go (34c_traffic.js) */
function show(A){if(W.mode==='home')W.wheels0=A;else CARS.draw(A.concat(VEH.drawn()),G.cam.position,W.root)}
(W.onOrigin=W.onOrigin||[]).push((dx,dz,dy)=>{for(const L of[CARSL,PPL,PARK])for(const c of L){c.x-=dx;c.z-=dz;c.y-=dy||0}});
/* arriving somewhere: already busy */
W.populate=()=>{CARSL.length=PPL.length=0;pathSig='';gather();side=W.C&&W.C.G.cars==='L'?-1:1;nearby();parked();const h=hour(),q=G.q==='low'?.4:G.q==='med'?.7:1,c=Math.min(CMAX*(.3+.7*day(h,WHEELS)),day(h,WHEELS)*busy()*46)*q*calm(),m=Math.min(PMAX*day(h,FOOT),day(h,FOOT)*busy()*190)*q*calm();for(let i=0;i<900&&CARSL.length<c;i++)spawnCar(1);for(let i=0;i<2600&&PPL.length<m;i++)spawnMan(1);for(let i=0;i<8;i++)apart()};
W.streets={gather,at,joins,get paths(){return paths},put,step}})();
