/* ============ THE CAST, DRAWN ============
   Every character without art of their own (art/chars/) is drawn here, whole: one figure, head to shoes, in the same
   proportions and line-and-airbrush style as Ellie's art. The dialogue portrait, the round heads in the phone and the
   people standing in the 3D world are all crops of that one figure.
   Units: a 165 cm person is 800 tall, hair top at y 48, eyes at 121, chin at 172, soles at 848, centred on x 100.
   LOOKX says what makes each person themselves: face, eyes, brows, nose, mouth, build, height, hair, clothes, pose.
   Colours stay in CH (01_engine.js). The crowd is made of the same parts (crowdSVG). */

/* ---- colour ---- */
const hx3=c=>{c=String(c).replace('#','');if(c.length===3)c=c.replace(/./g,'$&$&');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const toHx=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mixC=(a,b,t)=>{const p=hx3(a),q=hx3(b);return toHx(p.map((v,i)=>v+(q[i]-v)*t))};
const mulC=(a,b)=>{const p=hx3(a),q=hx3(b);return toHx(p.map((v,i)=>v*q[i]/255))};
const lumC=c=>{const p=hx3(c);return(.3*p[0]+.59*p[1]+.11*p[2])/255};
/* the shadow and the line of a colour: darker and leaning towards wine, never plain grey; near-blacks get a lighter
   body so folds and edges still read */
const shC=(c,k)=>mixC(c,mulC(c,'#9c7c96'),k===undefined?.8:k),lnC=c=>lumC(c)<.13?mixC(c,'#000',.55):mixC(mulC(c,'#5c3a48'),'#1a0f1a',.25);
const ltC=(c,k)=>mixC(c,lumC(c)<.2?'#8a86a8':'#fff6ec',k===undefined?.16:k);

/* ---- drawing helpers ---- */
const n1=v=>+v.toFixed(1);
/* a shape symmetrical about x=100: the right half from top to bottom, in offsets from the centre line */
function symP(st,segs,open){const X=(v,s)=>n1(100+v*s);let d=`M${X(st[0],1)} ${n1(st[1])}`;
 for(const s of segs)d+=s.length===2?`L${X(s[0],1)} ${n1(s[1])}`:`C${X(s[0],1)} ${n1(s[1])} ${X(s[2],1)} ${n1(s[3])} ${X(s[4],1)} ${n1(s[5])}`;
 const pt=i=>i<0?st:segs[i].slice(-2),L=segs.length,e=pt(L-1);if(Math.abs(e[0])>.05)d+=`L${X(e[0],-1)} ${n1(e[1])}`;
 for(let i=L-1;i>=0;i--){const s=segs[i],p=pt(i-1);d+=s.length===2?`L${X(p[0],-1)} ${n1(p[1])}`:`C${X(s[2],-1)} ${n1(s[3])} ${X(s[0],-1)} ${n1(s[1])} ${X(p[0],-1)} ${n1(p[1])}`}
 return d+(open?'':'Z')}
/* a limb: a smooth tube through points [x,y,halfwidth] */
function tubeP(P,cap){const L=[],R=[],n=P.length;for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,w=P[i][2];L.push([P[i][0]+nx*w,P[i][1]+ny*w]);R.push([P[i][0]-nx*w,P[i][1]-ny*w])}
 const crv=A=>{let d='';for(let i=0;i<A.length-1;i++){const p0=A[Math.max(0,i-1)],p1=A[i],p2=A[i+1],p3=A[Math.min(A.length-1,i+2)];d+=`C${n1(p1[0]+(p2[0]-p0[0])/6)} ${n1(p1[1]+(p2[1]-p0[1])/6)} ${n1(p2[0]-(p3[0]-p1[0])/6)} ${n1(p2[1]-(p3[1]-p1[1])/6)} ${n1(p2[0])} ${n1(p2[1])}`}return d};
 const r=R.slice().reverse(),e=P[n-1],l=L[n-1];let j=`L${n1(r[0][0])} ${n1(r[0][1])}`;if(cap){const p=P[n-2],dx=e[0]-p[0],dy=e[1]-p[1],k=Math.hypot(dx,dy)||1;j=`Q${n1(e[0]+dx/k*e[2]*1.2)} ${n1(e[1]+dy/k*e[2]*1.2)} ${n1(r[0][0])} ${n1(r[0][1])}`}
 return`M${n1(L[0][0])} ${n1(L[0][1])}${crv(L)}${j}${crv(r)}Z`}
/* the same, for an arm: a rounded shoulder, and the outline as two open edges so the joint has no seam */
function armP(P,outerL,cap){const L=[],Rr=[],n=P.length;for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,w=P[i][2];L.push([P[i][0]+nx*w,P[i][1]+ny*w]);Rr.push([P[i][0]-nx*w,P[i][1]-ny*w])}
 const at=(A,i)=>A[Math.max(0,Math.min(A.length-1,i))],seg=(A,i)=>{const p0=at(A,i-1),p1=at(A,i),p2=at(A,i+1),p3=at(A,i+2);return`C${n1(p1[0]+(p2[0]-p0[0])/6)} ${n1(p1[1]+(p2[1]-p0[1])/6)} ${n1(p2[0]-(p3[0]-p1[0])/6)} ${n1(p2[1]-(p3[1]-p1[1])/6)} ${n1(p2[0])} ${n1(p2[1])}`},crv=(A,f)=>{let d='';for(let i=f||0;i<A.length-1;i++)d+=seg(A,i);return d};
 const r=Rr.slice().reverse(),dx=P[1][0]-P[0][0],dy=P[1][1]-P[0][1],l=Math.hypot(dx,dy)||1,tx=P[0][0]-dx/l*P[0][2]*1.15,ty=P[0][1]-dy/l*P[0][2]*1.15,O=outerL?L:Rr,I=outerL?Rr:L,m=[(I[0][0]*.4+I[1][0]*.6),(I[0][1]*.4+I[1][1]*.6)];
 if(cap){const[ax,ay,sg]=cap,I0=I[0],O0=O[0],up=`C${n1(ax+sg*9)} ${n1(ay+2.4)} ${n1(O0[0]+sg*.4)} ${n1(O0[1]-9)} ${n1(O0[0])} ${n1(O0[1])}`,q=`M${n1(L[0][0])} ${n1(L[0][1])}${crv(L)}L${n1(r[0][0])} ${n1(r[0][1])}${crv(r)}`;
  return{d:q+(outerL?`C${n1(I0[0])} ${n1(I0[1]-11)} ${n1(ax-sg*7)} ${n1(ay-1.4)} ${n1(ax)} ${n1(ay)}${up}Z`:`C${n1(O0[0]+sg*.4)} ${n1(O0[1]-9)} ${n1(ax+sg*9)} ${n1(ay+2.4)} ${n1(ax)} ${n1(ay)}C${n1(ax-sg*7)} ${n1(ay-1.4)} ${n1(I0[0])} ${n1(I0[1]-11)} ${n1(I0[0])} ${n1(I0[1])}Z`),
   e:`M${n1(ax)} ${n1(ay)}${up}${crv(O)}M${n1(m[0])} ${n1(m[1])}L${n1(I[1][0])} ${n1(I[1][1])}${crv(I,1)}`,
   seam:`M${n1(ax)} ${n1(ay)}C${n1(ax-sg*7)} ${n1(ay-1.4)} ${n1(I0[0])} ${n1(I0[1]-11)} ${n1(I0[0])} ${n1(I0[1])}L${n1(m[0])} ${n1(m[1])}`}}
 return{d:`M${n1(L[0][0])} ${n1(L[0][1])}${crv(L)}L${n1(r[0][0])} ${n1(r[0][1])}${crv(r)}Q${n1(tx)} ${n1(ty)} ${n1(L[0][0])} ${n1(L[0][1])}Z`,
  e:`M${n1((tx+O[0][0])/2)} ${n1((ty+O[0][1])/2+1)}Q${n1((tx+O[0][0]*2)/3)} ${n1((ty+O[0][1]*2)/3)} ${n1(O[0][0])} ${n1(O[0][1])}${crv(O)}M${n1(m[0])} ${n1(m[1])}L${n1(I[1][0])} ${n1(I[1][1])}${crv(I,1)}`}}
/* one lock of hair: root, bend, tip, width at the root */
function lockP(x0,y0,cx,cy,x1,y1,w){const dx=cx-x0,dy=cy-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2;const ex=x1-cx,ey=y1-cy,m=Math.hypot(ex,ey)||1,mx=-ey/m*w*.42,my=ex/m*w*.42;
 return`M${n1(x0+nx)} ${n1(y0+ny)}Q${n1(cx+mx)} ${n1(cy+my)} ${n1(x1)} ${n1(y1)}Q${n1(cx-mx)} ${n1(cy-my)} ${n1(x0-nx)} ${n1(y0-ny)}`}
const seedR=s=>{let h=2166136261;for(const c of String(s))h=(h^c.charCodeAt(0))*16777619>>>0;return()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296}};

/* ---- who they are ----
   f  face: w half-width at the cheekbones, j jaw half-width, c chin half-width, y chin height, q squareness 0..1
   e  eyes: k shape (round almond narrow sleepy cat droop kind), w h half size, d spacing, t tilt, l lashes 0..3, liner
   b  brows: t thickness, a arch, r tilt, y height      n nose: soft button sharp broad strong       m mouth: w, c colour, f fullness, s resting smile
   B  build: h height in cm, s shoulder, a arm, u bust, w waist, p hips, k neck, l leg          age 0..3   hp how they smile with their eyes */
const FB={h:167,s:72,a:12,u:.7,w:51,p:73,k:17,l:1},MB={h:176,s:82,a:14,u:0,w:62,p:66,k:21,l:1.05};
const LOOKX={
 ellie:{f:{w:42,j:33,c:7,y:172},e:{k:'round',w:11,h:8.6,l:2},b:{t:4,a:3},n:'button',m:{w:11,c:'#d98a7a',f:1,s:1.6},B:{h:165,s:75,a:13,u:.9,w:53,p:78},pose:'down',hp:'soft'},
 ellie2:{f:{w:42,j:33,c:7,y:172},e:{k:'round',w:11,h:8.6,l:2},b:{t:4,a:3},n:'button',m:{w:11,c:'#d98a7a',f:1,s:1.6},B:{h:165,s:75,a:13,u:.9,w:53,p:78},pose:'front',hp:'soft'},
 nyx:{f:{w:39.5,j:29,c:5.5,y:173,q:.35},e:{k:'cat',w:11.5,h:7,d:20.5,t:2.6,l:3,liner:1.5},b:{t:3.3,a:1.4,r:-.8,y:1},n:'sharp',m:{w:10,c:'#a8485c',f:.8,s:.4,k:2.2},B:{h:172,s:73,a:11.5,u:.45,w:47,p:66,k:16,l:.95},pose:'cross',hp:'soft'},
 ada:{f:{w:42.5,j:35,c:9,y:170},e:{k:'round',w:11.6,h:9.6,l:2},b:{t:3.6,a:3.2,y:-1},n:'broad',m:{w:11.5,c:'#8a3f3a',f:1.5,s:1},B:{h:157,s:67,a:11,u:.4,w:47,p:67,k:15},pose:'laptop',hp:'closed'},
 priya:{f:{w:40,j:30,c:6.5,y:174,q:.2},e:{k:'almond',w:11.4,h:7.4,t:1.6,l:2.4,liner:.8},b:{t:3.8,a:3.6,r:-.4},n:'strong',m:{w:10.5,c:'#9a4c48',f:1.1,s:0},B:{h:168,s:71,a:11,u:.6,w:49,p:69,k:16.5},pose:'phone',hp:'soft'},
 juno:{f:{w:41.5,j:30,c:4.5,y:171},e:{k:'round',w:12.2,h:10,l:3,liner:.9,lc:'#c0408a'},b:{t:2.4,a:3.6,y:-1.5},n:'button',m:{w:10,c:'#f0709a',f:1.2,s:2,g:1},B:{h:160,s:68,a:11,u:.85,w:46,p:73,k:15},pose:'peace',hp:'closed'},
 kit:{f:{w:41,j:34,c:9,y:176,q:.45},e:{k:'kind',w:10.8,h:7.8,t:-.6,l:1.4},b:{t:3.8,a:1.6},n:'soft',m:{w:12.5,c:'#b56a62',f:.8,s:1.2,k:1.4},B:{h:177,s:82,a:13.5,u:.35,w:56,p:69,k:18},pose:'back',hp:'soft'},
 kitc:{f:{w:41,j:34,c:9,y:176,q:.45},e:{k:'kind',w:10.8,h:7.8,t:-.4,l:2.4,liner:.7,lc:'#1a7a90'},b:{t:3.6,a:2.2,r:-.8},n:'soft',m:{w:12.5,c:'#c0606a',f:.9,s:2,k:1},B:{h:182,s:84,a:14,u:.4,w:56,p:70,k:18},pose:'hips',hp:'soft'},
 rin:{f:{w:41,j:32,c:7.5,y:170},e:{k:'sleepy',w:11.2,h:7.6,t:-.8,l:1.8,bags:1},b:{t:2.8,a:1.6,r:1,c:'#a48cc8'},n:'button',m:{w:8.5,c:'#d08088',f:.8,s:.3},B:{h:155,s:64,a:10.5,u:0,w:48,p:59,k:15},pose:'front',hp:'soft'},
 bea:{f:{w:43,j:36.5,c:11,y:173,q:.5},e:{k:'almond',w:11,h:7.6,t:.6,l:1.8,crow:.5},b:{t:4.4,a:1.6},n:'soft',m:{w:13,c:'#b8564e',f:1.1,s:1.8},B:{h:170,s:79,a:14.5,u:1.25,w:60,p:83,k:18},pose:'hip',hp:'closed',gap:1},
 mira:{f:{w:38.5,j:27.5,c:4.5,y:176},e:{k:'almond',w:11.4,h:8,d:21.5,t:1.2,l:1.8},b:{t:2.4,a:2.4},n:'sharp',m:{w:9.5,c:'#c08a90',f:.8,s:.6},B:{h:175,s:69,a:10,u:.4,w:46,p:65,k:15,l:.92},pose:'front',hp:'soft'},
 saoirse:{f:{w:39,j:29.5,c:6,y:175,q:.25},e:{k:'narrow',w:10.8,h:6.8,t:.8,l:1.4},b:{t:3.2,a:1.4,r:-.3},n:'sharp',m:{w:10.5,c:'#b26a5c',f:.6,s:.2},B:{h:167,s:70,a:11,u:.55,w:50,p:69,k:16},pose:'notebook',hp:'soft'},
 sunny:{f:{w:40.5,j:33.5,c:9,y:174,q:.4},e:{k:'almond',w:11,h:7.4,l:1.6,bags:.8},b:{t:3.8,a:2.2,c:'#2a1a10'},n:'broad',m:{w:12.5,c:'#6e322c',f:1.5,s:.8},B:{h:173,s:81,a:13.5,u:.4,w:54,p:69,k:18},pose:'radio',hp:'closed'},
 tilly:{f:{w:44.5,j:38.5,c:12,y:171},e:{k:'kind',w:10.6,h:8.4,l:1.6,crow:.7},b:{t:3.4,a:2.8},n:'button',m:{w:12,c:'#c9766c',f:.9,s:2},B:{h:158,s:76,a:15,u:1.05,w:62,p:82,k:18},pose:'bib',hp:'closed',age:1,blush:.5},
 petra:{f:{w:42.5,j:37,c:12,y:174,q:.65},e:{k:'almond',w:10.6,h:7,l:1.2},b:{t:4.6,a:1,r:-.6},n:'strong',m:{w:13,c:'#b0605a',f:.9,s:1.2,k:1.2},B:{h:172,s:85,a:16.5,u:.75,w:62,p:77,k:20,l:1.1},pose:'hips',hp:'closed'},
 astrid:{f:{w:41,j:31.5,c:6,y:172},e:{k:'kind',w:11.2,h:8.6,l:1.8},b:{t:2.8,a:2.8},n:'button',m:{w:9.8,c:'#d08a84',f:.9,s:1.4},B:{h:168,s:70,a:11,u:.8,w:51,p:72,k:15.5},pose:'cup',hp:'soft'},
 yuki:{f:{w:39.5,j:28.5,c:5,y:170},e:{k:'narrow',w:11.4,h:7,t:2,l:2,liner:.7},b:{t:3,a:1,r:-1},n:'button',m:{w:10.5,c:'#c06a68',f:.7,s:1,k:1.8},B:{h:153,s:65,a:10,u:.35,w:46,p:63,k:14.5},pose:'pockets',hp:'closed',fang:1},
 vesper:{f:{w:40.5,j:31,c:6.5,y:174},e:{k:'sleepy',w:12,h:7.6,t:1.8,l:3,liner:1.6,smoke:1},b:{t:3.6,a:4.2,r:-.4},n:'strong',m:{w:12,c:'#b0142c',f:1.7,s:.6,g:1},B:{h:175,s:74,a:12,u:1.3,w:50,p:82,k:17},pose:'hip',hp:'soft'},
 delphine:{f:{w:39,j:31,c:7,y:177,q:.35},e:{k:'almond',w:11.2,h:7,t:1,l:2,liner:.6},b:{t:3,a:3},n:'strong',m:{w:11,c:'#b8686c',f:1,s:.5},B:{h:173,s:70,a:10.5,u:.65,w:48,p:69,k:15.5},pose:'tablet',hp:'soft',age:.5},
 noor:{f:{w:41,j:33,c:7.5,y:173},e:{k:'almond',w:11.6,h:8,t:.8,l:2.4,liner:.6},b:{t:4.2,a:2.6},n:'strong',m:{w:11,c:'#96504a',f:1.1,s:.4},B:{h:165,s:72,a:11.5,u:.75,w:53,p:73,k:17},pose:'folder',hp:'soft'},
 fern:{f:{w:43.5,j:36.5,c:10.5,y:172},e:{k:'kind',w:10.8,h:7.8,t:-.4,l:1.4,crow:.8},b:{t:3.4,a:2.2},n:'soft',m:{w:12,c:'#bb6f60',f:.8,s:1.4},B:{h:167,s:77,a:14,u:.8,w:60,p:81,k:18},pose:'gloves',hp:'closed',age:.6},
 wren:{f:{w:42.5,j:35.5,c:10.5,y:175,q:.4},e:{k:'round',w:11,h:8.2,l:1.4},b:{t:3.8,a:2},n:'soft',m:{w:13.5,c:'#b8655a',f:.9,s:1.4},B:{h:170,s:83,a:13.5,u:.5,w:56,p:67,k:18.5},pose:'pockets',hp:'closed'},
 pia:{f:{w:41,j:32,c:7,y:171},e:{k:'droop',w:11.8,h:9.4,l:2},b:{t:3.2,a:2,r:1.2},n:'button',m:{w:9.5,c:'#b0605a',f:1.1,s:.4},B:{h:162,s:68,a:11,u:.45,w:49,p:67,k:15},pose:'strap',hp:'soft'},
 pam:{f:{w:42.5,j:37,c:10.5,y:172},e:{k:'kind',w:10,h:7,t:-.8,l:1,crow:1},b:{t:2.8,a:2.4},n:'soft',m:{w:10.5,c:'#b0685e',f:.7,s:1},B:{h:160,s:74,a:14,u:1.1,w:63,p:80,k:18},pose:'cup',hp:'soft',age:2},
 krall:{f:{w:45,j:42,c:17,y:178,q:.95},e:{k:'narrow',w:9.4,h:5.2,l:0,bags:.6},b:{t:5.4,a:.4,r:-1.4,y:2.5},n:'broad',m:{w:12,c:'#a06a5a',f:.4,s:-.8},B:{...MB,h:185,s:98,a:19,w:80,p:78,k:28},pose:'front',hp:'soft',age:1.4,male:1},
 pike:{f:{w:39,j:32,c:9,y:180,q:.3},e:{k:'droop',w:9.6,h:6.2,l:0,bags:.8,crow:.8},b:{t:3.6,a:1.6,r:.8},n:'sharp',m:{w:11,c:'#a86a5a',f:.4,s:.4},B:{...MB,h:178,s:75,a:12,w:58,p:62,k:18},pose:'pocket',hp:'soft',age:2,male:1},
 owen:{f:{w:43.5,j:38.5,c:14,y:176,q:.4},e:{k:'kind',w:9.8,h:6.6,l:0,crow:.6},b:{t:4,a:1.8,r:.5},n:'soft',m:{w:11.5,c:'#a86a5a',f:.5,s:1},B:{...MB,h:175,s:81,a:14.5,w:73,p:72,k:22},pose:'clipboard',hp:'closed',age:1,male:1},
 ashgrove:{f:{w:37.5,j:29.5,c:8.5,y:182,q:.4},e:{k:'narrow',w:9.4,h:5.6,l:0,bags:.8,crow:1},b:{t:3.4,a:1.4,r:-.4},n:'sharp',m:{w:10.5,c:'#a07468',f:.3,s:-.4},B:{...MB,h:182,s:77,a:12,w:56,p:60,k:18},pose:'cane',hp:'soft',age:3,male:1},
 jonah:{f:{w:39.5,j:32,c:9,y:178,q:.3},e:{k:'droop',w:11,h:7.8,l:1,bags:1},b:{t:4,a:1.6,r:1},n:'soft',m:{w:10.5,c:'#96544a',f:.7,s:-.2},B:{...MB,h:178,s:76,a:12,w:57,p:61,k:19},pose:'pockets',hp:'soft',male:1},
 dave:{f:{w:43,j:39.5,c:15,y:177,q:.75},e:{k:'round',w:10.2,h:7,l:0},b:{t:4.4,a:1.4},n:'strong',m:{w:14,c:'#b26a5a',f:.6,s:2.2,k:1.2},B:{...MB,h:180,s:93,a:18.5,w:66,p:66,k:25},pose:'hips',hp:'closed',male:1},
 davex:{f:{w:43,j:39.5,c:15,y:177,q:.75},e:{k:'round',w:10.2,h:7.2,l:0},b:{t:4.4,a:1.4,r:.6},n:'strong',m:{w:13.5,c:'#b26a5a',f:.6,s:.8},B:{...MB,h:180,s:93,a:18.5,w:66,p:66,k:25},pose:'pockets',hp:'closed',male:1},
 victor:{f:{w:40.5,j:35.5,c:12.5,y:180,q:.6},e:{k:'narrow',w:10,h:6,t:.8,l:0,crow:.7},b:{t:4.4,a:1.4,r:-.8},n:'strong',m:{w:12.5,c:'#a8685c',f:.5,s:.9,k:1.4},B:{...MB,h:187,s:91,a:15.5,w:67,p:67,k:23},pose:'pocket',hp:'soft',age:1.4,male:1},
 linda:{f:{w:40.5,j:33.5,c:8.5,y:175,q:.3},e:{k:'almond',w:10.4,h:6.8,l:1.4,crow:.7},b:{t:3.2,a:3.2,r:-.4},n:'strong',m:{w:10.5,c:'#a4584e',f:.7,s:0},B:{h:167,s:73,a:12,u:.75,w:56,p:74,k:17},pose:'cross',hp:'soft',age:1.6},
 gary:{f:{w:44.5,j:41,c:15,y:174,q:.3},e:{k:'round',w:9.8,h:7,l:0},b:{t:3.6,a:2.4,c:'#a8482a'},n:'soft',m:{w:13,c:'#b26a5a',f:.6,s:2},B:{...MB,h:172,s:82,a:14.5,w:77,p:72,k:23},pose:'mug',hp:'closed',male:1},
 marge:{f:{w:45,j:40,c:12,y:171},e:{k:'kind',w:10,h:7,l:1,crow:1.2},b:{t:3.2,a:2.8,c:'#a8a4a4'},n:'broad',m:{w:12.5,c:'#94473e',f:1,s:1.6},B:{h:157,s:80,a:16,u:1.3,w:74,p:87,k:20},pose:'hips',hp:'closed',age:2.4},
 hart:{f:{w:42.5,j:37.5,c:12.5,y:177,q:.5},e:{k:'droop',w:10,h:6.4,l:0,bags:1.2,crow:.8},b:{t:4.2,a:1.6,r:.4},n:'broad',m:{w:11.5,c:'#5e342c',f:.9,s:-.3},B:{...MB,h:181,s:87,a:15.5,w:75,p:72,k:24},pose:'notebook',hp:'soft',age:1.8,male:1},
 nell:{f:{w:41,j:32,c:7,y:172},e:{k:'round',w:11.6,h:9,l:1.8},b:{t:3.2,a:2.4},n:'soft',m:{w:12,c:'#b8655a',f:.9,s:1.8},B:{h:168,s:72,a:11.5,u:.5,w:50,p:67,k:16},pose:'strap',hp:'closed'}
};
const lookx=id=>{const L=LOOKX[id]||LOOKX[ARTBASE[id]]||LOOKX.priya;return L};

/* ---- expressions ----
   up  upper lid (1 = resting)   lo  lower lid push   in/ou  inner/outer lid drop   br  brow lift   bi/bo  inner/outer brow move
   ix iy  where they look   ir  iris size   bl blush   m  mouth   ti  head tilt   */
const EXPR={
 n:{up:1,lo:0,br:0,m:'n'},
 h:{up:.8,lo:.5,br:1.6,m:'h',bl:.35,ti:1.2},
 s:{up:.62,lo:.25,br:.6,bi:.8,bo:-.8,m:'s',ti:-2,ix:1.2},
 o:{up:1.24,lo:-.12,br:5,m:'o',ir:.86},
 b:{up:.78,lo:.12,br:1.2,bi:-1.6,bo:.6,m:'b',bl:1,ix:-3,iy:1.6,ti:2.4},
 a:{up:.82,lo:.22,in:2.6,br:-2,bi:2.8,bo:-1.8,m:'a',ti:-.8},
 d:{up:.8,lo:.3,ou:1.6,br:1.4,bi:-3.4,bo:2,m:'d',tear:1,iy:1.4,ti:1.6}
};

/* ---- the drawing ---- */
let FIGN=0;
function figure(id,x,o){
 o=o||{};const c=o.c||CH[id],K=o.k||lookx(id),E=EXPR[x]||EXPR.n,U='§';// § becomes a number unique to each copy on the page, so ids never collide
 const B=Object.assign({},K.male?MB:FB,K.B),R=seedR(id+(c.style||'')),D=[];let gid=0;
 const sk=c.skin,skS=mixC(mulC(sk,'#e0a096'),sk,.25),skD=mixC(mulC(sk,'#b8746c'),sk,.1),skL=lumC(sk)<.4?mixC(mulC(sk,'#7a4238'),'#180a08',.25):mixC(mulC(sk,'#9c5850'),'#3a1a1a',.12),skH=mixC(sk,'#fff4e4',lumC(sk)<.45?.16:.4);
 const hr=c.hair,hrS=mixC(mulC(hr,'#8c6c84'),hr,.2),hrL=lumC(hr)<.12?mixC(hr,'#000',.6):mixC(mulC(hr,'#4c3240'),'#140a12',.3),hrH=mixC(hr,lumC(hr)<.2?'#9aa0d8':'#fff0dc',lumC(hr)<.2?.34:.42);
 const lin=(y0,y1,stops,x0,x1)=>{const i='g'+U+'_'+(gid++);D.push(`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${x0===undefined?0:x0}" y1="${y0}" x2="${x1===undefined?0:x1}" y2="${y1}">${stops.map(([a,b,q])=>`<stop offset="${a}" stop-color="${b}"${q!==undefined?` stop-opacity="${q}"`:''}/>`).join('')}</linearGradient>`);return`url(#${i})`};
 const rad=(cx,cy,r,stops,t)=>{const i='g'+U+'_'+(gid++);D.push(`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"${t?` gradientTransform="${t}"`:''}>${stops.map(([a,b,q])=>`<stop offset="${a}" stop-color="${b}"${q!==undefined?` stop-opacity="${q}"`:''}/>`).join('')}</radialGradient>`);return`url(#${i})`};
 const clip=d=>{const i='c'+U+'_'+(gid++);D.push(`<clipPath id="${i}"><path d="${d}"/></clipPath>`);return`clip-path="url(#${i})"`};
 let fmId='';const fadeM=()=>{if(!fmId){fmId='m'+U;D.push(`<linearGradient id="mg${U}" gradientUnits="userSpaceOnUse" x1="0" y1="204" x2="0" y2="252"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${fmId}" maskUnits="userSpaceOnUse" x="-60" y="150" width="320" height="400"><rect x="-60" y="150" width="320" height="400" fill="url(#mg${U})"/></mask>`)}return` mask="url(#${fmId})"`};
 const P_=(d,f,s,w,x2)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||1.3}" stroke-linejoin="round" stroke-linecap="round"`:''}${x2||''}/>`;
 const LN=(d,s,w,op)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w||1}" stroke-linecap="round"${op!==undefined?` stroke-opacity="${op}"`:''}/>`;
 /* a piece of cloth: base with a light from the upper left, a soft shadow down the right, folds inside, a coloured outline */
 /* a sleeve in the same cloth as the body has the body's shading at the shoulder and its own further down */
 let fiId='';const fadeI=()=>{if(!fiId){fiId='mi'+U;D.push(`<linearGradient id="mj${U}" gradientUnits="userSpaceOnUse" x1="0" y1="206" x2="0" y2="292"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="${fiId}" maskUnits="userSpaceOnUse" x="-60" y="150" width="320" height="400"><rect x="-60" y="150" width="320" height="400" fill="url(#mj${U})"/></mask>`)}return` mask="url(#${fiId})"`};
 const cloth=(d,col,inner,opt)=>{opt=opt||{};const y0=opt.y0===undefined?190:opt.y0,y1=opt.y1===undefined?430:opt.y1;
  const g=lin(y0,y1,[[0,ltC(col,.14)],[.4,col],[1,shC(col,.55)]]);const x0=opt.x0===undefined?100-B.s:opt.x0,x1=opt.x1===undefined?100+B.s:opt.x1;
  const sd=lin(0,0,[[0,'#fff',.1],[.3,'#fff',0],[.62,shC(col,1),0],[1,shC(col,1),opt.sd||.75]],x0,x1);const k=clip(d);
  const bs=opt.cap?P_(d,lin(0,0,[[0,'#fff',.1],[.3,'#fff',0],[.62,shC(col,1),0],[1,shC(col,1),.75]],100-B.s,100+B.s),0,0,fadeI()):'';
  return P_(d,g)+`<g ${k}>`+bs+P_(d,sd,0,0,opt.fade?fadeM():'')+(inner||'')+`</g>`+P_(opt.edge||d,'none',lnC(col),opt.w||1.5)};
 const fold=(d,col,w,op)=>LN(d,shC(col,1),w||2.2,op===undefined?.75:op);

 /* ============ body landmarks ============ */
 const S=B.s,W=B.w,HP=B.p,NK=B.k,U0=B.u,AR=B.a,LGK=B.l||1,CY=K.f.y;
 const lo=c.lower||LOWER[id]||{t:'pants',c:'#2a2f45',s:'#222'},of=c.outfit,oc=c.oc,acc=c.acc||[];
 /* torso outline with ease e, neck opening (nw wide at ny, nd deep), down to y ln */
 const torso=(e,nw,ny,nd,ln,fl)=>{fl=fl||0;const bx=S-9+e+U0*7,wx=W+e*1.5,hx=HP+e+fl;const t=(ln-328)/(412-328),ex=ln<328?wx+(bx-wx)*(328-ln)/60:wx+(hx-wx)*Math.min(1.1,t);
  const seg=[[nw*.5,nd,nw*.92,ny+(nd-ny)*.55,nw,ny],[nw+9,ny+5,S-20,197,S-6,203],[S+1,207,S-3+e*.4,226,S-9+e*.6,241],[S-9+e,249,bx,253,bx,263]];
  if(ln>300){seg.push([bx,280,wx+5+U0*3,296,wx+1,312],ln<=328?[wx,318,ex,ln-6,ex,ln]:[wx-1,326,wx+1,334,wx+(ex-wx)*.3,346],...(ln>328?[[wx+(ex-wx)*.7,366,ex,ln-22,ex,ln]]:[]));}else seg.push([bx,274,ex+2,ln-8,ex,ln]);
  seg.push([ex*.6,ln+4,ex*.3,ln+5,0,ln+5]);return symP([0,nd],seg)};
 const bust=(col,op)=>U0>.15?`<ellipse cx="${100-27}" cy="258" rx="${22+U0*4}" ry="${15+U0*6}" fill="${rad(100-29,250,30+U0*4,[[0,'#fff',.1*(op||1)],[1,'#fff',0]])}"/><ellipse cx="${100+27}" cy="258" rx="${22+U0*4}" ry="${15+U0*6}" fill="${rad(100+22,250,30+U0*4,[[0,'#fff',.06*(op||1)],[1,'#fff',0]])}"/>`+P_(`M${100-S+12} ${268+U0*4}Q${100-34} ${286+U0*9} 100 ${274+U0*4}Q${100+34} ${286+U0*9} ${100+S-12} ${268+U0*4}Q${100+30} ${300+U0*8} 100 ${290+U0*4}Q${100-30} ${300+U0*8} ${100-S+12} ${268+U0*4}Z`,shC(col,1),0,0,` opacity="${.35*Math.min(1,U0+.2)}"`):
  P_(`M${100-S+20} 262Q74 278 98 268M${100+S-20} 262Q126 278 102 268`,'none',shC(col,1),2.4,' stroke-opacity=".28"');

 /* ============ arms: poses are three points a side ============ */
 const hand=(hx0,hy,ang,sc,kind)=>{const s=sc||1;let g='';
  if(kind==='fist')g=P_('M-9 -4Q-10 -10 -3 -11Q6 -12 9 -6Q11 2 7 8Q0 12 -7 8Q-11 3 -9 -4Z',sk,skL,1.2)+LN('M-6 -2Q-2 0 4 -2M-6 2.5Q-1 4.5 5 2',skD,1,.7);
  else if(kind==='peace')g=P_('M-3 -8L-9 -31Q-9.5 -35 -6 -35Q-3.4 -35 -2.6 -31L1 -14L5 -33Q6 -37 9 -36Q12 -35 11 -31L7 -9Q11 -7 10 0Q9 8 1 9Q-8 9 -9 1Q-9 -5 -3 -8Z',sk,skL,1.2)+LN('M-7 0Q-2 -5 6 -3M-4 4Q0 2 4 4',skD,1,.7);
  else g=P_('M-7 -8Q-8 2 -7.5 9Q-7.5 18 -5 24Q-3.6 27 -1.8 24L-1.4 16L-.6 26Q.4 30 2.4 27L2.6 15L3.6 24Q4.8 27 6.2 24L6 13Q7.4 17 9.4 18.6Q11 18 10.2 14Q8.6 6 7 -2L6.4 -8Z',sk,skL,1.15)+LN('M-1.6 15L-2 8M2.5 14L2.2 7',skD,.9,.6);
  return`<g transform="translate(${n1(hx0)} ${n1(hy)}) rotate(${n1(ang)}) scale(${s})">${g}</g>`};
 const mir=(s,p)=>p.map(q=>[100+s*q[0],q[1],q[2]]);
 const sleeveCol=of==='varsity'?'#f0ede8':of==='hivis'?'#26262e':of==='vest'?oc:of==='garden'?oc:of==='armor'?'#232b44':oc;
 const bare=of==='tee'||of==='gown'||of==='tank';// forearms or whole arms showing
 const short=of==='tee',rolled=of==='vest'||of==='garden',none=of==='gown'||of==='tank',big=of==='hoodie'||of==='coat'||of==='trench'||of==='varsity';
 const ez=big?3.4:of==='suit'||of==='blazer'||of==='jacket'||of==='cardigan'?2:1;
 /* draw one arm through shoulder/elbow/wrist; s = -1 left on screen, 1 right */
 const arm=(s,E1,W1,h)=>{const Sx=[S-9,216],mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];const ma=mid(Sx,E1,.5),mw=mid(E1,W1,.5);
  const y0a=e=>202.5+1.12*(AR*.8+e),pt=(e,wr)=>mir(s,[[Sx[0]-1-e*.3,y0a(e),AR*.8+e],[ma[0]+1.2,ma[1],AR+e+1],[E1[0],E1[1],AR*.86+e],[mw[0],mw[1],AR*.88+e*.9],[W1[0],W1[1],AR*(wr||.6)+e*.7]]);
  let g='';const ax0=100+s*E1[0]-22,ax1=100+s*E1[0]+22;
  const skinArm=()=>{const a=armP(pt(-1.2,.55),s<0),d=a.d;return P_(d,lin(200,440,[[0,skH],[.3,sk],[1,skS]]))+`<g ${clip(d)}>`+P_(d,lin(0,0,[[0,'#fff',.08],[.5,skD,0],[1,skD,.7]],ax0,ax1),0,0,fadeM())+`</g>`+P_(a.e,'none',skL,1.3)};
  if(h)g+=h.back||'';
  const hd=h&&h.hand===false?'':hand(100+s*W1[0]+(h&&h.dx||0)*s,W1[1]+(h&&h.dy||2),(h&&h.ang||0)*s,h&&h.sc||1.02,h&&h.kind);
  if(none||short||rolled)g+=skinArm()+(h&&h.front?'':hd);else if(!(h&&h.front))g+=hd;
  if(!none){let q=pt(ez,.62);if(short)q=mir(s,[[Sx[0]-1.6,y0a(2),AR*.8+2],[ma[0]-1,ma[1]-14,AR+4.5],[ma[0]+.6,ma[1]+12,AR+5]]);if(rolled)q=mir(s,[[Sx[0]-1.6,y0a(2.4),AR*.8+2.4],[ma[0]+1,ma[1],AR+3.4],[E1[0],E1[1]-6,AR+2.6],[mid(E1,W1,.12)[0],mid(E1,W1,.12)[1],AR+2.8]]);
   const two=['varsity','hivis','vest','garden','armor'].includes(of),aa=armP(q,s<0,[100+s*(S-15),200.2,s]),d=aa.d,e=q[q.length-1],p=q[q.length-2],ang=Math.atan2(e[1]-p[1],e[0]-p[0]),nx=-Math.sin(ang)*e[2],ny=Math.cos(ang)*e[2];
   const ux=Math.cos(ang),uy=Math.sin(ang);let inn=fold(`M${n1(100+s*(E1[0]-AR))} ${n1(E1[1]-8)}Q${n1(100+s*E1[0])} ${n1(E1[1]-2)} ${n1(100+s*(E1[0]+AR*.6))} ${n1(E1[1]-12)}M${n1(100+s*(E1[0]-AR))} ${n1(E1[1]+4)}Q${n1(100+s*E1[0])} ${n1(E1[1]+8)} ${n1(100+s*(E1[0]+AR*.7))} ${n1(E1[1]-1)}`,sleeveCol,1.8,.5)+fold(`M${n1(100+s*(S-20))} 226Q${n1(100+s*(S-10))} 240 ${n1(100+s*(S-3))} 236`,sleeveCol,1.8,.5);
   // cuffs
   const cuff=(l,col,ln2)=>{const bx=e[0]-ux*l,by=e[1]-uy*l;return P_(`M${n1(bx+nx*1.2)} ${n1(by+ny*1.2)}L${n1(e[0]+nx*1.3)} ${n1(e[1]+ny*1.3)}L${n1(e[0]-nx*1.3)} ${n1(e[1]-ny*1.3)}L${n1(bx-nx*1.2)} ${n1(by-ny*1.2)}Z`,col,ln2||lnC(col),1)};
   if(of==='hoodie'||of==='turtle')inn+=cuff(9,shC(oc,.4));if(of==='varsity')inn+=cuff(8,oc)+cuff(4,'#f4f2ee');if(rolled)inn+=cuff(8,ltC(oc,.2));if(of==='trench')inn+=cuff(14,shC(oc,.3));if(of==='armor')inn+=cuff(26,'#2bf0ff','#0c5a68')+cuff(20,'#1c2133');
   g+=cloth(d,sleeveCol,inn,{x0:ax0-4,x1:ax1+6,y0:190,y1:430,edge:aa.e+(two?aa.seam:'')+(short||rolled?`M${n1(e[0]+nx)} ${n1(e[1]+ny)}L${n1(e[0]-nx)} ${n1(e[1]-ny)}`:''),fade:1,sd:.55,cap:two?0:s});
   if((of==='blazer'||of==='suit'||of==='cardigan')&&!short){g+=P_(`M${n1(e[0]+nx*.95)} ${n1(e[1]+ny*.95)}L${n1(e[0]+nx*.9+ux*3.4)} ${n1(e[1]+ny*.9+uy*3.4)}L${n1(e[0]-nx*.9+ux*3.4)} ${n1(e[1]-ny*.9+uy*3.4)}L${n1(e[0]-nx*.95)} ${n1(e[1]-ny*.95)}Z`,'#f4f1ec','#9a92a0',.8)}}
  if(h&&h.front&&h.hand!==false)g+=hd;
  return g};
 const ARMS={
  down:()=>[arm(-1,[S+7,322],[S+17,416],{ang:-6}),arm(1,[S+7,322],[S+17,416],{ang:-6}),''],
  hip:()=>[arm(-1,[S+7,322],[S+15,416],{ang:-5}),arm(1,[S+36,300],[HP-1,372],{ang:62,dx:-2,dy:-2,front:1}),''],
  hips:()=>[arm(-1,[S+38,298],[HP-1,370],{ang:62,dx:-2,dy:-2,front:1}),arm(1,[S+38,298],[HP-1,370],{ang:62,dx:-2,dy:-2,front:1}),''],
  back:()=>['','','',arm(-1,[S+18,314],[S-6,404],{hand:false})+arm(1,[S+18,314],[S-6,404],{hand:false})],
  pocket:()=>[arm(-1,[S+7,322],[S+16,416],{ang:-5}),arm(1,[S+17,312],[HP-8,404],{hand:false}),''],
  pockets:()=>[arm(-1,[S+17,308],[W-16,372],{hand:false}),arm(1,[S+17,308],[W-16,372],{hand:false}),''],
  front:()=>['','',arm(-1,[S+8,318],[14,392],{ang:-48,front:1,dx:-4})+arm(1,[S+8,318],[12,388],{ang:-52,front:1,dx:-6,dy:0})],
  bib:()=>['','',arm(-1,[S+12,308],[26,352],{hand:false})+arm(1,[S+12,308],[26,352],{hand:false})],
  gloves:()=>[arm(-1,[S+7,322],[S+16,414],{ang:-5}),'',arm(1,[S+14,312],[22,362],{ang:-70,front:1,dx:-4})],
  cross:()=>['','',arm(1,[S+3,308],[-26,300],{hand:false})+arm(-1,[S+3,310],[-32,292],{ang:-96,front:1,dx:-6,dy:-2,sc:.95})],
  hold:(it,y,hx1)=>['','',it+arm(-1,[S+10,312],[hx1===undefined?24:hx1,y||344],{ang:-74,front:1,dx:-6,dy:0})+arm(1,[S+10,312],[hx1===undefined?24:hx1,(y||344)+8],{ang:-70,front:1,dx:-6,dy:0})],
  one:(it,y)=>[arm(-1,[S+7,322],[S+16,416],{ang:-5}),'',it+arm(1,[S+13,306],[34,y||300],{ang:-118,front:1,dx:-3,dy:-4})],
  peace:()=>[arm(-1,[S+36,300],[HP-1,372],{ang:62,dx:-2,dy:-2,front:1}),'',arm(1,[S+20,296],[S+4,214],{kind:'peace',ang:10,dy:-8,front:1})],
  strap:()=>[arm(-1,[S+8,322],[S+16,414],{ang:-6}),'',arm(1,[S+8,302],[S-34,238],{kind:'fist',ang:-26,front:1,dy:-4})]
 };
 const box=(x0,y0,w,h,col,r)=>P_(`M${x0+r} ${y0}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r} ${-r} ${r}h${-(w-2*r)}q${-r} 0 ${-r} ${-r}v${-(h-2*r)}q0 ${-r} ${r} ${-r}Z`,lin(y0,y0+h,[[0,ltC(col,.12)],[1,shC(col,.5)]]),lnC(col),1.4);
 const ITEM={
  laptop:()=>box(54,276,92,68,'#4a4e5c',5)+[['#ff8a3d',66,288,8],['#8affc1',88,292,7],['#ff5fb0',108,286,8],['#ffd166',128,296,7],['#7cc4ff',74,312,7],['#f4f0ff',98,316,9],['#9b59ff',122,318,7]].map(([a,x1,y1,r1],i)=>i%2?`<rect x="${x1-r1}" y="${y1-r1*.7}" width="${r1*2}" height="${r1*1.4}" rx="2" fill="${a}" transform="rotate(${i*13-30} ${x1} ${y1})"/>`:`<circle cx="${x1}" cy="${y1}" r="${r1*.85}" fill="${a}"/>`).join(''),
  notebook:()=>box(74,288,54,66,id==='hart'?'#2a2a30':'#d9c9a0',3)+LN('M82 300h38M82 310h38M82 320h30M82 330h36','#7a6a50',1.2,.6)+[0,1,2,3,4,5].map(i=>`<circle cx="${80+i*8.6}" cy="288" r="2" fill="none" stroke="#9a9aa4" stroke-width="1.2"/>`).join(''),
  tablet:()=>box(66,264,68,92,'#262a36',5)+`<rect x="71" y="270" width="58" height="78" rx="2" fill="#39455f"/><path d="M71 348L129 270V348Z" fill="#fff" opacity=".07"/>`,
  folder:()=>box(60,270,78,84,'#8a5a3a',3)+box(64,264,70,20,'#f0ebe0',1)+LN('M72 270h52M72 276h40','#a89a88',1.2,.7)+`<rect x="82" y="304" width="36" height="16" rx="1.5" fill="#efe6d2"/>`+LN('M88 310h24M88 315h16','#6a5a4a',1.1),
  clipboard:()=>box(66,262,68,90,'#7a5638',3)+box(71,272,58,74,'#f4f1ea',1)+`<rect x="86" y="257" width="28" height="12" rx="3" fill="#a8acb8" stroke="#5a5e6a"/>`+LN('M78 286h44M78 296h44M78 306h30M78 316h40M78 326h24','#8a8694',1.3,.7),
  cup:()=>P_('M82 296Q82 326 90 334H112Q120 326 120 296Z',lin(296,334,[[0,'#fbf7ee'],[1,'#d8cfc0']]),'#8a7a6a',1.4)+P_('M120 302Q133 302 130 316Q127 326 117 324',null,'#8a7a6a',3)+P_('M83 299Q101 305 119 299L119 297Q101 292 83 297Z','#6a3f26')+LN('M94 288Q90 280 95 273M106 288Q111 279 105 271','#ffffff',1.8,.35),
  mug:()=>P_('M108 282V322Q108 327 114 327H138Q144 327 144 322V282Z',lin(282,327,[[0,'#f6f3ec'],[1,'#cdc6bb']]),'#8a7a6a',1.4)+LN('M114 296h24M116 304h20M118 312h16','#c0283a',2)+P_('M109 283Q126 288 143 283Q126 278 109 283Z','#6a3f26'),
  radio:()=>box(116,268,22,50,'#22242c',4)+box(119,238,4,34,'#22242c',1)+`<rect x="120" y="276" width="14" height="10" rx="1.5" fill="#8affc1" opacity=".8"/>`+LN('M121 296h12M121 301h12M121 306h12','#4a4e5a',1.6),
  phone:()=>box(114,256,26,48,'#16181f',4)+`<rect x="117" y="260" width="20" height="38" rx="2" fill="#6fb4e8" opacity=".75"/>`,
  cane:()=>P_('M97 396L98 846H103L104 396Z','#2a2024','#120c10',1)+`<ellipse cx="100.500" cy="392" rx="9" ry="6.500" fill="#d8dce4" stroke="#6a6e78"/>`
 };
 const POSE=K.pose||'down',A3=POSE==='laptop'?ARMS.hold(ITEM.laptop(),330,34):POSE==='notebook'?ARMS.hold(ITEM.notebook(),334,20):POSE==='tablet'?ARMS.hold(ITEM.tablet(),340,26):POSE==='folder'?ARMS.hold(ITEM.folder(),342,28):POSE==='clipboard'?ARMS.hold(ITEM.clipboard(),338,26):POSE==='cup'?ARMS.hold(ITEM.cup(),312,16):POSE==='mug'?ARMS.one(ITEM.mug(),306):POSE==='radio'?ARMS.one(ITEM.radio(),300):POSE==='phone'?ARMS.one(ITEM.phone(),296):POSE==='cane'?['','',ITEM.cane()+arm(-1,[S+8,318],[14,390],{ang:-50,front:1,dx:-4,dy:-2})+arm(1,[S+8,318],[12,386],{ang:-54,front:1,dx:-6,dy:-3})]:(ARMS[POSE]||ARMS.down)();

 /* ============ below the waist (only when the whole figure is asked for) ============ */
 let legs='';
 if(o.full){
  const kx=HP*.5,ax=HP*.43,KW=(HP*.29)*LGK,AW=(HP*.17)*LGK;
  const leg=(s,e,y1)=>{const X=v=>100+s*v;const oy=y1||822;return`M${n1(X(HP+e))} 404C${n1(X(HP+2+e))} 470 ${n1(X(kx+KW+e+3))} 560 ${n1(X(kx+KW+e))} 636C${n1(X(kx+KW+e+3))} 690 ${n1(X(ax+AW+e*1.6+4))} 750 ${n1(X(ax+AW+e*1.8))} ${oy}L${n1(X(ax-AW-e*1.4))} ${oy}C${n1(X(ax-AW-e-3))} 750 ${n1(X(kx-KW-e*.4))} 700 ${n1(X(kx-KW))} 636C${n1(X(kx-KW-2))} 560 ${n1(X(3))} 500 ${n1(X(1))} 446L${n1(X(0))} 404Z`};
  const pr=(col,e,inner)=>[-1,1].map(s=>cloth(leg(s,e),col,(inner?inner(s):'')+fold(`M${100+s*(kx+KW)} 628Q${100+s*kx} 640 ${100+s*(kx-KW)} 630M${100+s*(kx+KW)} 650Q${100+s*(kx+4)} 656 ${100+s*(kx-4)} 652`,col,2.4,.6)+fold(`M${100+s*6} 452Q${100+s*20} 470 ${100+s*36} 466M${100+s*(ax+AW+6)} 796Q${100+s*ax} 806 ${100+s*(ax-AW-4)} 798`,col,2.2,.6),{x0:100+(s<0?-HP:0),x1:100+(s<0?6:HP+6),y0:400,y1:830})).join('');
  const bareLeg=col=>[-1,1].map(s=>{const d=leg(s,-2);return P_(d,lin(404,822,[[0,col],[1,shC(col,.4)]]))+`<g ${clip(d)}>`+P_(d,lin(0,0,[[0,'#fff',.1],[.5,shC(col,1),0],[1,shC(col,1),.6]],100+(s<0?-HP:0),100+(s<0?4:HP)))+LN(`M${100+s*(kx-6)} 634q6 5 12 0`,shC(col,1),1.4,.5)+`</g>`+P_(d,'none',col===sk?skL:lnC(col),1.4)}).join('');
  const shoe=(s,col,boot)=>{const X=v=>100+s*v,t=boot?742:808;let g='';
   if(boot)g+=cloth(`M${X(ax-AW-6)} ${t}Q${X(ax)} ${t+5} ${X(ax+AW+7)} ${t}L${X(ax+AW+6)} 822L${X(ax-AW-5)} 822Z`,col,LN(`M${X(ax-5)} 754l${s*10} 5M${X(ax-5)} 768l${s*10} 5M${X(ax-5)} 782l${s*10} 5M${X(ax-5)} 796l${s*10} 5`,ltC(col,.5),1.3,.5),{x0:X(ax)-20,x1:X(ax)+20,y0:t,y1:840});
   return g+cloth(`M${X(ax-AW-5)} ${boot?814:816}Q${X(ax)} ${boot?810:812} ${X(ax+AW+5)} ${boot?814:816}Q${X(ax+AW+13)} 832 ${X(ax+AW+12)} 846Q${X(ax)} 851 ${X(ax-AW-9)} 846Q${X(ax-AW-10)} 830 ${X(ax-AW-5)} ${boot?814:816}Z`,col,P_(`M${X(ax-AW-12)} 841H${X(ax+AW+16)}V852H${X(ax-AW-12)}Z`,lumC(col)>.7?'#c9c4d0':mixC(col,'#000',.45)),{x0:X(ax)-20,x1:X(ax)+20,y0:810,y1:850})};
  const shoes=()=>shoe(-1,lo.s||'#222',lo.boot)+shoe(1,lo.s||'#222',lo.boot);
  const skirtP=(top,hem,fl)=>symP([0,top],[[W*.6,top+1,W-4,top,W+1,top],[W+10,top+24,HP+3,top+40,HP+4,top+62],[HP+6+fl*.4,top+90,HP+fl,hem-40,HP+fl,hem],[HP*.6+fl*.6,hem+9,HP*.3,hem+11,0,hem+11]]);
  const pleats=(hem,fl,col)=>{let g='';for(let i=-4;i<=4;i++)if(i)g+=LN(`M${100+i*(W/4.6)} 350Q${100+i*(HP/4.4)} 410 ${100+i*((HP+fl)/4.3)} ${hem+10}`,shC(col,1),2,.8);return g};
  if(lo.t==='pants')legs+=shoes()+pr(lo.c,of==='suit'?3:2,lo.knee?s=>box(100+s*kx-15,618,30,40,lo.knee,8):lo.cargo?s=>box(100+s*(HP-12)-10,540,22,36,lo.c,2):null);
  else if(lo.t==='shorts'){legs+=bareLeg(sk);if(lo.sock)legs+=[-1,1].map(s=>cloth(`M${100+s*(kx-KW-1)} 668Q${100+s*kx} 674 ${100+s*(kx+KW+3)} 668L${100+s*(ax+AW+2)} 822H${100+s*(ax-AW-2)}Z`,lo.sock,'',{x0:100+s*kx-20,x1:100+s*kx+20,y0:660,y1:830})).join('');legs+=shoes()+cloth(symP([0,398],[[HP*.6,400,HP,402,HP+2,404],[HP+6,440,HP+7,500,HP+7,532],[HP*.7,538,12,538,6,532],[5,500,3,470,0,458]]),lo.c,fold('M108 462Q124 476 140 470M92 462Q76 476 60 470',lo.c,2.2),{x0:100-HP,x1:100+HP,y0:400,y1:540})}
  else if(lo.t==='skirt'){const st=lo.l||sk;legs+=bareLeg(lo.thigh?sk:st);if(lo.thigh)legs+=[-1,1].map(s=>cloth(`M${100+s*(kx-KW-3)} 596Q${100+s*kx} 603 ${100+s*(kx+KW+6)} 596L${100+s*(kx+KW+1)} 640L${100+s*(ax+AW+2)} 822H${100+s*(ax-AW-2)}L${100+s*(kx-KW-1)} 640Z`,st,LN(`M${100+s*(kx-KW-4)} 606Q${100+s*kx} 613 ${100+s*(kx+KW+8)} 606`,shC(st,1),1.6,.6),{x0:100+s*kx-22,x1:100+s*kx+22,y0:590,y1:830})).join('');
   legs+=shoes();const fl=lo.pencil?-4:34,hem=lo.pencil?596:540;legs+=cloth(skirtP(338,hem,fl),lo.c,lo.pencil?fold(`M100 560V604M${100-HP+6} 420Q${100-HP+20} 430 ${100-HP+34} 424`,lo.c,2):pleats(hem,fl,lo.c)+(lo.hem?LN(`M${100-HP-fl} ${hem-6}Q100 ${hem+14} ${100+HP+fl} ${hem-6}`,lo.hem,5):''),{x0:100-HP-fl,x1:100+HP+fl,y0:340,y1:hem+10})}
  else{legs+=shoes()+cloth(skirtP(338,818,of==='gown'?14:22),lo.c,fold(`M82 420Q74 620 70 820M118 420Q128 620 134 820M100 460Q102 640 98 826M${100-HP+4} 470Q${100-HP-2} 640 ${100-HP-6} 816`,lo.c,3,.6)+(lo.slit?P_('M126 620Q138 720 142 828L118 828Q124 720 126 620Z',sk):''),{x0:100-HP-20,x1:100+HP+20,y0:340,y1:830})}
 }

 /* ============ the neck and chest ============ */
 const neckD=symP([0,CY-26],[[NK,CY-26,NK-.6,CY-14,NK-1.4,CY+4],[NK-1.6,CY+14,NK+4,CY+22,NK+14,CY+25],[S-30,CY+29,S-10,CY+30,S-7,CY+42],[S-10,250,40,300,0,300]]);
 const neck=P_(neckD,lin(CY-20,300,[[0,skS],[.25,sk],[1,sk]]))+`<g ${clip(neckD)}>`+P_(`M${100-K.f.j-4} ${CY-40}L${100-NK-2} ${CY+9}Q100 ${CY+27} ${100+NK+2} ${CY+9}L${100+K.f.j+4} ${CY-40}Z`,skD,0,0,' opacity=".62"')+LN(`M${100-NK-16} ${CY+34}Q${100-18} ${CY+32} ${100-6} ${CY+39}M${100+NK+16} ${CY+34}Q${100+18} ${CY+32} ${100+6} ${CY+39}`,skD,1.6,.55)+LN(`M${100-5} ${CY+38}Q100 ${CY+42} ${100+5} ${CY+38}`,skD,1.4,.5)+(K.male?LN(`M97 ${CY+10}q3 4 6 0`,skD,1.6,.5):'')+`</g>`+LN(`M${n1(100-NK+1.4)} ${CY-8}Q${n1(100-NK+1.6)} ${CY+12} ${n1(100-NK-13)} ${CY+24}M${n1(100+NK-1.4)} ${CY-8}Q${n1(100+NK-1.6)} ${CY+12} ${n1(100+NK+13)} ${CY+24}`,skL,1.3);

 /* ============ clothes, top half ============ */
 let top='';const T=o.full?1:1,HEM=o.full||1?418:360;
 const shirtV=(col,dp,wd)=>P_(`M${100-(wd||20)} ${CY+18}L${100-(wd||20)-14} 424L${100+(wd||20)+14} 424L${100+(wd||20)} ${CY+18}Q100 ${CY+30} ${100-(wd||20)} ${CY+18}Z`,lin(190,424,[[0,col],[1,shC(col,.55)]]))+LN(`M100 ${CY+44}V424`,shC(col,1),1.2,.55);
 const collar=(col,sp)=>P_(`M${100-NK-3} ${CY+10}Q${100-NK+1} ${CY+22} 100 ${CY+36}L${100-14} ${CY+52+(sp||0)}L${100-NK-13} ${CY+28}Z`,ltC(col,.1),lnC(col),1.2)+P_(`M${100+NK+3} ${CY+10}Q${100+NK-1} ${CY+22} 100 ${CY+36}L${100+14} ${CY+52+(sp||0)}L${100+NK+13} ${CY+28}Z`,col,lnC(col),1.2);
 const lapel=(col,y,wd)=>P_(`M${100-NK-5} ${CY+9}L${100-NK-17} ${CY+34}L${100-wd} ${CY+58}L${100-wd+9} ${CY+61}L100 ${y}L${100-10} ${y-48}Q${100-22} ${CY+30} ${100-NK-5} ${CY+9}Z`,ltC(col,.08),lnC(col),1.3)+P_(`M${100+NK+5} ${CY+9}L${100+NK+17} ${CY+34}L${100+wd} ${CY+58}L${100+wd-9} ${CY+61}L100 ${y}L${100+10} ${y-48}Q${100+22} ${CY+30} ${100+NK+5} ${CY+9}Z`,shC(col,.25),lnC(col),1.3);
 const btn=(x1,y1,col,r)=>`<circle cx="${x1}" cy="${y1}" r="${r||2.4}" fill="${col}" stroke="${lnC(col)}" stroke-width=".7"/>`;
 const sideF=(col,e)=>fold(`M${100-W-(e||2)} 320Q${100-W+12} 327 ${100-W+24} 322M${100+W+(e||2)} 324Q${100+W-14} 333 ${100+W-28} 327M${100+W+(e||2)} 343Q${100+W-10} 349 ${100+W-19} 345`,col,2,.42)+fold(`M${100-S+12} 238Q${100-S+24} 251 ${100-S+36} 249M${100+S-12} 238Q${100+S-24} 251 ${100+S-36} 249`,col,2,.38);
 const jacketOpen=(col,e,ln,gapT,gapB)=>{// an open jacket over whatever is underneath
  const f=torso(e,NK+5,CY+12,CY+30,ln);const cut=`M${100-gapT} ${CY+8}L${100-gapB} ${ln+12}H${100+gapB}L${100+gapT} ${CY+8}Z`;
  const L=`M0 0H${100-gapT}Q${100-gapT+3} ${CY+60} ${100-gapB} ${ln+20}H0Z`,R2=`M300 0H${100+gapT}Q${100+gapT-3} ${CY+60} ${100+gapB} ${ln+20}H300Z`;
  const k1=clip(L),k2=clip(R2);const body=cloth(f,col,bust(col,.8)+sideF(col,e),{x0:100-S,x1:100+S});
  return`<g ${k1}>${body}</g><g ${k2}>${body}</g>`+LN(`M${100-gapT} ${CY+18}Q${100-gapT+3} ${CY+60} ${100-gapB} ${ln+4}M${100+gapT} ${CY+18}Q${100+gapT-3} ${CY+60} ${100+gapB} ${ln+4}`,lnC(col),1.5)};
 const inn=c.inn||'#e9e3da';
 if(of==='hoodie'){top+=cloth(torso(5,NK+9,CY+15,CY+30,HEM),oc,bust(oc,.7)+sideF(oc,5)+(['pockets','laptop'].includes(POSE)?'':P_(`M${100-W+4} 356L${100-W+18} 330H${100+W-18}L${100+W-4} 356L${100+W-6} 398H${100-W+6}Z`,shC(oc,.2),lnC(oc),1.2))+P_(`M20 ${HEM-12}H180V${HEM+12}H20Z`,shC(oc,.42))+LN(`M20 ${HEM-12}H180`,lnC(oc),1.1,.7));
  if(id==='wren')top+=P_('M96 240h8v9h9v8h-9v9h-8v-9h-9v-8h9Z','#f7f3ee','#b89a94',1);
  if(id==='marge')top+=`<text x="100" y="262" text-anchor="middle" font-size="15" font-family="VT323,monospace" fill="#ffd166" letter-spacing="1">CREW</text>`;
  // the hood, resting behind and round the neck
  top+=cloth(`M${100-NK-6} ${CY+4}Q${100-NK-30} ${CY+14} ${100-NK-26} ${CY+34}Q${100-22} ${CY+62} 100 ${CY+58}Q${100+22} ${CY+62} ${100+NK+26} ${CY+34}Q${100+NK+30} ${CY+14} ${100+NK+6} ${CY+4}Q${100+NK+4} ${CY+24} 100 ${CY+38}Q${100-NK-4} ${CY+24} ${100-NK-6} ${CY+4}Z`,shC(oc,.15),fold(`M${100-NK-16} ${CY+20}Q${100-24} ${CY+46} 100 ${CY+50}M${100+NK+16} ${CY+20}Q${100+24} ${CY+46} 100 ${CY+50}`,oc,2.6,.7),{y0:CY,y1:CY+66})+LN(`M88 ${CY+52}Q86 ${CY+72} 87 ${CY+92}M112 ${CY+52}Q114 ${CY+74} 113 ${CY+96}`,'#f4f0ea',2.6)+btn(87,CY+94,'#d9d4cc',2.2)+btn(113,CY+98,'#d9d4cc',2.2)}
 else if(of==='tee'){top+=cloth(torso(4,NK+8,CY+15,CY+32,HEM),oc,bust(oc,.8)+sideF(oc,4)+(id==='gary'?`<text x="100" y="262" text-anchor="middle" font-size="13" font-family="Chakra Petch,sans-serif" font-weight="700" fill="#e9e3da" opacity=".85">I</text><text x="100" y="278" text-anchor="middle" font-size="11" font-family="Chakra Petch,sans-serif" font-weight="700" fill="#e9e3da" opacity=".85">TURNED IT OFF</text><text x="100" y="291" text-anchor="middle" font-size="11" font-family="Chakra Petch,sans-serif" font-weight="700" fill="#e9e3da" opacity=".85">AND ON AGAIN</text>`:LN('M70 268L84 254L98 274L112 250L130 266',c.col,4,.85)+LN('M74 282H126',c.col,2,.4))+P_(`M20 ${HEM-3}H180V${HEM+8}H20Z`,shC(oc,.4)))+LN(`M${100-NK-8} ${CY+15}Q${100-12} ${CY+37} 100 ${CY+37}Q${100+12} ${CY+37} ${100+NK+8} ${CY+15}`,shC(oc,.6),3.4)+LN(`M${100-NK-8} ${CY+15}Q${100-12} ${CY+35} 100 ${CY+35}Q${100+12} ${CY+35} ${100+NK+8} ${CY+15}`,lnC(oc),1)}
 else if(of==='tank'){const v='#f1ede6';top+=cloth(symP([0,CY+48],[[16,CY+48,24,CY+30,27,CY+20],[S-27,CY+24],[S-26,226,S-20,240,S-9+U0*6,250],[S-7+U0*7,264,W+6,296,W+1,316],[W+1,330,W+6,346,W+9,356],[W*.6,360,W*.3,362,0,362]]),v,bust(v)+sideF(v,1),{y1:360})+cloth(symP([0,344],[[W*.6,344,W,342,W+7,340],[W+18,356,HP+6,372,HP+7,392],[HP*.7,400,HP*.3,404,0,404]]),oc,fold('M70 356Q100 372 132 354M66 372Q100 388 138 370',oc,2.6),{y0:336,y1:410})+cloth('M88 362Q78 392 70 424Q80 430 90 424Q98 394 102 366ZM104 362Q118 390 128 420Q120 430 108 426Q100 396 96 366Z',shC(oc,.12),'',{y0:356,y1:430})}
 else if(of==='gown'){top+=cloth(symP([0,238],[[14,226,30,222,S-22,230],[S-10,226,S-2,222,S+3,220],[S+6,230,S+3,242,S-3,248],[S-6+U0*7,258,S-7+U0*8,266,S-8+U0*7,274],[W+7,296,W,314,W,330],[W+3,352,HP+2,380,HP+3,418],[HP*.6,422,HP*.3,423,0,423]]),oc,bust('#5a4a68',1.5)+sideF(oc,1)+LN('M80 330Q84 380 78 420M120 330Q118 380 124 420','#7a6a8a',3,.35),{y1:430})+LN(`M${100-S-2} 224Q${100-34} 236 100 242Q${100+34} 236 ${100+S+2} 224`,'#6a5a7a',2,.6)}
 else if(of==='turtle'){top+=cloth(torso(2,NK+3,CY+10,CY+22,HEM),oc,bust('#5a5868',1.2)+sideF(oc,2)+LN(`M74 300Q72 350 76 410M126 300Q128 350 124 410`,'#5a5668',2,.3))+cloth(symP([0,CY-6],[[NK-4,CY-5,NK+1,CY-7,NK+2,CY-10],[NK+3,CY,NK+4,CY+10,NK+8,CY+20],[NK,CY+28,8,CY+30,0,CY+30]]),oc,LN([-14,-7,0,7,14].map(v=>`M${100+v} ${CY-6}Q${100+v*1.1} ${CY+10} ${100+v*1.3} ${CY+28}`).join(''),'#6a6678',1.2,.35)+LN(`M${100-NK-4} ${CY+4}Q100 ${CY+12} ${100+NK+4} ${CY+4}`,'#000',2.4,.35),{y0:CY-10,y1:CY+34,x0:100-NK-6,x1:100+NK+6})}
 else if(of==='blazer'||of==='suit'){const sh=id==='delphine'?'#eadfd0':id==='noor'?'#efe6d6':id==='hart'?'#dcd8d0':'#f3f2f0';const tee=id==='priya';
  top+=shirtV(sh)+(tee?LN(`M${100-NK-6} ${CY+16}Q100 ${CY+42} ${100+NK+6} ${CY+16}`,shC(sh,.8),1.6):collar(sh,id==='delphine'?8:0));
  if(acc.includes('tie')){const tc=id==='victor'?'#aeb6c6':id==='ashgrove'?'#b8bcc8':'#7c1f2c';top+=P_(`M95 ${CY+34}H105L107 ${CY+42}L103 ${CY+48}L110 ${CY+116}L100 ${CY+128}L90 ${CY+116}L97 ${CY+48}L93 ${CY+42}Z`,lin(CY+34,CY+128,[[0,ltC(tc,.2)],[1,shC(tc,.6)]]),lnC(tc),1.2)+LN(`M96 ${CY+48}L105 ${CY+60}M94 ${CY+66}L107 ${CY+82}M92 ${CY+88}L108 ${CY+106}`,ltC(tc,.45),1.4,.4)}
  if(id==='ashgrove')top+=P_(`M${100-26} ${CY+60}L100 ${CY+100}L${100+26} ${CY+60}L${100+34} 420H${100-34}Z`,'#33333a','#16161c',1.2)+btn(100,CY+116,'#8a8a94')+btn(100,CY+134,'#8a8a94')+btn(100,CY+152,'#8a8a94');
  top+=jacketOpen(oc,3,HEM+4,NK+3,of==='suit'?6:8)+lapel(oc,CY+128,NK+22)+btn(100+(of==='suit'?4:0)-2,CY+140,mixC(oc,'#000',.3),3)+(of==='suit'?btn(102,CY+162,mixC(oc,'#000',.3),3):'')+LN(`M${100+W-34} 366h24M${100-W+10} 366h24`,lnC(oc),1.8,.8)+LN(`M${100+30} 262h18`,lnC(oc),1.6,.7);
  if(id==='victor')top+=`<circle cx="${100+NK+14}" cy="${CY+50}" r="3.200" fill="#7cc4ff" stroke="#e8f0ff" stroke-width="1"/>`;
  if(id==='krall')top+=LN(`M${100+K.f.w} 132Q${100+K.f.w+6} 150 ${100+NK+8} ${CY+20}`,'#d8d8e0',1.4)}
 else if(of==='jacket'){const j=id==='juno',it=j?'#9b59ff':'#1c1820';top+=cloth(torso(1,NK+(j?6:12),CY+(j?14:17),CY+(j?34:46),HEM),it,bust(it,j?1:1.6)+sideF(it,1),{});
  if(j)top+=`<path d="M100 252c-6 -9 -18 -4 -14 6c2 6 9 9 14 14c5 -5 12 -8 14 -14c4 -10 -8 -15 -14 -6Z" fill="#ff8fc8"/>`;
  const ln=j?330:398;top+=jacketOpen(oc,3,ln,NK+10,j?34:24);
  if(j)top+=LN(`M${100-NK-10} ${CY+20}Q${100-NK-7} ${CY+60} 66 ${ln+4}M${100+NK+10} ${CY+20}Q${100+NK+7} ${CY+60} 134 ${ln+4}M${100-W-6} ${ln}H66M134 ${ln}H${100+W+6}`,'#ff8fc8',3.4)+cloth(`M${100-NK-4} ${CY-4}Q${100-NK-16} ${CY+6} ${100-NK-14} ${CY+26}L${100-NK+4} ${CY+34}Q${100-NK-2} ${CY+16} ${100-NK-4} ${CY-4}ZM${100+NK+4} ${CY-4}Q${100+NK+16} ${CY+6} ${100+NK+14} ${CY+26}L${100+NK-4} ${CY+34}Q${100+NK+2} ${CY+16} ${100+NK+4} ${CY-4}Z`,oc,'',{y0:CY,y1:CY+36})+`<rect x="${100+34}" y="246" width="20" height="8" rx="2" fill="#ff8fc8"/>`;
  else top+=P_(`M${100-NK-5} ${CY+7}L${100-NK-22} ${CY+32}L${100-NK-12} ${CY+66}L${100-NK+4} ${CY+44}Z`,ltC(oc,.1),lnC(oc),1.4)+P_(`M${100+NK+5} ${CY+7}L${100+NK+22} ${CY+32}L${100+NK+12} ${CY+66}L${100+NK-4} ${CY+44}Z`,shC(oc,.2),lnC(oc),1.4)+LN(`M${100-NK-8} ${CY+58}L76 402M${100+NK+8} ${CY+58}L124 402`,'#a8a4b4',1.8,.8)+LN(`M${100-S+16} 262L${100-S+34} 276M${100+S-16} 270L${100+S-36} 282`,'#b0acbc',1.8,.6)+btn(100-NK-14,CY+38,'#b0acbc',1.7)+btn(100+NK+14,CY+38,'#b0acbc',1.7)+LN(`M${100-S+22} 214Q${100-S+16} 240 ${100-S+22} 262`,'#8a84a0',2.4,.4)}
 else if(of==='cardigan'){top+=cloth(torso(1,NK+7,CY+14,CY+34,HEM),inn,bust(inn)+LN(`M100 ${CY+36}V420`,shC(inn,1),1.4,.7),{})+collar(inn)+jacketOpen(oc,4,HEM-4,NK+10,16)+LN(`M${100-NK-9} ${CY+18}Q${100-NK-5} ${CY+60} 84 ${HEM}M${100+NK+9} ${CY+18}Q${100+NK+5} ${CY+60} 116 ${HEM}`,ltC(oc,.16),4.4)+[262,292,322,352,382].map((y,i)=>btn(118+i*-.6,y,id==='astrid'?'#e8c878':'#8a6a48',2.6)).join('')+LN(`M${100-W+6} 366v26h26v-26M${100+W-6} 366v26h-26v-26`,lnC(oc),1.2,.55);
  if(id==='astrid'){const st=(x1,y1,r)=>`<path d="M${x1} ${y1-r}L${x1+r*.28} ${y1-r*.28}L${x1+r} ${y1}L${x1+r*.28} ${y1+r*.28}L${x1} ${y1+r}L${x1-r*.28} ${y1+r*.28}L${x1-r} ${y1}L${x1-r*.28} ${y1-r*.28}Z" fill="#f0cf82"/>`;top+=[[50,216,3.4],[62,238,2.4],[46,256,2.8],[66,272,3.4],[56,300,2.4],[70,330,3],[152,214,2.8],[138,236,3.4],[154,254,2.4],[136,278,2.8],[146,304,3.4],[132,336,2.6],[60,352,3],[144,362,2.8]].map(a=>st(...a)).join('')+LN('M50 216L62 238L46 256L66 272M152 214L138 236L154 254','#f0cf82',.8,.5)}
  if(id==='pam')top+=`<g transform="translate(${100-NK-17} ${CY+52}) scale(1.150)"><path d="M0 -2C-5 -12 -17 -10 -15 -2C-13 5 -5 4 0 1C5 4 13 5 15 -2C17 -10 5 -12 0 -2ZM0 1C-6 4 -9 10 -5 12C-2 13 0 7 0 4C0 7 2 13 5 12C9 10 6 4 0 1Z" fill="#d8c9a0" stroke="#6a5636" stroke-width="1"/><ellipse cx="0" cy="2" rx="1.500" ry="6" fill="#6a5636"/></g>`}
 else if(of==='trench'){const st='#f2ede2';top+=cloth(torso(0,NK+8,CY+15,CY+30,HEM),st,[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i=>LN(`M30 ${CY+36+i*17}Q100 ${CY+44+i*17} 170 ${CY+36+i*17}`,'#2c3a5c',4.4,.85)).join('')+bust(st),{})+jacketOpen(oc,6,HEM+6,NK+13,22);
  top+=P_(`M${100-NK-6} ${CY+4}Q${100-NK-26} ${CY+16} ${100-NK-28} ${CY+40}L${100-NK-30} ${CY+62}L${100-NK-14} ${CY+70}L${100-NK+4} ${CY+50}Q${100-NK-4} ${CY+24} ${100-NK-6} ${CY+4}Z`,ltC(oc,.12),lnC(oc),1.4)+P_(`M${100+NK+6} ${CY+4}Q${100+NK+26} ${CY+16} ${100+NK+28} ${CY+40}L${100+NK+30} ${CY+62}L${100+NK+14} ${CY+70}L${100+NK-4} ${CY+50}Q${100+NK+4} ${CY+24} ${100+NK+6} ${CY+4}Z`,shC(oc,.2),lnC(oc),1.4)+[290,330].map(y=>btn(100-36,y,'#5a4426',3.4)+btn(100+36,y,'#5a4426',3.4)).join('')+cloth(`M${100-W-10} 344Q100 360 ${100+W+10} 344L${100+W+11} 358Q100 374 ${100-W-11} 358Z`,shC(oc,.35),'',{y0:340,y1:372})+LN(`M${100-S+8} 214h18M${100+S-26} 214h18`,lnC(oc),3,.4)}
 else if(of==='hivis'){const t2='#26262e',v=oc==='#d8f03a'||!oc?'#e2f23c':'#e2f23c';top+=cloth(torso(2,NK+8,CY+15,CY+32,HEM),t2,bust('#5a5868',1.2)+sideF(t2,2))+LN(`M${100-NK-8} ${CY+15}Q${100-12} ${CY+35} 100 ${CY+35}Q${100+12} ${CY+35} ${100+NK+8} ${CY+15}`,'#0c0c12',2)+jacketOpen(v,4,HEM-22,NK+16,16)+[270,318].map(y=>`<g ${clip(torso(4,NK+5,CY+12,CY+30,HEM-22))}><path d="M20 ${y}Q${100-40} ${y+8} ${100-20} ${y+8}V${y+22}Q${100-40} ${y+22} 20 ${y+14}ZM180 ${y}Q${100+40} ${y+8} ${100+20} ${y+8}V${y+22}Q${100+40} ${y+22} 180 ${y+14}Z" fill="#e6e8f2" stroke="#9a9eb0" stroke-width="1"/></g>`).join('')+LN(`M${100-NK-15} ${CY+20}Q${100-NK-12} ${CY+60} 84 ${HEM-20}M${100+NK+15} ${CY+20}Q${100+NK+12} ${CY+60} 116 ${HEM-20}`,'#f08a2c',3.4)+`<rect x="126" y="236" width="24" height="14" rx="2" fill="#f7f7f2" stroke="#8a8a94" stroke-width=".8"/><text x="138" y="247" text-anchor="middle" font-size="10" font-weight="700" font-family="Chakra Petch,sans-serif" fill="#1a1a24">NOC</text>`}
 else if(of==='vest'){top+=cloth(torso(2,NK+5,CY+13,CY+34,HEM),oc,sideF(oc,2))+`<g>`+cloth(symP([0,CY+92],[[8,CY+78,NK+2,CY+50,NK+15,CY+24],[S-24,CY+30,S-20,CY+30,S-20,CY+32],[S-24,232,S-16,244,S-9+U0*7,256],[S-7+U0*7,276,W+6,298,W+2,318],[W+2,338,W+10,356,W+14,372],[W*.8,384,18,388,0,398]]),'#1c1922',bust('#6a6478',1.3)+sideF('#1c1922',1)+LN('M100 268V396','#000',1.6,.8),{y1:400})+[290,312,334,356].map(y=>btn(104,y,'#c9a24a',2.4)).join('')+`</g>`+collar(oc,4)+P_(`M92 ${CY+38}L100 ${CY+44}L108 ${CY+38}L112 ${CY+50}L100 ${CY+47}L88 ${CY+50}Z`,'#7a1f2b','#3a0c14',1);
  top+=cloth(`M${100-S+6} 200Q${100-S+22} 190 ${100-S+34} 200L${100-S+40} 300L${100-S+16} 304Z`,'#efe9dc',LN(`M${100-S+14} 214L${100-S+22} 300M${100-S+30} 208L${100-S+36} 298`,'#b8564e',2.4,.5),{x0:100-S,x1:100-S+44,y0:190,y1:304})}
 else if(of==='overalls'){const dn='#6a8ab0';top+=cloth(torso(3,NK+8,CY+15,CY+32,HEM),oc,bust(oc)+sideF(oc,3))+LN(`M${100-NK-8} ${CY+15}Q${100-12} ${CY+35} 100 ${CY+35}Q${100+12} ${CY+35} ${100+NK+8} ${CY+15}`,shC(oc,.9),2.6)+cloth(`M${100-NK-22} ${CY+22}L${100-NK-9} ${CY+22}L${100-26} 262H${100-44}ZM${100+NK+22} ${CY+22}L${100+NK+9} ${CY+22}L${100+26} 262H${100+44}Z`,dn,'',{y0:195,y1:262})+cloth(symP([0,252],[[20,252,40,252,45,250],[47,280,W-2,312,W+4,330],[W+10,350,HP+8,376,HP+9,424],[HP*.6,428,HP*.3,430,0,430]]),dn,LN('M57 256H143','#d8c08a',1.4,.8)+box(76,274,48,36,dn,4)+LN('M80 278H120V304Q100 312 80 304Z','#d8c08a',1.1,.8)+LN('M88 274V262M94 274V258','#8a8a94',3)+LN('M88 262v-6','#c0283a',4)+sideF(dn,6),{y0:250,y1:430})+btn(66,262,'#e8c060',3.6)+btn(134,262,'#e8c060',3.6)}
 else if(of==='coveralls'){top+=cloth(torso(4,NK+8,CY+13,CY+30,HEM),oc,bust(oc)+sideF(oc,4))}
 else if(of==='varsity'){top+=cloth(torso(4,NK+4,CY+12,CY+26,HEM-30),oc,bust(oc,.8)+sideF(oc,4)+P_(`M20 ${HEM-44}H180V${HEM-20}H20Z`,'#f0ede8')+LN(`M20 ${HEM-38}H180M20 ${HEM-30}H180`,oc,3),{})+LN(`M100 ${CY+30}V${HEM-30}`,lnC(oc),1.6)+[262,292,322,352].map(y=>btn(106,y,'#f4f1ea',3)).join('')+`<text x="64" y="280" font-size="40" font-family="Georgia,serif" font-weight="bold" fill="#f6f2ea" stroke="${lnC(oc)}" stroke-width=".8">Y</text>`+cloth(symP([0,CY+16],[[NK-6,CY+14,NK,CY+8,NK+2,CY+2],[NK+8,CY+4,NK+12,CY+10,NK+13,CY+18],[NK+4,CY+34,12,CY+38,0,CY+40]]),'#f0ede8',LN(`M${100-NK-9} ${CY+14}Q${100-14} ${CY+32} 100 ${CY+34}Q${100+14} ${CY+32} ${100+NK+9} ${CY+14}`,oc,3.4),{y0:CY,y1:CY+40})}
 else if(of==='garden'){const ap='#75865a';top+=cloth(torso(4,NK+6,CY+14,CY+40,HEM),oc,bust(oc)+sideF(oc,4)+LN(`M100 ${CY+42}V420`,shC(oc,1),1.4,.6))+collar(oc,2)+btn(100,CY+54,'#c8b890',2.2)+cloth(`M${100-NK-20} ${CY+24}L${100-NK-11} ${CY+24}L${100-22} 250H${100-36}ZM${100+NK+20} ${CY+24}L${100+NK+11} ${CY+24}L${100+22} 250H${100+36}Z`,ap,'',{y0:195,y1:250})+cloth(symP([0,242],[[16,242,34,242,38,240],[40,280,W-6,310,W+3,330],[W+10,352,HP+4,380,HP+5,430],[HP*.6,434,HP*.3,436,0,436]]),ap,box(74,320,52,42,ap,4)+LN('M84 322l3 -18M92 322l-2 -22M116 322l-2 -16','#4a8a3a',3)+LN('M87 304q-7 -4 -8 -10q8 1 8 10M90 300q6 -5 7 -11q-8 2 -7 11','#5fa048',2)+sideF(ap,4),{y0:240,y1:436})+LN(`M${100-W-4} 334Q100 348 ${100+W+4} 334`,shC(ap,.9),3)}
 else if(of==='coat'){top+=cloth(torso(7,NK+8,CY+12,CY+30,HEM+4),oc,bust(oc,.7)+sideF(oc,7)+LN(`M100 ${CY+100}V440`,lnC(oc),1.6))+lapel(oc,CY+116,NK+26)+[312,346,380].map(y=>btn(90,y,'#2a2622',3.4)).join('')}
 else if(of==='armor'){const nb='#232b44';top+=cloth(torso(1,NK+2,CY+4,CY+18,HEM),nb,sideF(nb,1))+cloth(symP([0,214],[[18,212,34,204,S-22,208],[S-14,226,S-12,246,S-8,262],[S-14,290,W+2,302,W-2,322],[30,332,14,338,0,344]]),'#33406a',LN('M100 214V342','#0c1020',2)+LN('M66 226Q84 262 100 262Q116 262 134 226','#2bf0ff',3.4)+LN('M74 300L100 316L126 300','#2bf0ff',3)+bust('#5a6a9a',1.2),{y0:204,y1:344})+`<path d="M100 236l10 6v12l-10 6l-10 -6v-12Z" fill="#ff5fb0" stroke="#ffd0ea" stroke-width="1.200"/>`+cloth(`M${100-S-16} 236Q${100-S-14} 196 ${100-S+20} 192Q${100-S+30} 200 ${100-S+28} 216Q${100-S+8} 220 ${100-S-16} 236ZM${100+S+16} 236Q${100+S+14} 196 ${100+S-20} 192Q${100+S-30} 200 ${100+S-28} 216Q${100+S-8} 220 ${100+S+16} 236Z`,'#2bd0e0','',{y0:190,y1:240})+cloth(`M${100-W-4} 352Q100 366 ${100+W+4} 352L${100+W+10} 376Q100 392 ${100-W-10} 376Z`,'#33406a',LN('M40 366Q100 384 160 366','#2bf0ff',3),{y0:350,y1:392})}
 else if(of==='apron'){top+=cloth(torso(2,NK+8,CY+15,CY+32,HEM),oc,bust(oc)+sideF(oc,2))+cloth(symP([0,234],[[20,234,34,234,38,232],[42,280,W-4,310,W+4,334],[W+10,360,HP+4,390,HP+5,440],[HP*.6,444,HP*.3,446,0,446]]),'#f4efe6',LN('M78 290H122','#d8cfc0',2),{y0:230,y1:446})+LN(`M66 236L${100-NK-6} ${CY+20}M134 236L${100+NK+6} ${CY+20}`,'#f4efe6',6)}
 if(o.full&&(of==='trench'||of==='coat')){const d=of==='trench'?symP([22,392],[[HP*.6,400,HP,398,HP+8,400],[HP+14,460,HP+22,540,HP+26,600],[HP*.8,612,40,612,30,608]]):symP([0,396],[[HP*.6,400,HP,398,HP+8,400],[HP+12,440,HP+17,500,HP+19,548],[HP*.7,560,HP*.3,562,0,562]]);if(of==='trench'){const mk=(s2)=>`M${100+s2*18} 396L${100+s2*(HP+8)} 398Q${100+s2*(HP+18)} 500 ${100+s2*(HP+25)} 602Q${100+s2*52} 614 ${100+s2*26} 606Q${100+s2*16} 500 ${100+s2*18} 396Z`;legs+=[-1,1].map(s2=>cloth(mk(s2),oc,fold(`M${100+s2*48} 420Q${100+s2*52} 510 ${100+s2*50} 606`,oc,2.6,.6),{y0:390,y1:610,x0:100-HP-20,x1:100+HP+20})).join('')}else legs+=cloth(d,oc,fold('M100 400V560M66 420Q62 490 60 556M134 420Q138 490 140 556',oc,2.4,.6),{y0:390,y1:560,x0:100-HP-16,x1:100+HP+16})}
 /* pockets drawn over the hands that are in them */
 let over='';if(POSE==='pockets'||POSE==='bib'){if(of==='hoodie')over=cloth(`M${100-W+16} 338Q${100-W+4} 352 ${100-W+4} 366L${100-W+7} 402H${100+W-7}L${100+W-4} 366Q${100+W-4} 352 ${100+W-16} 338Z`,shC(oc,.16),fold(`M${100-W+18} 340Q${100-W+8} 354 ${100-W+8} 368M${100+W-18} 340Q${100+W-8} 354 ${100+W-8} 368`,oc,2.4,.8)+LN(`M${100-W+12} 396H${100+W-12}`,shC(oc,1),1.2,.6),{y0:330,y1:404});else if(of==='overalls')over=cloth('M66 330H134L138 384Q100 394 62 384Z','#6a8ab0',LN('M70 335H130','#d8c08a',1.2,.8)+fold('M72 340Q84 350 82 366M128 340Q116 350 118 366','#6a8ab0',2.2,.7),{y0:326,y1:392});else over=[-1,1].map(s2=>P_(`M${100+s2*(W-2)} 356L${100+s2*(W-34)} 372L${100+s2*(W-30)} 392L${100+s2*(W+6)} 384Z`,shC(oc,.22),lnC(oc),1.3)).join('')}
 if(POSE==='pocket')over=P_(`M${100+HP-1} 392L${100+HP-34} 402L${100+HP-32} 424L${100+HP+3} 420Z`,shC(oc,.22),lnC(oc),1.2);
 /* lanyards: the con's red one with the board badge, staff passes, a journalist's */
 const LY={victor:0,mira:0,vesper:0,ellie:0,ellie2:0,fern:0,wren:0,bea:0,pia:0,krall:0,pike:'#2a5aa8',ashgrove:0,jonah:0,linda:'#5a5a6a',gary:'#5a5a6a',hart:0,nell:0,marge:'#ffd166',sunny:'#1a1a24',saoirse:'#2a2a34',delphine:'#2f7ac8',rin:'#2a5aa8',noor:'#ff9a3c'}[id];const ly=o.ly!==undefined?o.ly:LY===undefined?'#ff4a5e':LY;
 let lan='';if(ly&&!['laptop','folder','tablet','clipboard'].includes(POSE)){const by=POSE==='cross'?258:of==='armor'?0:268,bx=of==='varsity'?118:100;if(by){lan+=LN(`M${100-NK-7} ${CY+13}Q${100-NK-2} ${CY+60} ${bx-3} ${by}M${100+NK+7} ${CY+13}Q${100+NK+2} ${CY+60} ${bx+3} ${by}`,lnC(ly),5)+LN(`M${100-NK-7} ${CY+13}Q${100-NK-2} ${CY+60} ${bx-3} ${by}M${100+NK+7} ${CY+13}Q${100+NK+2} ${CY+60} ${bx+3} ${by}`,ly,3.2);
  const con=ly==='#ff4a5e'||ly==='#ffd166';lan+=con?`<circle cx="${bx}" cy="${by+17}" r="14" fill="#17281f" stroke="#0a120e" stroke-width="1.200"/><circle cx="${bx}" cy="${by+17}" r="11" fill="none" stroke="#3c6a50" stroke-width="1"/><path d="M${bx-7} ${by+13}h5l3 5h6M${bx-6} ${by+22}h4l3 -3" stroke="#c9a24a" stroke-width="1" fill="none"/><circle cx="${bx+4}" cy="${by+11}" r="2.600" fill="#7cd8ff"/><circle cx="${bx+4}" cy="${by+11}" r="5" fill="#7cd8ff" opacity=".28"/><rect x="${bx-5}" y="${by-3}" width="10" height="6" rx="2" fill="#a8acb8"/>`:`<rect x="${bx-11}" y="${by}" width="22" height="30" rx="2" fill="#f4f2ee" stroke="#7a7884" stroke-width="1"/><rect x="${bx-11}" y="${by}" width="22" height="7" rx="2" fill="${ly}"/><rect x="${bx-7}" y="${by+10}" width="9" height="11" fill="#b8b4c0"/>`+LN(`M${bx+4} ${by+13}h4M${bx+4} ${by+17}h4M${bx-7} ${by+25}h14`,'#8a8694',1.2);
  if(id==='marge')lan+=['#ff5d73','#7cc4ff','#8affc1','#c9b6ff'].map((q,i)=>`<rect x="${bx-9}" y="${by+31+i*7}" width="18" height="6" fill="${q}" stroke="#0003"/>`).join('')}}

 /* ============ the head ============ */
 const F=K.f,w=F.w,jw=F.j,ch=F.c,q=F.q||0;
 const faceD=symP([0,58],[[w*.55,58,w*.96,72,w,102],[w+.8,114,w+.4,124,w-1,132],[w-2.2+q,141,jw+3.6+q*1.6,CY-27+q*4,jw-1.4+q*1.6,CY-19.5+q*5],[jw-6.4+q*2.4,CY-12+q*5,ch+9-q*1.5,CY-3.6+q*1.2,ch,CY-1],[ch*.5,CY+.6,ch*.25,CY+.7,0,CY+.7]]);
 const fk=clip(faceD);
 const FRNT=c.style==='hijab';
 let face='';
 if(!FRNT)for(const s of[-1,1]){const ex=100+s*(w+1.5);face+=P_(`M${n1(ex-s*3)} 112Q${n1(ex+s*6)} 106 ${n1(ex+s*7)} 118Q${n1(ex+s*7)} 130 ${n1(ex+s*1)} 137Q${n1(ex-s*3)} 138 ${n1(ex-s*4)} 132Z`,lin(106,138,[[0,sk],[1,skS]]),skL,1.2)+LN(`M${n1(ex+s*.5)} 115Q${n1(ex+s*5)} 113 ${n1(ex+s*4.4)} 121Q${n1(ex+s*3)} 126 ${n1(ex+s*.5)} 126`,skD,1.1,.7)}
 face+=P_(faceD,rad(94,108,86,[[0,skH],[.42,sk],[.8,sk],[1,skS]]));
 face+=`<g ${fk}>`;
 // side light and cheek colour
 face+=P_(`M${100+w*.42} 60Q${100+w*1.02} 110 ${100+jw*.5} ${CY}L160 ${CY}V60Z`,lin(0,0,[[0,skS,0],[1,skD,.55]],100+w*.45,100+w));
 const bl=(E.bl||0)+(K.blush||0)*.6+(K.male?0:.16);const blc=lumC(sk)<.42?'#c0403c':'#f0605c';
 for(const s of[-1,1])face+=`<ellipse cx="${100+s*(w-13)}" cy="142" rx="13" ry="7.500" fill="${rad(100+s*(w-13),142,13,[[0,blc,.5*Math.min(1,bl)],[1,blc,0]],`translate(0 ${n1(142*.42)}) scale(1 .58)`)}"/>`;
 if(E.bl>=1)for(const s of[-1,1])face+=LN(`M${100+s*(w-18)} 144l2.600 -4.500M${100+s*(w-13)} 144l2.600 -4.500M${100+s*(w-8)} 144l2.600 -4.500`,blc,1,.55);
 // age: only what the light would catch
 const ag=K.age||0;if(ag){face+=LN(`M${100-jw*.52} 137Q${100-jw*.66} 145 ${100-jw*.6} 153M${100+jw*.52} 137Q${100+jw*.66} 145 ${100+jw*.6} 153`,skD,1.3,Math.min(.75,.3*ag));if(ag>1.3)face+=LN('M86 86Q100 83 114 86M89 92Q100 90 111 92',skD,1.1,.26*ag);if(ag>1.8)face+=LN(`M${100-jw+2} 156Q${100-jw+8} 164 ${100-ch-8} ${CY-7}M${100+jw-2} 156Q${100+jw-8} 164 ${100+ch+8} ${CY-7}`,skD,1.3,.22*ag)}
 if(acc.includes('stubble'))face+=P_(`M${100-w} 126Q${100-w+5} ${CY-22} 100 ${CY-8}Q${100+w-5} ${CY-22} ${100+w} 126L${100+w} ${CY+4}H${100-w}Z`,lin(124,CY,[[0,mixC(hr,'#4a4048',.5),0],[.35,mixC(hr,'#4a4048',.5),.16],[1,mixC(hr,'#4a4048',.5),.24]]));
 if(acc.includes('freckles')){let g='';const r2=seedR(id+'f');for(let i=0;i<26;i++){const s=r2()<.5?-1:1,a=r2();g+=`<circle cx="${n1(100+s*(6+a*a*24))}" cy="${n1(131+r2()*11-(a*3))}" r="${n1(.55+r2()*.5)}"/>`}face+=`<g fill="${mixC(mulC(sk,'#c07048'),'#8a4a28',.3)}" opacity=".6">${g}</g>`}
 face+='</g>';

 /* ---- nose ---- */
 const NS={soft:[2.6,138,3.4],button:[2,136.5,2.6],sharp:[2,139,2.6],broad:[4.2,138,5],strong:[2.8,140,3.6]}[K.n]||[2.6,138,3.4],ny=NS[1];
 face+=P_(`M${100-1.5} 118Q${100-3.4} 128 ${100-NS[0]-1} ${ny-2}Q${100} ${ny+4} ${100+NS[0]+1} ${ny-2}Q102 128 101.500 118Z`,skH,0,0,` opacity="${lumC(sk)<.4?.2:.34}"`);
 face+=LN(`M${100-NS[2]} ${ny}q${NS[2]*.35} 2.200 ${NS[2]*.8} .6M${100+NS[2]} ${ny}q${-NS[2]*.35} 2.200 ${-NS[2]*.8} .6`,K.n==='button'?skD:skL,1.05,K.n==='button'?.75:.55);
 if(K.n==='sharp'||K.n==='strong'||K.male)face+=LN(`M${100+2.4+(K.n==='strong'?.8:0)} 119Q${100+3.6} 129 ${100+NS[0]+1.4} ${ny-2}`,skD,1.3,K.male?.55:.4);
 if(K.n==='broad')face+=LN(`M${100-NS[2]-1.5} ${ny-3}q-1.600 2.600 .4 4M${100+NS[2]+1.5} ${ny-3}q1.600 2.600 -.4 4`,skD,1.2,.7);
 face+=`<ellipse cx="99" cy="${ny-3.6}" rx="1.700" ry="1.200" fill="#fff" opacity=".35"/>`;

 /* ---- eyes ---- */
 const Ey=K.e,EW=Ey.w*(K.male?1:1.05),EH=Ey.h*(K.male?1.04:1.12),ED=Ey.d||20.5,EYY=121,ec=c.eye,dkL=K.male?mixC(lumC(hr)>.45?mulC(hr,'#5a4438'):hr,'#1a0f12',.55):mixC(mulC(hr,'#4a3038'),'#120a0e',lumC(hr)>.4?.65:.4),lashC=Ey.lc?mixC(Ey.lc,'#1a0a14',.55):dkL;
 const shape={round:[1,0,0],almond:[.92,0,-1],narrow:[.86,.4,-.6],sleepy:[.8,1.2,.2],cat:[.92,.2,-2],droop:[1,-.4,1.6],kind:[.95,0,.8]}[Ey.k]||[1,0,0];
 let eyesO='',eyesC='',browG='';
 for(const s of[-1,1]){const cx=100+s*ED,cy=EYY,Q=(px,py)=>`${n1(cx+s*px)} ${n1(cy+py)}`;
  const up=EH*1.06*shape[0]*E.up,lw=EH*.72*(1-(E.lo||0)*.8),til=(Ey.t||0)+0,yi=1.4+(E.in||0)*.4,yo=-til+shape[2]*.6+(E.ou||0)*.4,ai=(E.in||0),ao=(E.ou||0)+shape[1];
  const uc=(dy)=>`C${Q(-EW*.62,-up*1.18+ai+dy)} ${Q(EW*.34,-up*1.3+ao*.6+dy)} ${Q(EW,yo+dy)}`;
  const white=`M${Q(-EW,yi)}${uc(0)}C${Q(EW*.74,lw*.98)} ${Q(-EW*.42,lw*1.22)} ${Q(-EW,yi)}Z`;
  const ek=clip(white),ir=(EH*.4+3.7)*(E.ir||1)*(K.male?.84:1),ix=cx+(E.ix||0)+(K.lx||0),iy=cy-.6+(E.iy||0);
  let g=`<g ${ek}>`+P_(white,'#fdfaf7')+P_(`M${Q(-EW-1,yi-9)}${uc(-6)}L${Q(EW,yo+1)}C${Q(EW*.34,-up*1.3+ao*.6+4.6)} ${Q(-EW*.62,-up*1.18+ai+4.6)} ${Q(-EW,yi+1.5)}Z`,'#8a7a9a',0,0,' opacity=".34"');
  const ig=lin(n1(iy-ir*1.15),n1(iy+ir*1.15),[[0,mixC(ec,'#0c0610',.72)],[.45,mixC(ec,'#0c0610',.25)],[.8,ec],[1,mixC(ec,'#ffffff',.38)]]);
  g+=`<ellipse cx="${n1(ix)}" cy="${n1(iy)}" rx="${n1(ir)}" ry="${n1(ir*1.13)}" fill="${ig}" stroke="${mixC(ec,'#0c0610',.74)}" stroke-width="1.300"/>`;
  g+=`<ellipse cx="${n1(ix)}" cy="${n1(iy+ir*.62)}" rx="${n1(ir*.66)}" ry="${n1(ir*.36)}" fill="${mixC(ec,'#ffffff',.55)}" opacity=".5"/><ellipse cx="${n1(ix)}" cy="${n1(iy)}" rx="${n1(ir*.4*(x==='o'?.8:1))}" ry="${n1(ir*.46*(x==='o'?.8:1))}" fill="#0d060c"/>`;
  g+=`<ellipse cx="${n1(ix-ir*.42)}" cy="${n1(iy-ir*.42)}" rx="${n1(ir*.32)}" ry="${n1(ir*.38)}" fill="#fff" transform="rotate(-18 ${n1(ix-ir*.42)} ${n1(iy-ir*.42)})"/><circle cx="${n1(ix+ir*.42)}" cy="${n1(iy+ir*.44)}" r="${n1(ir*.17)}" fill="#fff" opacity=".9"/>`;
  if(E.tear)g+=P_(`M${Q(-EW,yi+1)}C${Q(-EW*.4,lw*1.24)} ${Q(EW*.7,lw)} ${Q(EW,yo+1)}C${Q(EW*.7,lw*.5)} ${Q(-EW*.4,lw*.72)} ${Q(-EW,yi+1)}Z`,'#d8f0ff',0,0,' opacity=".8"');
  g+='</g>';
  // upper lash line, tapered, with a wing and lashes
  const li=(Ey.liner||0),th=(K.male?1.5:2.1)+li*.7,wg=(K.male?0:.8)+Ey.l*.9+li;
  if(Ey.smoke)g=P_(`M${Q(-EW-1,yi)}${uc(-4.5)}L${Q(EW+4,yo-5)}Q${Q(EW*.4,-up*.3)} ${Q(-EW-1,yi)}Z`,mixC('#5a1a30','#1a0a14',.4),0,0,' opacity=".3"')+g;
  g+=P_(`M${Q(-EW-.6,yi+.4)}${uc(-.2)}L${Q(EW+wg,yo-1.2-wg*.55)}C${Q(EW*.44,-up*1.3+ao*.6-th*1.35)} ${Q(-EW*.6,-up*1.18+ai-th*.9)} ${Q(-EW-.6,yi+.4)}Z`,lashC,lashC,.5);
  if(!K.male&&Ey.l>=1){const nL=Math.round(1+Ey.l),pt=t=>{const a=[[-EW,yi],[-EW*.62,-up*1.18+ai],[EW*.34,-up*1.3+ao*.6],[EW,yo]],u=1-t;return[0,1].map(i=>u*u*u*a[0][i]+3*u*u*t*a[1][i]+3*u*t*t*a[2][i]+t*t*t*a[3][i])};for(let i=0;i<nL;i++){const t=.62+i*(.34/Math.max(1,nL-1)),[a,b]=pt(t),L=2.4+Ey.l*.7+i*.35;g+=P_(`M${Q(a-1,b-th*.8)}Q${Q(a+L*.35,b-L*.9)} ${Q(a+L*.95,b-L*1.05)}Q${Q(a+L*.6,b-L*.3)} ${Q(a+1.3,b)}Z`,lashC)}}
  g+=LN(`M${Q(EW-.4,yo+1)}C${Q(EW*.74,lw*1.02)} ${Q(EW*.2,lw*1.14)} ${Q(-EW*.3,lw*1.08)}`,K.male?skL:lashC,K.male?1:.95+li*.4,K.male?.55:.75);
  // crease, bags, crow's feet
  g+=LN(`M${Q(-EW*.72,-up*.82+ai-3.4)}C${Q(-EW*.3,-up*1.12+ai-3.8)} ${Q(EW*.4,-up*1.1+ao*.5-3.6)} ${Q(EW*.98,yo-4.6)}`,skL,1,.45);
  if(Ey.bags)g+=LN(`M${Q(-EW*.7,lw+3)}Q${Q(0,lw+5.4)} ${Q(EW*.7,lw+2.6)}`,lumC(sk)<.4?'#1a0c10':'#8a5a78',1.8,.3*Ey.bags);
  if(Ey.crow)g+=LN(`M${Q(EW+4,yo+1)}l${s*4.4} -2M${Q(EW+4,yo+3.4)}l${s*4.6} .6M${Q(EW+3.6,yo+5.8)}l${s*4} 2.600`,skD,1,.5*Ey.crow);
  eyesO+=g;
  // closed: a soft curve down (a blink) or up (a proper smile)
  const smi=x==='h'&&K.hp==='closed';const cl=smi?`M${Q(-EW,3)}C${Q(-EW*.5,-EH*.95)} ${Q(EW*.5,-EH*1)} ${Q(EW+1,1.6)}C${Q(EW*.5,-EH*.62)} ${Q(-EW*.5,-EH*.6)} ${Q(-EW,3)}Z`:`M${Q(-EW,1)}C${Q(-EW*.5,EH*.62)} ${Q(EW*.5,EH*.6)} ${Q(EW+1.4,yo)}C${Q(EW*.5,EH*.86)} ${Q(-EW*.5,EH*.86)} ${Q(-EW,1)}Z`;
  eyesC+=P_(cl,lashC,lashC,.9)+(K.male?'':P_(smi?`M${Q(EW*.6,-EH*.35)}l${s*4.4} -3.200l${-s*1.6} 4.400ZM${Q(EW*.9,.4)}l${s*4.600} -1.600l${-s*3} 3.400Z`:`M${Q(EW*.5,EH*.56)}l${s*3.6} 3.200l${-s*5.200} -1.600ZM${Q(EW*.86,EH*.26)}l${s*4.400} 1.800l${-s*5} 0Z`,lashC))+LN(`M${Q(-EW*.7,-EH*.5)}C${Q(-EW*.3,-EH*.86)} ${Q(EW*.4,-EH*.86)} ${Q(EW*.9,-EH*.4)}`,skL,1,smi?0:.35);
  // brow
  const bw=K.b,bt=bw.t*(K.male?1.1:1),by=cy-EH-9.6-(E.br||0)+(bw.y||0)+(x==='s'&&s>0?-2.6:0),bi=(E.bi||0)*1-(bw.r||0)*1.0,bo=(E.bo||0)*1+(bw.r||0)*1.0,bc=bw.c||c.brow||mixC(mulC(hr,'#8a6a70'),'#1a1014',lumC(hr)>.5?.28:.12);
  browG+=P_(`M${Q(-EW*.92,by-cy+1.6+bi)}C${Q(-EW*.3,by-cy-bw.a*.8+bi*.5)} ${Q(EW*.4,by-cy-bw.a*1.5+bo*.4)} ${Q(EW*1.18,by-cy+1.2+bo)}C${Q(EW*.4,by-cy-bw.a*1.5+bt*.86+bo*.4)} ${Q(-EW*.3,by-cy-bw.a*.8+bt+bi*.5)} ${Q(-EW*.88,by-cy+1.6+bt*.95+bi)}Z`,bc,bc,.4,' opacity=".93"');
 }
 if(acc.includes('scar'))browG+=LN(`M${100+ED+3} ${EYY-22}L${100+ED+9} ${EYY+9}`,mixC(sk,'#c06a60',.55),2,.9)+LN(`M${100+ED+4} ${EYY-21}L${100+ED+9.6} ${EYY+8}`,'#fff',.7,.4);

 /* ---- mouth ---- */
 const Mo=K.m,mw=Mo.w,my=CY-(CY-172)*.4-21,lc=Mo.c,fl=Mo.f,lipS=mixC(sk,lc,K.male?.3:.62),kk=(Mo.k||0),L0=mixC(mulC(lc,'#8a4a50'),'#2a0c14',.35);
 const lips=(a,b,bow,op)=>{// closed lips: corners at a (left) and b (right), relative heights
  const t=`M${n1(100-mw)} ${n1(my+a)}Q${n1(100-mw*.5)} ${n1(my-1.7*fl+bow*.4)} ${n1(98.4)} ${n1(my-2*fl+bow*.6)}Q100 ${n1(my-1.2*fl+bow*.6)} 101.600 ${n1(my-2*fl+bow*.6)}Q${n1(100+mw*.5)} ${n1(my-1.7*fl+bow*.4)} ${n1(100+mw)} ${n1(my+b)}Q100 ${n1(my+bow*1.5+.6)} ${n1(100-mw)} ${n1(my+a)}Z`,
   u=`M${n1(100-mw*.82)} ${n1(my+a*.8+.4)}Q100 ${n1(my+bow*1.5+.4)} ${n1(100+mw*.82)} ${n1(my+b*.8+.4)}Q${n1(100+mw*.42)} ${n1(my+bow+3.4*fl+1)} 100 ${n1(my+bow+3.6*fl+1)}Q${n1(100-mw*.42)} ${n1(my+bow+3.4*fl+1)} ${n1(100-mw*.82)} ${n1(my+a*.8+.4)}Z`;
  return P_(t,lipS,0,0,` opacity="${op||(K.male?.55:.85)}"`)+P_(u,mixC(lipS,'#fff',.12),0,0,` opacity="${op||(K.male?.45:.8)}"`)+LN(`M${n1(100-mw)} ${n1(my+a)}Q100 ${n1(my+bow*1.6)} ${n1(100+mw)} ${n1(my+b)}`,L0,1.5,.9)+(Mo.g?`<ellipse cx="97" cy="${n1(my+bow+2.4*fl+.6)}" rx="3" ry=".9" fill="#fff" opacity=".7"/>`:`<ellipse cx="98" cy="${n1(my+bow+2.2*fl+.6)}" rx="2.400" ry=".7" fill="#fff" opacity="${K.male?.12:.35}"/>`)+LN(`M${n1(100-3.4)} ${n1(my+bow+3.6*fl+3.4)}Q100 ${n1(my+bow+3.6*fl+4.6)} ${n1(100+3.4)} ${n1(my+bow+3.6*fl+3.4)}`,skD,1.3,.45)};
 const open=(wd,ht,cur,teeth)=>{const d=`M${n1(100-wd)} ${n1(my-1+cur*-.6)}Q100 ${n1(my-1+cur)} ${n1(100+wd)} ${n1(my-1+cur*-.6)}C${n1(100+wd*.96)} ${n1(my+ht*.62)} ${n1(100+wd*.56)} ${n1(my+ht)} 100 ${n1(my+ht)}C${n1(100-wd*.56)} ${n1(my+ht)} ${n1(100-wd*.96)} ${n1(my+ht*.62)} ${n1(100-wd)} ${n1(my-1+cur*-.6)}Z`,k=clip(d);
  return P_(d,'#5e1420')+`<g ${k}>`+`<ellipse cx="100" cy="${n1(my+ht+1)}" rx="${n1(wd*.6)}" ry="${n1(ht*.5)}" fill="#e0686c"/>`+(teeth?P_(`M${n1(100-wd)} ${n1(my-4)}H${n1(100+wd)}V${n1(my+cur*.1+1.2)}Q100 ${n1(my+cur+2.4)} ${n1(100-wd)} ${n1(my+cur*.1+1.2)}Z`,'#fffaf4')+(K.gap?LN(`M100 ${n1(my-2)}V${n1(my+cur+2.4)}`,'#8a3038',1.1,.8):'')+(K.fang?P_(`M${n1(100+wd*.42)} ${n1(my+cur*.5+1)}l2.200 4l2.200 -4.400Z`,'#fffaf4'):''):'')+`</g>`+P_(d,'none',L0,1.4)+LN(`M${n1(100-wd*.5)} ${n1(my+ht+2.4)}Q100 ${n1(my+ht+4)} ${n1(100+wd*.5)} ${n1(my+ht+2.4)}`,lipS,K.male?1:1.4+fl*.8,.8)+LN(`M${n1(100-wd-1.6)} ${n1(my-2.6+cur*-.6)}l1.800 1.400M${n1(100+wd+1.6)} ${n1(my-2.6+cur*-.6)}l-1.800 1.400`,skD,1.3,.7)};
 let mouth='';const M0=E.m,rs=Mo.s||0;
 if(M0==='n')mouth=lips(-rs*.95,-rs*.95-kk*.6,rs*1.05+.2);
 else if(M0==='h')mouth=K.hp==='closed'?open(mw*1.08,9.4+fl,3.2,1):open(mw*.94,6.4+fl,2.8,1);
 else if(M0==='s')mouth=lips(.6,-2.6-kk*.5,1.1)+LN(`M${n1(100+mw+1.4)} ${n1(my-4.6-kk*.4)}q2 1.800 1 4`,skD,1.3,.7);
 else if(M0==='o')mouth=P_(`M95 ${my}Q95 ${my-5.4} 100 ${my-5.4}Q105 ${my-5.4} 105 ${my}Q105 ${my+7} 100 ${my+7}Q95 ${my+7} 95 ${my}Z`,'#5e1420',mixC(L0,lipS,.3),1.8)+`<ellipse cx="100" cy="${my+4.6}" rx="3" ry="2" fill="#e0686c" opacity=".8"/>`;
 else if(M0==='b')mouth=LN(`M${n1(100-mw*.72)} ${my-.4}Q${n1(100-mw*.36)} ${my+2.6} 100 ${my+.6}Q${n1(100+mw*.36)} ${my-1.2} ${n1(100+mw*.72)} ${my+.6}`,L0,1.7)+LN(`M95 ${my+4}Q100 ${my+5.6} 105 ${my+4}`,lipS,2.2+fl*.6,.7);
 else if(M0==='a')mouth=K.male||(K.b.t>3.7)?(d=>{const k=clip(d);return P_(d,'#5e1420')+`<g ${k}>`+P_(`M${n1(100-mw)} ${my-5}h${mw*2}v7.200h${-mw*2}Z`,'#fffaf4')+LN(`M${n1(100-mw)} ${my+1.8}h${mw*2}`,'#b89a94',1)+`</g>`+P_(d,'none',L0,1.5)})(`M${n1(100-mw*.82)} ${my+3.4}Q${n1(100-mw*.4)} ${my-4} 100 ${my-3.4}Q${n1(100+mw*.4)} ${my-4} ${n1(100+mw*.82)} ${my+3.4}Q100 ${my+7} ${n1(100-mw*.82)} ${my+3.4}Z`):lips(2.4,2.4,-1.8);
 else mouth=lips(2.6,2.2,-1.5)+LN(`M96 ${n1(my+7.6)}q4 -1.600 8 0`,skD,1.2,.6);
 const talk=x==='o'||M0==='h'?'':x==='a'?open(mw*.72,6,-1.6,1):open(mw*.62,5.4+fl*.6,x==='d'?-1:1.4,1);
 // tears
 let tears='';if(E.tear)tears=`<path d="M${100-ED+4} ${EYY+EH*.8}q3 10 .6 17q-1.200 4.400 -4 1.600q-2 -7 1.400 -18Z" fill="#e4f5ff" opacity=".82" stroke="#9ad0f0" stroke-width=".7"/><path d="M${100+ED-2} ${EYY+EH*.85}q2 6 0 10q-1.600 2 -2.800 0q-.8 -4 1 -10Z" fill="#e4f5ff" opacity=".75"/>`;
 let beard='';if(acc.includes('beard')){const long=id==='jonah';beard=P_(symP([0,my-9.5],[[6,my-10,mw+3,my-7,mw+5,my+1],[mw+8,my-6,w-7,my-22,w-1.4,my-36],[w+1.5,my-14,jw+7,CY-6,ch+13,CY+(long?6:2)],[ch+3,CY+(long?12:6),5,CY+(long?13:7),0,CY+(long?13:7)]]),lin(my-20,CY+10,[[0,hr],[1,hrS]]),hrL,1.2)+P_(`M${100-mw-1} ${my+.6}Q100 ${my-5.6} ${100+mw+1} ${my+.6}Q${100+mw*.6} ${my+8} 100 ${my+8.4}Q${100-mw*.6} ${my+8} ${100-mw-1} ${my+.6}Z`,sk)+LN([-24,-17,-9,0,9,17,24].map(v=>`M${100+v} ${n1(CY-14-Math.abs(v)*.4)}q${v*.05} 7 ${v*-.04} ${long?17:12}`).join(''),hrL,1.1,.45)}

 /* ============ hair ============ */
 const HG=lin(44,250,[[0,mixC(hr,hrH,.28)],[.22,hr],[.6,hr],[1,hrS]]),HB2=lin(60,260,[[0,hrS],[1,mixC(hrS,hrL,.45)]]);
 const lk=(...a)=>P_(lockP(...a),HG,hrL,1.1),lkB=(...a)=>P_(lockP(...a),HB2,hrL,1.1);
 const sl=(d,w1,op)=>LN(d,hrL,w1||1,op===undefined?.4:op);
 /* the shine: a broken ring of little lights round the crown */
 const shine=(cx,cy,rx,ry,a0,a1,n,len,op)=>{let g='';for(let i=0;i<n;i++){const a=(a0+(a1-a0)*(i+.5)/n+(R()-.5)*3)*Math.PI/180,k=1-Math.abs((i+.5)/n-.5)*1.1,l=len*(.55+R()*.6)*k,x1=cx+Math.sin(a)*rx,y1=cy-Math.cos(a)*ry,ux=Math.sin(a)*.72,uy=-Math.cos(a)*.9;g+=P_(lockP(x1+ux*l*.5,y1+uy*l*.5,x1,y1,x1-ux*l*.5,y1-uy*l*.5,(rx*(a1-a0)*Math.PI/180/n)*(.5+R()*.35)),hrH,0,0,` opacity="${n1((op||.5)*(.6+R()*.5)*10)/10}"`)}return g};
 /* a fringe: an outer line over the skull, then pointed locks from right to left. tips: [tipx,tipy, valleyx,valleyy] */
 const fringe=(L,T0,Rr,tips,part,opt)=>{opt=opt||{};const[xl,yl]=L,[xr,yr]=Rr,ty=T0[1];let d=`M${xl} ${yl}C${xl-3} ${yl-(yl-ty)*.62} ${n1(xl+(T0[0]-xl)*.34)} ${ty} ${T0[0]} ${ty}C${n1(xr-(xr-T0[0])*.34)} ${ty} ${xr+3} ${yr-(yr-ty)*.62} ${xr} ${yr}`;let px=xr,py=yr,ss='';
  tips.forEach((t,i)=>{const[tx,t1,vx,vy]=t,b=opt.b===undefined?.18:opt.b;d+=`C${n1(px+(tx-px)*.15)} ${n1(py+(t1-py)*.5)} ${n1(px+(tx-px)*.6)} ${n1(py+(t1-py)*.85)} ${tx} ${t1}C${n1(tx+(vx-tx)*.12)} ${n1(t1+(vy-t1)*.42)} ${n1(tx+(vx-tx)*.55)} ${n1(t1+(vy-t1)*.8)} ${vx} ${vy}`;
   const mx=(tx*.55+(px+vx)*.225),qy=(t1*.5+(py+vy)*.25);ss+=`M${n1(tx+(mx-tx)*.12)} ${n1(t1-3)}Q${n1(mx+(part[0]-mx)*.1)} ${n1(qy-8)} ${n1(mx+(part[0]-mx)*.55)} ${n1(qy+(part[1]-qy)*.72)}`;px=vx;py=vy});
  d+=`L${xl} ${yl}Z`;return{d,ss}};
 let hB='',hM='',hF='',hS='',ov='';// behind everything, behind the ears, in front of the face, the shadow it throws, on top
 const setF=(fr,extra)=>{hS=fr.d;hF+=P_(fr.d,HG)+`<g ${clip(fr.d)}>${extra||''}${sl(fr.ss,1.1,.42)}</g>`+P_(fr.d,'none',hrL,1.4)};
 const cap=(d,extra)=>{hB+=P_(d,HB2,hrL,1.4)+(extra||'')};
 const st=c.style==='wavy'?'loose':c.style,sw=w+9;// hair half-width at the temples
 const skull=(e,yb,top)=>symP([0,top||47],[[(sw+e)*.62,top||47,sw+e,(top||47)+26,sw+e,104],[sw+e+.6,120,sw+e-1,yb-10,sw+e-5,yb],[sw*.5,yb+4,sw*.2,yb+4,0,yb+4]]);
 if(st==='bob'){const blunt=id==='nyx',dn=blunt?170:id==='linda'?178:172;
  cap(symP([0,47],[[34,47,sw+1,70,sw+2,104],[sw+3,130,sw+5,dn-24,sw+(blunt?2:5),dn],[sw-8,dn+(blunt?1:4),sw-18,dn+(blunt?2:3),sw-26,dn-2],[12,dn-6,8,dn-8,0,dn-8]]),sl(`M${100-sw+4} 120Q${100-sw} 146 ${100-sw+2} ${dn-4}M${100+sw-4} 120Q${100+sw} 146 ${100+sw-2} ${dn-4}`,1.2,.5));
  for(const s of[-1,1]){const X=v=>100+s*v;hF+=P_(`M${X(w-7)} 84C${X(w+7)} 98 ${X(sw+4)} 126 ${X(sw+(blunt?3:6))} ${dn}C${X(sw-4)} ${dn+(blunt?1.5:4)} ${X(w-2)} ${dn+(blunt?2:3)} ${X(w-9)} ${dn-(blunt?2:5)}C${X(w-2)} 150 ${X(w-3)} 118 ${X(w-10)} 100Z`,HG,hrL,1.4)+sl(`M${X(w+1)} 100Q${X(w+5)} 134 ${X(w)} ${dn-3}M${X(w+5)} 104Q${X(sw+1)} 136 ${X(sw-3)} ${dn-2}`,1.1,.45)}
  if(blunt){setF(fringe([100-sw+1,112],[98,45],[100+sw-1,110],[[142,112,132,94],[128,104,116,84],[104,106,98,74],[80,110,72,92],[62,114,56,100]],[104,50]),'');hF+=P_('M105 49C122 52 142 72 146 116C143 134 146 152 143 168C137 160 135 146 136 130C135 112 128 92 120 78C115 68 109 58 105 49Z',lin(50,168,[[0,mixC(c.streak,'#5a0a34',.35)],[.35,c.streak],[1,mixC(c.streak,'#ffffff',.12)]]),mixC(c.streak,'#3a0420',.6),1.1)+LN('M114 58Q134 80 140 122Q140 144 142 158',mixC(c.streak,'#fff',.55),1.5,.6)+LN('M120 66Q136 92 139 130',mixC(c.streak,'#3a0420',.5),1,.5)}
  else setF(fringe([100-sw+1,116],[104,45],[100+sw-1,112],[[143,120,136,94],[126,96,108,66],[84,96,74,84],[62,112,57,100]],[108,52]),'');
  hF+=shine(101,112,39,48,-58,58,17,11,blunt?.5:.42)}
 else if(st==='puffs'){for(const s of[-1,1]){const px=100+s*47,py=50;let g='',r2=seedR('p'+s);const pts=[];for(let i=0;i<22;i++){const a=i/22*Math.PI*2,rr=33+r2()*4;pts.push([px+Math.cos(a)*rr,py+Math.sin(a)*rr*.95])}
   let d=`M${n1(pts[0][0])} ${n1(pts[0][1])}`;for(let i=0;i<22;i++){const a=pts[i],b=pts[(i+1)%22];const mx=(a[0]+b[0])/2+(a[0]+b[0]-2*px)*.09,my2=(a[1]+b[1])/2+(a[1]+b[1]-2*py)*.09;d+=`Q${n1(mx)} ${n1(my2)} ${n1(b[0])} ${n1(b[1])}`}
   g+=P_(d+'Z',rad(px-10,py-12,46,[[0,mixC(hr,hrH,.42)],[.5,hr],[1,hrS]]),hrL,1.5);let cu='';for(let i=0;i<34;i++){const a=r2()*6.28,q2=Math.sqrt(r2())*27,x1=px+Math.cos(a)*q2,y1=py+Math.sin(a)*q2,z=2.6+r2()*2;cu+=`M${n1(x1)} ${n1(y1)}q${n1(z)} ${n1(-z)} ${n1(z*1.6)} ${n1(z*.3)}q${n1(-z*.4)} ${n1(z)} ${n1(-z*1.2)} ${n1(z*.4)}`}
   g+=LN(cu,mixC(hr,hrH,.7),1.1,.45);hB+=g+LN(`M${px-s*24} ${py+24}Q${px-s*20} ${py+30} ${px-s*10} ${py+33}`,'#ff8a3d',5)}
  cap(symP([0,49],[[36,49,sw-2,72,sw-2,104],[sw-2,112,sw-4,120,sw-6,126],[20,130,10,130,0,130]]));
  const d=symP([0,49],[[34,49,sw-2,70,sw-2.6,104],[w-1,98,w-3,90,w-8,83],[w-16,74,14,68,0,67]]);hS=d;hF+=P_(d,HG,hrL,1.4)+sl('M100 50V67M88 51Q86 58 84 69M74 56Q70 64 68 76M112 51Q114 58 116 69M126 56Q130 64 132 76',1.2,.5)+shine(100,106,34,46,-48,48,11,7,.4);
  hF+=LN('M61 84q-3 6 -1 11M139 84q3 6 1 11M64 82q-1 5 1 9M136 82q1 5 -1 9',hr,2.2,.9)}
 else if(st==='ponytail'){// sleek, scraped back
  hB+=P_('M140 60C176 62 196 96 188 150C184 186 172 214 178 256C160 246 150 222 152 190C154 158 156 120 132 84Z',HB2,hrL,1.5)+sl('M150 74Q182 104 174 160Q168 204 172 244M146 84Q170 112 164 160Q158 200 164 236',1.3,.5)+LN('M160 78Q188 108 180 158',hrH,3,.28);
  cap(skull(-3,120));const d=symP([0,47],[[34,47,sw-3,70,sw-3,103],[w,98,w-2,86,w-7,79],[w-15,68,16,63,0,62]]);hS=d;hF+=P_(d,HG,hrL,1.4)+sl('M100 48V62M86 49Q80 56 76 68M70 56Q64 66 60 80M114 49Q120 56 124 68M130 56Q136 66 140 80M58 68Q55 80 55 92M142 68Q145 80 145 92',1.1,.42)+shine(102,110,38,50,-52,52,16,9,.5)+LN('M60 82q-5 10 -4 22M140 82q5 10 4 22',hr,1.6,.8);ov+=P_('M132 54Q146 52 150 64Q146 74 136 74Q140 64 132 54Z','#7cc4ff','#2a5a8a',1.2)}
 else if(st==='hipony'){const wig=id==='kitc';hB+=P_(wig?'M96 40C128 6 172 14 186 60C200 108 176 160 188 244C160 224 158 168 160 124C160 90 146 62 118 56Z':'M100 42C128 14 166 24 178 66C190 112 176 150 182 214C162 196 156 160 156 124C154 90 140 64 116 56Z',HB2,hrL,1.6)+sl(wig?'M126 34Q170 46 176 110Q174 170 182 226M122 44Q158 60 164 118Q164 170 172 206':'M126 38Q162 52 168 110Q166 160 174 198',1.4,.5)+LN('M140 32Q180 56 182 112',hrH,4,.4);
  cap(skull(-2,124));if(wig){setF(fringe([100-sw+2,116],[100,46],[100+sw-2,116],[[144,122,138,100],[130,104,120,92],[108,108,100,92],[90,106,80,92],[68,106,62,100]],[100,48]),'');hF+=[-1,1].map(s=>P_(lockP(100+s*(w-1),92,100+s*(w+10),130,100+s*(w+3),182,13),HG,hrL,1.3)).join('')}
  else{setF(fringe([100-sw+2,110],[100,46],[100+sw-2,108],[[142,112,136,90],[128,98,116,80],[106,96,96,74],[78,98,70,84],[62,108,57,98]],[104,48]),'')}
  hF+=shine(100,112,38,49,-56,56,16,10,.52);ov+=P_('M92 42Q106 34 120 46Q112 58 98 56Z',wig?'#ff5fb0':'#c9482a','#2a0c10',1.2)}
 else if(st==='twin'){for(const s of[-1,1]){const X=v=>100+s*v;hB+=P_(`M${X(44)} 64C${X(84)} 66 ${X(96)} 120 ${X(88)} 178C${X(84)} 214 ${X(92)} 240 ${X(80)} 282C${X(66)} 262 ${X(60)} 236 ${X(62)} 204C${X(64)} 160 ${X(62)} 112 ${X(40)} 88Z`,lin(60,290,[[0,hr],[.6,hrS],[1,mixC(hr,c.oc2||'#c9a0ff',.55)]]),hrL,1.6)+sl(`M${X(58)} 78Q${X(82)} 120 ${X(74)} 186Q${X(70)} 230 ${X(76)} 262M${X(52)} 86Q${X(72)} 126 ${X(67)} 190`,1.4,.45)+LN(`M${X(66)} 84Q${X(88)} 124 ${X(80)} 178`,hrH,4.4,.45)}
  cap(skull(0,140));setF(fringe([100-sw,120],[100,45],[100+sw,120],[[143,120,137,103],[130,110,121,101],[113,111,104,102],[95,111,86,102],[77,111,69,103],[61,116,57,106]],[100,48],{b:.1}),'');hF+=[-1,1].map(s=>P_(lockP(100+s*(w-2),96,100+s*(w+9),134,100+s*(w+2),190,13),HG,hrL,1.3)+sl(`M${100+s*(w+2)} 106Q${100+s*(w+7)} 138 ${100+s*(w+3)} 176`,1,.4)).join('')+shine(100,112,39,50,-60,60,18,11,.62)}
 else if(st==='pixie'){cap(symP([0,48],[[34,48,sw-1,70,sw,102],[sw+1,118,sw-2,128,sw-6,138],[sw-14,142,20,140,0,140]]));setF(fringe([100-sw+1,118],[96,44],[100+sw-1,112],[[143,120,139,96],[134,106,126,84],[116,100,108,78],[94,104,88,80],[76,110,72,86],[62,116,58,104]],[118,50]),'');
  hF+=lk(66,62,54,74,50,96,10)+lk(136,62,147,76,149,98,10)+shine(100,110,38,48,-50,50,13,9,.42);for(const s of[-1,1])hF+=P_(lockP(100+s*(w-1),100,100+s*(w+6),122,100+s*(w+1),142,10),HG,hrL,1.2)}
 else if(st==='fluffy'){let g='';for(const[a,b,e,f,x1,y1,t]of[[58,74,42,92,40,120,16],[56,96,40,124,45,150,17],[60,112,48,142,57,164,15],[142,74,158,92,160,120,16],[144,96,160,124,155,150,17],[140,112,152,142,143,164,15]])g+=lkB(a,b,e,f,x1,y1,t);
  cap(symP([0,45],[[38,45,sw+6,68,sw+6,104],[sw+9,126,sw+4,146,sw-2,156],[sw-14,160,22,156,0,156]]),g);setF(fringe([100-sw-3,116],[100,42],[100+sw+3,116],[[148,122,139,102],[132,113,122,92],[111,110,104,90],[94,112,86,92],[74,113,68,98],[58,118,54,106]],[100,46]),'');
  hF+=lk(62,66,49,82,47,108,13)+lk(138,66,151,82,153,108,13)+shine(100,112,41,50,-56,56,15,10,.6);for(const s of[-1,1])hF+=P_(lockP(100+s*(w-1),100,100+s*(w+13),128,100+s*(w+3),158,17),HG,hrL,1.3)+sl(`M${100+s*(w+3)} 108Q${100+s*(w+9)} 128 ${100+s*(w+4)} 148`,1,.4)}
 else if(st==='bun'){const big=id==='bea';const r2=seedR(id);const bx=100+(big?3:0),by=big?30:33,br=big?25:19;
  hB+=`<ellipse cx="${bx}" cy="${by}" rx="${br}" ry="${br*.88}" fill="${rad(bx-7,by-8,br*1.5,[[0,mixC(hr,hrH,.5)],[.5,hr],[1,hrS]])}" stroke="${hrL}" stroke-width="1.600"/>`+sl(`M${bx-br+4} ${by+3}Q${bx-4} ${by-br+3} ${bx+br-5} ${by-3}M${bx-br+7} ${by+10}Q${bx+2} ${by-6} ${bx+br-3} ${by+6}M${bx-6} ${by+br*.8}Q${bx+10} ${by+4} ${bx+6} ${by-br+4}`,1.4,.5);if(big){hB=lkB(bx-16,by+4,bx-30,by+2,bx-34,by+13,9)+lkB(bx+18,by-2,bx+30,by-8,bx+36,by+1,9)+lkB(bx+6,by-16,bx+16,by-26,bx+25,by-23,8)+lkB(bx-8,by-15,bx-18,by-26,bx-27,by-20,8)+hB+`<path d="M${bx-22} ${by+16}Q${bx} ${by+25} ${bx+22} ${by+15}" stroke="${hrL}" stroke-width="3" fill="none" opacity=".5"/>`}
  cap(skull(-2,122));const d=symP([0,47],[[34,47,sw-2,70,sw-2,106],[w+1,100,w-2,90,w-6,83],[w-14,71,14,66,0,65]]);
  if(big){setF(fringe([100-sw+2,112],[100,46],[100+sw-2,110],[[141,108,136,88],[126,92,110,68],[92,84,82,74],[66,100,58,96]],[100,42]),'')}else{hS=d;hF+=P_(d,HG,hrL,1.4)+sl('M100 48V65M86 49Q80 58 77 70M72 55Q65 66 62 82M114 49Q120 58 123 70M128 55Q135 66 138 82',1.1,.4)}
  hF+=shine(100,110,38,48,-52,52,14,9,.48);for(const s of[-1,1])hF+=P_(`M${100+s*(w-3)} 92C${100+s*(w+5)} 112 ${100+s*(w+2)} 134 ${100+s*(w-1)} ${big?168:156}C${100+s*(w+8)} ${big?150:140} ${100+s*(w+9)} 118 ${100+s*(w+1)} 92Z`,HG,hrL,1);if(big)ov+=`<g transform="rotate(24 ${bx} ${by})"><rect x="${bx-38}" y="${by-3}" width="64" height="5" fill="#e8b23c" stroke="#7a5312" stroke-width="1"/><path d="M${bx-38} ${by-3}l-9 2.500l9 2.500Z" fill="#e8d2a8" stroke="#7a5312" stroke-width=".8"/><rect x="${bx+26}" y="${by-3}" width="6" height="5" fill="#d98a94"/></g>`}
 else if(st==='long'){cap(symP([0,46],[[36,46,sw+1,72,sw+2,106],[sw+4,150,sw+12,210,sw+16,o.full?380:300],[sw-6,o.full?388:300,28,o.full?380:300,0,o.full?376:300]]),sl(`M${100-sw+2} 130Q${100-sw-4} 210 ${100-sw-8} 300M${100+sw-2} 130Q${100+sw+4} 210 ${100+sw+8} 300M${100-sw+14} 180L${100-sw+8} 300M${100+sw-14} 180L${100+sw-8} 300`,1.4,.4));
  const d=symP([0,45],[[36,45,sw,70,sw+1,106],[w+2,104,w-1,92,w-6,82],[w-14,70,8,64,0,60]]);hS=d;hF+=P_(d,HG,hrL,1.4)+sl('M100 46V60M88 48Q78 60 70 82M76 53Q66 68 61 90M112 48Q122 60 130 82M124 53Q134 68 139 90',1.1,.4)+shine(100,112,39,51,-60,60,19,13,.75);
  for(const s of[-1,1]){const X=v=>100+s*v;hF+=P_(`M${X(w-6)} 82C${X(w+7)} 100 ${X(w+4)} 140 ${X(w+4)} 184C${X(w+4)} 220 ${X(w+9)} 256 ${X(w+7)} 300L${X(w-13)} 296C${X(w-8)} 250 ${X(w-12)} 210 ${X(w-8)} 176C${X(w-3)} 146 ${X(w+1)} 112 ${X(w-6)} 82Z`,HG,hrL,1.4)+sl(`M${X(w)} 104Q${X(w+1)} 170 ${X(w-4)} 226Q${X(w-6)} 262 ${X(w-4)} 292`,1.2,.4)+LN(`M${X(w+3)} 120Q${X(w+1)} 180 ${X(w+4)} 236`,hrH,2.4,.7)}}
 else if(st==='curly'){const beanie=acc.includes('beanie'),man=id==='jonah',r2=seedR(id+'c'),dn=man?168:188,X1=sw+(man?8:14);
  // the outline: scallops walked round a big soft shape
  const cloud=(k,bot,n,amp)=>{const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,cx0=Math.sin(a),cy0=-Math.cos(a);const rx=X1*k*(cy0>0?1.06-.16*cy0*cy0:1),ry=cy0<0?66*k:(bot-112);pts.push([100+cx0*rx*(1+(r2()-.5)*.05),112+cy0*ry*(1+(r2()-.5)*.05)])}
   let d=`M${n1(pts[0][0])} ${n1(pts[0][1])}`;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],mx=(a[0]+b[0])/2,my2=(a[1]+b[1])/2,ox=mx-100,oy=my2-118,l=Math.hypot(ox,oy)||1;d+=`Q${n1(mx+ox/l*amp)} ${n1(my2+oy/l*amp)} ${n1(b[0])} ${n1(b[1])}`}return d+'Z'};
  /* one loose curl: a tapered S */
  const ring=(x0,y0,L,w0,s,col)=>P_(`M${n1(x0)} ${n1(y0)}C${n1(x0+s*w0*1.5)} ${n1(y0+L*.12)} ${n1(x0+s*w0*1.5)} ${n1(y0+L*.36)} ${n1(x0+s*w0*.2)} ${n1(y0+L*.46)}C${n1(x0-s*w0*1.1)} ${n1(y0+L*.56)} ${n1(x0-s*w0*.9)} ${n1(y0+L*.84)} ${n1(x0+s*w0*.5)} ${n1(y0+L)}C${n1(x0-s*w0*1.9)} ${n1(y0+L*.94)} ${n1(x0-s*w0*2.1)} ${n1(y0+L*.52)} ${n1(x0-s*w0*.5)} ${n1(y0+L*.4)}C${n1(x0+s*w0*.6)} ${n1(y0+L*.3)} ${n1(x0+s*w0*.5)} ${n1(y0+L*.12)} ${n1(x0-s*w0*.7)} ${n1(y0)}Z`,col||HG,hrL,1.1);
  const loops=(n,x0,y0,x1,y1,skip,hi)=>{let a1='',b1='';for(let i=0;i<n;i++){const px=x0+r2()*(x1-x0),py=y0+r2()*(y1-y0);if(skip(px,py))continue;const z=4+r2()*4,s=r2()<.5?-1:1;a1+=`M${n1(px-s*z)} ${n1(py)}q${n1(s*z*.4)} ${n1(-z*1.2)} ${n1(s*z*1.3)} ${n1(-z*.5)}q${n1(s*z*.6)} ${n1(z*.9)} ${n1(-s*z*.3)} ${n1(z*1.3)}`;b1+=`M${n1(px-s*z*.6)} ${n1(py-z*.5)}q${n1(s*z*.7)} ${n1(-z*.8)} ${n1(s*z*1.3)} ${n1(-z*.05)}`}return sl(a1,1.3,.5)+LN(b1,hrH,1.6,hi||.42)};
  const oD=cloud(1,dn,30,8);hB+=P_(oD,rad(88,70,130,[[0,mixC(hr,hrH,.25)],[.45,hr],[1,hrS]]),hrL,1.5)+`<g ${clip(oD)}>`+loops(150,20,40,180,dn+4,(a,b)=>Math.abs(a-100)<w-6&&b>84,.42)+'</g>';
  if(!man)for(const s2 of[-1,1])for(let j=0;j<3;j++)hB+=ring(100+s2*(w+4+j*8),148+j*2,46-j*5,8,s2*(j%2?-1:1));
  // the front: a mass that falls either side of the face
  const top0=beanie?84:0;if(!beanie){const d=`M${100-w-4} 116C${100-w-14} 92 ${100-w-2} 52 100 48C${100+w+2} 52 ${100+w+14} 92 ${100+w+4} 116Q${100+w-1} 104 ${100+w-6} 96Q${100+w-10} 90 ${100+w-17} 88Q${100+w-20} 76 ${100+14} 78Q104 68 ${100-6} 76Q${100-18} 74 ${100-22} 84Q${100-w+10} 84 ${100-w+7} 95Q${100-w} 104 ${100-w-4} 116Z`;hS=d;hF+=P_(d,HG,hrL,1.4)+`<g ${clip(d)}>`+loops(70,48,46,152,116,()=>false,.55)+'</g>'}
  else hF+=[[64,98,18,5,1],[76,95,14,5,-1],[126,95,14,5,1],[138,98,18,5,-1]].map(a=>ring(a[0],a[1],a[2],a[3],a[4])).join('');
  if(!man)for(const s2 of[-1,1])hF+=ring(100+s2*(w+2),98,58,9,s2)+ring(100+s2*(w+9),122,58,8,-s2)}
 else if(st==='buzz'){const d=symP([0,50],[[34,50,w+3,70,w+3,102],[w+1,106,w-.4,102,w-1.6,98],[w-4,82,20,73,0,72]]);hS='';hF+=P_(d,lin(48,104,[[0,mixC(hr,hrH,.3)],[1,hrS]]),hrL,1.2,' opacity=".96"');const r2=seedR(id);let g='';for(let i=0;i<90;i++){const a=(r2()-.5)*2.5,q2=.8+r2()*.2,x1=100+Math.sin(a)*(w+2)*q2,y1=100-Math.cos(a)*49*q2;if(y1<90)g+=`M${n1(x1)} ${n1(y1)}l${n1((r2()-.5)*1.6)} 2.600`}hF+=`<g ${clip(d)}>`+sl(g,.9,.35)+`</g>`+LN('M76 60Q100 51 124 60',hrH,3,.35)}
 else if(st==='braids'||st==='braid'){const two=st==='braids';cap(skull(0,136));
  const plait=(x0,y0,x1,y1,w0,n)=>{let g='';for(let i=0;i<n;i++){const t=i/n,x2=x0+(x1-x0)*t,y2=y0+(y1-y0)*t,z=w0*(1-t*.35),h2=(y1-y0)/n*1.36;g+=P_(`M${n1(x2)} ${n1(y2-h2*.25)}C${n1(x2-z*1.25)} ${n1(y2)} ${n1(x2-z)} ${n1(y2+h2*.7)} ${n1(x2+z*.1)} ${n1(y2+h2*.95)}C${n1(x2+z*.1)} ${n1(y2+h2*.5)} ${n1(x2+z*.2)} ${n1(y2+h2*.2)} ${n1(x2)} ${n1(y2-h2*.25)}Z`,HG,hrL,1.2)+P_(`M${n1(x2)} ${n1(y2-h2*.25)}C${n1(x2+z*1.25)} ${n1(y2)} ${n1(x2+z)} ${n1(y2+h2*.7)} ${n1(x2-z*.1)} ${n1(y2+h2*.95)}C${n1(x2-z*.1)} ${n1(y2+h2*.5)} ${n1(x2-z*.2)} ${n1(y2+h2*.2)} ${n1(x2)} ${n1(y2-h2*.25)}Z`,hr,hrL,1.2)+LN(`M${n1(x2-z*.6)} ${n1(y2+h2*.2)}q${n1(z*.2)} ${n1(h2*.3)} ${n1(z*.5)} ${n1(h2*.4)}M${n1(x2+z*.6)} ${n1(y2+h2*.2)}q${n1(-z*.2)} ${n1(h2*.3)} ${n1(-z*.5)} ${n1(h2*.4)}`,hrH,1.2,.55)}return g};
  if(two){for(const s of[-1,1])ov+=plait(100+s*(w+7),130,100+s*(w+15),292,13,9)+P_(`M${100+s*(w+9)} 292h${s*12}v9h${-s*12}Z`,'#ff8fc8','#8a3a60',1)+P_(lockP(100+s*(w+15),300,100+s*(w+16),312,100+s*(w+17),326,13),HG,hrL,1.2)}
  else ov+=plait(100+w+5,132,100+w+2,330,15,11)+P_(`M${100+w-8} 330h20v7h-20Z`,'#e8c878','#7a5a20',1)+P_(lockP(100+w+2,336,100+w+3,350,100+w+1,368,15),HG,hrL,1.2);
  if(two)setF(fringe([100-sw,118],[100,46],[100+sw,118],[[142,116,137,96],[127,98,112,72],[103,78,97,78],[74,98,63,96],[58,116,56,106]],[100,48]),'');else setF(fringe([100-sw,120],[108,46],[100+sw,112],[[143,114,137,90],[122,82,112,66],[78,100,68,92],[60,116,56,106]],[118,50]),'');
  hF+=shine(100,112,39,49,-56,56,16,10,.58);for(const s of[-1,1])hF+=P_(lockP(100+s*(w-2),96,100+s*(w+6),120,100+s*(w),144,9),HG,hrL,1.1)}
 else if(st==='shag'){let g='';for(const s of[-1,1]){const X=v=>100+s*v;g+=lkB(X(w),104,X(w+18),134,X(w+15),168,20)+lkB(X(w-4),120,X(w+8),150,X(w+2),180,18)+lkB(X(w-16),130,X(w-12),158,X(w-18),178,16)}
  cap(symP([0,46],[[36,46,sw+2,70,sw+3,106],[sw+6,130,sw+2,146,sw-4,152],[sw-18,156,20,150,0,150]]),g);setF(fringe([100-sw-1,122],[98,43],[100+sw+1,120],[[147,128,139,100],[131,112,124,92],[114,108,106,86],[95,111,87,88],[77,113,70,92],[59,122,55,106]],[104,48]),'');
  for(const s of[-1,1])hF+=P_(lockP(100+s*(w-3),98,100+s*(w+11),132,100+s*(w+1),172,17),HG,hrL,1.3)+P_(lockP(100+s*(w+3),112,100+s*(w+9),140,100+s*(w+4),168,6),c.streak,mixC(c.streak,'#0a1a3a',.5),.9);hF+=P_(lockP(126,58,134,84,131,111,8),c.streak,mixC(c.streak,'#0a1a3a',.5),.9)+P_(lockP(84,54,78,82,78,111,7),c.streak,mixC(c.streak,'#0a1a3a',.5),.9)+shine(100,112,39,50,-54,54,14,10,.5)}
 else if(st==='waves'){cap(symP([0,43],[[40,42,sw+6,70,sw+6,106],[sw+16,134,sw+2,156,sw+12,186],[sw+22,212,sw+8,232,sw-2,252],[sw-22,262,24,240,0,236]]),sl(`M${100-sw+2} 120Q${100-sw-6} 150 ${100-sw+2} 180Q${100-sw-4} 214 ${100-sw+8} 244M${100+sw-2} 120Q${100+sw+6} 150 ${100+sw-2} 180Q${100+sw+4} 214 ${100+sw-8} 244`,1.6,.5)+LN(`M${100-sw-3} 126Q${100-sw-10} 158 ${100-sw-2} 184M${100+sw+3} 126Q${100+sw+10} 158 ${100+sw+2} 184`,hrH,4,.4));
  const d=`M${100-sw-3} 118C${100-sw-6} 70 72 42 116 42C142 44 ${100+sw+4} 72 ${100+sw+2} 112C${100+w-1} 92 132 72 124 60C104 72 74 78 ${100-w+5} 104C${100-w-1} 114 ${100-w-4} 124 ${100-sw-3} 118Z`;hS=d;hF+=P_(d,HG,hrL,1.5)+`<g ${clip(d)}>`+sl('M122 48Q92 60 66 100M118 44Q80 54 58 96M124 54Q104 66 82 84M128 50Q142 72 146 100M134 52Q150 76 151 104',1.2,.45)+'</g>'+LN('M66 76Q80 58 104 52M60 88Q64 80 72 74M138 66Q146 78 148 92',hrH,5,.42);
  for(const s of[-1,1]){const X=v=>100+s*v;hF+=P_(`M${X(w-4)} 100C${X(w+12)} 116 ${X(w-2)} 138 ${X(w+8)} 158C${X(w+18)} 178 ${X(w)} 196 ${X(w+8)} 222C${X(w-8)} 214 ${X(w-13)} 196 ${X(w-6)} 178C${X(w-1)} 160 ${X(w-10)} 146 ${X(w-1)} 126Z`,HG,hrL,1.4)+LN(`M${X(w+3)} 118Q${X(w)} 138 ${X(w+6)} 160Q${X(w+9)} 178 ${X(w)} 200`,hrH,2.6,.42)}}
 else if(st==='chignon'){hB+=`<ellipse cx="${100+w-6}" cy="${CY-22}" rx="22" ry="19" fill="${rad(100+w-12,CY-30,34,[[0,mixC(hr,hrH,.4)],[1,hrS]])}" stroke="${hrL}" stroke-width="1.500"/>`+sl(`M${100+w-20} ${CY-32}Q${100+w} ${CY-34} ${100+w+12} ${CY-20}M${100+w-18} ${CY-16}Q${100+w-2} ${CY-24} ${100+w+12} ${CY-12}`,1.3,.5);cap(skull(-2,128));
  const d=`M${100-sw+2} 108C${100-sw} 72 72 46 104 46C138 47 ${100+sw} 72 ${100+sw-2} 106C${100+w+1} 98 ${100+w-3} 88 134 80C124 70 114 66 106 62C94 74 68 74 ${100-w+4} 92C${100-w} 98 ${100-w-2} 106 ${100-sw+2} 108Z`;hS=d;hF+=P_(d,HG,hrL,1.4)+`<g ${clip(d)}>`+sl('M106 50Q84 62 58 90M104 47Q74 56 54 88M108 54Q96 66 76 76M112 50Q130 62 142 90M118 49Q140 62 147 88',1.1,.4)+'</g>'+shine(98,110,38,49,-56,50,16,8,.6)}
 else if(st==='slick'){const rec=id==='pike'||id==='ashgrove';cap(symP([0,50],[[34,50,w+4,72,w+4,104],[w+3,118,w,126,w-3,130],[20,130,10,130,0,130]]));const hl=rec?72:66;const d=symP([0,46],[[30,45,w+3,62,w+4.4,98],[w+3,112,w+.5,116,w-1,112],[w-1.6,98,w-4,84,w-10,hl+9],[w-22,hl+(rec?-2:2),12,hl,0,hl+(rec?3:0)]]);hS=d;hF+=P_(d,HG,hrL,1.4)+`<g ${clip(d)}>`+sl('M66 84Q70 58 92 47M78 76Q84 58 98 47M92 72Q96 56 104 46M108 72Q110 56 114 46M124 76Q124 58 122 48M136 84Q136 62 130 50',1.3,.42)+LN('M72 74Q80 56 98 49M120 60Q128 62 132 72',hrH,3,.5)+'</g>';if(K.age>1)hF+=LN(`M${100-w} 106q-1 -10 3 -18M${100+w} 106q1 -10 -3 -18`,'#e8e8ee',2.4,.5)}
 else if(st==='short'){const quiff=id==='dave'||id==='davex';cap(symP([0,50],[[34,50,w+5,72,w+5,104],[w+4,118,w,126,w-3,130],[20,130,10,130,0,130]]));
  if(quiff){setF(fringe([100-w-4,110],[104,36],[100+w+4,106],[[139,94,134,80],[122,72,112,68],[96,66,86,72],[70,84,62,92]],[118,40]),'');hF+=lk(92,56,104,30,128,34,24)+lk(82,60,86,38,108,34,20)+lk(108,58,128,38,146,48,18)+shine(104,100,34,50,-36,40,9,9,.5)}
  else{setF(fringe([100-w-4,110],[98,45],[100+w+4,108],[[139,100,132,82],[122,88,112,74],[104,86,92,72],[80,88,72,80],[63,100,60,94]],[112,48]),'');hF+=shine(100,108,36,48,-48,48,12,8,.42)}
  hF+=LN(`M${100-w+1} 108q-2 7 0 12M${100+w-1} 108q2 7 0 12`,hr,3.4,.95)}
 else if(st==='wavyshort'){const lg=id==='nell';let g='';for(const s of[-1,1]){const X=v=>100+s*v;g+=lkB(X(w),106,X(w+16),126,X(w+10),lg?176:154,22)+lkB(X(w-4),124,X(w+10),146,X(w-2),lg?190:166,20)+lkB(X(w-18),130,X(w-10),154,X(w-20),lg?186:166,18)}cap(symP([0,45],[[36,45,sw+2,70,sw+4,104],[sw+8,124,sw+2,138,sw-4,146],[sw-18,152,20,146,0,146]]),g);
  setF(fringe([100-sw-1,120],[108,43],[100+sw+1,116],[[146,122,138,96],[126,94,114,70],[88,98,76,86],[64,114,57,102]],[118,50]),'');for(const s of[-1,1])hF+=P_(`M${100+s*(w-4)} 98C${100+s*(w+12)} 110 ${100+s*(w-1)} 126 ${100+s*(w+9)} ${lg?158:142}C${100+s*(w+10)} ${lg?172:152} ${100+s*(w)} ${lg?180:160} ${100+s*(w-5)} ${lg?184:162}C${100+s*(w+1)} 146 ${100+s*(w-9)} 126 ${100+s*(w-4)} 98Z`,HG,hrL,1.3);hF+=shine(102,110,39,49,-54,54,14,10,.6)}
 else if(st==='loose'){const dn=264;cap(symP([0,47],[[36,47,sw+2,72,sw+3,106],[sw+8,150,sw+4,200,sw+14,dn-16],[sw+6,dn,30,dn-8,0,dn-12]]),sl(`M${100-sw+2} 130Q${100-sw-3} 190 ${100-sw-6} 246M${100+sw-2} 130Q${100+sw+3} 190 ${100+sw+6} 246`,1.5,.45)+LN(`M${100-sw-1} 140Q${100-sw-6} 190 ${100-sw-4} 226`,hrH,3.4,.35));
  setF(fringe([100-sw,118],[100,46],[100+sw,118],[[143,118,137,96],[126,96,110,70],[102,76,96,76],[74,96,63,96],[58,116,56,106]],[100,48]),'');for(const s of[-1,1]){const X=v=>100+s*v;hF+=P_(`M${X(w-4)} 98C${X(w+10)} 126 ${X(w+2)} 160 ${X(w+8)} 196C${X(w+12)} 216 ${X(w+4)} 232 ${X(w+2)} 246C${X(w-10)} 230 ${X(w-8)} 206 ${X(w-9)} 184C${X(w-7)} 156 ${X(w)} 130 ${X(w-4)} 98Z`,HG,hrL,1.3)+LN(`M${X(w+3)} 126Q${X(w+1)} 164 ${X(w+4)} 204`,hrH,2.2,.4)}hF+=shine(100,112,39,49,-54,54,14,9,.4)}
 else if(st==='hijab'){const hj=hr;const H2=lin(44,250,[[0,ltC(hj,.2)],[.5,hj],[1,shC(hj,.7)]]);hB+=P_(symP([0,42],[[40,42,w+15,68,w+16,108],[w+20,150,S-8,186,S-2,214],[S-12,240,40,262,0,270]]),shC(hj,.6),lnC(hj),1.5);
  // the front, wrapped close round the face and across the chest
  const op=symP([0,64],[[24,64,w-4,76,w-2,108],[w-3,134,jw+2,CY-10,ch+8,CY+2],[ch,CY+5,5,CY+6,0,CY+6]]);const d=symP([0,41],[[40,41,w+13,66,w+14,108],[w+15,140,w+6,CY-4,w+4,CY+8],[w+14,CY+16,S-14,CY+30,S-10,CY+48],[S-26,250,30,262,0,264]])+op;
  ov+=P_(d,H2,0,0,' fill-rule="evenodd"')+`<g>`+LN(`M100 44Q132 50 140 84Q146 118 134 ${CY+2}M100 50Q66 54 61 88Q56 122 68 ${CY+4}`,lnC(hj),1.6,.35)+LN(`M${100-w-2} ${CY+4}Q92 ${CY+30} ${100+S-26} ${CY+38}M${100-w+2} ${CY+16}Q96 ${CY+46} ${100+S-34} ${CY+58}M${100-S+18} ${CY+40}Q90 ${CY+76} ${100+30} ${CY+82}`,lnC(hj),2,.4)+LN(`M${100-w-4} ${CY}Q94 ${CY+24} ${100+S-24} ${CY+32}`,ltC(hj,.4),2.4,.35)+LN('M70 56Q84 47 104 46',ltC(hj,.55),4,.35)+`</g>`+P_(d,'none',lnC(hj),1.5,' fill-rule="evenodd"')+`<circle cx="${100+w-2}" cy="${CY+6}" r="2.600" fill="#f0d890" stroke="#7a5a20" stroke-width=".8"/>`;hS=symP([0,64],[[24,64,w-4,76,w-2,108],[w-3,134,jw+2,CY-10,ch+8,CY+2],[ch,CY+5,5,CY+6,0,CY+6]]);hS=''}
 else setF(fringe([100-sw,112],[100,46],[100+sw,112],[[142,110,134,88],[118,96,104,82],[88,96,72,86],[60,108,57,100]],[100,48]),'');
 const cast=hS?`<g ${fk}>${P_(hS,skD,0,0,' transform="translate(1.200 5)" opacity=".42"')}</g>`:'';

 /* ============ things they wear on their head and face ============ */
 let ax='',axB='';
 const glass=(shape2,col,wd,tint)=>{let g='';for(const s of[-1,1]){const cx=100+s*ED,cy=EYY+1;if(shape2==='round')g+=`<circle cx="${cx}" cy="${cy}" r="16" fill="${tint||'#fff'}" fill-opacity="${tint?.86:.07}" stroke="${col}" stroke-width="${wd}"/>`;else g+=`<rect x="${cx-16}" y="${cy-11.5}" width="32" height="${tint?22:23}" rx="${tint?8:5}" fill="${tint||'#fff'}" fill-opacity="${tint?.95:.07}" stroke="${col}" stroke-width="${wd}"/>`;if(!tint)g+=LN(`M${cx-9} ${cy+7}L${cx+1} ${cy-9}M${cx-3} ${cy+8}L${cx+5} ${cy-6}`,'#fff',1.6,.17);else g+=LN(`M${cx-10} ${cy-5}q5 -3 10 -2`,'#fff',2,.5)}
  g+=LN(`M${100-ED+15.6} ${EYY-1}Q100 ${EYY-6} ${100+ED-15.6} ${EYY-1}`,col,wd)+LN(`M${100-ED-16} ${EYY-2}L${100-w-2} ${EYY-4}M${100+ED+16} ${EYY-2}L${100+w+2} ${EYY-4}`,col,wd);return g};
 if(acc.includes('glasses')){const rect=['noor','linda','owen','pike'].includes(id);ax+=glass(rect?'rect':'round',id==='pike'?'#a8a8b0':id==='ada'?'#2a1a14':id==='pam'?'#6a4a34':id==='marge'?'#8a2a4a':'#2b2128',id==='pike'?1.4:id==='ada'?2.8:2.2)}
 if(acc.includes('roundglasses'))ax+=glass('round','#c9a24a',1.7);
 if(acc.includes('shades'))ax+=glass('rect','#0b0b0f',2,'#101018');
 if(id==='linda')ax+=LN(`M${100-w-1} 122Q${100-w-7} 156 ${100-NK-10} ${CY+22}M${100+w+1} 122Q${100+w+7} 156 ${100+NK+10} ${CY+22}`,'#c9a24a',1.1,.85);
 if(acc.includes('grease'))ax+=P_(`M${100+w-20} 142q8 -5 14 -1q-5 5 -14 5Z`,'#3a3038',0,0,' opacity=".5"');
 if(acc.includes('dirt'))ax+=`<ellipse cx="${100-w+13}" cy="146" rx="6" ry="2.600" fill="#7a5530" opacity=".45" transform="rotate(14 ${100-w+13} 146)"/>`;
 if(acc.includes('mole'))ax+=`<circle cx="${100+ED-3}" cy="140" r="1.300" fill="#3a1a1c"/>`;
 if(acc.includes('bandaid'))ax+=`<g transform="rotate(-16 ${100+w-15} 145)"><rect x="${100+w-24}" y="141" width="18" height="7.500" rx="3.500" fill="#f6cfa8" stroke="#b98a62" stroke-width=".9"/><rect x="${100+w-18.5}" y="142" width="7" height="5.500" fill="#e9b88a"/></g>`;
 if(acc.includes('flour'))ax+=`<ellipse cx="${100+w-13}" cy="142" rx="7" ry="3" fill="#fff" opacity=".7" transform="rotate(-20 ${100+w-13} 142)"/>`;
 const earY=138;
 if(acc.includes('earring'))ax+=id==='bea'||id==='petra'||id==='marge'?`<circle cx="${100+w+2}" cy="${earY+4}" r="4" fill="none" stroke="#e0b040" stroke-width="1.700"/>`+(id==='marge'?`<circle cx="${100-w-2}" cy="${earY+4}" r="4" fill="none" stroke="#e0b040" stroke-width="1.700"/>`:''):`<circle cx="${100+w+2.4}" cy="${earY-1}" r="2.200" fill="#e8e8f2" stroke="#8a8a9a" stroke-width=".7"/>`;
 if(acc.includes('studs')||id==='sunny')ax+=[-1,1].map(s=>`<circle cx="${100+s*(w+1.6)}" cy="${earY-1}" r="2" fill="#f4fbff" stroke="#8a9ab0" stroke-width=".8"/>`).join('');
 if(acc.includes('pearls')){ax+=[-1,1].map(s=>`<circle cx="${100+s*(w+2)}" cy="${earY+1}" r="3.200" fill="#f8f3ea" stroke="#a89a8a" stroke-width=".8"/>`).join('');let g='';for(let i=0;i<=14;i++){const t=i/14,a=(t-.5)*2;g+=`<circle cx="${n1(100+a*(NK+13))}" cy="${n1(CY+20+(1-a*a)*17)}" r="3.100" fill="#f8f3ea" stroke="#a89a8a" stroke-width=".7"/><circle cx="${n1(99+a*(NK+13))}" cy="${n1(CY+19+(1-a*a)*17)}" r=".9" fill="#fff"/>`}axB+=g}
 if(acc.includes('choker'))axB+=P_(symP([0,CY+13],[[8,CY+13,NK-4,CY+10,NK-.4,CY+7],[NK+.6,CY+14],[NK-4,CY+18,8,CY+21,0,CY+21]]),'#141016','#000',.8)+`<circle cx="100" cy="${CY+24}" r="3.200" fill="#ff3fa4" stroke="#7a0a44" stroke-width=".9"/>`;
 if(acc.includes('choker2'))axB+=P_(symP([0,CY+12],[[8,CY+12,NK-4,CY+9,NK-.4,CY+6],[NK+.4,CY+11],[NK-4,CY+15,8,CY+17,0,CY+17]]),'#1a141c','#000',.6)+`<circle cx="100" cy="${CY+20}" r="3" fill="#ffd166" stroke="#8a6414" stroke-width=".9"/>`;
 if(acc.includes('phones'))axB+='';
 if(acc.includes('headphones'))axB+=LN(`M${100-NK-14} ${CY+16}Q100 ${CY+58} ${100+NK+14} ${CY+16}`,'#e4e4ee',7)+LN(`M${100-NK-14} ${CY+16}Q100 ${CY+58} ${100+NK+14} ${CY+16}`,'#8a8a9a',1)+[-1,1].map(s=>P_(`M${100+s*(NK+4)} ${CY+2}Q${100+s*(NK+24)} ${CY-4} ${100+s*(NK+26)} ${CY+14}Q${100+s*(NK+24)} ${CY+32} ${100+s*(NK+6)} ${CY+30}Z`,lin(CY,CY+32,[[0,'#5ab4ff'],[1,'#1f6ac0']]),'#0f3460',1.4)).join('');
 if(acc.includes('whistle'))axB+=LN(`M${100-NK-6} ${CY+16}Q94 ${CY+58} 101 ${CY+80}M${100+NK+6} ${CY+16}Q110 ${CY+58} 103 ${CY+80}`,'#f4f0ea',2)+P_(`M92 ${CY+80}h17q6 0 6 6q0 7 -7 7q-6 0 -7 -6h-9Z`,'#e8c23c','#7a5a10',1.1)+`<circle cx="107" cy="${CY+86}" r="2" fill="#7a5a10"/>`;
 if(acc.includes('scarf'))axB+=cloth(symP([0,CY+4],[[10,CY+4,NK+4,CY-2,NK+9,CY-5],[NK+20,CY+4,NK+22,CY+18,NK+17,CY+28],[NK,CY+44,14,CY+47,0,CY+47]]),'#c8a04a',fold(`M${100-NK-10} ${CY+8}Q100 ${CY+30} ${100+NK+10} ${CY+6}M${100-NK-12} ${CY+20}Q100 ${CY+42} ${100+NK+12} ${CY+18}`,'#c8a04a',2.6),{y0:CY-6,y1:CY+48})+cloth(`M106 ${CY+38}Q124 ${CY+40} 128 ${CY+50}L132 ${CY+128}L108 ${CY+132}L102 ${CY+52}Z`,'#c8a04a',LN(`M100 ${CY+64}h34M100 ${CY+84}h34M100 ${CY+104}h34`,'#7a4a2a',4.4,.6)+fold(`M116 ${CY+44}Q118 ${CY+90} 118 ${CY+130}`,'#c8a04a',2),{x0:102,x1:132,y0:CY+38,y1:CY+130})+LN(`M110 ${CY+131}v8M116 ${CY+131}v8M122 ${CY+130}v8M128 ${CY+129}v8`,'#c8a04a',2.4);
 if(acc.includes('radio'))axB+='';
 if(acc.includes('clip'))ax+=[0,1].map(i=>`<rect x="${132+i*3}" y="${74+i*9}" width="19" height="4.600" rx="2.300" fill="#c9d2e4" stroke="#6a7288" stroke-width=".9" transform="rotate(62 ${141+i*3} ${76+i*9})"/>`).join('');
 if(acc.includes('catclip'))ax+=`<g transform="translate(66 74) rotate(-18)"><path d="M-9 2L-8 -11L-2 -6H2L8 -11L9 2Q9 9 0 9Q-9 9 -9 2Z" fill="#ff8fc8" stroke="#9a3a6a" stroke-width="1.200"/><circle cx="-3.500" cy="1" r="1.200" fill="#5a1a3a"/><circle cx="3.500" cy="1" r="1.200" fill="#5a1a3a"/></g>`;
 if(acc.includes('stars'))ax+=`<path d="M137 72l2.800 6 6.600 .8 -4.800 4.600 1.200 6.600 -5.800 -3.200 -5.800 3.200 1.200 -6.600 -4.800 -4.600 6.600 -.8Z" fill="#f0cf82" stroke="#8a6420" stroke-width=".9"/>`;
 if(acc.includes('pencil'))ax+=`<g transform="rotate(26 147 92)"><rect x="144.500" y="62" width="5" height="44" fill="#ffc94a" stroke="#7a5312" stroke-width=".9"/><path d="M144.500 106l2.500 8l2.500 -8Z" fill="#e8d2a8" stroke="#7a5312" stroke-width=".8"/><rect x="144.500" y="57" width="5" height="6" fill="#d98a94" stroke="#7a5312" stroke-width=".7"/></g>`;
 if(acc.includes('goggles'))ax+=P_(symP([0,64],[[30,63,w+3,72,w+7,86],[w+6,94],[w,82,28,74,0,75]]),'#5a4232','#2a1a10',1.2)+[-1,1].map(s=>`<circle cx="${100+s*18}" cy="69" r="15" fill="#c9a46a" stroke="#5a3a14" stroke-width="1.400"/><circle cx="${100+s*18}" cy="69" r="11.500" fill="${rad(100+s*18-4,64,14,[[0,'#d8f6ff'],[1,'#4a9ac8']])}" stroke="#5a3a14" stroke-width="1"/><path d="M${100+s*18-7} 66q4 -6 9 -5" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')+`<rect x="95" y="66" width="10" height="5" rx="2" fill="#5a4232"/>`;
 if(acc.includes('catears')){axB+='';ax+=LN(`M${100-w-7} 112Q${100-w-6} 46 100 41Q${100+w+6} 46 ${100+w+7} 112`,'#efeaff',7)+LN(`M${100-w-7} 112Q${100-w-6} 46 100 41Q${100+w+6} 46 ${100+w+7} 112`,'#9a8ac0',1.2)+[-1,1].map(s=>{const X=v=>100+s*v;return P_(`M${X(18)} 45L${X(38)} 10Q${X(48)} 34 ${X(45)} 62Z`,'#efeaff','#8a7ab0',1.5)+P_(`M${X(25)} 46L${X(37)} 21Q${X(43)} 38 ${X(41)} 54Z`,lin(20,56,[[0,'#ffb0dc'],[1,'#ff4aa8']]))+P_(`M${X(w-1)} 106Q${X(w+16)} 100 ${X(w+17)} 120Q${X(w+16)} 140 ${X(w-1)} 134Z`,lin(100,140,[[0,'#ffffff'],[1,'#d0c4f0']]),'#8a7ab0',1.5)+`<ellipse cx="${X(w+9)}" cy="120" rx="4" ry="9" fill="#ff5fb0"/>`}).join('')}
 if(acc.includes('visor'))ax+=P_(symP([0,68],[[26,68,w+2,74,w+6,86],[w+5,100],[w-4,90,24,84,0,85]]),lin(66,100,[[0,'#b8fbff',.95],[1,'#1ab0c8',.9]]),'#0c5a68',1.4)+LN(`M66 78Q98 69 128 76`,'#fff',2.4,.8);
 let BEAN='';if(acc.includes('beanie'))ax+=BEAN=cloth(symP([0,28],[[34,26,w+13,50,w+11,88],[w,84,24,78,0,78]]),'#7a3a4a',LN([-40,-30,-20,-10,0,10,20,30,40].map(v=>`M${100+v*.4} 30Q${100+v} 50 ${100+v*1.15} 84`).join(''),'#4a1a2a',1.8,.45),{y0:26,y1:90,x0:48,x1:152})+cloth(symP([0,74],[[26,74,w+6,80,w+12,86],[w+13,101],[w,96,26,92,0,92]]),'#8a4658',LN([-44,-36,-28,-20,-12,-4,4,12,20,28,36,44].map(v=>`M${100+v*1.08} ${n1(76+Math.abs(v)*.2)}v17`).join(''),'#4a1a2a',1.8,.5),{y0:74,y1:100,x0:48,x1:152})+`<circle cx="100" cy="24" r="12" fill="${rad(96,20,16,[[0,'#fffaf0'],[1,'#c8bfae']])}" stroke="#8a8070" stroke-width="1"/>`+LN('M92 20l4 4M104 16l-3 5M108 27l-5 -1M94 30l4 -3','#a89c88',1.2,.7);
 if(acc.includes('sunhat')){axB+='';hB=P_('M4 78Q100 40 196 78Q176 96 100 96Q24 96 4 78Z',shC('#e8d29a',.7),lnC('#e8d29a'),1.4)+hB;ax+=P_(symP([0,20],[[34,18,46,34,47,68],[30,76,16,78,0,78]]),lin(18,78,[[0,'#f6e6b4'],[1,'#d0b070']]),lnC('#e8d29a'),1.4)+LN('M56 42Q100 50 144 42M54 54Q100 63 146 54M62 32Q100 38 138 32','#b8924a',1.1,.5)+cloth('M53 58Q100 70 147 58L148 70Q100 82 52 70Z','#6f7f4e','',{y0:56,y1:82,x0:50,x1:150})+P_('M0 82Q50 62 100 66Q150 62 200 82Q170 94 144 88Q100 78 56 88Q30 94 0 82Z',lin(64,94,[[0,'#f0dca6'],[1,'#c8a666']]),lnC('#e8d29a'),1.5)+LN('M16 82Q60 70 100 72Q140 70 184 82','#b8924a',1.2,.55)+`<g transform="translate(150 60) rotate(-12)"><ellipse rx="6" ry="4.200" fill="#f0b428" stroke="#3a2408" stroke-width="1"/><path d="M-2 -4v8M2 -4v8" stroke="#3a2408" stroke-width="1.600"/><ellipse cx="-1" cy="-6" rx="4" ry="2.600" fill="#fff" opacity=".75"/><ellipse cx="4" cy="-6" rx="3.400" ry="2.200" fill="#fff" opacity=".6"/></g>`}
 if(acc.includes('beret'))ax+=P_('M46 78Q34 44 84 34Q142 28 152 60Q152 72 140 72Q96 58 62 82Q50 88 46 78Z',lin(32,86,[[0,'#de6a60'],[1,'#a03a34']]),'#5a1614',1.4)+`<path d="M88 35q-1 -8 3 -10" stroke="#a03a34" stroke-width="3.400" stroke-linecap="round" fill="none"/>`;
 if(acc.includes('bandana'))ax+=P_(symP([0,46],[[34,46,w+8,64,w+9,94],[w+2,78,30,68,0,67]]),'#e05a56','#6a1614',1.4)+`<g fill="#fff" opacity=".8">${[[72,64],[86,56],[100,60],[114,56],[128,64],[62,76],[138,76]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.200"/>`).join('')}</g>`;
 let caseB='';if(POSE==='strap'){const X0=100+S-24;caseB=`<g transform="rotate(20 ${X0} 230)">`+P_(`M${X0-9} 96Q${X0-9} 84 ${X0+4} 84Q${X0+17} 84 ${X0+17} 96L${X0+19} 170Q${X0+36} 190 ${X0+36} 230Q${X0+30} 262 ${X0+38} 296Q${X0+42} 350 ${X0+4} 352Q${X0-34} 350 ${X0-30} 296Q${X0-22} 262 ${X0-28} 230Q${X0-28} 190 ${X0-11} 170Z`,lin(84,350,[[0,'#4a3040'],[1,'#241420']]),'#120810',1.6)+LN(`M${X0-3} 96L${X0-4} 172M${X0+12} 100L${X0+13} 172`,'#7a5a6a',1.4,.5)+`</g>`;axB+=`<g ${clip(torso(6,NK+4,CY+8,CY+20,424))}>`+LN(`M${100+S-24} 196Q${100+22} 296 ${100-W-24} 372`,'#1a0f0a',12)+LN(`M${100+S-24} 196Q${100+22} 296 ${100-W-24} 372`,'#8a5c38',9.5)+LN(`M${100+S-24} 196Q${100+22} 296 ${100-W-24} 372`,'#c89a68',1,.6)+`<rect x="${100+S-42}" y="226" width="13" height="11" rx="2" fill="none" stroke="#d8b050" stroke-width="2.400" transform="rotate(32 ${100+S-36} 231)"/></g>`}

 /* ---- seen from behind: the same clothes and hair without the front of anything (the crowd, walking away) ---- */
 if(o.back){const col=of==='hivis'?'#e2f23c':of==='vest'?'#1c1922':of==='apron'||of==='garden'?oc:oc,len={long:300,loose:262,wavy:262,waves:250,bob:174,shag:166,wavyshort:160,fluffy:158,curly:188,pixie:134,short:130,slick:128,buzz:124}[c.style]||130,cut=[...top].length&&0;
  const t=cloth(torso(of==='coat'||of==='hoodie'?6:3,NK+6,CY+8,CY+13,of==='jacket'&&K.B.u?398:HEM),col,sideF(col,3)+fold('M100 224Q98 320 100 410',col,2,.4)+(of==='varsity'?P_(`M20 ${HEM-44}H180V${HEM-20}H20Z`,'#f0ede8'):'')),hd=of==='hoodie'?cloth(`M${100-NK-22} ${CY+10}Q${100-30} ${CY+62} 100 ${CY+66}Q${100+30} ${CY+62} ${100+NK+22} ${CY+10}Q100 ${CY+26} ${100-NK-22} ${CY+10}Z`,shC(oc,.12),fold(`M${100-24} ${CY+24}Q100 ${CY+52} ${100+24} ${CY+24}`,oc,2.4),{y0:CY,y1:CY+66}):'';
  const ar=arm(-1,[S+7,322],[S+15,414],{ang:-6})+arm(1,[S+7,322],[S+15,414],{ang:-6});let h=[-1,1].map(s2=>P_(`M${100+s2*(w-1)} 112Q${100+s2*(w+8)} 108 ${100+s2*(w+7)} 124Q${100+s2*(w+5)} 138 ${100+s2*(w-1)} 134Z`,sk,skL,1.1)).join('')+P_(faceD,skS,skL,1.2);
  const hs=c.style;if(hs==='buzz')h+=P_(symP([0,50],[[34,50,w+3,70,w+3,102],[w+1,124,w-6,140,w-12,146],[20,150,10,150,0,150]]),lin(48,150,[[0,mixC(hr,hrH,.2)],[1,hrS]]),hrL,1.2);
  else if(hs==='curly')h+=hB+P_(symP([0,50],[[40,48,sw+8,72,sw+9,112],[sw+12,146,sw+2,len-10,sw-8,len],[20,len+6,10,len+5,0,len+5]]),HG,hrL,1.3);
  else h+=P_(symP([0,46],[[36,46,sw+2,70,sw+2,104],[sw+3,130,sw+(len>200?8:2),len-24,sw-(len>200?4:10),len],[sw*.5,len+6,sw*.25,len+6,0,len+6]]),HG,hrL,1.4)+sl([-30,-18,-6,6,18,30].map(v=>`M${100+v*.5} 60Q${100+v*1.35} 110 ${100+v*(len>200?1.2:1)} ${len-6}`).join(''),1.3,.42)+shine(100,104,36,44,-50,50,12,10,.4);
  if(['ponytail','hipony'].includes(hs))h+=P_('M92 64C80 110 86 170 100 226C114 170 120 110 108 64Z',HG,hrL,1.4)+sl('M96 76Q92 140 99 204M104 76Q108 140 101 204',1.2,.5);if(['bun','chignon'].includes(hs))h+=`<ellipse cx="100" cy="${hs==='bun'?48:120}" rx="21" ry="18" fill="${HG}" stroke="${hrL}" stroke-width="1.5"/>`;if(hs==='braid')h+=ov;
  if(acc.includes('beanie'))h+=BEAN;
  return`<defs>${D.join('')}</defs>`+legs+ar+P_(neckD,skS)+t+hd+h}

 /* ============ put it together ============ */
 const rot=o.still?0:(E.ti||0)+(K.ti||0);
 const headG=a=>`<g${rot?` transform="rotate(${rot} 100 ${CY})"`:''}>${a}</g>`;
 const armBack=A3[0]+A3[1],armFront=A3[2],armHid=A3[3]||'';
 const blinkG=x==='h'&&K.hp==='closed'?eyesC:o.still?eyesO:`<g class="eo">${eyesO}</g><g class="ec">${eyesC}</g>`;
 const mouthG=talk&&!o.still?`<g class="mc">${mouth}</g><g class="mt">${talk}</g>`:mouth;
 let out=headG(hB)+(o.full?legs:'');
 // clothes that hang over the legs come after them; arms that hang behind the body come before it
 const arms1=armBack;
 out+=caseB+armHid+neck+top+axB+lan+arms1+armFront+over;
 out+=headG(face+cast+beard+mouthG+blinkG+tears+(FRNT?'':'')+hM+hF+browG+ov+ax);
 return`<defs>${D.join('')}</defs>`+out}
const uniq=s=>s.split('§').join(String(++FIGN));
/* how tall they stand next to a 165 cm person */
const hScale=id=>{const L=lookx(id);return(L.B.h||(L.male?MB.h:FB.h))/165};

/* ---------- drawn art from the character creator, framed to match: 0.26 units a pixel, hair top at 47 ---------- */
const ARTP={k:.26,top:47},PORV='-32 2 264 352';
function artPor(A,x){const k=ARTP.k,X=v=>(100+(v-A.cx)*k).toFixed(2),Y=v=>(ARTP.top+(v-A.top)*k).toFixed(2);
 const e=A.ex[x]?x:A.ex[ARTEX[x]]?ARTEX[x]:null,b=A.body,f=A.face;
 return`<image href="${A.img}" x="${X(b[0])}" y="${Y(b[1])}" width="${(b[2]*k).toFixed(2)}" height="${(b[3]*k).toFixed(2)}" preserveAspectRatio="none"/>`+(e&&f?`<image href="${A.ex[e]}" x="${X(f[0])}" y="${Y(f[1])}" width="${(f[2]*k).toFixed(2)}" height="${(f[3]*k).toFixed(2)}" preserveAspectRatio="none"/>`:'')}
/* the creator leaves some hands uncoloured (plain greys): give them the character's skin, once, before the art is used */
const ARTR=new Map();
function artReady(A){if(ARTR.has(A))return ARTR.get(A);const p=new Promise(res=>{const id=Object.keys(window.ART||{}).find(k=>window.ART[k]===A),sk=hx3((CH[id]||CH.ellie).skin),img=new Image();img.onerror=()=>res(A.img);
 img.onload=()=>{try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);const kY=c.height/A.body[3],y0=Math.max(0,Math.round((A.top+1330-A.body[1])*kY)),hh=Math.min(c.height-y0,Math.round(560*kY)),d=x.getImageData(0,y0,c.width,hh),q=d.data;let n=0;
  for(let i=0;i<q.length;i+=4){if(q[i+3]<8)continue;const a=q[i],b=q[i+1],e=q[i+2],mx=Math.max(a,b,e),mn=Math.min(a,b,e);if(mx-mn<16&&mx>70){const l=mx/255;q[i]=sk[0]*l*1.02;q[i+1]=sk[1]*(l*.94+.02);q[i+2]=sk[2]*(l*.9+.02);n++}}
  if(!n)return res(A.img);x.putImageData(d,0,y0);c.toBlob(b=>res(b?URL.createObjectURL(b):A.img),'image/png')}catch(e){res(A.img)}};img.src=A.img});ARTR.set(A,p);return p}
/* a portrait: waist up, everyone at the same scale, taller people a little higher in the frame */
function por(id,x){
 x=x||'n';const key=id+x;let h=PC[key];
 if(!h){const A=artOf(id);h=PC[key]=A?`<svg viewBox="${PORV}" xmlns="http://www.w3.org/2000/svg" aria-label="${CH[id].name}" class="art">${artPor(A,x)}</svg>`
  :`<svg viewBox="${PORV}" xmlns="http://www.w3.org/2000/svg" aria-label="${CH[id].name}"><g transform="translate(0 ${n1((1-hScale(id))*90)})">${figure(id,x)}</g></svg>`}
 return uniq(h)}
/* just the head, for the round pictures in the phone */
function head(id,x){x=x||'n';const key=id+x+'#';let h=PC[key];
 if(!h){const A=artOf(id);h=PC[key]=`<svg viewBox="30 22 140 158" xmlns="http://www.w3.org/2000/svg" aria-label="${CH[id].name}">${A?artPor(A,x):figure(id,x,{still:1})}</svg>`}
 return uniq(h)}
