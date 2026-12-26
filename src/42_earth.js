/* ============ THE WORLD: WHAT STANDS WHERE ============
   Works out any piece of the planet when somebody gets near it: the ground in squares, the rivers cut into it, roads and railways laid
   over it with their cuttings, bridges and tunnels, parishes with lanes, fields and villages, and what grows in between. The same piece
   comes out the same every time, so nothing has to be kept. Pure: no page, no drawing, so it runs in a worker and in node.

   Squares: level 0 is 512 metres a side, each level after that twice the size. X and Z are kilometres on the map of the world, everything
   handed back is metres from the square's own corner. 42b_town.js does the towns. */
function earthOf(GLOBE,ATLAS){
const G=GLOBE,A=ATLAS,{cl,sm,mix,gn,h01,wrap,dX,rngOf}=G,R0=G.R0,TS=.512,TN=Math.round(R0/TS),PS=TS*4,PI=Math.PI,hyp=Math.hypot;
const E={TS,TN,PS};let T=null;E.use=t=>{T=t;return E};
const lru=(n,f)=>{const m=new Map();return(k,...a)=>{let v=m.get(k);if(v!==undefined){m.delete(k);m.set(k,v);return v}v=f(k,...a);m.set(k,v);if(m.size>n)m.delete(m.keys().next().value);return v}};E.lru=lru;
/* ---------- a mesh being made ---------- */
const HEX=new Map(),hex=c=>{if(typeof c!=='string')return c;let v=HEX.get(c);if(!v){const n=parseInt(c.slice(1),16);HEX.set(c,v=[n>>16&255,n>>8&255,n&255])}return v};E.hex=hex;
const D0=[0,0,0,0];
class Geo{constructor(){this.b={}}
 buf(c){return this.b[c]||(this.b[c]={n:0,p:[],nn:[],u:[],k:[],d:[],i:[]})}
 v(B,x,y,z,nx,ny,nz,u,w,c,d,a){B.p.push(x,y,z);B.nn.push(nx*127,ny*127,nz*127,0);B.u.push(u,w);B.k.push(c[0],c[1],c[2],a===undefined?255:a);B.d.push(d[0],d[1],d[2],d[3]);return B.n++}
 /* four corners, anticlockwise from the front */
 q(cls,a,b,c,d,uv,col,dat,nm){const B=this.buf(cls);col=hex(col);dat=dat||D0;let n=nm;if(!n){const x1=b[0]-a[0],y1=b[1]-a[1],z1=b[2]-a[2],x2=d[0]-a[0],y2=d[1]-a[1],z2=d[2]-a[2],nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2,l=hyp(nx,ny,nz)||1;n=[nx/l,ny/l,nz/l]}
  const i=this.v(B,a[0],a[1],a[2],n[0],n[1],n[2],uv[0],uv[1],col,dat);this.v(B,b[0],b[1],b[2],n[0],n[1],n[2],uv[2],uv[1],col,dat);this.v(B,c[0],c[1],c[2],n[0],n[1],n[2],uv[2],uv[3],col,dat);this.v(B,d[0],d[1],d[2],n[0],n[1],n[2],uv[0],uv[3],col,dat);B.i.push(i,i+1,i+2,i,i+2,i+3)}
 t(cls,a,b,c,uv,col,dat,nm){const B=this.buf(cls);col=hex(col);dat=dat||D0;let n=nm;if(!n){const x1=b[0]-a[0],y1=b[1]-a[1],z1=b[2]-a[2],x2=c[0]-a[0],y2=c[1]-a[1],z2=c[2]-a[2],nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2,l=hyp(nx,ny,nz)||1;n=[nx/l,ny/l,nz/l]}
  const i=this.v(B,...a,...n,uv[0],uv[1],col,dat);this.v(B,...b,...n,uv[2],uv[3],col,dat);this.v(B,...c,...n,uv[4],uv[5],col,dat);B.i.push(i,i+1,i+2)}
 /* two lines of points joined up, seen from above when b is to the right of the way a runs... o: s metres a tile, c colour, d data, pl [rough,metal] */
 strip(cls,P,Q,o){const B=this.buf(cls),n=P.length;if(n<2)return;const col=hex(o.c||'#ffffff'),d=o.d||D0,s=o.s||1,i0=B.n;let v=o.v0||0;for(let i=0;i<n;i++){const p=P[i],q=Q[i],e=Math.min(n-1,i+1),f=Math.max(0,i-1),ax=P[e][0]-P[f][0],ay=P[e][1]-P[f][1],az=P[e][2]-P[f][2],bx=q[0]-p[0],by=q[1]-p[1],bz=q[2]-p[2];let nx=by*az-bz*ay,ny=bz*ax-bx*az,nz=bx*ay-by*ax;const l=hyp(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;if(i)v+=hyp(p[0]-P[i-1][0],p[2]-P[i-1][2]);
  const u1=o.pl?o.pl[0]:hyp(bx,by,bz)/s,u0=o.pl?o.pl[0]:0,w=o.pl?o.pl[1]:v/s;this.v(B,p[0],p[1],p[2],nx,ny,nz,u0,w,col,d);this.v(B,q[0],q[1],q[2],nx,ny,nz,u1,w,col,d)}for(let i=0;i<n-1;i++){const a=i0+i*2;B.i.push(a,a+1,a+3,a,a+3,a+2)}}
 get empty(){for(const k in this.b)if(this.b[k].n)return false;return true}
 out(tr){const o={};for(const k in this.b){const B=this.b[k];if(!B.n)continue;const q={p:new Float32Array(B.p),n:new Int8Array(B.nn),u:new Float32Array(B.u),k:new Uint8Array(B.k),d:new Float32Array(B.d),i:B.n>65535?new Uint32Array(B.i):new Uint16Array(B.i)};o[k]=q;if(tr)tr.push(q.p.buffer,q.n.buffer,q.u.buffer,q.k.buffer,q.d.buffer,q.i.buffer)}return o}}
E.Geo=Geo;
/* ---------- the ground before anybody touches it ---------- */
const o1={};
function base(X,Z,lod,C){X=wrap(X);G.macro(X,Z,o1);const fl=C&&C.length?T.flat(X,Z,C):0;let h=G.relief(X,Z,o1,lod,fl);/* towns stand up out of the wet, behind a quay */if(fl>0&&h>-.4&&h<9)h=mix(h,2.6+Math.max(0,h)*.72,fl*sm((h+.4)/.7)*sm((9-h)/4));return T&&T.level&&C&&C.length?T.level(X,Z,C,h):h}
E.base=base;const near=(X,Z,r)=>{const o=A.cities(X,Z,r+75).filter(c=>G.dist(X,Z,c.x,c.z)<r+c.r*1.25);if(T&&T.ports)for(const p of T.ports(X,Z,r))o.push(p);return o};E.near=near;
/* ---------- lines on the land: rivers, roads, railways ----------
   all of them: x,z kilometres (running on past the edge of the map, never jumping), y metres, f what it's doing there */
const ST=.064;
const curve=(P,step)=>{const o=[],n=P.length;for(let i=0;i<n-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n-1,i+2)],L=hyp(c[0]-b[0],c[1]-b[1]),k=Math.max(1,Math.round(L/step)),tn=(p,q,r)=>{const l1=hyp(q[0]-p[0],q[1]-p[1])||L,l2=hyp(r[0]-q[0],r[1]-q[1])||L;return[((q[0]-p[0])/l1*l2+(r[0]-q[0])/l2*l1)/(l1+l2)*L,((q[1]-p[1])/l1*l2+(r[1]-q[1])/l2*l1)/(l1+l2)*L]},m1=i?tn(a,b,c):[c[0]-b[0],c[1]-b[1]],m2=i<n-2?tn(b,c,d):[c[0]-b[0],c[1]-b[1]];for(let q=0;q<k;q++){const t=q/k,t2=t*t,t3=t2*t,h1=2*t3-3*t2+1,h2=t3-2*t2+t,h3=3*t2-2*t3,h4=t3-t2;o.push([h1*b[0]+h2*m1[0]+h3*c[0]+h4*m2[0],h1*b[1]+h2*m1[1]+h3*c[1]+h4*m2[1]])}}o.push(P[n-1].slice(0,2));return o};
const unwrapP=P=>{const o=[[P[0][0],P[0][1],P[0][3]]];for(let i=1;i<P.length;i++){const l=o[i-1][0];o.push([l+dX(P[i][0]-l),P[i][1],P[i][3]])}return o};
/* sideways by off(s, whole length) kilometres */
const shove=(P,off)=>{const n=P.length,S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=S[n-1];return P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],l=hyp(dx,dz)||1,k=off(S[i],L);return[p[0]-dz/l*k,p[1]+dx/l*k]})};
function line(P,o){const n=P.length,l={...o,n,x:new Float64Array(n),z:new Float64Array(n),y:new Float32Array(n),f:new Uint8Array(n),s:new Float64Array(n),m:new Map()};for(let i=0;i<n;i++){l.x[i]=P[i][0];l.z[i]=P[i][1];if(i)l.s[i]=l.s[i-1]+hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])}
 for(let i=0;i<n-1;i++){const k=tk(Math.floor((l.x[i]+l.x[i+1])/2/TS),Math.floor((l.z[i]+l.z[i+1])/2/TS)),a=l.m.get(k);a?a.push(i):l.m.set(k,[i])}return l}
const wt=i=>((i%TN)+TN)%TN,tk=(i,j)=>wt(i)*65536+j+30000;E.wt=wt;
/* rivers: always downhill, wandering more the bigger they are */
const riverW=q=>cl(3+q*2.3,5,640);
const river=lru(260,i=>{const r=A.RIVER[i],U=unwrapP(r.P),q1=U[U.length-1][2],big=riverW(q1)/1000,lm=1.1+big*9,am=Math.min(1.5,.2+big*2.6);let P=curve(U,.128);const n0=P.length;P=shove(P,(s,L)=>{const t=Math.min(1,s/4,(L-s)/3);return(gn(s/lm,i*3.7,411)*am+gn(s/lm*2.7,i*3.7,412)*am*.33)*t});
 const l=line(P,{w:0,k:'river',W:new Float32Array(P.length)});const S=U.length-1;for(let e=0;e<l.n;e++){const t=e/(l.n-1)*S,a=Math.min(S-1,Math.floor(t)),q=mix(U[a][2],U[a+1][2],t-a);l.W[e]=riverW(q)*(.85+.3*gn(l.s[e]/2.3,i,413))*Math.min(1,.35+e/20)}
 let y=1e9;for(let e=0;e<l.n;e++){const h=base(l.x[e],l.z[e],1100);y=Math.min(y,Math.max(0,h<1?0:h-2.2-l.W[e]*.004));l.y[e]=y}return l});
E.river=river;
/* everything to do with water near a square */
function rivers(X0,Z0,X1,Z1,pad){const o=[],mx=(X0+X1)/2,mz=(Z0+Z1)/2,R=hyp(X1-X0,Z1-Z0)/2+pad+3;for(const r of A.rivers(mx,mz,R)){const l=river(r.i);o.push(l)}return o}
const roadW=r=>r.fast?25:r.f&2?10:7.6;
/* a road (0) or railway (1) between two cities */
const route=lru(160,(id)=>{const r=A.ROUTE[id>>1],rail=id&1,R1=G.rngOf('way'+id);let U=unwrapP(r.P);
 if(rail){const S1=T.station(r.a),S2=T.station(r.b);/* come in along the platforms */const end=(U,S,first)=>{const p=first?U[0]:U[U.length-1],q=first?U[1]:U[U.length-2],sx=p[0]+dX(S.x-p[0]),sz=S.z,sd=(q[0]-sx)*S.ax+(q[1]-sz)*S.az>=0?1:-1,g=S.g,k=S.slot(r),ox=-S.az*k,oz=S.ax*k,A2=[sx-S.ax*sd*g*.35+ox,sz-S.az*sd*g*.35+oz],B2=[sx+S.ax*sd*g+ox,sz+S.az*sd*g+oz],C2=[sx+S.ax*sd*g*2.1,sz+S.az*sd*g*2.1];return first?[A2,[sx+ox,sz+oz],B2,C2,...U.slice(1)]:[...U.slice(0,-1),C2,B2,[sx+ox,sz+oz],A2]};U=end(U,S1,true);U=end(U,S2,false)}
 let P=curve(U,ST);const sd=id*1.37,sh=rail?(R1()<.5?-1:1)*(.16+.3*R1()):0,g1=rail?Math.min(6,2.2+T.station(r.a).g*2):1.5,g2=rail?Math.min(6,2.2+T.station(r.b).g*2):1.5;P=shove(P,(s,L)=>{const t=sm(Math.min(s-g1,L-g2-s)/5);return t<=0?0:t*(sh+gn(s/(rail?13:8.5),sd,421)*(rail?.5:.62)+gn(s/(rail?5:2.3),sd,422)*(rail?.09:.13))});
 const l=line(P,{k:rail?'rail':'road',r,w:rail?11.4:roadW(r),id});grade(l,rail?(r.fast?.022:.02):r.fast?.045:.065,rail);return l});
E.route=route;
/* how high it runs: never steeper than g. Halfway between filling every hollow and cutting every hill. Flags: 1 bridge 2 tunnel 3 not there (under or
   over the sea by other means) 4 in a town */
function grade(l,g,rail){const n=l.n,h=new Float32Array(n),u=new Float32Array(n),w=new Uint8Array(n);let C=null,cx=1e9,cz=1e9;
 for(let i=0;i<n;i++){if(Math.abs(l.x[i]-cx)+Math.abs(l.z[i]-cz)>8){cx=l.x[i];cz=l.z[i];C=near(cx,cz,9)}const y=base(l.x[i],l.z[i],250,C);if(y<.9){w[i]=1;h[i]=9}else h[i]=y;const f=C.length?T.flat(wrap(l.x[i]),l.z[i],C):0;if(f>.02)u[i]=f}
 // over rivers
 const RB=l.riv=[];if(l.k!=='lane'||l.n>2){let last=null,lx=1e9,lz=1e9,near_=[];for(let i=0;i<n;i++){if(Math.abs(l.x[i]-lx)+Math.abs(l.z[i]-lz)>1.5){lx=l.x[i];lz=l.z[i];near_=rivers(lx-.1,lz-.1,lx+.1,lz+.1,1.6)}for(const r of near_){const q=nearest(r,l.x[i],l.z[i],1);if(!q)continue;const ww=q.w/2+9;if(q.d<ww){w[i]=2;h[i]=Math.max(h[i],q.y+(rail?6.5:l.k==='lane'?2.6:5.5)+q.w*.006)}}}}
 if(rail&&l.r)for(let i=0;i<n;i++)if(u[i]>.55&&w[i]!==1){const m=l.s[i]<l.s[n-1]/2?l.r.a:l.r.b;if(m.p>16e4)h[i]=Math.max(h[i],h[i]+7.4*sm((u[i]-.55)/.3))}
 const U=h.slice(),L=h.slice();for(let i=1;i<n;i++){const d=(l.s[i]-l.s[i-1])*1000*g;U[i]=Math.max(U[i],U[i-1]-d);L[i]=Math.min(L[i],L[i-1]+d)}for(let i=n-2;i>=0;i--){const d=(l.s[i+1]-l.s[i])*1000*g;U[i]=Math.max(U[i],U[i+1]-d);L[i]=Math.min(L[i],L[i+1]+d)}
 for(let i=0;i<n;i++){const k=w[i]===2?1:.5;l.y[i]=mix(L[i],U[i],k)}
 /* but at either end it has to arrive at the height the town is, tunnels or no tunnels. A railway runs level right through its station */if(l.r)for(const e of[0,1]){const c=e?l.r.b:l.r.a,S=rail&&!c.port?T.station(c):null,_=l[e?'yb':'ya']=S?S.g:0,fl=S?S.g*1.35:.3,len=l.s[n-1],a=e?n-1:0;let p=S?S.y:0;if(!S){let q=0,m=0;for(let i=0;i<n;i++){const d=e?len-l.s[i]:l.s[i];if(d<fl){q+=h[i];m++}}p=m?q/m:h[a]}for(let i=0;i<n;i++){const d0=e?len-l.s[i]:l.s[i],d=Math.max(0,d0-fl)*1000*g*1.15;if(S&&d0<fl)h[i]=p;if(l.y[i]>p+d)l.y[i]=p+d;else if(l.y[i]<p-d)l.y[i]=p-d}}
 /* and no sharp changes */for(let t=0;t<2;t++){let p=l.y[0];for(let i=1;i<n-1;i++){const q=l.y[i];l.y[i]=(p+q*2+l.y[i+1])/4;p=q}}
 for(let i=0;i<n;i++)if(w[i]===2)l.y[i]=Math.max(l.y[i],h[i]-.6);
 for(let i=0;i<n;i++){const d=l.y[i]-h[i];l.f[i]=w[i]?1:d>6.5?1:d<-13?2:0;if(!l.f[i]&&u[i]>.55)l.f[i]=rail&&l.y[i]-base(l.x[i],l.z[i],250,near(l.x[i],l.z[i],1))>3?1:4}
 // long water: nobody built that
 for(let i=0;i<n;){if(w[i]!==1){i++;continue}let j=i;while(j<n&&w[j]===1)j++;if(l.s[Math.min(n-1,j)]-l.s[i]>(l.k==='lane'?.05:6))for(let e=i;e<j;e++)l.f[e]=3;i=j}
 // no stubs
 for(let i=1;i<n-1;i++)if(l.f[i-1]===l.f[i+1]&&l.f[i]!==l.f[i-1]&&w[i]!==2)l.f[i]=l.f[i-1];return l}
/* the closest point of a line to a spot, looking only in the squares round it */
function nearest(l,X,Z,r){const i0=Math.floor(X/TS),j0=Math.floor(Z/TS);let b=null,bd=1e9,bi=0,bt=0;for(let q=-r;q<=r;q++)for(let p=-r;p<=r;p++){const a=l.m.get(tk(i0+p,j0+q));if(a)for(const i of a){const ox=dX(X-l.x[i]),dx=l.x[i+1]-l.x[i],dz=l.z[i+1]-l.z[i],t=cl((ox*dx+(Z-l.z[i])*dz)/(dx*dx+dz*dz||1),0,1),d=hyp(ox-dx*t,Z-l.z[i]-dz*t);if(d<bd){bd=d;bi=i;bt=t}}}if(bd>1e8)return null;return{d:bd*1000,i:bi,t:bt,y:mix(l.y[bi],l.y[bi+1],bt),w:l.W?mix(l.W[bi],l.W[bi+1],bt):l.w,f:l.f[bi]}}
E.nearest=nearest;
/* every line through a rectangle */
function lines(X0,Z0,X1,Z1,pad){const o=[],mx=(X0+X1)/2,mz=(Z0+Z1)/2,R=hyp(X1-X0,Z1-Z0)/2+pad;for(const r of A.routes(mx,mz,R+4)){o.push(route(r.i*2));if(r.rail)o.push(route(r.i*2+1))}return o}
E.lines=lines;E.rivers=rivers;
/* ---------- parishes: two kilometres square, a hub, lanes to the neighbours, one pattern of fields ---------- */
const VP={ice:0,tundra:.03,taiga:.12,forest:.42,farmland:.86,heath:.34,med:.66,steppe:.16,semidesert:.09,desert:.012,savanna:.36,monsoon:.8,jungle:.2,alpine:.06,wetland:.3};
const FARM={ice:0,tundra:0,taiga:.06,forest:.3,farmland:.95,heath:.28,med:.72,steppe:.34,semidesert:.10,desert:.01,savanna:.4,monsoon:.85,jungle:.16,alpine:.02,wetland:.2};
const TREE={ice:0,tundra:.0,taiga:.8,forest:.72,farmland:.13,heath:.10,med:.26,steppe:.02,semidesert:.01,desert:0,savanna:.12,monsoon:.42,jungle:.95,alpine:.02,wetland:.35};
E.TREE=TREE;const o2={};
const bio=(X,Z)=>{X=wrap(X);const h=G.height(X,Z,900,o2);return h<.5?null:G.climate(X,Z,h,o2)};E.bio=bio;
/* how each way of building farms: field size, which crops (0 cereals 1 vines and olives 2 paddies 3 plantations 4 millet and dust 5 prairie), straight or not */
const FM={grid:[190,130,5],plains:[790,390,5],suburb:[420,300,5],coast:[260,180,1],rice:[46,26,2],tile:[70,42,2],tile2:[54,30,2],apart:[62,34,2],tube:[52,26,2],wat:[64,34,2],mahal:[88,56,2],gopur:[72,48,2],stilt:[56,34,2],dzong:[44,18,2],roof:[44,18,2],plaster:[150,95,1],terra:[110,70,1],cube:[95,60,1],mahalle:[130,85,0],mud:[60,44,4],tin:[64,46,3],sult:[90,60,3],towers:[90,60,3],color:[120,80,3],silv:[150,95,3],adobe:[60,34,4],court:[90,60,4],glass:[220,220,4],yurt:[500,320,5],out:[900,640,5],bloc:[430,260,0]};
const CROSS=(pi,pj,h)=>{const X=h?(pi+1)*PS:(pi+.24+.52*h01(wp(pi),pj,501))*PS,Z=h?(pj+.24+.52*h01(wp(pi),pj,502))*PS:(pj+1)*PS;return[X,Z]};
const PN=TN/4,wp=i=>((i%PN)+PN)%PN;
const gateOn=(pi,pj,h)=>{const[X,Z]=CROSS(pi,pj,h),b=bio(X,Z);if(!b)return false;return h01(wp(pi),pj,h?503:504)<VP[b.k]*.85+.04&&base(X,Z,300)>1.5};
const parish=lru(420,(k,pi,pj)=>{const w=wp(pi),X=(pi+.5)*PS,Z=(pj+.5)*PS,r=rngOf('p'+w+','+pj),b=bio(X,Z),c=A.country(X,Z),ar=c?c.G.arch:'haus',fm=FM[ar]||[160,105,0],P={pi,pj,r,b,c,ar,sd:Math.floor(r()*256),th:ar==='plains'||ar==='grid'?0:Math.floor((gn(X/9,Z/9,505)*.5+.5)*256+r()*16)&255,fw:fm[0]*(ar==='plains'?1:.8+.4*r()),fh:fm[1]*(ar==='plains'?1:.8+.4*r()),cs:fm[2],lanes:[],houses:null};
 {const w=cl(Math.round(P.fw/4),4,255)*4,k=cl(Math.round(P.fh/P.fw*31),2,31);P.fk=k;P.fw=w;P.fh=w*k/31}const jit=ar==='plains'?0:.34;P.hx=X+(r()-.5)*PS*jit*2*.6;P.hz=Z+(r()-.5)*PS*jit*2*.6;P.gates=[];if(b){for(const[a,e,h]of[[pi,pj,1],[pi-1,pj,1],[pi,pj,0],[pi,pj-1,0]])if(gateOn(a,e,h))P.gates.push(CROSS(a,e,h));
  const dens=c?Math.min(1.5,.4+c.pop/2.5e7):.3;P.vil=base(P.hx,P.hz,300)>2&&r()<VP[b.k]*.62*Math.min(1.1,.55+dens*.4)?Math.round(7+r()*r()*r()*(ar==='plains'?70:120)*(b.k==='monsoon'||b.k==='farmland'?1:.6)):0;P.farms=Math.round(r()*7*FARM[b.k]);
  if(P.vil||P.gates.length>1)for(const g of P.gates){const n=7,Q=[[P.hx,P.hz]];const mx=(P.hx+g[0])/2,mz=(P.hz+g[1])/2,k=ar==='plains'?0:.16;Q.push([mx+(r()-.5)*PS*k,mz+(r()-.5)*PS*k]);Q.push(g);const l=line(curve(Q,.024),{k:'lane',w:c&&c.rich>.55?5.4:4.4,dirt:!c||c.rich<.36||VP[b.k]<.13});P.lanes.push(l)}}return P});
const parishAt=(pi,pj)=>parish(wp(pi)*8192+pj+4000,pi-Math.floor(pi/PN)*PN,pj);E.parish=parishAt;
const graded=l=>{if(!l.gr){l.gr=1;grade(l,.1,0);const C=near(l.x[0],l.z[0],3);/* gone inside a town: the streets take over */if(C.length)for(let i=0;i<l.n;i++)if(T.flat(wrap(l.x[i]),l.z[i],C)>.62)l.f[i]=3}return l};
/* ---------- fields. The shader works out the same ones, so both use whole-number sums ---------- */
const ih=(x,y,s)=>{let h=Math.imul(x|0,0x27d4eb2d)^Math.imul(y|0,0x165667b1)^Math.imul(s|0,0x1e3779b1);h=Math.imul(h^h>>>15,0x05ebca6b);h=Math.imul(h^h>>>13,0x42b2ae35);return((h^h>>>16)>>>0)/4294967296};E.ih=ih;
/* u,v metres in the parish: [which field 0..1, metres to its edge] */
const field=(P,u,v)=>{const a=P.th/256*PI,c=Math.cos(a),s=Math.sin(a),x=(u-1024)*c+(v-1024)*s,y=(v-1024)*c-(u-1024)*s,W=P.fw,H=P.fh,j=Math.floor(y/H+64),f=ih(j,7,P.sd),q=x/W+f+64,i=Math.floor(q),e=Math.min((q-i)*W,(1-q+i)*W,(y/H+64-j)*H,(1-y/H-64+j)*H);return[ih(i,j,P.sd),e]};E.field=field;
/* ---------- colours of the ground, by what grows ---------- */
const TINT={ice:[.80,.85,.90],tundra:[.155,.140,.070],taiga:[.085,.110,.040],forest:[.095,.150,.040],farmland:[.125,.190,.045],heath:[.135,.115,.065],med:[.200,.185,.080],steppe:[.265,.235,.105],semidesert:[.36,.27,.15],desert:[.52,.37,.21],savanna:[.265,.225,.085],monsoon:[.115,.175,.040],jungle:[.055,.120,.028],alpine:[.185,.185,.150],wetland:[.095,.135,.050]};
const CANO={taiga:[.028,.050,.022],forest:[.050,.088,.022],farmland:[.050,.088,.022],heath:[.055,.075,.028],med:[.062,.080,.030],steppe:[.07,.09,.03],semidesert:[.1,.1,.05],desert:[.1,.1,.05],savanna:[.095,.105,.036],monsoon:[.045,.090,.020],jungle:[.022,.062,.012],alpine:[.05,.07,.03],wetland:[.05,.08,.03],ice:[.1,.1,.1],tundra:[.08,.09,.04]};
/* wood or not at a spot, 0 to 1, given how wooded the country is there */
const wood=(X,Z,p)=>p<=0?0:p>=.93?1:sm((gn(X/1.35,Z/1.35,521)*.62+gn(X/.37,Z/.37,522)*.34-(.50-p*1.02))/.10);
/* the ground's looks on a coarse net over a square, smoothed between: [r,g,b,tree,farm,dry sand,cold,canopy rgb] */
function looks(X0,Z0,S,n){const K=11,a=new Float32Array((n+1)*(n+1)*K),J=[[0,0],[1.1,.5],[-.6,1],[-.9,-.8],[.7,-1.1]],o={};for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const X=X0+S*i/n,Z=Z0+S*j/n,q=(j*(n+1)+i)*K;let w=0;for(const[p,r]of J){const x=wrap(X+p),z=Z+r,h=G.height(x,z,900,o),b=G.climate(x,z,Math.max(0,h),o),k=b.k,m=h<0?.15:1;w+=m;const t=TINT[k],c=CANO[k];a[q]+=t[0]*m;a[q+1]+=t[1]*m;a[q+2]+=t[2]*m;a[q+3]+=TREE[k]*m;a[q+4]+=FARM[k]*m;a[q+5]+=(k==='desert'?1:k==='semidesert'?.45:0)*m;a[q+6]+=b.t*m;a[q+7]+=c[0]*m;a[q+8]+=c[1]*m;a[q+9]+=c[2]*m;a[q+10]+=Math.max(0,h)*m}for(let e=0;e<K;e++)a[q+e]/=w}
 const out=new Float32Array(K);return(u,v)=>{const x=cl(u*n,0,n-1e-6),y=cl(v*n,0,n-1e-6),i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,p=(j*(n+1)+i)*K,q=p+(n+1)*K;for(let e=0;e<K;e++)out[e]=(a[p+e]*(1-f)+a[p+K+e]*f)*(1-g)+(a[q+e]*(1-f)+a[q+K+e]*f)*g;return out}}
E.day=200;
/* ---------- cutting lines into the ground ---------- */
/* only the pieces of line that come near: [line, index] */
const pieces=(L,i,j,r)=>{const o=[];for(const l of L)for(let q=-r;q<=r;q++)for(let p=-r;p<=r;p++){const a=l.m.get(tk(i+p,j+q));if(a)for(const e of a)o.push(l,e)}return o};
function cutRiver(h,X,Z,R,pad){for(let k=0;k<R.length;k+=2){const l=R[k],i=R[k+1],ox=dX(X-l.x[i]),oz=Z-l.z[i],dx=l.x[i+1]-l.x[i],dz=l.z[i+1]-l.z[i],t=cl((ox*dx+oz*dz)/(dx*dx+dz*dz||1),0,1),d=hyp(ox-dx*t,oz-dz*t)*1000,w=mix(l.W[i],l.W[i+1],t)/2+pad,y=mix(l.y[i],l.y[i+1],t);if(d>900)continue;if(d<w){const q=d/w;h=Math.min(h,y-(1.1+w*.022)*Math.sqrt(1-q*q)-.25)}else{const e=d-w;if(e<700){const up=y+.7+e*(.16+.0009*e);if(h>up)h=up;const lo=y+.9-Math.max(0,e-24)*.07;if(e>1&&h<lo&&y>.05)h=lo}}}return h}
function cutRoad(h,X,Z,R){for(let k=0;k<R.length;k+=2){const l=R[k],i=R[k+1],f=l.f[i];if(f&&f!==4||l.f[i+1]&&l.f[i+1]!==4)continue;const ox=dX(X-l.x[i]),oz=Z-l.z[i],dx=l.x[i+1]-l.x[i],dz=l.z[i+1]-l.z[i],t=cl((ox*dx+oz*dz)/(dx*dx+dz*dz||1),0,1),d=hyp(ox-dx*t,oz-dz*t)*1000;if(d>90)continue;const y=mix(l.y[i],l.y[i+1],t)-.07,e=Math.max(0,d-l.w/2-6)*.58;h=cl(h,y-e,y+e)}return h}
/* the finished ground of a level-0 square: 67 by 67 heights, one ring more than needed */
const ras=lru(320,(k,i,j)=>{const X0=i*TS,Z0=j*TS,N=64,n=N+3,H=new Float32Array(n*n),C=near(X0+TS/2,Z0+TS/2,.5),RV=pieces(rivers(X0,Z0,X0+TS,Z0+TS,1.2),i,j,2),L=lines(X0,Z0,X0+TS,Z0+TS,.3),pi=Math.floor(i/4),pj=Math.floor(j/4);
 for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){if((i-pi*4)+p*4<-5||(i-pi*4)+p*4>8)0;for(const l of parishAt(pi+p,pj+q).lanes)if(near1(l,X0,Z0))L.push(graded(l))}const RD=pieces(L,i,j,1);
 for(let b=0;b<n;b++)for(let a=0;a<n;a++){const X=X0+(a-1)*.008,Z=Z0+(b-1)*.008;let h=base(X,Z,8,C);if(RV.length)h=cutRiver(h,X,Z,RV,0);if(RD.length)h=cutRoad(h,X,Z,RD);H[b*n+a]=h}return{H,C,RV,RD,L,i,j}});
/* how high the river stands over a spot, or -99 */
const wlev=(X,Z,R)=>{let y=-99;for(let k=0;k<R.length;k+=2){const l=R[k],i=R[k+1],ox=dX(X-l.x[i]),oz=Z-l.z[i],dx=l.x[i+1]-l.x[i],dz=l.z[i+1]-l.z[i],t=cl((ox*dx+oz*dz)/(dx*dx+dz*dz||1),0,1),d=hyp(ox-dx*t,oz-dz*t)*1000;if(d<mix(l.W[i],l.W[i+1],t)/2+2)y=Math.max(y,mix(l.y[i],l.y[i+1],t))}return y};
const near1=(l,X,Z)=>{const m=l.n>>1;for(const e of[0,m,l.n-1])if(Math.abs(dX(l.x[e]-X))<2.2&&Math.abs(l.z[e]-Z)<2.2)return true;return false};
const rasAt=(i,j)=>ras(tk(i,j),i-Math.floor(i/TN)*TN,j);E.ras=rasAt;
/* how high the finished ground is, exactly as it's drawn */
const ground=(X,Z)=>{const i=Math.floor(X/TS),j=Math.floor(Z/TS),R=rasAt(i,j),x=(X-i*TS)/.008,z=(Z-j*TS)/.008,a=Math.min(63,Math.floor(x)),b=Math.min(63,Math.floor(z)),u=x-a,v=z-b,q=(b+1)*67+a+1,H=R.H;return u+v<1?H[q]+(H[q+1]-H[q])*u+(H[q+67]-H[q])*v:H[q+68]+(H[q+67]-H[q+68])*(1-u)+(H[q+1]-H[q+68])*(1-v)};E.ground=ground;
/* ---------- a square, ready to draw ---------- */
const TB={taiga:[4,4,3,4,2],forest:[0,0,1,2,0,3,1],farmland:[0,1,0,2,6],heath:[7,2,3,7],med:[12,9,3,12,0,7],steppe:[7,1,7],semidesert:[7,13,7],desert:[7,13],savanna:[8,8,7,8,1],monsoon:[1,5,10,0,11,14],jungle:[11,11,5,10,14,11],alpine:[4,7],wetland:[2,1,7],tundra:[7],ice:[4]};E.TB=TB;
function square(L,i,j,tr){const S=TS*Math.pow(2,L),X0=i*S,Z0=j*S,N=L<4?64:32,n=N+3,cm=S/N*1000,H=new Float32Array(n*n),lk=looks(X0,Z0,S,L<2?8:L<5?12:16),C=near(X0+S/2,Z0+S/2,S*.71);let R=null;
 if(L===0){R=rasAt(i,j);H.set(R.H)}else{const RV=[];if(L<7){const step=S/TS,all=rivers(X0,Z0,X0+S,Z0+S,1.5+cm/500);for(const l of all){const i0=X0+dX(l.x[0]-X0)-l.x[0];for(let e=0;e<l.n-1;e+=L<3?1:L<5?2:4){const x=l.x[e]+i0;if(x>X0-1&&x<X0+S+1&&l.z[e]>Z0-1&&l.z[e]<Z0+S+1&&l.W[e]>cm*.12)RV.push(l,e)}}}
  const RB=RV.length?new Map():null,g=cm/1000*8;if(RB)for(let k=0;k<RV.length;k+=2){const l=RV[k],e=RV[k+1],a=Math.floor((X0+dX(l.x[e]-X0)-X0)/g),b=Math.floor((l.z[e]-Z0)/g);for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++){const kk=(b+q)*64+a+p,v=RB.get(kk);v?v.push(l,e):RB.set(kk,[l,e])}}
  const pad=L<2?1:cm*.55;for(let b=0;b<n;b++)for(let a=0;a<n;a++){const X=X0+(a-1)*S/N,Z=Z0+(b-1)*S/N;let h=base(X,Z,cm,C);if(RB){const v=RB.get(Math.floor((Z-Z0)/g)*64+Math.floor((X-X0)/g));if(v)h=cutRiver(h,X,Z,v,pad)}H[b*n+a]=h}}
 const M=N+1,V=M*M+M*4,P=new Float32Array(V*3),NN=new Int8Array(V*4),K=new Uint8Array(V*4),D=new Uint8Array(V*4),F=new Uint8Array(V*4),U=new Float32Array(V*2),Q=new Uint8Array(V*4);let lo=1e9,hi=-1e9;
 const pi=Math.floor(X0/PS+1e-6),pj=Math.floor(Z0/PS+1e-6),pa=L<3?parishAt(pi,pj):null,ux=(X0-pi*PS)*1000,uz=(Z0-pj*PS)*1000,rgb=[0,0,0],W0=L<2?new Float32Array(M*M):null,FA=L<2?new Float32Array(M*M):null;
 for(let b=0;b<M;b++)for(let a=0;a<M;a++){const k=b*M+a,q=(b+1)*n+a+1,h=H[q],gx=(H[q+1]-H[q-1])/(2*cm),gz=(H[q+n]-H[q-n])/(2*cm),l=hyp(gx,1,gz),X=X0+a*S/N,Z=Z0+b*S/N,c=lk(a/N,b/N);P[k*3]=a*cm;P[k*3+1]=h;P[k*3+2]=b*cm;if(h<lo)lo=h;if(h>hi)hi=h;NN[k*4]=-gx/l*127;NN[k*4+1]=127/l;NN[k*4+2]=-gz/l*127;
  const sl=hyp(gx,gz),ub=C.length&&h>.6?T.built(X,Z,C):0,wd=h>1.5?wood(X,Z,c[3])*sm((1.05-sl)/.3)*(1-ub):0;let fa=h>1.5?c[4]*sm((.26-sl)/.1)*(1-ub):0;const cold=c[6]-(h-c[10])*.0062+G.season(G.latOf(Z),E.day)*.8,al=sm((cold<1?1-cold:0)/5)*sm((1.25-sl)/.4);
  // how high trees go
  const tl=sm((c[6]-(h-c[10])*.0062+1.5)/3.5),tw=wd*tl;if(W0){W0[k]=tw;FA[k]=fa}
  o2.f=0;let sand=c[5];if(h<4.5&&h>-9){const near_=G.macro(wrap(X),Z,o2).f;if(near_<1.2){const beach=sm((3.4-h)/1.6)*sm((.5-sl)/.25)*(gn(X/3.1,Z/3.1,531)>-.25?1:.2);sand=Math.max(sand,beach)}}if(h<=.3)sand=1;
  const v=.86+.28*gn(X/.21,Z/.21,532)+.16*gn(X/1.9,Z/1.9,533);let r=c[0]*v,g=c[1]*v,bl=c[2]*v;
  if(L>=3){const fk=fa*(1-tw);if(fk>.05&&L<7){const pp=parishAt(Math.floor(X/PS),Math.floor(Z/PS)),f=field(pp,(X-Math.floor(X/PS)*PS)*1000,(Z-Math.floor(Z/PS)*PS)*1000)[0],cc=CROPC[pp.cs][Math.floor(f*5.999)];r=mix(r,cc[0],fk*.8);g=mix(g,cc[1],fk*.8);bl=mix(bl,cc[2],fk*.8)}fa=0}
  K[k*4]=Math.sqrt(cl(r,0,1))*255;K[k*4+1]=Math.sqrt(cl(g,0,1))*255;K[k*4+2]=Math.sqrt(cl(bl,0,1))*255;K[k*4+3]=fa*255;D[k*4]=cl(sm((sl-.62)/.5)+sm((h-c[10]-900)/900)*.35+(tl<.3?.3*(1-tl):0),0,1)*255;D[k*4+1]=sand*255;D[k*4+2]=al*255;D[k*4+3]=ub*255;
  F[k*4]=tw*255;F[k*4+1]=Math.sqrt(c[7])*255;F[k*4+2]=Math.sqrt(c[8])*255;F[k*4+3]=Math.sqrt(c[9])*255;U[k*2]=ux+a*cm;U[k*2+1]=uz+b*cm;if(pa){Q[k*4]=pa.sd;Q[k*4+1]=pa.th;Q[k*4+2]=pa.cs+pa.fk*8;Q[k*4+3]=pa.fw/4}}
 // round the edge a skirt, so squares of different sizes never show a crack
 const I=[],drop=cm*(L?1.4:.9)+2;for(let b=0;b<N;b++)for(let a=0;a<N;a++){const k=b*M+a;I.push(k,k+M,k+1,k+1,k+M,k+M+1)}
 for(let e=0;e<4;e++)for(let a=0;a<M;a++){const s=e===0?a:e===1?(M-1)*M+a:e===2?a*M:a*M+M-1,k=M*M+e*M+a;P[k*3]=P[s*3];P[k*3+1]=P[s*3+1]-drop;P[k*3+2]=P[s*3+2];for(let c=0;c<4;c++){NN[k*4+c]=NN[s*4+c];K[k*4+c]=K[s*4+c];D[k*4+c]=D[s*4+c];F[k*4+c]=F[s*4+c];Q[k*4+c]=Q[s*4+c]}U[k*2]=U[s*2];U[k*2+1]=U[s*2+1];if(a<M-1){const s2=e<2?s+1:s+M;(e===0||e===3)?I.push(s,s2,k,s2,k+1,k):I.push(s,k,s2,s2,k,k+1)}}
 const out={L,i,j,lo,hi,N,P,NN,K,D,F,U,Q,I:new Uint16Array(I),fh:pa?pa.fh:100};if(tr)tr.push(P.buffer,NN.buffer,K.buffer,D.buffer,F.buffer,U.buffer,Q.buffer,out.I.buffer);
 const g=new Geo();if(L<6)rivs(g,L,X0,Z0,S,i,j);if(L<4)ways(g,L,X0,Z0,S,i,j,out,C);
 const grow=[];
 if(L<3)out.box=folk(g,L,X0,Z0,S,C);
 if(C.length)T.paint(g,L,X0,Z0,S,C,out,L?(x,z)=>base(X0+x/1000,Z0+z/1000,60,C):(x,z)=>ground(X0+x/1000,Z0+z/1000),grow,tr);if(C.length&&T.extra)T.extra(g,L,X0,Z0,S,C,out,tr);
 if(L<2){const t0=trees(L,X0,Z0,S,W0,FA,H,n,pa,lk,C,R),t=new Float32Array(t0.length+grow.length);t.set(t0);t.set(grow,t0.length);out.tree=t;if(tr)tr.push(t.buffer)}
 if(L===0&&R.RV.length){const w=out.wy=new Float32Array(65*65).fill(-99);for(let b=0;b<65;b++)for(let a=0;a<65;a++)w[b*65+a]=wlev(X0+a*.008,Z0+b*.008,R.RV);if(tr)tr.push(w.buffer)}
 if(L===0){out.H=new Float32Array(65*65);for(let b=0;b<65;b++)for(let a=0;a<65;a++)out.H[b*65+a]=H[(b+1)*n+a+1];if(tr)tr.push(out.H.buffer)}
 out.g=g.out(tr);if(out.sub){const o=[];for(const[k,v]of out.sub)o.push([k,v.out(tr)]);out.sub=o}return out}
E.square=square;
/* what the fields look like from far enough away that you only see their colour */
const CROPC=[[[.34,.27,.09],[.14,.20,.045],[.20,.14,.08],[.12,.19,.05],[.45,.38,.05],[.16,.22,.055]],[[.17,.17,.07],[.30,.24,.11],[.12,.15,.05],[.26,.18,.11],[.36,.29,.12],[.15,.17,.06]],[[.11,.21,.05],[.15,.24,.06],[.08,.13,.07],[.13,.22,.05],[.24,.23,.08],[.10,.19,.05]],[[.09,.17,.04],[.12,.19,.05],[.18,.13,.07],[.07,.14,.03],[.16,.20,.06],[.10,.16,.04]],[[.30,.23,.12],[.24,.19,.09],[.34,.25,.14],[.20,.18,.08],[.28,.20,.11],[.15,.17,.06]],[[.38,.30,.11],[.30,.25,.10],[.17,.21,.06],[.24,.17,.10],[.42,.35,.13],[.14,.20,.05]]];E.CROPC=CROPC;
/* ---------- drawing the lines ---------- */
const eachRun=(l,X0,Z0,S,stepL,f)=>{/* the pieces of l whose middle is in this square, as runs of indexes, with x moved next to it */const d=X0+dX(l.x[0]-X0)-l.x[0];let i=0;const inn=e=>{const x=(l.x[e]+l.x[e+1])/2+d,z=(l.z[e]+l.z[e+1])/2;return(x>=X0&&x<X0+S||x+R0>=X0&&x+R0<X0+S||x-R0>=X0&&x-R0<X0+S)&&z>=Z0&&z<Z0+S};
 // only look where the index says something is
 const seen=new Set(),t0=Math.floor(X0/TS+1e-6),j0=Math.floor(Z0/TS+1e-6),m=Math.round(S/TS);if(m<=8){for(let b=0;b<m;b++)for(let a=0;a<m;a++){const q=l.m.get(tk(t0+a,j0+b));if(q)for(const e of q)seen.add(e)}}else for(let e=0;e<l.n-1;e++)if(inn(e))seen.add(e);
 if(!seen.size)return;const A2=[...seen].sort((a,b)=>a-b);for(let k=0;k<A2.length;){let q=k;while(q<A2.length-1&&A2[q+1]===A2[q]+1)q++;f(A2[k],A2[q]+1);k=q+1}};
const pt=(l,e,X0,Z0,off,up)=>{const a=Math.max(0,e-1),b=Math.min(l.n-1,e+1),dx=l.x[b]-l.x[a],dz=l.z[b]-l.z[a],q=hyp(dx,dz)||1;return[dX(l.x[e]-X0)*1000-dz/q*off,l.y[e]+(up||0),(l.z[e]-Z0)*1000+dx/q*off]};
function rivs(g,L,X0,Z0,S,i,j){for(const l of rivers(X0,Z0,X0+S,Z0+S,.5))eachRun(l,X0,Z0,S,0,(a,b)=>{const st=L<3?1:L<5?2:4,P=[],Q=[];const add=e=>{const w=l.W[e]/2+(L?S*4:.6);P.push(pt(l,e,X0,Z0,-w));Q.push(pt(l,e,X0,Z0,w))};let e=a;for(;e<b;e+=st)add(e);add(b);if(l.W[(a+b)>>1]<S*1000/64*.12)return;g.strip('wa',P,Q,{pl:[0,0],d:[-1,0,0,0],c:'#ffffff'})})}
const TAR='sf:tarmac';
function ways(g,L,X0,Z0,S,i,j,out,C){const deck=out.deck=[],way=out.way=[];
 const LN=L?lines(X0,Z0,X0+S,Z0+S,.4):rasAt(i,j).L.slice();if(L===1||L===2){const p0=Math.floor(X0/PS+1e-6),q0=Math.floor(Z0/PS+1e-6);for(let q=-1;q<=1;q++)for(let p=-1;p<=1;p++)for(const l of parishAt(p0+p,q0+q).lanes)LN.push(graded(l))}
 const up=L?.25*Math.pow(3,L):.0;
 for(const l of LN)eachRun(l,X0,Z0,S,0,(a,b)=>{if(l.k==='lane'&&L>2)return;const w=l.w/2,rail=l.k==='rail';let e=a;
  const yd=k=>rail&&l.r&&(l.s[k]<l.ya||l.s[k+1]>l.s[l.n-1]-l.yb);while(e<b){const f=l.f[e]===4?0:l.f[e],Y=yd(e);let q=e+1;while(q<b&&(l.f[q]===4?0:l.f[q])===f&&yd(q)===Y)q++;if(f===3){e=q;continue}
   const E1=[];for(let k=e;k<=q;k++)E1.push(k);const ln=(o,y)=>E1.map(k=>pt(l,k,X0,Z0,o,(y||0)+up)),v0=(l.s[e]*1000)%400;
   if(!L){for(let k=e;k<q;k++)if(f||rail)deck.push(...pt(l,k,X0,Z0,0),...pt(l,k+1,X0,Z0,0),w+(f===1?.6:0),f)}
   if(f===2&&L){e=q;continue}
   if(!rail){g.strip(l.dirt?'sf:gravel':TAR,ln(-w),ln(w),{s:l.dirt?2.4:4,v0,c:l.dirt?'#a08c70':'#ffffff',d:l.dirt?[0,.8,0,0]:[1,0,0,0]});if(L<2&&!l.dirt&&l.k!=='lane')paint(g,l,e,q,X0,Z0,up,L);if(!L&&l.k==='road')way.push({p:E1.map(k=>pt(l,k,X0,Z0,0)),w:l.w,fast:l.r.fast,k:'road',id:l.id})}
   else{const n=f===1?0:1.6;g.strip('sf:gravel',ln(-w/2-n*.5),ln(w/2+n*.5),{s:2,v0,c:'#7a736a',d:[0,.8,0,0]});if(!L){for(const t of[-2.3,2.3]){for(const r of[-.72,.72])rail1(g,E1,l,X0,Z0,t+r);sleep(g,l,e,q,X0,Z0,t)}wires(g,l,e,q,X0,Z0,l.r)}else if(L===1)for(const t of[-2.3,2.3])for(const r of[-.72,.72])g.strip('pl',ln(t+r-.05,.13),ln(t+r+.05,.13),{pl:[.35,.8],c:'#8a7a70'})}
   if(f===1&&L<3)bridge(g,l,e,q,X0,Z0,L,up,rail,Y);
   if(f===2)tunnel(g,l,e,q,X0,Z0,rail);
   e=q}})}
const rail1=(g,E1,l,X0,Z0,o)=>{const r=.036,y=.15,P=k=>E1.map(e=>pt(l,e,X0,Z0,o+k[0],k[1]));g.strip('pl',P([-r,y]),P([r,y]),{pl:[.25,.9],c:'#a59a92'});g.strip('pl',P([-r,0]),P([-r,y]),{pl:[.5,.6],c:'#6d584c'});g.strip('pl',P([r,y]),P([r,0]),{pl:[.5,.6],c:'#6d584c'})};
const boxAt=(g,cls,c,ux,uz,u,w,y0,y1,col,o)=>{/* c middle [x,y,z], ux,uz the way it points, u half length, w half width */o=o||{};const px=-uz,pz=ux,p=(a,b,y)=>[c[0]+ux*a*u+px*b*w,c[1]+y,c[2]+uz*a*u+pz*b*w],R=o.uv||[o.r===undefined?.7:o.r,o.m||0,o.r===undefined?.7:o.r,o.m||0],s=o.s,uv=(l,h)=>s?[0,0,l/s,h/s]:R,d=o.d;const F=o.f||'nsewt';
 if(F.includes('t'))g.q(cls,p(-1,1,y1),p(1,1,y1),p(1,-1,y1),p(-1,-1,y1),uv(u*2,w*2),col,d,[0,1,0]);if(F.includes('b'))g.q(cls,p(-1,-1,y0),p(1,-1,y0),p(1,1,y0),p(-1,1,y0),uv(u*2,w*2),col,d,[0,-1,0]);if(F.includes('s'))g.q(cls,p(-1,1,y0),p(1,1,y0),p(1,1,y1),p(-1,1,y1),uv(u*2,y1-y0),col,d);if(F.includes('n'))g.q(cls,p(1,-1,y0),p(-1,-1,y0),p(-1,-1,y1),p(1,-1,y1),uv(u*2,y1-y0),col,d);if(F.includes('e'))g.q(cls,p(1,1,y0),p(1,-1,y0),p(1,-1,y1),p(1,1,y1),uv(w*2,y1-y0),col,d);if(F.includes('w'))g.q(cls,p(-1,-1,y0),p(-1,1,y0),p(-1,1,y1),p(-1,-1,y1),uv(w*2,y1-y0),col,d)};E.boxAt=boxAt;
/* walk along a line, stopping every gap metres: f(point, ux, uz, metres from the start) */
const walk=(l,a,b,X0,Z0,gap,f)=>{const s0=l.s[a]*1000,s1=l.s[b]*1000;let e=a;for(let s=Math.ceil(s0/gap)*gap;s<s1;s+=gap){while(e<b-1&&l.s[e+1]*1000<s)e++;const t=(s-l.s[e]*1000)/((l.s[e+1]-l.s[e])*1000||1),x=dX(l.x[e]-X0)*1000,z=(l.z[e]-Z0)*1000,dx=(l.x[e+1]-l.x[e])*1000,dz=(l.z[e+1]-l.z[e])*1000,q=hyp(dx,dz)||1;f([x+dx*t,mix(l.y[e],l.y[e+1],t),z+dz*t],dx/q,dz/q,s,e)}};E.walk=walk;
const sleep=(g,l,a,b,X0,Z0,o)=>walk(l,a,b,X0,Z0,.8,(p,x,z)=>{const c=[p[0]-z*o,p[1],p[2]+x*o];g.q('pl',[c[0]-x*.13+z*1.25,c[1]+.045,c[2]-z*.13-x*1.25],[c[0]-x*.13-z*1.25,c[1]+.045,c[2]-z*.13+x*1.25],[c[0]+x*.13-z*1.25,c[1]+.045,c[2]+z*.13+x*1.25],[c[0]+x*.13+z*1.25,c[1]+.045,c[2]+z*.13-x*1.25],[.9,0,.9,0],'#a39e94',D0,[0,1,0])});
const wires=(g,l,a,b,X0,Z0,r)=>{if(!r.fast&&r.a.C.rich<.5)return;const c='#7d858c';walk(l,a,b,X0,Z0,48,(p,x,z)=>{for(const s of[-1,1]){const m=[p[0]-z*s*5.3,p[1],p[2]+x*s*5.3];boxAt(g,'pl',m,x,z,.12,.12,-.3,6.6,c,{r:.5,m:.5});boxAt(g,'pl',[p[0]-z*s*3.7,p[1],p[2]+x*s*3.7],x,z,.05,1.6,6.1,6.22,c,{r:.5,m:.5,f:'nsewtb'})}});for(const t of[-2.3,2.3]){const E1=[];for(let e=a;e<=b;e++)E1.push(e);g.strip('pl',E1.map(e=>pt(l,e,X0,Z0,t-.02,5.3)),E1.map(e=>pt(l,e,X0,Z0,t+.02,5.3)),{pl:[.5,.5],c:'#1a1a1a'})}};
function paint(g,l,a,b,X0,Z0,up,L){const w=l.w/2,mk=(p,q,o,t)=>{const s=(e,k)=>[e[0]-e[4]*k,e[1]+.018+up,e[2]+e[3]*k];g.q('mk',s(p,o+t),s(q,o+t),s(q,o-t),s(p,o-t),[0,0,1,1],'#e6e3d8',[.3,0,0,0],[0,1,0])};const E1=[];for(let e=a;e<=b;e++){const p=pt(l,e,X0,Z0,0),i=Math.max(0,e-1),j=Math.min(l.n-1,e+1),dx=l.x[j]-l.x[i],dz=l.z[j]-l.z[i],q=hyp(dx,dz)||1;E1.push([p[0],p[1],p[2],dx/q,dz/q])}
 const lp=(p,q,t)=>p.map((v,k)=>mix(v,q[k],t));for(let k=0;k<E1.length-1;k++){const p=E1[k],q=E1[k+1],len=64;for(const s of[-1,1])mk(p,q,s*(w-.45),.08);if(l.r.fast){for(const s of[-1,1]){mk(p,q,s*1.6,.08);if(!L)for(const o of[w-4.2,w-7.8])for(let d=0;d<8;d++)mk(lp(p,q,d/8),lp(p,q,(d+.4)/8),s*o,.07)}}else if(!L)for(let d=0;d<8;d++)mk(lp(p,q,d/8),lp(p,q,(d+.5)/8),0,.06)}
 if(l.r.fast){const E2=E1.map(p=>p),f=(o,y)=>E2.map(p=>[p[0]-p[4]*o,p[1]+y+up,p[2]+p[3]*o]);g.strip('sf:concrete',f(-.3,0),f(-.12,.85),{s:2.4,c:'#b9b5ac',d:[0,1,0,0]});g.strip('sf:concrete',f(-.12,.85),f(.12,.85),{s:2.4,c:'#b9b5ac',d:[0,1,0,0]});g.strip('sf:concrete',f(.12,.85),f(.3,0),{s:2.4,c:'#b9b5ac',d:[0,1,0,0]})}}
function bridge(g,l,a,b,X0,Z0,L,up,rail,Y){const E1=[];for(let e=a;e<=b;e++)E1.push(e);const w=l.w/2+(rail?-.2:.5),ln=(o,y)=>E1.map(e=>pt(l,e,X0,Z0,o,y+up)),old=!l.r||!l.r.fast&&l.r.a.C.rich<.72,cls=rail&&old?'sf:brick':'sf:concrete',c=rail&&old?'#8f5a47':l.k==='lane'?'#a99c86':'#b3aea4',q={s:cls==='sf:brick'?1.8:2.4,c,d:[0,1,0,0]},hi=Y?.12:rail?1.05:l.k==='lane'?.95:1.05,dp=l.k==='lane'?.9:1.7;
 g.strip(cls,ln(-w,-dp),ln(-w,hi),q);g.strip(cls,ln(w,hi),ln(w,-dp),q);g.strip(cls,ln(w,-dp),ln(-w,-dp),{...q,c:'#6f6b64'});if(!L){g.strip(cls,ln(-w,hi),ln(-w+.32,hi),q);g.strip(cls,ln(w-.32,hi),ln(w,hi),q);g.strip(cls,ln(-w+.32,hi),ln(-w+.32,-.02),q);g.strip(cls,ln(w-.32,-.02),ln(w-.32,hi),q)}
 walk(l,a,b,X0,Z0,rail&&old?14:l.k==='lane'?16:36,(p,x,z)=>{const X=X0+p[0]/1000,Z=Z0+p[2]/1000,y=L?base(X,Z,60):ground(X,Z),d=p[1]-y;if(d<2.2||d>140)return;boxAt(g,cls,[p[0],0,p[2]],x,z,rail&&old?.75:l.k==='lane'?.5:1.1,w*(rail&&old?.98:.8),y-3,p[1]-dp+up,c,{s:q.s,d:[0,1,0,0],f:'nsew'})});
 if(rail&&old&&!L){/* arches: a flat vault is enough once there are piers under it */const r=5.2;walk(l,a,b,X0,Z0,14,(p,x,z,s,e)=>{const m=[p[0]+x*7,p[1],p[2]+z*7],y=ground(X0+m[0]/1000,Z0+m[2]/1000);if(p[1]-y<4.5||p[1]-y>40)return;for(const sd of[-1,1])for(let k=0;k<5;k++){const t0=PI*k/5,t1=PI*(k+1)/5,A2=t=>[m[0]-x*Math.cos(t)*6.3-z*sd*(w-.02),p[1]-dp-4.2+Math.sin(t)*4.2,m[2]-z*Math.cos(t)*6.3+x*sd*(w-.02)],T2=t=>[m[0]-x*Math.cos(t)*6.3-z*sd*(w-.02),p[1]-dp+.05,m[2]-z*Math.cos(t)*6.3+x*sd*(w-.02)],a0=A2(t0),a1=A2(t1),b0=T2(t0),b1=T2(t1);sd>0?g.q(cls,a0,a1,b1,b0,[0,0,1.4,1],c,[0,1,0,0]):g.q(cls,a1,a0,b0,b1,[0,0,1.4,1],c,[0,1,0,0])}})}}
/* the inside of a hill, and the wall you go in at */
function tunnel(g,l,a,b,X0,Z0,rail){const w=l.w/2+(rail?0:1.2),E1=[];for(let e=a;e<=b;e++)E1.push(e);const ln=(o,y)=>E1.map(e=>pt(l,e,X0,Z0,o,y)),q={s:2.4,c:'#8d8a84',d:[0,1,0,0]};g.strip('sf:concrete',ln(-w,4.2),ln(-w,-.2),q);g.strip('sf:concrete',ln(w,-.2),ln(w,4.2),q);g.strip('sf:concrete',ln(-w*.55,6.6),ln(-w,4.2),q);g.strip('sf:concrete',ln(w,4.2),ln(w*.55,6.6),q);g.strip('sf:concrete',ln(w*.55,6.6),ln(-w*.55,6.6),q);
 walk(l,a,b,X0,Z0,18,(p,x,z)=>{for(const s of[-1,1])boxAt(g,'em',[p[0]-z*s*w*.6,p[1]+6.35,p[2]+x*s*w*.6],x,z,.7,.1,0,.06,'#ffe2b0',{f:'b',d:[0,0,3.4,0]})});
 for(const[e,s]of[[a,-1],[b,1]]){const f=l.f[s<0?Math.max(0,e-1):Math.min(l.n-1,e)];if(f===2&&e!==0&&e!==l.n-1)continue;const p=pt(l,e,X0,Z0,0),n=pt(l,Math.min(l.n-1,Math.max(0,e+(s<0?1:-1))),X0,Z0,0),d=hyp(n[0]-p[0],n[2]-p[2])||1,x=(p[0]-n[0])/d,z=(p[2]-n[2])/d,c='#a39c8f',o={s:2.4,d:[0,1,0,0]},P=(u)=>[p[0]-z*u,p[1],p[2]+x*u];for(const u of[-1,1])boxAt(g,'sf:ashlar',P(u*(w+4.5)),x,z,1.2,4.5,-3,11,c,o);boxAt(g,'sf:ashlar',p,x,z,1.2,w,6.4,11,c,{...o,f:'nsewtb'})}}
/* ---------- what grows ----------
   seven numbers a tree: x y z kind size turn shade */
function trees(L,X0,Z0,S,W0,FA,H,n,pa,lk,C,R){const o=[],sp=L?15:7.4,N=Math.floor(S*1000/sp),M=65,cm=S*1000/64,rd=R?R.RD:[],rv=R?R.RV:[],cu=[[186,150],[128,150,68]];const hAt=(x,z)=>{const a=cl(x/cm,0,63.999),b=cl(z/cm,0,63.999),i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,q=(j+1)*n+i+1;return u+v<1?H[q]+(H[q+1]-H[q])*u+(H[q+n]-H[q])*v:H[q+n+1]+(H[q+n]-H[q+n+1])*(1-u)+(H[q+1]-H[q+n+1])*(1-v)};
 const i0=Math.round(X0/S)*N,j0=Math.round(Z0/S)*N;
 const clear=(X,Z,m)=>{for(let k=0;k<rd.length;k+=2){const l=rd[k],i=rd[k+1],ox=dX(X-l.x[i]),oz=Z-l.z[i],dx=l.x[i+1]-l.x[i],dz=l.z[i+1]-l.z[i],t=cl((ox*dx+oz*dz)/(dx*dx+dz*dz||1),0,1);if(hyp(ox-dx*t,oz-dz*t)*1000<l.w/2+m)return false}for(let k=0;k<rv.length;k+=2){const l=rv[k],i=rv[k+1],ox=dX(X-l.x[i]),oz=Z-l.z[i],dx=l.x[i+1]-l.x[i],dz=l.z[i+1]-l.z[i],t=cl((ox*dx+oz*dz)/(dx*dx+dz*dz||1),0,1);if(hyp(ox-dx*t,oz-dz*t)*1000<l.W[i]/2+m*.6)return false}return true};
 const HS=pa?houseSpots(X0,Z0,S):[];const byHouse=(x,z,m)=>{for(const h of HS)if(Math.abs(h[0]-x)<h[2]+m&&Math.abs(h[1]-z)<h[2]+m)return true;return false};
 const b0=bio(X0+S/2,Z0+S/2),K=TB[b0?b0.k:'forest']||TB.forest,hedge=pa&&!L&&pa.cs===0&&pa.ar!=='bloc'&&pa.c&&pa.b&&pa.b.k!=='steppe';
 for(let b=0;b<N;b++)for(let a=0;a<N;a++){const h1=h01(i0+a,j0+b,601),h2=h01(i0+a,j0+b,602);const x=(a+.5+(h1-.5)*.86)*sp,z=(b+.5+(h2-.5)*.86)*sp,ga=Math.min(63,Math.floor(x/cm)),gb=Math.min(63,Math.floor(z/cm)),k=gb*M+ga,w=W0[k],f=FA[k],h3=h01(i0+a,j0+b,603);let kd=-1,s=1;
  if(w>.04&&h3<w*.86){kd=K[Math.floor(h01(i0+a,j0+b,604)*K.length)];s=.75+.5*h1}
  else if(f>.3&&pa){const e=field(pa,(X0-pa.pi*PS)*1000+x,(Z0-pa.pj*PS)*1000+z);if(e[1]<3.6&&h3<(hedge?.10:.035)){kd=hedge?K[Math.floor(h2*K.length)]:K[0];s=.8+.4*h1}else if(pa.cs===1&&e[0]>.45&&e[0]<.8&&!L&&e[1]>4&&(a+b)%1===0&&h3<.8){kd=12;s=.8+.2*h1}else if(pa.cs===3&&e[0]>.5&&e[1]>3&&!L&&h3<.7){kd=e[0]>.75?5:14;s=.6+.2*h1}}
  else if(w<=.04&&f<.7&&h3<.010+TREE[b0?b0.k:'forest']*.05){kd=K[Math.floor(h2*K.length)];s=.6+.5*h1}
  if(kd<0)continue;const y=hAt(x,z);if(y<1.6)continue;const X=X0+x/1000,Z=Z0+z/1000;if(C.length&&T.built(X,Z,C)>.35)continue;if(!L&&!clear(X,Z,4.5)||byHouse(x,z,4))continue;o.push(x,y-.08,z,kd,s*(L?1.15:1),h2*6.283,.84+.32*h3)}
 // hedges: bushes in a row
 if(hedge)for(let b=0;b<128;b++)for(let a=0;a<128;a++){const x=(a+.5)*4,z=(b+.5)*4,k=Math.floor(z/8)*M+Math.floor(x/8);if(FA[k]<.35||W0[k]>.3)continue;const u=(X0-pa.pi*PS)*1000+x,v=(Z0-pa.pj*PS)*1000+z,e=field(pa,u,v);if(e[1]>2.05||h01(i0+a,j0+b,606)<.12)continue;const y=hAt(x,z),X=X0+x/1000,Z=Z0+z/1000;if(y<1.6||!clear(X,Z,2.4)||byHouse(x,z,1)||C.length&&T.built(X,Z,C)>.35)continue;o.push(x,y-.12,z,15,.85+.3*h01(i0+a,j0+b,607),e[0]*6,.85+.25*h01(i0+a,j0+b,608))}
 return new Float32Array(o)}
/* ---------- villages and farms ---------- */
const housesOf=P=>{if(P.houses)return P.houses;const o=P.houses=[];if(!P.b||!P.c)return o;const r=rngOf('v'+wp(P.pi)+','+P.pj),st=T.style(P.ar),cs=near(P.hx,P.hz,2),n=P.vil;const ok=(X,Z,R1)=>{if(base(X,Z,300)<2.2)return false;if(cs.length&&T.flat(wrap(X),Z,cs)>.5)return false;for(const h of o)if(hyp(h.x-X,h.z-Z)*1000<(h.R+R1)*.92)return false;for(const l of P.lanes){const q=nearest(l,X,Z,1);if(q&&q.d<l.w/2+R1*.72)return false}for(const l of P.near||(P.near=lines(P.hx-1.1,P.hz-1.1,P.hx+1.1,P.hz+1.1,.2))){const q=nearest(l,X,Z,1);if(q&&q.d<l.w/2+R1+4)return false}for(const l of P.riv||(P.riv=rivers(P.hx-1.1,P.hz-1.1,P.hx+1.1,P.hz+1.1,.2))){const q=nearest(l,X,Z,1);if(q&&q.d<q.w/2+R1+8)return false}return true};
 const put=(X,Z,yaw,kind)=>{const b=T.home(st,r,kind,P.c);b.R=hyp(b.w,b.d)/2;if(!ok(X,Z,b.R))return false;b.x=X;b.z=Z;b.yaw=yaw;o.push(b);return true};
 if(n){const lm=T.home(st,r,'church',P.c);if(n>16){const a=r()*6.28;put(P.hx+Math.cos(a)*.035,P.hz+Math.sin(a)*.035,a,'church')}let left=n;const L=P.lanes.length?P.lanes:null;for(let row=0;row<3&&left>0;row++)for(let s=.012+.02*row;s<.62&&left>0;s+=.019+.012*r()+row*.01){if(!L){const a=r()*6.283,d=.02+.16*Math.sqrt(r());if(put(P.hx+Math.cos(a)*d,P.hz+Math.sin(a)*d,r()*6.28,'house'))left--;continue}for(const l of L){let e=0;while(e<l.n-2&&l.s[e+1]<s)e++;if(l.s[l.n-1]<s||l.f[e]===3)continue;const dx=l.x[e+1]-l.x[e],dz=l.z[e+1]-l.z[e],q=hyp(dx,dz)||1;for(const sd of[-1,1]){if(r()<.18+s*.9)continue;const off=(l.w/2+7+r()*7+row*26)/1000,X=l.x[e]-dz/q*sd*off,Z=l.z[e]+dx/q*sd*off;/* the front looks at the lane */if(put(X,Z,Math.atan2(dz/q*sd,-dx/q*sd),row===0&&s<.09&&r()<.4?'shop':'house'))left--}}}}
 for(let k=0;k<P.farms;k++){const X=(P.pi+.08+.84*r())*PS,Z=(P.pj+.08+.84*r())*PS,a=P.th/256*PI;if(wood(wrap(X),Z,TREE[P.b.k])>.3)continue;if(put(X,Z,a,'farm')){for(let e=0;e<1+r()*2;e++){const q=a+(r()<.5?0:PI/2),d=.028+.012*r(),v=r()*6.28;put(X+Math.cos(v)*d,Z+Math.sin(v)*d,q,'barn')}}}return o};
function houseSpots(X0,Z0,S){const o=[],p0=Math.floor((X0-.03)/PS),p1=Math.floor((X0+S+.03)/PS),q0=Math.floor((Z0-.03)/PS),q1=Math.floor((Z0+S+.03)/PS);for(let q=q0;q<=q1;q++)for(let p=p0;p<=p1;p++){const P=parishAt(p,q),d=(p-P.pi)*PS;for(const h of housesOf(P))o.push([(h.x+d-X0)*1000,(h.z-Z0)*1000,h.R])}return o}
function folk(g,L,X0,Z0,S,C){const box=[],p=Math.floor(X0/PS+1e-6),q=Math.floor(Z0/PS+1e-6);for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){if((a||b)&&L>1)0;const P=parishAt(p+a,q+b),d=(p+a-P.pi)*PS;for(const h of housesOf(P)){const x=h.x+d,z=h.z;if(x<X0||x>=X0+S||z<Z0||z>=Z0+S)continue;const y=L?base(x,z,60):Math.min(ground(x,z),ground(x+.004,z),ground(x-.004,z),ground(x,z+.004),ground(x,z-.004));T.emit(g,{...h,x:(x-X0)*1000,z:(z-Z0)*1000,y},L,box)}}return box}
return E}
