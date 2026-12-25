/* ============ BUILDING A ROOM ============
   What every place behind a city door is made with. A place has its own plan: x across, z from the back wall (0) to
   the street (d.d), the way in at the street end. RM gives it a floor, walls, a front with the street outside it, and
   the fittings that turn up more than once. The places themselves are below and in 33g to 33j. */
const RM=(()=>{
const PT=(c,r,m)=>mt('white',c,.5,0,{r:r===undefined?.45:r,m:m||0}),FB=c=>MT.fabric(c),GL=(c,k)=>MT.glow(c,k);
let I=null;
function begin(d,r){region(r,{fog:d.fog||[.72,.74,.8],fr:d.fr||[70,460],day:1});const RG=G.regions[r],p=TOWN.P[d.id],W=d.w/2,S1=d.sun||[.44,.62,.66];RG.amb=d.amb||[.62,.6,.62];RG.sky=1;RG.skyK=d.skyK||.8;RG.lmCap=d.cap||20;RG.lmPages=d.pages||{high:2,medium:2,low:1};RG.skyBox=[-W-24,-3,-6,W+24,Math.max(16,(d.h||4)+6),d.d+24];RG.streetY=d.sy||0;
 G.sun[r]={d:S1,c:[1,.9,.76],k:d.sunK===undefined?2.6:d.sunK,c0:[0,0,d.d/2],half:Math.max(W,d.d/2)+12,res:2048};LDNAME[r]=d.n||p.n;LEVELS[r]=d.lv||[[0,d.n||p.n]];FAR[r]=260;LOOK.env[r]=d.env||.7;
 I=Object.assign(RM,{W,D:d.d,H:d.h||3.6,R:RG,K:dr(),r});return I}
function end(d,r){const W=d.w/2,p=TOWN.P[d.id],b=d.box||[-W-.5,-.5,W+.5,d.d+.5];area(r,d.n||p.n,r,b,d.sp||[d.door.x,d.door.z-1.5,0,0],r,{hide:1,y0:-9,y1:60,ex:d.ex});for(const a of d.areas||[])area(r+'_'+a[0],a[1],r,a[2],a[3]||d.sp||[0,1,0,0],r,Object.assign({hide:1,sub:1},a[4]||{}))}
/* ---------- walls with holes in ---------- */
/* a window in a wall: ask for the hole before the wall goes up (hole), fill it after (win) */
const hole=(o,at,c,w,h,y)=>door(o,at,c,w,h,y,1);
/* bars: panes across and up. back: what the frame is made of. sill: a shelf inside */
function win(o,at,s,c,w,h,y,o2){o2=o2||{};const m=o2.m||PT('#f2ece0',.5),t=o2.t||.06,B=(a,b,p,q,d0,d1,mm)=>kWall(o,at,s,a,b,p,q,d0,d1,mm),nx=o2.nx||Math.max(1,Math.round(w/.9)),ny=o2.ny||Math.max(1,Math.round(h/1));const g0=-.03,g1=-.01;B(c-w/2,c+w/2,y,y+h,g0,g1,MT.glass);
 for(let i=0;i<=nx;i++){const a=c-w/2+w*i/nx,e=i===0||i===nx?t:t*.55;B(Math.max(c-w/2,a-e/2-(i===nx?e/2:0)),Math.min(c+w/2,a+e/2+(i?0:e/2)),y,y+h,-.06,.02,m)}for(let j=0;j<=ny;j++){const q=y+h*j/ny,e=j===0||j===ny?t:t*.55;B(c-w/2,c+w/2,Math.max(y,q-e/2),Math.min(y+h,q+e/2),-.055,.015,m)}
 if(o2.sill!==0){B(c-w/2-.1,c+w/2+.1,y-.045,y,-.02,.26,o2.sm||m)}if(o==='h')colBox(c-w/2,at-.2,c+w/2,at+.2,y,y+h);else colBox(at-.2,c-w/2,at+.2,c+w/2,y,y+h)}
/* a shut door: a leaf in a frame, glazed if gl. dir s is into the room */
function leaf(o,at,s,c,w,h,y,o2){o2=o2||{};y=y||0;const m=o2.m||PT('#5a3a28',.45),fr=o2.fr||m,B=(a,b,p,q,d0,d1,mm,col)=>kWall(o,at,s,a,b,y+p,y+q,d0,d1,mm,col),n=o2.two?2:1,lw=w/n;B(c-w/2-.1,c-w/2,0,h+.1,-.02,.07,fr);B(c+w/2,c+w/2+.1,0,h+.1,-.02,.07,fr);B(c-w/2-.1,c+w/2+.1,h,h+.1,-.02,.07,fr);
 for(let i=0;i<n;i++){const a=c-w/2+lw*i+.01,b=a+lw-.02;if(o2.gl){const st=o2.st||.11;B(a,a+st,0,h-.01,0,.045,m);B(b-st,b,0,h-.01,0,.045,m);B(a+st,b-st,0,o2.kick||.3,0,.045,m);B(a+st,b-st,h-.01-st,h-.01,0,.045,m);B(a+st,b-st,o2.kick||.3,h-.01-st,.015,.03,MT.glass);if(o2.bar)B(a+st,b-st,1.0,1.06,0,.045,m)}
  else{B(a,b,0,h-.01,0,.045,m);if(!o2.flat)for(const[p,q]of o2.pn||[[.2,.86],[1.06,h-.24]]){const e=.13;B(a+e,b-e,p,p+.025,.045,.058,m);B(a+e,b-e,q-.025,q,.045,.058,m);B(a+e,a+e+.025,p,q,.045,.058,m);B(b-e-.025,b-e,p,q,.045,.058,m)}if(o2.eye)B(c-.13,c+.13,1.35,1.75,.046,.05,PT('#1a2430',.1))}
  const hx=n===2?(i?a+.09:b-.09):o2.hl?a+.09:b-.09;if(o2.bar2){B(a+.1,b-.1,1.0,1.05,.045,.1,o2.hm||MT.chrome)}else{B(hx-.02,hx+.02,.92,1.16,.045,.052,o2.hm||MT.brass);B(hx-(n===2&&i?0:.12),hx+(n===2&&i?.12:0),1.03,1.055,.06,.085,o2.hm||MT.brass);B(hx-.012,hx+.012,1.03,1.055,.045,.085,o2.hm||MT.brass)}}
 if(o==='h')colBox(c-w/2,at-.12,c+w/2,at+.12,y,y+h);else colBox(at-.12,c-w/2,at+.12,c+w/2,y,y+h)}
/* a shop's whole front seen from inside: a low wall, big panes to the head, a door. o: {m frame, sill, top, door:[c,w,h], wall, sm} */
function front(o){const{W,D,H}=I,z=D,s=-1,m=o.m||PT('#24303a',.45),sill=o.sill===undefined?.55:o.sill,top=o.top||Math.min(H-.35,3),dc=o.door?o.door[0]:0,dw=o.door?o.door[1]:1.1,dh=o.door?o.door[2]:2.35,B=(a,b,p,q,d0,d1,mm,col)=>kWall('h',z,s,a,b,p,q,d0,d1,mm,col),wl=o.wall||MT.wallPale,x0=o.x0===undefined?-W:o.x0,x1=o.x1===undefined?W:o.x1;
 if(top<H)box(x0,top,z,x1,H,z+.24,wl,{col:false});for(const[a,b]of[[x0,dc-dw/2],[dc+dw/2,x1]]){if(b-a<.05)continue;if(sill>0){box(a,0,z,b,sill,z+.24,o.sm||wl,{col:false});B(a,b,sill,sill+.045,-.24,.12,m)}const n=Math.max(1,Math.round((b-a)/(o.pane||1.7)));for(let i=0;i<=n;i++){const p=a+(b-a)*i/n;B(Math.max(a,p-.035),Math.min(b,p+.035),sill,top,-.1,.02,m)}B(a,b,top-.09,top,-.1,.02,m);B(a,b,sill+.04,sill+.1,-.1,.02,m);if(o.tr)B(a,b,o.tr-.03,o.tr+.03,-.1,.02,m);B(a,b,sill,top,-.06,-.045,MT.glass);colBox(a,z-.02,b,z+.3,0,H)}
 if(dh<top){B(dc-dw/2,dc+dw/2,dh+.1,top,-.06,-.045,MT.glass);B(dc-dw/2,dc+dw/2,top-.09,top,-.1,.02,m)}leaf('h',z,s,dc,dw,dh,0,{m,gl:1,two:dw>1.5,bar:1,hm:o.hm,...(o.leaf||{})});kWall('h',z,s,dc-dw/2-.2,dc+dw/2+.2,0,.012,.05,1.15,o.mat||FB('#3a3a42'));
 if(o.back)for(const[t,c,w,y,h]of o.back)kTq(c,y,z-.075,w,h,'n',superM(t.split('').reverse().join(''),'#ffffff',w,h),1,1)}
/* ---------- what's outside ---------- */
/* the other side of the street: a pavement, a road with somebody's car on it, shops with homes over them */
function street(sd,o){o=o||{};const{W,D}=I,z0=D+.24,Y=-.1,X=o.half||46,K=G.lmK;G.lmK=.2;sd=sd||1;const pv=MT.pavers,rd=MT.road,kb=mt('concrete','#e4dac8',.5,0,{r:.8}),ln=PT('#efe8da',.8),r=k=>hsh(sd*3.7+k,k*1.9);const p0=z0+3.6,p1=p0+(o.road||10.5),p2=p1+3.6;
 floorQ(-X,z0,X,p0,Y,pv);floorQ(-X,p0,X,p1,Y-.12,rd);floorQ(-X,p1,X,p2,Y,pv);box(-X,Y-.12,p0-.14,X,Y+.005,p0,kb,{col:false});box(-X,Y-.12,p1,X,Y+.005,p1+.14,kb,{col:false});for(let x=-X+2;x<X;x+=6)box(x,Y-.12,(p0+p1)/2-.07,x+3,Y-.116,(p0+p1)/2+.07,ln,{col:false});
 let x=-X;let i=0;while(x<X-4){const w=8+r(i)*7,h=8+r(i+20)*9,x1=Math.min(X,x+w);cityBuilding(x+.02,p2,x1-.02,p2+13,Y,Y+h,sd*7+i);const n=Math.max(1,Math.round((x1-x)/6));for(let k=0;k<n;k++)if(o.shops!==0)shopfront('h',p2-.02,-1,x+(x1-x)*(k+.5)/n,(x1-x)/n-.12,sd*5+i*3+k,Y);x=x1;i++}
 for(let k=0;k<6;k++)cityBuilding(-X+k*X/3+.3,p2+20,-X+(k+1)*X/3-1.5,p2+38,Y,Y+16+r(k+40)*24,sd*11+k);
 const C=['#c0304a','#2a4a8a','#e9e3da','#3a6a5a','#3a3a44','#d98a2e'];for(let k=0;k<4;k++){const q=-X*.7+k*X*.46+r(k+60)*7;if(Math.abs(q)<2.6)continue;car(q,p1-1.3,'x',C[Math.floor(r(k+70)*6)],{y:Y-.12})}if(o.near!==0&&r(5)<.7)car(W*(r(6)<.5?-.7:.75),p0+1.3,'x',C[Math.floor(r(80)*6)],{y:Y-.12});
 for(let k=0;k<3;k++){kStreetLamp(-X*.6+k*X*.6,p1+.6,Y);if(o.trees!==0)kTree(-X*.45+k*X*.52,p1+1.3,Y,5.5+r(k+90)*2,1.7+r(k+91)*.5)}kStreetLamp(o.lamp===undefined?W*.8+1:o.lamp,p0-.5,Y);
 vfx('birds',{b0:[-20,14,p2+4],b1:[24,20,p2+30],n:10,size:1,col:[.16,.15,.18],op:.8,sp:.7});G.lmK=K}
/* a yard, a quay, or just air beyond a high window */
function yard(o){o=o||{};const{D}=I,K=G.lmK,X=40,Y=o.y===undefined?-.1:o.y;G.lmK=.2;floorQ(-X,D+.24,X,D+26,Y,o.m||MT.concrete);for(let k=0;k<5;k++)cityBuilding(-X+k*16+.2,D+26,-X+k*16+15,D+42,Y,Y+(o.h||9)+hsh(k,o.sd||3)*6,(o.sd||3)*5+k);G.lmK=K}
/* ---------- light ---------- */
/* fluorescent tubes in a row: nothing flatters anybody */
function tubes(x0,x1,z0,z1,y,nx,nz,o){o=o||{};for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=x0+(x1-x0)*(i+.5)/nx,z=z0+(z1-z0)*(j+.5)/nz,l=o.l||1.2,v=o.v;const hx=v?.07:l/2,hz=v?l/2:.07;box(x-hx-.03,y-.09,z-hz-.03,x+hx+.03,y,z+hz+.03,PT('#e4e2de',.5),{col:false,nt:1});floorDn(x-hx,z-hz,x+hx,z+hz,y-.093,GL(o.col||'#eef4ff',o.k||1.6));addLight(x,y-.3,z,o.rgb||[.9,.96,1],o.r||6.5,o.i||.6,1)}}
/* small round lights set into a ceiling */
function spots(pts,y,o){o=o||{};for(const[x,z]of pts){kLathe(x,y-.012,z,[[0,.075],[.012,.085]],PT(o.m||'#e8e4de',.4),12);kDisc(x,y-.013,z,.055,GL(o.col||'#ffe4bc',o.k||2),10,1);addLight(x,y-.25,z,o.rgb||[1,.88,.7],o.r||5,o.i||.55,1)}}
const lamp=(x,y,z,c,r,i,dn)=>addLight(x,y,z,c,r,i,dn);
/* ---------- counters and shelves ---------- */
/* a counter: o along x ('h') or z ('v'); a body with a top that sticks out over the customers' side s */
function counter(o,a0,a1,at,d,h,s,m,top,o2){o2=o2||{};const P=(a,b,y0,y1,d0,d1,mm,q)=>{const p=at+s*d0,r=at+s*d1;if(o==='h')box(a,y0,Math.min(p,r),b,y1,Math.max(p,r),mm,q||{col:false});else box(Math.min(p,r),y0,a,Math.max(p,r),y1,b,mm,q||{col:false})};P(a0+.04,a1-.04,0,.1,-d/2+.05,d/2-.06,dr().k);P(a0,a1,.1,h-.05,-d/2,d/2,m,{});P(a0-.03,a1+.03,h-.05,h,-d/2-.02,d/2+(o2.lip===undefined?.12:o2.lip),top,{col:false,b:1});if(o2.led)P(a0+.05,a1-.05,h-.075,h-.052,d/2+.002,d/2+.03,GL(o2.led,1.6));if(o2.pn){const n=Math.round((a1-a0)/o2.pn),w=(a1-a0)/n;for(let i=0;i<n;i++){const a=a0+i*w+.07,b=a+w-.14;P(a,b,.2,.23,d/2,d/2+.018,o2.pm||m);P(a,b,h-.18,h-.15,d/2,d/2+.018,o2.pm||m);P(a,a+.03,.2,h-.15,d/2,d/2+.018,o2.pm||m);P(b-.03,b,.2,h-.15,d/2,d/2+.018,o2.pm||m)}}}
/* a till: a slab with a screen on it, facing whoever is serving (f is the way the customer's side lies) */
function till(x,y,z,f){const s=f==='s'?1:f==='n'?-1:0,k=dr().k;kSoft(x-.17,y,z-.18,x+.17,y+.09,z+.18,.015,k);kMonitor(x,y+.06,z-s*.02,s>0?'n':'s',MT.dash,.36);kBox(x+.3,y,z+s*.08,.09,.05,.16,PT('#20202a',.3),{col:false});kOnWall('h',z+s*.19,s,x,.24,y+.02,.05,PT('#cfd4dc',.3,.5))}
/* a wall of shelves with things on: cols are the colours of the things, k how full */
function shelf(o,face,s,a0,a1,y0,y1,d,rows,m,cols,k,o2){o2=o2||{};const B=(a,b,p,q,d0,d1,mm,c)=>kWall(o,face,s,a,b,p,q,d0,d1,mm,c),h=(y1-y0)/rows;if(o2.bk!==0)B(a0,a1,y0,y1,0,.02,o2.bk||m);for(let r=0;r<=rows;r++)B(a0,a1,y0+r*h-(r?.03:0),y0+r*h+(r?0:.03),0,d,m);const nb=Math.max(1,Math.round((a1-a0)/(o2.bay||1.2)));for(let i=0;i<=nb;i++){const a=a0+(a1-a0)*i/nb;B(Math.max(a0,a-.015),Math.min(a1,a+.015),y0,y1,0,d,m)}
 for(let r=0;r<rows;r++){let a=a0+.05,n=0;while(a<a1-.12){const q=hsh(a*7.1+r,r*3.3+face),q2=hsh(q*91,n),w=(o2.wmin||.09)+q*(o2.w||.2),hh=Math.min(h-.07,(o2.hmin||.1)+q2*(h-.14)*.8);n++;if(a+w>a1-.03)break;if(q2<(k||.85)){const c=cols[Math.floor(hsh(q*53,r)*cols.length)],y=y0+r*h+.001;if(o2.kind==='b'){const p=a+w/2,g=face+s*d*.55;if(o==='h')kBottle(p,y,g,c,hh);else kBottle(g,y,p,c,hh)}else if(o2.kind==='c')B(a,a+w,y,y+hh,.04,d-.04,PT(c,.5));else if(q<.3){const p=a+w/2,g=face+s*d*.5;kLathe(o==='h'?p:g,y,o==='h'?g:p,[[0,w*.3],[hh*.2,w*.46],[hh*.8,w*.42],[hh,w*.2],[hh,0]],PT(c,.35),10)}else B(a,a+w,y,y+hh,.05,.06+Math.min(d-.1,.1+q*.3),PT(c,.55))}a+=w+.03+q2*.06}}{const p0=face,p1=face+s*d;if(o==='h')colBox(a0,Math.min(p0,p1),a1,Math.max(p0,p1),y0,y1);else colBox(Math.min(p0,p1),a0,Math.max(p0,p1),a1,y0,y1)}}
/* a picture painted here and now */
const pic=(k,w,h,f,o)=>mt(tex('rm_'+k,w,h,f),0,1,o&&o.lit?1:0,o&&o.lit?{k:o.k||1.1}:{r:(o&&o.r)||.75,...(o&&o.cut?{cut:1}:{})});
/* a framed notice with real words on. L: lines, first is the heading */
function note(o,face,s,c,w,y,h,L,bg,fg,o2){o2=o2||{};const key='n'+L.join('|').slice(0,60)+w+h;kWall(o,face,s,c-w/2-.02,c+w/2+.02,y-.02,y+h+.02,0,.018,o2.fr||PT('#2a2630',.5));kOnWall(o,face+s*.018,s,c,w,y,h,pic(key,Math.round(w*420),Math.round(h*420),(x,W,H)=>{x.fillStyle=bg||'#f6f0e2';x.fillRect(0,0,W,H);x.fillStyle=fg||'#1d1138';x.textBaseline='top';const p=W*.07;let q=p;L.forEach((t,i)=>{let f=i?H*(o2.b||.075):H*(o2.a||.15);x.font=`${i?600:900} ${f}px ${i?'"Atkinson Hyperlegible Next",sans-serif':'"Anybody","Atkinson Hyperlegible Next",sans-serif'}`;while(x.measureText(t).width>W-p*2&&f>8){f*=.94;x.font=x.font.replace(/[\d.]+px/,f+'px')}x.fillText(t,p,q);q+=f*(i?1.4:1.45)})}))}
/* a map-room for the little map */
const plan=(x0,z0,x1,z1,n,c,y)=>(MAPR[I.r]=MAPR[I.r]||[]).push({x0,z0,x1,z1,y:y||0,n,c:c||'#4a3a80'});
return{begin,end,PT,FB,GL,hole,win,leaf,front,street,yard,tubes,spots,lamp,counter,till,shelf,pic,note,plan}})();
