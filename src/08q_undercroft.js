/* ============ NEW PLACES: the Confessional, the Undercroft, and the ways down ============
   The Confessional ("Tell the Moth"): a dark wood booth against the Ring's south wall (x 18..20.6, z 31.5..33.8),
   a velvet curtain, a stool, a cream telephone from about 1975 on a shelf, moth wallpaper inside.
   The Undercroft: its own place (region 'under', x 1000..1028, z -12..12): the Halcyon's old basement function room,
   where CTRL+ALT+CON began in 2006, sealed in 2010. Three brick vaults on fat piers, the bar with its bottles still
   on it, tables under dust sheets, a chequered dance floor under a mirror ball, a little stage in a gilt frame with a
   pull-down screen and the projector bolted over it, forty photographs on the north wall, the first CTF still set up
   on a trestle, a payphone, and in the DJ booth the Mothbox, humming. Reached by a steel door in the plant room (built
   here, in the con) or the old cellar steps behind Fern's potting shed in the Halcyon Garden. */
function undercroftTextures(){
 tex('mothpaper',256,256,(c,w,h)=>{c.fillStyle='#24182a';c.fillRect(0,0,w,h);c.fillStyle='#3a2a3e';for(let y=0;y<h;y+=32)for(let x=(y/32%2)*32;x<w;x+=64)c.fillRect(x,y,2,2);
  const moth=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#8a7a5a';c.beginPath();c.moveTo(0,-4);c.bezierCurveTo(-6,-16,-22,-16,-22,-6);c.bezierCurveTo(-22,2,-10,4,-1,2);c.bezierCurveTo(-10,6,-16,14,-10,17);c.bezierCurveTo(-5,19,-2,10,0,5);c.bezierCurveTo(2,10,5,19,10,17);c.bezierCurveTo(16,14,10,6,1,2);c.bezierCurveTo(10,4,22,2,22,-6);c.bezierCurveTo(22,-16,6,-16,0,-4);c.fill();
   c.fillStyle='#24182a';c.beginPath();c.arc(-12,-7,3,0,7);c.arc(12,-7,3,0,7);c.fill();c.fillStyle='#b8a878';c.fillRect(-1,-6,2,16);c.restore()};
  for(let y=0;y<4;y++)for(let x=0;x<4;x++)moth(32+x*64+(y%2)*32-16,32+y*64,y%2?.9:1.05);grain(c,w,h,10)});
 tex('con06',1024,192,(c,w,h)=>{c.fillStyle='#5a3a2a';c.fillRect(0,0,w,h);noise(c,w,h,900,'#3a2418',.5);
  const tone=['#c8a878','#b89868','#d8b888','#a88858','#c0a070'];let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<26;i++){const x=12+(i%13)*78+R()*8,y=10+Math.floor(i/13)*92+R()*6,a=(R()-.5)*.14;c.save();c.translate(x+33,y+38);c.rotate(a);
   c.fillStyle='#efe6d2';c.fillRect(-33,-38,66,80);c.fillStyle=tone[i%5];c.fillRect(-29,-34,58,56);
   c.fillStyle='rgba(40,24,16,.55)';const n=1+Math.floor(R()*3);for(let k=0;k<n;k++){const px=-18+k*16+R()*6;c.beginPath();c.arc(px,-14,5,0,7);c.fill();c.fillRect(px-6,-9,12,22)}
   if(i===4){c.fillStyle='#3a7cc8';c.beginPath();c.arc(-6,-16,6,0,7);c.fill()}
   if(i===9){c.fillStyle='#f0f0f0';c.fillRect(-26,-30,52,10);c.fillStyle='#1a1a1a';c.font='bold 8px monospace';c.fillText('NARC IN THE',-24,-22)}
   c.fillStyle='#5a4a3a';c.font='9px monospace';c.fillText(i===17?'01:31':'2006',-28,36);c.restore()}
  c.fillStyle='#c8b090';c.font='bold 14px monospace';c.fillText('CTRL+ALT+CON 1 · MAY 2006 · THE UNDERCROFT',360,188)});
 tex('mothscreen',256,96,(c,w,h)=>{c.fillStyle='#071209';c.fillRect(0,0,w,h);c.fillStyle='#8affc1';c.font='bold 15px monospace';c.fillText('TELL THE MOTH',12,24);c.font='12px monospace';c.fillText('FINAL · SUN 16:00',12,46);c.fillText('KEYS PRESENT · 4 NEEDED',12,66);c.fillStyle='#4a8a6a';c.fillText('▮▮▮▮▮▯▯ uptime 7101d',12,86)});
 tex('ownroom',256,360,(c,w,h)=>{c.fillStyle='#e9e0c8';c.fillRect(0,0,w,h);noise(c,w,h,600,'#b8a888',.5);c.fillStyle='#1a1418';c.font='bold 34px sans-serif';c.textAlign='center';c.fillText('OWN THE',w/2,90);c.fillText('ROOM',w/2,130);c.font='22px monospace';c.fillText('01:00 · SUNDAY',w/2,190);c.fillText('hosted by vhale',w/2,224);c.font='italic 18px serif';c.fillText('bring your worst',w/2,270);c.strokeStyle='#1a1418';c.lineWidth=3;c.strokeRect(10,10,w-20,h-20)});
}
/* the booth on Ring South: built with the convention centre, drawn at x 18..20.6 and placed 5 m west (x 13..15.6),
   clear of the charging kiosk and the bench */
function buildBooth(){undercroftTextures();placed(-5,boothBody)}
/* heavy cloth hanging in folds along a line; scal cuts its lower edge into swags */
function kDrape(o,at,a0,a1,y0,y1,m,d,scal,f){d=d||.07;const n=Math.max(8,Math.round((a1-a0)/(f||.075))),P=(i,y)=>{const a=a0+(a1-a0)*i/n,w=Math.sin(i*1.05)*d+Math.sin(i*.37+a0)*d*.35;return o==='h'?[a,y,at+w]:[at+w,y,a]},N=i=>{const a=P(i-1,0),b=P(i+1,0);return o==='h'?nrm([-(b[2]-a[2]),0,b[0]-a[0]]):nrm([b[2]-a[2],0,-(b[0]-a[0])])},lo=i=>scal?y0+scal*(1-Math.abs(Math.sin(i/n*Math.PI*Math.max(1,Math.round((a1-a0)/1.5))))):y0;
 for(let i=0;i<n;i++){const A=P(i,lo(i)),B=P(i+1,lo(i+1)),C=P(i+1,y1),D=P(i,y1),p=N(i),q=N(i+1),g=v=>v.map(x=>-x);pq(A,B,C,D,m,[p,q,q,p],[[i*.1,lo(i)],[i*.1+.1,lo(i+1)],[i*.1+.1,y1],[i*.1,y1]]);pq(A,B,C,D,m,[g(p),g(q),g(q),g(p)],[[i*.1,lo(i)],[i*.1+.1,lo(i+1)],[i*.1+.1,y1],[i*.1,y1]])}}
function boothBody(){
 const x0=18,x1=20.6,z0=31.5,z1=33.8,h=2.5,cx=(x0+x1)/2,W=mt('walnut','#e8d0c0',.6,0,{r:.35}),BR_=MT.brass,P=mt('mothpaper',0,.9,0,{r:.85}),V=mt('velvet','#a83048',.6,0,{r:.95});
 box(x0,0,z0,x0+.12,h,z1,W);box(x1-.12,0,z0,x1,h,z1,W);kSoft(x0-.1,h,z0-.14,x1+.1,h+.12,z1+.02,.04,W,{b:1});kSoft(x0-.02,h+.12,z0-.06,x1+.02,h+.62,z1,.03,W,{});kSoft(x0-.1,h+.62,z0-.14,x1+.1,h+.7,z1+.02,.03,W,{b:1});
 // fluted pilasters, brass shoes and an arch cut out of the front board
 for(const x of[x0+.06,x1-.06]){box(x-.13,0,z0-.08,x+.13,h,z0+.06,W,{col:false});for(let i=0;i<4;i++)kTube([[x-.08+i*.053,.24,z0-.085],[x-.08+i*.053,h-.12,z0-.085]],.016,W,6);kSoft(x-.15,0,z0-.12,x+.15,.18,z0+.06,.015,BR_,{});kSoft(x-.15,h-.1,z0-.12,x+.15,h,z0+.06,.015,BR_,{b:1})}
 {const a=x0+.19,b=x1-.19,n=14,r=(b-a)/2,m=(a+b)/2,Y=t=>h-.42+.34*Math.sin(t);for(let i=0;i<n;i++){const t=Math.PI*i/n,u=Math.PI*(i+1)/n,p=[m+Math.cos(t)*r,Y(t)],q=[m+Math.cos(u)*r,Y(u)],F=[0,0,-1];pq([p[0],p[1],z0-.04],[q[0],q[1],z0-.04],[q[0],h,z0-.04],[p[0],h,z0-.04],W,[F,F,F,F],[[p[0],p[1]],[q[0],q[1]],[q[0],h],[p[0],h]]);const n1=[-Math.cos(t),-1,0],n2=[-Math.cos(u),-1,0];pq([p[0],p[1],z0-.04],[q[0],q[1],z0-.04],[q[0],q[1],z0+.06],[p[0],p[1],z0+.06],BR_,[nrm(n1),nrm(n2),nrm(n2),nrm(n1)])}}
 panel(cx,0,z1-.14,x1-x0-.24,h,'n',P);panel(x0+.13,0,(z0+z1)/2,z1-z0-.1,h,'e',P);panel(x1-.13,0,(z0+z1)/2,z1-z0-.1,h,'w',P);ceilQ(x0+.12,z0,x1-.12,z1,h-.01,W);floorQ(x0+.12,z0,x1-.12,z1,.008,mt('carpetWool','#7a2a3a',.8,0,{r:1}));
 kWall('h',z1-.14,-1,x0+.12,x1-.12,0,.92,0,.04,W);for(const[f,s]of[[x0+.12,1],[x1-.12,-1]])kWall('v',f,s,z0+.1,z1-.06,0,.92,0,.03,W);kWall('h',z1-.14,-1,x0+.12,x1-.12,.92,.95,0,.06,BR_);
 // the curtain, half drawn and tied back, on a brass rail
 kDrape('h',z0+.12,x0+.16,x0+.98,.03,h-.2,V,.055);kDrape('h',z0+.12,x1-.36,x1-.16,.03,h-.2,V,.05);kTube([[x0+.12,h-.2,z0+.12],[x1-.12,h-.2,z0+.12]],.018,BR_,8);kTube([[x0+.14,1.05,z0+.03],[x0+.55,.98,z0+.02],[x0+.98,1.05,z0+.05]],.018,BR_,6);
 // a stool, a shelf, a cream telephone from about 1975, a box of tissues
 kLathe(19.3,0,32.75,[[0,.17],[.03,.17],[.05,.03],[.44,.03]],BR_,14);kLathe(19.3,.44,32.75,[[0,.19],[.02,.21],[.07,.21],[.1,.17],[.11,0]],V,18);
 kSoft(18.3,.99,33.2,20.3,1.04,33.66,.015,W,{b:1});kTelephone(19.3,1.04,33.46,'#efe2c4');box(19.9,1.04,33.34,20.12,1.13,33.6,MT.plain('#7fb0a8'),{col:false});box(19.98,1.13,33.42,20.04,1.2,33.5,MT.plain('#fbf7ee'),{col:false});kVase(18.62,1.04,33.48,.24,mt('white','#2a1a2a',.5,0,{r:.2}),1);
 kBanker(18.95,1.04,33.5);kPicture('h',z1-.14,-1,cx,.4,1.5,.5,MT.art2,BR_,0);
 kOnWall('h',z0-.062,-1,cx,2.1,h+.16,.42,mt(superM('Tell the Moth','#ffd9a0',2.1,.42).t,0,1,1,{k:1.5,cut:1}));for(let i=0;i<=16;i++)kLathe(x0+.02+i*(x1-x0-.04)/16,h+.02,z0-.17,[[0,.0],[.02,.028],[.05,.022],[.06,0]],MT.glow('#ffe2b0',2),7);
 kSoft(x1,1.2,z0+.2,x1+.03,1.62,z0+.8,.01,BR_,{});kSuper('v',x1+.03,1,z0+.5,.5,1.26,.3,'Nobody|listens','#2a1a1e');
 addLight(19.3,2.0,32.8,[1,.8,.52],3.4,.7);addLight(19.3,2.6,30.9,[1,.84,.58],3.6,.5);
}
/* the Undercroft: its own place */
function buildUndercroft(){
 region('under',{fog:[.05,.035,.03],fr:[8,52]});G.regions.under.amb=[.26,.22,.2];
 const X0=1000,X1=1028,Z0=-12,Z1=12,H=4.6,K=dr(),PT=(c,r)=>mt('white',c,.5,0,{r:r||.45}),B=mt('brick','#d8b4a8',.6,0,{r:.9}),BV=mt('plasterF','#e6d2b4',.35,0,{r:.95}),F=mt('walnut','#e8d0c0',.6,0,{r:.4}),BR_=MT.brass,ST=mt('limestone','#e0cfb8',.5,0,{r:.8}),
  WD=mt('wood','#8a6048',.5,0,{r:.55}),VL=mt('velvet','#a02a40',.6,0,{r:.95}),DUST=mt('white','#d9d0be',.5,0,{r:.98}),GN=mt('wainscot','#4a8a78',.5,0,{r:.5}),K_=PT('#16151a',.5);
 door('h',Z1,1001.6,2.2,2.6);
 room({x0:X0,z0:Z0,x1:X1,z1:Z1,h:H,fl:WD,wa:B,ce:BV,n:'The Undercroft',mc:'#3a2a24'});
 /* three barrel vaults, springing from the walls and from two arcades of fat brick piers */
 const YS=2.72,RI=1.36;
 for(const[a,b]of[[X0+.2,1008],[1008,1016],[1016,1024]]){const n=12,w=b-a,Q=t=>[a+w*t,YS+RI*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(2*t-1),2.2)))],N=t=>{const p=Q(Math.max(0,t-.01)),q=Q(Math.min(1,t+.01));return nrm([(q[1]-p[1]),-(q[0]-p[0]),0])};let u=0;for(let i=0;i<n;i++){const t0=(1-Math.cos(Math.PI*i/n))/2,t1=(1-Math.cos(Math.PI*(i+1)/n))/2,p=Q(t0),q=Q(t1),l=Math.hypot(q[0]-p[0],q[1]-p[1]);for(let z=-11.8;z<11.7;z+=5.9)pq([p[0],p[1],z],[q[0],q[1],z],[q[0],q[1],z+5.9],[p[0],p[1],z+5.9],BV,[N(t0),N(t1),N(t1),N(t0)],[[z*.6,u*.6],[z*.6,(u+l)*.6],[(z+5.9)*.6,(u+l)*.6],[(z+5.9)*.6,u*.6]]);u+=l}
  // a stone rib every third of the way
  for(const z of[-4,4]){for(let i=0;i<14;i++){const p=Q((1-Math.cos(Math.PI*i/14))/2),q=Q((1-Math.cos(Math.PI*(i+1)/14))/2);kBeam([p[0],p[1]-.06,z],[q[0],q[1]-.06,z],.44,.2,ST,[0,0,1])}}}
 for(const x of[1008,1016]){for(const z of[-4,4]){box(x-.42,0,z-.42,x+.42,2.0,z+.42,B);kSoft(x-.52,0,z-.52,x+.52,.24,z+.52,.03,ST,{});kSoft(x-.5,1.9,z-.5,x+.5,2.08,z+.5,.03,ST,{b:1})}
  for(const[a,b]of[[-11.8,-4.4],[-3.6,3.6],[4.4,11.8]]){const n=14,Y=t=>1.98+.6*Math.sqrt(Math.max(0,1-(2*t-1)**2)),Zt=i=>(1-Math.cos(Math.PI*i/n))/2;for(let i=0;i<n;i++){const t=Zt(i),u=Zt(i+1),za=a+(b-a)*t,zb=a+(b-a)*u,ya=Y(t),yb=Y(u);for(const s of[-1,1]){const X=x+s*.32,N=[s,0,0];pq([X,ya,za],[X,yb,zb],[X,2.98,zb],[X,2.98,za],B,[N,N,N,N],[[za*.6,ya*.6],[zb*.6,yb*.6],[zb*.6,1.8],[za*.6,1.8]])}
   const na=nrm([0,-1,(ya-yb)*0+(2*t-1)*-1.2]),nb=nrm([0,-1,(2*u-1)*-1.2]);pq([x-.32,ya,za],[x+.32,ya,za],[x+.32,yb,zb],[x-.32,yb,zb],ST,[na,na,nb,nb],[[0,za*.5],[.3,za*.5],[.3,zb*.5],[0,zb*.5]])}}}
 /* walls: green panelling to the elbow, brick above */
 for(const[o,f,s,a0,a1]of[['v',X0+.2,1,2.6,11.8],['h',Z1-.2,-1,1002.9,1023.6],['h',Z0+.2,1,X0+.2,1018.4]])kWall(o,f,s,a0,a1,0,1.02,0,.05,GN),kWall(o,f,s,a0,a1,1.02,1.08,0,.09,F);
 // the dance floor
 floorQ(1016.6,-4.2,1022.9,4.2,.006,mt('checker',0,.5,0,{r:.25}));for(const[a,b,c,d]of[[1016.5,-4.3,1022.95,-4.2],[1016.5,4.2,1022.95,4.3],[1016.5,-4.2,1016.6,4.2]])floorQ(a,b,c,d,.008,BR_);
 kRing(1019.7,3.92,0,.03,.01,BR_,8,4);kTube([[1019.7,3.5,0],[1019.7,4.0,0]],.01,K_,4);{const m=mt('mosaic','#e8eef8',.35,0,{r:.12,m:.9}),p=[];for(let i=0;i<=10;i++){const a=Math.PI*i/10;p.push([.34-.34*Math.cos(a),.34*Math.sin(a)+.001])}kLathe(1019.7,2.84,0,p,m,18)}
 /* the bar along the west wall: panelled front, brass rail, three pumps, the bottles still on the shelves */
 box(1002.36,0,-9,1003.04,1.02,3,F);colBox(1002.3,-9.1,1003.2,3.1,0,1.1);for(let i=0;i<10;i++){const z=-9+i*1.2;kSoft(1003.02,.2,z+.1,1003.07,.92,z+1.1,.02,GN,{});box(1003.04,.0,z-.03,1003.09,1.02,z+.03,F,{col:false})}box(1003.02,0,-9,1003.08,.12,3,K_,{col:false});kSoft(1002.2,1.02,-9.12,1003.24,1.1,3.12,.03,mt('marble','#8a6a58',.4,0,{r:.2}),{b:1});kTube([[1003.3,.2,-9],[1003.3,.2,3]],.026,BR_,8);for(let i=0;i<6;i++)kTube([[1003.08,.2,-8.4+i*2.2],[1003.3,.2,-8.4+i*2.2]],.016,BR_,6);
 for(const z of[-6,-3,0]){kLathe(1002.6,1.1,z,[[0,.07],[.03,.07],[.05,.04],[.3,.045],[.36,.06]],BR_,14);kLathe(1002.6,1.46,z,[[0,.03],[.04,.045],[.2,.035],[.24,.05],[.28,0]],PT(['#a02a40','#1f6a5a','#d99a2a'][(z+6)/3],.25),12);kTube([[1002.6,1.34,z],[1002.76,1.34,z],[1002.78,1.26,z]],.014,BR_,6)}
 {const f=X0+.2;kWall('v',f,1,-9,3,0,.9,0,.5,F,1);kWall('v',f,1,-9.02,3.02,.9,.95,0,.54,mt('marble','#8a6a58',.4,0,{r:.2}));kWall('v',f,1,-9,3,.95,2.5,0,.02,mt('white','#6a5a50',.5,0,{r:.12,m:.7}));for(const z of[-9,-6,-3,0,2.9])kWall('v',f,1,z,z+.1,.95,2.5,0,.36,F);kWall('v',f,1,-9.1,3.1,2.5,2.66,0,.46,F);kWall('v',f,1,-9.14,3.14,2.66,2.72,0,.52,BR_);
  for(const y of[1.36,1.86])kWall('v',f,1,-8.9,2.9,y,y+.04,0,.3,F),kWall('v',f,1,-8.8,2.8,y-.012,y,.08,.1,MT.glow('#ffb870',1));for(let k=0;k<4;k++)for(const y of[.95,1.4,1.9])if(!(k===3&&y>1.8))kBottles('v',f,1,-8.8+k*3,-6.1+k*3,y,.1,k*3+y);
  for(let i=0;i<9;i++)kLathe(f+.34,.95,.4+i*.2,[[0,.03],[.12,.04]],MT.glass,9);kSoft(f+.08,.95,-4.9,f+.46,1.28,-4.42,.03,K_,{});kLathe(f+.3,1.28,-4.66,[[0,.02],[.1,.02]],BR_,8);
  kOnWall('v',f+.53,1,-3,4.6,2.76,.6,mt(superM('The Undercroft','#ff7a5a',4.6,.6).t,0,1,1,{k:1.6,cut:1}));addLight(f+1.2,2.9,-3,[1,.42,.3],5,.7);for(const z of[-7,-3,1])addLight(f+.9,1.7,z,[1,.72,.44],3.4,.55)}
 // stools; one dust sheet thrown over the end of the counter
 for(const z of[-8,-6.7,-5.2,-1.6,-.3])kBarStool(1003.85,z,.74,VL,0,0);kLathe(1003.95,0,2.0,[[0,.01],[.001,.01]],K_,3);{const n=16;const m=DUST;for(let i=0;i<n;i++){const z=1.2+i*1.95/n,q=z+1.95/n,D=k=>.05*Math.sin(k*1.3),lo=k=>.34+.08*Math.sin(k*.8);pq([1002.16,1.115,z],[1003.27,1.115,z],[1003.27,1.115,q],[1002.16,1.115,q],m,[[0,1,0],[0,1,0],[0,1,0],[0,1,0]]);const n0=nrm([1,0,-.6*Math.cos(i*1.3)]),n1=nrm([1,0,-.6*Math.cos((i+1)*1.3)]);pq([1003.3+D(i),lo(i),z],[1003.3+D(i+1),lo(i+1),q],[1003.27,1.115,q],[1003.27,1.115,z],m,[n0,n1,n1,n0])}}
 for(const z of[-7,-3.4,.2])kPendant(1002.75,YS+RI*.9,z,1.5,.17,'#ffc890',5,.75,'#7a2430');
 // crates of empties at the end of the bar, a crate of 2006's lemonade on top
 for(const[x,y,z,c]of[[1001,0,4,'#a02a40'],[1001,.32,4,'#a02a40'],[1001.05,0,4.6,'#d99a2a'],[1001.02,.64,4.02,'#1f6a5a']]){box(x-.26,y,z-.2,x+.26,y+.3,z-.17,PT(c,.5),{col:false});box(x-.26,y,z+.17,x+.26,y+.3,z+.2,PT(c,.5),{col:false});for(const s of[-1,1])box(x+s*.25-.015,y,z-.17,x+s*.25+.015,y+.3,z+.17,PT(c,.5),{col:false});box(x-.24,y+.02,z-.17,x+.24,y+.05,z+.17,PT(shade(c,.6),.6),{col:false});for(let i=0;i<8;i++)kLathe(x-.18+(i%4)*.12,y+.05,z-.09+Math.floor(i/4)*.18,[[0,.035],[.15,.035],[.2,.014],[.27,.014]],PT(i%3?'#5a3414':'#1f4a34',.12),8)}colBox(1000.7,3.75,1001.35,4.85,0,.9);
 // coats nobody came back for
 {const f=X0+.25;kWall('v',f,1,5.6,8.6,1.66,1.78,0,.03,F);for(let i=0;i<7;i++)kTube([[f+.03,1.72,5.8+i*.43],[f+.13,1.72,5.8+i*.43],[f+.14,1.78,5.8+i*.43]],.012,BR_,5);for(const[z,c]of[[5.8,'#3a3a44'],[6.66,'#7a4a2c'],[7.95,'#24405a']])kLathe(f+.14,.78,z,[[0,.2],[.35,.17],[.7,.14],[.86,.08],[.94,.02]],MT.fabric(c),12,[0,0])}
 kOnWall('v',X0+.26,1,10.2,1.0,1.2,1.42,mt('ownroom',0,1,0,{r:.8}));
 /* tables under dust sheets */
 for(const[x,z]of[[1006,-8],[1011,-8.5],[1006,0],[1012,0],[1006,8],[1011,8.5],[1019.5,6]]){kSheeted(x,z,DUST,x*1.7+z);colBox(x-.66,z-.66,x+.66,z+.66,0,1.3)}
 // red banquettes along the south wall, brass lamps over them, framed bills for bands that never made it
 for(const a of[1005.6,1009.2,1012.8]){kSoft(a,.08,11.02,a+3.4,.42,11.72,.03,F,{});kSoft(a+.02,.42,11.0,a+3.38,.54,11.6,.05,VL,{});kSoft(a+.02,.5,11.56,a+3.38,1.2,11.74,.06,VL,{});for(let i=0;i<8;i++)for(const y of[.72,.98])kDiscZ(a+.28+i*.41,y,11.556,.018,.008,BR_,8);kSoft(a,1.2,11.52,a+3.4,1.27,11.78,.02,F,{b:1});colBox(a,11.0,a+3.4,11.8,0,1.2)}
 for(const a of[1007.3,1010.9,1014.5]){kSconce('h',Z1-.2,-1,a,2.0,'#ffc890',4.6,.7)}for(const[a,m]of[[1009.1,MT.art1],[1012.7,MT.art3]])kPicture('h',Z1-.2,-1,a,.8,1.42,.95,m,BR_,0);
 // the first CTF, still set up: three beige machines on a trestle, one cup of tea gone solid
 {const z=10.7,x0=1017.4,x1=1021.9;kSoft(x0,.72,z-.42,x1,.76,z+.42,.012,WD,{b:1});for(const x of[x0+.4,(x0+x1)/2,x1-.4])for(const s of[-1,1])kTube([[x-.0,0,z+s*.36],[x,.72,z+s*.12]],.022,K_,6);colBox(x0,z-.42,x1,z+.42,0,.8);const BG=PT('#d8cdb0',.55);
  [1018.2,1019.7,1021.2].forEach((x,i)=>{kSoft(x-.24,.82,z-.08,x+.24,1.24,z+.3,.03,BG,{b:1});kSoft(x-.16,.86,z+.28,x+.16,1.16,z+.42,.04,BG,{});box(x-.12,.76,z-.02,x+.12,.82,z+.24,BG,{col:false});box(x-.19,.87,z-.087,x+.19,1.19,z-.08,PT('#0c1412',.08),{col:false});if(i===1)kOnWall('h',z-.09,-1,x,.36,.89,.28,mt('mothscreen',0,1,1,{k:.75}));box(x-.2,.76,z-.36,x+.2,.785,z-.2,BG,{col:false});kSoft(x+.28,.0,z-.14,x+.46,.42,z+.26,.015,BG,{});box(x+.3,.3,z-.147,x+.44,.33,z-.14,K_,{col:false})});kMug(1018.9,.76,z-.2,'#a02a40');kPaper(1020.5,.76,z-.26,4);kSuper('h',Z1-.255,-1,1019.7,3.4,1.86,.46,'Capture the flag','#e8d8b0',0);for(const x of[1018.2,1019.7,1021.2])chair(x,z-.95,'s',PT('#7a2430',.5));addLight(1019.7,1.5,z-.7,[.5,1,.7],2.6,.35)}
 /* the stage, eight inches high, in a gilt frame with its bulbs mostly gone; the screen still pulled down */
 box(1023,0,-7,X1,.2,7,WD,{walk:true});box(1022.94,0,-7,1023,.21,7,K_,{col:false});box(1022.92,.16,-7.05,1023.02,.215,7.05,BR_,{col:false});
 for(const s of[-1,1]){box(1023.6,0,s<0?-11.8:7.1,1024,H,s<0?-7.1:11.8,F);const c=s*9.4;kWall('v',1023.6,-1,c-.55,c+.55,0,2.15,0,.05,GN);kWall('v',1023.6,-1,c-.62,c+.62,2.15,2.24,0,.08,F);kLathe(1023.5,1.0,c+.42,[[0,.02],[.03,.03],[.05,0]],BR_,8);kSuper('v',1023.55,-1,c,.8,1.5,.2,s<0?'Projection':'Dressing','#e8d8b0');
  kGiltPost(1023.5,s*7.0,3.1);kDrape('v',1024.35,s<0?-7.0:4.9,s<0?-4.9:7.0,.21,3.4,VL,.1);
  // a stack of speakers each side
  kSoft(1023.2,.2,s*6.2-.36,1023.85,1.15,s*6.2+.36,.02,K_,{});kSoft(1023.22,1.15,s*6.2-.33,1023.82,1.75,s*6.2+.33,.02,K_,{});for(const[y,r]of[[.62,.26],[1.4,.16]]){kDiscX(1023.19,y,s*6.2,r,PT('#2c2b31',.7),-1,20);kDiscX(1023.185,y,s*6.2,r*.4,PT('#4a4852',.4),-1,14)}colBox(1023.1,s*6.2-.4,1023.9,s*6.2+.4,0,1.8)}
 box(1023.6,3.1,-7.1,1024,H,7.1,F,{b:1});box(1023.46,3.06,-7.2,1023.62,3.3,7.2,BR_,{col:false,b:1});for(let i=0;i<=34;i++){const z=-6.9+i*13.8/34,on=hsh(i,4)<.42;kLathe(1023.5,2.99,z,[[0,0],[.015,.035],[.05,.03],[.07,.015]],on?MT.glow('#ffd8a0',2):PT('#6a5a48',.3),7)}
 kDrape('v',1024.3,-7,7,2.55,3.4,VL,.07,.35);kSuper('v',1023.58,-1,0,8.6,3.42,.56,'CTRL+ALT+CON 2006','#ffd9a0');
 box(1024,3.7,-7.1,X1-.2,3.9,7.1,K_,{col:false,b:1});kDrape('v',X1-.5,-6.9,6.9,.21,3.6,mt('velvet','#5a2434',.6,0,{r:1}),.08);
 panel(X1-.72,1.0,0,6,2.4,'w',mt('white','#e8e0d0',.5,0,{r:.9}));box(X1-.8,3.4,-3.15,X1-.66,3.56,3.15,PT('#d8d0c0',.4),{col:false,b:1});for(const z of[-3.0,3.0])panel(X1-.725,1.0,z,.05,2.4,'w',K_);panel(X1-.725,.98,0,6.05,.05,'w',K_);
 // a microphone, a chair, a fold-back wedge; a cable that goes nowhere
 kLathe(1024.9,.2,1.6,[[0,.16],[.03,.15],[.04,.014],[1.3,.012]],K_,12);kTube([[1024.9,1.48,1.6],[1024.72,1.62,1.6]],.022,K_,7);kLathe(1024.7,1.58,1.6,[[0,.02],[.05,.036],[.1,.02]],PT('#8a8a90',.4),10);chair(1025.9,-1.9,'w',F,.2);for(const z of[-3.2,3.2])kSoft(1023.3,.2,z-.3,1023.75,.5,z+.3,.03,K_,{});kTube([[1024.9,.215,1.6],[1024.3,.215,2.4],[1024.8,.215,3.4],[1024.1,.215,4.2],[1023.6,.215,5.8]],.012,K_,5);
 // the projector, bolted to the vault, pointing at the screen it last lit up twenty years ago
 kSoft(1015.0,2.98,-.38,1015.98,3.3,.38,.04,PT('#6a6a6e',.5),{b:1});kTube([[1015.98,3.13,0],[1016.2,3.13,0]],.09,K_,14);kDiscX(1016.21,3.13,0,.075,PT('#1a2a4a',.05),1,14);for(let i=0;i<6;i++)box(1015.15+i*.1,3.0,.38,1015.2+i*.1,3.22,.386,K_,{col:false});box(1015.4,3.3,-.05,1015.5,4,.05,K_,{col:false});
 /* the DJ booth by the stage, and on it the Mothbox: grey, sealed, a keyhole-shaped reader, green lights, a little screen */
 box(1019,0,-10.6,1021.6,1.0,-8.2,F);for(let i=0;i<4;i++)kSoft(1019.08+i*.64,.14,-8.21,1019.64+i*.64,.9,-8.15,.02,GN,{});kSoft(1018.88,1.0,-10.72,1021.72,1.06,-8.06,.02,F,{b:1});for(const x of[1019.28,1021.12])for(const z of[-10.2]){kSoft(x-.24,1.06,z-.22,x+.24,1.14,z+.22,.02,K_,{});kLathe(x-.04,1.14,z,[[0,.17],[.012,.17],[.014,0]],PT('#101014',.15),22);kTube([[x+.17,1.16,z-.14],[x+.15,1.18,z+.08],[x+.06,1.165,z+.1]],.009,MT.chrome,5)}
 kSoft(1019.6,1.06,-9.9,1020.8,1.42,-8.85,.03,PT('#5a606a',.35),{});for(let i=0;i<7;i++)box(1019.592,1.12+i*.036,-9.7,1019.6,1.135+i*.036,-9.1,K_,{col:false});for(const[x,z]of[[1019.68,-9.82],[1020.72,-9.82],[1019.68,-8.93],[1020.72,-8.93]])kLathe(x,1.42,z,[[0,.016],[.008,.012],[.009,0]],MT.chrome,6);
 panel(1020.2,1.13,-8.84,.62,.24,'s',mt('mothscreen',0,1,1,{k:1.2}));for(let i=0;i<5;i++)box(1019.72+i*.08,1.375,-8.85,1019.76+i*.08,1.4,-8.83,MT.glow(i===4?'#ffd166':'#8affc1',2.2),{col:false});
 kDiscZ(1020.64,1.3,-8.835,.055,.012,K_,14);box(1020.62,1.17,-8.85,1020.66,1.29,-8.835,K_,{col:false});box(1020.6,1.295,-8.836,1020.68,1.305,-8.832,MT.glow('#b8d8a8',1.6),{col:false});kOnWall('h',-9.38,1,1020.2,.7,1.4201,.001,K_);
 for(let i=0;i<4;i++)kTube([[1019.9+i*.18,1.2,-9.9],[1019.8+i*.2,1.1,-10.3],[1019.5+i*.3,1.04,-10.78],[1019.2+i*.5,.3,-10.8],[1018.8+i*.7,.02,-11.1],[1018+i*.9,.02,-11.6]],.016,PT(['#16161a','#a02a40','#16161a','#2a5a8a'][i],.5),6);
 // forty photographs on the north wall under brass lamps; a hand-made poster on a pier; an upright piano with a cover on
 kWall('h',Z0+.2,1,1006.2,1015.8,1.14,2.98,0,.03,F);panel(1011,1.18,Z0+.24,9.4,1.76,'s',mt('con06',0,1,0,{r:.8}));for(const y of[1.12,2.95])kWall('h',Z0+.2,1,1006.2,1015.8,y,y+.05,0,.06,BR_);for(const x of[1007.6,1011,1014.4]){kTube([[x,3.05,Z0+.22],[x,3.2,Z0+.36],[x,3.14,Z0+.56]],.012,BR_,6);kTube([[x-.24,3.12,Z0+.58],[x+.24,3.12,Z0+.58]],.035,BR_,8);addLight(x,2.95,Z0+.8,[1,.8,.55],3.6,.7,1)}
 panel(1016,.95,-3.575,.72,1.0,'s',mt('ownroom',0,1,0,{r:.8}));
 {const x=1002.6,z=-11.3;kSoft(x-.75,0,z-.3,x+.75,1.18,z+.28,.03,F,{});kSoft(x-.72,.62,z+.24,x+.72,.7,z+.52,.02,F,{b:1});kSoft(x-.8,1.18,z-.34,x+.8,1.23,z+.32,.02,F,{b:1});box(x-.66,.7,z+.3,x+.66,.72,z+.5,PT('#e8dcc0',.35),{col:false});for(let i=0;i<19;i++)if(![2,6,9,13,16].includes(i))box(x-.645+i*.066+.045,.72,z+.3,x-.645+i*.066+.08,.738,z+.43,K_,{col:false});colBox(x-.78,z-.34,x+.78,z+.54,0,1.2);kLathe(x+.5,1.23,z,[[0,.05],[.02,.06],[.04,.02],[.26,.02]],BR_,10);kLathe(x+.5,1.49,z,[[0,.012],[.14,.012],[.15,0]],PT('#f4ecd8',.6),8);kStool(x,z+1.0,.5,VL)}
 // chairs in stacks, a flight case from somebody's band
 for(const[x,z]of[[1017.2,-11.2],[1017.9,-11.1]])for(let i=0;i<4;i++)chair(x,z,'s',PT(i%2?'#7a2430':'#5a2434',.5),i*.13);colBox(1016.9,-11.6,1018.2,-10.8,0,1.4);kFlight(1022.4,-10.9,1.1,.7,.8,0,'#1f6a5a');
 // the payphone: black and chrome, a slot for coins that don't exist any more
 {const x=1004.52,z=Z1-.25;kSoft(x-.34,.92,z-.16,x+.34,1.8,z+.02,.03,K_,{b:1});kSoft(x-.24,.98,z-.2,x+.28,1.72,z-.14,.02,MT.chrome,{});kSoft(x-.26,1.3,z-.27,x-.16,1.68,z-.2,.025,K_,{});kTube([[x-.21,1.3,z-.24],[x-.24,1.08,z-.3],[x-.1,.92,z-.3],[x+.02,1.0,z-.22]],.01,MT.chrome,5);for(let i=0;i<12;i++)box(x-.04+(i%3)*.075,1.2+Math.floor(i/3)*.07,z-.208,x+.015+(i%3)*.075,1.25+Math.floor(i/3)*.07,z-.2,PT('#e8e0d0',.4),{col:false});box(x+.02,1.58,z-.206,x+.14,1.6,z-.2,K_,{col:false});box(x-.02,1.5,z-.206,x+.2,1.55,z-.2,MT.glow('#ffb870',1.1),{col:false});kSuper('h',z-.0,-1,x,.6,1.86,.18,'Telephone','#e8d8b0')}
 /* the way out: a stair passage up to the bricks Pam paid a builder to lay badly */
 room({x0:1000.5,z0:Z1,x1:1002.7,z1:18,h:4.6,fl:MT.concrete,wa:B,ce:BV,sides:'swe',nofloor:1,n:''});
 floorQ(1000.5,Z1,1002.7,13,0,ST);surf(1000.5,Z1,1002.7,13,0);stairs(1000.5,13,1002.7,17,0,2.4,'z+',ST,{sides:1});slab(1000.5,17,1002.7,18,2.4,.3,ST);kTube([[1002.42,1.0,13],[1002.42,3.3,17]],.026,BR_,8);kTube([[1000.78,1.0,13],[1000.78,3.3,17]],.026,BR_,8);
 for(let i=0;i<18;i++){const r=Math.floor(i/6);box(1000.62+(i%6)*.34+(r%2)*.08,2.4+r*.24,17.72,1000.92+(i%6)*.34+(r%2)*.08,2.61+r*.24,17.98,B,{col:false})}
 for(const z of[13.6,16])kSconce('v',1000.7,1,z,2.1+(z-13)*.55,'#ffc890',3.6,.6);
 /* light: enamel shades on long flexes, a string of coloured bulbs somebody meant to take down, the Mothbox's own glow */
 for(const[x,z,l]of[[1005.8,-7.6,1.5],[1005.8,1.2,1.5],[1005.8,8,1.5],[1012,-7.8,1.4],[1012,8.2,1.4],[1019.6,-6.2,1.4],[1019.6,6.2,1.4]])kPendant(x,YS+RI*.98,z,l,.2,'#ffc07a',8.5,.42,'#1f5a4c');
 kFestoon([1008.35,2.5,-3.9],[1015.65,2.5,-3.9],14,.35,'#ffb870',1);kFestoon([1008.35,2.5,3.9],[1015.65,2.5,3.9],14,.35,'#ff8a7a',1);kFestoon([1016.4,2.5,-3.8],[1023.4,2.9,-6.6],14,.3,'#ffd08a',1);kFestoon([1016.4,2.5,3.8],[1023.4,2.9,6.6],14,.3,'#8ff0c4',1);
 for(const[x,z]of[[1005.8,-3],[1005.8,4.6],[1012,-4],[1012,4.4],[1019,0]])addLight(x,2.5,z,[1,.76,.5],8.5,.5);addLight(1012,2.4,0,[1,.7,.5],6.5,.6);addLight(1020.2,1.75,-8.0,[.5,1,.68],4.2,.8);addLight(1025.2,3.2,-3,[1,.6,.5],6,.7);addLight(1025.2,3.2,3,[1,.74,.56],6,.7);addLight(1022.2,2.8,0,[1,.82,.64],6,.6);
 vfx('dust',{b0:[1001,.2,-11],b1:[1027,3.4,11],n:240,size:1.1,col:[1,.86,.66],op:.4,sp:.25});
 area('undercroft','The Undercroft','under',[X0,Z0,X1,Z1],[1001.6,10.6,0,0],'undercroft');
 area('undstairs','Cellar stairs','under',[1000.5,Z1,1002.7,18],[1001.6,12.8,Math.PI,0],'undercroft',{sub:1});
}
/* a fluted gilt post with a ball on it, for either side of a stage */
function kGiltPost(x,z,h){const m=MT.brass;kLathe(x,.2,z,[[0,.17],[.12,.17],[.14,.12],[h-.4,.1],[h-.36,.15],[h-.26,.17],[h-.2,.17]],m,16);for(let i=0;i<8;i++){const a=i*.785;kTube([[x+Math.cos(a)*.115,.36,z+Math.sin(a)*.115],[x+Math.cos(a)*.1,h-.22,z+Math.sin(a)*.1]],.018,m,5)}}
/* the ways down, in the convention centre region: the steel door behind the boilers, the cellar steps in the garden */
function buildCellarWays(){
 const PT=(c,r)=>mt('white',c,.5,0,{r:r||.45});
 // plant room, west wall, just north of the boilers
 {const f=-263.78,z=-18,D=mt('metal','#7f8a92',.8,0,{r:.5,m:.5}),B=(a,b,y0,y1,d0,d1,m)=>kWall('v',f,1,z+a,z+b,BY+y0,BY+y1,d0,d1,m);B(-.74,-.6,0,2.3,0,.1,dr().st);B(.6,.74,0,2.3,0,.1,dr().st);B(-.74,.74,2.16,2.3,0,.1,dr().st);B(-.6,.6,0,2.16,0,.04,D);for(const y of[.2,1.08,1.96])B(-.56,.56,y,y+.08,.04,.06,dr().st);for(let i=0;i<10;i++)for(const y of[.24,2.0])kDiscX(f+.066,BY+y,z-.5+i*.111,.014,MT.chrome,1,6);
  kTube([[f+.05,BY+1.02,z+.44],[f+.15,BY+1.02,z+.44],[f+.15,BY+1.02,z+.2]],.018,dr().k,6);B(-.3,.3,1.5,1.66,.04,.05,PT('#ffd166'));kSuper('v',f+.052,1,z,.54,BY+1.51,.13,'Do not','#1d1b24')}
 // the Halcyon Garden: Fern's potting shed in the gap between the west lawns, and the cellar steps beside it
 const sx0=-173.4,sx1=-170.4,sz0=27,sz1=31,W=mt('timber','#a8c4a4',.8,0,{r:.8}),TR=PT('#f2ead8',.6),RF=mt('slate',0,.6,0,{r:.8}),rx=(sx0+sx1)/2;
 box(sx0,0,sz0,sx1,2.1,sz1,W);for(const z of[sz0,sz1]){const s=z===sz0?-1:1,A=[sx0,2.1,z],B=[sx1,2.1,z],C=[rx,3.1,z];s<0?tri(B,A,C,W):tri(A,B,C,W)}
 for(const s of[-1,1]){const e=s<0?sx0-.2:sx1+.2,n=nrm([s*1,1.62,0]);pq([e,1.98,sz0-.2],[e,1.98,sz1+.2],[rx,3.16,sz1+.2],[rx,3.16,sz0-.2],RF,[n,n,n,n],[[0,0],[2.6,0],[2.6,1.2],[0,1.2]]);const g=n.map(v=>-v);pq([e,1.94,sz0-.2],[e,1.94,sz1+.2],[rx,3.12,sz1+.2],[rx,3.12,sz0-.2],TR,[g,g,g,g]);for(const z of[sz0-.2,sz1+.2])kBeam([e,1.95,z],[rx,3.13,z],.05,.12,TR,[0,0,1])}kTube([[rx,3.17,sz0-.22],[rx,3.17,sz1+.22]],.05,dr().st,6);
 for(const x of[sx0,sx1])for(const z of[sz0,sz1])box(x-.05,0,z-.05,x+.05,2.1,z+.05,TR,{col:false});
 box(sx1-.02,.04,28.4,sx1+.03,1.92,29.4,PT('#3f7a6a',.5),{col:false});for(const z of[28.34,29.4])box(sx1,0,z,sx1+.05,1.98,z+.06,TR,{col:false});box(sx1,1.92,28.34,sx1+.05,2.0,29.46,TR,{col:false});kLathe(sx1+.05,1,29.26,[[0,.02],[.03,.03],[.05,0]],MT.brass,8);
 for(const z of[27.8,30.2]){box(sx1,1.05,z-.45,sx1+.02,1.75,z+.45,MT.glow('#ffdca0',.6),{col:false});for(const d of[-.45,0,.42])box(sx1,1.02,z+d,sx1+.04,1.78,z+d+.04,TR,{col:false});for(const y of[1.02,1.38,1.74])box(sx1,y,z-.47,sx1+.04,y+.04,z+.47,TR,{col:false});box(sx1,.84,z-.5,sx1+.24,1.0,z+.5,TR,{col:false,b:1});for(let i=0;i<4;i++)kFoliage(sx1+.13,z-.36+i*.24,1,.34,[3,0,3,2][i],i+z)}
 kFestoon([sx1+.2,2.02,sz0-.1],[sx1+.2,2.02,sz1+.1],9,.14,'#ffd9a0',.7);addLight(sx1+.9,1.7,29,[1,.84,.58],4,.6);
 for(const[z,r,k]of[[27.1,.17,0],[27.5,.13,3],[31.1,.16,1]]){kLathe(sx1+.34,0,z,[[0,r*.7],[r*1.7,r],[r*1.8,r*1.1],[r*2,r*1.1],[r*1.9,r*.8]],PT('#c8704a',.8),14);kFoliage(sx1+.34,z,r*1.9,.55,k,z)}kTube([[sx1+.16,0,31.3],[sx1+.06,1.3,31.24]],.02,mt('oak',0,.6,0,{r:.6}),6);kSoft(sx1+.1,0,31.2,sx1+.32,.03,31.42,.01,dr().st,{});
 // brick kerbs round the steps down, an iron rail, a lamp that comes on by itself
 const LK=mt('brick','#e0b8a0',.7,0,{r:.9});for(const q of[[-173.4,31.6,-171.2,31.82],[-173.4,33.58,-171.2,33.8],[-173.4,31.82,-173.18,33.58]]){box(q[0],0,q[1],q[2],.4,q[3],LK);box(q[0]-.03,.4,q[1]-.03,q[2]+.03,.46,q[3]+.03,MT.lime,{col:false,b:1})}
 floorQ(-173.18,31.82,-171.2,33.58,.02,MT.plain('#120f10'));for(let i=0;i<4;i++)box(-171.55-i*.42,.0,31.82,-171.2-i*.42,.14-i*.03,33.58,MT.lime,{col:false});colBox(-173.4,31.6,-171.2,33.8,0,.9);
 for(const z of[31.71,33.69]){kTube([[-173.3,.46,z],[-173.3,1.3,z],[-171.3,1.3,z],[-171.3,.46,z]],.024,dr().st,6);for(let i=1;i<6;i++)kTube([[-173.3+i*.33,.46,z],[-173.3+i*.33,1.3,z]],.012,dr().st,5)}kSconce('h',31.0,1,-172.3,1.7,'#ffd9a0',3.6,.5);
}
