/* ============ PROP KIT: shared pieces for the office and the station ============ */
/* Everything here is sized in metres and placed from a reference point, so props sit on floors and against wall
   faces exactly (no overlaps to flicker), and textured faces tile at their real size (nothing stretched). */
// a panel whose texture repeats every tw x th metres
function kTq(cx,y,cz,w,h,dir,m,tw,th){const hw=w/2,u=w/(tw||w),v=h/(th||h);
 if(dir==='s')quad([cx-hw,y,cz],[cx+hw,y,cz],[cx+hw,y+h,cz],[cx-hw,y+h,cz],m,u,v);if(dir==='n')quad([cx+hw,y,cz],[cx-hw,y,cz],[cx-hw,y+h,cz],[cx+hw,y+h,cz],m,u,v);
 if(dir==='e')quad([cx,y,cz+hw],[cx,y,cz-hw],[cx,y+h,cz-hw],[cx,y+h,cz+hw],m,u,v);if(dir==='w')quad([cx,y,cz-hw],[cx,y,cz+hw],[cx,y+h,cz+hw],[cx,y+h,cz-hw],m,u,v)}
// a sign whose texture has the sign's own proportions
function kSign(cx,y,cz,w,h,dir,t,fg,bg,lit){panel(cx,y,cz,w,h,dir,signM(t,fg,bg,w,h,lit))}
// a box given by its centre on the floor and its size
function kBox(x,y,z,w,h,d,m,o){box(x-w/2,y,z-d/2,x+w/2,y+h,z+d/2,m,o)}
// a box fixed to a wall: o is the wall's orientation ('h' runs along x, 'v' along z), face its room-side plane,
// s which way the room lies (+1/-1), a0..a1 along the wall, d0..d1 out from the face
function kWall(o,face,s,a0,a1,y0,y1,d0,d1,m,col){const p0=face+s*d0,p1=face+s*d1;if(o==='h')box(a0,y0,Math.min(p0,p1),a1,y1,Math.max(p0,p1),m,{col:!!col});else box(Math.min(p0,p1),y0,a0,Math.max(p0,p1),y1,a1,m,{col:!!col})}
// a picture/screen/sign on a wall face, just proud of it
function kOnWall(o,face,s,c,w,y,h,m,tw,th){const p=face+s*.006;if(o==='h')kTq(c,y,p,w,h,s>0?'s':'n',m,tw,th);else kTq(p,y,c,w,h,s>0?'e':'w',m,tw,th)}
// a straight beam of square-ish section between two points (any angle): side vector sv sets which way its width lies
function kBeam(p0,p1,w,h,m,sv){const d=[p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],L=Math.hypot(...d);if(L<1e-4)return;const u=d.map(v=>v/L);
 let s=sv||(Math.abs(u[1])>.9?[1,0,0]:[0,1,0]);let t=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]];const tl=Math.hypot(...t);t=t.map(v=>v/tl);
 s=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]];
 const P=(a,b,c)=>[p0[0]+u[0]*a+s[0]*b+t[0]*c,p0[1]+u[1]*a+s[1]*b+t[1]*c,p0[2]+u[2]*a+s[2]*b+t[2]*c],hw=w/2,hh=h/2;
 const c=[[-hw,-hh],[hw,-hh],[hw,hh],[-hw,hh]];
 for(let i=0;i<4;i++){const[a1,b1]=c[i],[a2,b2]=c[(i+1)%4];quad(P(0,a1,b1),P(0,a2,b2),P(L,a2,b2),P(L,a1,b1),m,L*(m.s||.5),.5)}}
// a desk: top, two panel ends, a modesty panel on the side away from the sitter (facing f)
function kDesk(x,z,w,d,f,m,y,h,lg){y=y||0;h=h||.74;const hz=f==='n'||f==='s',W=hz?w:d,D=hz?d:w,leg=lg||MT.plain('#d8dce4');
 box(x-W/2,y+h-.03,z-D/2,x+W/2,y+h,z+D/2,m,{col:false});
 if(hz){for(const k of[-1,1])box(x+k*(W/2-.03)-.025,y,z-D/2+.04,x+k*(W/2-.03)+.025,y+h-.03,z+D/2-.04,leg,{col:false});const mz=f==='n'?z-D/2+.08:z+D/2-.08;box(x-W/2+.06,y+.3,mz-.01,x+W/2-.06,y+h-.03,mz+.01,leg,{col:false})}
 else{for(const k of[-1,1])box(x-W/2+.04,y,z+k*(D/2-.03)-.025,x+W/2-.04,y+h-.03,z+k*(D/2-.03)+.025,leg,{col:false});const mx=f==='w'?x-W/2+.08:x+W/2-.08;box(mx-.01,y+.3,z-D/2+.06,mx+.01,y+h-.03,z+D/2-.06,leg,{col:false})}
 colBox(x-W/2,z-D/2,x+W/2,z+D/2,y,y+h)}
// a monitor on a stand, its screen facing direction f (the sitter looks the other way at it)
function kMonitor(x,y,z,f,m,w){w=w||.56;const h=w*.6,k=MT.plain('#16161c'),hz=f==='n'||f==='s';const s={n:-1,s:1,e:1,w:-1}[f];
 if(hz){box(x-.11,y,z-.09,x+.11,y+.012,z+.09,k,{col:false});box(x-.025,y+.012,z-s*.02-.015,x+.025,y+.2,z-s*.02+.015,k,{col:false});box(x-w/2,y+.14,z-.02,x+w/2,y+.14+h,z+.02,k,{col:false});panel(x,y+.155,z+s*.025,w-.03,h-.03,f,m)}
 else{box(x-.09,y,z-.11,x+.09,y+.012,z+.11,k,{col:false});box(x-s*.02-.015,y+.012,z-.025,x-s*.02+.015,y+.2,z+.025,k,{col:false});box(x-.02,y+.14,z-w/2,x+.02,y+.14+h,z+w/2,k,{col:false});panel(x+s*.025,y+.155,z,w-.03,h-.03,f,m)}}
function kKeyboard(x,y,z,along){const k=MT.plain('#2a2a30');if(along==='x')box(x-.22,y,z-.07,x+.22,y+.02,z+.07,k,{col:false});else box(x-.07,y,z-.22,x+.07,y+.02,z+.22,k,{col:false})}
// a bin, a mug, a stack of paper
function kBin(x,z,y,col){y=y||0;kLathe(x,y,z,[[0,.12],[.02,.13],[.38,.16],[.4,.165],[.4,.15],[.1,.12]],MT.gloss(col||'#3a3a44'),12);colBox(x-.15,z-.15,x+.15,z+.15,y,y+.4)}
function kMug(x,y,z,col){const m=MT.gloss(col||'#e9e3da'),a=hsh(x,z)*6.28,c=Math.cos(a),s=Math.sin(a);kLathe(x,y,z,[[0,.028],[.012,.036],[.09,.04],[.09,.034],[.075,.033]],m,9);kDisc(x,y+.074,z,.034,MT.plain('#3a2014'),8);kTube([[x+c*.037,y+.075,z+s*.037],[x+c*.064,y+.066,z+s*.064],[x+c*.062,y+.034,z+s*.062],[x+c*.035,y+.022,z+s*.035]],.006,m,4)}
// a can, a bottle, a loaf, a plate of something
function kCan(x,y,z,col){kLathe(x,y,z,[[0,.027],[.008,.032],[.11,.032],[.12,.027],[.12,0]],MT.gloss(col||'#8affc1'),9)}
function kBottle(x,y,z,col,h){h=h||.28;kLathe(x,y,z,[[0,.03],[.01,.036],[h*.58,.036],[h*.74,.014],[h*.95,.013],[h*.95,.016],[h,.015],[h,0]],mt('white',col||'#2a4a2a',.5,0,{r:.12}),9)}
function kLoaf(x,y,z,l,along,col){const m=MT.plain(col||'#c88a40'),t=mt('white','#e6c08a',.5,0,{r:.9}),w=.1,h=.1,N=5,P=(u,k)=>{const f=Math.pow(Math.max(0,1-Math.pow(Math.abs(u*2),3)),.5),a=k/N*3.14159,p=-Math.cos(a)*w*f,q=Math.sin(a)*h*(.35+.65*f);return along==='z'?[x+p,y+q,z+u*l]:[x+u*l,y+q,z+p]},Nn=(u,k)=>{const a=k/N*3.14159,e=u*Math.abs(u)*3.2;return nrm(along==='z'?[-Math.cos(a),Math.sin(a)+.1,e]:[e,Math.sin(a)+.1,-Math.cos(a)])};
 const U=[-.5,-.4,-.2,0,.2,.4,.5];for(let i=0;i<U.length-1;i++)for(let k=0;k<N;k++)pq(P(U[i],k),P(U[i+1],k),P(U[i+1],k+1),P(U[i],k+1),m,[Nn(U[i],k),Nn(U[i+1],k),Nn(U[i+1],k+1),Nn(U[i],k+1)]);
 for(let i=-1;i<=1;i++){const u=i*l*.22,a=along==='z'?[x-.05,y+h*.93,z+u-.02]:[x+u-.02,y+h*.93,z-.05],b=along==='z'?[x+.05,y+h*.93,z+u+.02]:[x+u+.02,y+h*.93,z+.05];kTube([a,[(a[0]+b[0])/2,y+h*1.0,(a[2]+b[2])/2],b],.008,t,3)}}
/* a pair of curtains, hung in folds from a rod with turned ends */
function kCurtain(o,face,s,c,w,y,h,col,gap){const m=MT.fabric(col),P=(a,d,yy)=>o==='h'?[a,yy,face+s*d]:[face+s*d,yy,a],V=(a,d)=>nrm(o==='h'?[a,0,s*d]:[s*d,0,a]),W=gap||.46,n=16,y0=y-.12,y1=y+h+.24;
 for(const k of[-1,1]){const p=c+k*(w/2+.1),pt=i=>p-W/2+W*i/n,dp=(i,t)=>.1+Math.sin(i*1.1+k)*.03*(1-.35*t),nr=i=>V(-Math.cos(i*1.1+k)*.75,1);for(let i=0;i<n;i++){const q=(j,t)=>{const a=pt(j)+(p-pt(j))*.16*(t?0:1)*Math.sin(3.1416*.5);return P(a,dp(j,t),t?y1:y0)};pq(q(i,0),q(i+1,0),q(i+1,1),q(i,1),m,[nr(i),nr(i+1),nr(i+1),nr(i)])}}
 kTube([P(c-w/2-.42,.1,y1+.02),P(c+w/2+.42,.1,y1+.02)],.013,MT.brass,6);for(const k of[-1,1]){const e=P(c+k*(w/2+.45),.1,y1-.015);kLathe(e[0],e[1],e[2],[[0,0],[.012,.026],[.035,.034],[.058,.026],[.07,0]],MT.brass,8)}}
/* shelves of real books: spines of every height and colour, a few leaning, a few lying flat with something on top.
   o/face/s as for kWall; a0..a1 along the wall, d deep, rows shelves from y0 to y1 */
function kBooks(o,face,s,a0,a1,y0,y1,d,rows,wood){const w=wood||furn().w,B=(a,b,ya,yb,p,q,m)=>kWall(o,face,s,a,b,ya,yb,p,q,m),H=(y1-y0-.04)/rows,C=['#7a2430','#2c4a78','#cdbb92','#24563c','#b8924f','#4c2f5a','#dcd4c4','#7c3c20','#2c2c33','#3d7088','#a8505e','#69705a'];
 B(a0,a0+.03,y0,y1,0,d,w);B(a1-.03,a1,y0,y1,0,d,w);B(a0+.03,a1-.03,y0,y1,0,.012,w);for(let r=0;r<=rows;r++)B(a0+.03,a1-.03,y0+r*H,y0+r*H+.03,.012,d,w);
 // each book is a spine and a top (and a side where its neighbour is shorter)
 const F=(a,b,p,q,dd,m)=>kOnWall(o,face+s*(dd-.006),s,(a+b)/2,b-a,p,q-p,m),T=(a,b,p,dd,m)=>o==='h'?floorQ(a,Math.min(face,face+s*dd),b,Math.max(face,face+s*dd),p,m):floorQ(Math.min(face,face+s*dd),a,Math.max(face,face+s*dd),b,p,m);
 for(let r=0;r<rows;r++){const y=y0+r*H+.03,mx=H-.08;let a=a0+.05,i=0,ph=0;while(a<a1-.09){const h=hsh(a*31.7,r*7.3+face),g=hsh(a*17.1,r+face*3),bw=.024+.036*g,bh=Math.min(mx,mx*(.62+.36*h)),m=MT.plain(C[Math.floor(hsh(a*53.3,r*3.1)*C.length)]),dd=d-.035-.03*g;
   if(h>.94&&a<a1-.4){for(let k=0;k<3;k++)B(a,a+.24-k*.02,y+k*.035,y+k*.035+.033,.03,d-.05,MT.plain(C[(i+k*5)%C.length]));a+=.27;ph=0}else if(h<.04){a+=.08;ph=0}else{F(a,a+bw,y,y+bh,dd,m);T(a,a+bw,y+bh,dd,m);if(bh>ph+.03){const x=face+s*dd*.5;if(o==='h')kTq(a,y,x,dd,bh,'w',m);else kTq(x,y,a,dd,bh,'n',m)}if(bw>.04)F(a+.002,a+bw-.002,y+bh*.72,y+bh*.78,dd+.001,MT.brass);a+=bw+.002;ph=bh}i++}}
 if(o==='h')colBox(a0,Math.min(face,face+s*d),a1,Math.max(face,face+s*d),y0,y1);else colBox(Math.min(face,face+s*d),a0,Math.max(face,face+s*d),a1,y0,y1)}
/* a lamp for a table or (tall) the floor: a turned base, a drum shade glowing from inside */
function kLamp(x,z,y,h,col,base,rng,int){const m=base||MT.brass,r=h>1?.2:.13,sh=h>1?.26:.18;kLathe(x,y,z,h>1?[[0,.14],[.02,.14],[.035,.03],[.05,.012],[h-sh,.012]]:[[0,.06],[.015,.065],[h*.18,.075],[h*.38,.045],[h*.5,.02],[h-sh,.012]],m,12);kLathe(x,y+h-sh,z,[[0,r],[sh,r*.78]],MT.glow(col||'#ffd9a0',.95),16);kDisc(x,y+h-.01,z,r*.77,MT.glow(col||'#ffd9a0',1.25),12);if(rng)addLight(x,y+h+.05,z,hx(col||'#ffe0b0'),rng,int||.4)}
function kPaper(x,y,z,n){for(let i=0;i<(n||1);i++)box(x-.105+i*.01,y+i*.004,z-.148,x+.105+i*.01,y+i*.004+.003,z+.148,MT.plain('#f4f4f0'),{col:false})}
// a stepped pyramid roof (quads can only be parallelograms, so steps stand in for slopes far away)
function kSpire(cx,cz,y,r,h,m,n){n=n||8;for(let i=0;i<n;i++){const s=r*(1-i/n),y0=y+h*i/n;box(cx-s,y0,cz-s,cx+s,y0+h/n,cz+s,m,{col:false})}}
/* ---- shapes that aren't boxes ---- */
// a square table with chairs stacked on it, under a dust sheet: square at the table top, slumped over the chairs, and
// gathering into folds on its way to the floor. seed makes each one hang its own way
function kSheeted(x,z,m,seed){const N=54,R=[[0,.73,.085],[.22,.69,.06],[.52,.655,.03],[.77,.635,0],[.81,.6,0],[.86,.45,.02],[1.04,.36,.035],[1.2,.3,.03],[1.31,.2,.015],[1.36,.07,0],[1.365,0,0]],ph=(seed*7.13)%6.28,lx=Math.cos(ph)*.12,lz=Math.sin(ph)*.12,ctr=[x,.55,z];
 const P=(k,i)=>{const[h,r,f]=R[k],a=i/N*6.2832,c=Math.cos(a),s=Math.sin(a),sq=h<.84?.86:.35,box1=1/Math.max(Math.abs(c),Math.abs(s)),rr=r*(1+(Math.min(box1,1.28)-1)*sq)+f*Math.sin(a*9+ph+Math.sin(a*2+ph)*1.4)*r*1.3,q=h<.84?0:(h-.84)/.52;return[x+c*rr+lx*q,h+(k>5&&k<9?Math.sin(a*2+ph)*.05:0),z+s*rr+lz*q]};
 const NN=(k,i)=>{const a=P(k,(i+N-1)%N),b=P(k,(i+1)%N),c=P(Math.max(0,k-1),i),d=P(Math.min(R.length-1,k+1),i),n=vcross(vsub(d,c),vsub(b,a));return n[0]*(P(k,i)[0]-x)+n[1]*.4+n[2]*(P(k,i)[2]-z)<0?nrm(n.map(v=>-v)):nrm(n)};
 for(let k=0;k<R.length-1;k++)for(let i=0;i<N;i++){const j=(i+1)%N;if(R[k+1][1]>.001)pq(P(k,i),P(k,j),P(k+1,j),P(k+1,i),m,[NN(k,i),NN(k,j),NN(k+1,j),NN(k+1,i)]);else pt(P(k,i),P(k,j),P(k+1,i),m,[NN(k,i),NN(k,j),[0,1,0]])}}
// a bean bag somebody's just got out of
function kBean(x,z,col,y,s,turn){s=s||1;const m=MT.fabric(col),a=turn||0;kLathe(x,y||0,z,[[0,.46*s],[.14*s,.62*s],[.34*s,.6*s],[.56*s,.4*s],[.74*s,.2*s],[.8*s,.05*s],[.81*s,0]],m,16,[Math.cos(a)*.2*s,Math.sin(a)*.2*s],a);
 colBox(x-.5*s,z-.5*s,x+.5*s,z+.5*s,y||0,(y||0)+.6*s)}
// an arcade cabinet: sides cut to a profile, a sloping screen in a black surround, a deck with a stick and buttons, a lit sign
function kArcade(x,z,dir,scr,o){o=o||{};const y=o.y||0,hw=.36,body=o.body||MT.gloss('#17121f'),edge=MT.glow(o.col||'#ff5fb0',.9),blk=MT.gloss('#08070b');
 const P={e:(u,d,h)=>[x+d,y+h,z-u],w:(u,d,h)=>[x-d,y+h,z+u],s:(u,d,h)=>[x+u,y+h,z+d],n:(u,d,h)=>[x-u,y+h,z-d]}[dir];
 const face=(a,b,m,w,off)=>{w=w||hw;const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=[(b[1]-a[1])/L*(off||0),-(b[0]-a[0])/L*(off||0)];quad(P(-w,a[0]+n[0],a[1]+n[1]),P(w,a[0]+n[0],a[1]+n[1]),P(w,b[0]+n[0],b[1]+n[1]),P(-w,b[0]+n[0],b[1]+n[1]),m,1,1)};
 const pf=[[.3,0],[.3,.78],[.46,.84],[.46,.92],[.16,1.04],[.02,1.52],[.3,1.58],[.3,1.86],[-.34,1.86],[-.34,0]];
 for(let i=0;i<pf.length-1;i++)if(i!==6)face(pf[i],pf[i+1],i===3||i===4?blk:body);
 const between=(t,a,b)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 face(between(.08,pf[4],pf[5]),between(.94,pf[4],pf[5]),scr,.3,.008);face(pf[6],pf[7],o.sign||MT.glow(o.col||'#ff5fb0',1.7));
 for(const s of[-1,1]){const ctr=P(0,0,.9);for(const c of[[[-.34,0],[.3,0],[.3,.78],[-.34,.78]],[[-.34,.78],[.3,.78],[.46,.84],[.46,.92],[.16,1.04],[-.34,1.04]],[[-.34,1.04],[.16,1.04],[.02,1.52],[-.34,1.52]],[[-.34,1.52],[.02,1.52],[.3,1.58],[.3,1.86],[-.34,1.86]]])for(let i=1;i<c.length-1;i++)kTriOut(P(s*hw,...c[0]),P(s*hw,...c[i]),P(s*hw,...c[i+1]),ctr,o.side||body);
  // a strip of light down the front edge
  const q=P(s*(hw-.012),.306,.02),r=P(s*(hw+.012),.306,.76);box(Math.min(q[0],r[0])-.004,q[1],Math.min(q[2],r[2])-.004,Math.max(q[0],r[0])+.004,r[1],Math.max(q[2],r[2])+.004,edge,{col:false})}
 // stick, ball, buttons, coin door
 const dot=(u,d,h,r,m,t)=>{const p=P(u,d,h);box(p[0]-r,p[1],p[2]-r,p[0]+r,p[1]+(t||.02),p[2]+r,m,{col:false})};
 dot(-.17,.32,.965,.01,MT.chrome,.09);dot(-.17,.32,1.05,.026,MT.gloss('#ff4a5a'),.045);[['#ffd166',.04,.34],['#2bf0ff',.13,.31],['#8affc1',.22,.34]].forEach(([c,u,d])=>dot(u,d,.972,.022,MT.glow(c,1.1),.016));
 face([.3,.2],[.3,.56],blk,.13,.006);for(const u of[-.055,.055]){const p=P(u,.312,.44);box(p[0]-.018,p[1],p[2]-.018,p[0]+.018,p[1]+.05,p[2]+.018,MT.glow('#ff5d3a',1.2),{col:false})}
 const p=P(-hw,-.34,0),r=P(hw,.4,0);colBox(p[0],p[2],r[0],r[2],y,y+1.9)}
// what an expo booth shows the aisle behind it and beside it
const BOOTHBACK=['WE\'RE ROUND THE OTHER SIDE','FREE STICKERS THIS WAY','ASK US ABOUT YOUR DATA','NO, WE DIDN\'T SCAN YOUR BADGE','WE DID SCAN YOUR BADGE','SPIN THE WHEEL · WIN A SOCK','HIRING · MUST LIKE LOGS','AS SEEN ON THE NEWS','TRUST NOBODY · THEN TRUST US','DEMO EVERY HOUR ON THE HOUR'];
let boothN=0;
function boothSkin(cx,cz,w,d,f,col,name){const bz=cz-f*d/2,n=boothN++,bw=Math.min(w-.6,7.4);
 kOnWall('h',bz-f*.12,-f,cx,bw,1.15,1.1,signM(name,col,'#1b1026',bw,1.1,false));kOnWall('h',bz-f*.12,-f,cx,bw,.5,.45,signM(BOOTHBACK[n%BOOTHBACK.length],'#cfc3dc','#241a33',bw,.45,false));
 for(const s of[-1,1]){const sw=d/2-.24,c=(bz+cz)/2,X=cx+s*w/2;kOnWall('v',X,s,c,sw,.95,1.2,signM(name,'#1b1026',col,sw,1.2,false));for(let k=0;k<3;k++)kOnWall('v',X,s,c,sw,.3+k*.17,.09,MT.plain(k===1?'#f1e8f8':col))}
 // boxes nobody's unpacked yet
 if(n%2===0){const m=MT.plain('#b08a5a'),q=cx-w/2+1+((n*37)%10)/10*(w-3);box(q,0,bz-f*.66,q+.6,.42,bz-f*.2,m);box(q+.06,.42,bz-f*.6,q+.5,.74,bz-f*.24,MT.plain('#9a7748'),{col:false});box(q+.75,0,bz-f*.56,q+1.15,.3,bz-f*.22,m,{col:false})}}
/* ---- the gym, the pool and the spa ---- */
// a treadmill you'd stand on facing west (toward -x is behind you), its console lit
function kTreadmill(x,z,y){const k=MT.plain('#1c1c24'),b=MT.gloss('#0e0e14');box(x-1,y+.06,z-.42,x+.75,y+.2,z+.42,k);box(x-.96,y+.2,z-.3,x+.6,y+.215,z+.3,b,{col:false});box(x+.55,y+.2,z-.42,x+.95,y+.34,z+.42,k,{col:false});
 for(const s of[-1,1]){kBeam([x+.75,y+.3,z+s*.38],[x+.98,y+1.3,z+s*.38],.06,.05,MT.chrome,[0,0,1]);kBeam([x+.9,y+1.02,z+s*.38],[x+.2,y+.95,z+s*.38],.04,.04,b,[0,0,1])}
 box(x+.9,y+1.22,z-.42,x+1,y+1.56,z+.42,k,{col:false});panel(x+.894,y+1.28,z,.6,.24,'w',MT.glow('#7cc4ff',1.1));colBox(x-1,z-.42,x+1,z+.42,y,y+1.4)}
// an exercise bike
function kBike(x,z,y){const k=MT.gloss('#22222c'),r=MT.gloss('#ff5d73');box(x-.55,y,z-.24,x-.47,y+.06,z+.24,k,{col:false});box(x+.47,y,z-.24,x+.55,y+.06,z+.24,k,{col:false});kBeam([x-.5,y+.05,z],[x+.5,y+.05,z],.07,.07,k,[0,0,1]);kBeam([x-.2,y+.08,z],[x-.32,y+.92,z],.06,.06,k,[0,0,1]);kBeam([x+.25,y+.1,z],[x+.4,y+1.1,z],.07,.06,k,[0,0,1]);
 box(x-.5,y+.9,z-.12,x-.2,y+.98,z+.12,MT.plain('#101014'),{col:false});box(x+.05,y+.18,z-.05,x+.58,y+.62,z+.05,r,{col:false});kBeam([x+.4,y+1.1,z-.24],[x+.4,y+1.1,z+.24],.04,.04,MT.chrome,[0,1,0]);panel(x+.41,y+1.14,z,.24,.16,'w',MT.glow('#8affc1',1));colBox(x-.55,z-.3,x+.6,z+.3,y,y+1.1)}
// a fat coin standing on its edge, its faces north and south
function kDiscZ(x,y,z,r,t,m,n){n=n||12;const P=(i,s)=>{const a=(i%n)/n*Math.PI*2;return[x+Math.cos(a)*r,y+Math.sin(a)*r,z+s*t/2]},ctr=[x,y,z];for(let i=0;i<n;i++){for(const s of[-1,1])kTriOut([x,y,z+s*t/2],P(i,s),P(i+1,s),ctr,m);kTriOut(P(i,-1),P(i+1,-1),P(i+1,1),ctr,m);kTriOut(P(i,-1),P(i+1,1),P(i,1),ctr,m)}}
// a weight bench with a loaded bar across its uprights
function kBenchPress(x,z,y){const k=MT.gloss('#22222c'),pad=MT.fabric('#2a2a34');box(x-.75,y+.38,z-.16,x+.6,y+.48,z+.16,pad,{col:false});for(const a of[-.6,.45])box(x+a,y,z-.22,x+a+.07,y+.38,z+.22,k,{col:false});
 for(const s of[-1,1]){box(x+.5,y,z+s*.55-.04,x+.58,y+1.2,z+s*.55+.04,k,{col:false});for(const[o,r,c]of[[.82,.24,'#ff5d73'],[.9,.19,'#2a2a34']])kDiscZ(x+.54,y+1.16,z+s*o,r,.06,MT.gloss(c),12)}
 kBeam([x+.54,y+1.16,z-1.05],[x+.54,y+1.16,z+1.05],.035,.035,MT.chrome,[0,1,0]);colBox(x-.75,z-.6,x+.6,z+.6,y,y+1.2)}
// a poolside lounger, head to the north unless flip; a towel on some of them
function kLounger(x,z,y,m,flip,towel){const s=flip?-1:1,f=MT.plain('#e9e3da'),P=(u,h,v)=>[x+u,y+h,z+s*v];for(const u of[-.3,.3])for(const v of[-.7,.75])box(x+u-.025,y,z+s*v-.025,x+u+.025,y+.3,z+s*v+.025,f,{col:false});
 box(x-.34,y+.3,Math.min(z+s*-.35,z+s*.95),x+.34,y+.4,Math.max(z+s*-.35,z+s*.95),m,{col:false});const a=P(-.34,.38,-.35),b=P(.34,.38,-.35),c=P(.34,.86,-.9),d=P(-.34,.86,-.9);if(flip){quad(b,a,d,c,m,1,1);quad(a,b,c,d,f,1,1)}else{quad(a,b,c,d,m,1,1);quad(b,a,d,c,f,1,1)}
 if(towel)box(x-.3,y+.4,Math.min(z+s*.3,z+s*.7),x+.3,y+.45,Math.max(z+s*.3,z+s*.7),MT.fabric(towel),{col:false});colBox(x-.36,z-.95,x+.36,z+.95,y,y+.5)}
