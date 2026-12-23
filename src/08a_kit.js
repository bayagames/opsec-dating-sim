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
// an office chair: five-star base on castors, gas lift, padded seat, tall back, armrests. f = the way the sitter faces
function kChair(x,z,f,y,col){y=y||0;const c=MT.plain('#1a1a20'),fab=MT.fabric(col||'#3a3a4a');
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3,ex=x+Math.cos(a)*.3,ez=z+Math.sin(a)*.3;kBeam([x,y+.08,z],[ex,y+.08,ez],.05,.04,c,[0,1,0]);box(ex-.03,y,ez-.03,ex+.03,y+.06,ez+.03,c,{col:false})}
 box(x-.06,y+.05,z-.06,x+.06,y+.118,z+.06,c,{col:false});box(x-.03,y+.118,z-.03,x+.03,y+.44,z+.03,MT.chrome,{col:false});box(x-.25,y+.44,z-.25,x+.25,y+.52,z+.25,fab,{col:false});
 const back={n:[0,.24],s:[0,-.24],e:[-.24,0],w:[.24,0]}[f],bx=x+back[0],bz=z+back[1],hz=f==='n'||f==='s';
 box(hz?x-.23:bx-.03,y+.58,hz?bz-.03:z-.23,hz?x+.23:bx+.03,y+1.12,hz?bz+.03:z+.23,fab,{col:false});box(hz?x-.04:bx-.02,y+.52,hz?bz-.02:z-.04,hz?x+.04:bx+.02,y+.58,hz?bz+.02:z+.04,c,{col:false});
 for(const k of[-1,1]){const ax=hz?x+k*.27:x,az=hz?z:z+k*.27;box(ax-(hz?.025:.16),y+.66,az-(hz?.16:.025),ax+(hz?.025:.16),y+.7,az+(hz?.16:.025),c,{col:false});
  box(ax-.015,y+.52,az-.015,ax+.015,y+.66,az+.015,c,{col:false})}
 colBox(x-.3,z-.3,x+.3,z+.3,y,y+.5)}
// a simple four-legged chair or stool
function kStool(x,z,h,m,y){y=y||0;const lg=MT.plain('#2a2a30');for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])box(x+a*.15-.015,y,z+b*.15-.015,x+a*.15+.015,y+h-.04,z+b*.15+.015,lg,{col:false});
 box(x-.19,y+h-.04,z-.19,x+.19,y+h,z+.19,m,{col:false});box(x-.16,y+.3,z-.16,x+.16,y+.32,z+.16,lg,{col:false});colBox(x-.2,z-.2,x+.2,z+.2,y,y+h)}
// a desk: top, two panel ends, a modesty panel on the side away from the sitter (facing f)
function kDesk(x,z,w,d,f,m,y,h){y=y||0;h=h||.74;const hz=f==='n'||f==='s',W=hz?w:d,D=hz?d:w,leg=MT.plain('#d8dce4');
 box(x-W/2,y+h-.03,z-D/2,x+W/2,y+h,z+D/2,m,{col:false});
 if(hz){for(const k of[-1,1])box(x+k*(W/2-.03)-.025,y,z-D/2+.04,x+k*(W/2-.03)+.025,y+h-.03,z+D/2-.04,leg,{col:false});const mz=f==='n'?z-D/2+.08:z+D/2-.08;box(x-W/2+.06,y+.3,mz-.01,x+W/2-.06,y+h-.03,mz+.01,leg,{col:false})}
 else{for(const k of[-1,1])box(x-W/2+.04,y,z+k*(D/2-.03)-.025,x+W/2-.04,y+h-.03,z+k*(D/2-.03)+.025,leg,{col:false});const mx=f==='w'?x-W/2+.08:x+W/2-.08;box(mx-.01,y+.3,z-D/2+.06,mx+.01,y+h-.03,z+D/2-.06,leg,{col:false})}
 colBox(x-W/2,z-D/2,x+W/2,z+D/2,y,y+h)}
// a monitor on a stand, its screen facing direction f (the sitter looks the other way at it)
function kMonitor(x,y,z,f,m,w){w=w||.56;const h=w*.6,k=MT.plain('#16161c'),hz=f==='n'||f==='s';const s={n:-1,s:1,e:1,w:-1}[f];
 if(hz){box(x-.11,y,z-.09,x+.11,y+.012,z+.09,k,{col:false});box(x-.025,y+.012,z-s*.02-.015,x+.025,y+.2,z-s*.02+.015,k,{col:false});box(x-w/2,y+.14,z-.02,x+w/2,y+.14+h,z+.02,k,{col:false});panel(x,y+.155,z+s*.025,w-.03,h-.03,f,m)}
 else{box(x-.09,y,z-.11,x+.09,y+.012,z+.11,k,{col:false});box(x-s*.02-.015,y+.012,z-.025,x-s*.02+.015,y+.2,z+.025,k,{col:false});box(x-.02,y+.14,z-w/2,x+.02,y+.14+h,z+w/2,k,{col:false});panel(x+s*.025,y+.155,z,w-.03,h-.03,f,m)}}
function kKeyboard(x,y,z,along){const k=MT.plain('#2a2a30');if(along==='x')box(x-.22,y,z-.07,x+.22,y+.02,z+.07,k,{col:false});else box(x-.07,y,z-.22,x+.07,y+.02,z+.22,k,{col:false})}
// a potted plant: a glossy pot with a rim, soil, and crossed leaf cards (single double-sided faces: no flicker)
function kPlant(x,z,s,y,pot){y=y||0;const pm=MT.gloss(pot||'#e9e3da');box(x-.2*s,y,z-.2*s,x+.2*s,y+.42*s,z+.2*s,pm);box(x-.17*s,y+.42*s,z-.17*s,x+.17*s,y+.42*s+.008,z+.17*s,MT.plain('#3a2418'),{col:false});
 for(let i=0;i<3;i++)card(x,y+.4*s,z,.95*s,1.25*s,i*Math.PI/3+.3,MT.leaves)}
// a big plant in a planter box
function kPlanter(x0,z0,x1,z1,h,y,m){y=y||0;box(x0,y,z0,x1,y+h,z1,m||MT.plain('#3a3e48'));floorQ(x0+.05,z0+.05,x1-.05,z1-.05,y+h-.03,MT.plain('#3a2418'));
 const n=Math.max(1,Math.round((x1-x0)*(z1-z0)/1.2));for(let i=0;i<n;i++){const px=x0+.3+((i*.618)%1)*(x1-x0-.6),pz=z0+.3+((i*.382+.5)%1)*(z1-z0-.6);for(let k=0;k<2;k++)card(px,y+h-.05,pz,1.1,1.3,i+k*Math.PI/2,MT.leaves)}}
// a bin, a mug, a stack of paper
function kBin(x,z,y,col){y=y||0;box(x-.15,y,z-.15,x+.15,y+.4,z+.15,MT.gloss(col||'#3a3a44'))}
function kMug(x,y,z,col){box(x-.04,y,z-.04,x+.04,y+.095,z+.04,MT.gloss(col||'#e9e3da'),{col:false})}
function kPaper(x,y,z,n){for(let i=0;i<(n||1);i++)box(x-.105+i*.01,y+i*.004,z-.148,x+.105+i*.01,y+i*.004+.003,z+.148,MT.plain('#f4f4f0'),{col:false})}
// a hanging ceiling light panel (baked point light under it)
function kPanelLight(x,y,z,w,d,col,rng,int){box(x-w/2,y-.04,z-d/2,x+w/2,y,z+d/2,MT.plain('#d8dce4'),{col:false,nt:1});box(x-w/2+.03,y-.045,z-d/2+.03,x+w/2-.03,y-.04,z+d/2-.03,MT.glow(col||'#f4f6ff',1.2),{col:false,b:1,nt:1});addLight(x,y-.35,z,hx(col||'#f4f6ff'),rng||7,int||.6,1)}
// a pendant: flex, shade, glowing underside
function kPendant(x,y,z,len,r,col,rng,int,shade){box(x-.006,y-len,z-.006,x+.006,y,z+.006,MT.plain('#222'),{col:false});box(x-r,y-len-.22,z-r,x+r,y-len,z+r,MT.plain(shade||'#1a1a20'),{col:false,nt:1});
 box(x-r+.02,y-len-.225,z-r+.02,x+r-.02,y-len-.215,z+r-.02,MT.glow(col||'#ffe2b0',1.3),{col:false,b:1,nt:1});addLight(x,y-len-.45,z,hx(col||'#ffe2b0'),rng||6,int||.7,1)}
// a street lamp (daytime: no light of its own)
function kStreetLamp(x,z,y){const m=MT.plain('#2a2a30');box(x-.07,y,z-.07,x+.07,y+.5,z+.07,m,{col:false});box(x-.045,y+.5,z-.045,x+.045,y+5.2,z+.045,m,{col:false});box(x-.22,y+5.2,z-.22,x+.22,y+5.5,z+.22,m,{col:false});box(x-.16,y+5.15,z-.16,x+.16,y+5.2,z+.16,MT.plain('#f4efe6'),{col:false})}
// a stepped pyramid roof (quads can only be parallelograms, so steps stand in for slopes far away)
function kSpire(cx,cz,y,r,h,m,n){n=n||8;for(let i=0;i<n;i++){const s=r*(1-i/n),y0=y+h*i/n;box(cx-s,y0,cz-s,cx+s,y0+h/n,cz+s,m,{col:false})}}
/* ---- shapes that aren't boxes ---- */
// a triangle that always faces away from a point
function kTriOut(a,b,c,ctr,m){const e1=b.map((v,i)=>v-a[i]),e2=c.map((v,i)=>v-a[i]),n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];
 if((a[0]-ctr[0])*n[0]+(a[1]-ctr[1])*n[1]+(a[2]-ctr[2])*n[2]<0)tri(a,c,b,m);else tri(a,b,c,m)}
// something turned on a lathe: rings of [height, radius], n sides; lean pushes the top over
function kLathe(x,y,z,rings,m,n,lean,turn){n=n||8;const L=lean||[0,0],top=rings[rings.length-1][0]||1,P=(k,i)=>{const[h,r]=rings[k],a=(i%n)/n*Math.PI*2+(turn||0),q=(h/top)**2;return[x+Math.cos(a)*r+L[0]*q,y+h,z+Math.sin(a)*r+L[1]*q]},ctr=[x,y+top*.4,z];
 for(let k=0;k<rings.length-1;k++)for(let i=0;i<n;i++){const a=P(k,i),b=P(k,i+1),c=P(k+1,i+1),d=P(k+1,i);if(rings[k][1]>.001)kTriOut(a,b,c,ctr,m);if(rings[k+1][1]>.001)kTriOut(a,c,d,ctr,m)}}
// a square table with chairs stacked on it, under a dust sheet: square at the table top, slumped over the chairs, and
// gathering into folds on its way to the floor. seed makes each one hang its own way
function kSheeted(x,z,m,seed){const N=28,R=[[0,.73,.085],[.22,.69,.06],[.52,.655,.03],[.77,.635,0],[.81,.6,0],[.86,.45,.02],[1.04,.36,.035],[1.2,.3,.03],[1.31,.2,.015],[1.36,.07,0],[1.365,0,0]],ph=(seed*7.13)%6.28,lx=Math.cos(ph)*.12,lz=Math.sin(ph)*.12,ctr=[x,.55,z];
 const P=(k,i)=>{const[h,r,f]=R[k],a=i/N*6.2832,c=Math.cos(a),s=Math.sin(a),sq=h<.84?.86:.35,box1=1/Math.max(Math.abs(c),Math.abs(s)),rr=r*(1+(Math.min(box1,1.28)-1)*sq)+f*Math.sin(a*9+ph+Math.sin(a*2+ph)*1.4)*r*1.3,q=h<.84?0:(h-.84)/.52;return[x+c*rr+lx*q,h+(k>5&&k<9?Math.sin(a*2+ph)*.05:0),z+s*rr+lz*q]};
 for(let k=0;k<R.length-1;k++)for(let i=0;i<N;i++){const a=P(k,i),b=P(k,(i+1)%N),c=P(k+1,(i+1)%N),d=P(k+1,i);kTriOut(a,b,c,ctr,m);if(R[k+1][1]>.001)kTriOut(a,c,d,ctr,m)}}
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
