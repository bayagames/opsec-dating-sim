/* ============ FORMS: everything that isn't a flat box ============ */
/* Curves are cut coarse and shaded fine: each corner of a face carries its own normal (pq, pt), so a twelve-sided pot
   looks thrown, and one thin bevel with normals bent across it makes a cushion or a table edge look rounded. Furniture,
   lamps, plants, trees and cars are all built from these. Nothing here draws from rnd(), so a prop can gain detail
   without shuffling the rest of the level; each takes its variety from where it stands (hsh). */
const hsh=(a,b)=>{const v=Math.sin(a*12.9898+(b||0)*78.233)*43758.5453;return v-Math.floor(v)};
const nrm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},vadd=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],vcross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
/* a four-cornered face with a normal (and, if wanted, a texture place) at each corner; it turns itself the right way out */
function pq(a,b,c,d,m,ns,uv){const g=vcross(vsub(b,a),vsub(d,a)),g2=vcross(vsub(d,c),vsub(b,c)),A=[0,1,2].map(i=>ns[0][i]+ns[1][i]+ns[2][i]+ns[3][i]);
 if((g[0]+g2[0])*A[0]+(g[1]+g2[1])*A[1]+(g[2]+g2[2])*A[2]<0){[a,b,c,d]=[b,a,d,c];ns=[ns[1],ns[0],ns[3],ns[2]];if(uv)uv=[uv[1],uv[0],uv[3],uv[2]]}
 G.vn=ns;G.quv=uv||null;quad(a,b,c,d,m,1,1);G.vn=G.quv=null}
function pt(a,b,c,m,ns,uv){const g=vcross(vsub(b,a),vsub(c,a)),A=[0,1,2].map(i=>ns[0][i]+ns[1][i]+ns[2][i]);if(g[0]*A[0]+g[1]*A[1]+g[2]*A[2]<0){[b,c]=[c,b];ns=[ns[0],ns[2],ns[1]];if(uv)uv=[uv[0],uv[2],uv[1]]}
 G.vn=ns;G.quv=uv||null;tri(a,b,c,m);G.vn=G.quv=null}
// a triangle that always faces away from a point
function kTriOut(a,b,c,ctr,m){const e1=vsub(b,a),e2=vsub(c,a),n=vcross(e1,e2);if((a[0]-ctr[0])*n[0]+(a[1]-ctr[1])*n[1]+(a[2]-ctr[2])*n[2]<0)tri(a,c,b,m);else tri(a,b,c,m)}
/* something turned on a lathe: rings of [height, radius], n sides; lean pushes the top over. Edges sharper than about
   fifty degrees stay crisp, the rest flow into each other */
function kLathe(x,y,z,rings,m,n,lean,turn){n=n||12;const L=lean||[0,0],top=rings[rings.length-1][0]||1,S=[],K=rings.length-1;
 for(let k=0;k<K;k++){const dh=rings[k+1][0]-rings[k][0],dr=rings[k+1][1]-rings[k][1],l=Math.hypot(dh,dr)||1;S.push([dh/l,-dr/l,l])}
 const nr=(k,s)=>{const a=S[s],o=s===k?S[k-1]:S[s+1],b=o||a;return a[0]*b[0]+a[1]*b[1]>.62?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a},rm=Math.max(...rings.map(r=>r[1])),SF=SURF[m.t],un=SF?Math.max(1,Math.round(6.283*rm*m.s)):1;
 const P=(k,i)=>{const[h,r]=rings[k],a=i/n*6.28318+(turn||0),q=(h/top)**2;return[x+Math.cos(a)*r+L[0]*q,y+h,z+Math.sin(a)*r+L[1]*q]},N=(q,i)=>{const a=i/n*6.28318+(turn||0);return nrm([Math.cos(a)*q[0],q[1],Math.sin(a)*q[0]])};
 let v=0;for(let k=0;k<K;k++){const n0=nr(k,k),n1=nr(k+1,k),v1=v+S[k][2]*(SF?m.s:1);for(let i=0;i<n;i++){const u0=i/n*un,u1=(i+1)/n*un,uv=SF?[[u0,v],[u1,v],[u1,v1],[u0,v1]]:null;
   if(rings[k][1]<.002)pt(P(k,i),P(k+1,i+1),P(k+1,i),m,[N(n0,i+.5),N(n1,i+1),N(n1,i)],uv&&[uv[0],uv[2],uv[3]]);else if(rings[k+1][1]<.002)pt(P(k,i),P(k,i+1),P(k+1,i),m,[N(n0,i),N(n0,i+1),N(n1,i+.5)],uv&&[uv[0],uv[1],uv[3]]);
   else pq(P(k,i),P(k,i+1),P(k+1,i+1),P(k+1,i),m,[N(n0,i),N(n0,i+1),N(n1,i+1),N(n1,i)],uv)}v=v1}}
/* a round bar bent through some points; rs is its radius (or one for each point) */
function kTube(pts,rs,m,n){n=n||6;const R=i=>Array.isArray(rs)?rs[i]:rs,F=[];let up=null;
 for(let i=0;i<pts.length;i++){const t=nrm(vsub(pts[Math.min(i+1,pts.length-1)],pts[Math.max(i-1,0)]));let s=up?vsub(up,vadd([0,0,0],t,up[0]*t[0]+up[1]*t[1]+up[2]*t[2])):Math.abs(t[1])>.9?[1,0,0]:[0,1,0];s=nrm(vsub(s,vadd([0,0,0],t,s[0]*t[0]+s[1]*t[1]+s[2]*t[2])));up=s;F.push([s,vcross(t,s)])}
 const N=(i,k)=>{const a=k/n*6.28318,c=Math.cos(a),s=Math.sin(a),f=F[i];return[f[0][0]*c+f[1][0]*s,f[0][1]*c+f[1][1]*s,f[0][2]*c+f[1][2]*s]};
 let v=0;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(...vsub(pts[i+1],pts[i]));for(let k=0;k<n;k++){const a=N(i,k),b=N(i,k+1),c=N(i+1,k+1),d=N(i+1,k);pq(vadd(pts[i],a,R(i)),vadd(pts[i],b,R(i)),vadd(pts[i+1],c,R(i+1)),vadd(pts[i+1],d,R(i+1)),m,[a,b,c,d],SURF[m.t]?[[k/n,v],[(k+1)/n,v],[(k+1)/n,v+l*m.s],[k/n,v+l*m.s]]:null)}v+=l*m.s}}
/* a hoop, lying flat */
function kRing(x,y,z,r,t,m,n,s){n=n||20;const pts=[];for(let i=0;i<=n;i++){const a=i/n*6.28318;pts.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r])}kTube(pts,t,m,s||4)}
/* a box with rounded edges: r is the radius; o.b gives it an underside as well */
function kSoft(x0,y0,z0,x1,y1,z1,r,m,o){o=o||{};r=Math.min(r,(x1-x0)/2.01,(y1-y0)/2.01,(z1-z0)/2.01);const X=[x0,x0+r,x1-r,x1],Y=[y0,y0+r,y1-r,y1],Z=[z0,z0+r,z1-r,z1],nx=[[-1,0,0],[1,0,0]],ny=[[0,-1,0],[0,1,0]],nz=[[0,0,-1],[0,0,1]],lo=o.b?1:0;
 const ya=lo?Y[1]:Y[0],p=(a,b,c)=>[a,b,c],F=(a,b,c,d,n)=>pq(a,b,c,d,m,[n,n,n,n]);
 F(p(X[1],Y[3],Z[2]),p(X[2],Y[3],Z[2]),p(X[2],Y[3],Z[1]),p(X[1],Y[3],Z[1]),ny[1]);if(o.b)F(p(X[1],Y[0],Z[1]),p(X[2],Y[0],Z[1]),p(X[2],Y[0],Z[2]),p(X[1],Y[0],Z[2]),ny[0]);
 for(const s of[0,1]){const zo=s?Z[3]:Z[0],zi=s?Z[2]:Z[1],xo=s?X[3]:X[0],xi=s?X[2]:X[1];
  F(p(X[1],ya,zo),p(X[2],ya,zo),p(X[2],Y[2],zo),p(X[1],Y[2],zo),nz[s]);F(p(xo,ya,Z[2]),p(xo,ya,Z[1]),p(xo,Y[2],Z[1]),p(xo,Y[2],Z[2]),nx[s]);
  for(const t of o.b?[0,1]:[1]){const yo=t?Y[3]:Y[0],yi=t?Y[2]:Y[1];pq(p(X[1],yi,zo),p(X[2],yi,zo),p(X[2],yo,zi),p(X[1],yo,zi),m,[nz[s],nz[s],ny[t],ny[t]]);pq(p(xo,yi,Z[1]),p(xo,yi,Z[2]),p(xi,yo,Z[2]),p(xi,yo,Z[1]),m,[nx[s],nx[s],ny[t],ny[t]])}
  for(const q of[0,1]){const zz=q?Z[3]:Z[0],zj=q?Z[2]:Z[1];pq(p(xo,ya,zj),p(xi,ya,zz),p(xi,Y[2],zz),p(xo,Y[2],zj),m,[nx[s],nz[q],nz[q],nx[s]]);for(const t of o.b?[0,1]:[1]){const yo=t?Y[3]:Y[0],yi=t?Y[2]:Y[1];pt(p(xo,yi,zj),p(xi,yi,zz),p(xi,yo,zj),m,[nx[s],nz[q],ny[t]])}}}
 if(o.col)colBox(x0,z0,x1,z1,y0,y1)}
/* a tapering leg from a to b */
const kLeg=(a,b,r0,r1,m)=>kTube([a,b],[r0,r1],m,6);
/* ---- furniture ---- */
const shade=(c,k)=>'#'+hx(c).map(v=>Math.round(Math.min(1,v*k)*255).toString(16).padStart(2,'0')).join('');
const FURN={};const furn=()=>FURN.w?FURN:Object.assign(FURN,{w:mt('walnut',0,.6,0,{r:.4}),o:mt('oak',0,.6,0,{r:.45}),k:MT.plain('#1c1a20'),st:mt('white','#3a3c44',.5,0,{r:.35,m:.7}),br:MT.brass});
// a table: a soft-edged top on an apron and four tapering legs (a pedestal under little café ones)
function table(x,z,w,d,m,h,y){y=y||0;h=h||.76;const f=furn(),wd=/wood|walnut|oak/i.test(m.t||''),lg=wd?(m.fx||m):f.st,tm=m.fx||m,sm=w<=.95&&d<=.95;kSoft(x-w/2,y+h-.045,z-d/2,x+w/2,y+h,z+d/2,.012,tm,{b:1});
 if(sm){kLathe(x,y,z,[[0,.24],[.012,.25],[.03,.2],[.05,.05],[.07,.032],[h-.09,.032],[h-.045,.1]],f.st,12)}
 else{const ax=w/2-.07,az=d/2-.07;for(const s of[-1,1]){box(x-ax,y+h-.12,z+s*az-.011,x+ax,y+h-.045,z+s*az+.011,lg,{col:false,nt:1});box(x+s*ax-.011,y+h-.12,z-az,x+s*ax+.011,y+h-.045,z+az,lg,{col:false,nt:1});for(const t of[-1,1])kLeg([x+s*ax,y+h-.045,z+t*az],[x+s*(ax+.02),y,z+t*(az+.02)],.03,.018,lg)}}
 colBox(x-w/2,z-d/2,x+w/2,z+d/2,y,y+h)}
// a dining chair: splayed legs, a padded seat, a curved back on two posts. dir is the side its back is on
function chair(x,z,dir,m,y){y=y||0;const f=furn(),lg=/walnut|wood|oak/i.test(m.t||'')?(m.fx||m):f.w,D={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}[dir],R=[-D[1],D[0]],P=(u,v,h)=>[x+R[0]*u+D[0]*v,y+h,z+R[1]*u+D[1]*v];
 for(const u of[-1,1]){kLeg(P(u*.17,-.17,.43),P(u*.2,-.2,0),.019,.012,lg);kTube([P(u*.21,.24,0),P(u*.18,.18,.44),P(u*.17,.21,.72),P(u*.155,.25,.9)],[.012,.019,.016,.012],lg,6)}
 kSoft(x-.215,y+.42,z-.215,x+.215,y+.485,z+.215,.026,m,{b:1});
 const bk=[],N=5,c=[-1,-.5,0,.5,1];for(let i=0;i<N;i++){const u=c[i]*.215,v=.27-.05*c[i]*c[i];bk.push([P(u,v,.62),P(u,v+.028,.93),nrm([D[0]*-1+R[0]*-c[i]*.4,.05,D[1]*-1+R[1]*-c[i]*.4])])}
 for(let i=0;i<N-1;i++){const a=bk[i],b=bk[i+1],o=v=>vadd(v,[D[0],0,D[1]],.032),ni=[a[2],b[2],b[2],a[2]],no=ni.map(v=>[-v[0],v[1],-v[2]]);pq(a[0],b[0],b[1],a[1],m,ni);pq(o(a[0]),o(b[0]),o(b[1]),o(a[1]),m,no);const up=[0,1,0];pq(a[1],b[1],o(b[1]),o(a[1]),m,[up,up,up,up])}
 for(const i of[0,N-1]){const a=bk[i],o=v=>vadd(v,[D[0],0,D[1]],.032),n=[R[0]*(i?1:-1),0,R[1]*(i?1:-1)];pq(a[0],o(a[0]),o(a[1]),a[1],m,[n,n,n,n])}}
// a stool: round seat, four splayed legs, a foot ring
function kStool(x,z,h,m,y){y=y||0;const f=furn();for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])kLeg([x+a*.1,y+h-.05,z+b*.1],[x+a*.17,y,z+b*.17],.014,.011,f.st);kRing(x,y+h*.36,z,.185,.008,f.st,16,4);
 kLathe(x,y+h-.07,z,[[0,.15],[.012,.185],[.04,.195],[.062,.18],[.07,.12],[.07,0]],m.fx||m,16);colBox(x-.2,z-.2,x+.2,z+.2,y,y+h)}
// an office chair: five-star base on castors, gas lift, padded seat, a tall curved back, armrests. f = the way the sitter faces
function kChair(x,z,f,y,col){y=y||0;const q=furn(),c=q.k,fab=MT.fabric(col||'#3a3a4a'),D={n:[0,1],s:[0,-1],e:[-1,0],w:[1,0]}[f],R=[-D[1],D[0]],P=(u,v,h)=>[x+R[0]*u+D[0]*v,y+h,z+R[1]*u+D[1]*v];
 for(let i=0;i<5;i++){const a=i/5*6.283+.3,ex=x+Math.cos(a)*.3,ez=z+Math.sin(a)*.3;kTube([[x,y+.12,z],[ex,y+.075,ez]],[.026,.016],c,5);kLathe(ex,y,ez,[[0,.018],[.012,.03],[.05,.03],[.062,.014]],c,7)}
 kLathe(x,y+.1,z,[[0,.045],[.05,.04],[.051,.024],[.34,.024],[.35,.09]],q.st,8);kSoft(x-.25,y+.44,z-.25,x+.25,y+.53,z+.25,.036,fab,{b:1});
 const hz=f==='n'||f==='s',bx=x+D[0]*.25,bz=z+D[1]*.25;kSoft(hz?x-.225:bx-.035,y+.6,hz?bz-.035:z-.225,hz?x+.225:bx+.035,y+1.14,hz?bz+.035:z+.225,.032,fab,{b:1});kTube([P(0,.1,.46),P(0,.27,.5),P(0,.285,.78)],.018,c,5);
 for(const k of[-1,1]){kTube([P(k*.2,0,.47),P(k*.29,0,.5),P(k*.29,0,.68)],.013,c,5);const a=P(k*.29,0,0);kSoft(a[0]-(hz?.03:.14),y+.68,a[2]-(hz?.14:.03),a[0]+(hz?.03:.14),y+.71,a[2]+(hz?.14:.03),.012,c,{b:1})}
 colBox(x-.3,z-.3,x+.3,z+.3,y,y+.5)}
// a sofa (or, under a metre wide, an armchair): turned feet, a slim frame, round arms, plump separate cushions. dir is the side its back is on
function sofa(x,z,w,dir,c,y){y=y||0;const m=MT.fabric(c),dk=MT.fabric(shade(c,.8)),f=furn(),d=w<1.1?.82:.92,hz=dir==='n'||dir==='s',X0=hz?x-w/2:x-d/2,X1=hz?x+w/2:x+d/2,Z0=hz?z-d/2:z-w/2,Z1=hz?z+d/2:z+w/2;
 const B=(u0,v0,u1,v1,y0,y1,mm,r,o)=>{const q=dir==='n'?[X0+u0,Z0+v0,X0+u1,Z0+v1]:dir==='s'?[X0+u0,Z1-v1,X0+u1,Z1-v0]:dir==='w'?[X0+v0,Z0+u0,X0+v1,Z0+u1]:[X1-v1,Z0+u0,X1-v0,Z0+u1];kSoft(q[0],y+y0,q[1],q[2],y+y1,q[3],r,mm,o)};
 const a=w<1.1?.13:.17,n=Math.max(1,Math.round((w-a*2)/.82)),cw=(w-a*2)/n;for(const px of[X0+.09,X1-.09])for(const pz of[Z0+.09,Z1-.09])kLathe(px,y,pz,[[0,.014],[.1,.026],[.13,.03]],f.w,7);
 B(a*.6,.05,w-a*.6,d-.05,.13,.29,dk,.02,{b:1});B(0,.02,a,d-.02,.13,.61,m,.06);B(w-a,.02,w,d-.02,.13,.61,m,.06);B(a*.7,0,w-a*.7,.2,.13,.82,m,.07);
 for(let i=0;i<n;i++){const u=a+i*cw;B(u+.006,.17,u+cw-.006,d+.02,.28,.46,m,.05,{b:1});B(u+.012,.15,u+cw-.012,.37,.44,.89,m,.075,{b:1})}
 if(w>1.5){const u=a+.05,s=['#c9a05a','#e8ddc8','#8a4a5a','#5a7a72'][Math.floor(hsh(x,z)*4)];B(u,.34,u+.4,.47,.45,.83,MT.fabric(s),.055,{b:1})}colBox(X0,Z0,X1,Z1,y,y+.88)}
/* ---- lamps ---- */
const kDisc=(x,y,z,r,m,n,dn)=>{const N=[0,dn?-1:1,0];n=n||12;for(let i=0;i<n;i++){const a=i/n*6.28318,b=(i+1)/n*6.28318;pt([x,y,z],[x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(b)*r,y,z+Math.sin(b)*r],m,[N,N,N])}};
// a flush ceiling light: a slim metal frame standing proud, the diffuser set back inside it (a bar across every metre and a bit)
function lightPanel(x,y,z,w,d,col,rng,int){const f=furn().st,a=w/2+.05,b=d/2+.05,o={col:false,b:1,nt:1};for(const s of[-1,1]){box(x-a,y-.09,z+s*b-(s>0?.045:0),x+a,y,z+s*b+(s<0?.045:0),f,o);box(x+s*a-(s>0?.045:0),y-.09,z-b+.045,x+s*a+(s<0?.045:0),y,z+b-.045,f,o)}
 const L=Math.max(w,d),n=Math.round(L/1.25);for(let i=1;i<n;i++){const p=-L/2+L*i/n;if(w>=d)box(x+p-.012,y-.085,z-b+.04,x+p+.012,y-.04,z+b-.04,f,o);else box(x-a+.04,y-.085,z+p-.012,x+a-.04,y-.04,z+p+.012,f,o)}
 floorDn(x-w/2,z-d/2,x+w/2,z+d/2,y-.045,MT.glow(col||'#fff4e0'));addLight(x,y-.4,z,hx(col||'#fff4e0'),rng||10,int||.8,1)}
// one face looking down
function floorDn(x0,z0,x1,z1,y,m){quad([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],m,1,1)}
function kPanelLight(x,y,z,w,d,col,rng,int){lightPanel(x,y,z,w-.06,d-.06,col||'#f4f6ff',rng||7,int||.6)}
// a downlight: a bright disc in a trim ring
function downl(x,y,z,col,rng,int){kDisc(x,y-.012,z,.085,MT.glow(col||'#ffe8c8',1.6),10,1);kLathe(x,y-.022,z,[[.004,.085],[0,.1],[.022,.125]],MT.glow('#b8b2a8',.42),10);addLight(x,y-.5,z,hx(col||'#ffe8c8'),rng||6,int||.6,1)}
// a pendant: flex, brass cap, a spun shade that's bright inside
function kPendant(x,y,z,len,r,col,rng,int,sh){const t=y-len,m=sh==='brass'?MT.brass:mt('white',sh||'#1c1a20',.5,0,{r:.35,m:.2}),g=MT.glow(col||'#ffe2b0',1.35);kTube([[x,y,z],[x,t,z]],.006,furn().k,4);kLathe(x,y-.03,z,[[0,.05],[.03,.055]],MT.brass,10);
 kLathe(x,t-.2,z,[[0,r],[.03,r*.99],[.1,r*.8],[.16,r*.45],[.19,r*.16],[.24,r*.1],[.26,0]],m,16);kDisc(x,t-.185,z,r*.94,g,16,1);addLight(x,t-.42,z,hx(col||'#ffe2b0'),rng||6,int||.7,1)}
function pendant(x,y,z,col,rng){kPendant(x,y,z,.85,.24,col||'#ffd98a',rng,.9,'brass')}
// an opal globe on a brass stem, hanging or (o.up) standing
function kGlobe(x,y,z,len,r,col,rng,int){kTube([[x,y,z],[x,y-len,z]],.008,MT.brass,5);kLathe(x,y-.03,z,[[0,.05],[.03,.06]],MT.brass,10);const c=y-len-r;kLathe(x,c-r,z,[[0,0],[r*.12,r*.47],[r*.5,r*.866],[r,r],[r*1.5,r*.866],[r*1.88,r*.47],[r*2,0]],MT.glow(col||'#ffe8c8',1.25),14);kLathe(x,c+r*.86,z,[[0,r*.5],[r*.2,r*.3],[r*.24,0]],MT.brass,10);addLight(x,c-r-.25,z,hx(col||'#ffe8c8'),rng||6,int||.7,1)}
// a lamp post for squares and paths: a cast base, a slender shaft, a lantern under a hat
function kPost(x,z,y,h,col,lit){const m=mt('white','#26282e',.5,0,{r:.45,m:.4});kLathe(x,y,z,[[0,.17],[.06,.17],[.1,.12],[.34,.095],[.4,.11],[.45,.06],[h*.55,.05],[h*.56,.062],[h*.58,.045],[h-.12,.036],[h-.06,.09],[h,.12]],m,10);
 kLathe(x,y+h,z,[[0,.1],[.3,.16],[.32,.16]],lit?MT.glow(col||'#ffd98a',1.25):MT.plain('#efe9dc'),10);kLathe(x,y+h+.31,z,[[0,.21],[.03,.2],[.13,.07],[.18,.035],[.24,0]],m,10);colBox(x-.12,z-.12,x+.12,z+.12,y,y+h)}
function lamp(x,z,y,col){y=y||0;kPost(x,z,y,3.55,col,1);addLight(x,y+3.3,z,hx(col||'#ffd98a'),9,.9)}
function kStreetLamp(x,z,y){kPost(x,z,y||0,4.9,null,0)}
/* a chandelier: brass hoops of candle bulbs, one under another, strung with drops */
function chandelier(x,y,z,r,col,stem){const g=MT.glow(col||'#ffe2b0',1.7),cr=mt('white','#f4efe6',.5,1,{k:.75}),st=stem===undefined?1.2:stem;kTube([[x,y,z],[x,y-st-1.35,z]],.018,MT.brass,6);kLathe(x,y-.08,z,[[0,.12],[.05,.2],[.08,.22]],MT.brass,14);
 for(let t=0;t<3;t++){const rr=r*(1-t*.29),yy=y-st-t*.46,n=Math.max(8,Math.round(rr*9)&~1);kRing(x,yy,z,rr,.022,MT.brass,28,5);kRing(x,yy-.1,z,rr*.985,.01,MT.brass,28,4);
  for(let i=0;i<4;i++){const a=i/4*6.283+t*.4;kTube([[x,yy+.34,z],[x+Math.cos(a)*rr*.55,yy+.2,z+Math.sin(a)*rr*.55],[x+Math.cos(a)*rr,yy+.02,z+Math.sin(a)*rr]],.011,MT.brass,5)}
  for(let i=0;i<n;i++){const a=(i+.5)/n*6.283,px=x+Math.cos(a)*rr,pz=z+Math.sin(a)*rr;kLathe(px,yy+.02,pz,[[0,.03],[.02,.014],[.09,.014]],MT.brass,6);kLathe(px,yy+.11,pz,[[0,.012],[.035,.026],[.08,.018],[.13,0]],g,6);
   const b=i/n*6.283,qx=x+Math.cos(b)*rr*.99,qz=z+Math.sin(b)*rr*.99;for(let k=0;k<3;k++)kLathe(qx,yy-.2-k*.085,qz,[[0,0],[.04,.02-.003*k],[.075,0]],cr,4)}}
 kLathe(x,y-st-1.62,z,[[0,0],[.06,.09],[.17,.13],[.28,.09],[.32,.03]],g,12);addLight(x,y-st-1,z,hx(col||'#ffe2b0'),r*7+6,1)}
/* a column: a square plinth, a moulded base, a round shaft that thins a little as it rises, and a capital */
function column(x,z,y0,y1,s,m,cap){const r=s*.47,h=y1-y0,q=cap||m;kSoft(x-s*.62,y0,z-s*.62,x+s*.62,y0+.14,z+s*.62,.015,q);kLathe(x,y0+.14,z,[[0,r*1.24],[.05,r*1.3],[.1,r*1.22],[.13,r*1.08],[.18,r*1.12],[.22,r]],q,20);
 kLathe(x,y0+.36,z,[[0,r],[h*.4,r*.985],[h-.36-.34,r*.88]],m,20);kLathe(x,y1-.34,z,[[0,r*.88],[.02,r*.98],[.05,r*.98],[.07,r*.88],[.12,r*.92],[.22,r*1.3]],q,20);kSoft(x-s*.62,y1-.12,z-s*.62,x+s*.62,y1,z+s*.62,.012,q,{b:1});colBox(x-s*.55,z-s*.55,x+s*.55,z+s*.55,y0,y1)}
/* ---- anything that grows ---- */
/* a card of foliage: centred on c, facing n, turned by roll; it shades as part of the round clump it belongs to (ctr) */
function kLeafCard(c,n,w,h,roll,m,ctr){n=nrm(n);let u=vcross(Math.abs(n[1])>.95?[1,0,0]:[0,1,0],n);u=nrm(u);const v=vcross(n,u),cs=Math.cos(roll),sn=Math.sin(roll),U=[0,1,2].map(i=>u[i]*cs+v[i]*sn),V=[0,1,2].map(i=>v[i]*cs-u[i]*sn),P=(a,b)=>[0,1,2].map(i=>c[i]+U[i]*a*w/2+V[i]*b*h/2);
 const q=[P(-1,-1),P(1,-1),P(1,1),P(-1,1)],ns=ctr?q.map(p=>{const d=nrm(vsub(p,ctr));return nrm([d[0]+n[0]*.35,d[1]+n[1]*.35+.25,d[2]+n[2]*.35])}):[0,0,0,0].map(()=>[n[0]*2,n[1]*2,n[2]*2]);
 pq(q[0],q[1],q[2],q[3],m,ns,[[0,0],[1,0],[1,1],[0,1]])}
/* a leaf that arches: from p outward along (dx,dz), length l, rising then falling; w its width */
function kFrond(p,a,l,rise,drop,w,m,seg){seg=seg||3;const dx=Math.cos(a),dz=Math.sin(a),sx=-dz*w/2,sz=dx*w/2,Q=t=>{const o=l*t*(1-.12*t);return[p[0]+dx*o,p[1]+rise*l*t-drop*l*t*t,p[2]+dz*o]};
 for(let i=0;i<seg;i++){const t0=i/seg,t1=(i+1)/seg,A=Q(t0),B=Q(t1),N=t=>{const sl=rise-2*drop*t;return nrm([-dx*sl,1,-dz*sl])},n0=N(t0),n1=N(t1);pq([A[0]-sx,A[1],A[2]-sz],[A[0]+sx,A[1],A[2]+sz],[B[0]+sx,B[1],B[2]+sz],[B[0]-sx,B[1],B[2]-sz],m,[n0,n0,n1,n1],[[t0,0],[t0,1],[t1,1],[t1,0]])}}
/* a clump of leaves: cards spread over an ellipsoid, darker ones filling its heart */
function kClump(x,y,z,rx,ry,n,m,sz,seed){const c=[x,y,z],dk=Object.assign({},m,{c:[.5,.55,.5]});seed=seed||hsh(x,z)*50;
 for(let i=0;i<n;i++){const v=1-2*(i+.5)/n,s=Math.sqrt(1-v*v),a=i*2.39996+seed,d=[Math.cos(a)*s,v,Math.sin(a)*s],k=.66+.3*hsh(i,seed),e=hsh(i+7,seed)-.5,f=hsh(i+13,seed)-.5;
  kLeafCard([x+d[0]*rx*k,y+d[1]*ry*k,z+d[2]*rx*k],[d[0]+e*.8,d[1]*.7+f*.5,d[2]-e*.8],sz*(.85+.35*hsh(i+3,seed)),sz*(.85+.35*hsh(i+5,seed)),hsh(i+9,seed)*6.28,i%4===3?dk:m,c)}
 for(let i=0;i<Math.max(2,n/7|0);i++)kLeafCard([x,y,z],[Math.cos(i*1.1+seed),.15,Math.sin(i*1.1+seed)],rx*1.5,ry*1.5,i,dk,c)}
/* a street or courtyard tree: H to the top of the crown, R across it */
function kTree(x,z,y,H,R,o){o=o||{};const m=o.m||MT.leaves,bk=mt('bark',0,1,0,{r:.95}),sd=hsh(x,z)*90,ch=H-R*.95,tr=o.tr||R*.075,ln=[(hsh(x+1,z)-.5)*.3,(hsh(x,z+1)-.5)*.3],T=[x+ln[0],y+ch*.72,z+ln[1]];
 kTube([[x,y-.05,z],[x+ln[0]*.1,y+.25,z+ln[1]*.1],[x+ln[0]*.5,y+ch*.4,z+ln[1]*.5],T,[x+ln[0]*1.4,y+ch*1.05,z+ln[1]*1.4]],[tr*1.7,tr*1.12,tr,tr*.86,tr*.4],bk,8);
 const nb=o.nb||5;for(let i=0;i<nb;i++){const a=i/nb*6.283+sd,l=R*(.55+.2*hsh(i,sd)),h=ch+R*(-.12+.5*hsh(i+4,sd)),e=[x+Math.cos(a)*l,y+h,z+Math.sin(a)*l];kTube([[T[0],T[1]-.1+i*.06,T[2]],[x+Math.cos(a)*l*.45,y+(ch*.72+h)/2-.05,z+Math.sin(a)*l*.45],e],[tr*.5,tr*.34,tr*.16],bk,5);
  kClump(e[0],e[1]+R*.12,e[2],R*.52,R*.4,o.n||11,m,R*(o.cs||.62),sd+i*7)}
 kClump(x+ln[0],y+ch+R*.42,z+ln[1],R*.62,R*.5,(o.n||11)+3,m,R*(o.cs||.62),sd+50);if(!o.nc)colBox(x-tr*1.4,z-tr*1.4,x+tr*1.4,z+tr*1.4,y,y+ch)}
function tree(x,z,y){rnd();kTree(x,z,y||0,5.2+hsh(z,x)*.9,1.9)}
/* what a pot holds: a kentia palm, a rubber plant, mother-in-law's tongue, or a Swiss cheese plant. s is its size */
function kFoliage(x,z,y,s,k,sd){sd=sd||hsh(x,z)*40;
 if(k===0)for(let i=0;i<11;i++){const a=i*2.39996+sd,h=hsh(i,sd);kFrond([x,y,z],a,s*(.8+.35*h),1.95-.5*h-(i>5?.6:0),1.3+.35*h,.62*s,MT.frond,5)}
 else if(k===1){for(let i=0;i<3;i++){const a=i*2.1+sd,h=s*(1.15-.28*i),e=[x+Math.cos(a)*.1*s,y+h,z+Math.sin(a)*.1*s];kTube([[x+Math.cos(a)*.03,y,z+Math.sin(a)*.03],e],[.016*s,.009*s],mt('bark',0,1,0,{r:.95}),5);for(let j=0;j<9;j++){const t=.3+.7*j/8,b=j*2.4+a;kFrond([x+Math.cos(a)*.1*s*t,y+h*t,z+Math.sin(a)*.1*s*t],b,s*(.42-.1*t),.75+t*.4,1,.2*s,MT.leafB,2)}}}
 else if(k===2)for(let i=0;i<11;i++){const a=i*2.39996+sd,r=.13*s*Math.sqrt(i/11),h=s*(.72+.45*hsh(i,sd)),w=.1*s,l=[Math.cos(a)*.12*s,Math.sin(a)*.12*s],cs=Math.cos(a+1.3)*w/2,sn=Math.sin(a+1.3)*w/2,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r,N=nrm([Math.cos(a),.35,Math.sin(a)]);pq([px-cs,y,pz-sn],[px+cs,y,pz+sn],[px+cs+l[0],y+h,pz+sn+l[1]],[px-cs+l[0],y+h,pz-sn+l[1]],MT.blade,[N,N,N,N],[[0,0],[1,0],[1,1],[0,1]])}
 else for(let i=0;i<9;i++){const a=i*2.39996+sd,h=hsh(i,sd),l=s*(.34+.2*h),y1=y+s*(.45+.75*(1-i/9)),e=[x+Math.cos(a)*l*.7,y1,z+Math.sin(a)*l*.7];kTube([[x,y,z],[x+Math.cos(a)*l*.3,y+(y1-y)*.7,z+Math.sin(a)*l*.3],e],.008*s,mt('white','#4a6a38'),4);kFrond(e,a,s*.5,.15-h*.3,.75,.46*s,MT.monst,2)}}
function kPot(x,z,s,y,m,h){h=h||.42;kLathe(x,y,z,[[0,.13*s],[.02*s,.145*s],[h*.8*s,.2*s],[h*.82*s,.215*s],[h*s,.22*s],[h*s,.195*s],[(h-.05)*s,.19*s]],m,14);kDisc(x,y+(h-.05)*s,z,.192*s,MT.plain('#2e2018'),12)}
function kPlant(x,z,s,y,pot){s=s||1;y=y||0;const k=Math.floor(hsh(x*1.7,z*.9)*4);kPot(x,z,s,y,MT.gloss(pot||'#e9e3da'));kFoliage(x,z,y+.36*s,s*(k===2?.95:1.02),k);colBox(x-.2*s,z-.2*s,x+.2*s,z+.2*s,y,y+.42*s)}
function plant(x,z,s,y){kPlant(x,z,s,y,'#b0603a')}
/* a planter bed: a rim, soil, low leafy clumps with something taller standing in them */
function kPlanter(x0,z0,x1,z1,h,y,m,o){y=y||0;m=m||MT.plain('#3a3e48');const t=.06,W=x1-x0,D=z1-z0;box(x0,y,z0,x1,y+h,z1,m,{nt:1});for(const[a,b,c,d]of[[x0-.02,z0-.02,x1+.02,z0+t],[x0-.02,z1-t,x1+.02,z1+.02],[x0-.02,z0+t,x0+t,z1-t],[x1-t,z0+t,x1+.02,z1-t]])box(a,y+h-.05,b,c,y+h+.015,d,m,{col:false,b:1});
 floorQ(x0+t,z0+t,x1-t,z1-t,y+h-.05,MT.plain('#2e2018'));if(o&&o.bare)return;const nx=Math.max(1,Math.round(W/.62)),nz=Math.max(1,Math.round(D/.62));
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const px=x0+(i+.5)/nx*W+(hsh(i,j+x0)-.5)*.16,pz=z0+(j+.5)/nz*D+(hsh(j,i+z0)-.5)*.16,k=hsh(i+x0,j*3+z0),r=Math.min(.42,Math.min(W/nx,D/nz)*.62);
  if(k<.62)kClump(px,y+h+r*.45,pz,r,r*.8,8,k<.12?MT.bloom:MT.leaves,r*1.35,i*7+j);else if(k<.8)kFoliage(px,pz,y+h-.06,.85,2,i*3+j);else kFoliage(px,pz,y+h-.06,.8+.3*k,k<.9?0:3,i+j*5)}}
/* ---- cars ---- */
/* drawn from the side as bonnet, screen, roof and tail, then wrapped: the body bulges a little at the door line, the cabin
   leans in, the wheels are round and sit in dark arches */
function car(x,z,ax,col,o){o=o||{};const Y=o.y||0,b=mt('white',col,.5,0,{r:.22,m:.25}),dk=MT.plain('#101014'),gl=mt('white','#10161e',.5,0,{r:.08,m:.4}),tr=MT.plain('#24242a'),al=mt('white','#a8acb4',.5,0,{r:.3,m:.8}),X=ax==='x';
 const P=(a,h,c)=>X?[x+a,Y+h,z+c]:[x+c,Y+h,z+a],V=(a,h,c)=>nrm(X?[a,h,c]:[c,h,a]);
 const T=o.van?[[-2.2,.5],[-2.17,.98],[-1.3,1.02],[1.05,1],[1.95,.84],[2.18,.68],[2.22,.42]]:[[-2.2,.5],[-2.17,.92],[-1.62,.99],[1.02,.96],[1.92,.82],[2.17,.68],[2.22,.42]],hw=a=>.92-.1*Math.pow(Math.abs(a)/2.2,4);
 // flanks: sill to door line to shoulder; then across the top
 for(let i=0;i<T.length-1;i++){const[a0,h0]=T[i],[a1,h1]=T[i+1],w0=hw(a0),w1=hw(a1),lo=.27,g=Math.atan2(-(h1-h0),a1-a0),nt=V(Math.sin(g),Math.cos(g),0);
  for(const s of[-1,1]){const m0=lo+(h0-lo)*.6,m1=lo+(h1-lo)*.6,A=V(0,-.25,s),B=V(0,.12,s),C=V(0,.7,s);if(a1-a0>.1){pq(P(a0,lo,s*w0*.95),P(a1,lo,s*w1*.95),P(a1,m1,s*w1),P(a0,m0,s*w0),b,[A,A,B,B]);pq(P(a0,m0,s*w0),P(a1,m1,s*w1),P(a1,h1-.03,s*w1*.955),P(a0,h0-.03,s*w0*.955),b,[B,B,C,C])}
   pq(P(a0,h0-.03,s*w0*.955),P(a1,h1-.03,s*w1*.955),P(a1,h1,s*w1*.88),P(a0,h0,s*w0*.88),b,[C,C,nt,nt])}
  pq(P(a0,h0,-w0*.88),P(a0,h0,w0*.88),P(a1,h1,w1*.88),P(a1,h1,-w1*.88),b,[nt,nt,nt,nt])}
 // ends, bumpers
 for(const s of[-1,1]){const e=s>0?2.22:-2.2,w=hw(2.2),n=V(s,0,0),t=s>0?.42:.5;pq(P(e,.27,-w*.95),P(e,.27,w*.95),P(e,t,w*.88),P(e,t,-w*.88),dk,[n,n,n,n]);
  // skirts under the body
  const n2=V(0,0,s);pq(P(-2.1,.18,s*.84),P(2.1,.18,s*.84),P(2.1,.28,s*.86),P(-2.1,.28,s*.86),dk,[n2,n2,n2,n2])}
 // the cabin: glass all round, body colour over the top, pillars between
 const C0=o.van?[-2.05,1.0]:[-1.72,.98],R0=o.van?[-1.95,1.62]:[-1.02,1.44],R1=[.12,1.46],C1=[1.02,.96],wb=.8,wr=.63,ro=o.van?1.64:1.47;
 {const nb=V(-.6,.8,0),nf=V(.6,.8,0);pq(P(C0[0],C0[1],-wb),P(C0[0],C0[1],wb),P(R0[0],R0[1],wr),P(R0[0],R0[1],-wr),gl,[nb,nb,nb,nb]);pq(P(C1[0],C1[1],-wb),P(C1[0],C1[1],wb),P(R1[0],R1[1],wr),P(R1[0],R1[1],-wr),gl,[nf,nf,nf,nf]);
  for(const s of[-1,1]){const ns=V(0,.28,s);pq(P(C0[0],C0[1],s*wb),P(C1[0],C1[1],s*wb),P(R1[0],R1[1],s*wr),P(R0[0],R0[1],s*wr),gl,[ns,ns,ns,ns]);
   for(const[t,u]of[[0,.045],[.47,.51],[.955,1]]){const L=(k,q)=>q?[R0[0]+(R1[0]-R0[0])*k,R0[1]+(R1[1]-R0[1])*k,s*(wr+.008)]:[C0[0]+(C1[0]-C0[0])*k,C0[1]+(C1[1]-C0[1])*k,s*(wb+.008)];pq(P(...L(t,0)),P(...L(u,0)),P(...L(u,1)),P(...L(t,1)),b,[ns,ns,ns,ns])}
   const nr=V(0,.8,s*.6),up=V(0,1,0);pq(P(R0[0]-.03,R0[1]-.015,s*(wr+.01)),P(R1[0]+.03,R1[1]-.015,s*(wr+.01)),P(R1[0]-.05,ro+.02,s*(wr-.12)),P(R0[0]+.05,ro+.02,s*(wr-.12)),b,[nr,nr,up,up])}
  const up=V(0,1,0);pq(P(R0[0]+.05,ro+.02,-(wr-.12)),P(R0[0]+.05,ro+.02,wr-.12),P(R1[0]-.05,ro+.02,wr-.12),P(R1[0]-.05,ro+.02,-(wr-.12)),b,[up,up,up,up]);
  for(const[a,q,h]of[[R0[0]-.03,R0[0]+.05,R0[1]-.015],[R1[0]+.03,R1[0]-.05,R1[1]-.015]])pq(P(a,h,-(wr-.02)),P(a,h,wr-.02),P(q,ro+.02,wr-.12),P(q,ro+.02,-(wr-.12)),b,[up,up,up,up])}
 // wheels
 const N=14;for(const a of[-1.36,1.38])for(const s of[-1,1]){const w=hw(a),e=s*(w+.012),n=V(0,0,s),r=.33,W=(k,q,c)=>P(a+Math.cos(k/N*6.283)*q,r+Math.sin(k/N*6.283)*q,c);
  for(let k=0;k<N;k++){pt(P(a,r,s*(w+.004)),W(k,.4,s*(w+.004)),W(k+1,.4,s*(w+.004)),dk,[n,n,n]);pq(W(k,.225,e+s*.014),W(k+1,.225,e+s*.014),W(k+1,r,e+s*.004),W(k,r,e+s*.004),tr,[n,n,n,n]);const N0=V(Math.cos(k/N*6.283),Math.sin(k/N*6.283),0),N1=V(Math.cos((k+1)/N*6.283),Math.sin((k+1)/N*6.283),0);pq(W(k,r,s*(w-.18)),W(k+1,r,s*(w-.18)),W(k+1,r,e+s*.004),W(k,r,e+s*.004),tr,[N0,N1,N1,N0]);
   if(k%2===0)pt(P(a,r,e+s*.03),W(k,.215,e+s*.018),W(k+1,.215,e+s*.018),al,[n,n,n]);else pt(P(a,r,e+s*.016),W(k,.215,e+s*.016),W(k+1,.215,e+s*.016),dk,[n,n,n])}}
 const R=(a0,a1,c0,c1,y0,y1,m)=>{const p=P(a0,y0,c0),q=P(a1,y1,c1);box(Math.min(p[0],q[0]),p[1],Math.min(p[2],q[2]),Math.max(p[0],q[0]),q[1],Math.max(p[2],q[2]),m,{col:false})};
 for(const s of[-1,1]){const c0=s>0?.45:-.8,c1=s>0?.8:-.45;R(2.1,2.2,c0,c1,.6,.71,MT.glow('#fff4d8',o.off?.7:2.2));R(-2.21,-2.17,c0,c1,.68,.82,MT.glow('#ff2a3a',o.off?.7:1.8));R(.72,.88,s*.93-.07,s*.93+.07,.98,1.1,b)}
 R(2.2,2.235,-.42,.42,.45,.62,dk);if(o.bonnet)R(.9,2.1,-.85,.85,1.55,1.6,b);
 if(o.taxi){R(-.62,-.38,-.26,.26,ro+.02,ro+.2,MT.glow('#ffd166',1.8))}
 {const p=P(0,0,0),L=2.2;if(X)colBox(p[0]-L,p[2]-.95,p[0]+L,p[2]+.95,Y,Y+1.3);else colBox(p[0]-.95,p[2]-L,p[0]+.95,p[2]+L,Y,Y+1.3)}
 if(o.plate)R(-2.235,-2.2,-.45,.45,.44,.62,mt(signTex(o.plate,'#1b1026','#f6eefc',256,64),0,1,0,{r:.6}))}
