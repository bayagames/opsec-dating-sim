/* ============ THE CAST, DRAWN ============
   Every character without art of their own (art/chars/) is drawn here, whole: one figure, head to shoes, in the same
   proportions and soft airbrushed style as Ellie's art. The dialogue portrait, the round heads in the phone and the
   people standing in the 3D world are all crops of that one figure.
   Units: a 165 cm person is 800 tall, hair top at y 47, eyes at 121, chin at 172, soles at 848, centred on x 100.

   01a_cast.js    colours, shapes, who everyone is (LOOKX)
   01a_faces.js   eyes, brows, mouths, and seven expressions for every single person (FACES)
   01a_figure.js  the body, clothes cut to fit it, arms, hands, shoes, and putting it all together
   01a_hair.js    hair and things worn on the head
   Colours stay in CH (01_engine.js). The crowd is made of the same parts (crowdSVG). */

/* ---- colour ---- */
const hx3=c=>{c=String(c).replace('#','');if(c.length===3)c=c.replace(/./g,'$&$&');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const toHx=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mixC=(a,b,t)=>{const p=hx3(a),q=hx3(b);return toHx(p.map((v,i)=>v+(q[i]-v)*t))};
const mulC=(a,b)=>{const p=hx3(a),q=hx3(b);return toHx(p.map((v,i)=>v*q[i]/255))};
const lumC=c=>{const p=hx3(c);return(.3*p[0]+.59*p[1]+.11*p[2])/255};
const hslC=c=>{const[r,g,b]=hx3(c).map(v=>v/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;if(!d)return[0,0,l];const s=d/(1-Math.abs(2*l-1)),h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[h*60,Math.min(1,s),l]};
const fromHsl=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))};return toHx([f(0),f(8),f(4)])};
/* a colour in shadow: deeper and richer, never just greyer. Whites go lilac, near-blacks stay readable */
const deep=(c,k)=>{k=k===undefined?1:k;const[h,s,l]=hslC(c);if(l>.72&&s<.5&&!(h>5&&h<50&&s>.35))return mixC(c,mulC(c,'#b3a2c4'),k);if(l<.13)return mixC(c,'#050308',.55*k);
 const to=h<75?h-14*k:h>290?h-4*k:h<160?h+12*k:h+10*k;return fromHsl((to+360)%360,Math.min(1,s*(1+.16*k)),l*(1-.3*k))};
const lite=(c,k)=>mixC(c,lumC(c)<.17?'#8d88b4':'#fff7ee',k===undefined?.16:k);
/* the outline of a colour: a dark, saturated version of itself */
const lnC=c=>{const[h,s,l]=hslC(c);if(l<.13)return mixC(c,'#000',.6);if(l>.72&&s<.45)return mixC(mulC(c,'#6a5478'),'#2a1a34',.12);return fromHsl((h<75?h-10+360:h)%360,Math.min(1,s*1.15+.04),Math.min(.27,l*.36))};
const shC=deep,ltC=lite;// (older names, used by other files)

/* ---- shapes ---- */
const n1=v=>Math.round(v*10)/10;
/* rewrite a path through a function of (x, y); everything comes out absolute */
function xf(d,fn){const t=d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g)||[];let i=0,x=0,y=0,sx=0,sy=0,c='',o='';const N=()=>+t[i++],q=(a,b)=>{const r=fn(a,b);return n1(r[0])+' '+n1(r[1])};
 while(i<t.length){if(/[a-zA-Z]/.test(t[i]))c=t[i++];const C=c.toUpperCase(),r=c!==C;if(C==='Z'){o+='Z';x=sx;y=sy;continue}const bx=r?x:0,by=r?y:0;
  if(C==='M'){x=bx+N();y=by+N();sx=x;sy=y;o+='M'+q(x,y);c=r?'l':'L'}else if(C==='L'){x=bx+N();y=by+N();o+='L'+q(x,y)}else if(C==='H'){x=bx+N();o+='L'+q(x,y)}else if(C==='V'){y=by+N();o+='L'+q(x,y)}
  else if(C==='Q'){const a=bx+N(),b=by+N();x=bx+N();y=by+N();o+='Q'+q(a,b)+' '+q(x,y)}else if(C==='C'){const a=bx+N(),b=by+N(),e=bx+N(),f=by+N();x=bx+N();y=by+N();o+='C'+q(a,b)+' '+q(e,f)+' '+q(x,y)}else i++}
 return o}
/* a smooth curve through points, as cubic pieces [c1x,c1y,c2x,c2y,x,y]; spacing can be uneven */
function crvS(P,closed){const n=P.length,d=[],m=[],at=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))],L=closed?n:n-1;
 for(let i=0;i<L;i++){const a=at(i),b=at(i+1);d[i]=Math.max(.05,Math.sqrt(Math.hypot(b[0]-a[0],b[1]-a[1])))}
 for(let i=0;i<n;i++){if(!closed&&(i===0||i===n-1)){m[i]=null;continue}const a=at(i-1),b=at(i),e=at(i+1),d0=d[(i-1+L)%L],d1=d[i%L];m[i]=[0,1].map(k=>(b[k]-a[k])/d0-(e[k]-a[k])/(d0+d1)+(e[k]-b[k])/d1)}
 if(!closed){const g=(i,j,dd)=>[0,1].map(k=>{const v=(P[Math.max(i,j)][k]-P[Math.min(i,j)][k])/dd;return m[j]?1.5*v-.5*m[j][k]:v});m[0]=g(0,1,d[0]);m[n-1]=g(n-1,n-2,d[L-1])}
 const o=[];for(let i=0;i<L;i++){const a=at(i),b=at(i+1),j=(i+1)%n,D=d[i]/3;o.push([a[0]+m[i][0]*D,a[1]+m[i][1]*D,b[0]-m[j][0]*D,b[1]-m[j][1]*D,b[0],b[1]])}return o}
const segC=s=>`C${n1(s[0])} ${n1(s[1])} ${n1(s[2])} ${n1(s[3])} ${n1(s[4])} ${n1(s[5])}`;
const crv=P=>`M${n1(P[0][0])} ${n1(P[0][1])}`+crvS(P).map(segC).join('');
const blob=P=>`M${n1(P[0][0])} ${n1(P[0][1])}`+crvS(P,true).map(segC).join('')+'Z';
/* a shape symmetrical about x=100: the right half from top to bottom, in offsets from the centre line.
   pieces are [x,y] lines or [c1x,c1y,c2x,c2y,x,y] curves */
const segD=(from,s,sg)=>s.length===2?`L${n1(100+sg*s[0])} ${n1(s[1])}`:`C${n1(100+sg*s[0])} ${n1(s[1])} ${n1(100+sg*s[2])} ${n1(s[3])} ${n1(100+sg*s[4])} ${n1(s[5])}`;
function symP(st,segs){let d=`M${n1(100+st[0])} ${n1(st[1])}`;const pt=i=>i<0?st:segs[i].slice(-2),L=segs.length,X=v=>n1(100-v);for(const s of segs)d+=segD(0,s,1);
 const e=pt(L-1);if(Math.abs(e[0])>.05)d+=`L${X(e[0])} ${n1(e[1])}`;
 for(let i=L-1;i>=0;i--){const s=segs[i],p=pt(i-1);d+=s.length===2?`L${X(p[0])} ${n1(p[1])}`:`C${X(s[2])} ${n1(s[3])} ${X(s[0])} ${n1(s[1])} ${X(p[0])} ${n1(p[1])}`}return d+'Z'}
/* the open outline of pieces a..b of such a shape, on both sides */
const symE=(st,segs,a,b)=>[1,-1].map(sg=>{const p=a?segs[a-1].slice(-2):st;let d=`M${n1(100+sg*p[0])} ${n1(p[1])}`;for(let i=a;i<=b;i++)d+=segD(0,segs[i],sg);return d}).join('');
/* a ribbon with a width at each point: hair, brows, fingers. P: [x,y,w] */
function rib(P,open){const n=P.length,S=crvS(P),T=P.map((p,i)=>{const a=i<n-1?[S[i][0]-p[0],S[i][1]-p[1]]:[p[0]-S[i-1][2],p[1]-S[i-1][3]],l=Math.hypot(a[0],a[1])||1;return[a[0]/l,a[1]/l]});
 const A=P.map((p,i)=>[p[0]-T[i][1]*p[2],p[1]+T[i][0]*p[2]]),B=P.map((p,i)=>[p[0]+T[i][1]*p[2],p[1]-T[i][0]*p[2]]).reverse(),sa=crvS(A),sb=crvS(B),tip=P[n-1][2]>.6;
 const b0=B[0],a1=A[n-1],w=P[n-1][2];return`M${n1(A[0][0])} ${n1(A[0][1])}`+sa.map(segC).join('')+(tip?`C${n1(a1[0]+T[n-1][0]*w*1.2)} ${n1(a1[1]+T[n-1][1]*w*1.2)} ${n1(b0[0]+T[n-1][0]*w*1.2)} ${n1(b0[1]+T[n-1][1]*w*1.2)} ${n1(b0[0])} ${n1(b0[1])}`:`L${n1(b0[0])} ${n1(b0[1])}`)+sb.map(segC).join('')+(open?'':'Z')}
/* a lock of hair along points [x,y], w at its widest, tapering to nothing */
const lockR=(P,w,r)=>{const n=P.length;return rib(P.map((p,i)=>{const t=i/(n-1);return[p[0],p[1],w/2*(t===1?0:Math.pow(1-t,.55)*((r===undefined?.75:r)+t*1.15))]}))};
/* a round-ended stick: fingers */
const stick=(x0,y0,x1,y1,w0,w1)=>{const l=Math.hypot(x1-x0,y1-y0)||1,tx=(x1-x0)/l,ty=(y1-y0)/l,k=.56;w1=w1===undefined?w0:w1;
 return`M${n1(x0+ty*w0)} ${n1(y0-tx*w0)}L${n1(x1+ty*w1)} ${n1(y1-tx*w1)}C${n1(x1+ty*w1+tx*w1*k)} ${n1(y1-tx*w1+ty*w1*k)} ${n1(x1+tx*w1+ty*w1*k)} ${n1(y1+ty*w1-tx*w1*k)} ${n1(x1+tx*w1)} ${n1(y1+ty*w1)}C${n1(x1+tx*w1-ty*w1*k)} ${n1(y1+ty*w1+tx*w1*k)} ${n1(x1-ty*w1+tx*w1*k)} ${n1(y1+tx*w1+ty*w1*k)} ${n1(x1-ty*w1)} ${n1(y1+tx*w1)}L${n1(x0-ty*w0)} ${n1(y0+tx*w0)}Z`};
const roundR=(x,y,w,h,r)=>`M${n1(x+r)} ${n1(y)}L${n1(x+w-r)} ${n1(y)}Q${n1(x+w)} ${n1(y)} ${n1(x+w)} ${n1(y+r)}L${n1(x+w)} ${n1(y+h-r)}Q${n1(x+w)} ${n1(y+h)} ${n1(x+w-r)} ${n1(y+h)}L${n1(x+r)} ${n1(y+h)}Q${n1(x)} ${n1(y+h)} ${n1(x)} ${n1(y+h-r)}L${n1(x)} ${n1(y+r)}Q${n1(x)} ${n1(y)} ${n1(x+r)} ${n1(y)}Z`;
const ovalP=(x,y,rx,ry)=>{ry=ry===undefined?rx:ry;const k=.5523;return`M${n1(x-rx)} ${n1(y)}C${n1(x-rx)} ${n1(y-ry*k)} ${n1(x-rx*k)} ${n1(y-ry)} ${n1(x)} ${n1(y-ry)}C${n1(x+rx*k)} ${n1(y-ry)} ${n1(x+rx)} ${n1(y-ry*k)} ${n1(x+rx)} ${n1(y)}C${n1(x+rx)} ${n1(y+ry*k)} ${n1(x+rx*k)} ${n1(y+ry)} ${n1(x)} ${n1(y+ry)}C${n1(x-rx*k)} ${n1(y+ry)} ${n1(x-rx)} ${n1(y+ry*k)} ${n1(x-rx)} ${n1(y)}Z`};
/* a smooth outline x = f(y) through knots [y,x]: the sides of a body */
function prof(K){const n=K.length,Y=K.map(k=>k[0]),V=K.map(k=>k[1]),m=V.map((v,i)=>{if(!i)return(V[1]-V[0])/(Y[1]-Y[0]);if(i===n-1)return(V[i]-V[i-1])/(Y[i]-Y[i-1]);const a=Y[i]-Y[i-1],b=Y[i+1]-Y[i];return((v-V[i-1])/a*b+(V[i+1]-v)/b*a)/(a+b)});
 const x=y=>{if(y<=Y[0])return V[0];if(y>=Y[n-1])return V[n-1];let i=0;while(y>Y[i+1])i++;const h=Y[i+1]-Y[i],t=(y-Y[i])/h,u=1-t;return V[i]*u*u*(1+2*t)+m[i]*h*t*u*u+V[i+1]*t*t*(3-2*t)-m[i+1]*h*t*t*u};return{x,ys:Y}}
const seedR=s=>{let h=2166136261;for(const c of String(s))h=(h^c.charCodeAt(0))*16777619>>>0;return()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296}};

/* ---- a box of brushes: collects the gradients, clips and blurs one figure needs ---- */
function brushes(){const D=[],have={},U='§';let n=0;// § becomes a number unique to each copy on the page, so ids never collide
 const stops=a=>a.map(([o,c,q])=>`<stop offset="${o}" stop-color="${c}"${q===undefined?'':` stop-opacity="${n1(q*100)/100}"`}/>`).join('');
 const Z={D,warp:null,
  lin:(y0,y1,s,x0,x1)=>{const i='g'+U+'_'+n++;D.push(`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${n1(x0||0)}" y1="${n1(y0)}" x2="${n1(x1||0)}" y2="${n1(y1)}">${stops(s)}</linearGradient>`);return`url(#${i})`},
  rad:(cx,cy,r,s,t)=>{const i='g'+U+'_'+n++;if(Z.warp)[cx,cy]=Z.warp(cx,cy);D.push(`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}"${t?` gradientTransform="${t}"`:''}>${stops(s)}</radialGradient>`);return`url(#${i})`},
  w:d=>Z.warp?xf(d,Z.warp):d,
  clip:d=>{const i='c'+U+'_'+n++;D.push(`<clipPath id="${i}">${(Array.isArray(d)?d:[d]).map(q=>`<path d="${Z.w(q)}"/>`).join('')}</clipPath>`);return`clip-path="url(#${i})"`},
  blur:v=>{const k='b'+String(v).replace('.','_')+U;if(!have[k]){have[k]=1;D.push(`<filter id="${k}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${v}"/></filter>`)}return` filter="url(#${k})"`},
  /* a filled shape, a line, a soft-edged shape */
  P:(d,f,s,w,x)=>`<path d="${Z.w(d)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w||1.3}" stroke-linejoin="round" stroke-linecap="round"`:''}${x||''}/>`,
  L:(d,s,w,op)=>`<path d="${Z.w(d)}" fill="none" stroke="${s}" stroke-width="${w||1}" stroke-linecap="round" stroke-linejoin="round"${op===undefined?'':` stroke-opacity="${op}"`}/>`,
  S:(d,f,b,op)=>`<g${Z.blur(b)}><path d="${Z.w(d)}" fill="${f}" fill-opacity="${op===undefined?1:n1(op*100)/100}"/></g>`,
  O:(x,y,r,f,s,w,op)=>Z.P(ovalP(x,y,Array.isArray(r)?r[0]:r,Array.isArray(r)?r[1]:r),f,s,w,op===undefined?'':` opacity="${op}"`)};
 return Z}

/* ---- who they are ----
   f  face: w half-width at the cheekbones, j jaw half-width, c chin half-width, y chin height
   e  eyes: k shape (round almond cat droop soft hooded), w h l half-width, opening above and below, t tilt, ls lashes 0..3, ln liner 0..2, sd eyeshadow colour
   b  brows: t thickness, a arch, r tilt, y height      n nose: button soft fine strong broad       m mouth: w, c lip colour, f fullness, g gloss
   B  build: h height in cm, sh shoulders, bu bust, bv how full, wa waist, hi hips, be belly, tb thighs, kn knee, ca calf, an ankle, ar arm, nk neck, bt how full behind, sy how high (-) or low (+) that sits
   pose: how they hold their arms     st: which way their weight falls (+ right, - left)     age 0..3 */
const BF={h:167,sh:76,bu:70,bv:1,wa:52,hi:84,be:0,tb:3,kn:23.5,ca:25,an:13,ar:14,nk:16},BM={h:178,sh:90,bu:77,bv:0,wa:66,hi:71,be:0,tb:1,kn:25,ca:26,an:15,ar:17.5,nk:21};
/* how each of them stands. ws: feet wider apart (+) or closer (-). st: which hip carries the weight (+ right, - left as you face them) and how far it goes; tw: how far
   the body is turned away from square on; fo: how far out the free foot is; kb: the free knee, + out, - in; li: that foot a little
   further back. From behind it's the same stance seen from the other side */
const STANCE={ellie:{st:-9,tw:.14,fo:5,kb:-5,li:3},nyx:{st:14,tw:-.18,fo:15,kb:5,li:3},ada:{st:-6,tw:.1,fo:2,kb:-8,li:1,ws:-1},priya:{st:12,tw:.22,fo:7,kb:0,li:4,ws:-1},juno:{st:-12,tw:-.12,fo:2,kb:-11,li:5},kit:{st:11,tw:-.14,fo:17,kb:6,li:2,ws:3},kitc:{st:14,tw:.2,fo:15,kb:5,li:3,ws:3},
 rin:{st:-10,tw:.17,fo:1,kb:-9,li:4},bea:{st:15,tw:-.16,fo:11,kb:3,li:3},mira:{st:5,tw:.2,fo:0,kb:0,li:2,ws:-2},saoirse:{st:10,tw:-.14,fo:9,kb:2,li:2},sunny:{st:-13,tw:.14,fo:16,kb:6,li:2,ws:5},tilly:{st:9,tw:-.12,fo:3,kb:-9,li:3},petra:{st:-15,tw:-.2,fo:16,kb:6,li:3,ws:4},
 astrid:{st:7,tw:.13,fo:2,kb:-4,li:2,ws:-1},yuki:{st:14,tw:-.16,fo:13,kb:5,li:3,ws:1},vesper:{st:17,tw:.22,fo:8,kb:3,li:4},delphine:{st:10,tw:-.21,fo:3,kb:-3,li:4,ws:-2},noor:{st:-6,tw:.16,fo:2,kb:0,li:1,ws:-1},fern:{st:9,tw:-.11,fo:6,kb:-5,li:3},wren:{st:-10,tw:.12,fo:14,kb:4,li:2,ws:5},
 pia:{st:-13,tw:-.15,fo:6,kb:-6,li:3},linda:{st:12,tw:.2,fo:4,kb:-3,li:3,ws:-2},pam:{st:5,tw:.1,fo:3,kb:-2,li:1},marge:{st:8,tw:-.1,fo:8,kb:0,li:1,ws:2},nell:{st:11,tw:-.15,fo:10,kb:3,li:2},
 krall:{st:0,tw:0,fo:4,ws:3},pike:{st:-4,tw:.09,fo:5},owen:{st:3,tw:-.08,fo:3},ashgrove:{st:0,tw:.05,fo:2},jonah:{st:6,tw:-.1,fo:7},dave:{st:6,tw:.09,fo:8,ws:2},davex:{st:-4,tw:.07,fo:7},victor:{st:7,tw:-.12,fo:6,ws:1},gary:{st:-3,tw:.07,fo:5},hart:{st:3,tw:.09,fo:4,ws:2}};
STANCE.ellie2=STANCE.ellie;STANCE.rin2=STANCE.rin;STANCE.rin={st:11,tw:-.16,fo:13,kb:5,li:3,ws:1};
const LOOKX={
 ellie:{f:{w:42,j:32,c:6,y:172},e:{k:'round',w:13,h:9.2,l:6.6,ls:2},b:{t:3.4,a:3},n:'button',m:{w:11.8,c:'#d4736c',f:1.35,g:1},blush:.45,B:{h:165,sh:78,bu:70.7,bv:1.35,wa:53,hi:90,tb:5,kn:24,ca:25.5,ar:14,nk:15.5,bt:1.45,sy:2,bs:'heart',hr:0.3},pose:'hip',st:0},
 ellie2:{f:{w:42,j:32,c:6,y:172},e:{k:'round',w:13,h:9.2,l:6.6,ls:2},b:{t:3.4,a:3},n:'button',m:{w:11.8,c:'#d4736c',f:1.35,g:1},blush:.45,B:{h:165,sh:78,bu:70.7,bv:1.35,wa:53,hi:90,tb:5,kn:24,ca:25.5,ar:14,nk:15.5,bt:1.45,sy:2,bs:'heart',hr:0.3},pose:'front',st:0},
 nyx:{f:{w:41,j:29.5,c:4.5,y:172.5},e:{k:'cat',w:13,h:8.2,l:5.8,t:1,ls:2,ln:1.5,sd:'#4a1030'},b:{t:2.9,a:2.6,r:1.2,y:1},n:'fine',m:{w:10,c:'#8e2440',f:1.25,g:1},B:{h:172,sh:76,bu:67.2,bv:1.05,wa:49,hi:87,tb:3,ar:13.5,nk:15.5,bt:1.15,sy:-6,bs:'round'},pose:'cross',st:7},
 ada:{f:{w:43.5,j:35,c:7.5,y:170},e:{k:'round',w:13.2,h:9.6,l:7,ls:2},b:{t:3.4,a:2.8,y:-1},n:'broad',m:{w:11.5,c:'#a04a44',f:1.7},B:{h:157,sh:71,bu:63.6,bv:.95,wa:52,hi:92,tb:6,kn:24.5,ca:25.5,ar:13.5,nk:14.5,bt:1.5,sy:6,bs:'round',hr:0.3},pose:'laptop',st:-4},
 priya:{f:{w:41,j:30.5,c:5.5,y:173},e:{k:'almond',w:13.2,h:8.6,l:6.2,ls:2.6,ln:.9},b:{t:3.6,a:3.6,r:.6},n:'fine',m:{w:11,c:'#a84a50',f:1.35},B:{h:168,sh:76,bu:68,bv:1.15,wa:49,hi:86,tb:3,ar:13.2,nk:15.5,bt:1.2,sy:-4,bs:'ath'},pose:'phone',st:6},
 juno:{f:{w:43,j:31.5,c:4,y:170.5},e:{k:'round',w:13.6,h:10.2,l:7.2,t:.4,ls:3,ln:.6,lc:'#8a2468',sd:'#f27ab8'},b:{t:2.1,a:3.4,y:-1.5},n:'button',m:{w:10,c:'#ee5f92',f:1.2,g:1},B:{h:160,sh:72,bu:70.2,bv:1.7,wa:49,hi:87,tb:5,ar:13,nk:14.5,bt:1.3,sy:-2,bs:'heart'},pose:'peace',st:-6},
 kit:{f:{w:41.5,j:33.5,c:7,y:174},e:{k:'soft',w:12.4,h:8.8,l:6.2,ls:1.6},b:{t:3.6,a:2},n:'soft',m:{w:12,c:'#b8625c',f:1},B:{h:177,sh:85,bu:72,bv:.9,wa:54,hi:98,tb:5,kn:25,ca:27,ar:16,nk:17.5,bt:1.75,sy:-3,bs:'full',hr:1},pose:'thumbs',st:5},
 kitc:{f:{w:41.5,j:33.5,c:7,y:174},e:{k:'almond',w:12.8,h:9,l:6.2,ls:2.6,ln:1.1,lc:'#0c4a5c',sd:'#2bb8d0'},b:{t:3.2,a:2.8,r:.6},n:'soft',m:{w:12,c:'#c8566a',f:1.15,g:1},B:{h:182,sh:86,bu:73,bv:1,wa:54,hi:96,tb:5,kn:25,ca:27,ar:16,nk:17.5,bt:1.75,sy:-3,bs:'full',hr:0.8},pose:'hips',st:6},
 rin:{f:{w:42.5,j:31.5,c:5.5,y:170},e:{k:'hooded',w:13,h:8.8,l:6.6,ls:2,sd:'#d890b8'},b:{t:2.4,a:2,r:-.6,c:'#a48cc8'},n:'button',m:{w:8.6,c:'#dc7f8c',f:1.05,g:1},B:{h:158,sh:70,bu:55.2,bv:0,wa:46,hi:89,tb:5,kn:23.5,ar:12.6,nk:14.5,bt:1.5,sy:2,bs:'round',hr:0.5},pose:'thumbs',st:-5},
 bea:{f:{w:43.5,j:35.5,c:8,y:172},e:{k:'almond',w:12.6,h:8.8,l:6.2,ls:2},b:{t:3.8,a:2.4},n:'soft',m:{w:12.8,c:'#c04a48',f:1.45},B:{h:170,sh:82,bu:81,bv:1.9,wa:63,hi:101,be:.35,tb:5,kn:27,ca:28,an:15,ar:17.5,nk:17,bt:1.5,sy:6,bs:'wide',hr:0.6},pose:'hip',st:8},
 mira:{f:{w:40.5,j:29,c:4,y:174},e:{k:'almond',w:13,h:8.6,l:6.4,t:.6,ls:2,sd:'#8c94b8'},b:{t:2.2,a:2.4},n:'fine',m:{w:10,c:'#c77f8c',f:1.1},B:{h:175,sh:75,bu:65.5,bv:.95,wa:50,hi:92,tb:4,ar:12.8,nk:14.5,bt:1.95,sy:-1,bs:'heart',hr:0.6},pose:'front',st:5},
 saoirse:{f:{w:41,j:30.5,c:5,y:173},e:{k:'cat',w:12.8,h:8.2,l:6,ls:2},b:{t:3,a:2.2,r:.5},n:'fine',m:{w:11,c:'#b85c50',f:1.05},B:{h:167,sh:76,bu:70,bv:1.4,wa:52,hi:91,tb:4,ar:13.6,nk:15.5,bt:1.4,sy:2,bs:'heart'},pose:'notebook',st:6},
 sunny:{f:{w:41.5,j:33.5,c:7.5,y:173},e:{k:'almond',w:12.8,h:8.4,l:6,ls:2.4,ln:.6},b:{t:3.5,a:2.8,c:'#2a1a10'},n:'broad',m:{w:12.6,c:'#8a3a38',f:1.75},B:{h:173,sh:86,bu:78,bv:1.4,wa:54,hi:98,tb:4,kn:27.5,ca:28.5,ar:16.2,nk:17,bt:1.8,sy:-4,bs:'full',hc:1.18},pose:'radio',st:-6},
 tilly:{f:{w:45.5,j:38.5,c:9,y:171},e:{k:'soft',w:12.4,h:9.2,l:6.6,ls:1.8},b:{t:3,a:3},n:'button',m:{w:12,c:'#cf6f6a',f:1.2},B:{h:158,sh:83,bu:87,bv:2,wa:65,hi:106,be:.45,tb:5,kn:30.5,ca:31,an:16,ar:18.4,nk:17,bt:1.8,sy:3,bs:'soft',hc:1.22},pose:'bib',st:4,blush:.5},
 petra:{f:{w:42.5,j:35.5,c:8,y:173},e:{k:'almond',w:12.4,h:8,l:5.8,ls:1.8},b:{t:4,a:2,r:.6},n:'strong',m:{w:12.6,c:'#b4584e',f:1.15},B:{h:172,sh:88,bu:78.5,bv:1.5,wa:60,hi:97,tb:5,kn:27,ca:29,ar:19,nk:18.5,bt:1.65,sy:0,bs:'wide',hr:0.6},pose:'hips',st:-7},
 astrid:{f:{w:42.5,j:32.5,c:5.5,y:171.5},e:{k:'droop',w:13,h:9.2,l:6.8,ls:2},b:{t:2.5,a:2.8},n:'button',m:{w:10.2,c:'#d8808a',f:1.15},B:{h:168,sh:76,bu:72.8,bv:1.65,wa:54,hi:91,be:.1,tb:3,ar:14,nk:15,bt:1.25,sy:2,bs:'soft'},pose:'cup',st:4},
 yuki:{f:{w:42,j:30,c:4.5,y:170.5},e:{k:'cat',w:13,h:8.6,l:6.2,t:.6,ls:2,ln:1},b:{t:2.7,a:1.4,r:1},n:'button',m:{w:10.2,c:'#c8646a',f:.95},B:{h:155,sh:71,bu:61.5,bv:.8,wa:49,hi:94.5,tb:6,kn:24.5,ca:25.5,ar:13,nk:14,bt:2.25,sy:2,sl:1.14,bs:'full',hr:.8,hc:1.12},pose:'pockets',st:7},
 vesper:{f:{w:41.5,j:31,c:5,y:173},e:{k:'hooded',w:13.6,h:8.6,l:6,t:1.4,ls:3,ln:1.6,sd:'#5a1a2c'},b:{t:3,a:4.2,r:.6},n:'fine',m:{w:11.8,c:'#b30f2c',f:1.9,g:1},B:{h:175,sh:78,bu:77.7,bv:2,wa:52,hi:97,tb:4,ar:14,nk:15,bt:1.55,sy:1,bs:'heart'},pose:'hip',st:9},
 delphine:{f:{w:40.5,j:31,c:5.5,y:174.5},e:{k:'almond',w:12.6,h:8,l:5.8,t:.6,ls:2.4,ln:.9,sd:'#a88a98'},b:{t:2.7,a:3.2},n:'fine',m:{w:11,c:'#bc4f5e',f:1.25,g:1},B:{h:173,sh:75,bu:67,bv:1.1,wa:50,hi:89,tb:3,ar:13,nk:15,bt:1.25,sy:-3,bs:'round'},pose:'tablet',st:6},
 noor:{f:{w:42,j:32.5,c:6,y:172},e:{k:'almond',w:13.2,h:9,l:6.6,ls:2.8,ln:1},b:{t:3.7,a:3},n:'strong',m:{w:11,c:'#a8504c',f:1.35},B:{h:165,sh:77,bu:72.5,bv:1.4,wa:57,hi:95,be:.2,tb:5,ar:14.5,nk:16,bt:1.2,sy:5,bs:'wide',hr:0.4},pose:'folder',st:-4},
 fern:{f:{w:44.5,j:37,c:8,y:171.5},e:{k:'droop',w:12.4,h:8.8,l:6.4,ls:1.6},b:{t:3.1,a:2.4},n:'soft',m:{w:11.8,c:'#c56a5c',f:1.15},B:{h:167,sh:81,bu:77.2,bv:1.5,wa:66,hi:105,be:.6,tb:5,kn:28,ca:28.5,an:15.5,ar:17.5,nk:17,bt:1.55,sy:9,bs:'soft',hr:0.5},pose:'gloves',st:5},
 wren:{f:{w:42.5,j:34.5,c:7,y:173},e:{k:'round',w:12.6,h:9,l:6.4,ls:1.5},b:{t:3.4,a:2.2},n:'soft',m:{w:12.8,c:'#c0625a',f:1.05},B:{h:170,sh:85,bu:70.7,bv:.85,wa:57,hi:93,tb:6,kn:25.5,ca:28,ar:15.6,nk:17,bt:1.35,sy:-8,bs:'ath',hr:0.4},pose:'pockets',st:-6},
 pia:{f:{w:42.5,j:32.5,c:5.5,y:171},e:{k:'droop',w:13.4,h:9.8,l:7,ls:2.2},b:{t:3,a:2.2,r:-.8},n:'button',m:{w:10,c:'#bc5c58',f:1.35},B:{h:162,sh:74,bu:68,bv:1.2,wa:53,hi:91,tb:6,ar:13.4,nk:14.8,bt:1.45,sy:4,bs:'round'},pose:'strap',st:-5},
 pam:{f:{w:43,j:35.5,c:8,y:172},e:{k:'soft',w:11.6,h:7.6,l:5.8,ls:1},b:{t:2.6,a:2.6},n:'soft',m:{w:10.8,c:'#b0685e',f:.9},B:{h:160,sh:78,bu:75.5,bv:1.45,wa:64,hi:98,be:.45,tb:4,ar:16,nk:16.5,bt:1.3,sy:8,bs:'soft',hr:0.4},pose:'cup',st:3,age:1},
 linda:{f:{w:41.5,j:33,c:7,y:174},e:{k:'almond',w:12.8,h:8.8,l:6.3,t:.4,ls:2.2,ln:.6,sd:'#a8808a'},b:{t:2.8,a:3.6,r:.2},n:'fine',m:{w:11.4,c:'#b8484f',f:1.4,g:1},blush:.25,B:{h:167,sh:78,bu:74.8,bv:1.6,wa:56,hi:95,be:.1,tb:4,ar:14.5,nk:16,bt:1.45,sy:2,bs:'heart'},pose:'cross',st:5},
 marge:{f:{w:46,j:39.5,c:9.5,y:171},e:{k:'soft',w:11.6,h:7.6,l:5.8,ls:1.2},b:{t:2.8,a:3,c:'#a8a4a4'},n:'broad',m:{w:12.4,c:'#9c4a44',f:1.3},B:{h:157,sh:87,bu:86.7,bv:1.9,wa:79,hi:110,be:.9,tb:5,kn:30,ca:30,an:17,ar:20,nk:18.5,bt:1.45,sy:10,bs:'soft',hr:0.4},pose:'hips',st:4,age:1.2},
 nell:{f:{w:42.5,j:33,c:6,y:172},e:{k:'round',w:12.8,h:9.2,l:6.6,ls:1.6},b:{t:2.9,a:2.4},n:'soft',m:{w:11.8,c:'#c0685e',f:1},B:{h:168,sh:75,bu:63.5,bv:.75,wa:54,hi:85,tb:4,ar:13.2,nk:15.5,bt:1.1,sy:-4,bs:'ath'},pose:'strap',st:5},
 krall:{f:{w:45,j:41,c:16,y:178,q:1},e:{k:'narrow',w:10.6,h:5.8,l:4.4,ls:0},b:{t:5,a:.6,r:2,y:2.5},n:'broad',m:{w:12.4,c:'#a06a5a',f:.5},B:{h:186,sh:104,bu:92,wa:84,hi:80,ar:22,nk:27,kn:28,ca:29,an:17},pose:'front',st:0,age:1.4,male:1},
 pike:{f:{w:40,j:32.5,c:9,y:179,q:.3},e:{k:'droop',w:10.8,h:6.6,l:5,ls:0},b:{t:3.4,a:1.6,r:-.8},n:'strong',m:{w:11,c:'#a86a5a',f:.5},B:{h:178,sh:81,bu:68,wa:61,hi:66,ar:14.5,nk:18},pose:'pocket',st:-4,age:2,male:1},
 owen:{f:{w:43.5,j:37.5,c:13,y:176,q:.4},e:{k:'soft',w:11,h:7,l:5.4,ls:0},b:{t:3.8,a:1.8,r:-.5},n:'soft',m:{w:11.5,c:'#a86a5a',f:.6},B:{h:175,sh:87,bu:77,wa:76,hi:75,be:.5,ar:17,nk:21.5},pose:'clipboard',st:3,age:1,male:1},
 ashgrove:{f:{w:38.5,j:30.5,c:8.5,y:181,q:.4},e:{k:'narrow',w:10.6,h:6,l:4.6,ls:0},b:{t:3.2,a:1.4,r:.6},n:'strong',m:{w:10.5,c:'#a07468',f:.4},B:{h:182,sh:83,bu:69,wa:60,hi:65,ar:14.5,nk:18},pose:'cane',st:0,age:3,male:1},
 jonah:{f:{w:40.5,j:32.5,c:8.5,y:177,q:.3},e:{k:'droop',w:12,h:8,l:6,ls:.6},b:{t:3.8,a:1.6,r:-1},n:'soft',m:{w:10.5,c:'#9c5a50',f:.9},B:{h:178,sh:85,bu:71,wa:62,hi:67,ar:15.5,nk:19},pose:'pockets',st:5,male:1},
 dave:{f:{w:43,j:38.5,c:14,y:176.500,q:.8},e:{k:'soft',w:11.4,h:7.4,l:5.6,ls:0},b:{t:4.200,a:1.6},n:'strong',m:{w:13.6,c:'#b26a5a',f:.8},B:{h:182,sh:100,bu:87,wa:71,hi:74,ar:22.5,nk:25,tb:4,kn:28,ca:30},pose:'hips',st:5,male:1},
 davex:{f:{w:43,j:38.5,c:14,y:176.500,q:.8},e:{k:'soft',w:11.4,h:7.6,l:5.6,ls:0},b:{t:4.200,a:1.6,r:-.6},n:'strong',m:{w:13,c:'#b26a5a',f:.8},B:{h:182,sh:100,bu:87,wa:71,hi:74,ar:22.5,nk:25,tb:4,kn:28,ca:30},pose:'pockets',st:-4,male:1},
 victor:{f:{w:41,j:35.5,c:12,y:179,q:.7},e:{k:'narrow',w:11.4,h:6.8,l:5,t:.4,ls:0},b:{t:4,a:1.8,r:1},n:'strong',m:{w:12.4,c:'#a8685c',f:.7},B:{h:187,sh:95,bu:80,wa:68,hi:70,ar:17.5,nk:21.5},pose:'pocket',st:6,age:1.200,male:1},
 gary:{f:{w:45,j:40.5,c:14,y:174,q:.3},e:{k:'round',w:11,h:7.4,l:5.6,ls:0},b:{t:3.4,a:2.4,c:'#a8482a'},n:'soft',m:{w:13,c:'#b26a5a',f:.7},B:{h:172,sh:88,bu:81,wa:81,hi:76,be:.8,ar:17.5,nk:23},pose:'mug',st:-3,male:1},
 hart:{f:{w:42.5,j:37,c:12,y:177,q:.6},e:{k:'droop',w:11.2,h:7,l:5.4,ls:0},b:{t:4,a:1.6,r:-.4},n:'broad',m:{w:11.8,c:'#6e3c34',f:1.1},B:{h:181,sh:93,bu:82,wa:78,hi:75,be:.4,ar:18,nk:23.5},pose:'notebook',st:3,age:1.7,male:1}
};
LOOKX.rin2=Object.assign({},LOOKX.rin,{pose:'back'});
const lookx=id=>LOOKX[id]||LOOKX[ARTBASE[id]]||LOOKX.priya;
