/* ============ THE CITY: LOADING IT AND STANDING IN IT ============
   Builds everything 33c_blocks.js lists, a slice at a time so the loading screen moves, then registers the result as a
   region like any other: same walking, same collisions, same post. CT is the clock; one game minute is one real second. */
const CT={t:9*60,rate:1,hold:0,
 get day(){return Math.floor(this.t/1440)+1},/* how long this life has been going */get life(){return this.day-(S&&S.city&&S.city.d0||0)},get min(){return((this.t%1440)+1440)%1440},get h(){return this.min/60},
 hm(t){const m=(((t===undefined?this.t:t)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')},
 wd(t){return['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][(Math.floor((t===undefined?this.t:t)/1440)%7+7)%7]},
 open(p){if(!p.open)return true;const h=this.h,[a,b]=p.open;return b>24?h>=a||h<b-24:h>=a&&h<b}};
const CTY=(()=>{
let state=0,chunks=[],R=null;const TK=[];/* functions run every frame while you're in the city */
const{V,H,PV,RIV}=TOWN,GY=CB.GY;
/* ---------- the ground ---------- */
const BL={};for(const b of TOWN.blocks)BL[b.c+','+b.r]=b;
/* how high the ground is: the road is 0, pavements and blocks are a kerb higher, the river isn't ground at all */
function ground(x,z){if(x<-471.9||x>471.9||z<-351.9||z>383.9)return LAND.ground(x,z);if((x<-467||x>467||z<-347||z>377)&&LAND.onRoad(x,z))return 0;
 if(z>RIV.z0&&z<RIV.z1){for(const v of V)if(v.br){const d=Math.abs(x-v.x);if(d<v.w/2+PV)return d<v.w/2?0:GY}return null}
 let c=-1,r=-1,rx=0,rz=0;for(let i=0;i<8;i++){const v=V[i];if(Math.abs(x-v.x)<v.w/2){rx=(i===2&&z>75)?0:v.b<=70||v.br||z<-25||z>65?1:0;if(i===2&&z>75)rx=0}if(x>v.x)c=i}for(let j=0;j<8;j++){const h=H[j];if(Math.abs(z-h.z)<h.w/2)rz=1;if(z>h.z)r=j}
 if(rx||rz)return 0;const b=c>=0&&r>=0&&BL[c+','+r];if(!b)return GY;const x0=b.x0-PV,x1=b.x1+PV,z0=b.z0-PV,z1=b.z1+PV;const dx=Math.max(x0+PV-x,x-x1+PV,0),dz=Math.max(z0+PV-z,z-z1+PV,0);return dx>0&&dz>0&&dx*dx+dz*dz>PV*PV&&!(c===2-0&&0)?0:GY}
const onRoad=(x,z)=>ground(x,z)===0;
/* heights of everything solid on a 4 m grid: for the sky each street can see, for the map, for whether there's a roof over you */
const HG={x0:-496,z0:-528,w:416,h:300,a:null,far:new Map()};
function heights(){const a=HG.a=new Float32Array(HG.w*HG.h);HG.far.clear();for(const t of CB.TOP){const i0=Math.floor((t[0]-HG.x0)/4+.5),i1=Math.ceil((t[2]-HG.x0)/4-.5),j0=Math.floor((t[1]-HG.z0)/4+.5),j1=Math.ceil((t[3]-HG.z0)/4-.5);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i>=0&&j>=0&&i<HG.w&&j<HG.h){if(t[4]>a[j*HG.w+i])a[j*HG.w+i]=t[4]}else{const k=(i+8000)*20000+j+8000,v=HG.far.get(k);if(v===undefined||t[4]>v)HG.far.set(k,t[4])}}}}
const topAt=(x,z)=>{const i=Math.round((x-HG.x0)/4),j=Math.round((z-HG.z0)/4);return i<0||j<0||i>=HG.w||j>=HG.h?HG.far.get((i+8000)*20000+j+8000)||0:HG.a[j*HG.w+i]};
/* ---------- building it ---------- */
const next=()=>new Promise(f=>{const c=new MessageChannel();c.port1.onmessage=()=>f();c.port2.postMessage(0)});
async function build(say){if(state===2)return true;if(state===1){while(state===1)await new Promise(f=>setTimeout(f,60));return state===2}
 try{return await build2(say)}catch(e){state=0;console.error("city: could not be built",e);throw e}}
async function build2(say){state=1;const T=G.T,t0=performance.now();CGL.init();if(say)say('Finding the place on the map',.01);await WORLD.start();if(say)say('Raising the hills',.03);await next();LAND.build();const J=[...CITYPLAN.plan(),...COUNTRY.jobs()];let t=performance.now();const tm={};
 for(let i=0;i<J.length;i++){const a=performance.now();try{J[i][1]()}catch(e){console.error('city: '+J[i][0],e);CGL.Buf.off=null}const n=J[i][0].split(' ')[0];tm[n]=(tm[n]||0)+performance.now()-a;if(performance.now()-t>28){if(say)say(J[i][0],i/J.length*.7);await next();t=performance.now()}}
 const root=new T.Group();root.name='city';root.visible=false;const cast=new T.Scene(),farc=new T.Scene();cast.matrixWorldAutoUpdate=false;farc.matrixWorldAutoUpdate=false;const BK=bakeMats();
 COUNTRY.set(T,root,cast,farc);{const a=performance.now();COUNTRY.water();tm.water=performance.now()-a}heights();CB.pictures();if(say)say('Unpacking bricks',.74);await next();
 const lf=CGL.TX.leaf&&cutMat(BK.sdep,CGL.TX.leaf),rl=CGL.TX.rail&&cutMat(BK.sdep,CGL.TX.rail),lk=CGL.TX.link&&cutMat(BK.sdep,CGL.TX.link),CM={leaf:lf,rail:rl,link:lk,foli:CGL.TX.foli&&cutMat(BK.sdep,CGL.TX.foli),bloom:CGL.TX.bloom&&cutMat(BK.sdep,CGL.TX.bloom)};
 const addCast=(g,far)=>{for(const m of g.children){const c=m.userData.cls,k=m.material.name;if(c==='mk'||c==='gl'||c==='wa'||c==='sg'||c==='scr')continue;const mt=c==='cut'?CM[k.split(':')[1]]:BK.sdep;if(!mt)continue;const a=new T.Mesh(m.geometry,mt);a.matrixAutoUpdate=false;cast.add(a);if(far&&!(c==='cut'&&k!=='cut:leaf'&&k!=='cut:foli')){const b=new T.Mesh(m.geometry,mt);b.matrixAutoUpdate=false;farc.add(b)}}};
 const all=Object.values(CITYPLAN.CH);for(let i=0;i<all.length;i++){const c=all[i],m=c.m.group(),d=c.d.group();for(const g of[m,d])for(const o of g.children){o.geometry.computeBoundingSphere();o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;if(b.max.x-b.min.x<400){c.x0=Math.min(c.x0,b.min.x);c.x1=Math.max(c.x1,b.max.x);c.z0=Math.min(c.z0,b.min.z);c.z1=Math.max(c.z1,b.max.z)}}
  addCast(m,1);addCast(d,0);root.add(m,d);chunks.push({x0:c.x0,z0:c.z0,x1:c.x1,z1:c.z1,m,d,id:c.id,o:c.o});if(performance.now()-t>28){if(say)say('Unpacking bricks',.74+.14*i/all.length);await next();t=performance.now()}}
 const F=CITYPLAN.far;for(const g of[F.m.group(),F.d.group(),F.x2.group()]){root.add(g);if(g.children.length)addCast(g,0)}
 if(say)say('Measuring the sky',.9);await next();const B={x0:-480,z0:-360,x1:480,z1:390,m:1};CGL.skyMap(B,topAt);await next();if(say)say('Switching on the lamps',.94);CGL.lampMap(B,CB.TOP);await next();if(say)say('Planting the avenues',.96);{const a=performance.now();COUNTRY.plant();tm.woods=performance.now()-a}await next();
 // what you can bump into, and what you can stand on
 const hash={},shash={};for(const q of CB.BOX){for(let i=Math.floor(q[0]/4);i<=Math.floor(q[2]/4);i++)for(let j=Math.floor(q[1]/4);j<=Math.floor(q[3]/4);j++){const k=i+','+j;(hash[k]||(hash[k]=[])).push(q)}}for(const s of CB.FLOOR)for(let i=Math.floor(s.x0/4);i<=Math.floor(s.x1/4);i++)for(let j=Math.floor(s.z0/4);j<=Math.floor(s.z1/4);j++){const k=i+','+j;(shash[k]||(shash[k]=[])).push(s)}
 R=G.regions.city={groups:{},obj:root,hash,shash,hAt:ground,hit:(x,z,r,a,b)=>WORLD.mode==='home'&&WORLD.hit(x,z,r,a,b),hs:(x,z,cy)=>WORLD.mode==='home'?WORLD.hs(x,z,cy):-1e9,steep:(x,z,h)=>{if(!TOWN.out(x,z))return false;const y=LAND.soil(x,z);if(y===null||h>y+.03)return false;const g=LAND.slope(x,z);return g[0]*g[0]+g[1]*g[1]>1.05},fog:[.6,.66,.76],fr:[160,1500],amb:[.6,.62,.7],day:1,sunSep:1,lmSkip:1,streetY:0,mOn:true,cast,castG:cast};G.zones.city=[];G.boxes.city=[];G.walls.city=[];G.lights.city=[];G.scene.add(root);CGL.farScene.s=farc;lampList();
 state=2;CTY.ms=Math.round(performance.now()-t0);CTY.tm=tm;if(say)say('Ready',1);return true}
/* the lamps as the haze and the people see them */
function lampList(){const L=G.lights.city;L.length=0;for(const l of CGL.LAMPS){const k=l.off?0:(l.g===undefined?1:CGL.GRP[l.g]);if(k>0)L.push([l.x,l.y,l.z,l.c[0],l.c[1],l.c[2],l.r*.8,l.k*.8,1])}}
/* ---------- every frame ---------- */
const DD=()=>G.q==='low'?95:G.q==='medium'?135:190;
let shD=null,shT=-9;
function frame(dt){const D=CGL.tod(CT.t);const su=G.sun.city||(G.sun.city={});const d0=su.d,mv=!d0||Math.abs(d0[0]-D.d[0])+Math.abs(d0[1]-D.d[1])+Math.abs(d0[2]-D.d[2])>.012||G.meterCut;if(mv)su.d=D.d;su.c=D.sc;su.k=1;
 const p=G.cam.position,dd=DD(),MD=G.q==='low'?600:G.q==='medium'?850:1150;for(const c of chunks){const dx=Math.max(c.x0-p.x,p.x-c.x1,0),dz=Math.max(c.z0-p.z,p.z-c.z1,0);const q=dx*dx+dz*dz,h=c.o?0:p.y*p.y*.4;c.d.visible=q+h<dd*dd;if(c.o)c.m.visible=q<MD*MD}
 for(const f of TK)f(dt,D);COUNTRY.frame(dt,D);WORLD.tick(dt,D);if(WD.reg==='city')CGL.frame(dt,D)}
/* the two shadow maps: round you, and the whole city */
function sun(){const D=CGL.tod(CT.t),U=G.sunU,su=G.sun.city;CGL.U.dynOn.value=0;if(!su||!G.post||(D.sun1<.02&&!D.moon)){U.sunOn.value=0;U.sunS.value=0;return}
 CGL.farShadow(su.d);if(D.sun1<.02&&(!D.moon||WX.cloud>.7||G.q==='low')){U.sunOn.value=0;U.sunS.value=0;return}// a clear night has moon shadows too
 const m=AIR.sun=depthFrom('sun',su.d,46,QUALITY[G.q].air>12?2048:1024);U.sunSM.value=m.rt.texture;U.sunSMm.value.copy(m.m);U.sunSMp.value.copy(m.p);U.sunSMf.value=m.f;U.sunOn.value=1;U.sunS.value=Math.min(1,D.sun1*1.15);U.sunFr.value=G.post.n||0;const c=G.cam,e=c.matrixWorld.elements,l=Math.hypot(e[8],e[10])||1;CGL.dynShadow(su.d,[c.position.x-e[8]/l*20,c.position.z-e[10]/l*20,TOWN.out(c.position.x,c.position.z)?c.position.y-1.6:0])}
/* ---------- districts ---------- */
for(const b of TOWN.blocks){const a=V[b.c],e=V[b.c+1],t=H[b.r],u=H[b.r+1];AREAS['ct'+b.c+b.r]={reg:'city',r:[b.c?a.x:-472,b.r?(b.r===4?15:t.z):-352,b.c<6?e.x:472,b.r===6?382:b.r===2?20:u.z],y0:-9,y1:200,sp:[a.x+8,t.z+8,0,0],n:TOWN.DN[b.k],out:1,hide:1,fr:[160,1500],wb:.2,ex:{hi:2.1},city:b.k}}
FAR.city=460000;LOOK.env.city=.7;AIRK.city={dens:.018,sun:.0015,mistY:-1,mistH:2.6};
/* the highest deck, step or quay at a spot, for being put there */
const deckAt=(x,z)=>{let b=null;const a=R&&R.shash&&R.shash[Math.floor(x/4)+','+Math.floor(z/4)];if(a)for(const s of a){if(x<s.x0||x>s.x1||z<s.z0||z>s.z1)continue;const t=s.ax==='x'?(x-s.x0)/(s.x1-s.x0):s.ax==='z'?(z-s.z0)/(s.z1-s.z0):0,h=s.ya===undefined?s.y:s.ya+(s.yb-s.ya)*t;if(h!==undefined&&(b===null||h>b))b=h}return b};
function put(x,z,yaw,y){if(y===undefined&&ground(x,z)===null){const d=deckAt(x,z);if(d!==null)y=d+.02}teleport('city',x,z,yaw||0,y===undefined?(ground(x,z)||0):y)}
return{build,ground,onRoad,topAt,frame,sun,TK,put,lampList,HG,get chunks(){return chunks},get ok(){return state===2},get R(){return R}}})();
