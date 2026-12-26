/* ============ THREE.JS ENGINE ============ */
/* Levels are still described with the small builder API below (box, quad, room...). Quads are collected
   per region, per 32 m chunk and per material, then turned into merged BufferGeometries so the scene is a
   few hundred draw calls with frustum culling. Lighting is real time: a hemisphere fill per area plus a
   pool of point lights that follows the player and picks the nearest level lights. */
const G={lmTry:+new URLSearchParams(location.search).get('lm')||0,qlog:window.__qlog?[]:null,qd:{},sun:{},zones:{},lmK:1,LK:7.6,HK:5.5,ok:false,regions:{},boxes:{},walls:{},lights:{},surf:{},tx:{},mats:{},rects:{},chars:[],q:'high'};
const lin=c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);
const QUALITY={
 low:{dpr:1,lights:6,bloom:false,msaa:0,std:false,shadowBlobs:true},
 medium:{dpr:1.5,lights:10,bloom:true,msaa:0,fxaa:true,std:true,env:true,grade:true,ao:true,aoS:10,bump:true,ssr:14,air:10},
 high:{dpr:2,lights:16,bloom:true,msaa:0,fxaa:true,std:true,env:true,grade:true,ao:true,aoS:16,bump:true,ssr:30,envc:true,air:18}
};
/* the look, in one place: emissive gain is compressed above 1 so signs and fixtures read as lit without
   blooming into fog; bloom only catches what is genuinely bright */
const LOOK={lsat:.5,exposure:1.05,hemi:3.2,fill:.5,env:{home:.6,con:.5,f13:.55,office:.7,station:.7,train:.75,under:.28},bloomStr:.17,bloomRad:.42,bloomThr:1.3,ao:1,sat:1.11,con:1.09,vig:.08,light:7.6,reach:1.3,bake:1.7,bakeFill:.13,bakeEnv:.5,sky:2.15,sun:1.75,skyHemi:.5,key:.2,exLo:.4,exHi:1.9};
/* ---- textures: every texture gets its own canvas; small non-repeating ones are packed into atlases later ---- */
function tex(key,w,h,paint){key=key.replace(/\|/g,'¦'); // '|' separates a material's name from its settings
 if(G.tx[key])return key;
 if(SURF[key]){G.tx[key]={c:null,w,h,rep:true,used:false,paint,sf:1};return key} // painted by the graphics card (07d_surface.js)
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');paint(x,w,h);
 G.tx[key]={c,w,h,rep:false,used:false,paint};return key;
}
/* a texture of its own (never the shared atlas) for meshes built outside the level builder, whose UVs span 0..1:
   handing them an atlased texture shows the whole atlas, every sign and poster in the game, on one door */
function soloTex(key){
 G.solo=G.solo||{};if(G.solo[key])return G.solo[key];const X=G.tx[key];if(!X)return null;const T=G.T;
 const c=document.createElement('canvas');c.width=X.w;c.height=X.h;X.paint(c.getContext('2d'),X.w,X.h);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=G.aniso;return G.solo[key]=t;
}
/* ---- geometry building ---- */
let BR=null;
function region(name,o){G.regions[name]={groups:{},fog:o.fog,fr:o.fr||[8,60],amb:null,day:!!o.day,lmPages:o.lmPages,lmCap:o.lmCap};G.ftag=G.ftag||{};G.ftag[name]=[];G.boxes[name]=[];G.walls[name]=[];G.lights[name]=[];G.surf[name]=[];G.zones[name]=[];BR=name}
/* build a part of a level in its own plan, then place it dx metres along x: the Halcyon is drawn on its plan and
   stands west of the con. Faces, lights, collision, floors and footstep tags are offset as they're made; the wall
   outlines, map rooms and doorways it registered are moved after (its walls only see its own doorways, in plan
   coordinates, while it's being built) */
function placed(dx,fn){const reg=BR,nW=G.walls[reg].length,nM=(MAPR[reg]||[]).length,D0=DOORS[reg]||[],o0=G.ox||0;G.ox=o0+dx;DOORS[reg]=[];
 try{fn()}finally{G.ox=o0}
 for(const w of G.walls[reg].slice(nW)){w[0]+=dx;w[2]+=dx}for(const r of(MAPR[reg]||[]).slice(nM)){r.x0+=dx;r.x1+=dx}
 for(const d of DOORS[reg]){if(d.o==='v')d.at+=dx;else d.c+=dx}DOORS[reg]=D0.concat(DOORS[reg])}
/* ---- visibility zones: a region can be cut into boxes ("the hotel lobby", "Hall A", "the car park"). Every face is
   filed under the zone it faces into, so its merged mesh never straddles two zones, and each zone lists the zones you
   can see from inside it. Standing in a zone (or within a metre of one) draws only those: the rest of a huge building
   isn't sent to the GPU at all. Faces outside every zone are always drawn. */
function zone(name,x0,z0,x1,z1,y0,y1,see,hub){G.zones[BR].push({n:name,hub:!!hub,x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1),y0,y1,see:see||[],v:(Math.abs(x1-x0)*Math.abs(z1-z0)*(y1-y0))})}
function zoneOf(reg,x,y,z,m){const Z=G.zones[reg];if(!Z||!Z.length)return -1;m=m||0;let b=-1,bv=1e30;for(let i=0;i<Z.length;i++){const q=Z[i];if(x>=q.x0-m&&x<=q.x1+m&&z>=q.z0-m&&z<=q.z1+m&&y>=q.y0-m&&y<q.y1+m&&q.v<bv){bv=q.v;b=i}}return b}
function zonesAt(reg,x,y,z,m){const Z=G.zones[reg],o=[];if(!Z)return o;for(let i=0;i<Z.length;i++){const q=Z[i];if(x>=q.x0-m&&x<=q.x1+m&&z>=q.z0-m&&z<=q.z1+m&&y>=q.y0-m&&y<q.y1+m)o.push(i)}return o}
/* dn: a ceiling fitting that shines downward (see the bake) */
function addLight(x,y,z,col,range,inten,dn){if(typeof col==='string')col=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)/255);/* one lamp without a colour blacks out everything that shines in the place */G.lights[BR].push([x+(G.ox||0),y,z,col[0],col[1],col[2],range,inten||1,dn?1:0])}
function grp(m,cx,cz,cy,n,pts){
 const R=G.regions[BR],t=m.t||'white',kind=m.glass?'glass':m.e?'emit':(m.cut?'cut':'lit');if(m.e&&m.cut)CUTGLOW[t]=1;
 // plain surfaces have no texture, so their texture coordinates are free to carry roughness and metalness: every plain
 // thing in a room, matt or chrome, is then one material and one draw
 const plain=kind==='lit'&&t==='white',prof=m.e?'':plain?'rm':(m.r!==undefined?m.r:.85)+':'+(m.m||0);
 let zi=G.zones[BR]&&G.zones[BR].length?zoneOf(BR,cx+n[0]*.3,cy+n[1]*.3,cz+n[2]*.3):-1;
 // a big face that runs through more than one zone (one floor under three rooms) must not vanish from any of them
 if(zi>=0&&pts)for(const p of pts){const q=[cx+(p[0]-cx)*.9+n[0]*.3,cy+(p[1]-cy)*.9+n[1]*.3,cz+(p[2]-cz)*.9+n[2]*.3];if(zoneOf(BR,q[0],q[1],q[2])!==zi){zi=-1;break}}
 // the skyline is thousands of small far things seen all at once: big cells, few draws
 const cs=BR==='f13'&&zi<0?480:t[0]==='c'&&t.startsWith('city')?384:zi>=0?96:64,k=zi+'~'+Math.floor(cx/cs)+','+Math.floor(cz/cs)+'|'+t+'|'+kind+'|'+prof;
 const g=R.groups[k]||(R.groups[k]={t,kind,prof,zi,r:m.r,m:m.m||0,d:new Float32Array(GV*24),nv:0,fq:[],fn:[]});g.rm=plain?[m.r!==undefined?m.r:.85,m.m||0]:null;return g;
}
/* a group's corners sit in one growing block of numbers, GV to a corner: position, normal, texture place, colour,
   lightmap place, bevel. fn says how many corners each face has (4 or 3), fq which lightmap patch it was given */
const GV=17;
function gput(g,x,y,z,nx,ny,nz,u,v,r,gn,b,s,t,b0,b1,b2,b3){let i=g.nv++*GV,d=g.d;if(i+GV>d.length){d=new Float32Array(d.length*2);d.set(g.d);g.d=d}
 d[i]=x;d[i+1]=y;d[i+2]=z;d[i+3]=nx;d[i+4]=ny;d[i+5]=nz;d[i+6]=u;d[i+7]=v;d[i+8]=r;d[i+9]=gn;d[i+10]=b;d[i+11]=s;d[i+12]=t;d[i+13]=b0;d[i+14]=b1;d[i+15]=b2;d[i+16]=b3}
const mix4=(q,s,t,i)=>(q[0][i]*(1-s)+q[1][i]*s)*(1-t)+(q[3][i]*(1-s)+q[2][i]*s)*t;
const QS=[0,1,1,0],QT=[0,0,1,1];
/* a patch of lightmap shared by many faces: w x h metres, at least mw x mh texels. One for each zone it turns up in */
const lmShare=(o,z)=>{const k=BR+z;if(o.k!==k){o.k=k;const Q=G.qd[BR]||(G.qd[BR]=[]);o.i=(o.ids=o.ids||{})[k];if(o.i===undefined)o.i=o.ids[k]=Q.push({w:o.w*G.lmK,h:o.h*G.lmK,z,mw:o.mw,mh:o.mh})-1}return o.i};
function quad(a,b,c,d,m,uw,vh){
 if(G.ox){a=[a[0]+G.ox,a[1],a[2]];b=[b[0]+G.ox,b[1],b[2]];c=[c[0]+G.ox,c[1],c[2]];d=[d[0]+G.ox,d[1],d[2]]}
 const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];
 let nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0];const nl=Math.hypot(nx,ny,nz);
 if(!(nl>1e-7))return; // zero-area quads give NaN normals, which bloom smears across the screen
 nx/=nl;ny/=nl;nz/=nl;
 const cx=(a[0]+c[0])/2,cz=(a[2]+c[2])/2;const g=grp(m,cx,cz,(a[1]+c[1])/2,[nx,ny,nz],(Math.hypot(e1[0],e1[2])>3||Math.hypot(e2[0],e2[2])>3)?[a,b,c,d]:null);
 const T=G.tx[m.t||'white'];if(T){T.used=true;if(uw>1.01||vh>1.01||uw<0||vh<0)T.rep=true;if(m.cut)T.cut=1}
 // painted surfaces are laid out in world space at their true size, so courses, boards and stripes run on across every
 // doorway and join; the ones made to fit (coffers) get a whole number of tiles instead
 let u0=0,v0=0;const SF=!m.e&&SURF[m.t];if(SF){const l1=Math.hypot(e1[0],e1[1],e1[2]),l2=Math.hypot(e2[0],e2[1],e2[2]),k=m.s;uw=l1*k;vh=l2*k;
  if(SF.fit){uw=Math.max(1,Math.round(uw));vh=Math.max(1,Math.round(vh))}else{u0=(a[0]*e1[0]+a[1]*e1[1]+a[2]*e1[2])/l1*k;v0=(a[0]*e2[0]+a[1]*e2[1]+a[2]*e2[2])/l2*k;u0-=Math.floor(u0);v0-=Math.floor(v0)}}
 const col=m.c||[1,1,1];const gk0=m.e?(m.k!==undefined?m.k:(m.t==='white'||!m.t?1.9:1.05)):1,gk=gk0>1?1+(gk0-1)*.3:gk0;
 const lc=[lin(col[0])*gk,lin(col[1])*gk,lin(col[2])*gk];
 // breakpoints along the vertical edge so walls darken towards the floor (cheap baked AO)
 let ss=[0,1],ts=[0,1];
 const vert=Math.abs(ny)<.5&&!m.e&&!m.glass&&G.ao!==undefined;
 if(vert){const vAx=Math.abs(e2[1])>=Math.abs(e1[1])?2:1,ev=vAx===2?e2:e1,y0=vAx===2?a[1]:a[1];
  const br=[0,1];for(const yy of[G.ao+.3,G.ao+1.1]){const t=(yy-y0)/(ev[1]||1e-9);if(t>.02&&t<.98)br.push(t)}br.sort((p,q)=>p-q);if(vAx===2)ts=br;else ss=br}
 // a fourth corner off the parallelogram bends the face to meet it; G.vn / G.quv (set by pq) give the corners their own
 // normals, so curved things shade round, and their own place in the picture
 const vn=G.vn,qv=G.quv,ex=[c[0]-a[0]-e1[0]-e2[0],c[1]-a[1]-e1[1]-e2[1],c[2]-a[2]-e1[2]-e2[2]],bend=Math.abs(ex[0])+Math.abs(ex[1])+Math.abs(ex[2])>1e-3;
 // every lit quad gets its own patch in the region's lightmap (packed later); (s,t) place each vertex inside it
 if(G.qlog)G.qlog.push([BR,nx,ny,nz,nx*a[0]+ny*a[1]+nz*a[2],Math.min(a[0],b[0],c[0],d[0]),Math.min(a[1],b[1],c[1],d[1]),Math.min(a[2],b[2],c[2],d[2]),Math.max(a[0],b[0],c[0],d[0]),Math.max(a[1],b[1],c[1],d[1]),Math.max(a[2],b[2],c[2],d[2]),(m.t||'white')+(m.e?'*':'')+(m.glass?'g':'')+(m.cut?'c':'')+(m.c?m.c.join(','):'')]);
 // (the faces of something round share one patch, unrolled: G.lms says whose, and where in it each corner is)
 const lit=!m.e&&!m.glass,ls=lit?G.lms:null,lmq=ls?lmShare(ls.o,g.zi):lit?(G.qd[BR]||(G.qd[BR]=[])).push({w:Math.hypot(e1[0],e1[1],e1[2])*G.lmK,h:Math.hypot(e2[0],e2[1],e2[2])*G.lmK,z:g.zi})-1:-1;
 // foliage cut-outs are one double-sided face: a normal of length 2 tells the baker to light both sides
 const nk=m.cut?2:1,bw=Math.hypot(e1[0],e1[1],e1[2])*1000,bh=Math.hypot(e2[0],e2[1],e2[2])*1000,be=G.be&&!vn&&!m.e&&!m.cut&&!m.glass&&bw<32000&&bh<32000&&bw>8&&bh>8;
 const rm=g.rm,lcs=ls&&ls.c;
 for(let i=0;i<ss.length-1;i++)for(let j=0;j<ts.length-1;j++){g.fq.push(lmq);g.fn.push(4);
  for(let w=0;w<4;w++){const s=ss[i+QS[w]],t=ts[j+QT[w]],k=bend?s*t:0,y=a[1]+e1[1]*s+e2[1]*t+ex[1]*k,ao=vert?(.84+.16*Math.min(1,Math.max(0,(y-G.ao)/1.1))):1;
   let X=nx*nk,Y=ny*nk,Z=nz*nk;if(vn){X=mix4(vn,s,t,0);Y=mix4(vn,s,t,1);Z=mix4(vn,s,t,2);const l=Math.hypot(X,Y,Z)||1;X/=l;Y/=l;Z/=l}
   gput(g,a[0]+e1[0]*s+e2[0]*t+ex[0]*k,y,a[2]+e1[2]*s+e2[2]*t+ex[2]*k,X,Y,Z,rm?rm[0]:qv?mix4(qv,s,t,0):u0+uw*s,rm?rm[1]:qv?mix4(qv,s,t,1):v0+vh*t,lc[0]*ao,lc[1]*ao,lc[2]*ao,lcs?mix4(lcs,s,t,0):s,lcs?mix4(lcs,s,t,1):t,be?s*bw:0,be?t*bh:0,be?bw:0,be?bh:0)}}
}
/* a single triangle (gables, spires, hips): quads above can only be parallelograms. UVs run along a->b and a->c */
function tri(a,b,c,m,uw,vh){
 if(G.ox){a=[a[0]+G.ox,a[1],a[2]];b=[b[0]+G.ox,b[1],b[2]];c=[c[0]+G.ox,c[1],c[2]]}
 const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
 let nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0];const nl=Math.hypot(nx,ny,nz);if(!(nl>1e-7))return;nx/=nl;ny/=nl;nz/=nl;
 const g=grp(m,(a[0]+b[0]+c[0])/3,(a[2]+b[2]+c[2])/3,(a[1]+b[1]+c[1])/3,[nx,ny,nz]);const T=G.tx[m.t||'white'];if(T){T.used=true;if(uw>1.01||vh>1.01)T.rep=true}
 uw=uw===undefined?1:uw;vh=vh===undefined?1:vh;
 const col=m.c||[1,1,1],gk0=m.e?(m.k!==undefined?m.k:(m.t==='white'||!m.t?1.9:1.05)):1,gk=gk0>1?1+(gk0-1)*.3:gk0,lc=[lin(col[0])*gk,lin(col[1])*gk,lin(col[2])*gk];
 if(G.qlog)G.qlog.push([BR,nx,ny,nz,nx*a[0]+ny*a[1]+nz*a[2],Math.min(a[0],b[0],c[0]),Math.min(a[1],b[1],c[1]),Math.min(a[2],b[2],c[2]),Math.max(a[0],b[0],c[0]),Math.max(a[1],b[1],c[1]),Math.max(a[2],b[2],c[2]),(m.t||'white')+(m.e?'*':'')+(m.glass?'g':'')+'t']);
 const lit=!m.e&&!m.glass,ls=lit?G.lms:null,lmq=ls?lmShare(ls.o,g.zi):lit?(G.qd[BR]||(G.qd[BR]=[])).push({w:Math.hypot(...e1)*G.lmK,h:Math.hypot(...e2)*G.lmK,z:g.zi})-1:-1,nk=m.cut?2:1;
 const vn=G.vn,qv=G.quv,SF=!m.e&&SURF[m.t],ax=Math.abs(nx)>.6?0:Math.abs(ny)>.6?1:2;
 g.fq.push(lmq);g.fn.push(3);for(let vi=0;vi<3;vi++){const p=vi===0?a:vi===1?b:c,s=vi===1?1:0,t=vi===2?1:0,v=vn&&vn[vi],rm=g.rm;
  gput(g,p[0],p[1],p[2],v?v[0]:nx*nk,v?v[1]:ny*nk,v?v[2]:nz*nk,rm?rm[0]:qv?qv[vi][0]:SF?(ax===0?p[2]:p[0])*m.s:uw*s,rm?rm[1]:qv?qv[vi][1]:SF?(ax===1?p[2]:p[1])*m.s:vh*t,lc[0],lc[1],lc[2],ls?ls.c[vi][0]:s,ls?ls.c[vi][1]:t,0,0,0,0)}
}
function colBox(x0,z0,x1,z1,y0,y1){const o=G.ox||0;G.boxes[BR].push([Math.min(x0,x1)+o,Math.min(z0,z1),Math.max(x0,x1)+o,Math.max(z0,z1),y0,y1])}
/* a box in a floorboard material is joinery, not flooring: it gets solid timber (mt's fx), with the grain along the
   longer side of each face */
function box(x0,y0,z0,x1,y1,z1,m,o){
 o=o||{};const fx=q=>q.fx||q,s=fx(m.side||m),t=o.walk?(m.top||m):fx(m.top||m),bt=fx(m.bottom||m);
 const W=x1-x0,H=y1-y0,D=z1-z0,be0=G.be;
 // furniture-sized boxes get their edges rounded off in the shader (see USE_BEV)
 G.be=G.ao===undefined&&!o.sharp&&(W<2.5)+(H<2.5)+(D<2.5)+(Math.max(W,H,D)<4.6)>=2;
 const f=(a,b,c,d,w,h,q)=>{const k=q.s||.5;if(q.gr&&h>w*1.15)quad(b,c,d,a,q,h*k,w*k);else quad(a,b,c,d,q,w*k,h*k)};
 if(!o.nf){
 if(!o.nz1)f([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],W,H,s);
 if(!o.nz0)f([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],W,H,s);
 if(!o.nx1)f([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],D,H,s);
 if(!o.nx0)f([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],D,H,s);
 }
 if(!o.nt)f([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],W,D,t);
 if(o.b)f([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],W,D,bt);
 G.be=be0;
 if(o.col!==false&&H>.1)colBox(x0,z0,x1,z1,y0,y1);
 if(o.walk){surf(x0,z0,x1,z1,y1);ftag(x0,z0,x1,z1,y1,t)}
}
function panel(cx,y,cz,w,h,dir,m){
 const hw=w/2;
 if(dir==='s')quad([cx-hw,y,cz],[cx+hw,y,cz],[cx+hw,y+h,cz],[cx-hw,y+h,cz],m,1,1);
 if(dir==='n')quad([cx+hw,y,cz],[cx-hw,y,cz],[cx-hw,y+h,cz],[cx+hw,y+h,cz],m,1,1);
 if(dir==='e')quad([cx,y,cz+hw],[cx,y,cz-hw],[cx,y+h,cz-hw],[cx,y+h,cz+hw],m,1,1);
 if(dir==='w')quad([cx,y,cz-hw],[cx,y,cz+hw],[cx,y+h,cz+hw],[cx,y+h,cz-hw],m,1,1);
}
/* every floor remembers what it's made of, so footsteps can sound like it */
function ftag(x0,z0,x1,z1,y,m,st){const o=G.ox||0;if(G.ftag&&G.ftag[BR]&&m)G.ftag[BR].push([Math.min(x0,x1)+o,Math.min(z0,z1),Math.max(x0,x1)+o,Math.max(z0,z1),y,m.t||'white',st?1:0,m.m||0])}
function floorQ(x0,z0,x1,z1,y,m){ftag(x0,z0,x1,z1,y,m);quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],m,(x1-x0)*m.s,(z1-z0)*m.s)}
/* a ceiling is what makes a room: the light baker bounces light between it and the floor below (07c, roomScan) */
function roomOf(x0,z0,x1,z1,y,y0){(G.ceils=G.ceils||{})[BR]=G.ceils[BR]||[];G.ceils[BR].push([Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1),y,y0])}
function ceilQ(x0,z0,x1,z1,y,m){const o=G.ox||0;roomOf(x0+o,z0,x1+o,z1,y);quad([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],m,(x1-x0)*m.s,(z1-z0)*m.s)}
function cross(x,y,z,w,h,m){const hw=w/2;
 quad([x-hw,y,z],[x+hw,y,z],[x+hw,y+h,z],[x-hw,y+h,z],m,1,1);quad([x+hw,y,z],[x-hw,y,z],[x-hw,y+h,z],[x+hw,y+h,z],m,1,1);
 quad([x,y,z+hw],[x,y,z-hw],[x,y+h,z-hw],[x,y+h,z+hw],m,1,1);quad([x,y,z-hw],[x,y,z+hw],[x,y+h,z+hw],[x,y+h,z-hw],m,1,1)}
/* walkable surfaces: flat or ramp (ya at min coord of ax, yb at max) */
function surf(x0,z0,x1,z1,y){const o=G.ox||0;G.surf[BR].push({x0:Math.min(x0,x1)+o,z0:Math.min(z0,z1),x1:Math.max(x0,x1)+o,z1:Math.max(z0,z1),y})}
function ramp(x0,z0,x1,z1,ya,yb,ax){const o=G.ox||0;G.surf[BR].push({x0:x0+o,z0,x1:x1+o,z1,ya,yb,ax})}
/* stairs: dir = direction of ascent: 'x+','x-','z+','z-' */
function stairs(x0,z0,x1,z1,y0,y1,dir,m,o){
 o=o||{};const n=Math.max(2,Math.round((y1-y0)/.19)),dh=(y1-y0)/n;const ax=dir[0],up=dir[1]==='+';
 const L=ax==='x'?x1-x0:z1-z0,dl=L/n;const nose=o.nose||MT.plain('#2a2230');
 for(let i=0;i<n;i++){const top=y0+(i+1)*dh;const a=up?i*dl:L-(i+1)*dl;
  if(ax==='x'){box(x0+a,o.solid===false?top-.12:y0,z0,x0+a+dl,top,z1,m,{col:false,nz0:o.sides?0:1,nz1:o.sides?0:1});const ex=up?x0+a:x0+a+dl;box(ex-.025,top-.03,z0,ex+.025,top+.005,z1,nose,{col:false,nz0:1,nz1:1})}
  else{box(x0,o.solid===false?top-.12:y0,z0+a,x1,top,z0+a+dl,m,{col:false,nx0:o.sides?0:1,nx1:o.sides?0:1});const ez=up?z0+a:z0+a+dl;box(x0,top-.03,ez-.025,x1,top+.005,ez+.025,nose,{col:false,nx0:1,nx1:1})}}
 ftag(x0,z0,x1,z1,Math.max(y0,y1),m.top||m,1);
 // a solid flight can't be walked into from behind or the side: stepped blocks under it, each no higher than the
 // lowest tread above it, so someone climbing never touches them. A floating flight (open risers) gets a slab of
 // collision just under its treads instead: you can still walk under it where there's headroom, but not into it
 if(o.noCol!==true&&Math.abs(y1-y0)>.7){const k=Math.max(4,Math.ceil(L/1.2)),lo=Math.min(y0,y1);for(let i=0;i<k;i++){const a0=i/k,a1=(i+1)/k;
   // a hand's breadth below the treads, so a long stride up a steep flight never catches the next block
   const hr=(up?y0+(y1-y0)*a0:y0+(y1-y0)*(1-a1))-lo;if(hr<.6)continue;const h=hr-.1,b0=o.solid===false?Math.max(lo,lo+h-.35):lo;
   if(ax==='x')colBox(x0+L*a0,z0,x0+L*a1,z1,b0,lo+h);else colBox(x0,z0+L*a0,x1,z0+L*a1,b0,lo+h)}}
 if(ax==='x')ramp(x0,z0,x1,z1,up?y0:y1,up?y1:y0,'x');else ramp(x0,z0,x1,z1,up?y0:y1,up?y1:y0,'z');
}
function slab(x0,z0,x1,z1,y,th,m,mu){floorQ(x0,z0,x1,z1,y,m);ceilQ(x0,z0,x1,z1,y-th,mu||m);const e=mu||m;
 quad([x0,y-th,z1],[x1,y-th,z1],[x1,y,z1],[x0,y,z1],e,1,1);quad([x1,y-th,z0],[x0,y-th,z0],[x0,y,z0],[x1,y,z0],e,1,1);
 quad([x1,y-th,z1],[x1,y-th,z0],[x1,y,z0],[x1,y,z1],e,1,1);quad([x0,y-th,z0],[x0,y-th,z1],[x0,y,z1],[x0,y,z0],e,1,1);surf(x0,z0,x1,z1,y)}
function railing(x0,z0,x1,z1,y,o){o=o||{};const h=o.h||1.05,m=o.m||MT.brass,g=o.glass;
 const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),n=Math.max(1,Math.round(L/1.2));const y2=o.y2!==undefined?o.y2:y;
 for(let i=0;i<=n;i++){const t=i/n,px=x0+dx*t,pz=z0+dz*t,py=y+(y2-y)*t;box(px-.035,py,pz-.035,px+.035,py+h,pz+.035,m,{col:false,nt:1})}
 const ya=y+h,yb=y2+h,hx_=dx===0?.05:0,hz=dz===0?.05:0;
 if(y===y2){box(Math.min(x0,x1)-hx_,ya-.06,Math.min(z0,z1)-hz,Math.max(x0,x1)+hx_,ya,Math.max(z0,z1)+hz,m,{col:false});
  if(g){const gx=dx===0?.012:0,gz=dz===0?.012:0;box(Math.min(x0,x1)-gx,y+.08,Math.min(z0,z1)-gz,Math.max(x0,x1)+gx,ya-.08,Math.max(z0,z1)+gz,g,{col:false,nt:1})}
  else{box(Math.min(x0,x1)-hx_/2,y+h*.5-.02,Math.min(z0,z1)-hz/2,Math.max(x0,x1)+hx_/2,y+h*.5+.02,Math.max(z0,z1)+hz/2,m,{col:false});box(Math.min(x0,x1)-hx_/2,y+.12,Math.min(z0,z1)-hz/2,Math.max(x0,x1)+hx_/2,y+.16,Math.max(z0,z1)+hz/2,m,{col:false})}}
 else{for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n;const p0=[x0+dx*t0,ya+(yb-ya)*t0,z0+dz*t0],p1=[x0+dx*t1,ya+(yb-ya)*t1,z0+dz*t1];
  const bx0=Math.min(p0[0],p1[0])-hx_,bx1=Math.max(p0[0],p1[0])+hx_,bz0=Math.min(p0[2],p1[2])-hz,bz1=Math.max(p0[2],p1[2])+hz,my=(p0[1]+p1[1])/2;box(bx0,my-.06,bz0,bx1,my,bz1,m,{col:false})}}
 colBox(x0-hx_,z0-hz,x1+hx_,z1+hz,Math.min(y,y2)-(o.under||0),Math.max(ya,yb)+.3);
}
/* ---- renderer ---- */
function glInit(cv){
 if(!window.THREE||window.__test)return false;
 const T=THREE;
 let r=null;try{r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',stencil:false,reverseDepthBuffer:!window.__noRevZ})}catch(e){console.warn(e)}
 if(!r||!r.capabilities)return false;
 /* reversed depth into a 32-bit float buffer: near-uniform precision out to the skyline, so far-off signs, decals and
    facade skins stop shimmering against the wall behind them. r170 asks for the wrong clip range when it switches this
    on, so set ZERO_TO_ONE ourselves (the state only changes once). Without EXT_clip_control it quietly stays off. */
 G.revZ=!!r.capabilities.reverseDepthBuffer;
 if(G.revZ){try{const ext=r.extensions.get('EXT_clip_control'),dep=r.state.buffers.depth,gl=r.getContext(),R0=r.render.bind(r);
  // asking the card for its clear depth makes the browser wait for it: remember what was last set instead
  let clr=1;const cd=gl.clearDepth;gl.clearDepth=v=>{clr=v;cd.call(gl,v)};
  // only the view itself renders reversed (G.revZOn, set by render()); the bake, environment maps and shadow cubes keep
  // the ordinary depth they were tuned for. r170 gets the clip range and clear depth wrong when the mode flips, so every
  // render re-asserts both (cheap GL calls)
  r.render=(sc,cam)=>{const on=!!G.revZOn;dep.setReversed(on);ext.clipControlEXT(ext.LOWER_LEFT_EXT,on?ext.ZERO_TO_ONE_EXT:ext.NEGATIVE_ONE_TO_ONE_EXT);if(clr!==(on?0:1)){dep.setClear(.5);dep.setClear(1)}R0(sc,cam)};
  dep.setReversed(false);ext.clipControlEXT(ext.LOWER_LEFT_EXT,ext.NEGATIVE_ONE_TO_ONE_EXT)}catch(e){console.warn(e);G.revZ=false}}
 r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.NeutralToneMapping||T.ACESFilmicToneMapping;r.toneMappingExposure=LOOK.exposure;
 G.r=r;G.cv=cv;G.T=T;
 // the tone curve. The stock one takes the weakest channel away from everything dark, which turns every shadow in a warm
 // room magenta and every dark carpet violet. This one keeps the hue: a toe on brightness, a long soft shoulder
 {const C=T.ShaderChunk,a=C.tonemapping_pars_fragment,b=a.replace('float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;','float lm = dot( color, vec3( .2126, .7152, .0722 ) );').replace('color -= offset;','color *= lm / ( lm + .016 ) * 1.04;').replace('0.8 - 0.04','0.62').replace('Desaturation = 0.15','Desaturation = 0.22');if(a===b)console.warn('tone curve not patched');C.tonemapping_pars_fragment=b}
 // the level was lit with a bounded (1-d/R)^2 falloff; keep that look instead of inverse-square,
 // which blows out ceilings that sit right next to their lights
 // a bump-mapped face seen exactly edge-on divides nought by nought in the library, and one such pixel in a room's
 // reflection map turns everything in the room black: keep the plain normal there, and let nothing invalid out of any material
 {const C=T.ShaderChunk,b0=C.bumpmap_pars_fragment,o0=C.opaque_fragment,b1=b0.replace('return normalize( abs( fDet ) * surf_norm - vGrad );','vec3 bmN = abs( fDet ) * surf_norm - vGrad;\n\t\tfloat bmL = dot( bmN, bmN );\n\t\treturn bmL > 0. ? bmN / sqrt( bmL ) : surf_norm;'),
   o1=o0.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','if( ! ( dot( abs( outgoingLight ), vec3( 1. ) ) < 6e4 ) ) outgoingLight = vec3( 0. );\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );');
  if(b0===b1||o0===o1)console.warn('normals: shader chunks not patched');C.bumpmap_pars_fragment=b1;C.opaque_fragment=o1}
 T.ShaderChunk.lights_pars_begin=T.ShaderChunk.lights_pars_begin.replace('float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );','float x_ = saturate( 1.0 - lightDistance / max( cutoffDistance, 0.001 ) ); return x_ * x_; float distanceFalloff = 1.0;');
 // baked lightmaps are stored as 8-bit RGBM (rgb * a * range): decode where three reads the lightmap
 T.ShaderChunk.lights_fragment_maps=T.ShaderChunk.lights_fragment_maps.replace('vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;','vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapTexel.a * '+BAKE.rgbm.toFixed(1)+' * lightMapIntensity;');
 // the sky term (places with a clock): a baked page of how much open sky each texel sees, lit by the time of day,
 // and the fog on those surfaces leans to the daylight haze, so outdoors looks like outdoors from either side of the glass
 {const a=T.ShaderChunk.lights_fragment_maps,b=a.replace('irradiance += lightMapIrradiance;',`
	#ifdef USE_LM2
		vec4 lm2 = texture2D( skyMap, vLightMapUv );
		// evenings are pools of lamplight with the dark let back in between them
		if( moodC.w > 0. ) lightMapIrradiance *= moodC.rgb * clamp( pow( max( dot( lightMapIrradiance, vec3( .3, .59, .11 ) ), .001 ) * moodR, moodC.w ), .12, 1.7 );
	#endif
	#ifdef USE_DIRMAP
		// which way this texel's light comes from, across the surface (see bakeLight): lights relief from the right side
		vec2 dG = ( lm2.ba * 2. - 1. ) * DIRMAX;
		vec3 dU = abs( wNg.y ) < .9 ? vec3( 0., 1., 0. ) : vec3( 0., 0., 1. ), dT = normalize( cross( dU, wNg ) ), dB = cross( wNg, dT ), dW = dT * dG.x + dB * dG.y;
		#if defined( USE_SURF ) || defined( USE_BEV )
			lightMapIrradiance *= clamp( 1. + dot( wNs, dW ) + ( dot( wNs, wNg ) - 1. ) * .8, .1, 2.4 );
		#endif
		{	PhysicalMaterial bm = material; bm.roughness = max( bm.roughness, .22 );
			vec3 bL = normalize( ( viewMatrix * vec4( dW + wNg * .8, 0. ) ).xyz );
			// a slope turned away from the eye or the lamp has no highlight (unclamped, the two near-zero cosines there divide into a white flare)
			reflectedLight.directSpecular += lightMapIrradiance * min( BRDF_GGX( bL, geometryViewDir, normal, bm ), vec3( 5. ) ) * smoothstep( 0., .3, dot( normal, bL ) ) * smoothstep( 0., .12, dot( normal, geometryViewDir ) ) * ( .25 + .75 * min( length( dG ), 1. ) ) * 1.6; }
	#endif
	#ifdef USE_SKYMAP
		skyV = lm2.r;
		vec3 skyI = skyV * ( .4 + .6 * skyV ) * skyCol;
		#ifdef USE_SURF
			skyI *= .7 + .3 * wNs.y / max( abs( wNg.y ), .35 ) * sign( wNg.y + .001 ) * step( .35, abs( wNg.y ) ) + .3 * step( abs( wNg.y ), .35 );
		#endif
		lightMapIrradiance += skyI;
		#ifdef USE_SUNMAP
			float sunV = lm2.g;
			#ifdef USE_SUNRT
				sunV = sunLive( vWP, wNg, lm2.g );
			#endif
			#ifdef USE_SURF
				lightMapIrradiance += sunV * sunCol * clamp( dot( wNs, sunDir ) / max( dot( wNg, sunDir ), .12 ), 0., 2.4 );
			#else
				lightMapIrradiance += sunV * sunCol;
			#endif
			#ifdef USE_SUNRT
				// the sun's own glint, on anything polished it falls on
				if( sunV > 0. ) {	PhysicalMaterial sm_ = material; sm_.roughness = max( sm_.roughness, .16 ); vec3 sL = normalize( ( viewMatrix * vec4( sunDir, 0. ) ).xyz );
					reflectedLight.directSpecular += sunV * sunCol * min( BRDF_GGX( sL, geometryViewDir, normal, sm_ ), vec3( 6. ) ) * smoothstep( 0., .12, dot( normal, geometryViewDir ) ); }
			#endif
		#endif
	#endif
	irradiance += lightMapIrradiance;`.replace(/DIRMAX/g,BAKE.dir.toFixed(1)));
  const f=T.ShaderChunk.fog_fragment,g=f.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );','#ifdef USE_SKYMAP\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, mix( fogColor, skyFog, smoothstep( .04, .35, skyV ) ), fogFactor );\n\t#else\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n\t#endif');
  if(a===b||f===g)console.warn('sky: shader chunks not patched');T.ShaderChunk.lights_fragment_maps=b;T.ShaderChunk.fog_fragment=g}
 G.glossU={value:0};G.sunU={sunSM:{value:null},sunSMm:{value:new T.Matrix4()},sunSMp:{value:new T.Vector3()},sunSMf:{value:1},sunOn:{value:0},sunFr:{value:0},sunS:{value:0}};G.envU={value:new T.Vector2(1,1)};G.skyU={dir:{value:new T.Vector3(0,1,0)},col:{value:new T.Color(0,0,0)},fog:{value:new T.Color(0,0,0)},sun:{value:new T.Color(0,0,0)},day:{value:0},base:{value:0}};
 G.moodU={value:new T.Vector4(1,1,1,0)};G.moodR={value:.85};G.wetU.rnM.value=new T.Matrix4();G.wetU.rnP.value=new T.Vector3();G.wetU.rnD.value=new T.Vector3(0,1,0);
 G.scene=new T.Scene();
 // near plane at 8 cm: depth precision across the plaza matters more than nosing into a wall
 G.cam=new T.PerspectiveCamera(70,1,.08,500);G.cam.rotation.order='YXZ';
 G.HK=LOOK.hemi;G.hemi=new T.HemisphereLight(0xffffff,0x222222,1);G.scene.add(G.hemi);
 G.fog=new T.Fog(0x000000,10,80);G.scene.fog=G.fog;
 G.aniso=Math.min(8,r.capabilities.getMaxAnisotropy());
 G.pool=[];
 sky();
 G.q=(typeof SETTINGS!=='undefined'&&SETTINGS.gfx)||(WD.touch?'medium':'high');
 G.ok=true;return true;
}
function setQuality(q){
 if(!QUALITY[q])q='high';G.q=q;const Q=QUALITY[q],T=G.T;if(!G.r)return;
 // light pool size
 const NL=G.baked?0:Q.lights;
 while(G.pool.length<NL){const l=new T.PointLight(0xffffff,0,10,1);l.userData={src:-1,k:0,tk:0};G.scene.add(l);G.pool.push(l)}
 while(G.pool.length>NL){const l=G.pool.pop();G.scene.remove(l);l.dispose&&l.dispose()}
 G.poolT=0;G.poolReg=null;
 // swap world materials: a new quality level paints its surfaces afresh at its own size
 if(G.matQ!==q){G.matQ=q;for(const k in G.mats)G.mats[k].dispose();G.mats={};surfDrop()}
 for(const k in G.regions){const R=G.regions[k];if(R.obj)regionMats(k,!(R.lmTex||k===WD.reg))}
 // post-processing
 if(G.composer){G.composer.renderTarget1.dispose();G.composer.renderTarget2.dispose();G.composer=null}
 if(G.ssr)G.ssr.dispose();if(G.post)G.post.dispose();if(G.dof)G.dof.dispose();G.post=G.dof=null;G.ssr=null;G.bloom=null;G.gtao=null;G.grade=null;G.fxaa=null;
 if(Q.bloom||G.revZ){
  const size=G.r.getDrawingBufferSize(new T.Vector2());
  const rt=new T.WebGLRenderTarget(Math.max(1,size.x),Math.max(1,size.y),{type:T.HalfFloatType,samples:Q.msaa});
  if(G.revZ)rt.depthTexture=new T.DepthTexture(rt.width,rt.height,T.FloatType);
  const c=new T.EffectComposer(G.r,rt);
  // (a cloned target would share the first one's depth, and the AO pass reads one while drawing into the other)
  if(G.revZ)c.renderTarget2.depthTexture=new T.DepthTexture(rt.width,rt.height,T.FloatType);
  // (the scene is drawn into whichever target is being read, so that one's depth is the scene's for the rest of the frame)
  {const rp=new T.RenderPass(G.scene,G.cam),r0=rp.render.bind(rp);rp.render=(r,wb,rb,...a)=>{c.sceneDepth=rb.depthTexture;r0(r,wb,rb,...a)};c.addPass(rp)}
  // polished floors mirror the room (07e_reflect.js)
  G.glossU.value=0;if(Q.ssr&&G.revZ){G.ssr=ssrPass(Q.ssr);c.addPass(G.ssr);G.glossU.value=1}
  // glossy floors right under bright lights can overflow half-float to Inf; bloom would smear that into NaN
  // ambient occlusion: contact shadows where walls meet floors, under furniture, round people's feet
  if(Q.ao&&T.GTAOPass){try{const ao=new T.GTAOPass(G.scene,G.cam,Math.max(1,size.x>>1),Math.max(1,size.y>>1));
   // reach about a metre: enough to darken the floor under a chair or table, the gap behind a counter, the corner of a room
   ao.updateGtaoMaterial({radius:1.05,distanceExponent:1.4,thickness:1.6,scale:1.25,samples:Q.aoS||12,distanceFallOff:1});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});ao.blendIntensity=LOOK.ao;
   // reversed depth: the AO and denoise shaders expect 0 = near, 1 = far
   if(G.revZ)for(const m of[ao.gtaoMaterial,ao.pdMaterial]){m.fragmentShader=m.fragmentShader.replace(/return (textureLod|texelFetch)\(tDepth/g,'return 1.0-$1(tDepth');m.needsUpdate=true}
   // cut-out characters, glass, the sky and markers would stamp rectangles into the AO buffer: leave them out
   // (only what's showing is walked, and only what changed is put back: the scene holds every place in the game)
   {const L=[],walk=o=>{const u=o.userData,v=u.ao?u.on!==false:!(o.isPoints||o.isLine||o.isSprite||u.noAO||u.mk)&&o.visible;if(v!==o.visible){L.push(o);o.visible=v}if(v)for(const c of o.children)walk(c)};
    ao.overrideVisibility=()=>walk(ao.scene);ao.restoreVisibility=()=>{for(const o of L)o.visible=!o.visible;L.length=0}}
   // ...and since it can't see them, keep it off them: wherever the picture is well in front of what the AO buffer saw,
   // that's a person (or a leaf) with furniture behind them, and the furniture's shadows don't belong on their face
   if(G.revZ){const bm=ao.blendMaterial,U=bm.uniforms;U.dM={value:null};U.dA={value:null};U.nr={value:G.cam.near};
    bm.fragmentShader='uniform float intensity,nr;uniform sampler2D tDiffuse,dM,dA;varying vec2 vUv;void main(){vec4 x=texture2D(tDiffuse,vUv);float m=nr/max(texture2D(dM,vUv).r,1e-5),a=nr/max(texture2D(dA,vUv).r,1e-5);gl_FragColor=vec4(mix(vec3(1.),x.rgb,intensity*(1.-smoothstep(.1,.35,a-m))*(1.-smoothstep(35.,90.,m))),x.a);}';/* a metre is less than a pixel far off, and all it finds there is rounding: stripes on every hillside */bm.needsUpdate=true;
    const rr=ao.render.bind(ao);ao.render=(r,wb,rb,...q)=>{U.dM.value=rb.depthTexture;U.dA.value=ao.depthTexture;rr(r,wb,rb,...q)}}
   const ss=ao.setSize.bind(ao);ao.setSize=(w,h)=>ss(Math.max(1,w>>1),Math.max(1,h>>1));c.addPass(ao);G.gtao=ao}catch(e){console.warn(e);G.gtao=null}}
  // light in the air, people's shadows, temporal anti-aliasing and focus (07g_post.js); it also lets nothing invalid through
  if(Q.air&&G.revZ){G.post=postPass(Q);G.post.depth=null;const p0=G.post.render;G.post.render=(...a)=>{G.post.depth=c.sceneDepth;p0(...a)};c.addPass(G.post);G.dof=dofPass(Q);c.addPass(G.dof)}
  else c.addPass(new T.ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 v;void main(){vec4 c=texture2D(tDiffuse,v);c.rgb=clamp(c.rgb,0.,48.);if(c.r!=c.r||c.g!=c.g||c.b!=c.b)c.rgb=vec3(0.);gl_FragColor=vec4(c.rgb,1.);}'}));
  if(Q.bloom){G.bloom=new T.UnrealBloomPass(new T.Vector2(size.x/2,size.y/2),LOOK.bloomStr,LOOK.bloomRad,LOOK.bloomThr);c.addPass(G.bloom)}
  c.addPass(new T.OutputPass());
  if(Q.grade){G.grade=new T.ShaderPass(GRADE);const gr=G.grade.render.bind(G.grade);G.grade.render=(rr,wb,rb,...a)=>{G.grade.uniforms.tM.value=meterStep(rr,rb.texture);gr(rr,wb,rb,...a)};c.addPass(G.grade)}
  if(Q.fxaa&&!G.post){G.fxaa=new T.ShaderPass(T.FXAAShader);c.addPass(G.fxaa)}G.composer=c;
 }
 G.dprCap=Q.dpr;G.dprK=1;G.sizeKey='';
}
/* colour grade, after tone mapping: a touch of contrast and saturation, cool aubergine shadows, warm highlights,
   a soft vignette, and a whisper of animated grain that also dithers away banding in the dark gradients */
/* the eye adjusting: a one-pixel light meter samples the finished frame on a grid, eases towards it over a second or
   so, and the grade bends its tone curve by it: dim rooms open up, bright ones settle. It reads the
   room's overall tint too, and half of that is taken back out, as eyes do: lamplight stays warm without going orange.
   All on the GPU, no readback. */
const METER={vs:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fs:'uniform sampler2D f,p;uniform float k,tgt;void main(){float s=0.;vec3 a=vec3(0.);for(int i=0;i<12;i++)for(int j=0;j<8;j++){vec3 c=texture2D(f,vec2((float(i)+.5)/12.,(float(j)+.5)/8.)).rgb;if(!(c.r+c.g+c.b<1e4))c=vec3(.2);s+=dot(c,vec3(.3,.59,.11));a+=c;}a=clamp(a/max(s,.01),.62,1.5);s=clamp(s/96.,.015,.85);float g=clamp(mix(1.,log(tgt)/log(s),.6),.6,1.12);vec4 o=texture2D(p,vec2(.5)),q=vec4(g,a);gl_FragColor=o.r>0.&&o.r<9.?mix(o,q,k):q;}'};
function meterStep(r,tx){const T=G.T;let m=G.meter;if(!m||m.r!==r){const rt=()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  m=G.meter={r,a:rt(),b:rt(),cam:new T.Camera(),sc:new T.Scene(),t:performance.now(),m:new T.ShaderMaterial({uniforms:{f:{value:null},p:{value:null},k:{value:1},tgt:{value:.34}},vertexShader:METER.vs,fragmentShader:METER.fs,depthTest:false,depthWrite:false,toneMapped:false})};const q=new T.Mesh(new T.PlaneGeometry(2,2),m.m);q.frustumCulled=false;m.sc.add(q);
  for(const x of[m.a,m.b]){const c=r.getClearColor(new T.Color()),al=r.getClearAlpha(),o=r.getRenderTarget();r.setRenderTarget(x);r.setClearColor(0,0);r.clear();r.setRenderTarget(o);r.setClearColor(c,al)}}
 const now=performance.now(),u=m.m.uniforms;u.f.value=tx;u.p.value=m.a.texture;u.k.value=G.meterCut?1:1-Math.exp(-Math.min(.25,(now-m.t)/1000)*2.2);G.meterCut=false;m.t=now;u.tgt.value=G.meterTgt||.34;
 const o=r.getRenderTarget(),ac=r.autoClear;r.autoClear=false;r.setRenderTarget(m.b);r.render(m.sc,m.cam);r.setRenderTarget(o);r.autoClear=ac;const s=m.a;m.a=m.b;m.b=s;return m.a.texture}
const GRADE={uniforms:{tM:{value:null},tDiffuse:{value:null},t:{value:0},res:{value:null},sat:{value:1},con:{value:1},vig:{value:0},sh:{value:null},hi:{value:null},hz:{value:0},wb:{value:null},sg:{value:0},sp:{value:-1},tZ:{value:null},ic:{value:null},nf:{value:null}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D tDiffuse,tM;uniform sampler2D tZ;uniform vec2 ic,nf;uniform float t,sat,con,vig,hz,sg,sp;uniform vec2 res;uniform vec3 sh,hi,wb;float dz(vec2 u){return nf.x*nf.y/(texture2D(tZ,u).r*(nf.y-nf.x)+nf.x)*length(vec3((u*2.-1.)/ic,1.));}varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'+
 'void main(){vec2 w=v;if(hz>0.){float b=step(.985,h(vec2(floor(v.y*40.),floor(t*7.))));w.x+=b*(h(vec2(t,v.y))-.5)*.06*hz;}vec4 c=texture2D(tDiffuse,w);vec3 x=c.rgb;if(hz>0.){vec2 o=vec2(.0035*hz*(1.+sin(t*1.7)),0.);x.r=texture2D(tDiffuse,w+o).r;x.b=texture2D(tDiffuse,w-o).b;float m=dot(x,vec3(.3,.59,.11));x=mix(x,vec3(m*1.15,m*.82,m*.8),clamp(hz,0.,1.)*.75);x*=1.-.18*hz*step(.5,fract(v.y*240.));}if(hz<=0.){vec4 mt=texture2D(tM,vec2(.5));float g=mt.r;if(g>.1){x/=wb;float l0=dot(x,vec3(.2126,.7152,.0722)),l1=pow(max(l0,1e-4),g);x=mix(pow(max(x,0.),vec3(g)),x*l1/max(l0,1e-3),.35);}}float l=dot(x,vec3(.2126,.7152,.0722));x=mix(vec3(l),x,sat);x=clamp((x-.5)*con+.5,0.,1.);'+
 'float s=1.-smoothstep(0.,.45,l),g=smoothstep(.45,1.,l);x+=sh*s*.022;x*=mix(vec3(1.),hi,g*.6);'+
 'vec2 q=v-.5;q.x*=res.x/res.y;x*=1.-vig*smoothstep(.3,1.,length(q));'+
 'if(sg>0.){float d=dz(v),e=1.4/res.y,dx=dz(v+vec2(e,0.))-dz(v-vec2(e,0.)),dy=dz(v+vec2(0.,e))-dz(v-vec2(0.,e)),ed=smoothstep(.02,.12,(abs(dx)+abs(dy))/max(d,.5)-.012),m=dot(x,vec3(.3,.59,.11));vec3 b=mix(vec3(m)*vec3(.36,.38,.62),x,.2)*.8;float far=exp(-d*.045);b+=vec3(.42,.36,.95)*ed*far*.55;x=mix(x,b,sg);if(sp>0.){float w=.35+sp*.035,q=(sp-d)/w,r=q>0.?exp(-q*1.1):exp(-q*q*9.);x+=vec3(.5,.42,1.)*r*exp(-sp*.03)*(.35+ed)*sg;}}'+
 'x+=(h(v*res+fract(t)*91.7)-.5)*(2.2/255.+hz*.16);x*=1.-hz*.55*smoothstep(.2,.9,length(q));gl_FragColor=vec4(clamp(x,0.,1.),c.a);}'};
/* reflection + soft ambient light per region: a small room built from that region's own light colours
   (warm ceiling glow, darker walls, a floor that catches it), blurred into an environment map. Glossy floors,
   brass, chrome and glass finally have something to reflect, and the fill light has direction. */
function buildEnv(reg){
 const T=G.T,R=G.regions[reg],L=G.lights[reg]||[];G.env=G.env||{};if(G.env[reg])return G.env[reg];
 let cr=0,cg=0,cb=0,w=0;for(const l of L){const k=l[7]*l[6];if(!isFinite(k*(l[3]+l[4]+l[5])))continue;cr+=lin(l[3])*k;cg+=lin(l[4])*k;cb+=lin(l[5])*k;w+=k}
 const lc=w?[cr/w,cg/w,cb/w]:[1,.9,.8],a=(R.amb||[.3,.3,.35]).map(lin),fg=(R.fog||[.1,.1,.1]).map(lin);
 const sc=new T.Scene(),day=R.day;
 const top=day?new T.Color(.55,.7,1):new T.Color(lc[0]*.55+a[0],lc[1]*.55+a[1],lc[2]*.55+a[2]),wall=new T.Color(a[0]*1.1+fg[0]*.4,a[1]*1.1+fg[1]*.4,a[2]*1.1+fg[2]*.4),floor=new T.Color(a[0]*.35,a[1]*.32,a[2]*.32);
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:top},wall:{value:wall},floor:{value:floor}},
  vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top,wall,floor;varying vec3 p;void main(){vec3 c=mix(floor,wall,smoothstep(-.35,.05,p.y));c=mix(c,top,smoothstep(.1,.85,p.y));gl_FragColor=vec4(c,1.);}'});
 sc.add(new T.Mesh(new T.SphereGeometry(10,32,16),m));
 // fixtures overhead: a few bright panels and strips, in the region's light colour
 const pm=new T.MeshBasicMaterial({color:new T.Color(lc[0]*(day?5:7),lc[1]*(day?5:7),lc[2]*(day?5:7))});
 for(let i=0;i<6;i++){const an=i/6*Math.PI*2,b=new T.Mesh(new T.BoxGeometry(1.6,.1,.6),pm);b.position.set(Math.cos(an)*3.4,4.2,Math.sin(an)*3.4);b.rotation.y=an;sc.add(b)}
 const c=new T.Mesh(new T.BoxGeometry(2.2,.1,2.2),pm);c.position.set(0,5,0);sc.add(c);
 if(day){const sun=new T.Mesh(new T.SphereGeometry(.7,16,8),new T.MeshBasicMaterial({color:new T.Color(14,12,9)}));sun.position.set(5,6,-3);sc.add(sun)}
 const gen=new T.PMREMGenerator(G.r);const rt=gen.fromScene(sc,.035);gen.dispose();
 sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});
 return G.env[reg]=rt.texture;
}
/* relief from each texture's own pattern: kept gentle, the colour texture is a rough stand-in for a height map and
   strong values turn every speck in it into grit */
const BUMP={brick:1.1,tile:.6,tileDark:.6,concrete:.5,wood:.4,woodDark:.4,marble:.2,carpetCon:.6,carpetHotel:.6,carpetDark:.6,carpetGrey:.6,carpetGallery:.5,wallHotel:.3,wallCon:.3,panel:.5,pavers:1,gravel:1.2,grass:.8,ceil:.4,metal:.3,road:.5,rug:.5,fabric:.4,linen:.3,pegs:.6};
/* materials are shared between regions and chunks: one per texture/kind/profile */
/* one material per texture, kind and finish. Lit ones are three's standard material with extra pieces added to its shader:
   surf   the painted surface (07d): its colour, roughness, slope and crevices, with a slow drift over metres so a big
          floor never shows its repeat, and a finer copy of itself up close
   rm     plain colours carry roughness and metalness in their texture coordinates; they get a touch of grain
   lm2    the second lightmap page: how much sky and sun a texel sees, and which way its light comes from, so relief
          is lit from the right side and polished things show a highlight where the lamps are
   gloss  floors and tabletops write how shiny they are into alpha for the reflection pass (07e) */
const MACRO=`float hm(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vm(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hm(i),hm(i+vec3(1.,0.,0.)),f.x),mix(hm(i+vec3(0.,1.,0.)),hm(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(hm(i+vec3(0.,0.,1.)),hm(i+vec3(1.,0.,1.)),f.x),mix(hm(i+vec3(0.,1.,1.)),hm(i+vec3(1.)),f.x),f.y),f.z);}
`;
/* sunlight on surfaces, live: the shadow map drawn round the camera (07g_post.js) read with a penumbra that widens with
   the distance to whatever is in the way: a window bar is crisp on the sill and soft across the room. Past the edge of
   that map it hands over to the baked version. Returns the same thing the bake stores: how much sun, times how square on */
const SUNLIVE=`#define USE_SUNRT
uniform sampler2D sunSM;uniform mat4 sunSMm;uniform vec3 sunSMp;uniform float sunSMf,sunOn,sunFr;
float sunLive(vec3 p,vec3 n,float bk){float nl=dot(n,sunDir);if(sunOn<.5)return bk;if(nl<=0.)return 0.;p+=n*(.03+.09*(1.-nl));vec4 c=sunSMm*vec4(p,1.);float e=max(abs(c.x),abs(c.y)),k=1.-smoothstep(.84,.97,e);if(k<=0.)return bk;
 vec2 u=c.xy*.5+.5;float d=dot(sunSMp-p,sunDir),m=.5*length(vec3(sunSMm[0].x,sunSMm[1].x,sunSMm[2].x)),b=0.,w=0.,g=fract(52.9829189*fract(dot(gl_FragCoord.xy+sunFr*5.588238,vec2(.06711056,.00583715))))*6.2832;if(d>sunSMf-.5||d<0.)return bk;
 for(int i=0;i<5;i++){float a=g+float(i)*2.39996,r=sqrt((float(i)+.5)/5.)*.5*m;float z=d-texture2D(sunSM,u+vec2(cos(a),sin(a))*r).r*sunSMf;if(z>.05){b+=z;w+=1.;}}
 float s=1.;if(w>0.){float R=clamp(b/w*.011,.025,.7)*m;s=0.;for(int i=0;i<8;i++){float a=g+1.+float(i)*2.39996,r=sqrt((float(i)+.5)/8.)*R;s+=d-texture2D(sunSM,u+vec2(cos(a),sin(a))*r).r*sunSMf>.05?0.:1.;}s/=8.;}
 return mix(bk,s*nl,k);}
`;
function litPatch(m,o){
 const T=G.T,std=m.isMeshStandardMaterial;
 m.onBeforeCompile=sh=>{let V=sh.vertexShader,F=sh.fragmentShader,H='';const U=sh.uniforms;
  if(o.bev){V='#define USE_BEV\nattribute vec4 bev;\nvarying vec4 vBv;\n'+V;H+='#define USE_BEV\nvarying vec4 vBv;\nfloat bvE=0.;\n'}
  V='varying vec3 vWP;\nvarying vec3 vWN;\nvarying vec2 vSU;\n'+V.replace('#include <begin_vertex>','#include <begin_vertex>\n\t'+(o.bev?'vBv=bev;':'')+'vSU=uv;vWP=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;');
  H+='varying vec3 vWP;\nvarying vec3 vWN;\nvarying vec2 vSU;\nvec3 wNg;\nvec3 wNs;\n';
  if(o.sky){H+='#define USE_SKYMAP\n'+(o.sun?'#define USE_SUNMAP\n':'')+'uniform vec3 skyCol;\nuniform vec3 sunCol;\nuniform vec3 skyFog;\nuniform vec3 sunDir;\nfloat skyV=0.;\n';U.skyCol=G.skyU.col;U.skyFog=G.skyU.fog;U.sunCol=G.skyU.sun;U.sunDir=G.skyU.dir;if(o.sun&&std&&QUALITY[G.q].air&&G.revZ){H+=SUNLIVE;Object.assign(U,G.sunU)}}
  if(o.lm2){H+='#define USE_LM2\nuniform vec4 moodC;\nuniform float moodR;\nuniform sampler2D skyMap;\n'+(std?'#define USE_DIRMAP\n':'');U.skyMap={value:o.lm2};U.moodC=G.moodU;U.moodR=G.moodR}
  const wet=o.sky&&o.lm2&&std&&QUALITY[G.q].air;
  if(std){
   H+=MACRO;let nrm='';if(wet){H+=(o.soft?'#define WETPU .12\n':'')+WETGL;Object.assign(U,G.wetU)}
   if(o.sf){H+='#define USE_SURF\nuniform sampler2D sfA,sfB;\nvec4 sA,sB;\n';U.sfA={value:o.sf.a};U.sfB={value:o.sf.n};
    F=F.replace('#include <map_fragment>',`sA=texture2D(sfA,vSU);sB=texture2D(sfB,vSU);
 {float dn=length(vWP-cameraPosition),nr=smoothstep(5.,.8,dn);if(nr>0.){float dt=texture2D(sfB,vSU*5.37+.31).a-textureLod(sfB,vSU*5.37+.31,5.).a;sA.rgb*=1.+dt*.16*nr;sA.a+=dt*.08*nr;}
 float mc=vm(vWP*.23)*.6+vm(vWP*.9+7.)*.4;sA.rgb*=.86+.28*mc;sA.a+=(mc-.5)*.16*(1.-sA.a);}
 diffuseColor.rgb*=sA.rgb;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(sA.a,.08,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness;');
    nrm=`{vec3 t=vec3(sB.xy*2.-1.,0.);t.z=sqrt(max(0.,1.-dot(t.xy,t.xy)));vec3 q0=dFdx(vWP),q1=dFdy(vWP);vec2 s0=dFdx(vSU),s1=dFdy(vSU);vec3 a=cross(q1,wNg),b=cross(wNg,q0),X=a*s0.x+b*s1.x,Y=a*s0.y+b*s1.y;float d=max(dot(X,X),dot(Y,Y));d=d>0.?inversesqrt(d):0.;wNs=normalize(X*d*t.x+Y*d*t.y+wNg*t.z);normal=normalize((viewMatrix*vec4(wNs,0.)).xyz);}`;
   }else if(o.rm)F=F.replace('#include <map_fragment>','#include <map_fragment>\n float mc=vm(vWP*vec3(2.1,2.1,2.1))*.5+vm(vWP*9.)*.5;diffuseColor.rgb*=.95+.1*mc;').replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(vSU.x+(mc-.5)*.14*(1.-vSU.y*.5),.1,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vSU.y;');
   // rounded edges on furniture-sized boxes: over the last few millimetres of a face the normal leans out towards its
   // neighbour, so every edge catches a thin line of light, and the paint there is a shade more worn. Once the edge is
   // finer than a pixel the effect spreads to a pixel's width and fades with distance
   if(o.bev){F=F.replace('#include <lights_physical_fragment>','diffuseColor.rgb*=1.+bvE*(.1+.22*vm(vWP*7.))*(1.-.6*metalnessFactor);\n#include <lights_physical_fragment>');
    nrm+=`if(vBv.z>0.){vec3 q0=dFdx(vWP),q1=dFdy(vWP);vec2 s0=dFdx(vBv.xy),s1=dFdy(vBv.xy);vec3 a=cross(q1,wNg),b=cross(wNg,q0),X=a*s0.x+b*s1.x,Y=a*s0.y+b*s1.y;float lx=length(X),ly=length(Y),fw=max(length(s0),length(s1));
     if(lx>0.&&ly>0.){float R=min(9.,.2*min(vBv.z,vBv.w)),r=max(R,fw*1.3),k=pow(R/r,.75);vec2 e=smoothstep(vec2(r),vec2(0.),vBv.zw-vBv.xy)-smoothstep(vec2(r),vec2(0.),vBv.xy);bvE=max(abs(e.x),abs(e.y))*k;wNs=normalize(wNs+(X/lx*e.x+Y/ly*e.y)*.95*k);normal=normalize((viewMatrix*vec4(wNs,0.)).xyz);}}`}
   F=F.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n wNg=normalize(vWN)*(gl_FrontFacing?1.:-1.);wNs=wNg;'+nrm);
   // rain: darker, shinier, and standing water where the ground dips, with rings where drops land
   if(wet)F=F.replace('#include <lights_physical_fragment>',`if(wetK>.01){vec2 wt=wetness(vWP,wNg,texture2D(skyMap,vLightMapUv).r);if(wt.x>0.){float por=smoothstep(.15,.8,roughnessFactor)*(1.-metalnessFactor);diffuseColor.rgb*=mix(1.,.5,wt.x*por);diffuseColor.rgb*=1.-.3*wt.y;roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.34),wt.x*.85);roughnessFactor=mix(roughnessFactor,.05,wt.y);
    wNs=normalize(mix(wNs,wNg,wt.y*.96+wt.x*.25));if(rainK>.02&&wt.y>.05){float dn=length(vWP-cameraPosition);if(dn<18.){vec2 r=ripple(vWP.xz)*rainK*.22*wt.y*smoothstep(18.,5.,dn);wNs=normalize(wNs+vec3(r.x,0.,r.y));}}normal=normalize((viewMatrix*vec4(wNs,0.)).xyz);}}
#include <lights_physical_fragment>`);
   if(o.sf)F=F.replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=mix(1.,sB.z,.85);reflectedLight.indirectSpecular*=sB.z;reflectedLight.directSpecular*=sB.z;');
   if(o.gloss){U.glossK=G.glossU;H+='uniform float glossK;\n';F=F.replace('#include <dithering_fragment>','#include <dithering_fragment>\n gl_FragColor.a=1.-glossK*smoothstep(.6,.12,roughnessFactor)*smoothstep(.9,.97,wNg.y)*(1.-metalnessFactor*.6);');
    // where the reflection pass will draw the room into a floor, the soft general reflection steps back
    F=F.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.indirectSpecular*=1.-glossK*.6*smoothstep(.6,.12,roughnessFactor)*smoothstep(.9,.97,wNg.y);')}
  }
  // the environment map's soft light is already in the lightmap: only what it adds as a reflection is wanted in full
  if(std){U.envDS=G.envU;H+='uniform vec2 envDS;\n';F=F.replace('#include <lights_fragment_maps>',G.T.ShaderChunk.lights_fragment_maps.replace('iblIrradiance +=','iblIrradiance += envDS.x *').replace(/(\s)radiance \+=/g,'$1radiance += envDS.y *'))}
  sh.vertexShader=V;sh.fragmentShader=H+F};
 const key=['lp',std?1:0,o.sf?1:0,o.rm?1:0,o.sky?1:0,o.sun?(QUALITY[G.q].air&&G.revZ?2:1):0,o.lm2?1:0,o.gloss?1:0,o.bev?1:0,o.sky&&o.lm2&&std&&QUALITY[G.q].air?1+(o.soft?1:0):0].join('');m.customProgramCacheKey=()=>key;
 return m}
/* water: what lies under it is drawn by the shader (tiles or stones, bent by the ripples and netted with light), the
   ripples are three slow swells and some noise, and the surface reflects like any polished floor. A pool is lit from
   inside; a pond takes its light from the sky, so it goes dark at night. d is the depth, t the tile size */
const WATER={water:{d:1.1,tile:.12,sky:0,amp:1},pond:{d:.45,tile:0,sky:1,amp:1.25}};G.waterT={value:0};G.waterH={value:0};
function waterPatch(m,W){m.onBeforeCompile=sh=>{const U=sh.uniforms;U.wt=G.waterT;U.wh=G.waterH;U.day=G.skyU.day;U.gk=G.glossU;U.envDS=G.envU;
  sh.vertexShader='varying vec3 vWP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vWP=(modelMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader='varying vec3 vWP;\nuniform float wt,wh,day,gk;\nuniform vec2 envDS;\nvec3 wN;\n'+MACRO+`
   vec2 swell(vec2 p){vec2 g=vec2(0.);vec3 q=vec3(p*1.9,wt*.35);float e=.09,n=vm(q);g+=vec2(vm(q+vec3(e,0.,0.))-n,vm(q+vec3(0.,e,0.))-n)/e*.055;q=vec3(p*6.3+3.,wt*.7);n=vm(q);g+=vec2(vm(q+vec3(e,0.,0.))-n,vm(q+vec3(0.,e,0.))-n)/e*.03;
    g+=vec2(.8,.6)*cos(dot(p,vec2(.8,.6))*2.1+wt*.9)*.012+vec2(-.5,.87)*cos(dot(p,vec2(-.5,.87))*3.3+wt*1.2)*.01;return g*${W.amp.toFixed(2)};}
   float caus(vec2 u){vec2 p=mod(u*6.28318,6.28318)-250.,i=p;float c=1.,k=.005;for(int n=0;n<4;n++){float t=wt*.45*(1.-3.5/float(n+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/k),p.y/(cos(i.y+t)/k)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
  `+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec2 sw=swell(vWP.xz)*(1.-wh*.8);wN=normalize(vec3(-sw.x,1.,-sw.y));normal=normalize((viewMatrix*vec4(wN,0.)).xyz);`)
  .replace('#include <emissivemap_fragment>',`
   {vec3 V=normalize(cameraPosition-vWP),R=refract(-V,wN,.75);vec2 q=vWP.xz+R.xz/max(.25,-R.y)*${W.d.toFixed(2)};float path=${W.d.toFixed(2)}/max(.3,-R.y),ca=caus(vWP.xz*.42+R.xz*.6),ca2=caus(q*.31+4.);vec3 bed;
   ${W.tile?`vec2 u=q/${W.tile.toFixed(3)},f=fract(u),id=floor(u);float w=max(fwidth(u.x),fwidth(u.y)),g=smoothstep(.0,.07+w,min(min(f.x,1.-f.x),min(f.y,1.-f.y))),fd=smoothstep(.9,.25,w),h=hm(vec3(id,3.));
    bed=mix(vec3(.30,.62,.72),vec3(.52,.82,.86),mix(.5,h,fd));bed=mix(vec3(.72,.86,.88),bed,mix(.9,g,fd));vec3 ab=exp(-path*vec3(1.15,.17,.10));bed*=.62+1.5*ca2;vec3 c=bed*ab+vec3(.0,.10,.15)*(1.-ab);c*=mix(1.,.16,wh);`
   :`float s1=vm(vec3(q*9.,1.)),s2=vm(vec3(q*23.,5.));bed=mix(vec3(.10,.13,.11),vec3(.36,.36,.29),smoothstep(.35,.75,s1)*(.55+.6*s2));vec3 ab=exp(-path*vec3(1.5,.7,.9));vec3 c=(bed*(.6+1.6*ca2*day)*ab+vec3(.02,.07,.07)*(1.-ab))*mix(.07,.95,day);`}
   float fr=pow(clamp(1.-dot(V,wN),0.,1.),5.);totalEmissiveRadiance=c*diffuseColor.rgb*(1.-fr);diffuseColor.rgb=vec3(0.);}`)
  .replace('#include <dithering_fragment>','#include <dithering_fragment>\n gl_FragColor.a=1.-gk*.92;')
  .replace('#include <lights_fragment_maps>',G.T.ShaderChunk.lights_fragment_maps.replace('iblIrradiance +=','iblIrradiance += envDS.x *').replace(/(\s)radiance \+=/g,'$1radiance += envDS.y *'))
  .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.indirectSpecular*=1.-gk*.55;')};
 m.customProgramCacheKey=()=>'water'+W.sky}
/* ---- the city: walls drawn from where they stand in the world, so every storey is a real 3.4 m or so, whatever the size of
   the block. 0 curtain-wall glass, 1 masonry with punched windows, 2 ribbon windows, 3 tall fins, 4 brick with sashes.
   By day the panes mirror the sky and the blocks across the road; by night rooms come on in ones and in whole floors ---- */
const CITY={facade:2,city0:0,city1:1,city2:2,city3:3,city4:4,city5:5},CUTGLOW={};
function cityPatch(m,style){m.onBeforeCompile=sh=>{const U=sh.uniforms;U.facDay=G.skyU.day;U.facFog=G.skyU.fog;U.facDir=G.skyU.dir;U.facSun=G.skyU.sun;U.facBase=G.skyU.base;
 sh.vertexShader='varying vec3 vCp;varying vec3 vCn;flat varying float vSd;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vSd=floor(fract(dot(floor(color.rgb*255.+.5),vec3(.137,.291,.0531)))*90.);vCp=(modelMatrix*vec4(transformed,1.)).xyz;vCn=normal;');
 sh.fragmentShader='#define STYLE '+style+`
uniform float facDay,facBase;uniform vec3 facFog,facDir,facSun;varying vec3 vCp;varying vec3 vCn;flat varying float vSd;
float cH(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float cN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cH(i),cH(i+vec2(1,0)),f.x),mix(cH(i+vec2(0,1)),cH(i+1.),f.x),f.y);}
float cB(float f,float a,float b,float w){return mix(clamp((f-a)/w+.5,0.,1.)*clamp((b-f)/w+.5,0.,1.),b-a,smoothstep(.45,1.2,w));}
vec3 cityC(vec3 wall){
 vec3 n=normalize(vCn),V=normalize(vCp-cameraPosition);bool zx=abs(n.x)>.5;vec2 u=vec2(zx?vCp.z:vCp.x,vCp.y);float sd=vSd;
 float mx=max(facSun.r,max(facSun.g,facSun.b));vec3 sc=mx>.001?facSun/mx:vec3(1.,.95,.88);float sun=max(dot(n,normalize(facDir)),0.);
 vec3 L=vec3(.33,.40,.53)*(.75+.25*n.y)+sc*vec3(1.02,.96,.86)*sun*1.25;float hgt=vCp.y-facBase;L*=mix(.55,1.,smoothstep(-2.,16.,hgt));
#if STYLE==5
 {vec3 r=wall*(.84+.3*cN(vCp.xz*.55+sd)+.1*(cN(vCp.xz*3.)-.5));vec3 L5=vec3(.33,.40,.53)*(.75+.25*n.y)+sc*vec3(1.02,.96,.86)*sun*1.25;return mix(r*(vec3(.045,.045,.08)+vec3(.20,.12,.07)*exp(-max(hgt,0.)/6.)),r*L5,facDay);}
#endif
 if(n.y>.5){vec3 r=vec3(.42,.40,.42)*(.85+.3*cN(vCp.xz*.7));return mix(r*vec3(.05,.05,.09),r*L,facDay);}
#if STYLE==0
 vec2 sz=vec2(1.7,3.7),wa=vec2(.045,.12),wb=vec2(.955,.985);
#elif STYLE==1
 vec2 sz=vec2(3.1,3.5),wa=vec2(.27,.2),wb=vec2(.73,.78);
#elif STYLE==2
 vec2 sz=vec2(2.9,3.6),wa=vec2(.02,.34),wb=vec2(.98,.84);
#elif STYLE==3
 vec2 sz=vec2(1.9,3.6),wa=vec2(.24,.09),wb=vec2(.76,.97);
#else
 vec2 sz=vec2(2.7,3.3),wa=vec2(.3,.18),wb=vec2(.7,.8);
#endif
 vec2 g=u/sz+vec2(cH(vec2(sd,1.)),0.),f=fract(g),id=floor(g),w=fwidth(g)+1e-4;float hr=cH(id+sd),hf=cH(vec2(floor(id.x/4.),id.y)+sd+3.);
 float win=cB(f.x,wa.x,wb.x,w.x)*cB(f.y,wa.y,wb.y,w.y),near=1.-smoothstep(.12,.5,max(w.x,w.y));
 // the glass
 vec3 R=reflect(V,n);R.y+=(hr-.5)*.05*near;float cl=cN(R.xz/(abs(R.y)+.3)*2.2+sd)*.6+cN(R.xz/(abs(R.y)+.3)*5.)*.4;
 vec3 sk=mix(facFog*1.05+.04,facFog*vec3(.42,.62,.95),clamp(R.y*1.5,0.,1.));sk=mix(sk,vec3(1.)*max(facFog.g,.7),smoothstep(.45,.8,cl)*.55);
 vec2 rb=floor(vec2(atan(R.x,R.z)*9.,sd));sk=mix(facFog*vec3(.42,.46,.54),sk,smoothstep(-.02,.03,R.y-.05-.2*cH(rb)));
 float fr=.38+.62*pow(clamp(1.-abs(dot(V,n)),0.,1.),2.5);vec3 room=mix(vec3(.05,.07,.10),vec3(.17,.16,.16),hr);
 float bl=step(.62,hr)*step(1.-fract(hr*7.)*.75,(f.y-wa.y)/(wb.y-wa.y));room=mix(room,vec3(.62,.58,.52)*L,bl*near);
 vec3 gl=mix(room,sk,fr);gl*=1.-near*.45*smoothstep(wb.y-.13,wb.y,f.y);
#if STYLE==0
 gl*=mix(vec3(1.),wall*1.5+.25,.55);
#endif
#if STYLE==4||STYLE==1
 float bar=max(1.-cB(abs(f.x-.5),.012,1.,w.x),1.-cB(abs(f.y-.5),.012,1.,w.y));gl=mix(gl,vec3(.8,.78,.74)*L,bar*near*float(STYLE==4));
#endif
 // the wall: courses, joints, a little weather, a lip of shade under every sill and band
 vec3 wc=wall*(.9+.16*cN(u*vec2(.35,.12)+sd)+.08*(cN(u*3.)-.5)*near);
#if STYLE==4
 vec2 bk=vec2(u.x/.24+floor(u.y/.085)*.5,u.y/.085);float bw=1.-smoothstep(.2,.7,max(fwidth(bk.x),fwidth(bk.y)));wc*=mix(1.,.82+.3*cH(floor(bk)),bw);float ln=step(.8,f.y)*step(f.y,.87)*step(.26,f.x)*step(f.x,.74)+step(.12,f.y)*step(f.y,.18)*step(.27,f.x)*step(f.x,.73);wc=mix(wc,vec3(.80,.76,.70),ln*near);
#elif STYLE==1
 float fm=cB(f.x,.23,.77,w.x)*cB(f.y,.15,.82,w.y);wc=mix(wc,wall*1.16+.04,fm*near);wc*=1.-near*.35*step(.96,f.y);
#elif STYLE==2
 wc*=1.-near*.4*(cB(f.y,.28,.34,w.y));wc=mix(wc,wall*1.1,cB(f.y,.84,.9,w.y)*near);float mu=1.-cB(abs(f.x-.5),.0,.49,w.x);gl=mix(gl,vec3(.12),mu*near*.7);
#elif STYLE==3
 float sh=cB(f.x,.14,.24,w.x)+cB(f.x,.76,.86,w.x);wc*=1.-near*.35*sh;
#else
 wc=mix(vec3(.24,.26,.30),wall,.35);
#endif
 vec3 day=mix(wc*L,gl,win);
 // after dark
 float on=step(.60,hf*.55+hr*.45);on=max(on,step(.93,hr));vec3 lamp=mix(vec3(1.,.70,.38),vec3(.74,.86,1.),step(.72,cH(id*1.7+sd)))*(.35+.75*cH(id+9.));lamp*=.75+.25*smoothstep(wa.y,wb.y,f.y);
 vec3 nw=wall*(vec3(.030,.030,.055)+vec3(.30,.17,.10)*exp(-max(hgt,0.)/7.)),ng=mix(vec3(.016,.020,.040),lamp,on);
 return mix(mix(nw,ng,win),day,smoothstep(0.,1.,facDay));}
`+sh.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=cityC(vColor.rgb);').replace('#include <fog_fragment>',`
   // the city is always outdoors: it fades into the sky's haze, even when you're looking at it from inside a room
   gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,facFog,facDay),smoothstep(fogNear,fogFar,vFogDepth)*mix(1.,.82,facDay));`)};m.customProgramCacheKey=()=>'city'+style}
function getMat(mk,lmk){
 const Q=QUALITY[G.q],key=mk+'|'+(Q.std?'s':'l')+(lmk?'|'+lmk:'');if(G.mats[key])return G.mats[key];
 const T=G.T,[t,kind,prof]=mk.split('|');
 let m;
 if(WATER[t]&&Q.std){m=new T.MeshStandardMaterial({vertexColors:true,roughness:.05,metalness:0,envMapIntensity:1.5});waterPatch(m,WATER[t]);return G.mats[key]=m}
 if(kind==='emit'){m=new T.MeshBasicMaterial({map:t==='white'||CITY[t]!==undefined?null:texObj(t),vertexColors:true});
  // a cut-out picture that shines: lettering in lights
  if(CUTGLOW[t]){m.alphaTest=.5;m.side=T.DoubleSide}
  if(CITY[t]!==undefined)cityPatch(m,CITY[t])}
 else if(kind==='glass'){const o={vertexColors:true,transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide};m=Q.std?new T.MeshStandardMaterial(Object.assign(o,{roughness:.05,metalness:0,envMapIntensity:1.6})):new T.MeshLambertMaterial(o);
  // a torch shone at a window goes through it: only the glint comes back
  G.glassDiff=G.glassDiff||{value:1};m.onBeforeCompile=sh=>{sh.uniforms.glassDiff=G.glassDiff;sh.fragmentShader='uniform float glassDiff;\n'+sh.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n\treflectedLight.directDiffuse*=glassDiff;');
   // clear seen straight on, a mirror seen edge-on: what it lets through depends on the angle, and what it adds is only reflection
   if(Q.std&&Q.air){Object.assign(sh.uniforms,G.wetU);sh.vertexShader='varying vec3 vGP,vGN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGP=(modelMatrix*vec4(position,1.)).xyz;vGN=mat3(modelMatrix)*normal;');
    sh.fragmentShader=`uniform float rainK,wetK,wetT;varying vec3 vGP,vGN;${RAINPT}
 // drops on a pane: beads that sit there, and runs that wander down and leave a trail
 vec3 dropsOn(vec2 p){vec3 o=vec3(0.);{vec2 q=p*30.,i=floor(q),f=fract(q)-.5;float h=fract(sin(dot(i,vec2(12.99,78.23)))*43758.5),k=fract(h*57.3);f-=(vec2(k,fract(k*31.7))-.5)*.4;float r=.12+.22*fract(h*9.1),l=length(f),m=step(.45,h)*smoothstep(r,r*.7,l)*smoothstep(0.,.3,fract(h*3.+wetT*.03));o+=vec3(m,f/r*m);}
  {vec2 q=p*vec2(11.,1.5);float c=floor(q.x),h=fract(sin(c*91.7)*4378.5);q.y+=wetT*(.35+.5*h)+h*7.;float i=floor(q.y),y=fract(q.y),k=fract(sin(c*7.7+i*3.1)*6537.3);float x=fract(q.x)-.5-(k-.5)*.5-sin(p.y*17.+h*30.)*.09;float hd=smoothstep(.13,.06,length(vec2(x,(y-.18)*4.6))),tr=smoothstep(.055,.02,abs(x))*smoothstep(.18,.24,y)*smoothstep(1.,.35,y)*.55;float m=step(.42,k)*max(hd,tr);o+=vec3(m,x*7.*m,(y-.18)*4.*m);}return o;}
`+sh.fragmentShader}
   if(Q.std)sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>','{float gf=.04+.96*pow(1.-clamp(abs(dot(normal,geometryViewDir)),0.,1.),5.),ga=clamp(.07+gf*.75,0.,.88);vec3 gs=min(reflectedLight.directSpecular+reflectedLight.indirectSpecular,vec3(5.))+(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*.05;outgoingLight=gs/ga;diffuseColor.a=ga;'+(Q.air?'if(rainK>.02){float dn=length(vGP-cameraPosition);vec3 gn=normalize(vGN);if(dn<14.&&max(rainAt(vGP+gn*.4),rainAt(vGP-gn*.4))>.5){vec3 dr=dropsOn(vec2(abs(gn.x)>abs(gn.z)?vGP.z:vGP.x,abs(gn.y)>.7?vGP.z:vGP.y))*smoothstep(14.,5.,dn)*min(1.,rainK*1.6);if(dr.x>.01){float up=clamp(.5+dr.z*.5,0.,1.);vec3 dc=fogColor*mix(.25,1.5,up)+gs*2.;float da=dr.x*.5;outgoingLight=mix(outgoingLight*diffuseColor.a,dc,da)/max(mix(diffuseColor.a,1.,da),.01);diffuseColor.a=mix(diffuseColor.a,1.,da);}}}':'')+'}\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'glass'+(Q.std?1:0)+(Q.air?1:0)}
 else{const rm=prof==='rm',pr=rm?[1,1]:prof.split(':'),rough=+pr[0],metal=+pr[1],sf=SURF[t]&&Q.std?surfTex(t):null;
  const o={map:t==='white'||sf?null:texObj(t),vertexColors:true},x={sf,rm,soft:['grass','gravel','leaves'].includes(t),gloss:Q.ssr&&kind==='lit',bev:Q.std&&kind==='lit'};if(kind==='cut'){o.alphaTest=.5;o.side=T.DoubleSide}
  if(Q.std){o.roughness=sf?1:Math.max(.3,rough);o.metalness=metal;
   // canvas-painted things (signs, labels, posters) take a little relief from their own picture
   const bk=Q.bump&&o.map&&BUMP[t];if(bk){o.bumpMap=o.map;o.bumpScale=bk}
   m=new T.MeshStandardMaterial(o)}else m=new T.MeshLambertMaterial(o);
  if(lmk){const[rg,pg]=lmk.split(':'),R=G.regions[rg];if(R&&R.lmTex&&R.lmTex[+pg]){m.lightMap=R.lmTex[+pg];m.lightMapIntensity=LOOK.bake;x.lm2=R.lm2&&R.lm2[+pg];x.sky=!!R.sky;x.sun=!!R.sunSep}}
  litPatch(m,x)}
 return G.mats[key]=m;
}
/* give a place's meshes their materials. Only the place you're in (and the one you just left) has them: that is what
   decides which surfaces are painted and kept */
function regionMats(reg,off){const R=G.regions[reg];if(!R||!R.obj)return;G.matOff=G.matOff||new G.T.MeshBasicMaterial();R.mOn=!off;R.obj.traverse(o=>{if(o.isMesh&&o.userData.mk)o.material=off?G.matOff:getMat(o.userData.mk,o.userData.lmk)})}
function texObj(t){
 if(SURF[t])return surfTex(t).a;
 const X=G.tx[t];if(!X)return null;if(X.obj)return X.obj;
 const T=G.T,isA=X.atlas!==undefined,o=isA?G.atlas[X.atlas].tex:new T.CanvasTexture(X.c);
 if(!isA){o.colorSpace=T.SRGBColorSpace;o.wrapS=o.wrapT=T.RepeatWrapping;o.anisotropy=G.aniso;o.generateMipmaps=true;o.minFilter=T.LinearMipmapLinearFilter}
 return X.obj=o;
}
/* pack small, non-repeating textures (signs, posters, screens) into atlases to save draw calls */
function buildAtlases(){
 G.atlas=[];const T=G.T;const W=2048,H=2048;let A=null,sx=0,sy=0,sh=0;
 const fresh=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;A={c,x:c.getContext('2d'),n:G.atlas.length};G.atlas.push(A);sx=sy=sh=0};
 const list=Object.entries(G.tx).filter(([k,X])=>X.used&&!X.rep&&!X.sf&&!CUTGLOW[k]&&k!=='white'&&X.w<=512&&X.h<=512).sort((a,b)=>b[1].h-a[1].h);
 for(const[k,X]of list){const w=X.w+6,h=X.h+6;if(!A)fresh();if(sx+w>W){sx=0;sy+=sh;sh=0}if(sy+h>H){fresh()}
  const px=sx+3,py=sy+3;const x=A.x;
  if(!X.cut)for(const[ox,oy]of[[-2,0],[2,0],[0,-2],[0,2]])x.drawImage(X.c,px+ox,py+oy);x.drawImage(X.c,px,py);
  X.atlas=A.n;X.rect=[(px+1)/W,1-(py+X.h-1)/H,(X.w-2)/W,(X.h-2)/H];sx+=w;sh=Math.max(sh,h)}
 for(const A of G.atlas){const t=new T.CanvasTexture(A.c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=G.aniso;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;A.tex=t;A.c=null;A.x=null}
}
/* ---- lightmap packing: each lit quad is a rectangle of texels (its real size x density) with a texel of gutter round it.
   Zones are shared out evenly between the pages (a zone on one page is fewer draws), and each page is filled bottom-up,
   tallest first, against a skyline; the small change is gathered into strips first. That leaves a few per cent
   of a page unused, so a region gets the finest light its page budget can hold. */
function skyPut(K,S,W,H){let bi=-1,bx=0,by=1e9;for(let i=0;i<K.length;i++){const x=K[i][0];if(x+W>S)break;let y=0,j=i;const r=x+W;while(j<K.length&&K[j][0]<r){if(K[j][1]>y)y=K[j][1];if(y>=by)break;j++}if(y<by&&y+H<=S){by=y;bx=x;bi=i}}
 if(bi<0)return null;const r=bx+W;let j=bi,e=bx;while(j<K.length&&K[j][0]<r){e=j+1<K.length?K[j+1][0]:S;j++}const ins=[[bx,by+H]];if(e>r)ins.push([r,K[j-1][1]]);K.splice(bi,j-bi,...ins);
 if(bi+1<K.length&&K[bi+1][1]===by+H)K.splice(bi+1,1);if(bi>0&&K[bi-1][1]===by+H)K.splice(bi,1);return[bx,by]}
function packLM(Q,reg){
 const R=G.regions[reg]||{},maxP=(R.lmPages||{high:4,medium:3,low:2})[G.q]||3,n=Q.length;let D=G.lmTry||R.lmCap||9;
 for(;;D*=.96){let t=0,mx=0;for(const q of Q){q.cw=Math.max(q.mw||1,Math.ceil(q.w*D-.35));q.ch=Math.max(q.mh||1,Math.ceil(q.h*D-.35));t+=(q.cw+2)*(q.ch+2);if(q.cw>mx)mx=q.cw;if(q.ch>mx)mx=q.ch}
  const S=t<=1024*1024*.9&&mx<1000?1024:2048,A=S*S;if(D>.5&&(mx+2>S||t>maxP*A*.97))continue;
  const zt={};for(const q of Q)zt[q.z||0]=(zt[q.z||0]||0)+(q.cw+2)*(q.ch+2);const zs=Object.keys(zt).sort((a,b)=>zt[b]-zt[a]);
  for(let np=Math.max(1,Math.ceil(t/(A*.97)));np<=maxP;np++){
   const bin=Array(np).fill(0),zb={},L=bin.map(()=>[]),sky=bin.map(()=>[[0,0]]);let left=[];for(const z of zs){let b=0;for(let k=1;k<np;k++)if(bin[k]<bin[b])b=k;zb[z]=b;bin[b]+=zt[z]}for(const q of Q)L[zb[q.z||0]].push(q);
   const put=(it,p)=>{const r=skyPut(sky[p],S,it[0],it[1]);if(!r)return false;let x=r[0];for(const q of it[2]){q.pg=p;q.x=x+1;q.y=r[1]+1;x+=q.cw+2}return true},tall=(a,b)=>b[1]-a[1]||b[0]-a[0];
   for(let p=0;p<np;p++){const it=[],by={};for(const q of L[p])if(q.ch>10||q.cw>126)it.push([q.cw+2,q.ch+2,[q]]);else(by[q.ch]=by[q.ch]||[]).push(q);
    for(const h in by){let c=null;for(const q of by[h].sort((a,b)=>b.cw-a.cw)){if(!c||c[0]+q.cw+2>256)it.push(c=[0,+h+2,[]]);c[2].push(q);c[0]+=q.cw+2}}
    for(const q of it.sort(tall))if(!put(q,p))left.push(q)}
   if(left.sort(tall).every(q=>{for(let p=0;p<np;p++)if(put(q,p))return true;return false})||D<=.5)return{S,D,pages:np}}}
}
// make a geometry stand for one slice of its (shared) buffers, with bounds of its own
function sliceGeo(g,start,count){const T=G.T,a=g.attributes.position.array,ix=g.index.array;let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9;for(let i=start;i<start+count;i++){const k=ix[i]*3,x=a[k],y=a[k+1],z=a[k+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}
 const B=new T.Box3(new T.Vector3(x0,y0,z0),new T.Vector3(x1,y1,z1));g.setDrawRange(start,count);g.boundingBox=B;g.boundingSphere=B.getBoundingSphere(new T.Sphere())}
function finishRegions(){
 buildAtlases();for(const k in G.regions)finishRegion(k);
 for(const k in G.tx)if(G.tx[k].c&&G.tx[k].atlas!==undefined)G.tx[k].c=null;
 setQuality(G.q);
}
/* one place's quads into meshes. Also called on its own, for a place built after the game has started (33e_inside.js):
   its new pictures are too late for the shared sheets and stand on their own */
function finishRegion(k){
 const T=G.T;
  const R=G.regions[k];const root=new T.Group();root.visible=false;
  // merge groups that now share an atlas texture
  const merged={},LM=R.lm=packLM(G.qd[k]||[],k),QD=G.qd[k]||[];
  for(const gk in R.groups){const g=R.groups[gk],X=G.tx[g.t];let tk=g.t;
   if(X&&X.atlas!==undefined){const r=X.rect,d=g.d;for(let i=6;i<g.nv*GV;i+=GV){d[i]=r[0]+Math.min(1,Math.max(0,d[i]))*r[2];d[i+1]=r[1]+Math.min(1,Math.max(0,d[i+1]))*r[3]}tk='@atlas'+X.atlas}
   const mk=tk+'|'+g.kind+'|'+g.prof;
   // a merged mesh may only use one lightmap page, so split by page as well as chunk and material
   const c0=gk.split('|')[0]+'|'+mk+'|';let M=null,lp=-2;
   for(let f=0,v=0;f<g.fq.length;f++){const q=g.fq[f]>=0?QD[g.fq[f]]:null,pg=q?q.pg:-1,n=g.fn[f];if(pg!==lp){lp=pg;const ck=c0+pg;M=merged[ck]||(merged[ck]={mk,pg,g:[],s:[],n:[],q:[],nv:0,ni:0})}
    M.g.push(g);M.s.push(v);M.n.push(n);M.q.push(q);M.nv+=n;M.ni+=n===4?6:3;v+=n}}
  G.qd[k]=null;
  // everything in one cell shares one set of vertex buffers; each material draws its own slice of them. The ambient
  // occlusion pass doesn't care about materials, so it gets one mesh per cell that draws every solid slice at once
  const cells={};for(const ck in merged){const M=merged[ck];if(!M.nv)continue;const kd=M.mk.split('|')[1];M.solid=kd==='lit'||kd==='emit';const c=ck.split('|')[0];(cells[c]=cells[c]||[]).push(M)}
  for(const c in cells){const L=cells[c].sort((a,b)=>b.solid-a.solid);let n=0,ns=0,iN=0;for(const M of L){M.v0=n;M.start=iN;M.count=M.ni;n+=M.nv;iN+=M.ni;if(M.solid)ns+=M.ni}
   const po=new Float32Array(n*3),no=new Float32Array(n*3),uv=new Float32Array(n*2),co=new Float32Array(n*3),lu=new Uint16Array(n*2),bv=new Int16Array(n*4),ia=n>65535?new Uint32Array(iN):new Uint16Array(iN),lk=65535/LM.S;
   for(const M of L){let w=M.v0,o=M.start;for(let f=0;f<M.s.length;f++){const d=M.g[f].d,q=M.q[f],e=M.n[f];let i=M.s[f]*GV;ia[o++]=w;ia[o++]=w+1;ia[o++]=w+2;if(e===4){ia[o++]=w;ia[o++]=w+2;ia[o++]=w+3}
     for(let c=0;c<e;c++,w++,i+=GV){const a=w*3,b=w*2,h=w*4;po[a]=d[i];po[a+1]=d[i+1];po[a+2]=d[i+2];no[a]=d[i+3];no[a+1]=d[i+4];no[a+2]=d[i+5];uv[b]=d[i+6];uv[b+1]=d[i+7];co[a]=d[i+8];co[a+1]=d[i+9];co[a+2]=d[i+10];if(q){lu[b]=Math.round((q.x+d[i+11]*q.cw)*lk);lu[b+1]=Math.round((q.y+d[i+12]*q.ch)*lk)}bv[h]=d[i+13];bv[h+1]=d[i+14];bv[h+2]=d[i+15];bv[h+3]=d[i+16]}}M.g=M.s=M.n=M.q=null}
   const A=(a,z,u)=>new T.BufferAttribute(a,z,u),ga={position:A(po,3),normal:A(no,3),uv:A(uv,2),color:A(co,3),lmuv:A(lu,2,true),bev:A(bv,4),index:A(ia,1)};ga.uv1=ga.lmuv;for(const M of L)M.ga=ga;
   if(ns){const g=new T.BufferGeometry();g.setAttribute('position',ga.position);g.setAttribute('normal',ga.normal);g.setIndex(ga.index);sliceGeo(g,0,ns);const m=new T.Mesh(g,G.aoM=G.aoM||new T.MeshBasicMaterial());m.userData.ao=1;m.userData.zone=+c.split('~')[0];m.visible=false;m.matrixAutoUpdate=false;cells[c].aoMesh=m}}
  for(const ck in merged){const M=merged[ck];if(!M.count)continue;
   if(M.mk.startsWith('@atlas')){const n=+M.mk.split('|')[0].slice(6);const ak='@atlas'+n;if(!G.tx[ak])G.tx[ak]={atlas:n,used:true}}
   const g=new T.BufferGeometry();for(const k2 of['position','normal','uv','color','bev'])g.setAttribute(k2,M.ga[k2]);if(M.pg>=0){g.setAttribute('uv1',M.ga.uv1);g.setAttribute('lmuv',M.ga.lmuv)}g.setIndex(M.ga.index);sliceGeo(g,M.start,M.count);
   const mesh=new T.Mesh(g,null);mesh.userData.mk=M.mk;mesh.userData.pg=M.pg;mesh.userData.reg=k;mesh.userData.zone=+ck.split('~')[0];const kd=M.mk.split('|')[1];if(kd==='glass'||kd==='cut')mesh.userData.noAO=1;mesh.matrixAutoUpdate=false;root.add(mesh)}
  for(const c in cells)if(cells[c].aoMesh)root.add(cells[c].aoMesh);
  R.groups=null;R.obj=root;G.scene.add(root);
  // zone visibility: names to indices (a zone always sees itself; 'see' is symmetric so a doorway works both ways)
  const Z=G.zones[k]||[],ix={};Z.forEach((q,i)=>ix[q.n]=i);for(const q of Z)q.vs=new Set();
  Z.forEach((q,i)=>{q.vs.add(i);for(const n of q.see){const j=ix[n];if(j===undefined){console.warn('zone '+q.n+' sees unknown '+n);continue}q.vs.add(j);Z[j].vs.add(i)}});
  // looking through a door into a hub (a corridor, the Ring, the lobby) you see whatever that hub opens onto too
  const one=Z.map(q=>new Set(q.vs));Z.forEach((q,i)=>{for(const j of one[i])if(Z[j].hub)for(const k of one[j])q.vs.add(k)});
  // the outdoors is one space: seeing any of it means seeing all of it
  const sky=Z.map((q,i)=>q.sky?i:-1).filter(i=>i>=0);Z.forEach(q=>{if(sky.some(j=>q.vs.has(j)))for(const j of sky)q.vs.add(j)});
  R.zkey=null;
  const H={},SH={};
  const put=(Tb,b,x0,z0,x1,z1)=>{for(let x=Math.floor(x0/4);x<=Math.floor(x1/4);x++)for(let z=Math.floor(z0/4);z<=Math.floor(z1/4);z++)(Tb[x+','+z]=Tb[x+','+z]||[]).push(b)};
  for(const b of G.boxes[k])put(H,b,b[0],b[1],b[2],b[3]);
  for(const s of G.surf[k])put(SH,s,s.x0,s.z0,s.x1,s.z1);
  R.hash=H;R.shash=SH;
}
/* show only the zones visible from where the camera is (and anything outside every zone) */
function zoneCull(reg,x,y,z){const R=G.regions[reg],Z=G.zones[reg];if(!R||!R.obj||!Z||!Z.length)return;
 if(window.__noCull){if(R.zkey!=='all'){R.zkey='all';for(const o of R.obj.children)if(o.userData.ao)o.userData.on=true;else o.visible=true}return}
 let at=zonesAt(reg,x,y,z,1.2);if(at.length>1)at=at.filter(i=>!Z[i].bg);const key=at.join(',');if(key===R.zkey)return;R.zkey=key;
 let vis=null;if(at.length){vis=new Set();for(const i of at)for(const j of Z[i].vs)vis.add(j)}
 for(const o of R.obj.children){const zi=o.userData.zone,on=vis===null||zi<0||vis.has(zi);if(o.userData.ao)o.userData.on=on;else o.visible=on}}
/* ---- light pool: the nearest level lights are mirrored into a fixed set of real point lights ---- */
/* ---- light pool (only without baked lighting): the nearest level lights are mirrored into a few real point lights ---- */
function updLights(dt,force){
 const reg=WD.reg,L=G.lights[reg]||[];const P=G.pool;if(!P.length)return;
 G.poolT-=dt;
 if(force||G.poolReg!==reg||G.poolT<=0){G.poolT=.2;
  const instant=force||G.poolReg!==reg;G.poolReg=reg;
  const ex=WD.x,ey=WD.eye,ez=WD.z,fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw);
  const sc=[];for(let i=0;i<L.length;i++){const l=L[i],dx=l[0]-ex,dy=(l[1]-ey)*1.6,dz=l[2]-ez,d=Math.hypot(dx,dy,dz);const ahead=(dx*fx+dz*fz)/(d||1);const s=d-l[6]*.55-ahead*3;if(d<l[6]+26)sc.push([s,i])}
  sc.sort((a,b)=>a[0]-b[0]);const want=new Set(sc.slice(0,P.length).map(s=>s[1]));
  const have=new Set();
  for(const p of P){const u=p.userData;if(u.src>=0&&want.has(u.src)&&!instant){u.tk=1;have.add(u.src)}else{u.tk=0;if(instant){u.k=0;u.src=-1}}}
  const free=P.filter(p=>p.userData.src<0||(p.userData.k<=.01&&p.userData.tk===0));
  for(const i of want){if(have.has(i))continue;const p=free.shift();if(!p)break;const l=L[i],u=p.userData;u.src=i;u.k=instant?1:0;u.tk=1;
   p.position.set(l[0],l[1],l[2]);p.color.setRGB(...lcol(l));p.distance=l[6]*LOOK.reach;u.base=l[7]*G.LK}
 }
 for(const p of P){const u=p.userData;if(u.src<0){p.intensity=0;continue}u.k+=(u.tk-u.k)*Math.min(1,dt*5);if(u.tk===0&&u.k<.01){u.k=0;u.src=-1}
  p.intensity=u.base*u.k}
}
/* ---- characters as lit, camera-facing cut-outs ---- */
const SPRW=454,SPRH=1280;
/* a character from the creator art: the full body, feet on the same line and at the same scale as the drawn figures */
function artTex(key,A){G.stx=G.stx||{};if(G.stx[key])return G.stx[key];const T=G.T;
 const c=document.createElement('canvas');c.width=SPRW;c.height=SPRH;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=G.aniso;
 artReady(A).then(src=>{const img=new Image();img.onload=()=>{const x=c.getContext('2d'),s=SPRW/SPUW,k=ARTP.k,b=A.body;x.clearRect(0,0,c.width,c.height);
  x.imageSmoothingQuality='high';x.drawImage(img,(SPUW/2+(b[0]-A.cx)*k)*s,(SPF+(b[1]-A.foot)*k)*s,b[2]*k*s,b[3]*k*s);t.needsUpdate=true};img.src=src});
 return G.stx[key]=t}
function spriteTex(key,svg,w,h){
 G.stx=G.stx||{};if(G.stx[key])return G.stx[key];const T=G.T;w=w||SPRW;h=h||SPRH;
 const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=G.aniso;
 const img=new Image();img.onload=()=>{const x=c.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(img,0,0,w,h);t.needsUpdate=true;t.rdy=1};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(typeof svg==='function'?svg():svg);
 return G.stx[key]=t;
}
function blobTex(){if(G.blob)return G.blob;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(.6,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new G.T.CanvasTexture(c);return G.blob=t}
function cutout(texture,w,h,o){
 const T=G.T;o=o||{};
 const geo=new T.PlaneGeometry(w,h);geo.translate(0,h/2,0);
 const mat=new T.MeshLambertMaterial({map:texture,alphaTest:.5,emissive:0xffffff,emissiveMap:texture,emissiveIntensity:o.glow!==undefined?o.glow:.22});
 const m=new T.Mesh(geo,mat);m.userData.noAO=1;
 if(!o.noShadow){const s=new T.Mesh(new T.PlaneGeometry(w*.95,w*.5),new T.MeshBasicMaterial({map:blobTex(),transparent:true,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.y=.025;s.renderOrder=1;s.userData.noAO=1;const gg=new T.Group();gg.add(s);gg.add(m);gg.userData.body=m;cutLight(gg,w,h);return gg}
 const gg=new T.Group();gg.add(m);gg.userData.body=m;return gg;
}
function markObj(){
 const T=G.T;if(!G.markTex){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#ffd166';x.beginPath();x.arc(64,64,52,0,7);x.fill();x.strokeStyle='#1b1026';x.lineWidth=8;x.stroke();x.fillStyle='#1b1026';x.font='bold 78px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('!',64,70);G.markTex=new T.CanvasTexture(c);G.markTex.colorSpace=T.SRGBColorSpace}
 const s=new T.Sprite(new T.SpriteMaterial({map:G.markTex,color:new T.Color(1.6,1.5,1.3),fog:true}));s.scale.set(.42,.42,1);return s;
}
function ringObj(){
 const T=G.T;const g=new T.RingGeometry(.42,.52,40);g.rotateX(-Math.PI/2);
 const m=new T.Mesh(g,new T.MeshBasicMaterial({color:new T.Color(2.2,1.7,.8),transparent:true,opacity:.8,depthWrite:false}));m.renderOrder=2;m.userData.noAO=1;return m;
}
