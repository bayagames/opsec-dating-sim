/* ============ FORMS: everything that isn't a flat box ============ */
/* Curves are cut coarse and shaded fine: each corner of a face carries its own normal (pq, pt), so a twelve-sided pot
   looks thrown, and one thin bevel with normals bent across it makes a cushion or a table edge look rounded. Furniture,
   lamps, plants, trees and cars are all built from these. Nothing here draws from rnd(), so a prop can gain detail
   without shuffling the rest of the level; each takes its variety from where it stands (hsh). */
const hsh=(a,b)=>{const v=Math.sin(a*12.9898+(b||0)*78.233)*43758.5453;return v-Math.floor(v)};
const nrm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},vadd=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],vcross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],vsub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
/* a four-cornered face with a normal (and, if wanted, a texture place) at each corner; it turns itself the right way out */
function pq(a,b,c,d,m,ns,uv,o,lm){const g=vcross(vsub(b,a),vsub(d,a)),g2=vcross(vsub(d,c),vsub(b,c)),A=[0,1,2].map(i=>ns[0][i]+ns[1][i]+ns[2][i]+ns[3][i]);
 if((g[0]+g2[0])*A[0]+(g[1]+g2[1])*A[1]+(g[2]+g2[2])*A[2]<0){[a,b,c,d]=[b,a,d,c];ns=[ns[1],ns[0],ns[3],ns[2]];if(uv)uv=[uv[1],uv[0],uv[3],uv[2]];if(lm)lm=[lm[1],lm[0],lm[3],lm[2]]}
 G.vn=ns;G.quv=uv||null;G.lms=o?{o,c:lm}:null;quad(a,b,c,d,m,1,1);G.vn=G.quv=G.lms=null}
function pt(a,b,c,m,ns,uv,o,lm){const g=vcross(vsub(b,a),vsub(c,a)),A=[0,1,2].map(i=>ns[0][i]+ns[1][i]+ns[2][i]);if(g[0]*A[0]+g[1]*A[1]+g[2]*A[2]<0){[b,c]=[c,b];ns=[ns[0],ns[2],ns[1]];if(uv)uv=[uv[0],uv[2],uv[1]];if(lm)lm=[lm[0],lm[2],lm[1]]}
 G.vn=ns;G.quv=uv||null;G.lms=o?{o,c:lm}:null;tri(a,b,c,m);G.vn=G.quv=G.lms=null}
// a triangle that always faces away from a point
function kTriOut(a,b,c,ctr,m){const e1=vsub(b,a),e2=vsub(c,a),n=vcross(e1,e2);if((a[0]-ctr[0])*n[0]+(a[1]-ctr[1])*n[1]+(a[2]-ctr[2])*n[2]<0)tri(a,c,b,m);else tri(a,b,c,m)}
/* something turned on a lathe: rings of [height, radius], n sides; lean pushes the top over. Edges sharper than about
   fifty degrees stay crisp, the rest flow into each other. Small things get fewer sides (nobody can count them), and
   G.arc = [from, span] turns only the part of the circle that shows, for things standing against a wall */
function kLathe(x,y,z,rings,m,n,lean,turn){const rm=Math.max(...rings.map(r=>r[1])),A0=(turn||0)+(G.arc?G.arc[0]:0),AS=G.arc?G.arc[1]:6.28318;n=Math.min(n||12,Math.ceil(5+rm*36));if(G.arc)n=Math.max(3,Math.ceil(n*AS/6.28318));const L=lean||[0,0],top=rings[rings.length-1][0]||1,S=[],K=rings.length-1;
 for(let k=0;k<K;k++){const dh=rings[k+1][0]-rings[k][0],dr=rings[k+1][1]-rings[k][1],l=Math.hypot(dh,dr)||1;S.push([dh/l,-dr/l,l])}
 const nr=(k,s)=>{const a=S[s],o=s===k?S[k-1]:S[s+1],b=o||a;return a[0]*b[0]+a[1]*b[1]>.62?[(a[0]+b[0])/2,(a[1]+b[1])/2]:a},SF=SURF[m.t],un=SF?Math.max(1,Math.round(6.283*rm*m.s)):1;
 const P=(k,i)=>{const[h,r]=rings[k],a=i/n*AS+A0,q=(h/top)**2;return[x+Math.cos(a)*r+L[0]*q,y+h,z+Math.sin(a)*r+L[1]*q]},N=(q,i)=>{const a=i/n*AS+A0;return nrm([Math.cos(a)*q[0],q[1],Math.sin(a)*q[0]])};
 // each run of rings that shades as one curve gets one patch of light, unrolled round it
 const RN=[];for(let k=0;k<K;k++){const j=k&&S[k-1][0]*S[k][0]+S[k-1][1]*S[k][1]>.62;if(!j)RN.push({l:0,q:0});const r=RN[RN.length-1];r.l+=S[k][2];r.q++;S[k][3]=r;S[k][4]=r.l}for(const r of RN)r.o={w:AS*rm,h:r.l,mw:Math.min(n,6),mh:Math.min(r.q+1,4)};
 let v=0;for(let k=0;k<K;k++){const n0=nr(k,k),n1=nr(k+1,k),v1=v+S[k][2]*(SF?m.s:1),R=S[k][3],t1=S[k][4]/R.l,t0=t1-S[k][2]/R.l;for(let i=0;i<n;i++){const u0=i/n*un,u1=(i+1)/n*un,uv=SF?[[u0,v],[u1,v],[u1,v1],[u0,v1]]:null,s0=i/n,s1=(i+1)/n,L4=[[s0,t0],[s1,t0],[s1,t1],[s0,t1]];
   if(rings[k][1]<.002)pt(P(k,i),P(k+1,i+1),P(k+1,i),m,[N(n0,i+.5),N(n1,i+1),N(n1,i)],uv&&[uv[0],uv[2],uv[3]],R.o,[L4[0],L4[2],L4[3]]);else if(rings[k+1][1]<.002)pt(P(k,i),P(k,i+1),P(k+1,i),m,[N(n0,i),N(n0,i+1),N(n1,i+.5)],uv&&[uv[0],uv[1],uv[3]],R.o,[L4[0],L4[1],L4[3]]);
   else pq(P(k,i),P(k,i+1),P(k+1,i+1),P(k+1,i),m,[N(n0,i),N(n0,i+1),N(n1,i+1),N(n1,i)],uv,R.o,L4)}v=v1}}
/* a round bar bent through some points; rs is its radius (or one for each point) */
function kTube(pts,rs,m,n){const rm=Array.isArray(rs)?Math.max(...rs):rs;n=Math.min(n||6,rm<.008?3:rm<.016?4:rm<.03?6:12);const R=i=>Array.isArray(rs)?rs[i]:rs,F=[];let up=null;
 for(let i=0;i<pts.length;i++){const t=nrm(vsub(pts[Math.min(i+1,pts.length-1)],pts[Math.max(i-1,0)]));let s=up?vsub(up,vadd([0,0,0],t,up[0]*t[0]+up[1]*t[1]+up[2]*t[2])):Math.abs(t[1])>.9?[1,0,0]:[0,1,0];s=nrm(vsub(s,vadd([0,0,0],t,s[0]*t[0]+s[1]*t[1]+s[2]*t[2])));up=s;F.push([s,vcross(t,s)])}
 const N=(i,k)=>{const a=k/n*6.28318,c=Math.cos(a),s=Math.sin(a),f=F[i];return[f[0][0]*c+f[1][0]*s,f[0][1]*c+f[1][1]*s,f[0][2]*c+f[1][2]*s]};
 let TL=0;for(let i=0;i<pts.length-1;i++)TL+=Math.hypot(...vsub(pts[i+1],pts[i]));const LO={w:6.28318*rm,h:TL,mw:Math.min(n,4),mh:Math.min(pts.length,4)};
 let v=0,tv=0;for(let i=0;i<pts.length-1;i++){const l=Math.hypot(...vsub(pts[i+1],pts[i])),t0=tv/TL,t1=(tv+l)/TL;tv+=l;for(let k=0;k<n;k++){const a=N(i,k),b=N(i,k+1),c=N(i+1,k+1),d=N(i+1,k);pq(vadd(pts[i],a,R(i)),vadd(pts[i],b,R(i)),vadd(pts[i+1],c,R(i+1)),vadd(pts[i+1],d,R(i+1)),m,[a,b,c,d],SURF[m.t]?[[k/n,v],[(k+1)/n,v],[(k+1)/n,v+l*m.s],[k/n,v+l*m.s]]:null,LO,[[k/n,t0],[(k+1)/n,t0],[(k+1)/n,t1],[k/n,t1]])}v+=l*m.s}}
/* a hoop, lying flat */
function kRing(x,y,z,r,t,m,n,s){n=n||20;const pts=[];for(let i=0;i<=n;i++){const a=i/n*6.28318;pts.push([x+Math.cos(a)*r,y,z+Math.sin(a)*r])}kTube(pts,t,m,s||4)}
/* a box with rounded edges: r is the radius; o.b gives it an underside as well */
/* a cushion: a box whose edges and corners really are round, each side one smooth sheet with one patch of light */
function kPlump(x0,y0,z0,x1,y1,z1,r,m,o){const C=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],H=[(x1-x0)/2,(y1-y0)/2,(z1-z0)/2],I=H.map(v=>v-r);
 const at=(q)=>{const d=[0,0,0],c=[0,0,0];for(let k=0;k<3;k++){const lo=k===1&&!o.b?-1e9:-I[k];c[k]=clamp(q[k],lo,I[k]);d[k]=q[k]-c[k]}const n=nrm(d);return[[C[0]+c[0]+n[0]*r,C[1]+c[1]+n[1]*r,C[2]+c[2]+n[2]*r],n]};
 for(let a=0;a<3;a++)for(const s of[-1,1]){if(a===1&&s<0&&!o.b)continue;const u=(a+1)%3,v=(a+2)%3,sm=k=>{const L=[-H[k],-I[k],I[k],H[k]];if(k===1&&!o.b)L.splice(1,1);return L},U=sm(u),V=sm(v),LU=H[u]*2,LV=H[v]*2,ch={w:LU,h:LV,mw:Math.min(6,2+Math.ceil(LU*3)),mh:Math.min(6,2+Math.ceil(LV*3))};
  const P=U.map(p=>V.map(q=>{const w=[0,0,0];w[a]=s*H[a];w[u]=p;w[v]=q;return at(w)}));for(let i=0;i<U.length-1;i++)for(let j=0;j<V.length-1;j++){const A=P[i][j],B=P[i+1][j],D=P[i+1][j+1],E=P[i][j+1],q=(p,w)=>[(p+H[u])/LU,(w+H[v])/LV];pq(A[0],B[0],D[0],E[0],m,[A[1],B[1],D[1],E[1]],null,ch,[q(U[i],V[j]),q(U[i+1],V[j]),q(U[i+1],V[j+1]),q(U[i],V[j+1])])}}
 if(o.col)colBox(x0,z0,x1,z1,y0,y1)}
function kSoft(x0,y0,z0,x1,y1,z1,r,m,o){o=o||{};r=Math.min(r,(x1-x0)/2.01,(y1-y0)/2.01,(z1-z0)/2.01);if(r>=.034)return kPlump(x0,y0,z0,x1,y1,z1,r,m,o);const X=[x0,x0+r,x1-r,x1],Y=[y0,y0+r,y1-r,y1],Z=[z0,z0+r,z1-r,z1],nx=[[-1,0,0],[1,0,0]],ny=[[0,-1,0],[0,1,0]],nz=[[0,0,-1],[0,0,1]],lo=o.b?1:0;
 const ya=lo?Y[1]:Y[0],p=(a,b,c)=>[a,b,c],F=(a,b,c,d,n)=>pq(a,b,c,d,m,[n,n,n,n]);
 F(p(X[1],Y[3],Z[2]),p(X[2],Y[3],Z[2]),p(X[2],Y[3],Z[1]),p(X[1],Y[3],Z[1]),ny[1]);if(o.b)F(p(X[1],Y[0],Z[1]),p(X[2],Y[0],Z[1]),p(X[2],Y[0],Z[2]),p(X[1],Y[0],Z[2]),ny[0]);
 for(const s of[0,1]){const zo=s?Z[3]:Z[0],zi=s?Z[2]:Z[1],xo=s?X[3]:X[0],xi=s?X[2]:X[1];
  F(p(X[1],ya,zo),p(X[2],ya,zo),p(X[2],Y[2],zo),p(X[1],Y[2],zo),nz[s]);F(p(xo,ya,Z[2]),p(xo,ya,Z[1]),p(xo,Y[2],Z[1]),p(xo,Y[2],Z[2]),nx[s]);
  for(const t of o.b?[0,1]:[1]){const yo=t?Y[3]:Y[0],yi=t?Y[2]:Y[1];pq(p(X[1],yi,zo),p(X[2],yi,zo),p(X[2],yo,zi),p(X[1],yo,zi),m,[nz[s],nz[s],ny[t],ny[t]]);pq(p(xo,yi,Z[1]),p(xo,yi,Z[2]),p(xi,yo,Z[2]),p(xi,yo,Z[1]),m,[nx[s],nx[s],ny[t],ny[t]])}
  for(const q of[0,1]){const zz=q?Z[3]:Z[0],zj=q?Z[2]:Z[1];pq(p(xo,ya,zj),p(xi,ya,zz),p(xi,Y[2],zz),p(xo,Y[2],zj),m,[nx[s],nz[q],nz[q],nx[s]]);for(const t of o.b?[0,1]:[1]){const yo=t?Y[3]:Y[0],yi=t?Y[2]:Y[1];pt(p(xo,yi,zj),p(xi,yi,zz),p(xi,yo,zj),m,[nx[s],nz[q],ny[t]],null,{w:r*2,h:r*2,mw:2,mh:2},[[0,0],[1,0],[.5,1]])}}}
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
function kStool(x,z,h,m,y){y=y||0;const f=furn();for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])kLeg([x+a*.1,y+h-.05,z+b*.1],[x+a*.17,y,z+b*.17],.014,.011,f.st);kRing(x,y+h*.36,z,.185,.008,f.st,10,3);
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
const kDisc=(x,y,z,r,m,n,dn)=>{const N=[0,dn?-1:1,0],o={w:r*2,h:r*2,mw:2,mh:2},Q=a=>[.5+Math.cos(a)*.5,.5+Math.sin(a)*.5];n=n||12;for(let i=0;i<n;i++){const a=i/n*6.28318,b=(i+1)/n*6.28318;pt([x,y,z],[x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(b)*r,y,z+Math.sin(b)*r],m,[N,N,N],null,o,[[.5,.5],Q(a),Q(b)])}};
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
function lamp(x,z,y,col){y=y||0;kPost(x,z,y,3.55,col,1);addLight(x,y+3.3,z,hx(col||'#ffd98a'),13,1.35)}
function kStreetLamp(x,z,y){kPost(x,z,y||0,4.9,null,0)}
/* a chandelier: brass hoops of candle bulbs, one under another, strung with drops */
function chandelier(x,y,z,r,col,stem){const g=MT.glow(col||'#ffe2b0',1.7),cr=mt('white','#f4efe6',.5,1,{k:.75}),st=stem===undefined?1.2:stem;kTube([[x,y,z],[x,y-st-1.35,z]],.018,MT.brass,6);kLathe(x,y-.08,z,[[0,.12],[.05,.2],[.08,.22]],MT.brass,14);
 for(let t=0;t<3;t++){const rr=r*(1-t*.29),yy=y-st-t*.46,n=Math.max(8,Math.round(rr*9)&~1);kRing(x,yy,z,rr,.022,MT.brass,24,5);kRing(x,yy-.1,z,rr*.985,.01,MT.brass,20,3);
  for(let i=0;i<4;i++){const a=i/4*6.283+t*.4;kTube([[x,yy+.34,z],[x+Math.cos(a)*rr*.55,yy+.2,z+Math.sin(a)*rr*.55],[x+Math.cos(a)*rr,yy+.02,z+Math.sin(a)*rr]],.011,MT.brass,5)}
  for(let i=0;i<n;i++){const a=(i+.5)/n*6.283,px=x+Math.cos(a)*rr,pz=z+Math.sin(a)*rr;kLathe(px,yy+.02,pz,[[0,.03],[.09,.013]],MT.brass,5);kLathe(px,yy+.11,pz,[[0,.012],[.035,.026],[.08,.018],[.13,0]],g,6);
   const b=i/n*6.283,qx=x+Math.cos(b)*rr*.99,qz=z+Math.sin(b)*rr*.99;kLathe(qx,yy-.36,qz,[[0,0],[.06,.02],[.13,.012],[.25,.004]],cr,4)}}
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
/* ---- set dressing ---- */
/* a flat shape with a thickness: pts is its outline [x,z], in order; o.sm rounds the shading round its edge */
function kExt(pts,y0,y1,side,top,o){o=o||{};const n=pts.length,cx=pts.reduce((a,p)=>a+p[0],0)/n,cz=pts.reduce((a,p)=>a+p[1],0)/n,c=o.c||[cx,cz];let A=0;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n];A+=p[0]*q[1]-q[0]*p[1]}const s=A>0?1:-1,X0=Math.min(...pts.map(p=>p[0])),X1=Math.max(...pts.map(p=>p[0])),Z0=Math.min(...pts.map(p=>p[1])),Z1=Math.max(...pts.map(p=>p[1])),TO={w:X1-X0,h:Z1-Z0,mw:2,mh:2},BO=Object.assign({},TO),tq=(u,w)=>[(u-X0)/(X1-X0),(w-Z0)/(Z1-Z0)];let PL=0;const pl=pts.map((p,i)=>{const q=pts[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),a=PL;PL+=l;return[a,a+l]}),SO=o.sm?{w:PL,h:y1-y0,mw:Math.min(n,8),mh:2}:null;
 const en=pts.map((p,i)=>{const q=pts[(i+1)%n];return nrm([(q[1]-p[1])*s,0,-(q[0]-p[0])*s])}),up=[0,1,0],dn=[0,-1,0];
 for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],a=en[i],b0=en[(i+n-1)%n],b1=en[(i+1)%n],d=(u,v)=>u[0]*v[0]+u[2]*v[2],n0=o.sm&&d(a,b0)>.6?nrm(vadd(a,b0,1)):a,n1=o.sm&&d(a,b1)>.6?nrm(vadd(a,b1,1)):a;
  pq([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],side,[n0,n1,n1,n0],null,SO,SO&&[[pl[i][0]/PL,0],[pl[i][1]/PL,0],[pl[i][1]/PL,1],[pl[i][0]/PL,1]]);const tc=[tq(c[0],c[1]),tq(p[0],p[1]),tq(q[0],q[1])];pt([c[0],y1,c[1]],[p[0],y1,p[1]],[q[0],y1,q[1]],top||side,[up,up,up],null,TO,tc);if(o.b)pt([c[0],y0,c[1]],[p[0],y0,p[1]],[q[0],y0,q[1]],side,[dn,dn,dn],null,BO,tc)}}
/* a round table on a pedestal; o.cloth dresses it to the floor in folds, o.base picks the metal */
function kRound(x,z,r,h,top,y,o){y=y||0;o=o||{};h=h||.74;const f=furn(),b=o.base||f.st;
 if(o.cloth){const m=o.cloth,n=30,F=(i,t)=>{const a=i/n*6.28318,w=r+.012+t*(.05+.045*Math.sin(a*7+x*3)+.02*Math.sin(a*11+z));return[x+Math.cos(a)*w,y+h-(h-.03)*t,z+Math.sin(a)*w]},N=i=>{const a=i/n*6.28318,d=-.75*Math.cos(a*7+x*3);return nrm([Math.cos(a)-Math.sin(a)*-d*.5,.08,Math.sin(a)+Math.cos(a)*-d*.5])},R=i=>{const a=i/n*6.28318;return nrm([Math.cos(a),.5,Math.sin(a)])};
  for(let i=0;i<n;i++)pq(F(i,1),F(i+1,1),F(i+1,0),F(i,0),m,[N(i),N(i+1),R(i+1),R(i)]);kDisc(x,y+h,z,r+.012,m,n)}
 else{kLathe(x,y+h-.04,z,[[0,r*.9],[.012,r],[.034,r],[.04,r-.008],[.04,0]],top,r>.5?28:22);kLathe(x,y,z,[[0,r*.62],[.012,r*.65],[.03,r*.5],[.055,.06],[.1,.034],[h*.72,.03],[h-.1,.05],[h-.04,r*.4]],b,14)}
 colBox(x-r*.8,z-r*.8,x+r*.8,z+r*.8,y,y+h)}
/* a slim banqueting chair that can face any way: a is the way its back leans out */
function kGilt(x,z,a,m,y,fr){y=y||0;const f=fr||MT.brass,c=Math.cos(a),s=Math.sin(a),P=(u,v,h)=>[x-s*u+c*v,y+h,z+c*u+s*v];
 for(const u of[-1,1]){kTube([P(u*.17,-.17,.45),P(u*.185,-.19,0)],[.013,.009],f,5);kTube([P(u*.19,.23,0),P(u*.17,.17,.46),P(u*.165,.21,.9)],[.009,.013,.011],f,5)}kTube([P(-.165,.21,.89),P(-.08,.222,.935),P(.08,.222,.935),P(.165,.21,.89)],.011,f,5);
 for(const u of[-.075,0,.075])kTube([P(u,.18,.5),P(u,.215,.91)],.006,f,4);kLathe(x,y+.44,z,[[0,.17],[.012,.2],[.045,.205],[.065,.185],[.075,.1],[.075,0]],m,14)}
/* flowers in a vase: a loose dome of blooms and leaves */
function kVase(x,y,z,s,m,fl){s=s||1;kLathe(x,y,z,[[0,.045*s],[.01*s,.052*s],[.09*s,.085*s],[.17*s,.06*s],[.24*s,.045*s],[.28*s,.062*s],[.28*s,.045*s],[.2*s,.03*s]],m||MT.gloss('#e9e3da'),14);
 kClump(x,y+.42*s,z,.17*s,.13*s,8,MT.leaves,.24*s,3);kClump(x,y+.5*s,z,.2*s,.15*s,11,fl||MT.bloom,.26*s,9)}
/* a framed picture with a mount and a little brass lamp over it */
function kPicture(o,face,s,c,w,y,h,m,fr,lamp){const f=fr||mt('white','#a8854a',.5,0,{r:.42,m:.65}),B=(a,b,p,q,d0,d1,mm)=>kWall(o,face,s,a,b,p,q,d0,d1,mm),t=.07;B(c-w/2-t,c+w/2+t,y-t,y,0,.05,f);B(c-w/2-t,c+w/2+t,y+h,y+h+t,0,.05,f);B(c-w/2-t,c-w/2,y,y+h,0,.05,f);B(c+w/2,c+w/2+t,y,y+h,0,.05,f);
 kOnWall(o,face+s*.012,s,c,w,y,h,m);if(lamp!==false){const P=(a,d,yy)=>o==='h'?[a,yy,face+s*d]:[face+s*d,yy,a];kTube([P(c,.0,y+h+t),P(c,.1,y+h+t+.09),P(c,.19,y+h+t+.05)],.009,MT.brass,5);kTube([P(c-w*.24,.19,y+h+t+.05),P(c+w*.24,.19,y+h+t+.05)],.022,MT.brass,7);kTube([P(c-w*.23,.185,y+h+t+.034),P(c+w*.23,.185,y+h+t+.034)],.013,MT.glow('#ffe2b0',1.6),4)}}
/* a wall light: a brass back plate, an arm, an opal shade; rng lights the wall as well */
function kSconce(o,face,s,a,y,col,rng,int){const P=(d,yy)=>o==='h'?[a,yy,face+s*d]:[face+s*d,yy,a],e=P(.15,y);kWall(o,face,s,a-.05,a+.05,y-.18,y+.16,0,.022,MT.brass);kTube([P(.02,y-.08),P(.1,y-.12),P(.15,y-.05)],.011,MT.brass,5);kLathe(e[0],e[1]-.05,e[2],[[0,.03],[.02,.055],[.04,.058]],MT.brass,10);kLathe(e[0],e[1]-.01,e[2],[[0,.052],[.1,.072],[.26,.078],[.27,.05]],MT.glow(col||'#ffe2b0',1.35),12);kDisc(e[0],e[1]+.258,e[2],.05,MT.glow(col||'#ffe2b0',1.7),10);
 if(rng){const q=P(.34,y+.15);addLight(q[0],q[1],q[2],hx(col||'#ffe2b0'),rng,int||.35)}}
/* a string of bulbs on a wire from p0 to p1 */
function kFestoon(p0,p1,n,sag,col,sz){const Q=t=>[p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t-Math.sin(t*Math.PI)*sag,p0[2]+(p1[2]-p0[2])*t],w=[],k=sz||1,g=MT.glow(col||'#ffd98a',1.45),b=furn().k;for(let i=0;i<=8;i++)w.push(Q(i/8));kTube(w,.007,b,3);
 for(let i=1;i<n;i++){const p=Q(i/n);kLathe(p[0],p[1]-.05*k,p[2],[[0,.015*k],[.05*k,.013*k]],b,5);kLathe(p[0],p[1]-.135*k,p[2],[[0,0],[.018*k,.028*k],[.045*k,.034*k],[.085*k,.014*k]],g,7)}}
/* a row of real bottles standing on a shelf along a wall, no two neighbours alike */
function kBottles(o,face,s,a0,a1,y,d,seed){G.arc=o==='h'?[s>0?0:3.14159,3.14159]:[s>0?-1.5708:1.5708,3.14159];const C=['#7a3a14','#2a5a34','#c9b48a','#b8642a','#8a1e2a','#d8e4e0','#2a4a6a','#e0b45a','#4a2a14','#a8c4a0'],L=['#f4ecd8','#1c1a20','#c9a46a','#8a2030'];let a=a0+.05,i=0;while(a<a1-.05){const h=hsh(a*13.1,seed||y),g=hsh(a*7.7,(seed||y)+3),r=.03+.016*g,H=.24+.12*h,p=o==='h'?[a,face+s*(d+.05*(i%2))]:[face+s*(d+.05*(i%2)),a],m=mt('white',C[Math.floor(h*97)%C.length],.5,0,{r:.1});
  kLathe(p[0],y,p[1],h>.7?[[0,r],[H*.62,r*1.05],[H*.72,r*.4],[H*.9,r*.36],[H,r*.5]]:g>.75?[[0,r*.8],[H*.2,r*1.35],[H*.42,r*1.3],[H*.6,r*.4],[H*.8,r*.4],[H*.96,r*.7]]:[[0,r],[H*.5,r],[H*.74,r*.34],[H,r*.3]],m,8);kLathe(p[0],y+H*.14,p[1],[[0,r*1.03],[H*.26,r*1.03]],MT.plain(L[Math.floor(g*89)%L.length]),6);a+=r*2+.03+.05*(h>.9);i++}G.arc=null}
/* two posts and a rope */
function kRope(pts,y,col){y=y||0;for(const p of pts){kLathe(p[0],y,p[1],[[0,.15],[.012,.16],[.03,.13],[.05,.03],[.86,.02],[.88,.036],[.92,.036],[.95,.02],[.97,0]],MT.brass,12);colBox(p[0]-.08,p[1]-.08,p[0]+.08,p[1]+.08,y,y+.95)}
 for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],w=[];for(let k=0;k<=7;k++){const t=k/7;w.push([a[0]+(b[0]-a[0])*t,y+.84-Math.sin(t*Math.PI)*.2,a[1]+(b[1]-a[1])*t])}kTube(w,.019,MT.fabric(col||'#7a1e30'),6)}}
/* a parasol: a pole on a slab, eight cloth panels */
function kParasol(x,z,y,r,col,col2){const m=MT.fabric(col||'#e8e0d0'),m2=col2?MT.fabric(col2):m,n=8,h=y+2.35,w=furn();kLathe(x,y,z,[[0,.3],[.06,.29],[.07,.05],[.3,.045]],MT.concrete,14);kTube([[x,y,z],[x,h+.62,z]],.024,w.o,8);kLathe(x,h+.56,z,[[0,.04],[.05,.03],[.1,0]],w.o,8);
 for(let i=0;i<n;i++){const a=i/n*6.28318,b=(i+1)/n*6.28318,P=(t,q)=>[x+Math.cos(q)*r*t,h+.55*(1-t*t*.35-t*.65),z+Math.sin(q)*r*t],q=(a+b)/2,u=nrm([Math.cos(q)*.42,1,Math.sin(q)*.42]),v=u.map(k=>-k),mm=i%2?m:m2;
  for(const[t0,t1]of[[.02,.5],[.5,1]]){pq(P(t0,a),P(t0,b),P(t1,b),P(t1,a),mm,[u,u,u,u]);pq(P(t0,a),P(t0,b),P(t1,b),P(t1,a),mm,[v,v,v,v])}const n2=nrm([Math.cos(q),0,Math.sin(q)]),e=P(1,a),f=P(1,b),dn=p=>[p[0],p[1]-.17,p[2]];pq(dn(e),dn(f),f,e,mm,[n2,n2,n2,n2]);pq(dn(e),dn(f),f,e,mm,[n2,n2,n2,n2].map(k=>k.map(w=>-w)));kTube([[x+Math.cos(a)*r*.04,h+.1,z+Math.sin(a)*r*.04],vadd(P(1,a),[0,-1,0],.02)],.008,w.o,4)}colBox(x-.1,z-.1,x+.1,z+.1,y,y+2)}
/* a patio heater */
function kHeater(x,z,y){const m=mt('white','#8a8e98',.5,0,{r:.3,m:.85});kLathe(x,y,z,[[0,.24],[.03,.25],[.52,.2],[.58,.06],[.62,.03],[1.86,.03],[1.9,.1],[1.96,.12]],m,14);kLathe(x,y+1.96,z,[[0,.1],[.26,.1]],MT.glow('#ff8a4a',1.6),12);kLathe(x,y+2.2,z,[[0,.44],[.02,.45],[.1,.22],[.17,.04],[.18,0]],m,18);colBox(x-.22,z-.22,x+.22,z+.22,y,y+2)}
/* flames over a bed of stones in a stone table */
function kFireTable(x,z,w,d,y,m){const c=m||MT.lime;kSoft(x-w/2,y,z-d/2,x+w/2,y+.4,z+d/2,.03,c,{col:1});kSoft(x-w/2-.06,y+.36,z-d/2-.06,x+w/2+.06,y+.44,z+d/2+.06,.015,MT.mdark,{b:1});const a=w*.36,b=d*.24;floorQ(x-a,z-b,x+a,z+b,y+.442,MT.plain('#120e12'));
 for(let i=0;i<26;i++){const px=x+(hsh(i,x)-.5)*a*1.85,pz=z+(hsh(i+40,z)-.5)*b*1.75,r=.03+.03*hsh(i,3);kLathe(px,y+.44,pz,[[0,r],[r*.7,r*.9],[r*1.2,0]],MT.plain(i%3?'#3a3438':'#5a4a48'),6)}for(let i=0;i<9;i++){const px=x+(i/8-.5)*a*1.7,h=.13+.14*hsh(i,x+z);kLathe(px,y+.46,z+(hsh(i,7)-.5)*b,[[0,.012],[h*.3,.034],[h*.65,.02],[h,0]],MT.glow(i%2?'#ffb060':'#ff8038',1.7),6,[.02*(i%3-1),.02])}}
/* a grand piano, lid up, and its stool; the keyboard faces +z */
function kPiano(x,z,y){const b=mt('white','#0c0b10',.5,0,{r:.1}),br=MT.brass,P=[[-.75,.62],[.75,.62],[.75,-.1],[.7,-.42],[.52,-.72],[.3,-.88],[.12,-1.06],[-.02,-1.32],[-.2,-1.5],[-.45,-1.56],[-.66,-1.46],[-.75,-1.24]].map(p=>[x+p[0],z+p[1]]);
 kExt(P,y+.68,y+1.0,b,mt('white','#a87a3a',.5,0,{r:.3}),{sm:1,b:1,c:[x-.2,z-.3]});for(const[a,c]of[[-.62,.42],[.62,.42],[-.42,-1.24]]){kLathe(x+a,y+.03,z+c,[[0,.035],[.06,.05],[.1,.045],[.5,.075],[.65,.09]],b,10);kLathe(x+a,y,z+c,[[0,.03],[.05,.035]],br,8)}
 // the lid on its prop, hinged along the straight side
 const L=p=>{const u=p[0]-(x-.75);return[x-.75+u*.72,y+1.01+u*.69,p[1]]},n=nrm([-.69,.72,0]),up=n,dn=n.map(v=>-v),c=L([x-.2,z-.3]);for(let i=0;i<P.length;i++){const a=L(P[i]),q=L(P[(i+1)%P.length]);pt(c,a,q,b,[up,up,up]);pt(c,a,q,b,[dn,dn,dn])}kTube([[x+.55,y+1,z-.1],L([x+.42,z-.1])],.01,br,5);
 // strings and frame inside, music desk, keys
 for(let i=0;i<9;i++)box(x-.62+i*.13,y+1.001,z-.95+i*.05,x-.615+i*.13,y+1.006,z+.2,br,{col:false});box(x-.75,y+.68,z+.62,x+.75,y+.76,z+.8,b,{col:false,b:1});for(const s of[-1,1])box(x+s*.7-.05,y+.76,z+.42,x+s*.7+.05,y+.92,z+.8,b,{col:false});
 box(x-.64,y+.76,z+.6,x+.64,y+.785,z+.79,MT.gloss('#f6f2e8'),{col:false});for(let i=0;i<36;i++){const k=i%7;if(k===2||k===6)continue;box(x-.612+i*.0352,y+.785,z+.6,x-.594+i*.0352,y+.8,z+.71,MT.gloss('#0c0b10'),{col:false,nt:1})}kBeam([x-.3,y+1.0,z+.3],[x-.3,y+1.24,z+.22],.6,.012,b,[1,0,0]);
 for(const s of[-1,1])for(const t of[-1,1])kLeg([x+s*.3,y+.42,z+1.2+t*.12],[x+s*.32,y,z+1.2+t*.14],.022,.015,b);kSoft(x-.38,y+.42,z+1.02,x+.38,y+.52,z+1.38,.035,MT.fabric('#2a1a20'),{b:1});colBox(x-.75,z-1.5,x+.75,z+.8,y,y+1.05);colBox(x-.38,z+1.02,x+.38,z+1.38,y,y+.5)}
/* a rug with a little thickness and a bound edge */
function kRug(x0,z0,x1,z1,y,m,edge,tu,tv){const e=MT.fabric(edge||'#2a1a24');box(x0,y,z0,x1,y+.012,z1,e,{col:false,sharp:1});quad([x0+.05,y+.0135,z1-.05],[x1-.05,y+.0135,z1-.05],[x1-.05,y+.0135,z0+.05],[x0+.05,y+.0135,z0+.05],m,tu||1,tv||1)}
/* a glass case on a counter with something good on each shelf */
function kPastryCase(x0,z0,x1,z1,y,h,f){const g=MT.glass,br=MT.brass;box(x0,y,z0,x1,y+h,z1,g,{col:false});for(const x of[x0,x1])for(const z of[z0,z1])box(x-.012,y,z-.012,x+.012,y+h,z+.012,br,{col:false});for(const z of[z0,z1])box(x0,y+h-.01,z-.012,x1,y+h+.014,z+.012,br,{col:false});
 for(const[k,yy]of[[0,y+.02],[1,y+h*.52]]){box(x0+.03,yy,z0+.03,x1-.03,yy+.014,z1-.03,k?g:MT.marble,{col:false});let x=x0+.14,i=0;while(x<x1-.1){for(const z of z1-z0>.45?[z0+(z1-z0)*.3,z0+(z1-z0)*.7]:[(z0+z1)/2])kPastry(x,yy+.014,z,Math.floor(hsh(Math.floor(i/4)+k*9,x0)*5),i);x+=.21;i++}}
 const w=[x0+.02,x1-.02];box(w[0],y+h-.04,z0+.02,w[1],y+h-.02,z0+.05,MT.glow('#ffe2b0',1.6),{col:false})}
/* one pastry: croissant, bun, muffin, slice of cake, tart */
function kPastry(x,y,z,k,i){const c=MT.plain(['#c98236','#b86a2a','#5a3420','#f2dcc0','#d89a4a'][k]);
 if(k===0){const p=[];for(let j=0;j<=4;j++){const a=-1.2+j*.6;p.push([x+Math.sin(a)*.06,y+.025,z+Math.cos(a)*.045-.02])}kTube(p,[.008,.022,.031,.022,.008],c,5)}
 else if(k===1){kLathe(x,y,z,[[0,.045],[.02,.056],[.045,.045],[.058,0]],c,9);kDisc(x,y+.059,z,.012,MT.plain('#f8ecd8'),6)}
 else if(k===2){kLathe(x,y,z,[[0,.028],[.045,.038]],MT.plain('#e8d0b0'),9);kLathe(x,y+.045,z,[[0,.045],[.022,.04],[.042,0]],c,9)}
 else if(k===3){box(x-.05,y,z-.03,x+.05,y+.06,z+.03,c,{col:false});box(x-.05,y+.024,z-.031,x+.05,y+.034,z+.031,MT.plain('#b83a4a'),{col:false});kLathe(x,y+.06,z,[[0,.012],[.018,0]],MT.plain('#c81e38'),6)}
 else{kLathe(x,y,z,[[0,.04],[.025,.052],[.026,.044]],c,10);kDisc(x,y+.023,z,.044,MT.gloss(i%2?'#b8263a':'#f0c040'),10)}}
/* an espresso machine */
function kEspresso(x,z,y,f){const c=MT.chrome,k=furn().k,s=f==='s'?1:-1;kSoft(x-.42,y+.06,z-.26,x+.42,y+.14,z+.26,.02,c,{b:1});kSoft(x-.42,y+.36,z-.26,x+.42,y+.56,z+.26,.05,c,{b:1});box(x-.4,y+.14,z-s*.05-.18,x+.4,y+.37,z-s*.05+.02,k,{col:false});for(const a of[-.36,.36])for(const b of[-.2,.2])kLathe(x+a,y,z+b,[[0,.02],[.06,.025]],k,7);
 for(const a of[-.2,.2]){kLathe(x+a,y+.3,z+s*.14,[[0,.045],[.06,.05]],c,10);kTube([[x+a,y+.31,z+s*.18],[x+a,y+.29,z+s*.36]],.014,k,5);kLathe(x+a,y+.145,z+s*.14,[[0,.022],[.05,.034],[.05,.028]],MT.gloss('#f4efe6'),8)}kTube([[x+.36,y+.4,z+s*.27],[x+.38,y+.3,z+s*.3],[x+.36,y+.16,z+s*.29]],.007,c,5);for(let i=0;i<5;i++)for(let j=0;j<2;j++)kLathe(x-.3+i*.13,y+.56,z-.1+j*.14,[[0,.022],[.05,.034],[.05,.03]],MT.gloss('#f4efe6'),7);for(const a of[-.1,.0,.1])kDiscZ(x+a,y+.46,z+s*.262,.022,.012,k,10)}
/* a bellhop's cart with two cases on it */
function kBell(x,z,y){const b=MT.brass;for(const a of[-.42,.42])for(const c of[-.26,.26])kLathe(x+a,y,z+c,[[0,.03],[.05,.06],[.1,.05],[.14,.015]],furn().k,8);kSoft(x-.55,y+.14,z-.34,x+.55,y+.2,z+.34,.02,MT.fabric('#7a1e30'),{b:1});for(const c of[-.3,.3])kTube([[x-.5,y+.2,z+c],[x-.5,y+1.35,z+c],[x-.36,y+1.68,z+c],[x,y+1.8,z+c],[x+.36,y+1.68,z+c],[x+.5,y+1.35,z+c],[x+.5,y+.2,z+c]],.02,b,8);kTube([[x,y+1.8,z-.3],[x,y+1.8,z+.3]],.018,b,8);
 kSuitcase(x-.18,y+.2,z,'#2f4a5a',.62,.46);kSuitcase(x+.26,y+.2,z,'#8a5a34',.5,.34);colBox(x-.55,z-.34,x+.55,z+.34,y,y+1.7)}
function kSuitcase(x,y,z,col,h,w){const m=MT.plain(col);kSoft(x-.11,y,z-w/2,x+.11,y+h,z+w/2,.03,m,{b:1});for(const s of[-1,1])box(x-.113,y+.02,z+s*w*.28-.012,x+.113,y+h+.004,z+s*w*.28+.012,furn().k,{col:false});kTube([[x,y+h,z-.07],[x,y+h+.035,z-.05],[x,y+h+.035,z+.05],[x,y+h,z+.07]],.009,furn().k,5)}
// an upholstered bench on turned legs
function kBench(x,z,l,y,col,along){y=y||0;const A=along==='z',w=.52,hx0=A?w/2:l/2,hz0=A?l/2:w/2;kSoft(x-hx0,y+.34,z-hz0,x+hx0,y+.48,z+hz0,.05,MT.fabric(col),{b:1});box(x-hx0+.03,y+.27,z-hz0+.03,x+hx0-.03,y+.34,z+hz0-.03,furn().w,{col:false,b:1});for(const a of[-1,1])for(const c of[-1,1])kLathe(x+a*(hx0-.08),y,z+c*(hz0-.08),[[0,.014],[.06,.02],[.2,.03],[.25,.02],[.27,.034]],furn().w,8);colBox(x-hx0,z-hz0,x+hx0,z+hz0,y,y+.48)}
// a bar stool: a round base, a stem, a foot ring, a deep round seat with a low back (a = the way it leans out)
function kBarStool(x,z,h,m,y,a){y=y||0;a=a===undefined?1.5708:a;const b=MT.brass;kLathe(x,y,z,[[0,.21],[.012,.22],[.03,.17],[.05,.04],[h-.1,.026],[h-.07,.12]],b,14);kRing(x,y+h*.38,z,.17,.011,b,10,4);for(const c of[-1,1])kTube([[x,y+h*.38,z],[x+Math.cos(a)*.17*c,y+h*.38,z+Math.sin(a)*.17*c]],.009,b,4);kLathe(x,y+h-.08,z,[[0,.15],[.012,.2],[.05,.215],[.08,.19],[.09,.1],[.09,0]],m,16);
 const n=5;for(let i=0;i<n;i++){const t0=a-1.15+i/n*2.3,t1=a-1.15+(i+1)/n*2.3,P=(t,r,yy)=>[x+Math.cos(t)*r,y+yy,z+Math.sin(t)*r],N=(t,s)=>[Math.cos(t)*s,.1,Math.sin(t)*s],u=[0,1,0];pq(P(t0,.215,h-.05),P(t1,.215,h-.05),P(t1,.24,h+.24),P(t0,.24,h+.24),m,[N(t0,1),N(t1,1),N(t1,1),N(t0,1)]);pq(P(t0,.175,h-.02),P(t1,.175,h-.02),P(t1,.195,h+.24),P(t0,.195,h+.24),m,[N(t0,-1),N(t1,-1),N(t1,-1),N(t0,-1)]);pq(P(t0,.195,h+.24),P(t1,.195,h+.24),P(t1,.24,h+.24),P(t0,.24,h+.24),m,[u,u,u,u])}colBox(x-.2,z-.2,x+.2,z+.2,y,y+h)}
// beer taps on a brass T
function kTaps(x,y,z){const b=MT.brass;for(const a of[-.36,.36])kLathe(x+a,y,z,[[0,.05],[.02,.05],[.04,.028],[.34,.028]],b,10);kTube([[x-.46,y+.36,z],[x+.46,y+.36,z]],.036,b,10);for(let i=0;i<4;i++){const a=x-.33+i*.22;kTube([[a,y+.36,z],[a,y+.35,z-.1],[a,y+.27,z-.12]],.012,b,5);kLathe(a,y+.39,z,[[0,.012],[.05,.012],[.07,.024],[.17,.02],[.19,0]],MT.gloss(['#8a1e2a','#1e4a3a','#c9a46a','#1c1a20'][i]),8)}}
// a glass with something in it: 0 a tumbler, 1 wine, 2 a coupe
function kGlass(x,y,z,k){const g=Object.assign({},MT.glass),d=MT.gloss(['#b8641e','#7a1428','#e0a848'][k]);if(k===0){kLathe(x,y,z,[[0,.033],[.09,.04]],g,10);kDisc(x,y+.052,z,.035,d,10)}else if(k===1){kLathe(x,y,z,[[0,.034],[.01,.005],[.09,.005],[.12,.034],[.15,.042],[.21,.032]],g,10);kDisc(x,y+.155,z,.039,d,10)}else{kLathe(x,y,z,[[0,.034],[.01,.005],[.1,.005],[.12,.04],[.15,.055]],g,10);kDisc(x,y+.14,z,.047,d,10)}}
// a place laid for dinner: x,z is the plate; a turns it (0: the diner sits on the +z side)
function kPlace(x,y,z,a){const c=Math.cos(a||0),s=Math.sin(a||0),w=MT.gloss('#f7f3ea'),st=MT.chrome,P=(u,v)=>[x+u*c+v*s,z-u*s+v*c];kLathe(x,y,z,[[0,.09],[.016,.135],[.012,.095],[.011,0]],w,12);kLathe(x,y+.012,z,[[0,.055],[.013,.09],[.01,0]],MT.gloss('#e8dcc8'),10);
 for(const[u,l]of[[-.17,.19],[.17,.2]]){const p=P(u,-l/2),q=P(u,l/2),n=[0,1,0],r=P(u+.012,-l/2),t=P(u+.012,l/2);pq([p[0],y+.004,p[1]],[q[0],y+.004,q[1]],[t[0],y+.004,t[1]],[r[0],y+.004,r[1]],st,[n,n,n,n])}const n=P(0,0);kLathe(n[0],y+.024,n[1],[[0,.035],[.03,.03],[.1,.005],[.11,0]],MT.fabric('#5a1e2c'),6);const g=P(.2,-.17);kGlass(g[0],y,g[1],1)}
function kSetting(x,z,r,y,n){for(let i=0;i<n;i++){const a=i/n*6.28318;kPlace(x+Math.sin(a)*(r-.2),y,z+Math.cos(a)*(r-.2),a)}}
// a candle: 1 in a glass, 2 tall in a brass stick
function kCandle(x,y,z,k){const g=MT.glow('#ffd08a',1.9);if(k===2){kLathe(x,y,z,[[0,.05],[.01,.055],[.02,.02],[.1,.014],[.12,.026],[.14,.014]],MT.brass,10);kLathe(x,y+.14,z,[[0,.011],[.2,.01],[.2,0]],MT.plain('#f6efdc'),7);kLathe(x,y+.345,z,[[0,0],[.012,.009],[.045,0]],g,5)}else{kLathe(x,y,z,[[0,.03],[.07,.038],[.075,.036]],MT.glow('#ffb870',.85),10);kLathe(x,y+.07,z,[[0,0],[.012,.009],[.045,0]],g,5)}}
// a silver dome over a plate
function kCloche(x,y,z){kLathe(x,y,z,[[0,.15],[.01,.16],[.012,.13],[.06,.125],[.11,.09],[.135,.04],[.14,.01],[.155,.018],[.17,0]],MT.chrome,18)}
/* a living wall: a dark frame full of leaves and trailing fern. o/face/s as for kWall */
function kLiving(o,face,s,a0,a1,y0,y1,sd){sd=sd||a0;kWall(o,face,s,a0,a1,y0,y1,0,.05,MT.plain('#1c2a1e'));const nx=Math.round((a1-a0)/.5),ny=Math.round((y1-y0)/.5),n=o==='h'?[0,.25,s]:[s,.25,0];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=a0+(i+.5+(hsh(i,j+sd)-.5)*.5)/nx*(a1-a0),y=y0+(j+.5+(hsh(j,i+sd)-.5)*.5)/ny*(y1-y0),k=hsh(i+sd,j*7),d=.1+.1*hsh(j+3,i),p=o==='h'?[a,y,face+s*d]:[face+s*d,y,a],m=k<.5?MT.leaves:k<.62?MT.bloom:MT.leaves,c=o==='h'?[a,y-.1,face-s*.3]:[face-s*.3,y-.1,a];
  if(k<.72)for(let q=0;q<2;q++)kLeafCard(vadd(p,n,q*.06),[n[0]+(hsh(i,q+j)-.5)*.7,.2+(hsh(j,q)-.5)*.5,n[2]+(hsh(i+j,q)-.5)*.7],.68,.68,hsh(i*3+q,j)*6.28,m,c);else for(let q=0;q<5;q++){const b=(o==='h'?(s>0?1.57:-1.57):(s>0?0:3.14))+(q-2)*.55;kFrond(p,b,.42+.2*hsh(q,i+j),.35,1.4,.2,k<.86?MT.frond:MT.leafB,3)}}}
/* a wall of books in a walnut case: cupboards below, five shelves above, a cornice on top */
function kBookWall(o,face,s,a0,a1,y0,y1){const w=furn().w,n=Math.max(1,Math.round((a1-a0)/1.5)),W=(a1-a0)/n;kWall(o,face,s,a0,a1,y0,y0+.8,0,.62,w,1);kWall(o,face,s,a0-.03,a1+.03,y0+.8,y0+.85,0,.66,w);for(let i=0;i<n;i++){const a=a0+i*W;for(const k of[0,1])kWall(o,face,s,a+.05+k*W/2,a+W/2-.03+k*W/2,y0+.12,y0+.74,.62,.64,w);const p=o==='h'?[a+W/2,y0+.45,face+s*.65]:[face+s*.65,y0+.45,a+W/2];kLathe(p[0]-(o==='h'?.05:0),p[1],p[2]-(o==='h'?0:.05),[[0,.012],[.02,.014],[.024,0]],MT.brass,6)}
 for(let i=0;i<n;i++)kBooks(o,face,s,a0+i*W,a0+(i+1)*W,y0+.85,y1-.24,.34,Math.round((y1-y0-1.1)/.46));kWall(o,face,s,a0-.04,a1+.04,y1-.24,y1-.14,0,.4,w);kWall(o,face,s,a0-.1,a1+.1,y1-.14,y1,0,.48,w)}
// a library ladder leaning on its rail
function kLadder(o,face,s,a,y,h){const w=furn().o,P=(q,d,yy)=>o==='h'?[q,yy,face+s*d]:[face+s*d,yy,q];for(const k of[-.23,.23])kTube([P(a+k,.95,y),P(a+k,.06,y+h)],.022,w,6);for(let i=1;i<11;i++){const t=i/11;kTube([P(a-.23,.95-.89*t,y+h*t),P(a+.23,.95-.89*t,y+h*t)],.016,w,5)}kTube([P(a-2.4,.03,y+h-.05),P(a+2.4,.03,y+h-.05)],.016,MT.brass,6)}
// a stone fireplace with a fire in it; it stands on the line z=cz and faces dir (+1 south, -1 north)
function kHearth(cx,cz,y,dir,m){const F=(a,b,p,q,d0,d1,mm)=>kWall('h',cz,dir,cx+a,cx+b,y+p,y+q,d0,d1,mm),k=MT.plain('#120e0e');F(-1.7,1.7,0,.06,0,1.5,MT.mdark);for(const s of[-1,1]){F(s>0?.95:-1.5,s>0?1.5:-.95,.06,1.3,0,.5,m);F(s>0?1.02:-1.43,s>0?1.43:-1.02,.18,1.16,.5,.54,m)}F(-1.5,1.5,1.3,1.62,0,.54,m);F(-.6,.6,1.36,1.56,.54,.57,m);F(-1.72,1.72,1.62,1.7,0,.7,m);F(-1.66,1.66,1.57,1.62,0,.64,m);
 F(-.95,.95,.06,1.3,0,.06,k);const zf=cz+dir*.3;kTube([[cx-.6,y+.2,zf],[cx+.6,y+.2,zf]],.02,k,5);for(const a of[-.5,0,.5])kTube([[cx+a,y+.06,zf+dir*.12],[cx+a,y+.3,zf+dir*.14]],.012,k,4);for(let i=0;i<5;i++)kTube([[cx-.45+hsh(i,1)*.15,y+.24+(i>2?.12:0),zf-dir*.08+dir*(i%3)*.09],[cx+.42-hsh(i,2)*.15,y+.26+(i>2?.12:0),zf-dir*.1+dir*(i%3)*.1]],.05,mt('bark',0,1,0,{r:.95}),7);
 for(let i=0;i<11;i++){const h=.2+.32*hsh(i,cx);kLathe(cx-.42+i*.084,y+.3,zf+(hsh(i,5)-.5)*.16,[[0,.015],[h*.3,.05],[h*.6,.03],[h,0]],MT.glow(i%3?'#ff9a40':'#ffc870',1.9),6,[.03*(i%3-1),0])}for(const s of[-1,1])kCandle(cx+s*1.3,y+1.7,cz+dir*.35,2);kVase(cx-.8,y+1.7,cz+dir*.35,.7,MT.gloss('#24443e'));kLathe(cx+.5,y+1.7,cz+dir*.33,[[0,.1],[.03,.1],[.04,.07],[.24,.09],[.3,.06],[.34,0]],furn().w,14);kDiscZ(cx+.5,y+1.87,cz+dir*.42,.055,.012,MT.gloss('#f6f0e0'),14);colBox(cx-1.5,Math.min(cz,cz+dir*.6),cx+1.5,Math.max(cz,cz+dir*.6),y,y+1.7)}
// a green-shaded reading lamp
function kBanker(x,y,z){const b=MT.brass;kLathe(x,y,z,[[0,.09],[.015,.095],[.03,.06],[.05,.014],[.32,.012]],b,12);kTube([[x-.15,y+.33,z],[x+.15,y+.33,z]],.006,b,4);const g=mt('white','#1e7a52',.5,1,{k:.9});const n=6;for(let i=0;i<n;i++){const a=i/n*3.1416,c=(i+1)/n*3.1416,P=(t,q)=>[x+q,y+.31+Math.sin(t)*.075,z+Math.cos(t)*.085],N=t=>[0,Math.sin(t),Math.cos(t)];pq(P(a,-.16),P(a,.16),P(c,.16),P(c,-.16),g,[N(a),N(a),N(c),N(c)])}kTube([[x-.13,y+.325,z],[x+.13,y+.325,z]],.014,MT.glow('#fff0c8',1.8),5);addLight(x,y+.3,z,[1,.92,.72],2.6,.6)}
// a big globe in a cradle
function kGlobeStand(x,z,y){const w=furn().w,b=MT.brass,sea=mt('white','#3f7186',.5,0,{r:.3}),land=mt('white','#b89a5a',.5,0,{r:.4});for(let i=0;i<3;i++){const a=i*2.094;kTube([[x+Math.cos(a)*.42,y,z+Math.sin(a)*.42],[x+Math.cos(a)*.3,y+.3,z+Math.sin(a)*.3],[x+Math.cos(a)*.47,y+.72,z+Math.sin(a)*.47]],[.03,.022,.026],w,7)}kRing(x,y+.74,z,.48,.028,w,28,6);const S=[];for(let i=0;i<=12;i++){const t=i/12*3.1416;S.push([.42-Math.cos(t)*.42,Math.sin(t)*.42])}kLathe(x,y+.34,z,S,sea,22);
 for(let i=0;i<46;i++){const u=hsh(i,2),v=hsh(i,9),c=Math.floor(u*6),a=c*1.05+(hsh(i,4)-.5)*.75,t=.75+hsh(c,3)*.9+(v-.5)*.65,d=[Math.sin(t)*Math.cos(a),Math.cos(t),Math.sin(t)*Math.sin(a)],p=[x+d[0]*.4205,y+.76+d[1]*.4205,z+d[2]*.4205],e=nrm(vcross(d,[.2,1,.3])),f=vcross(d,e),r=.035+.03*hsh(i,7),P=[];for(let k=0;k<6;k++){const q=k*1.0472,rr=r*(.8+.4*hsh(i,k));P.push(nrm([0,1,2].map(j=>p[j]+e[j]*Math.cos(q)*rr+f[j]*Math.sin(q)*rr-[x,y+.76,z][j])).map((n,j)=>[x,y+.76,z][j]+n*.4215))}for(let k=0;k<6;k++)pt([0,1,2].map(j=>[x,y+.76,z][j]+d[j]*.4215),P[k],P[(k+1)%6],land,[d,d,d])}
 const M=[];for(let i=0;i<=14;i++){const t=i/14*6.283;M.push([x+Math.sin(t)*.45*.4,y+.76+Math.cos(t)*.45,z+Math.sin(t)*.45*.92])}kTube(M,.012,b,4);colBox(x-.45,z-.45,x+.45,z+.45,y,y+1.1)}
// folded and rolled towels on open shelves against a wall
function kTowels(o,face,s,a0,a1,y){const w=mt('oak',0,.6,0,{r:.45}),C=['#f4f1ea','#dfe8e8','#f4f1ea','#7fb0b8'];for(const a of[a0,a1-.05])kWall(o,face,s,a,a+.05,y,y+1.75,0,.5,w);for(let r=0;r<4;r++){kWall(o,face,s,a0,a1,y+.1+r*.54,y+.14+r*.54,0,.5,w);if(r===3)break;const n=Math.floor((a1-a0-.2)/.42);for(let i=0;i<n;i++){const a=a0+.28+i*.42,m=MT.fabric(C[(i+r)%4]);if(r===1)for(let k=0;k<3;k++){const q=a-.09+(k===2?.09:k*.18),yy=y+.14+r*.54+.085+(k===2?.15:0),A=d=>o==='h'?[q,yy,face+s*d]:[face+s*d,yy,q];{const e=A(.46);if(o==='h'){const n=[0,0,s];for(let i=0;i<8;i++){const t=i/8*6.2832,u=(i+1)/8*6.2832;pt(e,[e[0]+Math.cos(t)*.085,e[1]+Math.sin(t)*.085,e[2]],[e[0]+Math.cos(u)*.085,e[1]+Math.sin(u)*.085,e[2]],m,[n,n,n]);if(i<4)pq([e[0]+Math.cos(t)*.085,e[1]+Math.sin(t)*.085,e[2]],[e[0]+Math.cos(u)*.085,e[1]+Math.sin(u)*.085,e[2]],[e[0]+Math.cos(u)*.085,e[1]+Math.sin(u)*.085,e[2]-s*.4],[e[0]+Math.cos(t)*.085,e[1]+Math.sin(t)*.085,e[2]-s*.4],m,[[Math.cos(t),Math.sin(t),0],[Math.cos(u),Math.sin(u),0],[Math.cos(u),Math.sin(u),0],[Math.cos(t),Math.sin(t),0]])}}}}else for(let k=0;k<3;k++){const b=(d0,d1)=>o==='h'?[a-.17,Math.min(face+s*d0,face+s*d1),a+.17,Math.max(face+s*d0,face+s*d1)]:[Math.min(face+s*d0,face+s*d1),a-.17,Math.max(face+s*d0,face+s*d1),a+.17],q=b(.06,.46);kSoft(q[0],y+.14+r*.54+k*.09,q[1],q[2],y+.225+r*.54+k*.09,q[3],.03,m)}}}}
// a massage bed made up with a towel and bolster
function kMassage(x,z,y){const w=furn().o;for(const a of[-.85,.85])for(const c of[-.3,.3])kLeg([x+a,y+.6,z+c],[x+a,y,z+c],.035,.03,w);box(x-.95,y+.54,z-.36,x+.95,y+.62,z+.36,w,{col:false,b:1});kSoft(x-1,y+.62,z-.4,x+1,y+.76,z+.4,.05,MT.fabric('#e9dcc4'));kSoft(x-.5,y+.75,z-.41,x+1.01,y+.785,z+.41,.015,MT.linen);kSoft(x-.95,y+.76,z-.22,x-.62,y+.86,z+.22,.045,MT.linen);colBox(x-1,z-.4,x+1,z+.4,y,y+.8)}
// a fat candle
function kPillar(x,y,z,r,h){kLathe(x,y,z,[[0,r],[h-.01,r],[h,r*.9],[h-.012,r*.7],[h-.014,0]],mt('white','#f6ead2',.5,1,{k:.72}),9);kLathe(x,y+h,z,[[0,0],[.014,.01],[.05,0]],MT.glow('#ffc87a',2),5)}
// a two-tier rack of dumb-bells
function kDumbbells(x,z,l,y){const f=furn().st,k=mt('white','#1b1b20',.5,0,{r:.5});for(const a of[-l/2,0,l/2])for(const c of[-.2,.2])kLeg([x+a,y+.95,z-.05+c*.3],[x+a,y,z+c],.03,.03,f);for(const[r,yy,dz]of[[0,.38,.08],[1,.82,-.04]]){box(x-l/2-.05,y+yy,z+dz-.18,x+l/2+.05,y+yy+.035,z+dz+.18,f,{col:false,b:1});const n=Math.floor(l/.4);for(let i=0;i<n;i++){const a=x-l/2+.2+i*.4,q=.05+.035*(r?1-i/n:i/n+.6);kTube([[a,y+yy+.05+q,z+dz-.1],[a,y+yy+.05+q,z+dz+.1]],.014,MT.chrome,5);for(const s of[-1,1])kDiscZ(a,y+yy+.05+q,z+dz+s*.12,q,.07,k,6)}}colBox(x-l/2,z-.25,x+l/2,z+.25,y,y+1)}
// a coat on a hanger, on a stand
function kMannequin(x,z,y,col){const c=MT.fabric(col),d=MT.fabric(shade(col,.72)),k=furn().k;kLathe(x,y,z,[[0,.2],[.015,.2],[.03,.05],[.04,.014],[1.72,.014]],MT.chrome,14);kTube([[x,y+1.72,z],[x,y+1.8,z],[x+.04,y+1.84,z],[x+.07,y+1.8,z]],.008,MT.chrome,6);kTube([[x-.24,y+1.56,z],[x-.1,y+1.64,z],[x,y+1.68,z],[x+.1,y+1.64,z],[x+.24,y+1.56,z]],.02,mt('walnut',0,.6,0,{r:.4}),6);
 kSoft(x-.25,y+.66,z-.09,x+.25,y+1.6,z+.09,.07,c,{b:1});kSoft(x-.29,y+.58,z-.11,x+.29,y+1.0,z+.11,.06,c,{b:1});for(const s of[-1,1]){kSoft(x+s*.3-.055,y+.86,z-.07,x+s*.3+.055,y+1.55,z+.07,.05,c,{});kSoft(x+s*.09-.05,y+1.2,z+.085,x+s*.09+.05,y+1.6,z+.105,.01,d,{})}box(x-.006,y+.62,z+.112,x+.006,y+1.2,z+.114,d,{col:false});for(let i=0;i<4;i++)kDiscZ(x+.035,y+.74+i*.13,z+.114,.014,.006,k,8);colBox(x-.25,z-.2,x+.25,z+.2,y,y+1.8)}
