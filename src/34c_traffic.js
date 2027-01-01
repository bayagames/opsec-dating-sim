/* ============ EVERYTHING WITH WHEELS ============
   A vehicle is in one of three states. 'rail': driven by somebody, along a lane, on the left, stopping for lights,
   people and the car in front. 'free': a real body with weight, grip and momentum: yours, a police car in a hurry, or
   anything you've just run into. 'park': nobody in it. One can turn into another at any moment. */
const VEH=(()=>{
const V=TOWN.V,H=TOWN.H,J=TOWN.J,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.random,S=CARS.SPEC,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const L=[],PK=[];let id=1,on=false;const ev={};/* things others want to know: hit, crash, honk */
const emit=(k,...a)=>{for(const f of ev[k]||[])f(...a)};const listen=(k,f)=>(ev[k]=ev[k]||[]).push(f);
const COMMON=['pip','pip','pip','meridian','meridian','estate','tarn','volta','volta','mallard','packhorse','post','cab'],RICH=['tarn','volta','gt','meridian','meridian','tarn','volta'],ROUGH=['pip','pip','mallard','packhorse','luton','estate','pip'];
const kindFor=(d,r)=>{const P=['villa','mansion','tech','city'].includes(d)&&r()<.6?RICH:['estate','works','dock','scrap','terrace','grid'].includes(d)&&r()<.6?ROUGH:COMMON;return P[Math.floor(r()*P.length)]};
const paintFor=(k,r)=>S[k].paint||(k==='gt'||r()<.1?CARS.LOUD:CARS.PAINTS)[Math.floor(r()*(k==='gt'||0?CARS.LOUD.length:CARS.PAINTS.length))]||CARS.PAINTS[Math.floor(r()*CARS.PAINTS.length)];
function make(k,x,z,yaw,o){const s=S[k],r=(o&&o.r)||R,c=(o&&o.paint)||paintFor(k,r);return{id:id++,k,S:s,s:0,x,z,y:0,yaw,vx:0,vz:0,w:0,v:0,st:0,steer:0,spin:0,pit:0,rol:0,dpit:0,drol:0,paint:c,col3:CARS.col3(c),plate:CARS.plate(r),hp:100,fuel:.4+r()*.6,mode:'free',ind:0,brk:0,lit:0,sir:0,...o}}
/* ---------- parked ---------- */
const PG=new Map(),pg=(x,z)=>Math.floor(x/40)+','+Math.floor(z/40);
function boxOf(c){const s=c.S,a=Math.abs(Math.sin(c.yaw)),b=Math.abs(Math.cos(c.yaw)),hx=(s.L*a+s.W*b)/2-.04,hz=(s.L*b+s.W*a)/2-.04;return[c.x-hx,c.z-hz,c.x+hx,c.z+hz,c.y,c.y+s.H,'car']}
function addBox(c){const q=boxOf(c);c.box=q;const h=CTY.R.hash;for(let i=Math.floor(q[0]/4);i<=Math.floor(q[2]/4);i++)for(let j=Math.floor(q[1]/4);j<=Math.floor(q[3]/4);j++){const k=i+','+j;(h[k]||(h[k]=[])).push(q)}}
function delBox(c){const q=c.box;if(!q)return;c.box=null;const h=CTY.R.hash;for(let i=Math.floor(q[0]/4);i<=Math.floor(q[2]/4);i++)for(let j=Math.floor(q[1]/4);j<=Math.floor(q[3]/4);j++){const a=h[i+','+j];if(a){const k=a.indexOf(q);if(k>=0)a.splice(k,1)}}}
function park(c){c.mode='park';c.vx=c.vz=c.v=c.w=0;c.brk=0;c.ind=0;if(!c.keepLit)c.lit=0;if(away()){c.mode='free';c.loose=0;if(!L.includes(c))L.push(c);c.y=gnd(c.x,c.z,c.y)||0;tilt(c);return}c.y=CTY.ground(c.x,c.z)||0;tilt(c);const k=pg(c.x,c.z);let g=PG.get(k);if(!g)PG.set(k,g=[]);g.push(c);c.pg=k;addBox(c);pkAt=null;const i=L.indexOf(c);if(i>=0)L.splice(i,1)}
function unpark(c){if(c.mode!=='park')return c;const g=PG.get(c.pg);if(g){const i=g.indexOf(c);if(i>=0)g.splice(i,1)}delBox(c);c.mode='free';if(!L.includes(c))L.push(c);pkAt=null;return c}
const remove=c=>{if(c.mode==='park')unpark(c);const i=L.indexOf(c);if(i>=0)L.splice(i,1)};
function parkAll(){const r=seedR('parked cars');r();for(const[x,z,yaw,k]of CB.PARK){const d=TOWN.at(x,z).k;let kd=k===2?'cop':k===3?'cab':kindFor(d,r);if(k===0&&S[kd].L>5.6)kd='packhorse';const fl=r()<.5?0:Math.PI;park(make(kd,x,z,yaw+fl,{r,own:k===2?'police':k===3?'cab':'city',locked:k===2?1:r()<.86}))}}
let pkAt=null,pkL=[];
function parkedNear(c){if(away())return[];if(pkAt&&Math.hypot(pkAt[0]-c.x,pkAt[1]-c.z)<14)return pkL;pkAt=[c.x,c.z];pkL=[];const n=G.q==='low'?3:G.q==='medium'?4:5,a=Math.floor(c.x/40),b=Math.floor(c.z/40);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const g=PG.get((a+i)+','+(b+j));if(g)for(const q of g)pkL.push(q)}return pkL}
/* ---------- lanes ---------- */
const jw=(j,ax)=>J[j].i<0?4.4:ax==='ns'?H[J[j].j].w/2:V[J[j].i].w/2;/* half the width of the street you're about to cross */
/* out of town the roads bend: the lane is a line of points on the left of the middle, each with the speed somebody
   sensible would do there */
const OL=new Map();
function outer(a,b){const k=a+'>'+b;let l=OL.get(k);if(l)return l;const e=LAND.E[k],w=e.r.w,ax=q=>Math.abs(q[0])>Math.abs(q[1])?'ew':'ns',P0=e.P,n=P0.length,o=w/4,d0=[P0[0][4],P0[0][5]],d1=[P0[n-1][4],P0[n-1][5]],sc=Math.min(1,Math.max(0,e.L-3)/(jw(a,ax(d0))+jw(b,ax(d1))+9.5)),s0=(jw(a,ax(d0))+4.6)*sc,s1=(jw(b,ax(d1))+4.9)*sc,P=[];let s=0,p=null;const put=(x,z)=>{if(p)s+=Math.hypot(x-p[0],z-p[1]);p=[x,z,s];P.push(p)};
 /* the points it has, and enough between them that a long straight is more than its two ends */const at=D=>{let i=1;while(i<n-1&&P0[i][3]-P0[0][3]<D)i++;const u=P0[i-1],v=P0[i],f=cl((D+P0[0][3]-u[3])/(v[3]-u[3]||1),0,1),g=q=>u[q]+(v[q]-u[q])*f;put(g(0)+g(5)*o,g(2)-g(4)*o)};const D1=e.L-s1,K=[s0];for(const q of P0){const D=q[3]-P0[0][3];if(D>s0+1&&D<D1-1)K.push(D)}K.push(D1);for(let i=0;i<K.length-1;i++){const c=Math.max(1,Math.ceil((K[i+1]-K[i])/14));for(let u=0;u<c;u++)at(K[i]+(K[i+1]-K[i])*u/c)}at(D1);const m=P.length,vb=e.r.k==='m'?17.5:w<6.4?10:12.5,A=1.9;const dir=i=>{const u=P[Math.max(0,i-1)],v=P[Math.min(m-1,i+1)],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return[(v[0]-u[0])/l,(v[1]-u[1])/l]};
 for(let i=0;i<m;i++){const u=dir(Math.max(0,i-2)),v=dir(Math.min(m-1,i+2)),ds=P[Math.min(m-1,i+2)][2]-P[Math.max(0,i-2)][2]||1,c=Math.abs(Math.asin(cl(u[0]*v[1]-u[1]*v[0],-1,1)))/ds;P[i][3]=Math.min(vb,Math.sqrt(2.7/Math.max(c,.004)))}for(let i=m-2;i>=0;i--)P[i][3]=Math.min(P[i][3],Math.sqrt(P[i+1][3]**2+2*A*(P[i+1][2]-P[i][2])));
 const f=dir(0),g=dir(m-1);l={a,b,o:1,ax:ax(g),dx:g[0],dz:g[1],ex:f[0],ez:f[1],x0:P[0][0],z0:P[0][1],x1:P[m-1][0],z1:P[m-1][1],L:s,v:vb,P,i:0};OL.set(k,l);return l}
/* a spot on a lane: x, z, which way it's going, and the speed for it */
function spot(l,s){if(!l.P)return[l.x0+l.dx*s,l.z0+l.dz*s,l.dx,l.dz,l.v];const P=l.P;let i=cl(l.i,1,P.length-1);while(i<P.length-1&&P[i][2]<s)i++;while(i>1&&P[i-1][2]>s)i--;l.i=i;const a=P[i-1],b=P[i],d=b[2]-a[2]||1,f=cl((s-a[2])/d,0,1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,(b[0]-a[0])/d,(b[1]-a[1])/d,a[3]+(b[3]-a[3])*f]}
function lane(a,b,turn){const A=J[a],B=J[b];if(LAND.E[a+'>'+b])return outer(a,b);const ns=A.i===B.i,s=ns?V[A.i]:H[A.j],dx=Math.sign(B.x-A.x),dz=Math.sign(B.z-A.z),sg=ns?dz:-dx;const mid=(A.x+B.x)/2,mz=(A.z+B.z)/2,k=TOWN.at(mid,mz).k,bay=s.w<=12&&!(s.br&&mz>-25&&mz<65)&&k!=='edge';let o;if(s.ln===2)o=turn==='r'?s.w/8:s.w*3/8;else o=bay&&sg>0?(s.w/2-2.1)/2+.02:s.w/4;o*=sg;
 const ax=ns?'ns':'ew',s0=jw(a,ax)+4.6,s1=jw(b,ax)+4.9;return{a,b,ax,dx,dz,ex:dx,ez:dz,x0:ns?A.x+o:A.x+dx*s0,z0:ns?A.z+dz*s0:A.z+o,x1:ns?B.x+o:B.x-dx*s1,z1:ns?B.z-dz*s1:B.z+o,L:Math.abs(ns?B.z-A.z:B.x-A.x)-s0-s1,v:s.ln===2?14.5:s.w>=12?12.5:10.5}}
const left=(dx,dz)=>[dz,-dx];
function turnOf(l,c){if(c===l.a)return'u';const n=lane(l.b,c),[lx,lz]=left(l.dx,l.dz),f=n.ex*l.dx+n.ez*l.dz,s=n.ex*lx+n.ez*lz;return f>.8||Math.abs(s)<.3?'s':s>0?'l':'r'}
function choose(l,goal){const e=J[l.b].e.filter(c=>c!==l.a);if(!e.length)return l.a;if(goal!==undefined&&goal!==l.b){const r=TOWN.route(l.b,goal,(u,w)=>u===l.b&&w===l.a);if(r.length>1)return r[1]}const w=e.map(c=>{const t=turnOf(l,c),s=J[c],edge=s.i===0||s.i===7||s.j===0||s.j===7;return(t==='s'?3:1)*(s.o?.55:edge?.7:1)});let q=R()*w.reduce((a,b)=>a+b,0),i=0;while(i<e.length-1&&(q-=w[i])>0)i++;return e[i]}
/* the bend through a junction */
function bend(a,b){const x0=a.x1,z0=a.z1,x3=b.x0,z3=b.z0,d=Math.hypot(x3-x0,z3-z0)*.42,x1=x0+a.dx*d,z1=z0+a.dz*d,x2=x3-b.ex*d,z2=z3-b.ez*d,P=[];let len=0;for(let i=0;i<=12;i++){const t=i/12,u=1-t,x=u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,z=u*u*u*z0+3*u*u*t*z1+3*u*t*t*z2+t*t*t*z3;if(i)len+=Math.hypot(x-P[i-1][0],z-P[i-1][1]);P.push([x,z,len])}return{P,L:len}}
function plan(c){const l=c.ln,n=choose(l,c.goal);c.turn=turnOf(l,n);const nx=J[n],tt=J[n].e.filter(q=>q!==l.b);c.nl=lane(l.b,n,tt.length?undefined:undefined);c.bd=bend(l,c.nl)}
function rail(c,a,b,s){c.mode='rail';c.ln=lane(a,b);c.s=s||0;c.on='lane';plan(c);if(c.turn==='r'&&!c.ln.o&&(c.ln.ax==='ns'?V[J[a].i]:H[J[a].j]).ln===2){c.ln=lane(a,b,'r');c.bd=bend(c.ln,c.nl)}place(c);if(!L.includes(c))L.push(c);return c}
function place(c){if(c.on==='lane'){const q=spot(c.ln,c.s);c.x=q[0];c.z=q[1];c.lv=q[4];c.ty=Math.atan2(-q[2],-q[3])}else{const P=c.bd.P;let i=1;while(i<P.length-1&&P[i][2]<c.s)i++;const a=P[i-1],b=P[i],f=(c.s-a[2])/(b[2]-a[2]||1);c.x=a[0]+(b[0]-a[0])*f;c.z=a[1]+(b[1]-a[1])*f;c.ty=Math.atan2(-(b[0]-a[0]),-(b[1]-a[1]))}}
/* ---------- somebody driving ---------- */
function drive(c,dt){const sp=c.s0||(c.s0=.82+R()*.3),hx=-Math.sin(c.yaw),hz=-Math.cos(c.yaw);let v0=(c.on==='lane'?c.lv||c.ln.v:c.turn==='s'?10:c.turn==='l'?5.2:6)*sp*(c.sir?1.45:1);if(!c.sir&&typeof COUNTY!=='undefined')v0=COUNTY.lim(c.x,c.z,v0);const LN=c.S.L,D=c.on==='lane'?c.ln.L-c.s:0;
 // slow down before a bend
 if(c.on==='lane'&&c.turn!=='s')v0=Math.min(v0,Math.sqrt(25+2*2.6*Math.max(0,D)));
 let gap=1e9,vl=0,why=0;const look=8+c.v*2.6;
 // the light
 if(c.on==='lane'&&!c.sir){const d=D-LN/2+.2,p=LIFE.phase(c.ln.b,c.ln.ax);const j=J[c.ln.b];if(j.e.length>2&&d>-1.2){if(p==='r'||p==='a'&&d>c.v*c.v/7.5){gap=Math.max(.05,d);why=1}
   else if(c.turn==='r'&&d<16){for(const o of L)if(o!==c&&o.mode==='rail'&&o.on==='lane'&&o.ln.b===c.ln.b&&o.ln.dx*c.ln.dx+o.ln.dz*c.ln.dz<-.7&&o.turn!=='r'){const od=o.ln.L-o.s;if(od<24&&(o.v>1.5||p==='f'&&o.id<c.id)){gap=Math.min(gap,Math.max(.05,d+1.6));why=2;break}}else if(o!==c&&o.on==='bend'&&o.ln&&o.ln.b===c.ln.b&&o.ln.dx*c.ln.dx+o.ln.dz*c.ln.dz<-.7&&o.turn!=='r'){gap=Math.min(gap,Math.max(.05,d+1.6));why=2;break}
    c.gw=why===2?(c.gw||0)+dt:0;if(c.gw>7){gap=1e9;why=0}}
   if(p==='f'&&d<10&&!why){for(const o of L)if(o!==c&&o.mode==='rail'&&o.on==='bend'&&o.ln.b===c.ln.b&&o.ln.ax!==c.ln.ax){gap=Math.max(.05,d);why=1;break}}}}
 // whoever is in front
 const see=(x,z,hL,hW,ov,o)=>{const dx=x-c.x,dz=z-c.z,f=dx*hx+dz*hz;if(f<=0||f>look+LN)return;const l=dx*hz-dz*hx;if(Math.abs(l)>c.S.W/2+hW+.22)return;const g=f-LN/2-hL;if(g<gap){gap=Math.max(.02,g);vl=ov;why=o||3}};
 for(const o of L){if(o===c)continue;const q=Math.abs(o.x-c.x)+Math.abs(o.z-c.z);if(q>look+16)continue;const al=Math.cos(o.yaw-c.yaw);if(al<-.6&&o.mode==='rail')continue;const cr=Math.abs(al)<.5;if(cr&&o.mode==='rail'&&o.on==='bend'&&c.on==='bend'&&o.id>c.id&&(c.jw||0)<4)continue;see(o.x,o.z,cr?o.S.W/2:o.S.L/2,cr?o.S.L/2:o.S.W/2,Math.max(0,o.v*al),cr?5:3)}
 if(WORLD.mode==='home')for(const o of WORLD.cars){if(Math.abs(o.x-c.x)+Math.abs(o.z-c.z)>look+16)continue;const al=Math.cos(o.yaw-c.yaw);if(al<-.6)continue;const cr=Math.abs(al)<.5;see(o.x,o.z,cr?o.S.W/2:o.S.L/2,cr?o.S.L/2:o.S.W/2,Math.max(0,o.v*al),3)}
 for(const p of LIFE.PP){if(Math.abs(p.x-c.x)+Math.abs(p.z-c.z)>look+6)continue;if((CTY.ground(p.x,p.z)||0)<.05||TOWN.out(p.x,p.z)&&LAND.onRoad(p.x,p.z))see(p.x,p.z,.7,.45,0,4)}
 if(!DRIVING()&&Math.abs(WD.y-c.y)<2)see(WD.x,WD.z,.7,.5,0,6);
 if(c.sir&&why&&why!==6)gap=Math.max(gap,6);
 const a0=Math.min(3,c.S.acc*.55),b=3.2,s0=1.6,dv=c.v-vl,ss=s0+Math.max(0,c.v*.95+c.v*dv/(2*Math.sqrt(a0*b)));let a=a0*(1-Math.pow(c.v/v0,4)-(gap<1e8?Math.pow(ss/gap,2):0));a=cl(a,-9,a0);
 if(why>=5&&c.v<.4){c.jw=(c.jw||0)+dt;if(c.jw>2.2&&(why===6||R()<.004)&&!(c.hk>0)){c.hk=3+R()*4;emit('honk',c)}}else c.jw=Math.max(0,(c.jw||0)-dt);if(c.hk>0)c.hk-=dt;
 c.brk=a<-.7||c.v<.2&&why?1:0;c.v=Math.max(0,c.v+a*dt);c.dpit=cl(-a*.006,-.03,.03);
 c.ind=c.on==='lane'&&D<38||c.on==='bend'?c.turn==='l'?-1:c.turn==='r'?1:0:0;
 c.s+=c.v*dt;if(c.on==='lane'){if(c.s>=c.ln.L){c.s-=c.ln.L;c.on='bend'}}else if(c.s>=c.bd.L){c.s-=c.bd.L;c.on='lane';c.ln=c.nl;if(c.goal===c.ln.b&&c.onGoal)c.onGoal(c);plan(c);if(c.turn==='r'&&!c.ln.o){const st=c.ln.ax==='ns'?V[J[c.ln.a].i]:H[J[c.ln.a].j];if(st.ln===2)c.sh=1}}
 place(c);const dy=wrap(c.ty-c.yaw);c.yaw+=dy*Math.min(1,dt*9);c.steer=c.st=cl(dy*2.2,-.5,.5);c.vx=hx*c.v;c.vz=hz*c.v}
/* ---------- a body with weight ---------- */
const solid=(q,y)=>q[5]>y+.32&&q[4]<y+1.1;
/* ---------- the ground, anywhere ----------
   In the old town it's the town's; past the last street it's the land's, with whatever bridge is under you; and in another
   country the town isn't in these coordinates at all (43_world.js), so nothing here may ask it. */
const away=()=>WORLD.mode==='world',outT=(x,z)=>away()||TOWN.out(x,z);
function gnd(x,z,y){const ab=away();let g=ab?WORLD.hAt(x,z):CTY.ground(x,z);if((ab||TOWN.out(x,z))&&WORLD.hs){const d=WORLD.hs(x,z,(y===undefined?g||0:y)+1.2);if(d>-1e8&&(g===null||d>g))g=d}return g}
const firm=c=>{if(WORLD.paved&&WORLD.paved(c.x,c.z,c.y))return true;if(away())return false;const q=LAND.road(c.x,c.z);return!!(q&&q[0]<q[2].w/2+.6||COUNTRY.isPaved(c.x,c.z)||CTY.ground(c.x,c.z)>LAND.soil(c.x,c.z)+.05)};
const lean=(x,z,y)=>{if(!away())return LAND.slope(x,z);const g=(a,b)=>{const h=gnd(a,b,y);return h===null?y:h};return[(g(x+.8,z)-g(x-.8,z))/1.6,(g(x,z+.8)-g(x,z-.8))/1.6]};
/* th 0..1, br 0..1 (reverse once you've stopped), st -1..1 (left is +), hb handbrake */
function step(c,u,dt){const s=c.S,mn=c===VEH.me&&typeof RISE!=='undefined',pq=mn&&RISE.has('quick'),pA=pq?1.18:1,pT=pq?1.08:1,pG=mn&&RISE.has('grip')?1.12:1,out=outT(c.x,c.z);if(out){tilt(c);/* loose ground: less grip, more drag */c.soft=firm(c)?0:s.dirt?.25:1}else{c.gp=c.gr=0;c.soft=0}if(c.air){fly(c,dt);return}const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;const wet=1-.22*(CGL.U.wetC?CGL.U.wetC.value:0);for(let q=0;q<n;q++){const sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),fx=-sn,fz=-cs,rx=cs,rz=-sn;let f=c.vx*fx+c.vz*fz,l=c.vx*rx+c.vz*rz;const sp=Math.abs(f),dead=c.hp<=0;
  let a=0;if(!dead){if(u.th>0)a=f<-.5?10*u.th:s.acc*pA*u.th*Math.max(0,1-Math.pow(sp/(s.top*pT),2.1))*(f<4?1.12:1);if(u.br>0)a-=f>.6?11.5*s.grip*u.br*wet:u.br*Math.max(0,1-sp/9)*s.acc*.75}
  if(out){a-=9.81*Math.sin(c.gp||0)*(sp<.4&&!u.th?0:1);if(c.soft)a-=Math.sign(f)*Math.min(sp/h,(.7+sp*.13)*c.soft)}
  a-=Math.sign(f)*Math.min(sp/h,.32+f*f*.00042*6+(u.th||u.br?0:.9)+(dead?4:0));if(u.hb)a-=Math.sign(f)*Math.min(sp/h,6.2*wet);
  f+=a*h;const G0=(u.hb?4.6:13.5*(u.br>.6&&sp>9?.86:1))*s.grip*pG*wet*(1-.34*c.soft),mx=(s.moped?.6:.58)/(1+sp*sp*.0042)+.045;const tgt=cl(u.st,-1,1)*mx;c.steer+=(tgt-c.steer)*(1-Math.exp(-h*(Math.abs(tgt)<Math.abs(c.steer)?11:7)));
  let yr=f*Math.tan(c.steer)/(s.ax?s.ax[s.ax.length-1]-s.ax[0]:2.6);const lim=G0/Math.max(3,sp)*1.02;if(!u.hb)yr=cl(yr,-lim,lim);else yr*=1.5;c.w+=(yr-c.w)*(1-Math.exp(-h*(u.hb?4:9)));
  // sideways: the tyres pull it back into line, as hard as they can and no harder
  const want=-l,maxd=G0*h;l+=cl(want,-maxd,maxd);c.slip=Math.abs(want)>maxd*1.2&&sp>4?Math.min(1,Math.abs(want)/5):Math.max(0,(c.slip||0)-h*3);
  c.vx=fx*f+rx*l;c.vz=fz*f+rz*l;c.yaw+=c.w*h;c.x+=c.vx*h;c.z+=c.vz*h;c.v=f;c.lat=l;c.acc=a;bump(c)}
 // body roll and squat
 const rl=cl(-c.w*c.v*.0052*(s.moped?-7:1),-.5,.5),pt=cl(-(c.acc||0)*.0052,-.06,.07);c.rv=(c.rv||0)+((rl-c.rol)*90-(c.rv||0)*11)*dt;c.rol+=c.rv*dt;c.pv=(c.pv||0)+((pt-c.pit)*90-(c.pv||0)*10)*dt;c.pit+=c.pv*dt;c.rol=cl(c.rol,-.5,.5);c.pit=cl(c.pit,-.12,.12);
 const g=gnd(c.x,c.z,c.y);const ty=g===null?c.y:g;const oy=c.y;
 // over the brow of a hill faster than it falls away, you leave the ground
 if(out&&Math.abs(c.v)>9){const ey=oy+(c.vy||0)*dt-6*dt*dt;if(ey>ty+.10&&(c.vy||0)>-.5){c.air=1;c.at=0;c.y=ey;return}}
 c.y+=(ty-c.y)*Math.min(1,dt*(out?26:13));c.vy=out?cl((c.y-oy)/(dt||.016),-14,14)*.5+(c.vy||0)*.5:0;if(Math.abs(ty-oy)>.08&&Math.abs(c.v)>3){c.pv+=.012*Math.min(20,Math.abs(c.v))}
 c.spin=(c.spin+c.v/s.wr*dt)%6283;c.brk=u.br>0&&c.v>.3||u.hb?1:0;c.st=c.steer}
/* in the air: no grip, no engine, just weight. Coming down hurts according to how fast the ground arrives */
function fly(c,dt){c.at+=dt;c.vy-=12.5*dt;c.y+=c.vy*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.yaw+=c.w*dt*.6;c.w*=1-dt*.4;c.gp+=(-.03-c.gp)*dt*.7;c.spin=(c.spin+c.v/c.S.wr*dt)%6283;const bk=c.air;c.air=0;bump(c);c.air=bk;const g=gnd(c.x,c.z,c.y);if(g===null){if(c.y<WORLD.oy-1){c.air=0;c.hp=0;c.vx=c.vz=c.v=0}return}if(c.y<=g){const sl=lean(c.x,c.z,c.y),gv=sl[0]*c.vx+sl[1]*c.vz,hit=gv-c.vy;c.y=g;c.air=0;c.vy=0;c.pv=(c.pv||0)+Math.min(1.2,hit*.09);if(hit>6)smash(c,(hit-5)*1.1,c.x,c.z,null);emit('land',c,c.at,hit);c.at=0}}
/* which way the ground leans under it */
function tilt(c){if(!outT(c.x,c.z)){c.gp=c.gr=0;return}const s=c.S,sn=Math.sin(c.yaw),cs=Math.cos(c.yaw),l=s.L*.36,w=s.W*.42,g=(x,z)=>{const y=gnd(x,z,c.y);return y===null?c.y:y},f=g(c.x-sn*l,c.z-cs*l),b=g(c.x+sn*l,c.z+cs*l),r=g(c.x+cs*w,c.z-sn*w),q=g(c.x-cs*w,c.z+sn*w);const p=Math.atan2(f-b,2*l),o=Math.atan2(r-q,2*w),k=c.mode==='park'||c.gp===undefined?1:.35;c.gp=(c.gp||0)+(p-(c.gp||0))*k;c.gr=(c.gr||0)+(o-(c.gr||0))*k}
/* circles down the middle of the car against boxes, the river, and each other */
const circ=c=>{const r=c.S.W/2*.97,m=c.S.L/2-r,n=Math.max(2,Math.ceil(m*2/(r*1.7))+1),fx=-Math.sin(c.yaw),fz=-Math.cos(c.yaw),o=[];for(let i=0;i<n;i++){const k=m*(1-2*i/(n-1));o.push([c.x+fx*k,c.z+fz*k,k])}o.r=r;return o};
function kick(c,nx,nz,px,pz,e,soft){const rx=px-c.x,rz=pz-c.z,vx=c.vx+c.w*rz,vz=c.vz-c.w*rx,vn=vx*nx+vz*nz;if(vn>=0)return 0;const I=c.S.L*c.S.L*.16,rn=rz*nx-rx*nz,j=-(1+e)*vn/(1+rn*rn/I);c.vx+=nx*j;c.vz+=nz*j;c.w=cl(c.w+rn*j/I*.8,-3.2,3.2);
 // scraping along it slows you too
 const tx=-nz,tz=nx,vt=c.vx*tx+c.vz*tz,f=Math.min(Math.abs(vt),-vn*.35);c.vx-=tx*Math.sign(vt)*f;c.vz-=tz*Math.sign(vt)*f;return-vn}
function bump(c){const C=circ(c),r=C.r,h=CTY.R.hash,ab=away(),op=ab||outT(c.x,c.z);for(const p of C){let x=p[0],z=p[1];if(!ab)for(let i=Math.floor((x-r)/4);i<=Math.floor((x+r)/4);i++)for(let j=Math.floor((z-r)/4);j<=Math.floor((z+r)/4);j++){const A=h[i+','+j];if(!A)continue;for(let k=A.length-1;k>=0;k--){const q=A[k];if(!solid(q,c.y))continue;if(x+r<q[0]||x-r>q[2]||z+r<q[1]||z-r>q[3])continue;const cx=cl(x,q[0],q[2]),cz=cl(z,q[1],q[3]);let nx=x-cx,nz=z-cz,d=Math.hypot(nx,nz);if(d>=r)continue;
    if(q[6]==='car'){const o=pkL.find(e=>e.box===q)||[...PG.values()].flat().find(e=>e.box===q);if(o){unpark(o);o.loose=6;pair(c,o)}continue}
    if(d<1e-4){const a=x-q[0],b=q[2]-x,e=z-q[1],f=q[3]-z,m=Math.min(a,b,e,f);nx=m===a?-1:m===b?1:0;nz=m===e?-1:m===f?1:0;d=-m}else{nx/=d;nz/=d}
    const v=kick(c,nx,nz,cx,cz,.18),o=r-d+.002;c.x+=nx*o;c.z+=nz*o;x+=nx*o;z+=nz*o;if(v>1.4)smash(c,v,cx,cz,null)}}
   /* past the old town the walls and trees are the land's own (43_world.js). It only says yes or no, so feel for the way out */
   if(op&&WORLD.hit(x,z,r*.92,c.y+.45,c.y+1.3)){let nx=0,nz=0;for(let a=0;a<12;a++){const u=Math.cos(a*.5236),w=Math.sin(a*.5236);if(!WORLD.hit(x+u*.55,z+w*.55,r*.92,c.y+.45,c.y+1.3)){nx+=u;nz+=w}}const d=Math.hypot(nx,nz);if(d<.01){nx=-Math.sign(c.vx||.01);nz=0}else{nx/=d;nz/=d}const v=kick(c,nx,nz,x-nx*r,z-nz*r,.18);c.x+=nx*.09;c.z+=nz*.09;x+=nx*.09;z+=nz*.09;if(v>1.4)smash(c,v,x-nx*r,z-nz*r,null)}
   if(gnd(x,z,c.y)===null){// the parapet, or the edge of the city
    let nx=0,nz=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(gnd(x+a*2.2,z+b*2.2,c.y)!==null){nx=a;nz=b;break}const v=kick(c,nx,nz,x,z,.2);c.x+=nx*.12;c.z+=nz*.12;if(v>1.4)smash(c,v,x,z,null)}}}
function smash(c,v,x,z,o){c.hp-=(c===VEH.me&&typeof RISE!=='undefined'&&RISE.has('bumper')?.45:1)*Math.max(0,v-2.2)*(c.S.van||c.S.bus?1.6:2.6);c.hitT=.35;emit('crash',c,v,x,z,o)}
function pair(a,b){const A=circ(a),B=circ(b),rr=A.r+B.r;let best=null;for(const p of A)for(const q of B){const dx=q[0]-p[0],dz=q[1]-p[1],d=Math.hypot(dx,dz);if(d<rr&&(!best||d<best[0]))best=[d,dx,dz,p,q]}if(!best)return false;const d=best[0]||.01,nx=best[1]/d,nz=best[2]/d,ma=a.S.ma||1,mb=b.S.ma||1,o=rr-d;const px=best[3][0]+nx*A.r,pz=best[3][1]+nz*A.r;
 const wake=c=>{if(c.mode==='rail'){c.mode='free';c.loose=c.loose||4;c.was=1;c.steer=0;c.ind=2}else if(c.mode==='park'){unpark(c);c.loose=5}};
 const rv=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz;if(rv<-1.1||b.mode!=='rail'){wake(b);if(a.mode==='rail'&&rv<-1.1)wake(a)}
 const ta=a.mode==='free'?mb/(ma+mb):0,tb=b.mode==='free'?1-ta:0;if(a.mode==='free'){a.x-=nx*o*(tb?ta:1);a.z-=nz*o*(tb?ta:1)}if(b.mode==='free'){b.x+=nx*o*tb;b.z+=nz*o*tb}
 if(rv<0){const j=-(1.22)*rv/(1/ma+1/mb);if(a.mode==='free'){a.vx-=nx*j/ma;a.vz-=nz*j/ma;a.w=cl(a.w+((px-a.x)*nz-(pz-a.z)*nx)*j/ma*.10,-3,3)}if(b.mode==='free'){b.vx+=nx*j/mb;b.vz+=nz*j/mb;b.w=cl(b.w-((px-b.x)*nz-(pz-b.z)*nx)*j/mb*.10,-3,3)}if(-rv>1.4){smash(a,-rv*mb/(ma+mb)*1.3,px,pz,b);smash(b,-rv*ma/(ma+mb)*1.3,px,pz,a)}}return true}
/* ---------- the streets fill up ---------- */
let sT=0;const FULL={edge:.6};
function want(){const h=CT.h,k=h<5?.16:h<7?.16+.42*(h-5)/2:h<9.5?1:h<16?.72:h<19?1:h<22?.6:.6-.4*(h-22)/2;return Math.round((G.q==='low'?20:G.q==='medium'?34:46)*k*(TOWN.out(G.cam.position.x,G.cam.position.z)?.5:1))}
/* a junction to start from: one of the ones round here, when you're out in the country */
let nJ=[],nA=null;function pick(c){if(!TOWN.out(c.x,c.z)&&Math.max(Math.abs(c.x)-300,Math.abs(c.z)-200)<0)return Math.floor(R()*J.length);if(!nA||Math.hypot(nA[0]-c.x,nA[1]-c.z)>60){nA=[c.x,c.z];nJ=[];J.forEach((j,i)=>{if(j.g)return;for(const w of j.e){const e=LAND.E[i+'>'+w];if(e?e.P.some((p,k)=>k%6===0&&Math.hypot(p[0]-c.x,p[2]-c.z)<230):Math.hypot((j.x+J[w].x)/2-c.x,(j.z+J[w].z)/2-c.z)<230){nJ.push(i);break}}})}return nJ.length&&R()<.9?nJ[Math.floor(R()*nJ.length)]:Math.floor(R()*J.length)}
function spawn(first){const c=G.cam.position;for(let q=0;q<(first?want()*3:4);q++){if(L.filter(o=>o.mode==='rail').length>=want())return;const a=pick(c),e=J[a].e;if(!e.length)continue;const b=e[Math.floor(R()*e.length)],l=lane(a,b),s=R()*l.L,q9=spot(l,s),x=q9[0],z=q9[1],d=Math.hypot(x-c.x,z-c.z);if(d>250||d<(first?14:70)||!first&&d<190&&LIFE.inView(x,z,60))continue;if(L.some(o=>Math.hypot(o.x-x,o.z-z)<13))continue;const D=TOWN.at(x,z).k,r=R();let k=r<.03?'cop':r<.075&&l.v>12?'bus':r<.12?'cab':r<.17?'luton':kindFor(D,R);if(k==='luton'&&l.v<11)k='post';const o=make(k,x,z,0,{own:k==='cop'?'police':'npc',driver:1});rail(o,a,b,s);o.yaw=o.ty;o.v=l.v*.6}}
/* ---------- each frame ---------- */
const DRIVING=()=>VEH.me;
const FREE={th:0,br:0,st:0,hb:0};
function tick(dt,D){if(!on||away())return;const c=G.cam.position;if((sT-=dt)<0){sT=.5;spawn(false)}const lit=D.day*(1-.32*WX.cloud)<.42||CGL.U.rainC&&CGL.U.rainC.value>.35?1:0;
 for(let i=L.length-1;i>=0;i--){const o=L[i];if(o!==VEH.me&&!o.keep&&Math.hypot(o.x-c.x,o.z-c.z)>(o.mode==='rail'?265:330)){L.splice(i,1);continue}
  if(o.mode==='rail'){if(o.think&&o.think(o,dt)===true)continue;drive(o,dt);{const g=CTY.ground(o.x,o.z);if(g!==null)o.y+=(g-o.y)*Math.min(1,dt*(o.ln.o?24:12))}tilt(o);o.lit=lit?1:0;o.pit+=(o.dpit-o.pit)*Math.min(1,dt*5);o.rol+=(cl(-(o.st||0)*o.v*.006,-.04,.04)-o.rol)*Math.min(1,dt*4);o.spin=(o.spin+o.v/o.S.wr*dt)%6283}
  else if(o!==VEH.me){const u=o.ai?o.ai(o,dt):FREE;step(o,u||FREE,dt);if(!o.ai){o.lit=lit&&o.driver?1:0;
    if(o.loose>0&&Math.hypot(o.vx,o.vz)<.25){o.loose-=dt;if(o.loose<=0){if(!o.driver){park(o);continue}else if(!back(o)){o.loose=2}}}}}}
 // bodies against bodies
 for(let i=0;i<L.length;i++){const a=L[i];if(a.mode!=='free')continue;if(a.hitT>0)a.hitT-=dt;for(let j=0;j<L.length;j++){const b=L[j];if(b===a||b.mode==='free'&&j<i)continue;const r=(a.S.L+b.S.L)/2+.4;if(Math.abs(a.x-b.x)<r&&Math.abs(a.z-b.z)<r)pair(a,b)}
  // and people
  const sp=Math.hypot(a.vx,a.vz);if(sp>1.4){const sn=Math.sin(a.yaw),cs=Math.cos(a.yaw);for(const p of LIFE.PP){const dx=p.x-a.x,dz=p.z-a.z;if(Math.abs(dx)>7||Math.abs(dz)>7||p.st==='down')continue;const f=-dx*sn-dz*cs,l=dx*cs-dz*sn;if(Math.abs(f)<a.S.L/2+.25&&Math.abs(l)<a.S.W/2+.22){if(sp>3.2){if(LIFE.knock(p,a.vx,a.vz)){emit('person',a,p,sp);a.vx*=.94;a.vz*=.94}}else{p.x+=cs*Math.sign(l||1)*.4;p.z-=sn*Math.sign(l||1)*.4}}
     else if(sp>7&&f>0&&f<sp*.9&&Math.abs(l)<2.2&&p.st!=='flee')LIFE.flee(p,a.x,a.z,2)}}}
 if(VEH.me&&outT(VEH.me.x,VEH.me.z))strangers();
 // moving cars against you, on foot
 if(!VEH.me&&WD.reg==='city')onFoot(dt);
 beams(c,lit);draw(c)}
/* ---------- abroad ----------
   The town's traffic stays in the town. Out here there's the car you came in, the ones you left standing, and whatever
   you've hit. The locals drive themselves (43b_streets.js), until you run into one of them. */
function strangers(){const a=VEH.me,W=WORLD.cars;for(let i=W.length-1;i>=0;i--){const b=W[i],r=(a.S.L+b.S.L)/2+.4;if(Math.abs(a.x-b.x)>r||Math.abs(a.z-b.z)>r||Math.abs(a.y-b.y)>2.5)continue;const v0=b.v,yw=b.yaw;b.vx=-Math.sin(yw)*v0;b.vz=-Math.cos(yw)*v0;b.w=b.w||0;b.mode='free';const h0=b.hp;if(pair(a,b)&&(b.hp<h0||Math.hypot(b.vx+Math.sin(yw)*v0,b.vz+Math.cos(yw)*v0)>1.2)){W.splice(i,1);b.fr=away()?'w':0;b.loose=9;b.ind=2;b.driver=1;b.lost=1;L.push(b)}}}
function abroad(dt,D){const c=G.cam.position,lit=D.day*(1-.32*WX.cloud)<.42||CGL.U.rainC&&CGL.U.rainC.value>.35?1:0;
 for(let i=L.length-1;i>=0;i--){const o=L[i];if(o===VEH.me)continue;if(o.fr!=='w'){L.splice(i,1);continue}const d=Math.hypot(o.x-c.x,o.z-c.z);if(!o.keep&&(d>230||o.lost&&d>70&&!LIFE.inView(o.x,o.z,20))){L.splice(i,1);continue}if(d<400){const s=Math.hypot(o.vx,o.vz);if(s>.04||!o.set){step(o,FREE,dt);o.set=s<.04&&o.y!==0?1:0}}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],r=(a.S.L+b.S.L)/2+.4;if(Math.abs(a.x-b.x)<r&&Math.abs(a.z-b.z)<r){a.set=b.set=0;pair(a,b)}}
 if(VEH.me)strangers();else onFoot(dt);beams(c,lit)}
/* stepping the origin along: everything standing out here goes with it. The one you're in is moved with you */
function slide(dx,dz,dy){for(const o of L)if(o.fr==='w'&&o!==VEH.me){o.x-=dx;o.z-=dz;o.y-=dy||0}}
/* pull back into the traffic after a bump */
function back(o){let b=null,bd=9;for(let a=0;a<J.length;a++){if(Math.abs(J[a].x-o.x)+Math.abs(J[a].z-o.z)>(TOWN.out(o.x,o.z)?1200:280))continue;for(const e of J[a].e){const l=lane(a,e);let t;if(l.P){let m=1e9;for(const p of l.P){const q=Math.abs(p[0]-o.x)+Math.abs(p[1]-o.z);if(q<m){m=q;t=p[2]}}}else t=cl((o.x-l.x0)*l.dx+(o.z-l.z0)*l.dz,0,l.L);const q=spot(l,t),d=Math.hypot(q[0]-o.x,q[1]-o.z)+Math.abs(wrap(Math.atan2(-q[2],-q[3])-o.yaw))*3;if(d<bd){bd=d;b=[a,e,t]}}}if(!b||o.hp<25)return false;rail(o,...b);o.ind=0;o.loose=0;o.v=0;return true}
/* you, standing in the road */
function onFoot(){for(const a of L){const dx=WD.x-a.x,dz=WD.z-a.z;if(Math.abs(dx)>7||Math.abs(dz)>7||Math.abs(WD.y-a.y)>1.6)continue;const sn=Math.sin(a.yaw),cs=Math.cos(a.yaw),f=-dx*sn-dz*cs,l=dx*cs-dz*sn,hL=a.S.L/2+.3,hW=a.S.W/2+.3;if(Math.abs(f)<hL&&Math.abs(l)<hW){const sp=Math.hypot(a.vx,a.vz),pf=hL-Math.abs(f),pl=hW-Math.abs(l);if(sp>4&&!(WD.hurtT>performance.now())){WD.hurtT=performance.now()+900;emit('you',a,sp);WD.vx=a.vx*.9;WD.vz=a.vz*.9;WD.vy=2.2}
   let nx,nz;if(pl<pf){const k=Math.sign(l||1);nx=cs*k*pl;nz=-sn*k*pl}else{const k=Math.sign(f||1);nx=-sn*k*pf;nz=-cs*k*pf}if(!blockedAt(WD.reg,WD.x+nx,WD.z+nz,WD.y,.28)){WD.x+=nx;WD.z+=nz}}}}
/* ---------- headlights on the road, blue lights on the walls ---------- */
function beams(c,lit){const D=CGL.DL,T=performance.now()/1000;const near=[];for(const o of L){const d=Math.hypot(o.x-c.x,o.z-c.z);if(d>90)continue;if(o.lit>.5||o===VEH.me&&o.lit)near.push([o===VEH.me?-9:d,o]);if(o.sir){const k=Math.sin(T*13.8)>0?1:-1;D.push({p:[o.x+Math.cos(o.yaw)*k*.5,o.y+o.S.H+.5,o.z-Math.sin(o.yaw)*k*.5],r:26,c:[.12,.4,3.2*(o.sir)],pri:d<70?6:0})}}
 near.sort((a,b)=>a[0]-b[0]);for(const[d,o]of near.slice(0,4)){const fx=-Math.sin(o.yaw),fz=-Math.cos(o.yaw),h=o.S.L/2;D.push({p:[o.x+fx*(h+.2),.75+o.y,o.z+fz*(h+.2)],r:34,d:[fx*.985,-.12+(o.gp||0),fz*.985],cos:.80,c:o===VEH.me?[7,6.4,5.2]:[4,3.7,3],pri:o===VEH.me?9:3-d*.02})}}
function draw(c){const A=[...L,...parkedNear(c)];if(VEH.me&&VEH.me.hid)A.splice(A.indexOf(VEH.me),1);CARS.draw(WORLD.mode==='home'&&WORLD.wheels0?A.concat(WORLD.wheels0):A,c)}
/* is something moving about to be here? (for people about to step off the kerb) */
LIFE.carNear=(x,z)=>{for(const a of L){if(a.v<1.2)continue;const dx=x-a.x,dz=z-a.z,sn=Math.sin(a.yaw),cs=Math.cos(a.yaw),f=-dx*sn-dz*cs,l=dx*cs-dz*sn;if(f>-a.S.L/2&&f<a.S.L/2+a.v*1.3&&Math.abs(l)<a.S.W/2+.7)return true}return false};
/* the nearest one you could get into */
const near=(x,z,r)=>{let b=null,bd=r||3;for(const o of[...L,...parkedNear(G.cam.position)]){const sn=Math.sin(o.yaw),cs=Math.cos(o.yaw),dx=x-o.x,dz=z-o.z,f=-dx*sn-dz*cs,l=dx*cs-dz*sn,d=Math.hypot(Math.max(0,Math.abs(f)-o.S.L/2),Math.max(0,Math.abs(l)-o.S.W/2));if(d<bd){bd=d;b=o}}return b};
/* a car from outside comes in at the edge of the old town, and is one of these from then on */
function adopt(o){const s=LAND.snap1(o.x,o.z,r=>!r.spur,1);if(!s||s.d>14||L.length>90)return false;const p=s.r.P[s.k],f=-Math.sin(o.yaw)*p[4]-Math.cos(o.yaw)*p[5],a=f>0?s.r.ia:s.r.ib,b=f>0?s.r.ib:s.r.ia,l=lane(a,b);if(!l||!(l.L>2))return false;const c=make(o.k,o.x,o.z,o.yaw,{driver:1,own:'npc'});c.paint=o.paint;c.col3=o.col3;c.plate=o.plate;c.y=o.y;rail(c,a,b,cl(f>0?s.s:s.r.L-s.s,0,l.L-.1));c.x=o.x;c.z=o.z;c.yaw=o.yaw;c.v=o.v;return true}
/* the metres are being counted from somewhere else: whatever you're driving comes along */
function shift(dx,dz,dy){const o=VEH.me;if(!o)return;o.x-=dx;o.z-=dz;o.y-=dy}
function start(){if(on)return;on=true;parkAll();CTY.TK.push(tick)}
function arriveAt(){for(let i=L.length-1;i>=0;i--)if(!L[i].keep&&L[i]!==VEH.me)L.splice(i,1);pkAt=null;parkedNear(G.cam.position);spawn(true)}
return{abroad:(dt,D)=>{if(on&&away())abroad(dt,D)},slide,gnd,away,drawn:()=>L.filter(o=>!o.hid),adopt,shift,KIND:k=>S[k],tilt,spot,L,PG,make,park,unpark,remove,rail,lane,step,pair,tick,start,arriveAt,near,parkedNear,listen,emit,spawn,back,wrap,circ,want,me:null}})();
