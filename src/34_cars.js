/* ============ CARS: WHAT THEY LOOK LIKE ============
   Every vehicle is a skin stretched over a few numbers: how long, how high the bonnet is, where the windscreen starts.
   The front is -z, like the way you face. Two versions of each, near and far, drawn as instances: one draw for every
   hatchback in the city. Paint, lamps, brakes, indicators and blue lights are per car (iC, iS). */
const CARS=(()=>{
const BODY=[0,0,0,0],GLASS=[1,0,0,0],PLAIN=[2,0,0,0],HEAD=[3,0,0,0],TAIL=[4,0,0,0],IL=[5,0,0,0],IR=[6,0,0,0],BLUE=[7,0,0,0],PLATE=[8,0,0,0];
const PAINT=[255,255,255,0],TRIM=[24,25,28],DARK=[12,12,14],CHR=[190,195,200],GL=[20,22,26];
const lerp=(a,b,t)=>a+(b-a)*t,ss=t=>t*t*(3-2*t),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
/* L length, W width, H height, bel belt line, hood height at the front of the cabin, nose height, boot height at the back,
   tail height, c0 windscreen foot, r0 roof front, r1 roof back, c1 back window foot (all from the nose, in metres),
   ax axles, wr wheel radius */
const SPEC={
 pip:{n:'Corvane Pip',c:'Small hatchback',L:3.72,W:1.68,H:1.5,bel:.90,nose:.70,hood:.90,boot:.95,tail:.86,c0:.86,r0:1.58,r1:3.28,c1:3.62,B:2.12,ax:[.66,3.08],wr:.295,sill:.20,price:9200,top:41,acc:4.0,grip:1,ma:.95,yr:1},
 meridian:{n:'Corvane Meridian',c:'Saloon',L:4.72,W:1.82,H:1.44,bel:.92,nose:.68,hood:.93,boot:1.0,tail:.9,c0:1.34,r0:2.12,r1:3.32,c1:4.08,B:2.62,ax:[.86,3.72],wr:.325,sill:.20,price:24500,top:55,acc:5.6,grip:1.05,ma:1.4},
 estate:{n:'Corvane Meridian Estate',c:'Estate',L:4.76,W:1.82,H:1.49,bel:.92,nose:.68,hood:.93,boot:.98,tail:.9,c0:1.34,r0:2.12,r1:4.32,c1:4.64,B:2.62,C:3.62,ax:[.86,3.72],wr:.325,sill:.20,price:21900,top:52,acc:5.0,grip:1,ma:1.5,rails:1},
 tarn:{n:'Halden Tarn',c:'Off-roader',L:4.62,W:1.92,H:1.76,bel:1.10,nose:.92,hood:1.12,boot:1.12,tail:1.02,c0:1.28,r0:1.92,r1:4.12,c1:4.5,B:2.52,C:3.52,ax:[.88,3.66],wr:.385,sill:.33,price:38900,top:53,acc:5.4,grip:.95,ma:2,rails:1,box:1},
 gt:{n:'Halden GT',c:'Sports car',L:4.42,W:1.9,H:1.24,bel:.80,nose:.56,hood:.78,boot:.92,tail:.86,c0:1.52,r0:2.32,r1:2.92,c1:4.12,B:2.86,ax:[.88,3.58],wr:.345,sill:.15,price:86000,top:78,acc:10,grip:1.35,ma:1.35,sport:1},
 volta:{n:'Volta One',c:'Electric, with an app',L:4.38,W:1.86,H:1.55,bel:.96,nose:.80,hood:.96,boot:1.02,tail:.92,c0:.98,r0:1.78,r1:3.62,c1:4.26,B:2.44,ax:[.74,3.64],wr:.355,sill:.2,price:33500,top:54,acc:8.2,grip:1.1,ma:1.8,ev:1},
 mallard:{n:'Mallard 1100',c:'Classic',L:3.86,W:1.56,H:1.42,bel:.92,nose:.78,hood:.9,boot:.94,tail:.8,c0:1.16,r0:1.72,r1:2.62,c1:3.1,B:2.14,ax:[.72,3.02],wr:.3,sill:.24,price:14800,top:36,acc:2.9,grip:.85,ma:.8,old:1},
 cab:{n:'Fairway cab',c:'Taxi',L:4.58,W:1.76,H:1.76,bel:1.02,nose:.84,hood:1.02,boot:1.06,tail:.94,c0:1.3,r0:1.86,r1:3.92,c1:4.36,B:2.36,ax:[.88,3.74],wr:.33,sill:.24,price:19800,top:38,acc:3.6,grip:.95,ma:1.8,cab:1,paint:'#17181b'},
 cop:{n:'Constabulary Meridian',c:'Police car',base:'meridian',cop:1,paint:'#e9ecee',top:63,acc:7.4,grip:1.2,price:0},
 packhorse:{n:'Packhorse',c:'Van',L:5.1,W:1.96,H:2.05,bel:1.16,nose:.86,hood:1.12,boot:1.2,tail:1.1,c0:.72,r0:1.46,r1:5.0,c1:5.06,B:1.98,ax:[.86,4.02],wr:.335,sill:.26,price:17500,top:42,acc:3.7,grip:.85,ma:2.1,van:1},
 post:{n:'Northgate van',c:'Delivery van',base:'packhorse',paint:'#e8e6df',stripe:'#e0501f',price:0},
 luton:{n:'Drayman',c:'Box lorry',L:6.9,W:2.2,H:2.15,bel:1.2,nose:.92,hood:1.2,boot:1.2,tail:1.1,c0:.42,r0:1.02,r1:1.9,c1:2.0,B:1.6,ax:[.95,5.35],wr:.42,sill:.36,price:26500,top:34,acc:2.6,grip:.8,ma:4,cargo:1},
 ambo:{n:'Ambulance',c:'Ambulance',base:'packhorse',paint:'#f0d83a',ambo:1,price:0,acc:4.6,top:46},
 bus:{n:'City bus',c:'Bus',L:11.2,W:2.5,H:3.05,bus:1,ax:[2.4,8.3],wr:.48,sill:.32,price:0,top:28,acc:1.9,grip:.8,ma:9,paint:'#c8252b'},
 moped:{n:'Wasp 125',c:'Scooter',L:1.85,W:.7,H:1.12,moped:1,ax:[.28,1.5],wr:.235,sill:.2,price:2400,top:27,acc:4.2,grip:.95,ma:.25}};
for(const k in SPEC){const s=SPEC[k];if(s.base)SPEC[k]={...SPEC[s.base],...s};SPEC[k].k=k}
const PAINTS=['#e9e9e6','#d6d8da','#1c1d21','#2c2f36','#7c8289','#a4a9ad','#23406b','#2f5f8a','#8c1f27','#b32a2a','#3c5a45','#c9b48c','#5b3b2e','#e4e0d4','#30343a','#8fa3ad'],LOUD=['#e07b1f','#f2c230','#1f7a6a','#6a3f8a','#d3476f','#3fb0d0','#7fb23a'];
/* ---------- the skin ---------- */
function body(s,G,lod){const L=s.L,hW=s.W/2,z0=-L/2,Q=(a,b,c,d,uv,col,dat,n)=>G.q('car',a,b,c,d,uv,col,dat,n),P=[.32,.05,.32,.05],PL=[.62,0,.62,0],Ra=s.wr+.055,wy=s.wr;
 // heights along the car, z measured from the nose
 const top=z=>{const c0=s.c0,c1=s.c1;if(z<c0){const t=z/c0;return lerp(s.nose,s.hood,1-Math.pow(1-t,s.box?3.2:2))}if(z>c1){const t=(z-c1)/Math.max(.05,L-c1);return lerp(s.boot,s.tail,t*t)}return lerp(s.hood,s.boot,(z-c0)/(c1-c0))};
 const wid=z=>{const t=Math.abs(z/L*2-1);return hW*(1-.10*Math.pow(t,s.box||s.van?8:5)-(s.sport?-.02*Math.sin(z/L*Math.PI*2)*0:0))};
 const arch=z=>{for(const a of s.ax){const d=Math.abs(z-a);if(d<Ra)return wy+Math.sqrt(Ra*Ra-d*d)}return 0};
 // where to cut the skin: more often over the wheels and at the ends
 const Z=[];const add=(z,k)=>Z.push([z,k||0]);const en=lod?[0,.14]:[0,.03,.09,.19,.34];for(const e of en)add(e);for(const e of en)add(L-e);const nA=lod?4:10;for(const a of s.ax){add(a-Ra-.004);for(let i=0;i<=nA;i++)add(a-Ra*Math.cos(i/nA*Math.PI)*.9999,1);add(a+Ra+.004)}const st=lod?.9:.32;for(let z=.3;z<L-.2;z+=st)if(!Z.some(q=>Math.abs(q[0]-z)<st*.45))add(z);Z.sort((a,b)=>a[0]-b[0]);
 /* the wing rises over the wheel when the bonnet is lower than the arch */
 const fend=z=>{let m=0;for(const a of s.ax)m=Math.max(m,wy+Ra+.10-(z-a)*(z-a)*.62);return m};
 const sec=(z)=>{const w=wid(z),t=top(z),e=Math.min(z,L-z),RN=s.van||s.box?.22:.36,q=e<RN?Math.sqrt(1-Math.pow(1-e/RN,2)):1,k=lerp(s.van?.92:s.box?.90:.84,1,q),ar=arch(z),sl=s.sill+(z<.3?.05*(1-z/.3):z>L-.4?.06*(1-(L-z)/.4):0),tf=Math.max(t,fend(z)),bel=tf-(s.box||s.van?.05:.085)-(1-q)*.05,yy=y=>Math.max(y,ar),wk=w*k,m=ar?1.012:1;
  return[[wk*(ar?.99:.90),yy(sl)],[wk*(ar?1.0:.985)*m,yy(sl+.055)],[wk*1.0*m,yy(lerp(sl,bel,.42))],[wk*(s.sport?1.0:.995),Math.max(yy(lerp(sl,bel,.78)),0)],[wk*.965,bel],[wk*.89,bel+(tf-bel)*.62-(1-q)*.03],[wk*.60,t-.012-(1-q)*.035],[0,t-(1-q)*.04]]};
 const R=Z.map(([z])=>sec(z).map(p=>[p[0],p[1],z0+z])),nI=R.length,nJ=R[0].length,N=R.map((r,i)=>r.map((p,j)=>{const a=R[Math.max(0,i-1)][j],b=R[Math.min(nI-1,i+1)][j],c=R[i][Math.max(0,j-1)],d=R[i][Math.min(nJ-1,j+1)];let u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];if(arch(Z[i][0])&&j<3){u=[0,0,1];v=[-.02,1,0]}let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);if(j===nJ-1){if(n[1]<0)n=n.map(q=>-q);n=[0,n[1]||1,n[2]]}if(n[0]*p[0]<0||(j===nJ-1&&n[1]<0)||(j>=5&&n[1]<0))n=n.map(q=>-q);return n}));
 const vb=(p,n,sg,col,dat,ro,me)=>{const B=G.buf('car');B.room(1);return B.v(p[0]*sg,p[1],p[2],n[0]*sg,n[1],n[2],ro,me,col,col[3]===undefined?255:col[3],dat)};
 for(const sg of[1,-1]){const ix=R.map((r,i)=>r.map((p,j)=>vb(p,N[i][j],sg,PAINT,BODY,.32,.05))),I=G.buf('car').i;for(let i=0;i<nI-1;i++)for(let j=0;j<nJ-1;j++){const a=ix[i][j],b=ix[i+1][j],c=ix[i+1][j+1],d=ix[i][j+1];if(sg>0)I.push(a,c,b,a,d,c);else I.push(a,b,c,a,c,d)}}
 // the ends, flat across
 for(const e of[0,1]){const r=R[e?nI-1:0],z=r[0][2],n=[0,0,e?1:-1];const poly=[...r,...r.slice(0,-1).reverse().map(p=>[-p[0],p[1],p[2]])],ix=poly.map(p=>vb(p,n,1,PAINT,BODY,.34,.05)),I=G.buf('car').i;for(let i=1;i<ix.length-1;i++)e?I.push(ix[0],ix[i],ix[i+1]):I.push(ix[0],ix[i+1],ix[i])}
 // under it, and inside the arches
 G.box('car',-hW*.86,s.sill-.05,z0+.12,hW*.86,s.sill+.12,-z0-.12,TRIM,{d:PLAIN,r:.9,f:'nsewb'});
 for(const a of s.ax)for(const sg of[1,-1]){const n=lod?4:9;for(let i=0;i<n;i++){const t0=i/n*Math.PI,t1=(i+1)/n*Math.PI,x1=hW*.995*sg,x2=(hW-.3)*sg,p=t=>[wy+Math.sin(t)*Ra,z0+a-Math.cos(t)*Ra],A=p(t0),B=p(t1);const q=[[x1,A[0],A[1]],[x1,B[0],B[1]],[x2,B[0],B[1]],[x2,A[0],A[1]]];sg>0?Q(q[0],q[1],q[2],q[3],PL,DARK,PLAIN):Q(q[3],q[2],q[1],q[0],PL,DARK,PLAIN)}
  const x=(hW-.29)*sg,y1=wy+Ra*.98;const q=[[x,.12,z0+a-Ra],[x,.12,z0+a+Ra],[x,y1,z0+a+Ra],[x,y1,z0+a-Ra]];sg>0?Q(q[1],q[0],q[3],q[2],PL,DARK,PLAIN):Q(q[0],q[1],q[2],q[3],PL,DARK,PLAIN)}
 return{top,wid,arch,sec,z0,Z}}
/* ---------- the cabin: a second skin on top, glass laid over it ---------- */
function cabin(s,G,b,lod){const{z0,top}=b,hW=s.W/2,H=s.H,gb=hW*(s.box||s.van||s.cab?.945:.90),gr=hW*(s.sport?.62:s.van?.86:s.box||s.cab?.78:.70),cr=s.van?.03:.045,{c0,r0,r1,c1}=s;
 const foot=z=>top(z)-.015,ht=z=>z<c0?foot(z):z<r0?lerp(foot(c0),H-cr,Math.pow((z-c0)/(r0-c0),.92)):z<=r1?H-cr+Math.sin((z-r0)/(r1-r0)*Math.PI)*.018:lerp(H-cr,foot(c1),Math.pow((z-r1)/(c1-r1),s.sport?1.25:1.12)),sideX=(y,z)=>lerp(gb,gr,cl((y-foot(z))/(H-cr-foot(z)),0,1));
 const Z=[c0];const nn=lod?1:4;for(let i=1;i<=nn;i++)Z.push(lerp(c0,r0,i/nn));for(let i=1;i<=(lod?1:3);i++)Z.push(lerp(r0,r1,i/(lod?1:3)));for(let i=1;i<=nn;i++)Z.push(lerp(r1,c1,i/nn));
 const sec=z=>{const h=ht(z),f=foot(z),g=sideX(h,z),k=cl((h-f)/.12,0,1);return[[gb,f-.05,z0+z],[lerp(gb,g,.5),lerp(f,h,.5),z0+z],[g,h-.028*k,z0+z],[g-.05*k,h+.004,z0+z],[g*.55,h+cr*.75*k,z0+z],[0,h+cr*k,z0+z]]};
 const R=Z.map(sec),B=G.buf('car');const smooth=(rows,col,dat,ro,me,fl)=>{const nI=rows.length,nJ=rows[0].length;for(const sg of[1,-1]){const ix=rows.map((r,i)=>r.map((p,j)=>{const a=rows[Math.max(0,i-1)][j],b2=rows[Math.min(nI-1,i+1)][j],c=r[Math.max(0,j-1)],d=r[Math.min(nJ-1,j+1)],u=[b2[0]-a[0],b2[1]-a[1],b2[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);if(n[0]<-1e-4||n[1]<0&&j>1)n=n.map(q=>-q);if(j===nJ-1&&p[0]===0)n[0]=0;B.room(1);return B.v(p[0]*sg,p[1],p[2],n[0]*sg,n[1],n[2],ro,me,col,col[3]===undefined?255:col[3],dat)}));for(let i=0;i<nI-1;i++)for(let j=0;j<nJ-1;j++){const a=ix[i][j],b2=ix[i+1][j],c=ix[i+1][j+1],d=ix[i][j+1];if(sg>0)B.i.push(a,c,b2,a,d,c);else B.i.push(a,b2,c,a,c,d)}}};
 // a hair of black rubber round the glass comes from laying the glass on a dark band
 smooth(R,s.roofc||PAINT,BODY,.32,.05);
 // glass: a patch of a surface, pushed out a few millimetres. f(u,v) gives the point
 const patch=(f,nu,nv,col,dat,o,ro)=>{const g=[];for(let i=0;i<=nu;i++){g.push([]);for(let j=0;j<=nv;j++){const u=i/nu,v=j/nv,p=f(u,v),e=.01,a=f(u+e,v),c=f(u,v+e),x=[a[0]-p[0],a[1]-p[1],a[2]-p[2]],y=[c[0]-p[0],c[1]-p[1],c[2]-p[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);B.room(1);g[i].push(B.v(p[0]+n[0]*o,p[1]+n[1]*o,p[2]+n[2]*o,n[0],n[1],n[2],ro===undefined?.06:ro,0,col,255,dat))}}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++)B.i.push(g[i][j],g[i+1][j],g[i+1][j+1],g[i][j],g[i+1][j+1],g[i][j+1])};
 const yB=z=>foot(z)+.045,ok=s.van&&s.cargo?1:0;
 // windscreen and back window: across the slope
 const slope=(za,zb,sg,m,t0,t1)=>(u,v)=>{const t=lerp(t0,t1,v),z=lerp(za,zb,t),h=ht(z),g=sideX(h,z)-m,x=lerp(-g,g,u)*sg,q=1-Math.pow(Math.abs(x)/Math.max(.1,sideX(h,z)),2);return[x,h+cr*q*cl((h-foot(z))/.12,0,1),z0+z]};
 const nu=lod?2:6;for(const[o,c,d,m,a,e]of[[.004,DARK,PLAIN,.035,.05,.97],[.008,GL,GLASS,.065,.10,.93]]){if(d===PLAIN&&lod)continue;patch(slope(c0,r0,-1,m,a,e),nu,lod?1:3,c,d,o,d===PLAIN?.5:.06);if(!s.van||s.k==='ambo'&&0)patch(slope(c1,r1,1,m,a+.03,e),nu,lod?1:3,c,d,o,d===PLAIN?.5:.06)}
 // the sides
 const yT=H-cr-.075,side=(sg,za0,za1,zb0,zb1,y0,y1)=>(u,v)=>{const y=lerp(y0,y1,v),z=lerp(lerp(za0,za1,v),lerp(zb0,zb1,v),sg>0?1-u:u);return[sideX(y,z)*sg,y,z0+z]};const zf=y=>{let a=c0,b2=r0;for(let i=0;i<18;i++){const m=(a+b2)/2;ht(m)<y?a=m:b2=m}return a},zr=y=>{let a=r1,b2=c1;for(let i=0;i<18;i++){const m=(a+b2)/2;ht(m)<y?b2=m:a=m}return a};
 const y0=yB((c0+c1)/2)+.0,wins=[];const fa=zf(y0+.05)+.16,fb=zf(yT)+.10;const ra=zr(y0+.05)-.17,rb=zr(yT)-.10;if(s.van)wins.push([fa,fb,s.B-.05,s.B-.05]);else if(s.C)wins.push([fa,fb,s.B-.04,s.B-.04],[s.B+.04,s.B+.04,s.C-.04,s.C-.05],[s.C+.05,s.C+.04,ra,rb]);else if(s.sport)wins.push([fa,fb,s.B-.02,Math.min(s.B-.02,rb)]);else wins.push([fa,fb,s.B-.04,s.B-.04],[s.B+.04,s.B+.04,ra,rb]);
 for(const w of wins)for(const sg of[1,-1]){if(!lod)patch(side(sg,w[0]-.025,w[1]-.025,w[2]+.025,w[3]+.025,y0-.022,yT+.02),1,2,DARK,PLAIN,.004,.5);patch(side(sg,...w,y0,yT),1,lod?1:2,GL,GLASS,.008)}
 return{ht,sideX,foot,patch,side,y0,yT,gb}}
/* ---------- everything stuck to it ---------- */
function trim(s,G,b,c,lod){const{z0,sec,arch}=b,hW=s.W/2,F=z0,E=-z0,bx=(x0,y0,z0_,x1,y1,z1,col,dat,ro,me)=>G.box('car',x0,y0,z0_,x1,y1,z1,col,{d:dat,r:ro===undefined?.5:ro,m:me||0,f:'nsewtb'}),n=s.nose,w=b.wid(0)*(s.van?.92:s.box?.90:.84);
 /* a bumper: a strip round the corner, from one wheel to the other */
 const band=(back,y0,y1)=>{const o=.022,zs=lod?[.5,.14,0]:[.5,.34,.19,.09,.03,0],lim=back?s.L-s.ax[s.ax.length-1]-s.wr-.075:s.ax[0]-s.wr-.075,pt=zs.map(z=>Math.min(z,lim)).map(z=>{const p=sec(back?s.L-z:z);return[p[2][0]+o,back?-z0-z+(z===0?o:0):z0+z-(z===0?o:0)]}),L=[...pt,...pt.slice().reverse().map(p=>[-p[0],p[1]])];if(back)L.reverse();const c=s.old?CHR:TRIM,uv=s.old?[.2,.9,.2,.9]:[.7,0,.7,0];for(let i=0;i<L.length-1;i++){const a=L[i],b2=L[i+1];if(Math.hypot(a[0]-b2[0],a[1]-b2[1])<.002)continue;G.q('car',[a[0],y0,a[1]],[b2[0],y0,b2[1]],[b2[0],y1,b2[1]],[a[0],y1,a[1]],uv,c,PLAIN);const s1=[a[0]*.95,y1+.012,a[1]*.985],s2=[b2[0]*.95,y1+.012,b2[1]*.985];G.q('car',[a[0],y1,a[1]],[b2[0],y1,b2[1]],s2,s1,uv,c,PLAIN,[0,1,0])}};
 const both=f=>{f(1);f(-1)},hl=s.old?.09:.075,hy=n-(s.box?.24:s.sport?.13:.2);
 // the face: lamps, grille, bumper, plate
 both(k=>{if(s.old){G.cyl('car',0,0,0,0,0,0,3,CHR,{d:PLAIN});disc(G,k*w*.72,hy-.02,F-.012,.105,.12,CHR,PLAIN,-1);disc(G,k*w*.72,hy-.02,F-.02,.09,.09,[255,250,235],HEAD,-1)}else{const x0=k*w*.52,x1=k*w*.985;bx(x0,hy-hl*.6-.02,F-.012,x1,hy+hl+.015,F+.12,DARK,PLAIN,.3);bx(k*w*.56,hy-hl*.35,F-.02,k*w*.95,hy+hl*.9,F+.03,[255,250,240],HEAD,.2);bx(k*w*.80,hy-hl-.05,F-.014,k*w*.96,hy-hl-.005,F+.04,[255,150,40],k>0?IR:IL,.3)}});
 if(s.ev)bx(-w*.5,hy+.015,F-.013,w*.5,hy+.03,F+.03,[255,250,240],HEAD,.2);else{bx(-w*.44,hy-.17,F-.010,w*.44,hy+.05,F+.06,DARK,PLAIN,.5);if(!lod)for(let i=0;i<4;i++)bx(-w*.43,hy-.15+i*.05,F-.018,w*.43,hy-.135+i*.05,F,s.old||s.cab?CHR:[60,62,66],PLAIN,.3,.7)}
 band(0,s.sill+.01,s.sill+(s.old?.11:.15));bx(-.26,s.sill+.17,F-.024,.26,s.sill+.28,F,[240,240,235],PLATE,.5);
 // the back
 const by=s.tail-(s.van?-.0:.16),tw=b.wid(s.L)*(s.van?.92:s.box?.90:.84);both(k=>{if(s.van){bx(k*tw*.86,s.sill+.35,E-.04,k*tw*1.0,s.sill+.95,E+.014,[190,20,16],TAIL,.3);bx(k*tw*.86,s.sill+.97,E-.04,k*tw*1.0,s.sill+1.12,E+.014,[255,150,40],k>0?IR:IL,.3)}else{bx(k*tw*.58,by-.075,E-.04,k*tw*.985,by+.06,E+.014,[190,20,16],TAIL,.3);bx(k*tw*.60,by-.13,E-.04,k*tw*.8,by-.08,E+.012,[255,150,40],k>0?IR:IL,.3)}});if(s.ev||s.sport)bx(-tw*.6,by+.02,E-.04,tw*.6,by+.04,E+.013,[190,20,16],TAIL,.3);
 band(1,s.sill+.02,s.sill+(s.old?.12:.17));bx(-.26,by-.24,E-.02,.26,by-.13,E+.018,[232,196,50],PLATE,.5);if(!s.ev&&!lod)G.box('car',hW*.42,s.sill-.04,E-.1,hW*.5,s.sill+.02,E+.02,CHR,{d:PLAIN,r:.3,m:.8});
 if(lod)return;
 // doors: a seam follows the side of the car
 const seam=(z,j0,j1)=>{const a=sec(z);both(k=>{for(let j=j0;j<j1;j++){const p=a[j],q=a[j+1],o=.004;const x0=(p[0]+o)*k,x1=(q[0]+o)*k,za=z0+z-.006,zb=z0+z+.006;const A=[[x0,p[1],zb],[x0,p[1],za],[x1,q[1],za],[x1,q[1],zb]];k>0?G.q('car',A[0],A[1],A[2],A[3],[.9,0,.9,0],DARK,PLAIN):G.q('car',A[1],A[0],A[3],A[2],[.9,0,.9,0],DARK,PLAIN)}})};
 const ds=s.van?[s.c0+.42,s.B+.02]:s.sport?[s.c0+.35,s.B+.18]:[s.c0+.34,s.B,Math.min(s.ax[1]-s.wr-.02,s.c1-.35)];for(const z of ds)if(!arch(z))seam(z,1,5);else seam(z,3,5);
 for(let i=0;i<ds.length-1;i++){const z=ds[i+1]-.24,p=sec(z);both(k=>bx(k*(p[3][0]-.01),p[3][1]+.005,z0+z-.09,k*(p[3][0]+.028),p[3][1]+.03,z0+z+.09,s.old?CHR:[20,20,22],PLAIN,.35,s.old?.8:0))}
 // bonnet and boot lines
 if(!s.van){const z=s.c0-.03,h=b.top(z);G.q('car',[-hW*.8,h+.002,z0+z+.008],[hW*.8,h+.002,z0+z+.008],[hW*.8,h+.002,z0+z-.008],[-hW*.8,h+.002,z0+z-.008],[.9,0,.9,0],DARK,PLAIN,[0,1,0]);for(const k of[-.35,.3])G.rod('car',[k,h+.018,z0+z+.05],[k+.42,h+.04,z0+z+.10],.008,DARK,{d:PLAIN,r:.7})}
 // mirrors
 both(k=>{const z=s.c0+.3,y=c.foot(z)+.06,x=c.gb;bx(k*(x-.03),y+.01,z0+z-.02,k*(x+.09),y+.03,z0+z+.02,DARK,PLAIN,.5);bx(k*(x+.07),y-.02,z0+z-.06,k*(x+.21),y+.12,z0+z+.05,PAINT,BODY,.32);bx(k*(x+.08),y-.008,z0+z+.05,k*(x+.2),y+.108,z0+z+.056,GL,GLASS,.05)});
 // a strip along the bottom of the doors
 both(k=>{const a=s.ax[0]+s.wr+.1,e=s.ax[1]-s.wr-.1;bx(k*(hW*.90),s.sill-.01,z0+a,k*(hW*.99),s.sill+.045,z0+e,s.old?CHR:TRIM,PLAIN,s.old?.25:.7,s.old?.8:0)});
 if(s.rails)both(k=>bx(k*(hW*(s.box?.74:.66)-.02),s.H-.01,z0+s.r0+.12,k*(hW*(s.box?.74:.66)+.02),s.H+.03,z0+s.r1-.1,s.box?TRIM:CHR,PLAIN,.4,.5));if(s.sport){bx(-hW*.8,s.tail+.13,E-.26,hW*.8,s.tail+.155,E-.06,PAINT,BODY,.3);both(k=>bx(k*hW*.55-.02,s.tail-.02,E-.2,k*hW*.55+.02,s.tail+.13,E-.12,TRIM,PLAIN,.5))}
 if(s.cab){bx(-.32,s.H-.005,z0+s.r0+.12,.32,s.H+.17,z0+s.r0+.3,TRIM,PLAIN,.4);bx(-.29,s.H+.02,z0+s.r0+.112,.29,s.H+.15,z0+s.r0+.115,[255,170,50],HEAD,.3)}
 if(s.cop){const y=s.H-.005,z=z0+s.r0+.5;bx(-.62,y,z-.12,.62,y+.045,z+.12,DARK,PLAIN,.4);both(k=>{bx(k*.18,y+.04,z-.11,k*.6,y+.125,z-.002,[40,90,255],BLUE,.2);bx(k*.18,y+.04,z+.002,k*.6,y+.125,z+.11,[40,90,255],BLUE,.2)});check(s,G,b,sec)}
 if(s.ambo){const y=s.H-.005;for(const z of[z0+s.r0+.3,E-.35]){both(k=>bx(k*.3,y,z-.1,k*.75,y+.12,z+.1,[40,90,255],BLUE,.2))}check(s,G,b,sec,1)}
 if(s.stripe){both(k=>{for(const[y0,y1]of[[.98,1.18]]){const X=c.gb+.012;const A=[[k*X,y0+.32,E-.25],[k*X,y0+.32,z0+s.B+.15],[k*(X-.012),y1+.32,z0+s.B+.15],[k*(X-.012),y1+.32,E-.25]];k>0?G.q('car',...A,[.5,0,.5,0],s.stripe,PLAIN):G.q('car',A[1],A[0],A[3],A[2],[.5,0,.5,0],s.stripe,PLAIN)}})}}
const disc=(G,x,y,z,r,r2,col,dat,s)=>{const B=G.buf('car'),n=14,c=CGL.hex(col);B.room(n+1);const o=B.v(x,y,z,0,0,s,.25,.6,c,255,dat);for(let i=0;i<n;i++){const a=i/n*6.2832;B.v(x+Math.cos(a)*r,y+Math.sin(a)*r,z,0,0,s,.25,.6,c,255,dat)}for(let i=0;i<n;i++){const a=o+1+i,b=o+1+(i+1)%n;s>0?B.i.push(o,a,b):B.i.push(o,b,a)}};
/* the checks along the side of a police car or an ambulance */
function check(s,G,b,sec,amb){const A=s.ax[0]+s.wr+.1,E=s.ax[1]-s.wr-.1,n=8,w=(E-A)/n,cs=amb?['#1d6b3a','#f0d83a']:['#1f4fa8','#f2e23a'];for(let r=0;r<2;r++)for(let i=0;i<n;i++){const z=A+i*w,p=sec(z+w/2),y0=lerp(p[1][1],p[3][1],.36+r*.3),y1=lerp(p[1][1],p[3][1],.36+(r+1)*.3),x=Math.max(p[2][0],p[3][0])+.007;for(const k of[1,-1]){const q=[[k*x,y0,b.z0+z+w],[k*x,y0,b.z0+z],[k*x,y1,b.z0+z],[k*x,y1,b.z0+z+w]];k>0?G.q('car',...q,[.45,0,.45,0],cs[(i+r)%2],PLAIN):G.q('car',q[1],q[0],q[3],q[2],[.45,0,.45,0],cs[(i+r)%2],PLAIN)}}}
/* the box of a lorry */
function cargo(s,G){const z0=-s.L/2,a=z0+2.12,e=-z0,w=1.12;G.box('car',-w,.62,a,w,3.05,e,PAINT,{d:[2,0,0,0],r:.55,f:'nsewtb'});for(const y of[.62,2.99])G.box('car',-w-.012,y,a-.012,w+.012,y+.06,e+.012,CHR,{d:PLAIN,r:.4,m:.6,f:'nsewtb'});for(const k of[-w,w-.06])for(const z of[a,e-.06])G.box('car',k-.006,.62,z-.006,k+.066,3.05,z+.066,CHR,{d:PLAIN,r:.4,m:.6});G.box('car',-hwv(s),.5,a,hwv(s),.62,e,TRIM,{d:PLAIN,r:.8,f:'nsewtb'});G.box('car',-.01,.7,e+.004,.01,2.95,e+.012,DARK,{d:PLAIN})}
const hwv=s=>s.W/2*.92;
/* a bus: a box with rounded corners and a lot of glass */
function bus(s,G,lod){const hW=s.W/2,H=s.H,z0=-s.L/2,E=-z0,B=G.buf('car');const R=.16,P2=[];const n=lod?1:4;for(const[sx,sz,a0]of[[1,-1,0],[1,1,1],[-1,1,2],[-1,-1,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2-Math.PI/2;P2.push([sx*(hW-R)+Math.cos(a)*R,sz*(E-R)+Math.sin(a)*R,Math.cos(a),Math.sin(a)])}
 // P2 goes round: front right, back right, back left, front left
 const ring=(y0,y1,k0,k1,col,dat,ro)=>{const N=P2.length;for(let i=0;i<N;i++){const p=P2[i],q=P2[(i+1)%N],c=CGL.hex(col);B.room(4);const f=(v,y,k)=>B.v(v[0]*k,y,v[1]*(1-(1-k)*.25),v[2],0,v[3],ro,.05,c,c[3]===undefined?255:c[3],dat),a=f(p,y0,k0),b=f(q,y0,k0),d=f(q,y1,k1),e=f(p,y1,k1);B.i.push(a,d,b,a,e,d)}};
 ring(s.sill,1.02,1,1,PAINT,BODY,.32);ring(1.02,1.08,1,1,TRIM,PLAIN,.5);ring(1.08,2.42,1,.985,GL,GLASS,.06);ring(2.42,2.86,.985,.97,PAINT,BODY,.32);ring(2.86,H,.97,.86,PAINT,BODY,.35);G.box('car',-hW*.86,H-.012,z0+.3,hW*.86,H,E-.3,PAINT,{d:BODY,r:.4});
 if(!lod){for(const k of[1,-1])for(let z=z0+1.3;z<E-.6;z+=1.42){const x=k*(hW+.002);const q=[[x,1.08,z+.05],[x,1.08,z-.05],[x*.986,2.42,z-.05],[x*.986,2.42,z+.05]];k>0?G.q('car',...q,[.4,0,.4,0],TRIM,PLAIN):G.q('car',q[1],q[0],q[3],q[2],[.4,0,.4,0],TRIM,PLAIN)}
  // doors on the left, the pavement side
  for(const z of[z0+.42,z0+5.1]){const x=-(hW+.006);G.q('car',[x,.36,z],[x,.36,z+1.25],[x*.99,2.4,z+1.25],[x*.99,2.4,z],[.06,0,.06,0],GL,GLASS);for(const u of[0,.62,1.25])G.box('car',x-.006,.36,z+u-.02,x+.002,2.42,z+u+.02,TRIM,{d:PLAIN,r:.5})}
  G.box('car',-hW*.7,2.5,z0-.006,hW*.7,2.8,z0+.01,DARK,{d:PLAIN});G.box('car',-hW*.62,2.56,z0-.012,hW*.62,2.74,z0,[255,160,40],{d:[3,0,0,0],r:.3});for(const k of[1,-1]){G.rod('car',[k*hW*.95,2.5,z0+.05],[k*(hW+.16),2.2,z0-.2],.02,TRIM,{d:PLAIN});G.box('car',k*(hW+.1),1.75,z0-.26,k*(hW+.24),2.2,z0-.18,TRIM,{d:PLAIN})}}
 for(const k of[1,-1]){G.box('car',k*hW*.6,.58,z0-.014,k*hW*.92,.76,z0+.02,[255,250,240],{d:HEAD,r:.2});G.box('car',k*hW*.66,.8,E-.02,k*hW*.92,1,E+.014,[190,20,16],{d:TAIL,r:.3});G.box('car',k*hW*.93-.0,.58,z0-.010,k*hW*.97,.76,z0+.06,[255,150,40],{d:k>0?IR:IL})}
 G.box('car',-.3,.42,z0-.012,.3,.54,z0,[240,240,235],{d:PLATE});G.box('car',-.3,.62,E,.3,.74,E+.012,[232,196,50],{d:PLATE});G.box('car',-hW*.9,s.sill-.06,z0+.2,hW*.9,s.sill+.02,E-.2,DARK,{d:PLAIN,r:.9,f:'nsewb'});
 for(const a of s.ax)for(const k of[1,-1]){const x=k*(hW+.004),r=s.wr+.07,z=z0+a,nn=lod?5:12,c=CGL.hex(DARK);B.room(nn+2);const o=B.v(x,s.wr,z,k,0,0,.9,0,c,255,PLAIN);for(let i=0;i<=nn;i++){const t=i/nn*Math.PI;B.v(x,s.wr+Math.sin(t)*r,z+Math.cos(t)*r*k,k,0,0,.9,0,c,255,PLAIN)}for(let i=0;i<nn;i++)B.i.push(o,o+2+i,o+1+i);G.box('car',x-.002*k,s.sill-.02,z-r,x+.0*k,s.wr+.02,z+r,DARK,{d:PLAIN,r:.9})}}
/* a scooter */
function moped(s,G){const rod=(a,b,r,c,o)=>G.rod('car',a,b,r,c,{d:PLAIN,r:.4,...o});G.box('car',-.13,.2,-.35,.13,.27,.3,TRIM,{d:PLAIN,r:.7,f:'nsewtb'});G.box('car',-.17,.28,.05,.17,.66,.72,PAINT,{d:BODY,r:.3,f:'nsewtb'});G.box('car',-.15,.66,.0,.15,.78,.7,TRIM,{d:PLAIN,r:.7,f:'nsewtb'});
 // leg shield
 G.q('car',[-.22,.24,-.4],[.22,.24,-.4],[.17,.9,-.55],[-.17,.9,-.55],[.3,.05,.3,.05],PAINT,BODY,[0,.2,1]);G.q('car',[.22,.24,-.41],[-.22,.24,-.41],[-.17,.9,-.56],[.17,.9,-.56],[.3,.05,.3,.05],PAINT,BODY,[0,.2,-1]);rod([0,.25,-.66],[0,1.0,-.5],.03,CHR,{m:.8});rod([-.3,1.02,-.46],[.3,1.02,-.46],.02,TRIM);G.box('car',-.09,.88,-.62,.09,1.04,-.48,PAINT,{d:BODY,r:.3,f:'nsewtb'});disc(G,0,.96,-.625,.07,.07,[255,250,235],HEAD,-1);G.box('car',-.09,.5,.72,.09,.6,.75,[190,20,16],{d:TAIL,f:'nsewtb'});G.box('car',-.12,.36,-.82,.12,.42,-.5,PAINT,{d:BODY,r:.3,f:'nsewtb'});for(const k of[1,-1]){rod([k*.2,1.04,-.46],[k*.3,1.22,-.42],.008,CHR);G.box('car',k*.25,1.2,-.45,k*.37,1.28,-.43,TRIM,{d:PLAIN,f:'nsewtb'})}G.box('car',-.14,.8,.5,.14,1.05,.78,TRIM,{d:PLAIN,r:.6,f:'nsewtb'})}
/* a wheel: tyre, rim, five spokes. Lies along x, outside face at +x */
function wheel(G,r,w,lod,old){const B=G.buf('car'),n=lod?10:22,put=(x,R,nx,nr,col,ro,me)=>{const c=CGL.hex(col),i0=B.n;B.room(n+1);for(let i=0;i<=n;i++){const a=i/n*6.2832,s=Math.sin(a),q=Math.cos(a);B.v(x,s*R,q*R,nx,s*nr,q*nr,ro,me,c,255,PLAIN)}return i0},join=(a,b,f)=>{for(let i=0;i<n;i++)B.i.push(a+i,b+i,b+i+1,a+i,b+i+1,a+i+1)};
 const T=[22,22,24],rr=r*(old?.6:.70);const a=put(-w/2,r,0,1,T,.9,0),b=put(w/2,r,0,1,T,.9,0);join(a,b,1);const c=put(w/2,r,1,0,[28,28,30],.85,0),d=put(w/2+.006,rr,1,0,[28,28,30],.85,0);join(c,d,1);if(lod){const e=put(w/2+.004,rr,1,0,[120,124,130],.3,.7),f=put(w/2-.01,.001,1,0,[60,62,66],.4,.6);join(e,f,1);return}
 const e=put(w/2+.004,rr,1,.3,CHR,.25,.85),f=put(w/2-.012,rr*.92,1,.3,[150,154,160],.25,.85);join(e,f,1);const g=put(w/2-.012,rr*.92,0,-1,[70,72,76],.5,.5),h=put(-w*.1,rr*.9,0,-1,[30,30,32],.6,.3);join(g,h,1);const i=put(-w*.1,rr*.9,1,0,[16,16,18],.8,0),j=put(-w*.1,.001,1,0,[16,16,18],.8,0);join(i,j,1);
 if(old){const k=put(w/2-.02,rr*.9,1,.2,[205,208,212],.18,.9),l=put(w/2+.02,rr*.35,1,.5,[215,218,222],.12,.95),m=put(w/2+.03,.001,1,0,[215,218,222],.12,.95);join(k,l,1);join(l,m,1);return}
 for(let q=0;q<5;q++)for(const o of[-.13,.13]){const t=q/5*6.2832+o,ca=Math.cos(t),sa=Math.sin(t),hw=.022,x=w/2-.012,p=(R,s)=>[x,sa*R+ca*hw*s,ca*R-sa*hw*s],A=p(rr*.12,-1),C=p(rr*.12,1),D=p(rr*.93,1.1),E=p(rr*.93,-1.1);G.q('car',A,C,D,E,[.25,.8,.25,.8],[176,180,186],PLAIN,[1,0,0])}const k=put(w/2-.004,rr*.2,1,.2,[120,124,130],.3,.8),l=put(w/2+.004,.001,1,0,[60,62,66],.3,.8);join(k,l,1)}
function make(k,lod){const s=SPEC[k],G=new CGL.Geo();if(s.bus)bus(s,G,lod);else if(s.moped)moped(s,G);else{const b=body(s,G,lod),c=cabin(s,G,b,lod);trim(s,G,b,c,lod);if(s.cargo)cargo(s,G)}return G.b.car.geo()}
const GEO={};const geo=(k,lod)=>GEO[k+lod]||(GEO[k+lod]=make(k,lod));
/* ---------- drawing them ---------- */
const CAP=90,WCAP=900;let IM=null;
function meshes(){if(IM)return IM;const T=G.T;IM={k:{},root:new T.Group()};const m=CGL.mat('car');const mk=(g,n)=>{const q=g.clone();const iC=new T.InstancedBufferAttribute(new Float32Array(n*3),3),iS=new T.InstancedBufferAttribute(new Float32Array(n*4),4);iC.usage=iS.usage=T.DynamicDrawUsage;q.setAttribute('iC',iC);q.setAttribute('iS',iS);const o=new T.InstancedMesh(q,m,n);o.instanceMatrix.usage=T.DynamicDrawUsage;o.frustumCulled=false;o.count=0;o.matrixAutoUpdate=false;o.userData.cls='car';IM.root.add(o);return{o,iC,iS,n:0,cap:n}};
 for(const k in SPEC){IM.k[k]=[mk(geo(k,0),CAP),mk(geo(k,1),260)];const a=IM.k[k][0].o,b=new T.InstancedMesh(geo(k,1),CGL.dynMat(),1);b.instanceMatrix=a.instanceMatrix;b.frustumCulled=false;b.count=0;b.matrixAutoUpdate=false;IM.k[k][0].sh=b;(CGL.dyn.s=CGL.dyn.s||new T.Scene()).add(b)}const w=(r,wd,old)=>[0,1].map(l=>{const g=new CGL.Geo();wheel(g,1,wd,l,old);return mk(g.b.car.geo(),WCAP)});IM.w=w(1,.62,0);IM.wo=w(1,.5,1);CGL.roots.add(IM.root);G.regions.city.obj.add(IM.root);
 // the soft dark under a car, that keeps it on the road
 {const g=new T.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);const sm=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){vec2 q=max(abs(u)-vec2(.62,.74),0.)/vec2(.38,.26);float a=1.-smoothstep(0.,1.,length(q));gl_FragColor=vec4(0.,0.,0.,a*.72);}',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});const o=new T.InstancedMesh(g,sm,400);o.frustumCulled=false;o.count=0;o.userData.noAO=1;o.renderOrder=1;o.matrixAutoUpdate=false;IM.root.add(o);IM.sh=o}
 return IM}
const col3=c=>{const v=CGL.hex(c);return v.slice(0,3).map(x=>Math.pow(x/255,2.2))};
let M4=null,Q4,V1,V2,E1;
/* list: [{k,x,y,z,yaw,pit,rol,col3,lit,brk,ind,sir,spin,steer}] seen from cam */
function draw(list,cam,sunD){const T=G.T;meshes();if(!M4){M4=new T.Matrix4();Q4=new T.Quaternion();V1=new T.Vector3();V2=new T.Vector3();E1=new T.Euler(0,0,0,'YXZ')}for(const k in IM.k)for(const q of IM.k[k])q.n=0;for(const q of[...IM.w,...IM.wo])q.n=0;let ns=0;const near=G.q==='low'?26:G.q==='med'?42:60,wd=near*1.6,P=new T.Matrix4(),W=new T.Matrix4();
 for(const c of list){const dx=c.x-cam.x,dz=c.z-cam.z,d=Math.hypot(dx,dz);if(d>330)continue;const s=SPEC[c.k],l=d<near?0:1,B=IM.k[c.k][l];if(B.n>=B.cap)continue;E1.set(c.pit||0,c.yaw,c.rol||0,'YXZ');Q4.setFromEuler(E1);V1.set(c.x,c.y||0,c.z);V2.set(1,1,1);P.compose(V1,Q4,V2);P.toArray(B.o.instanceMatrix.array,B.n*16);B.iC.array.set(c.col3,B.n*3);const a=B.iS.array,i=B.n*4;a[i]=c.lit||0;a[i+1]=c.brk||0;a[i+2]=c.ind||0;a[i+3]=c.sir||0;B.n++;
  if(d<wd){const R=IM[s.old?'wo':'w'][l],hw=s.W/2-.11*(s.bus?1.6:1);for(let j=0;j<s.ax.length;j++)for(const k of s.moped?[0]:[1,-1]){if(R.n>=R.cap)break;const z=s.ax[j]-s.L/2;E1.set(0,j===0?(c.steer||0):0,0);const sx=k<0?-1:1;M4.makeRotationX((c.spin||0)*sx);W.makeRotationY((k<0?Math.PI:0)+(j===0?(c.steer||0):0));W.multiply(M4);V1.set(s.wr,s.wr,s.wr);W.scale(s.moped?V1.set(s.wr*.7,s.wr,s.wr):V1);W.setPosition(k*hw,s.wr,z);W.premultiply(P);W.toArray(R.o.instanceMatrix.array,R.n*16);R.iC.array.fill(1,R.n*3,R.n*3+3);R.n++}}
  if(d<120&&ns<400){W.makeScale(s.W+.75,1,s.L+.7);W.setPosition(0,.028,0);W.premultiply(P);W.toArray(IM.sh.instanceMatrix.array,ns*16);ns++}}
 for(const k in IM.k)for(const q of IM.k[k])up(q);for(const q of[...IM.w,...IM.wo])up(q);IM.sh.count=ns;IM.sh.instanceMatrix.needsUpdate=true}
const up=q=>{q.o.count=q.n;q.o.visible=q.n>0;if(q.sh)q.sh.count=q.n;if(q.n){q.o.instanceMatrix.needsUpdate=true;q.iC.needsUpdate=true;q.iS.needsUpdate=true}};
/* number plates: two letters, two digits, three letters */
const plate=r=>{const A='ABCDEFGHJKLMNOPRSTUVWXY',c=()=>A[Math.floor(r()*A.length)];return'Q'+c()+String(10+Math.floor(r()*80))+' '+c()+c()+c()};
return{SPEC,PAINTS,LOUD,geo,draw,col3,plate,wheel}})();
