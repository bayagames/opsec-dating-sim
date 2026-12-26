/* Where each airport really goes. The atlas says roughly; this finds, near there, a rectangle the size of the whole airfield with no road,
   railway, river, town or sea in it, and as flat as can be had. Writes src/41c_fields.js.   node tools/planet/fields.js [part of] [parts]
   With no arguments it runs itself in four parts at once and joins them up. */
const fs=require('fs'),path=require('path'),cp=require('child_process'),OUT=path.join(__dirname,'../../src/41c_fields.js');
/* half length, how far it goes to the land side, how far to the runway side. Keep in step with DIM in 42d_air.js */
const DIM={1:[800,95,245],2:[1240,125,370],3:[1540,175,470],4:[1840,760,760],5:[2140,870,870]};
if(process.argv[2]===undefined){const n=4,ps=[];const run=i=>new Promise((ok,no)=>{const c=cp.spawn(process.execPath,[__filename,i,n],{stdio:['ignore','pipe','inherit']});let s='';c.stdout.on('data',d=>s+=d);c.on('close',e=>e?no(e):ok(JSON.parse(s)))});for(let i=0;i<n;i++)ps.push(run(i));
 Promise.all(ps).then(L=>{const o=[];let bad=0,st={};for(const p of L)for(const q of p){o[q[0]]=q.slice(1,5).map(v=>v.toString(36)).join('.');if(q[5]>0){bad++;st[q[4]]=(st[q[4]]||0)+1}}
  fs.writeFileSync(OUT,'/* where every airport sits: east and south of its town in twentieths of a kilometre, runway heading, size. Made by tools/planet/fields.js */\nATLASD.fields='+JSON.stringify(o.join(' '))+';\n');console.log(o.length,'airports, with something in the way:',bad,JSON.stringify(st))});return}
global.NOFIELDS=1;const part=+process.argv[2],N=+process.argv[3];
require('./earth.js')().then(({A,E,T,G})=>{const res=[],hm=A.home;for(const a of A.AIR){if(a.i%N!==part)continue;const home=a.c===hm;let s=home?3:a.s,best=null;
  for(;s>=1;s--){const[HU,V0,V1]=DIM[s],reach=(s>3?11:7)+a.c.r*.6,x0=a.x,z0=a.z;const L=[];const put=l=>{for(let i=0;i<l.n;i+=l.k==='river'?1:1){const dx=G.dX(l.x[i]-x0),dz=l.z[i]-z0;if(Math.abs(dx)<reach+4&&Math.abs(dz)<reach+4)L.push(dx*1000,dz*1000,l.k==='river'?(l.W[i]||0)/2+30:45)}};
   for(const l of E.lines(x0-reach,z0-reach,x0+reach,z0+reach,1))put(l);for(const l of E.rivers(x0-reach,z0-reach,x0+reach,z0+reach,.5))put(l);
   const C=A.cities(a.x,a.z,90);best=null;
   const hs=[0,30,-30,60,-60,90];for(let k=0;k<(home?700:420);k++){const r=k?reach*Math.sqrt(k/(home?700:420)):0,th=k*2.39996,cx=Math.cos(th)*r,cz=Math.sin(th)*r,X=x0+cx,Z=z0+cz,far=G.dist(X,Z,a.c.x,a.c.z);
    if(home){const d=G.dist(X,Z,hm.x,hm.z);if(d<17.6||d>21)continue}else if(G.dist(X,Z,hm.x,hm.z)<26)continue;
    if(far<a.c.r*.9+HU/1000*.7)continue;let tw=0;for(const c of C)if(G.dist(X,Z,c.x,c.z)<c.r*1.2+HU/1000*.75)tw+=c.r*1.2+HU/1000*.75-G.dist(X,Z,c.x,c.z);if(tw>1.2)continue;
    const h0=E.base(X,Z,200,[]);if(h0<2.2)continue;
    for(const dh of hs){const h=(a.h+dh+360)%180,t=h*Math.PI/180,ux=Math.sin(t),uz=-Math.cos(t);let hit=0;const px=cx*1000,pz=cz*1000;for(let i=0;i<L.length;i+=3){const dx=L[i]-px,dz=L[i+1]-pz,u=dx*ux+dz*uz,v=-dx*uz+dz*ux,m=L[i+2];if(u>-HU-m&&u<HU+m&&v>-V0-m&&v<V1+m)hit++}
     let sc=hit*3+tw*4+Math.max(0,far-a.c.r-HU/1000-3)*.12+k*.0008+(dh?.05:0);if(best&&sc>=best.sc)continue;
     let lo=1e9,hi=-1e9,sea=0,av=0,n=0;const nu=s>3?8:6,nv=s>3?6:4;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=(i/nu*2-1)*HU/1000,v=(-V0+(V0+V1)*j/nv)/1000,y=E.base(X+u*ux-v*uz,Z+u*uz+v*ux,200,[]);if(y<1.6)sea++;lo=Math.min(lo,y);hi=Math.max(hi,y);av+=y;n++}
     sc+=sea*4+Math.max(0,hi-lo-10)*.035;if(!best||sc<best.sc)best={sc,X,Z,h,hit,sea,rg:hi-lo,tw}}
    if(best&&best.sc<.22+r*.02)break}
   if(best&&!best.hit&&best.sea<2)break;if(s<=1||home)break}
  if(!best)best={X:a.x,Z:a.z,h:a.h,hit:9,sea:9};const q=v=>Math.round(v*20);const dx=q(G.dX(best.X-a.c.x)),dz=q(best.Z-a.c.z);res.push([a.i,dx+2000,dz+2000,Math.round(best.h/5),Math.max(1,s),best.hit+best.sea,Math.round(best.rg||0)])}
 process.stdout.write(JSON.stringify(res))});
