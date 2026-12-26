/* ============ THE LAND ROUND THE CITY: SEEING IT ============
   28h_land.js knows how high everything is; this draws it. The ground in squares, the sea and the lake, ribbons of road
   with their verges and bridges, walls and hedges, twenty thousand trees (real ones near you, flat pictures of the same
   trees further off), and the grass round your feet. Places are built with at(): the ordinary building kit, working
   round its own origin, set down on the hillside where it belongs. */
const COUNTRY=(()=>{
const L=LAND,GY=CB.GY,cl=(x,a,b)=>x<a?a:x>b?b:x,mix=L.mix,sm=L.sm;let T=null,root=null,cast=null,farc=null,BU=null;
const{X0,Z0,C,NX,NZ,SEA,SITE}=L;
/* ---------- which piece of the drawing something belongs to ---------- */
const CS=240;
function cell(x,z){const CH=CITYPLAN.CH,id='L'+Math.floor(x/CS)+','+Math.floor(z/CS);return CH[id]||(CH[id]={id,o:1,m:new CGL.Geo(),d:new CGL.Geo(),x0:1e9,z0:1e9,x1:-1e9,z1:-1e9})}
const into=(x,z,seed)=>{const c=cell(x,z);CB.set(c.m,c.d,seedR('land'+seed),undefined);return c};
/* ---------- setting things down ---------- */
/* everything the kit builds inside fn is moved to x,z (y is the ground there) and turned by yaw */
function at(x,z,yaw,fn,y){const Buf=CGL.Buf,P=Buf.off,c=Math.cos(yaw||0),s=Math.sin(yaw||0);const A=[CB.BOX,CB.TOP,CB.FLOOR,CB.PROPS,CB.PARK,CB.WALK,CB.SHOPS,CB.HEADS,CGL.LAMPS],n=A.map(a=>a.length);y=y||0;
 if(P){const pc=P[3]===undefined?1:P[3],ps=P[4]||0;Buf.off=[P[0]+x*pc+z*ps,P[1]+y,P[2]+z*pc-x*ps,c*pc-s*ps,s*pc+c*ps]}else Buf.off=[x,y,z,c,s];if(Math.abs(Buf.off[4])<1e-6&&Buf.off[3]>.999)Buf.off.length=3;
 try{fn()}finally{Buf.off=P}
 const tx=(a,b)=>x+a*c+b*s,tz=(a,b)=>z+b*c-a*s,rect=(q,i)=>{const p=[[q[i],q[i+1]],[q[i+2],q[i+1]],[q[i+2],q[i+3]],[q[i],q[i+3]]].map(([a,b])=>[tx(a,b),tz(a,b)]);return[Math.min(...p.map(v=>v[0])),Math.min(...p.map(v=>v[1])),Math.max(...p.map(v=>v[0])),Math.max(...p.map(v=>v[1]))]};
 A.forEach((a,k)=>{for(let i=n[k];i<a.length;i++){const q=a[i];if(k===0){const r=rect(q,0);q[0]=r[0];q[1]=r[1];q[2]=r[2];q[3]=r[3];q[4]+=y;q[5]+=y}else if(k===1){const r=rect(q,0);q[0]=r[0];q[1]=r[1];q[2]=r[2];q[3]=r[3]}
   else if(k===2){const r=rect([q.x0,q.z0,q.x1,q.z1],0);if(q.ax&&Math.abs(s)>.7){const sw=q.ax==='x'?s>0:s<0;/* ramps only turn by quarters */q.ax=q.ax==='x'?'z':'x';if(sw){const t=q.ya;q.ya=q.yb;q.yb=t}}else if(q.ax&&c<-.7){const t=q.ya;q.ya=q.yb;q.yb=t}q.x0=r[0];q.z0=r[1];q.x1=r[2];q.z1=r[3];if(q.y!==undefined)q.y+=y;else{q.ya+=y;q.yb+=y}}
   else if(k===4){const X=tx(q[0],q[1]);q[1]=tz(q[0],q[1]);q[0]=X;q[2]+=yaw||0}
   else if(k===5){q.a=[tx(q.a[0],q.a[1]),tz(q.a[0],q.a[1])];q.b=[tx(q.b[0],q.b[1]),tz(q.b[0],q.b[1])]}
   else{const X=tx(q.x,q.z);q.z=tz(q.x,q.z);q.x=X;if(q.y!==undefined)q.y+=y;if(q.yw!==undefined)q.yw+=yaw||0;if(q.d&&yaw){const D='senw',i0=D.indexOf(q.d);if(i0>=0)q.d=D[(i0+Math.round((yaw||0)/(Math.PI/2))+8)%4]}if(q.box&&k===8)q.box=rect(q.box,0);if(q.bx)q.bx=[tx(q.bx[0],q.bx[2]),q.bx[1]+y,tz(q.bx[0],q.bx[2])]}}})}
/* a place: its own piece of the drawing, its own origin. Inside, y = .12 is the ground, as it is in town */
const BUILD=Object.create(null);
function place(id){const p=SITE[id],k='S'+id,CH=CITYPLAN.CH,c=CH[k]=CH[k]||{id:k,o:1,m:new CGL.Geo(),d:new CGL.Geo(),x0:1e9,z0:1e9,x1:-1e9,z1:-1e9,site:id};CB.set(c.m,c.d,seedR('site'+id),undefined);at(p.x,p.z,0,()=>BUILD[id](p,CB.M,CB.D),p.y-GY);for(let i=0;i<0;i++);}
/* ground height under a point given in a place's own measure */
const dip=(p,x,z)=>(L.ground(p.x+x,p.z+z)||0)-p.y+GY;
/* ---------- strips: roads, verges, walls. Two lines of points, joined up, with smooth normals ---------- */
function strip(G,cls,A,B,o){const b=G.buf(cls),n=A.length;if(n<2)return;b.room(n*2);const col=CGL.hex(o.c||'#ffffff'),d=o.d||[0,0,0,0],i0=b.n,al=col[3]===undefined?255:col[3];let v=o.v0||0;
 for(let i=0;i<n;i++){const p=A[i],q=B[i],e=Math.min(n-1,i+1),f=Math.max(0,i-1);let ax=A[e][0]-A[f][0],ay=A[e][1]-A[f][1],az=A[e][2]-A[f][2],bx=q[0]-p[0],by=q[1]-p[1],bz=q[2]-p[2];let nx=by*az-bz*ay,ny=bz*ax-bx*az,nz=bx*ay-by*ax;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;if(i)v+=Math.hypot(p[0]-A[i-1][0],p[1]-A[i-1][1],p[2]-A[i-1][2]);
  const s=o.s||1,u0=o.pl?o.pl[0]:(o.u0||0)/s,u1=o.pl?o.pl[0]:(o.u1===undefined?Math.hypot(bx,by,bz):o.u1)/s,w=o.pl?o.pl[1]:v/s;const ca=o.ca||col,cb=o.cb||col,na=o.n||[nx,ny,nz];b.v(p[0],p[1],p[2],...na,u0,w,ca,ca[3]===undefined?al:ca[3],d);b.v(q[0],q[1],q[2],...na,u1,w,cb,cb[3]===undefined?al:cb[3],o.db||d)}
 for(let i=0;i<n-1;i++){const a=i0+i*2;b.i.push(a,a+1,a+3,a,a+3,a+2)}}
/* ---------- the ground ---------- */
const TERR=[];
function terrain(){const H=L.H,n=NX*NZ,W=new Uint8Array(n*4),N=new Int8Array(n*4),SC=[];for(const id in SITE){const s=SITE[id];SC.push(s)}
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const o=j*NX+i,x=X0+i*C,z=Z0+j*C,h=H[o],a=H[o-(i>0?1:0)],b=H[o+(i<NX-1?1:0)],c=H[o-(j>0?NX:0)],d=H[o+(j<NZ-1?NX:0)],gx=(b-a)/(2*C),gz=(d-c)/(2*C),l=Math.hypot(gx,1,gz);N[o*4]=-gx/l*127;N[o*4+1]=127/l;N[o*4+2]=-gz/l*127;
  let rk=sm((Math.hypot(gx,gz)-.62)/.5),sa=0,so=0,lt=0;const s=L.coast(z)-x;if(s<120){const k=L.cliff(z);sa=(1-k)*sm((92-s)/26)*sm((1.6-h)/1.5);rk=Math.max(rk,k*sm((34-s)/22)*sm((9-s)/12+.2));if(h<SEA)sa=Math.max(sa,1-k);if(x>648&&z>-396&&z<-96&&h<3&&!(z<-364&&x<706)){sa=1;rk=0}}
  if(x<-440&&h<-1.4&&s>200)so=sm((-1.2-h)/1.6);if(x<L.DAMX+30&&h<L.LAKE.y+1.2)so=Math.max(so,sm((L.LAKE.y+1.2-h)/.9)*.9);
  const wd=L.wood(x,z);lt=Math.min(1,wd[0]*1.25);if(wd[1]==='p')so=Math.max(so,wd[0]*.18);if(h>70)rk=Math.max(rk,sm((L.fb(x/46,z/46,3)-.60)/.1)*.75*sm((h-70)/40));
  const q=SITE.quarry,qx=Math.max(Math.abs(x-q.x)-q.a,0),qz=Math.max(Math.abs(z-q.z)-q.b,0),qd=Math.hypot(qx,qz);if(qd<44){rk=Math.max(rk,sm((44-qd)/20));if(!qx&&!qz)so=.55}
  W[o*4]=rk*255;W[o*4+1]=sa*255;W[o*4+2]=so*255;W[o*4+3]=lt*255}
 TERR.W=W;const K=24,gm=CGL.mat('gd');
 for(let cj=0;cj<NZ-1;cj+=K)for(let ci=0;ci<NX-1;ci+=K){const w=Math.min(K,NX-1-ci),h=Math.min(K,NZ-1-cj),ix=[];const id=(i,j)=>j*(w+1)+i;let top=-99;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=X0+(ci+i)*C,z=Z0+(cj+j)*C;if(x>=-472&&x<472&&z>=-352&&z<384)continue;const o=(cj+j)*NX+ci+i,m=Math.max(H[o],H[o+1],H[o+NX],H[o+NX+1]);if(m<SEA-5.5&&x>470)continue;top=Math.max(top,m);const a=id(i,j),b=id(i+1,j),c=id(i,j+1),d=id(i+1,j+1);ix.push(a,c,b,b,c,d)}
  if(!ix.length)continue;const nv=(w+1)*(h+1),p=new Float32Array(nv*3),nn=new Int8Array(nv*4),cc=new Uint8Array(nv*4);for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const k=id(i,j),o=(cj+j)*NX+ci+i;p[k*3]=X0+(ci+i)*C;p[k*3+1]=H[o];p[k*3+2]=Z0+(cj+j)*C;for(let e=0;e<4;e++){nn[k*4+e]=N[o*4+e];cc[k*4+e]=W[o*4+e]}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nn,4,true));g.setAttribute('aC',new T.BufferAttribute(cc,4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(ix),1));g.computeBoundingSphere();const m=new T.Mesh(g,gm);m.matrixAutoUpdate=false;m.userData.cls='gd';root.add(m);TERR.push(m);
  for(const S of[cast,farc]){const q=new T.Mesh(g,bakeMats().sdep);q.matrixAutoUpdate=false;S.add(q)}}
 // and hills beyond the hills, coarsely
 {const F=5200,S=130,nx=Math.ceil(2*F/S),p=[],nn=[],cc=[],ix=[],at2=new Map(),hh=(x,z)=>L.wild(x,z)+(x<-1500?sm((-1500-x)/900)*60:0)+(z<-1300?sm((-1300-z)/900)*70:0),vx=(i,j)=>{const k=j*4096+i;let v=at2.get(k);if(v!==undefined)return v;const x=-F+i*S,z=-F+j*S,h=hh(x,z)-(x>X0-60&&x<X0+NX*C&&z>Z0-60&&z<Z0+NZ*C?9:0),gx=(hh(x+40,z)-hh(x-40,z))/80,gz=(hh(x,z+40)-hh(x,z-40))/80,l=Math.hypot(gx,1,gz);p.push(x,h,z);nn.push(-gx/l,1/l,-gz/l);cc.push(0,0,0,Math.round(255*sm((L.fb(x/300,z/300,3)-.42)/.12)));v=p.length/3-1;at2.set(k,v);return v};
  for(let j=0;j<nx;j++)for(let i=0;i<nx;i++){const x=-F+i*S,z=-F+j*S;if(x>1500||x>X0+S&&x+S<X0+NX*C-S&&z>Z0+S&&z+S<Z0+NZ*C-S)continue;const a=vx(i,j),b=vx(i+1,j),c=vx(i,j+1),d=vx(i+1,j+1);ix.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(nn),3));g.setAttribute('aC',new T.BufferAttribute(new Uint8Array(cc),4,true));g.setIndex(ix);g.computeBoundingSphere();const m=new T.Mesh(g,gm);m.matrixAutoUpdate=false;m.userData.cls='gd';m.userData.noAO=1;root.add(m)}
 // the same heights for the shaders, and which crop is in which square
 const F16=new Uint16Array(n);for(let i=0;i<n;i++)F16[i]=T.DataUtils.toHalfFloat(H[i]);const t=new T.DataTexture(F16,NX,NZ,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;CGL.U.landT.value=t;CGL.U.landR.value.set(X0-C/2,Z0-C/2,1/(NX*C),1/(NZ*C));
 const KC={wheat:1,rape:2,plough:3,grass:4,veg:5,vine:6,orchard:4,fair:9},cr=new Uint8Array(n);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const f=L.field(X0+(i+.5)*C,Z0+(j+.5)*C);if(f){const q=L.FIELD[f-1];cr[j*NX+i]=KC[q[4]]+(q[5]?16:0)}}
 for(const f of L.FAIR||[])for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+(i+.5)*C,z=Z0+(j+.5)*C;if(Math.hypot((x-f[0])/f[2],(z-f[1])/f[3])<1)cr[j*NX+i]=9+(f[4]?16:0)}
 const ct=new T.DataTexture(cr,NX,NZ,T.RedFormat,T.UnsignedByteType);ct.needsUpdate=true;CGL.U.cropT.value=ct;CGL.U.cropR.value.set(X0,Z0,1/(NX*C),1/(NZ*C));L.crop=(x,z)=>{const i=Math.floor((x-X0)/C),j=Math.floor((z-Z0)/C);return i<0||j<0||i>=NX||j>=NZ?0:cr[j*NX+i]&15};
 L.weigh=(x,z)=>{const i=cl(Math.round((x-X0)/C),0,NX-1),j=cl(Math.round((z-Z0)/C),0,NZ-1),o=(j*NX+i)*4;return[W[o]/255,W[o+1]/255,W[o+2]/255,W[o+3]/255]}}
/* ---------- the sea, the river outside the walls, the lake ---------- */
function water(){const G=new CGL.Geo(),q=(x0,z0,x1,z1,y)=>G.q('wa',[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[0,0,1,1],'#ffffff',[0,0,0,0],[0,1,0]);
 for(const[a,b,c,d]of[[472,-1500,1300,-19],[472,-19,1300,59],[472,59,1300,1500],[1300,-6500,7800,6500],[300,-6500,1300,-1500],[300,1500,1300,6500],[L.DAMX,-90,-472,190]])q(a,b,c,d,SEA);
 q(-1790,-290,L.DAMX+.5,320,L.LAKE.y);const g=G.group();root.add(g)}
/* ---------- roads ---------- */
const RT='sf:tarmac',VG=[0,0,235,0],VO=[0,0,0,0];
const inside=p=>Math.abs(p[0])<467.05&&p[2]>-347.05&&p[2]<377.05;
function roads(){const D=L.ND;
 for(const r of L.RD){const P=[];for(let i=0;i<r.P.length;i++){const p=r.P[i];if(inside(p)){const q=r.P[i+1]&&!inside(r.P[i+1])?r.P[i+1]:r.P[i-1]&&!inside(r.P[i-1])?r.P[i-1]:null;if(!q)continue;let a=0,b=1;for(let k=0;k<12;k++){const m=(a+b)/2,t=[mix(p[0],q[0],m),0,mix(p[2],q[2],m)];inside(t)?a=m:b=m}P.push([mix(p[0],q[0],b),0,mix(p[2],q[2],b),mix(p[3],q[3],b),q[4],q[5],0])}else P.push(p)}
  r.D=P;const w=r.w/2,main=r.k==='m',side=(p,o,y)=>[p[0]-p[5]*o,p[1]+(y||0),p[2]+p[4]*o];/* o to the right of the way the points run */
  const dirt=r.k==='t'||r.spur&&['fest','clerks','camp','quarry','bramble'].includes(r.b.slice(1));
  for(let i=0;i<P.length-1;){let j=i+1;const br=P[i][6]&&P[i+1][6],cx=Math.floor(P[i][0]/CS),cz=Math.floor(P[i][2]/CS);while(j<P.length-1&&j-i<40&&!!(P[j][6]&&P[j+1][6])===!!br&&Math.floor(P[j][0]/CS)===cx&&Math.floor(P[j][2]/CS)===cz)j++;const S=P.slice(i,j+1),c=into((P[i][0]+P[i+1][0])/2,(P[i][2]+P[i+1][2])/2,r.n+i),M=CB.M,E=CB.D;
   strip(M,dirt?'sf:gravel':RT,S.map(p=>side(p,-w)),S.map(p=>side(p,w)),{s:dirt?2.4:CGL.tileOf(RT),v0:P[i][3],c:dirt?'#a08c70':'#ffffff',d:dirt?[0,.8,0,0]:[1,0,0,0]});
   if(!br){for(const s of[-1,1]){const A=S.map(p=>side(p,s*w)),B=S.map(p=>{const q=side(p,s*(w+3.4)),h=L.inCity(q[0],q[2])?.1:L.soil(q[0],q[2]);return[q[0],Math.min(h-.03,p[1]+1.4),q[2]]});s>0?strip(M,'gd',A,B,{pl:[0,0],ca:VG,cb:VO,c:VO}):strip(M,'gd',B,A,{pl:[0,0],ca:VO,cb:VG,c:VO})}}else span(r,S,w,side);
   // paint
   if(!dirt&&r.w>=6.5){const mk=(a,b,o,t)=>{const l=side(a,o-t),q=side(a,o+t),u=side(b,o+t),v=side(b,o-t);for(const e of[l,q,u,v])e[1]+=.016;E.q('mk',l,q,u,v,[0,0,1,1],'#e6e3d8',[.34,0,0,0],[0,1,0])},lp=(a,b,t)=>a.map((v,k)=>mix(v,b[k],t));for(let k=0;k<S.length-1;k++){const a=S[k],b=S[k+1];if(Math.hypot(b[0]-a[0],b[2]-a[2])<2)continue;if(r.w>=7)mk(lp(a,b,.18),lp(a,b,r.w>8?.82:.6),0,.06);if(main){mk(a,b,w-.32,.06);mk(a,b,-w+.32,.06)}}}
   i=j}}
 // where roads meet, a patch of tarmac over the join
 for(const k in D){const n=D[k];if(n.ring!==undefined||n.sp)continue;const W=L.RD.filter(r=>r.a===k||r.b===k).map(r=>r.w),R=Math.max(...W)/2+2.2;into(n.x,n.z,'n'+k);disc(CB.M,RT,n.x,n.y+.006,n.z,R,[1,0,0,0])}
 for(const r of L.RD)if(r.spur){const n=D[r.a];into(n.x,n.z,'n'+r.a);}}
function disc(G,cls,x,y,z,R,d,c){const n=20,s=CGL.tileOf(cls),up=[0,1,0];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=[x+Math.sin(a)*R,y,z+Math.cos(a)*R],q=[x+Math.sin(b)*R,y,z+Math.cos(b)*R];G.tri(cls,[x,y,z],p,q,[x/s,-z/s,p[0]/s,-p[2]/s,q[0]/s,-q[2]/s],c||'#ffffff',d,[up,up,up])}}
/* a bridge: sides, underneath, a parapet and legs in the water */
function span(r,S,w,side){const M=CB.M,E=CB.D,st=r.crest?'sf:concrete':'sf:ashlar',c=r.crest?'#a5a19a':'#a99c86',d=[0,1,0,0],e=w+.45,A=[0,1,0,0];const ln=(o,y)=>S.map(p=>side(p,o,y));
 for(const s of[-1,1]){const pr=(a,b)=>s<0?strip(M,st,a,b,{s:2.4,d,c}):strip(M,st,b,a,{s:2.4,d,c});pr(ln(s*e,-1.5),ln(s*e,1.05));/* outside */pr(ln(s*e,1.05),ln(s*w,1.05));pr(ln(s*w,1.05),ln(s*w,-.02));
  for(let k=0;k<S.length-1;k++){const p=S[k],q=S[k+1],L0=Math.hypot(q[0]-p[0],q[2]-p[2]),n=Math.max(1,Math.ceil(L0/1.6));for(let i=0;i<n;i++){const a=side([mix(p[0],q[0],(i+.5)/n),mix(p[1],q[1],(i+.5)/n),mix(p[2],q[2],(i+.5)/n),0,p[4],p[5]],s*(w+.22));CB.BOX.push([a[0]-.7,a[2]-.7,a[0]+.7,a[2]+.7,a[1]-2,a[1]+1.1].map((v,i2)=>i2===0&&Math.abs(p[4])<.5?a[0]-.25:i2===2&&Math.abs(p[4])<.5?a[0]+.25:i2===1&&Math.abs(p[4])>=.5?a[2]-.25:i2===3&&Math.abs(p[4])>=.5?a[2]+.25:v))}}}
 strip(M,st,ln(e,-1.5),ln(-e,-1.5),{s:2.4,d,c:'#6f6b64'});if(!r.crest)for(let k=2;k<S.length-1;k+=3){const p=S[k],h=L.soil(p[0],p[2])||SEA;if(p[1]-h<2.6)continue;at(p[0],p[2],Math.atan2(-p[5],p[4])*1,()=>{CB.M.box('sf:ashlar',-.8,Math.min(h-1,SEA-1.5),-w-.2,.8,p[1]-1.4,w+.2,c,{d:A});CB.M.box('sf:ashlar',-1.1,Math.min(h-1,SEA-1.5),-w-.5,1.1,SEA+.9,w+.5,c,{d:A})},0)}}
/* ---------- the strip between the ring road and the fields ---------- */
function edge(){const PV2='sf:pavers',pc='#b4aea4',pd=[0,.85,0,0],V=TOWN.V,HH=TOWN.H,gaps={W:[],E:[],N:[],S:[]};for(const r of L.RD)for(const e of[r.a,r.b]){const n=L.ND[e];if(n.ring===undefined)continue;const p=r.D.find(q=>1),x=n.x,z=n.z,h=r.w/2+1.2;if(e[0]==='W')gaps.W.push([z-h,z+h]);if(e[0]==='E')gaps.E.push([z-h,z+h]);if(e[0]==='N')gaps.N.push([x-h,x+h]);if(e[0]==='S')gaps.S.push([x-h,x+h])}
 const runs=(a,b,g,cut)=>{const o=[];let s=a;for(const[p,q]of[...g,...(cut||[])].sort((m,n)=>m[0]-n[0])){if(p>s)o.push([s,p]);s=Math.max(s,q)}if(b>s)o.push([s,b]);return o};const chop=(a,b)=>{const o=[];for(let u=a;u<b;){const e=Math.min(b,Math.floor(u/120+1)*120);o.push([u,e]);u=e}return o};
 const riv=[[TOWN.RIV.z0,TOWN.RIV.z1]];
 const slab=(x0,z0,x1,z1)=>{into(cl((x0+x1)/2,-1e4,1e4),(z0+z1)/2,'ed'+x0+z0);CB.M.flat(PV2,x0,z0,x1,z1,GY,pc,pd)},kb=(x0,z0,x1,z1)=>CB.D.box('pl',x0,0,z0,x1,GY+.004,z1,'#a5a099',{r:.75});
 for(const[a,b]of runs(-472,472,gaps.N))for(const[p,q]of chop(a,b)){slab(p,-352,q,-347);kb(p,-347.14,q,-347)}for(const[a,b]of runs(-472,472,gaps.S))for(const[p,q]of chop(a,b)){slab(p,377,q,384);kb(p,377,q,377.14)}
 for(const[a,b]of runs(-347,377,gaps.W,riv))for(const[p,q]of chop(a,b)){slab(-472,p,-467,q);kb(-467.14,p,-467,q)}for(const[a,b]of runs(-347,377,gaps.E,riv))for(const[p,q]of chop(a,b)){slab(467,p,472,q);kb(467,p,467.14,q)}
 // the ends of the kerb where a road goes out
 for(const[k,g]of Object.entries(gaps))for(const[p,q]of g)for(const u of[p,q]){if(k==='N')kb(u-.07,-352,u+.07,-347);if(k==='S')kb(u-.07,377,u+.07,384);if(k==='W')kb(-472,u-.07,-467,u+.07);if(k==='E')kb(467,u-.07,472,u+.07)}
 // the river leaves town between walls and goes on without them, on one side; on the other it's quays all the way
 const D1=[0,1,0,0];for(const[z0,z1,wz,s]of[[-26,-19,-19,1],[59,66,59,-1]])for(let u=472;u<712;u+=60){const x1=Math.min(712,u+60);into(u+30,z0,'quay'+u+z0);CB.M.flat(PV2,u,z0,x1,z1,GY,'#b5aa95',pd);{/* a kerb along the edge, with gaps where steps go down */const cut=s>0?[516,552,588,624,662].filter(q=>q>u&&q<x1):[];let a=u;for(const q of[...cut,1e9]){const e=Math.min(x1,q-1.1);CB.D.box('sf:ashlar',a,GY,wz-(s>0?.5:0),e,GY+.24,wz+(s>0?0:.5),'#b5aa92',{d:D1});CB.col(a,wz-.5,e,wz+.5,-6,GY+.45);a=q+1.1}}if(s>0)CB.M.q('sf:ashlar',[u,-8,wz],[x1,-8,wz],[x1,GY,wz],[u,GY,wz],[u/2.4,0,x1/2.4,3.4],'#9d9482',D1);else CB.M.q('sf:ashlar',[x1,-8,wz],[u,-8,wz],[u,GY,wz],[x1,GY,wz],[-x1/2.4,0,-u/2.4,3.4],'#9d9482',D1);
  if(x1===712){CB.M.q('sf:ashlar',[712,-8,z1],[712,-8,z0],[712,GY,z0],[712,GY,z1],[-z1/2.4,0,-z0/2.4,3.4],'#9d9482',D1);CB.col(711.6,z0,712.2,z1,-6,GY+.45)}for(let q=u+6;q<x1;q+=14)CB.D.cyl('pl',q,GY,wz-s*.9,.16,GY+.55,.22,9,'#1e2226',{r:.5,m:.4})}
 // the railway: west along an embankment and into a hill, east to the end of the line above the port
 {const y=TOWN.RAIL.y,z0=144,z1=156,c='#8f5a47',D0=[0,1,0,0];const run=(a,b)=>{for(let u=a;u<b-.1;u+=14){const e=Math.min(b,u+14),m=(u+e)/2;into(m,150,'rl'+u);const M=CB.M,D=CB.D;M.box('sf:brick',u,-1.6,z0,e,y-.05,z1,c,{d:D0,f:'ns'});M.box('sf:brick',u,-1.6,z0-.35,u+1.1,y-.7,z1+.35,CB.mix(c,'#000000',.12),{d:D0,f:'nsewt'});for(const z of[z0,z1-.4])M.box('sf:brick',u,y-.05,z,e,y+1,z+.4,c,{d:D0});for(const z of[z0-.12,z1-.38])D.box('pl',u,y-.75,z,e,y-.5,z+.5,'#b0a48c',{r:.85,b:1});for(const s of[-1,1]){const zz=s<0?z0-.03:z1+.03,n=7;for(let j=0;j<n;j++){const t0=Math.PI*j/n,t1=Math.PI*(j+1)/n,ax=m-Math.cos(t0)*4.6,bx=m-Math.cos(t1)*4.6;D.flat;const p0=[ax,GY,zz],p1=[bx,GY,zz],p2=[bx,2.6+Math.sin(t1)*2.6,zz],p3=[ax,2.6+Math.sin(t0)*2.6,zz];if(s>0)D.q('sf:brick',p0,p1,p2,p3,[ax/1.8,0,bx/1.8,2.8],CB.mix(c,'#000000',.38),D0,[0,0,1]);else D.q('sf:brick',p1,p0,p3,p2,[-bx/1.8,0,-ax/1.8,2.8],CB.mix(c,'#000000',.38),D0,[0,0,-1])}}
   M.flat('sf:gravel',u,z0+.4,e,z1-.4,y-.05,'#7a736a',[0,.8,0,0]);for(const t of[147.2,152.8]){for(const r of[-.72,.72])M.box('pl',u,y-.05,t+r-.035,e,y+.13,t+r+.035,'#8a7a70',{r:.35,m:.8});for(let q=u+.3;q<e;q+=.75)D.box('pl',q,y-.05,t-1.25,q+.25,y+.03,t+1.25,'#a39e94',{r:.9});D.rod('pl',[u,y+5.1,t],[e,y+5.1,t],.012,'#1a1a1a')}
   for(const z of[z0+.9,z1-.9])M.box('pl',u+.5,y,z-.1,u+.75,y+6.4,z+.1,'#7d858c',{r:.5,m:.5});M.box('pl',u+.52,y+6.1,z0+.9,u+.72,y+6.35,z1-.9,'#7d858c',{r:.5,m:.5,b:1});CB.tall(u,z0,e,z1,y+1.2);CB.col(u,z0,e,z1,-3,y)}};
  run(-556,-472);run(472,556);
  // the mouth of the tunnel
  into(-556,150,'tunl');{const M=CB.M,D=CB.D;M.box('sf:brick',-558,-2,141,-555.5,y+1,144.4,c,{d:D0});M.box('sf:brick',-558,-2,155.6,-555.5,y+1,159,c,{d:D0});M.box('sf:brick',-558,y+5.8,141,-555.5,y+8.6,159,c,{d:D0,b:1});for(const[a,b]of[[141,144.6],[155.4,159]])M.box('sf:brick',-558,y-1,a,-555.5,y+6,b,c,{d:D0});D.box('sf:ashlar',-558.2,y+8.6,140.7,-555.2,y+9.1,159.3,'#b0a48c',{b:1});D.box('sf:ashlar',-555.6,y+6.3,148.8,-555.2,y+7.6,151.2,'#c8bda4',{});M.box('pl',-590,y-.2,144.5,-557.9,y+5.9,155.5,'#0a090c',{r:1,f:'w'});M.q('pl',[-557.5,y-.1,155.4],[-557.5,y-.1,144.6],[-557.5,y+5.8,144.6],[-557.5,y+5.8,155.4],[0,0,1,1],'#070608',[1,0,0,0],[1,0,0])}
  // the end of the line: buffers, one platform, a shelter, and stairs down to Port Road
  into(556,158,'term');{const M=CB.M,D=CB.D;M.box('sf:brick',556,-1.6,z0,558,y+1,z1,c,{d:D0});for(const t of[147.2,152.8]){D.box('pl',554.6,y,t-1.1,555.2,y+1.2,t+1.1,'#c0392f',{r:.5});for(const s of[-.8,.8])D.cyl('pl',554.4,y+.7,t+s,.24,y+1.2,.24,10,'#26282b',{r:.5});D.box('em',554.55,y+1.25,t-.1,554.75,y+1.42,t+.1,'#ff3020',{d:[0,0,5,0]})}
   M.box('sf:concrete',478,y-.4,156,560,y+.95,161.4,'#b3aca0',{b:1,d:D0});D.box('pl',478,y+.955,156.1,560,y+.965,156.5,'#f2ead0',{r:.7,f:'t'});for(let u=482;u<558;u+=9.5)M.box('sf:brick',u,-1,157,u+1.2,y-.4,161,c,{d:D0});CB.FLOOR.push({x0:478,z0:156.2,x1:560,z1:161.4,y:y+.95});KIT.rail(478,161.2,560,161.2,y+.83,'#2f4a48',{bars:[.5,1.05]});M.box('sf:cladding',500,y+4.1,156.3,538,y+4.3,161.2,'#d6d2c6',{b:1});for(let u=502;u<538;u+=8.8)D.cyl('pl',u,y+.95,160.2,.07,y+4.1,.07,8,'#2f4a48',{r:.5,m:.4});for(let u=506;u<538;u+=9){D.box('em',u-.5,y+4.03,158.4,u+.5,y+4.09,158.6,'#fff0d0',{b:1,d:[1,0,5,0]});CGL.LAMPS.push({x:u,z:158.5,y:y+4,r:9,c:[1,.85,.62],k:.8,g:0})}const uv=CB.sign('Brannock Quay',{fg:'#ffffff',bg:'#1f6f6a',f:1,w:300,h:52});for(const u of[492,519,546]){D.box('pl',u-1.6,y+2.2,160.9,u+1.6,y+2.8,160.98,'#1f6f6a',{r:.5});D.q('sg:sign',[u+1.6,y+2.2,160.88],[u-1.6,y+2.2,160.88],[u-1.6,y+2.8,160.88],[u+1.6,y+2.8,160.88],uv,'#ffffff',[.3,0,0,0],[0,0,-1])}
   KIT.stairs(560,157.4,576,160.6,'x',y+.83,0,'#a39c90','sf:concrete');for(const z of[157.4,160.6])D.rod('pl',[560,y+2,z],[576,GY+1,z],.035,'#2f4a48',{m:.4});CB.tall(500,156.3,538,161.2,y+4.3)}}
 for(const[s,z0,z1]of[[-1,-26,TOWN.RIV.z0],[1,TOWN.RIV.z1,66]]){into(-471,s*30,'wng'+s);CB.M.q('sf:ashlar',[-472,-8,z0],[-472,-8,z1],[-472,GY,z1],[-472,GY,z0],[z0/2.4,0,z1/2.4,3],'#9d9482',D1,[-1,0,0])}}
const stats={};
/* what kind of side a road has */
return{at,place,BUILD,into,cell,strip,disc,dip,terrain,water,roads,edge,TERR,CS,stats,set(t,r,c,f){T=t;root=r;cast=c;farc=f},get root(){return root},get cast(){return cast},get farc(){return farc}}})();
