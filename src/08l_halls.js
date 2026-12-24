/* ============ HALL A (the arena), HALL B, and everything behind them ============ */
/* Hall A (x -60..50, z -136..-64, 26 m tall): a stage 60 m wide under a 50 m LED wall at the north end, a floor of
   seats, then a lower bowl rising from the floor to the Level 1 cross-aisle, and an upper tier hung above its back rows
   that climbs to the Level 2 deck. Side aisles at floor level lead in from Ring North. Behind the stage: backstage.
   West of the hall: the staff corridor, the security office and the stores; east: the staff corridor, the MDF. The
   service corridor runs behind everything. Hall B (x 62..110) sits off the north-east concourse with Con Ops, the
   press room and the speaker lounge above it; then the con kitchen, the staff break room and the loading dock. */
function buildHalls(){
 const D=door,W=wallLine,AC=MT.acou,GL=MT.glass,CH=MT.chrome,K=dr(),GR=mt('plasterF','#d9d6e0',.35,0,{r:.8}),GD=mt('plasterF','#8f93b8',.35,0,{r:.8}),VN=mt('vinyl','#e4e2ea',.5,0,{r:.4});
 const mr=(x0,z0,x1,z1,y,n,c)=>(MAPR.con=MAPR.con||[]).push({x0,z0,x1,z1,y,n,c:c||'#3a2a5a'});
 const SY=1.6; // stage height
 /* ---------- doors ---------- */
 D('h',-136,-5,3,2.6,SY);D('h',-150,-10,3,2.6);                             // backstage: from the stage (keycard), from the service corridor
 D('v',-64,-82,1.4,2.4);D('v',-64,-125,1.6,2.4);gap('h',-150,-62,4,3);gap('h',-150,53,6,3); // security, stores; staff corridors -> service corridor
 D('v',56,-93,1.4,2.3);                                                     // MDF
 D('h',-64,75,4,3.6);D('h',-64,97,4,3.6);D('h',-111,86,3,2.6,.8);D('h',-150,86,3,3);   // hall B; its backstage from the stage and the corridor
 D('h',-64,122,1.6,2.4);D('h',-111,122,1.6,2.4);D('h',-150,122,1.6,2.4);D('v',134,-90,4,3.6);D('v',134,-130,2,2.6);gap('h',-150,155,12,4); // kitchen, break room, dock
 for(const c of[71,86,101])D('h',-64,c,1.6,2.5,L2);                          // con ops, press, speakers (level 2)
 D('h',-54,90,6,4.5);D('h',-54,104,6,4.5);                                  // expo hall north doors
 /* ================= HALL A ================= */
 {const X0=-60,X1=50,Z0=-136,Z1=-64,H=26;
  sFloor(X0,Z0,X1,Z1,0,MT.carpetDark);
  // walls: acoustic panels inside, the ring face is drawn by the ring
  for(const[y,h]of[[0,L1],[L1,L2-L1],[L2,H-L2]])W('h',Z1,X0,X1,y,h,AC,-1);
  W('h',Z0,X0,X1,0,H,AC,1);W('v',X0,Z0+.2,Z1-.2,0,H,AC,1);W('v',X1,Z0+.2,Z1-.2,0,H,AC,-1);
  G.lmK=.35;ceilQ(X0,Z0,X1,Z1,H,MT.black);G.lmK=1;
  // the roof rig: a grid of box truss, a moving head at every crossing, felt clouds edged in light over the seats
  for(let x=X0+6;x<X1;x+=12)kTruss([x,H-2,Z0+.3],[x,H-2,Z1-.3],.5);for(let z=Z0+8;z<Z1;z+=12)kTruss([X0+.3,H-2,z],[X1-.3,H-2,z],.5);
  for(let x=X0+6;x<X1;x+=12)for(let z=Z0+20;z<Z1-4;z+=12)kHead(x,H-2.25,z,[x*.6-2,4,z-14],[CORAL,'#ffb27a','#ff8fc8',LILAC,BUTTER][Math.abs(Math.round(x*7+z))%5]);
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=-45+i*20,z=-112+j*12,w=5.4,d=3.6,y=17+1.6*hsh(i,j);kRaft(x-w,z-d,x+w,z+d,y,['#8a2f52','#5b3a8c','#b8455c','#40306e'][(i*2+j)%4],['#ffd9c0',CORAL,'#ffd9c0',LILAC][(i+j)%4]);for(const[a,b]of[[-w+.4,-d+.4],[w-.4,d-.4],[-w+.4,d-.4],[w-.4,-d+.4]])box(x+a-.01,y+.09,z+b-.01,x+a+.01,H-2.3,z+b+.01,K.k,{col:false,sharp:1,nt:1})}
  // house lights: a grid hung low enough to reach the seats, plus a stage wash
  for(let x=-45;x<=35;x+=20)for(let z=-112;z<=-76;z+=12)addLight(x,15,z,[1,.9,.84],26,.8);
  for(const x of[-25,15])addLight(x,10,-120,[1,.93,.88],20,1.05);addLight(-5,14,-108,[.92,.84,1],24,.7);
  // the long walls: oak slats to the height of the bowl, then tall blades of light climbing into the dark
  for(const[at,sg]of[[X0,1],[X1,-1]]){kDress('v',at,sg,Z0+17,Z1-.4,0,{m:K.slat,y1:5,led:CORAL,foot:CORAL,d:.1});for(let i=0;i<9;i++){const z=-101+i*4.1,h=6+7*Math.abs(Math.sin(i*.9+.6));kWall('v',at+sg*.2,sg,z-.3,z+.3,6,6+h,0,.1,K.k);kWall('v',at+sg*.2,sg,z-.12,z+.12,6.1,5.9+h,.1,.112,MT.glow([CORAL,'#ff8a7a','#ffb27a','#ff8fc8',LILAC][i%5],1.5))}}
  // the stage: a deck, steps up at both front corners, a footlight strip, the LED wall, side screens, speaker arrays, a podium
  const sx0=-35,sx1=25,sz0=Z0,sz1=-118;
  box(sx0,0,sz0+.2,sx1,SY,sz1,{side:K.slat,top:MT.woodDark},{walk:1});box(sx0,SY-.12,sz1,sx1,SY-.02,sz1+.05,MT.glow(CORAL,1.9),{col:false,b:1});box(sx0-.02,SY-.02,sz1-.1,sx1+.02,SY+.012,sz1+.08,K.k,{col:false,b:1});box(sx0,.02,sz1,sx1,.07,sz1+.03,MT.glow('#ffb27a',1.3),{col:false});
  // on the deck: a round of pale oak with a ring of light in it, and three standing hoops either side
  kDisc(-5,SY+.008,-124.6,5.2,mt('white',CORAL,.5,0,{r:.3}),48);kDisc(-5,SY+.012,-124.6,5.05,MT.woodDark,48);kDisc(-5,SY+.016,-124.6,3.9,K.oak,44);
  [[-28.5,-131.6,3,CORAL],[-24,-130.6,2.2,BUTTER],[-31.5,-129.4,1.6,LILAC],[18.5,-131.6,3,CORAL],[14.4,-130.6,2.2,BUTTER],[21.5,-129.4,1.6,LILAC]].forEach(([x,z,r,c])=>{kHalo(x,SY+r+.1,z,r,{tilt:1.5708,dir:1.5708,w:.13,h:.22,col:c,k:1.9,in:1});box(x-.5,SY,z-.2,x+.5,SY+.14,z+.3,K.k,{col:false})});
  for(const x of[sx0+4,sx1-4]){stairs(x-1.5,sz1,x+1.5,sz1+2.6,0,SY,'z-',MT.woodDark,{sides:1,nose:MT.plain(CORAL)})}
  kLED('h',Z0+.2,1,-5,52,SY+3,15,MT.screenBig);for(const y of[SY+2.75,SY+18.14])box(-31.2,y,Z0+.3,21.2,y+.1,Z0+.44,MT.glow(CORAL,2),{col:false,b:1});
  for(const[a,b]of[[-59.8,-31.4],[21.4,49.8]])kOnWall('h',Z0+.2,1,(a+b)/2,b-a,0,20,MT.drape,(b-a)/4,10);
  for(const[x,f]of[[X0+.2,'e'],[X1-.2,'w']]){const s=f==='e'?1:-1;kLED('v',x,s,-112,8,7.6,8,MT.screenSide);addLight(x+s*4,10,-112,[.6,.6,1],12,.45)}
  for(const x of[-38.4,28.4]){kArray(x,17.6,-120.6,12,1);kTruss([x,19.2,-120.6],[x,H-2.2,-120.6],.24);for(let k=0;k<3;k++)box(x-1.6+k*1.1,0,-117.6,x-.6+k*1.1,1.1,-116.6,K.k)}
  kLectern(-9.6,-122.4,SY,'s',CORAL);{const x=9,z=-124.4;for(let i=0;i<4;i++)sofa(x-3+i*2.05,z-(i===1||i===2?.55:0),.95,'s',[CORAL,'#5b3a8c','#5b3a8c',BUTTER][i],SY);for(const q of[-2,2])kRound(x+q,z+.75,.36,.46,K.oak,SY),kGlass(x+q-.08,SY+.46,z+.75,0)}for(const x of[-13.4,13.6])for(const z of[-119])box(x-.45,SY,z-.3,x+.45,SY+.34,z+.25,K.k,{col:false});
  for(const[x,c]of[[-28,'#ff8a96'],[-16,'#9cc8ff'],[6,'#ffc9a0'],[18,'#ffd98a']])addLight(x,10,-122,hx(c),16,.8);
  addLight(-5,9,-124,[1,.92,.85],22,1.1);addLight(-5,6,-112,[1,.9,.8],16,.6);
  kTruss([sx0-2,SY+18.9,sz1+1],[sx1+2,SY+18.9,sz1+1],.6);for(const x of[sx0-1,-5,sx1+1])box(x-.03,SY+19.2,sz1+.97,x+.03,H-2.2,sz1+1.03,K.st,{col:false});for(let i=0;i<13;i++){const x=sx0+3+i*4.5;kHead(x,SY+18.6,sz1+1,[-5+(x+5)*.55,SY,-126],i%3===0?CORAL:i%3===1?'#fff0e0':'#b48cff')}
  // floor seats: two blocks either side of the centre aisle, rows of 1 m, the front-of-house desk behind them
  for(let r=0;r<24;r++){const z=-114+r*1.05,c=r%2?'#a83c56':'#93345a';if(z>-96&&z<-89.5){seatRow(-46,-8,z,0,'s',c);continue}seatRow(-46,-8,z,0,'s',c);seatRow(-2,36,z,0,'s',c)}
  {const fx0=4,fx1=14,fz0=-95.6,fz1=-89.8;box(fx0,0,fz0,fx1,.4,fz1,{side:K.k,top:MT.carpetDark},{walk:1});box(fx0,.34,fz0-.01,fx1,.38,fz0,MT.glow(SKY,1.7),{col:false});box(fx0+.5,.4,fz0+.5,fx1-.5,1.22,fz0+.62,K.slat);box(fx0+.4,1.22,fz0+.42,fx1-.4,1.3,fz0+1.36,K.oak,{b:1});for(const x of[fx0+.6,fx1-.6])box(x-.05,.4,fz0+1.2,x+.05,1.22,fz0+1.3,K.k,{col:false});
   for(let i=0;i<4;i++)kMonitor(fx0+1.6+i*2.2,1.3,fz0+.78,'s',[MT.dash,MT.scope,MT.code,MT.dash][i],.6);for(let i=0;i<3;i++){const x=fx0+1.7+i*2.6;box(x-.8,1.3,fz0+.92,x+.8,1.37,fz0+1.3,K.k,{col:false});for(let j=0;j<16;j++){box(x-.74+j*.096,1.37,fz0+.98+.18*hsh(i,j),x-.7+j*.096,1.39,fz0+1.04+.18*hsh(i,j),MT.gloss('#e9e3f2'),{col:false});if(j%2)box(x-.74+j*.096,1.37,fz0+.94,x-.71+j*.096,1.38,fz0+.96,MT.glow([MINT,BUTTER,CORAL][(i+j)%3],1.5),{col:false})}}
   kChair(fx0+3,fz0+2.4,'n',.4,'#2a2a34');kChair(fx0+7,fz0+2.4,'n',.4,'#2a2a34');kSuper('h',fz1,1,(fx0+fx1)/2,3.4,.06,.3,'SOUND & LIGHT',SKY);for(let i=0;i<3;i++)kFlight(fx1-1.2,fz0+2.6+i*1.1,1.2,.8,.7,.4);addLight(9,3,-92,[.6,.8,1],7,.8)}
  // side aisles at floor level (from the Ring North doors to the floor)
  floorQ(X0,-88,-50,Z1,.01,MT.aisle);floorQ(40,-88,X1,Z1,.01,MT.aisle);
  // the lower bowl: 20 rows rising from the floor to the Level 1 cross-aisle, aisles at three places
  const AIS=[[-26,-24],[-6,-4],[14,16]];
  {const rows=20,dz=.9,dy=L1/rows;for(let i=0;i<rows;i++){const z0=-88+i*dz,y=(i+1)*dy;box(-50,0,z0,40,y,z0+dz,{side:mt('white','#241b3a',.5,0,{r:.6}),top:MT.carpetDark},{walk:1});
    let a=-49.6;for(const[p,q]of AIS.concat([[39.6,40]])){if(p-a>1)seatRow(a,p-.2,z0+.55,y,'s',i%2?'#a83c56':'#93345a');a=q+.2}
    for(const[p,q]of AIS)box(p,y,z0,q,y+.012,z0+.06,MT.glow('#ffd166',1.2),{col:false})}
   railing(-50,-88,-50,-70,0,{y2:L1,m:CH,glass:GL});railing(40,-88,40,-70,0,{y2:L1,m:CH,glass:GL})}
  // the Level 1 cross-aisle deck, and the Level 2 deck above it
  sFloor(X0+.2,-70,X1-.2,Z1,L1,MT.carpetDark,[],.45,MT.plain('#1a1428'));railing(X0,-70,-50,-70,L1,{m:CH,glass:GL});railing(40,-70,X1,-70,L1,{m:CH,glass:GL});
  sFloor(X0+.2,-70,X1-.2,Z1,L2,MT.carpetDark,[],.45,MT.plain('#1a1428'));railing(X0,-70,-50,-70,L2,{m:CH,glass:GL});railing(40,-70,X1,-70,L2,{m:CH,glass:GL});
  for(const x of[-55,-30,-5,20,45])downl(x,L1-.45,-67,'#ffd9b0',7,.5);for(const x of[-55,-30,-5,20,45])downl(x,L2-.45,-67,'#ffd9b0',7,.5);
  // the upper tier: 16 rows hung over the back of the lower bowl, rising to the Level 2 deck; a glowing front parapet
  {const rows=16,dz=1,z0=-86,y0=L2-rows*.2125;for(let i=0;i<rows;i++){const zz=z0+i*dz,y=y0+(i+1)*.2125,yb=y0+i*.2125-.35;box(-50,yb,zz,40,y,zz+dz,{side:MT.plain('#1a1428'),top:MT.carpetDark},{walk:1,b:1});
    let a=-49.6;for(const[p,q]of AIS.concat([[39.6,40]])){if(p-a>1)seatRow(a,p-.2,zz+.6,y,'s',i%2?'#5f479c':'#523a88');a=q+.2}}
   const yf=y0+.2125;box(-50,yf,z0-.15,40,yf+1.05,z0,K.slat);box(-50.02,yf+1.05,z0-.2,40.02,yf+1.1,z0+.04,K.k,{col:false,b:1});box(-50,yf-.02,z0-.17,40,yf+.05,z0-.15,MT.glow(CORAL,2),{col:false,b:1});for(const x of[-37,-5,27])kSuper('h',z0-.152,-1,x,12,yf+.2,.72,'BE EXCELLENT TO EACH OTHER',PAL.paper);
   stairShell(-50,z0,40,-70,y0,L2,'z+',MT.plain('#1a1428'),.4);for(const x of[-50,40])railing(x,z0,x,-70,y0+.2,{y2:L2,m:CH,glass:GL});
   for(const x of[-40,-15,10,30])addLight(x,y0-1.2,-80,[1,.85,.7],10,.5);for(const x of[-42,-22,-2,18,36])addLight(x,18,-78,[1,.86,.74],16,.75)}
  for(const z of[-120,-104,-88,-76])for(const x of[X0+.25,X1-.25]){const s=x<0?1:-1;addLight(x+s*1.5,6,z,[1,.86,.74],12,.6)}
  for(const z of[-110,-100,-90])for(const x of[-30,-5,20])addLight(x,8,z,[1,.85,.72],16,.7);for(const x of[-40,-15,10,30])addLight(x,5,-78,[1,.84,.7],9,.45);
  for(const[x,z]of[[-55,-64.2],[45,-64.2]])kSign(x,3.9,z,1.6,.42,'n','EXIT',PAL.plum,MINT);
  mr(X0,Z0,X1,Z1,0,'Hall A','#3a2a5a');mr(X0,-70,X1,Z1,L1,'Hall A · L1','#3a2a5a');mr(X0,-86,X1,Z1,L2,'Hall A · balcony','#3a2a5a');
 }
 /* ---- backstage ---- */
 {const x0=-40,x1=30,z0=-150,z1=-136,y=SY;sFloor(x0,z0,x1,z1,y,K.pol,[[-12,-150,-8,-146]]);ceilQ(x0,z0,x1,z1,y+3.4,MT.ceil);
  W('h',z1,x0,x1,y,3.4,GR,-1);W('h',z0,x0,x1,0,y+3.4,GR,1);W('v',x0,z0,z1,0,y+3.4,GR,1);W('v',x1,z0,z1,0,y+3.4,GR,-1);
  stairs(-12,-150,-8,-146,0,y,'z+',MT.concrete,{nose:MT.plain('#ffd166'),sides:1});railing(-8,-150,-8,-146,0,{y2:y,m:MT.plain('#ffd166')});railing(-12,-150,-12,-146,y,{m:MT.plain('#ffd166')});
  bohWall('h',z1,-1,x0,x1,y,CORAL);bohWall('h',z0,1,x0,x1,y,CORAL);bohWall('v',x1,-1,z0,z1,y,CORAL);
  for(let i=0;i<6;i++)kFlight(-38+i*2.9+.5,-149.1,1.7,.85,.7+.35*(i%3),y,i%3===2?'#3a2f6a':0);kFlight(-36.6,-149.1,1.2,.8,.5,y+1.02);kFlight(-23.4,-138.2,1.4,.8,.9,y);
  // the green room corner: a rug, two sofas, a lamp somebody brought from home
  kPad(15.5,-146.2,5.6,2.6,y+.012,'#7a3c52','#e0a48a');sofa(12,-148.6,3,'s',CORAL,y);sofa(19,-148.6,3,'s','#5b3a8c',y);table(15.5,-145.6,2,.8,K.oak,.45,y);kMug(15.1,y+.45,-145.5,'#7cc4ff');kMug(15.9,y+.45,-145.8,'#ffd166');kPaper(16.2,y+.45,-145.5,4);kPlant(9.6,-149,1.3,y,'#efeaf4');kLamp(21.4,-149,y,1.5);
  // three mirrors with bulbs round them, a shelf, stools
  for(let i=0;i<3;i++){const x=22+i*2.6;kWall('h',z0+.2,1,x-1.05,x+1.05,y+.9,y+2.3,0,.05,K.oak);kOnWall('h',z0+.255,1,x,1.7,y+1.05,1.1,mt('white','#c8d4e0',.5,0,{r:.05,m:.9}));for(let k=0;k<6;k++){for(const[a,b]of[[x-.9+k*.36,y+2.22],[k<3?x-.95:x+.95,y+1.1+(k%3)*.45]])kLathe(a,b-.04,z0+.29,[[0,.012],[.02,.035],[.05,.04],[.08,.02],[.09,0]],MT.glow('#ffe8c8',1.8),7)}box(x-1,y+.76,-149.8,x+1,y+.8,-149.3,K.oak,{col:false,b:1});kStool(x,-148.8,.5,MT.fabric('#5b3a8c'),y);addLight(x,y+1.6,-149,[1,.9,.78],4,.5)}
  for(let i=0;i<2;i++){const x=-31+i*5;for(const q of[0,3])kTube([[x+q,y+.08,-139.7],[x+q,y+1.75,-139.7]],.02,K.st,6),box(x+q-.02,y+.04,-140,x+q+.02,y+.08,-139.4,K.st,{col:false});kTube([[x,y+1.75,-139.7],[x+3,y+1.75,-139.7]],.02,K.st,6);for(let k=0;k<13;k++){const c=['#ff5fb0','#2bd9ea','#2b1d57','#ffd166','#e8e0f2','#a83c56'][Math.floor(hsh(k,i)*6)],q=x+.2+k*.21,h=.85+.4*hsh(k,i+3);kSoft(q-.05,y+1.68-h,-139.92,q+.06,y+1.66,-139.48,.04,MT.fabric(c),{b:1})}}
  // catering: an oak table that has seen some things
  table(-3,-149,6,1.1,K.oak,.9,y);for(let k=0;k<5;k++){const x=-5.4+k*1.15;kLathe(x,y+.9,-149,[[0,.1],[.02,.2],[.09,.24],[.09,.2],[.03,.12]],MT.gloss(['#fbf7ff','#7cc4ff','#fbf7ff',BUTTER,'#fbf7ff'][k]),14);for(let j=0;j<6;j++)kLathe(x+Math.cos(j*1.05)*.11,y+.94,-149+Math.sin(j*1.05)*.11,[[0,.02],[.03,.045],[.06,.04],[.08,.01]],MT.gloss(['#7fb24a','#ffb84a','#c98a4a','#e8503a','#a0522d'][k]),7)}
  kSuper('h',-149.78,1,-3,4.4,y+1.9,.62,'NO BROWN M&Ms',PAL.plum);kSuper('h',-136.2,-1,-9.4,3.4,y+1.5,.7,'STAGE →',CORAL);kBins('h',-136.2,-1,2,y);kWhiteboard('h',-136.2,-1,8,3.4,y+.9,1.6,1);
  kDuct([x0+.3,y+3,-137.2],[x1-.3,y+3,-137.2],.2);kTray('h',x0+.3,x1-.3,-138.2,y+2.95);
  for(const x of[-30,-10,10,24])kLine(x-1.8,-143,x+1.8,-143,y+3.1,y+3.4,'#fbf6ff',9,.8);mr(x0,z0,x1,z1,y,'Backstage','#3a3a44')}
 /* ---- the west staff corridor, security, the stores ---- */
 {sFloor(-64,-150,-60,-64,0,VN);ceilQ(-64,-150,-60,-64,4,MT.ceil);W('v',-64,-150,-64,0,4,GR,1);for(let z=-144;z<-66;z+=10)kLine(-62,z-1.6,-62,z+1.6,3.6,4,'#fbf6ff',7,.6);
  kDuct([-63.45,3.45,-149.6],[-63.45,3.45,-64.4],.16);kDuct([-63.62,3.02,-149.6],[-63.62,3.02,-64.4],.05,MT.gloss('#d8455c'));kDuct([-63.62,2.86,-149.6],[-63.62,2.86,-64.4],.04,MT.gloss('#3a7ad0'));kTray('v',-149.6,-64.4,-60.55,3.3);bohWall('v',-64,1,-149.8,-64.2,0,LILAC);bohWall('v',-60,-1,-149.8,-64.2,0,LILAC);kRoute([[-62.9,-149.6],[-62.9,-64.4]],.06,.006,LILAC);kRoute([[-61.1,-149.6],[-61.1,-64.4]],.06,.006,LILAC);for(const z of[-132,-108,-94])kFlight(-60.75,z,.8,1.4,.8,0);
 W('v',-60,-150,-64,0,4,GR,-1);kSuper('h',-64.2,-1,-62,2.2,2.6,.4,'BACK TO THE CON',PAL.plum);mr(-64,-150,-60,-64,0,'','#3a3a44');
  // security: the CCTV wall, a desk, lockers, a radio charging rack, the coffee
  sFloor(-110,-100,-64,-64,0,MT.carpetGrey);ceilQ(-110,-100,-64,-64,4,MT.ceil);W('v',-110,-100,-64,0,4,GD,1);W('h',-100,-110,-64,0,4,GD,1);W('h',-64,-110,-64,0,4,GD,-1);W('v',-64,-100,-64,0,4,GD,-1);
  // the camera wall: eighteen screens in one dark frame, a curved desk in front of it, somebody's cold tea
  kWall('h',-99.8,1,-101.4,-85.9,.8,3.6,0,.1,K.k);for(let r=0;r<3;r++)for(let c=0;c<6;c++)kOnWall('h',-99.7,1,-100+c*2.52,2.44,.9+r*.89,.84,[MT.dash,MT.scope,MT.code,mt('cctv'+((r*6+c)%4),0,1,1,{k:1.1})][(r+c)%2?3:(r*c)%3]);
  box(-104,.74,-95.6,-84,.8,-94.4,K.oak,{b:1});for(const x of[-103.8,-97,-91,-84.2])box(x-.04,0,-95.5,x+.04,.74,-94.5,K.k,{col:false});box(-103.8,.2,-95.5,-84.2,.74,-95.44,K.slat,{col:false});for(let i=0;i<4;i++){kChair(-101+i*4.5,-93.6,'n',0,['#3a3a4a','#5b3a8c'][i%2]);kKeyboard(-101+i*4.5,.8,-94.8,'x');for(const q of[-.6,.6])kMonitor(-101+i*4.5+q,.8,-95.2,'s',[MT.dash,MT.scope,MT.code][(i+(q>0?1:0))%3],.5)}kMug(-98.7,.8,-94.7,'#ffd166');kMug(-90.2,.8,-94.8,'#ff5d73');
  kLockers('v',-109.8,1,-84,-76,0);bohWall('v',-110,1,-99.8,-84.2,0,'#6b62a8');bohWall('v',-64,-1,-99.8,-64.2,0,'#6b62a8');bohWall('h',-64,-1,-109.8,-64.2,0,'#6b62a8');
  box(-71,0,-99.6,-67,1,-98.6,K.slat);box(-71.05,1,-99.65,-66.95,1.05,-98.55,K.oak,{col:false,b:1});for(let i=0;i<9;i++){const x=-70.7+i*.42;box(x-.09,1.05,-99.3,x+.09,1.12,-98.95,K.k,{col:false});box(x-.045,1.1,-99.2,x+.045,1.34,-99.08,K.k,{col:false});kTube([[x-.03,1.34,-99.14],[x-.03,1.5,-99.14]],.01,K.k,4);box(x+.02,1.115,-99,x+.05,1.13,-98.97,MT.glow(i%4===2?CORAL:MINT,2),{col:false})}kSuper('h',-99.8,1,-69,3.4,1.75,.42,'TAKE A RADIO',PAL.paper);
  // the plan of the whole building on one big table, with a pin for everything that has gone wrong today
  {const x=-86,z=-82;kPad(x,z,4.4,3.4,.012,'#2a3a6a','#7c9ae0');box(x-2.6,0,z-1.6,x+2.6,.78,z+1.6,K.slat);box(x-2.7,.78,z-1.7,x+2.7,.84,z+1.7,K.oak,{col:false,b:1});box(x-2.5,.84,z-1.5,x+2.5,.85,z+1.5,MT.fabric('#24345e'),{col:false});const S=.0135,M=(a,b,c,d,h,m)=>box(x+(a+30)*S,.85,z+(b+45)*S,x+(c+30)*S,.85+h,z+(d+45)*S,m,{col:false,b:1}),w=mt('white','#fbf6ee',.5,0,{r:.5}),gl=mt('white','#a8d4f0',.5,0,{r:.2});M(-60,-136,50,-64,.2,w);M(62,-150,110,-64,.13,w);M(110,-150,134,-64,.08,w);M(134,-150,150,-64,.11,w);M(-110,-150,-64,-64,.08,w);M(-110,-60,-64,60,.24,gl);M(56,-54,134,20,.18,w);M(-64,34,-10,60,.16,gl);M(-10,34,50,60,.13,w);M(-64,-60,-50,34,.13,w);M(40,-60,56,34,.13,w);M(-50,-64,40,-50,.13,w);M(-50,20,40,34,.13,w);M(-50,-50,40,20,.02,mt('grass','#c8e88a',.5,0,{r:1}));
   for(let i=0;i<14;i++){const px=x+(-105+235*hsh(i,3)+30)*S,pz=z+(-140+195*hsh(i,4)+45)*S;kTube([[px,.86,pz],[px,1.16,pz]],.004,K.st,3);kLathe(px,1.15,pz,[[0,.004],[.018,.022],[.036,.004]],MT.gloss([CORAL,CORAL,BUTTER,MINT][i%4]),8)}for(const[a,b]of[[x-1.9,z+2.3],[x+.4,z+2.4],[x+1.9,z-2.3]])kStool(a,b,.66,MT.fabric('#5a6ac8'));addLight(x,3,z,[1,.94,.88],8,.8,1)}
  // the shelf of things that were taken off people at the door
  kRacking('v',-109.2,-91.5,8,0,2,77);kSuper('v',-109.8,1,-91.5,8,2.85,.7,'CONFISCATED (NICELY)',PAL.plum);
  // the calm room: glass, a lamp, a beanbag; nobody has ever needed handcuffs, plenty have needed a sit-down
  {const x0=-109.8,x1=-101.4,z0=-73.4,z1=-64.2,gl=MT.glass;kPad(-105.6,-68.8,3.6,3.8,.012,'#3f8f78','#a8e8c8');for(const q of[z0]){box(x0,.1,q-.02,x1,2.9,q+.02,gl,{col:false});box(x0,0,q-.05,x1,.1,q+.05,K.k,{col:false});box(x0,2.9,q-.05,x1,3,q+.05,K.k,{col:false});for(let x=x0;x<=x1;x+=2.1)box(x-.025,.1,q-.03,x+.025,2.9,q+.03,K.k,{col:false});colBox(x0,q-.05,x1,q+.05,0,3)}for(const[a,b]of[[z0,-70.4],[-68.6,z1]]){box(x1-.02,.1,a,x1+.02,2.9,b,gl,{col:false});box(x1-.05,0,a,x1+.05,.1,b,K.k,{col:false});colBox(x1-.05,a,x1+.05,b,0,3);for(const z of[a,b])box(x1-.03,.1,z-.025,x1+.03,2.9,z+.025,K.k,{col:false})}box(x1-.05,2.9,z0,x1+.05,3,z1,K.k,{col:false});kBean(-107,-70.6,'#ffd166',0,1.1,1);kBean(-104,-66.8,'#ff8fc8',0,1.05,2);kRound(-106,-67.6,.45,.38,K.oak,0);kMug(-106,.38,-67.5,SKY);kPlant(-109,-65,1.7,0,'#efeaf4');kLamp(-108.8,-72.6,0,1.6);kSuper('h',-64.2,-1,-105.6,6.4,2.95,.55,'HAVE A SIT DOWN',PAL.plum)}
  kSuper('h',-99.8,1,-94,15,3.62,.34,'WE CAN SEE YOU. YOU LOOK GREAT.',PAL.plum);kDress('h',-64,-1,-100,-76,0,{m:MT.fabric('#5a6ac8'),y1:2.6,led:SKY,min:2});kDress('v',-64,-1,-99,-65,0,{m:MT.fabric('#5a6ac8'),y1:2.6,led:SKY,min:2});for(let r=0;r<3;r++)for(let i=0;i<5;i++)kChair(-74.6+i*1.3,-74.6+r*1.6,'s',0,['#5a6ac8','#e8784a','#3f8f78'][r]);kWhiteboard('h',-64.26,-1,-71.8,4.4,.9,1.8,2);
  kTeaPoint(-79.5,-65,'h',0);kMug(-80,.88,-65,'#ff5d73');kWhiteboard('h',-64.26,-1,-86,4,.9,1.7,1);sofa(-92,-65.4,3,'n','#5b4a8c');table(-92,-67.2,1.4,.7,K.oak,.42);kPlant(-95,-65.2,1.4,0,'#efeaf4');kPlant(-65.2,-98.6,1.4,0,'#efeaf4');kPad(-92,-67.4,3,1.6,.012,'#3f3a6a','#8a80c4');kFins(-109.6,-99.6,-64.4,-64.4,4,{gap:2.4,h:.24,m:mt('white','#cfc9de',.5,0,{r:.7})});
  for(const z of[-93,-81,-69.5])for(const x of[-101,-86,-71])kLine(x-2,z,x+2,z,3.45,4,'#f6f4ff',15,.95);addLight(-92,2.4,-96,[.66,.82,1],9,.8);kSuper('v',-63.8,1,-82,2.6,2.52,.5,'SECURITY',PAL.plum);mr(-110,-100,-64,-64,0,'Security','#2a2a3a');
  sFloor(-110,-150,-64,-100,0,K.pol);ceilQ(-110,-150,-64,-100,4,MT.ceil);W('v',-110,-150,-100,0,4,GR,1);W('v',-64,-150,-100,0,4,GR,-1);
  for(let r=0;r<4;r++){const z=-144+r*10;for(const x0 of[-106,-90])kRacking('h',x0+6,z+.6,12,0,2,r*7+x0)}
  bohWall('v',-110,1,-149.8,-100.2,0,BUTTER);bohWall('v',-64,-1,-149.8,-100.2,0,BUTTER);bohWall('h',-100,-1,-109.8,-64.2,0,BUTTER);for(const x of[-91.8,-76.4])kRoute([[x,-149.4],[x,-100.6]],.08,.006,BUTTER);kPallet(-72,-104,0,1,3);kPallet(-69.6,-104.4,0,.6,8);kTray('v',-149.6,-100.4,-87,3.6);
  // lost and found: a table of things nobody will admit to
  table(-104,-102,4,1,K.oak,.76);for(let i=0;i<9;i++){const x=-105.7+i*.43,h=hsh(i,3);if(h<.35)kMug(x,.76,-102.1,[CORAL,SKY,MINT][i%3]);else if(h<.65)kSoft(x-.14,.76,-102.25,x+.14,.9,-101.9,.05,MT.fabric([CORAL,'#2a4a7a',BUTTER][i%3]),{});else kBox(x,.76,-102.05,.26,.12,.2,MT.gloss(['#1d1b24','#fbf7ff'][i%2]),{col:false})}
  kSuper('h',-100.2,-1,-101,7,2.2,.7,'LOST & FOUND',PAL.plum);kSuper('h',-100.2,-1,-80,7,2.2,.7,'CON STORES',PAL.plum);for(const z of[-141,-125,-107])for(const x of[-101,-84,-70])kLine(x-1.6,z,x+1.6,z,3.5,4,'#fbf6ff',14,.85,1);mr(-110,-150,-64,-100,0,'Stores','#3a3a44')}
 /* ---- the east staff corridor and the MDF ---- */
 {sFloor(50,-150,56,-64,0,VN);ceilQ(50,-150,56,-64,4,MT.ceil);W('v',56,-150,-64,0,4,GR,-1);W('v',50,-150,-64,0,4,GR,1);for(let z=-144;z<-66;z+=10)kLine(53,z-1.6,53,z+1.6,3.6,4,'#fbf6ff',7,.6);bohWall('v',56,-1,-149.8,-64.2,0,SKY);bohWall('v',50,1,-149.8,-64.2,0,SKY);kDuct([50.55,3.45,-149.6],[50.55,3.45,-64.4],.18);kDuct([50.4,3,-149.6],[50.4,3,-64.4],.05,MT.gloss('#d8455c'));kTray('v',-149.6,-64.4,55.4,3.3);for(const z of[-140,-118,-76])kFlight(50.75,z,.8,1.5,.9,0);kLockers('v',50.2,1,-112,-104,0);mr(50,-150,56,-64,0,'','#3a3a44');
  sFloor(56,-100,62,-86,0,MT.tileDark);ceilQ(56,-100,62,-86,3,MT.ceil);W('h',-100,56,62,0,3,GD,1);W('h',-86,56,62,0,3,GD,-1);W('v',62,-100,-86,0,3,GD,-1);
  for(let i=0;i<4;i++)rack(61.4,-98.6+i*1.3,'w');for(let i=0;i<3;i++)rack(57.6+i*1.2,-87,'s');kTray('v',-99.7,-86.3,58,2.5,.6);kTray('v',-99.7,-86.3,60.6,2.5,.6);for(let i=0;i<14;i++)kTube([[60.9-.1*(i%3),2.5,-98.4+i*.36],[61.05,2.2,-98.5+i*.36]],.014,MT.gloss(['#3a7ad0','#ff8a3a','#7df0b8'][i%3]),3);
  box(58.6,1.3,-99.5,59.6,1.6,-99.1,MT.plain('#0d1830'),{col:false});box(58.8,1.6,-99.4,59.4,1.62,-99.2,MT.glow('#5ab4ff',2.2),{col:false});
  kSuper('v',55.8,-1,-93,3,2.5,.42,'NETWORK CORE',PAL.plum);addLight(59,2.4,-93,[.6,1,.8],7,.9);mr(56,-100,62,-86,0,'MDF','#2a3a3a')}
 /* ---- the service corridor ---- */
 {sFloor(-110,-158,176,-150,0,K.pol);ceilQ(-110,-158,176,-150,4,MT.ceil);W('h',-158,-110,176,0,4,GR,1);W('v',-110,-158,-150,0,4,GR,1);W('v',176,-158,-150,0,4,GR,-1);
  // its south wall: the backs of the stores, backstage, hall B, the break room (doors registered above)
  W('h',-150,-110,-64,0,4,GR,-1);W('h',-150,-60,-40,0,4,GR,-1);W('h',-150,30,50,0,4,GR,-1);W('h',-150,56,134,0,4,GR,-1);
  for(let x=-104;x<176;x+=12)kLine(x-2,-154,x+2,-154,3.5,4,'#fbf6ff',8,.55);
  // ducts, a sprinkler main and a loom of cable run the whole length; a forklift lane is painted down the middle
  kDuct([-109.6,3.35,-157.2],[175.6,3.35,-157.2],.34);kDuct([-109.6,2.75,-157.7],[175.6,2.75,-157.7],.07,MT.gloss('#d8455c'));kDuct([-109.6,2.55,-157.72],[175.6,2.55,-157.72],.05,MT.gloss('#3a7ad0'));kTray('h',-109.6,175.6,-151,3.4,.5);bohWall('h',-158,1,-109.8,175.8,0,'#ffb27a');bohWall('h',-150,-1,-109.8,133.8,0,'#ffb27a');
  for(const z of[-155.6,-152.4])kRoute([[-109,z],[175,z]],.1,.006,BUTTER);for(let x=-100;x<170;x+=24)kSuper2(x,-154,.008,3,1.1,'→',BUTTER);
  for(let x=-90;x<170;x+=23){const k=hsh(x,1);if(k<.45){kPallet(x+.6,-157.2,0,.8,x);kFlight(x+2.4,-157.3,1.3,.8,.8,0)}else if(k<.75){kFlight(x+.6,-157.3,1.5,.85,.6,0);kFlight(x+.6,-157.3,1.4,.8,.5,.72);kFlight(x+2.6,-157.3,1.1,.8,1,0,'#3a2f6a')}else{for(let i=0;i<3;i++){box(x+i*.72,.08,-157.8,x+.64+i*.72,1.05,-157,MT.gloss(['#3f8f78','#2a4a8a','#4a4856'][i]));box(x-.02+i*.72,1.05,-157.82,x+.66+i*.72,1.12,-156.96,MT.gloss(['#2f6f5c','#1d3668','#34323e'][i]),{col:false,b:1})}}}
  kSuper('h',-157.8,1,150,8,1.45,.95,'LOADING DOCK →',PAL.plum);kSuper('h',-157.8,1,-80,8,1.45,.95,'← SECURITY',PAL.plum);kSuper('h',-157.8,1,-24,7,1.45,.95,'STAGE',PAL.plum);kSuper('h',-157.8,1,70,7,1.45,.95,'HALL B',PAL.plum);mr(-110,-158,176,-150,0,'Service corridor','#3a3a44')}
 /* ================= NORTH-EAST CONCOURSE + HALL B ================= */
 {sFloor(56,-62,168,-54,0,K.tc);sFloor(56,-64,168,-62,0,MT.carpetCon);floorQ(56,-62.03,168,-61.97,.004,K.st);W('h',-64,56,168,0,L1,MT.wallCon,1);W('h',-64,56,110,L1,L2-L1,MT.wallCon,1);W('h',-64,110,168,L1,L2-L1,MT.wallCon,1);
  W('h',-54,56,134,0,L2,MT.wallCon,-1);W('h',-54,134,158,0,L2,MT.wallCon,-1);W('v',168,-64,-54,0,L2,MT.wallCon,-1);
  sFloor(56,-64,110,-54,L2,MT.carpetGallery,[],.45,MT.acou);ceilQ(110,-64,168,-54,L2-.45,MT.acou);sCeil(56,-64,110,-54,16.1,MT.acou);
  W('h',-64,56,110,L2,16.5-L2,MT.wallCon,1);W('h',-54,56,110,L2,1,MT.wallCon,-1);W('h',-54,56,110,L2+1,16.5-L2-1,GL,-1);W('v',110,-64,-54,L2,16.5-L2,MT.wallCon,-1);
  for(let x=62;x<168;x+=12){const R=1.2+.5*hsh(x,1);kHalo(x,8.2+hsh(x,2),-59,R,{w:.1,h:.16,col:'#fff0e4',k:1.8,in:1,top:L2-.45,n:22});kHalo(x+.3,9.1+hsh(x,2),-58.8,R*.6,{w:.08,h:.13,col:SKY,k:1.8,in:1,top:L2-.45,n:16});addLight(x,L2-2.6,-59,[1,.94,.94],12,.8);if(x<160)kRaft(x+4,-61.2,x+8,-56.2,9.9,['#3f66b0','#a9c4ee','#24345e'][(x/12|0)%3])}for(let x=60;x<110;x+=10)kLine(x-1.8,-59,x+1.8,-59,15.1,16.1,'#f6f2ff',10,.6);kFins(56.6,-63.4,109.4,-54.6,16.1,{gap:1.6,h:.5,m:mt('white','#e2dcea',.5,0,{r:.7}),wave:.33});
  kDress('h',-64,1,56.2,167.8,0,{m:MT.fabric('#5a7fc0'),y1:3,d:.06,led:SKY,foot:SKY});kDress('h',-54,-1,56.2,157.8,0,{m:K.oak,y1:3,led:BUTTER,foot:BUTTER});kDress('v',168,-1,-63.8,-54.2,0,{m:K.slat,y1:3,led:SKY});kDress('h',-64,1,56.2,109.8,L2,{m:K.oak,y1:2.9,led:SKY});
  {const N=(x,w,y,h,t,c)=>kSuper('h',-63.8,1,x,w,y,h,t,c),Q=(x,w,y,h,t,c)=>kSuper('h',-54.2,-1,x,w,y,h,t,c);N(75,5.4,3.95,1.2,'HALL B',SKY);N(97,5.4,3.95,1.2,'HALL B',SKY);N(86,13,5.6,2.4,'HALL B',SKY);N(122,4,2.75,.42,'STAFF & KITCHEN',PAL.paper);N(150,15,4,1.7,'VILLAGES →',MINT);N(150,12,6.4,.9,'two floors of people showing you things',PAL.paper);Q(97,8.5,5.2,2,'EXPO',BUTTER);Q(120,14,4,1.9,'EXPO',BUTTER);N(71,3.6,L2+3.1,.8,'CON OPS',BUTTER);N(86,3.4,L2+3.1,.8,'PRESS',PAL.paper);N(101,4.4,L2+3.1,.8,'SPEAKERS',PAL.paper)}
  for(const[x,i]of[[60,5],[112,1],[133,4],[146,3]])kLightbox('h',-63.74,1,x,.95,.95,1.42,MT.poster(i));for(const x of[66,108,140])kSeatBench(x,-55.1,2.8,'x',0,{led:BUTTER});for(const x of[60,130,165])kPlant(x,-62.4,1.4,0,'#efeaf4');for(const x of[118,152])kPotTree(x,-56.6,0,.7,.6,4,1.2);kBins('h',-54.2,-1,71,0);kTotem(84,-58,'w',0,MT.mapBoard,SKY,MT.slides);kVend('h',-63.8,1,137,0,0);kVend('h',-63.8,1,138.1,0,1);
  mr(56,-64,168,-54,0,'NE concourse','#5a2a4a');mr(56,-64,110,-54,L2,'','#3a2a4a')}
 {const X0=62,X1=110,Z0=-111,Z1=-64,H=L2-.45;sFloor(X0,Z0,X1,Z1,0,MT.carpetGrey);ceilQ(X0,Z0,X1,Z1,H,MT.acou);
  W('h',Z1,X0,X1,0,H,MT.wallPale,-1);W('h',Z0,X0,X1,0,H,AC,1);W('v',X0,Z0+.2,Z1-.2,0,H,AC,1);W('v',X1,Z0+.2,Z1-.2,0,H,AC,-1);
  // a pale oak stage in front of a white wall of folded felt; the room is meant to be bright
  box(X0+4,0,Z0+.2,X1-4,.8,-103,{side:K.slat,top:K.oak},{walk:1});box(X0+4,.7,-103,X1-4,.76,-102.98,MT.glow(SKY,1.9),{col:false});stairs(84,-103,88,-101.6,0,.8,'z-',MT.woodDark,{sides:1});
  kLED('h',Z0+.2,1,86,14.4,2.2,7.2,MT.slides,14,.6);for(const s of[-1,1])for(let i=0;i<4;i++){const x=86+s*(9.2+i*2.6);kWall('h',Z0+.2,1,x-1.2,x+1.2,.9,8.8-i*.9,0,.12+.1*(i%2),MT.fabric(['#5a86d0','#8fb0e6','#3f66b0','#a9c4ee'][i]))}
  kLectern(80.4,-105.6,.8,'s',SKY);{const x=92;kPad(x,-106.4,3.2,1.7,.808,'#24345e','#8fb0e6');for(const q of[-1.5,0,1.5])sofa(x+q,-106.8+(q?0:-.4),.95,'s',q?'#5a86d0':CORAL,.8);kRound(x-.75,-105.8,.3,.46,K.oak,.8);kRound(x+.75,-105.8,.3,.46,K.oak,.8);kPlant(x+3.8,-107.6,1.5,.8,'#efeaf4')}
  for(const x of[X0+2.2,X1-2.2])kArray(x,7.8,-102.4,6,1);for(const[at,sg]of[[X0,1],[X1,-1]]){kDress('v',at,sg,-102.6,Z1-.4,0,{m:K.oak,y1:1.15,led:SKY});kFelt('v',at+sg*.2,sg,-102.6,-94.4,1.4,5.4,['#5a86d0','#8fb0e6','#3f66b0','#a9c4ee','#24345e'],1.35);kFelt('v',at+sg*.2,sg,-85.6,Z1-.4,1.4,5.4,['#5a86d0','#8fb0e6','#3f66b0','#a9c4ee','#24345e'],1.35);kFelt('v',at+sg*.2,sg,-102.6,Z1-.4,5.5,9.4,['#24345e','#3f66b0','#2f4a86'],2.7)}
  kDress('h',Z1,-1,X0+.4,X1-.4,0,{m:K.oak,y1:3.1,led:SKY});kSuper('h',Z1-.2,-1,86,14,4,2.6,'QUESTIONS, NOT SPEECHES',SKY);for(let i=0;i<5;i++)for(let j=0;j<3;j++)kRaft(65+i*9.2,-97+j*10.6,71+i*9.2,-91+j*10.6,8.9,['#8fb0e6','#5a86d0','#c9d9f4'][(i+j)%3],(i+j)%2?'#fff6ee':0);
  for(let r=0;r<16;r++){const z=-98+r*1.55;seatRow(64,83,z,0,'s',r%2?'#3f66b0':'#4a74c2');seatRow(89,108,z,0,'s',r%2?'#3f66b0':'#4a74c2')}
  for(const z of[-104,-92,-80,-70])for(const x of[74,98])kLine(x-4,z,x+4,z,9.5,H,'#fbf8ff',20,1.1);addLight(86,6,-104,[1,.95,.9],14,1);
  for(const[x,f]of[[X0+.2,1],[X1-.2,-1]])kLED('v',x,f,-90,7,1.6,3.5,MT.slides);mr(X0,Z0,X1,Z1,0,'Hall B','#2a3a5a');
  // Hall B backstage: AV store, flight cases, a green room
  sFloor(62,-150,110,-111,0,K.pol);ceilQ(62,-150,110,-111,4.4,MT.ceil);W('v',62,-150,-111,0,4.4,GR,1);W('v',110,-150,-111,0,4.4,GR,-1);W('h',-111,62,110,.8,3.6,GR,-1);box(62,0,-111.2,110,.8,-111,GR);
  stairs(84.5,-112.6,87.5,-111.2,0,.8,'z+',MT.concrete,{sides:1});
  bohWall('v',62,1,-149.8,-111.2,0,SKY);bohWall('v',110,-1,-149.8,-111.2,0,SKY);bohWall('h',-111,-1,62.2,109.8,0,SKY);for(let i=0;i<8;i++)kFlight(65+i*2.4,-149.1,1.7,.85,.65+.3*(i%3),0,i%4===3?'#24345e':0);for(let i=0;i<3;i++)kFlight(66+i*3.1,-149.1,1.3,.8,.5,.95);
  kPad(100,-137,4.6,4,.012,'#24345e','#8fb0e6');sofa(100,-140,3,'s','#5a86d0');sofa(100,-134,3,'n',CORAL);table(100,-137,1.6,.8,K.oak,.45);kPaper(99.7,.45,-137,5);kMug(100.4,.45,-136.9,'#ffd166');kPlant(104.4,-140.4,1.5,0,'#efeaf4');kPlant(95.6,-133.6,1.4,0,'#efeaf4');kWhiteboard('v',109.8,-1,-126,3.4,.9,1.7,2);kLockers('v',62.2,1,-138,-130,0);kTray('h',62.3,109.7,-124.4,3.6);kDuct([62.3,3.9,-118],[109.7,3.9,-118],.26);
  for(let i=0;i<3;i++){const x=78+i*2.2;kTube([[x,.05,-113.2],[x,2.4,-113.2]],.03,K.st,6);kTruss([x-1,2.5,-113.2],[x+1,2.5,-113.2],.24)}
  for(let i=0;i<4;i++)rack(70+i*1.4,-124,'s');for(const x of[72,98])kLine(x-2.4,-130,x+2.4,-130,3.7,4.4,'#fbf6ff',18,1.1);mr(62,-150,110,-111,0,'Hall B backstage','#3a3a44')}
 // Level 2 above Hall B: Con Ops, the press room, the speaker lounge
 {const y=L2,ch=y+3.6;sFloor(62,-111,110,-64,y,MT.carpetGrey);kDress('v',62,1,-110.6,-64.4,y,{m:K.oak,y1:2.7,led:BUTTER});kDress('v',80,-1,-110.6,-64.4,y,{m:MT.fabric('#e0a85a'),y1:2.7,d:.06});kDress('v',110,-1,-110.6,-64.4,y,{m:K.oak,y1:2.7,led:'#ffd9a8'});kDress('v',92,1,-110.6,-64.4,y,{m:MT.fabric('#a8566a'),y1:2.7,d:.06});kDress('v',80,1,-110.6,-64.4,y,{m:K.slat,y1:2.7});kDress('v',92,-1,-110.6,-64.4,y,{m:MT.fabric('#8a86a8'),y1:2.7,d:.06});for(const[x0,x1,m]of[[62,80,MT.carpetGrey],[80,92,MT.carpetGrey],[92,110,MT.carpetHotel]])ceilQ(x0,-111,x1,-64,ch,MT.ceil);
  W('h',-111,62,110,y,ch-y,MT.wallPale,1);W('v',62,-111,-64,y,ch-y,MT.wallPale,1);W('v',110,-111,-64,y,ch-y,MT.wallPale,-1);W('v',80,-111,-64,y,ch-y,MT.wallPale,-1);W('v',92,-111,-64,y,ch-y,MT.wallPale,-1);
  // con ops: whiteboards, radios, a big desk, badge boxes
  kOnWall('h',-110.8,1,71,10,y+.9,2,mt(signTex('KEYNOTE 4PM · AV · BADGES · RADIOS · DO NOT PANIC','#1b1026','#f6eefc',512,128),0,1,1,{k:1}));
  table(71,-90,6,2,K.oak,.76,y);kSuper('v',79.8,-1,-80,9,y+2.75,.6,'NOBODY PANIC',PAL.plum);kWhiteboard('v',62.26,1,-78,4,y+.9,1.7,1);kWhiteboard('v',62.26,1,-72.6,4,y+.9,1.7,0);kLockers('v',79.74,-1,-74,-68,y);for(let i=0;i<6;i++)box(68.6+i*.9,y+.76,-90.6,69.2+i*.9,y+1.05,-90,MT.plain('#2a2a30'),{col:false});for(let i=0;i<4;i++)box(63,y,-104+i*3,65,y+.6,-102.2+i*3,MT.plain('#c9a46a'));
  for(const z of[-100,-84,-72])kLine(68,z,74,z,y+3,ch,'#fff8ee',14,1);mr(62,-111,80,-64,y,'Con Ops','#5a4a1a');
  // press room: a step-and-repeat wall, rows of chairs, a lectern
  kOnWall('h',-110.8,1,86,10,y,3.4,MT.pressWall,1,1);kLectern(86,-103.5,y,'s',CORAL);for(let r=0;r<5;r++)for(let i=0;i<4;i++)kStool(82.2+i*2,-98+r*2.2,.46,MT.fabric(['#8a86a8',CORAL,'#5b3a8c'][(r+i)%3]),y);
  for(const z of[-104,-93,-82,-70])kLine(83.4,z,88.6,z,y+3,ch,'#fbf6ff',13,1);mr(80,-111,92,-64,y,'Press','#4a4a5a');
  // speaker lounge: sofas, a snack table, biscuits
  sofa(101,-96,3,'s','#a8566a',y);sofa(101,-90,3,'n','#d9a05a',y);table(101,-93,1.6,1,MT.woodDark,.45,y);table(101,-104,4,1,K.oak,.76,y);kPlant(94,-109.6,1.6,y,'#efeaf4');kPlant(108.6,-86,1.6,y,'#efeaf4');kLamp(97.4,-97,y,1.55);box(99.5,y+.76,-104.3,102.5,y+.9,-103.7,MT.bread,{col:false});
  kPad(101,-93,5.4,6.4,y+.012,'#2f8f8a','#8adcd0');kPad(101,-76,5.2,5.2,y+.012,'#a8456a','#ffb0c8');for(const z of[-102,-88,-72])kLine(98,z,104,z,y+3,ch,'#fff4e6',13,1);mr(92,-111,110,-64,y,'Speakers','#5a3a2a')}
 /* ---- the con kitchen, the staff break room ---- */
 {sFloor(110,-111,134,-64,0,MT.tile);ceilQ(110,-111,134,-64,4.4,MT.ceil);W('v',110,-111,-64,0,4.4,MT.tile,1);W('v',134,-111,-64,0,4.4,MT.tile,-1);W('h',-111,110,134,0,4.4,MT.tile,1);
  // three islands under hoods: ranges, pans, pass-through shelves with the heat lamps on; cold rooms along the far wall
  const SS=mt('metal','#e6e9f0',.5,0,{r:.28,m:.75});for(const z of[-100,-90,-80]){box(114,.12,z-.6,130,.88,z+.6,SS);box(113.95,.88,z-.65,130.05,.94,z+.65,MT.chrome,{col:false,b:1});box(114.2,.02,z-.52,129.8,.12,z+.52,K.k,{col:false});for(let i=0;i<8;i++){box(114.3+i*1.98,.2,z+.6,115.9+i*1.98,.82,z+.615,MT.chrome,{col:false});box(114.5+i*1.98,.74,z+.615,115.7+i*1.98,.76,z+.65,K.k,{col:false})}
   for(let i=0;i<6;i++){const x=115.2+i*1.1,q=z+(i%2?.28:-.28);kRing(x,.955,q,.15,.012,K.k,12,3);const h=hsh(i,z);if(h<.6){const r=.14+.06*h;kLathe(x,.97,q,[[0,r*.95],[.02,r],[.12+.12*h,r],[.12+.12*h,r-.012],[.1,r-.016]],MT.chrome,14);kTube([[x+r,1.05,q],[x+r+.24,1.08,q]],.012,K.k,4)}}
   for(let i=0;i<9;i++)kBox(123+i*.7,.94,z+(i%2?.2:-.25),.5,.08+.08*hsh(i,z),.34,MT.gloss(['#fbf7ff','#7fb24a','#e8503a','#ffd166','#c9a46a'][i%5]),{col:false});for(const q of[-.3,.3])box(122.4,1.42,z+q*.5-.16,129.6,1.45,z+q*.5+.16,SS,{col:false,b:1});for(const x of[122.5,126,129.5])box(x-.02,.94,z-.02,x+.02,1.42,z+.02,SS,{col:false});for(let i=0;i<12;i++)kLathe(122.8+i*.56,1.45,z,[[0,.05],[.01,.13],[.012,.13],[.1,.13]],MT.gloss('#fbf7ff'),12);
   box(114,2.2,z-.9,121.6,2.7,z+.9,SS,{col:false,b:1});box(114.8,2.7,z-.5,120.8,4.4,z+.5,SS,{col:false});box(114.2,2.18,z-.7,121.4,2.2,z+.7,MT.glow('#fff4e4',1.2),{col:false,b:1});for(let i=0;i<4;i++){kTube([[123.4+i*1.8,3,z],[123.4+i*1.8,1.95,z]],.008,K.k,3);kLathe(123.4+i*1.8,1.8,z,[[0,.12],[.1,.08],[.16,.02]],MT.gloss('#d8455c'),12);kDisc(123.4+i*1.8,1.802,z,.11,MT.glow('#ffb070',2),12,1)}}
  box(110.2,.1,-110,111.1,.88,-66,SS);box(110.2,.88,-110,111.15,.93,-66,MT.chrome,{col:false,b:1});for(let i=0;i<10;i++){const z=-108+i*4.4;box(110.2,1.5,z-1.9,110.6,1.53,z+1.9,SS,{col:false,b:1});for(let k=0;k<6;k++){const h=hsh(i,k);if(h<.8)kLathe(110.42,1.53,z-1.5+k*.6,[[0,.1],[.2+.16*h,.1],[.2+.16*h,.085]],h<.4?MT.chrome:MT.gloss(['#fbf7ff','#d8455c','#3f8f78'][k%3]),10)}}
  for(let i=0;i<4;i++){const z=-106+i*2.7;kWall('v',133.8,-1,z-1.25,z+1.25,0,2.5,0,.12,SS,1);kWall('v',133.8,-1,z-1.12,z+1.12,.1,2.4,.12,.15,MT.chrome);kWall('v',133.8,-1,z+.85,z+.92,.9,1.6,.15,.22,K.k)}kSuper('v',133.8,-1,-101,9,2.75,.8,'COLD. SHUT THE DOOR.',PAL.plum);
  for(const x of[114,120,126])kLine(x,-104,x,-70,3.7,4.4,'#fbf8ff',13,.85,1);mr(110,-111,134,-64,0,'Con kitchen','#3a3a44');
  sFloor(110,-150,134,-111,0,mt('vinyl',0,.5,0,{r:.5}));ceilQ(110,-150,134,-111,4,MT.ceil);W('v',110,-150,-111,0,4,MT.wallPale,1);W('v',134,-150,-111,0,4,MT.wallPale,-1);W('h',-111,110,134,0,4,MT.wallPale,-1);
  for(const[x,z,c]of[[116,-140,CORAL],[124,-140,BUTTER],[116,-128,MINT],[124,-128,LILAC]]){kPad(x,z,2.1,2.1,.012,shade(c,.62),shade(c,.95));kRound(x,z,.8,.74,K.oak,0);for(const[dx,dz,f]of[[0,-1.05,'s'],[0,1.05,'n'],[-1.05,0,'e'],[1.05,0,'w']])chair(x+dx,z+dz,f,MT.plain(shade(c,.9)));kMug(x+.2,.74,z-.1,c);if(hsh(x,z)<.6)kPaper(x-.25,.74,z+.15,3);kLathe(x,2.35,z,[[0,.34],[.05,.32],[.16,.2],[.22,.06],[.24,0]],MT.gloss(c),20);kDisc(x,2.37,z,.31,MT.glow('#fff0d8',1.4),18,1);kTube([[x,2.58,z],[x,4,z]],.008,K.k,3);addLight(x,2.2,z,[1,.92,.8],6,.6)}
  bohWall('v',110,1,-149.8,-111.2,0,BUTTER);bohWall('h',-111,-1,110.2,133.8,0,BUTTER);kTeaPoint(132.6,-147,'v',0);kLockers('v',133.8,-1,-139,-133,0);kVend('v',133.8,-1,-141.4,0,2);kWhiteboard('v',110.2,1,-134,4,.9,1.7,1);sofa(114,-113,3,'n','#d9a05a');sofa(119,-113,3,'n','#5b4a8c');kPlant(122,-112.4,1.6,0,'#efeaf4');kArcade(128.6,-112.4,'n',MT.arcade2);kSuper('h',-149.8,1,122,9,2,1,'YOU ARE DOING GREAT',PAL.plum);kSuper('h',-149.8,1,122,6,1.45,.42,'(washing up is not optional)',PAL.plum);
  for(const z of[-142,-124])addLight(122,3.4,z,[1,.96,.9],9,.7);for(const z of[-134,-118])kLine(118,z,126,z,3.4,4,'#fff6ea',7,.35);mr(110,-150,134,-111,0,'Break room','#3a3a4a')}
 /* ---- the loading dock (with the stair down to the service tunnel and the fire stairs to the roof) ---- */
 {const X0=134,X1=176,Z0=-150,Z1=-64,H=10;sFloor(X0,Z0,X1,Z1,0,K.pol,[[134,-122,140,-110]],.4,MT.concrete);G.lmK=.6;ceilQ(X0,Z0,X1,Z1,H,MT.deck);G.lmK=1;
  W('h',Z1,X0,X1,0,H,MT.concrete,-1);W('h',Z0,X0,X1,0,H,MT.concrete,1);W('v',X0,Z0+.2,Z1-.2,0,H,MT.concrete,1);W('v',X1,Z0+.2,Z1-.2,0,H,MT.concrete,-1);
  stairs(134,-122,140,-110,BY,0,'z-',MT.concrete,{nose:MT.plain('#ffd166'),solid:false});stairShell(134,-122,140,-110,BY,0,'z-',MT.concrete,.3);
  // the shaft the flight drops through: closed on both sides and at the top end, down to the tunnel
  box(133.8,BY,-122.2,134,0,-109.8,MT.concrete,{col:false});box(140,BY,-122.2,140.2,0,-109.8,MT.concrete,{col:false});box(133.8,BY,-122.2,140.2,-.4,-122,MT.concrete,{col:false});railing(140,-122,140,-110,0,{y2:BY,m:MT.plain('#ffd166'),under:5.3});railing(140,-110,140,-122,0,{m:MT.plain('#ffd166')});railing(134,-110,140,-110,0,{m:MT.plain('#ffd166')});
  // four bays: ribbed doors in yellow frames, numbers you can read from a cab, levellers with chewed edges
  for(let i=0;i<4;i++){const z=-140+i*18;kOnWall('v',X1-.2,-1,z,7,0,6,mt('deck','#dfe2ea',.25,0,{r:.45,m:.3}),4,3);for(const s of[-1,1])kWall('v',X1-.2,-1,z+s*3.65-.16,z+s*3.65+.16,0,6.3,0,.16,MT.gloss(BUTTER));kWall('v',X1-.2,-1,z-3.8,z+3.8,6,6.4,0,.2,MT.gloss(BUTTER));kSuper('v',X1-.2,-1,z,3,6.7,2.2,String(i+1),BUTTER);kWall('v',X1-.2,-1,z+2.2,z+3,1.6,2.1,0,.02,MT.glow('#bfe0f4',.7));
   box(X1-6,0,z-3.4,X1-.2,.12,z+3.4,{side:MT.hazard,top:MT.metal},{col:false});for(const s of[-1,1]){box(X1-.7,.1,z+s*3.05-.15,X1-.2,.7,z+s*3.05+.15,K.k,{col:false});kRoute([[X1-13,z+s*3.4],[X1-6,z+s*3.4]],.12,.006,BUTTER)}}
  // Tuesday's lorry, which has been here since Tuesday
  {const c=mt('white','#f2efe8',.5,0,{r:.35}),b=MT.gloss('#2a5aa8'),x0=150,x1=166,z0=-120,z1=-114;box(x0,1.05,z0,x1,3.9,z1,c);box(x0-.03,1,z0-.03,x1+.03,1.12,z1+.03,K.st,{col:false,b:1});box(x0-.03,3.84,z0-.03,x1+.03,3.93,z1+.03,K.st,{col:false});colBox(x0,z0,x1,z1,0,1.1);box(x0+.4,.62,z0+1,x1+3.4,1,z1-1,K.k,{col:false,b:1});
   kExt([[166.4,z0+.2],[169.2,z0+.2],[170,z0+.7],[170,z1-.7],[169.2,z1-.2],[166.4,z1-.2]],.6,3.1,b,b,{sm:1});kExt([[166.6,z0+.3],[168.6,z0+.3],[169.2,z0+.8],[169.2,z1-.8],[168.6,z1-.3],[166.6,z1-.3]],3.1,3.8,b,b,{sm:1});colBox(166,z0,170,z1,0,3.1);box(169.9,1.8,z0+.8,170.04,2.8,z1-.8,MT.gloss('#121a26'),{col:false});for(const s of[z0+1.1,z1-1.1])box(169.95,1.02,s-.32,170.08,1.26,s+.32,MT.glow('#fff4d8',.8),{col:false});for(const q of[z0+.19,z1-.19])box(167.4,1.9,q-.02,168.8,2.7,q+.02,MT.gloss('#121a26'),{col:false});
   for(const x of[152.4,154,155.6,164,168])for(const s of[-1,1]){const zc=-117+s*2.55;kTubeZ(x,.52,zc-.16,zc+.16,.52,MT.plain('#1a191f'));kTubeZ(x,.52,zc+s*.12,zc+s*.18,.28,K.st)}
   kSuper('h',z1,1,158,13,1.7,1.5,'HALCYON FRESH','#2a5aa8');kSuper('h',z1,1,158,7,1.25,.36,'eventually','#2a5aa8')}
  for(const[x,z]of[[142.6,-145.4],[146.6,-145.4],[142.6,-95.4],[150.6,-79.4],[160.6,-89.4]])kPallet(x,z,0,.8+.8*hsh(x,z),x);for(const[x,z,l,o]of[[139.6,-132,20,'v'],[156,-66.2,12,'h'],[162,-105,9,'h']])kRacking(o,x,z,l,0,3,x);
  // the forklift
  {const x=160,z=-140,y=MT.gloss(BUTTER);kSoft(x-.62,.24,z-.9,x+.62,.95,z+1.1,.08,y,{b:1});kSoft(x-.6,.5,z+.7,x+.6,1.35,z+1.35,.1,K.k,{b:1});colBox(x-.7,z-1.6,x+.7,z+1.3,0,1.4);kSoft(x-.32,.95,z+.05,x+.32,1.12,z+.6,.05,K.k,{});kSoft(x-.32,1.1,z+.52,x+.32,1.62,z+.68,.05,K.k,{});for(const a of[-.56,.56]){kTube([[x+a,.9,z-.78],[x+a*.96,2.15,z-.5],[x+a*.96,2.2,z+.85],[x+a,1.3,z+1.2]],.03,K.k,6);for(const q of[-.55,.85])kTubeX(x+a*1.1-.1,x+a*1.1+.1,.27,z+q,.27,MT.plain('#1a191f'))}box(x-.58,2.18,z-.5,x+.58,2.22,z+.88,K.k,{col:false,b:1});kTube([[x,.95,z-.6],[x,1.2,z-.42]],.02,K.k,4);kRing(x,1.22,z-.4,.15,.014,K.k,14,4);
   for(const a of[-.34,.34]){box(x+a-.05,.1,z-1.15,x+a+.05,3,z-1.03,K.st,{col:false});box(x+a-.07,.1,z-2.4,x+a+.07,.15,z-1.15,K.k,{col:false,b:1});box(x+a-.07,.1,z-1.24,x+a+.07,.8,z-1.18,K.k,{col:false})}for(const h of[.5,1.6,2.9])box(x-.4,h,z-1.14,x+.4,h+.08,z-1.04,K.st,{col:false,b:1});kLathe(x,2.22,z+.6,[[0,.05],[.08,.05],[.1,0]],MT.glow('#ff9a3a',1.8),8)}
  box(X0+.2,0,-70,X0+3,2.6,-66,mt('deck','#5fae92',.25,0,{r:.5,m:.2}));kSuper('v',X0+.2,1,-90,5,3.8,1.1,'KITCHEN',BUTTER);
  bohWall('v',X0,1,-149.8,-64.2,0,BUTTER,1.6);bohWall('h',Z1,-1,X0+.2,X1-.2,0,BUTTER,1.6);bohWall('h',Z0,1,X0+.2,X1-.2,0,BUTTER,1.6);kDuct([X0+.8,8.6,-149.6],[X0+.8,8.6,-64.4],.45);kDuct([X0+1.9,8.9,-149.6],[X0+1.9,8.9,-64.4],.1,MT.gloss('#d8455c'));for(let z=-144;z<-64;z+=16)kTruss([X0+.3,H-.5,z+8],[X1-.3,H-.5,z+8],.5);kSuper('h',Z0+.2,1,155,22,5.2,2.6,'MIND YOUR TOES',BUTTER);
  kOnWall('h',Z1-.2,-1,146,1.4,0,2.4,MT.door);kSuper('h',-64.2,-1,146,3.4,2.6,.5,'ROOF ↑',CORAL);kSuper('v',134.2,1,-116,5,2.6,.8,'↓ TUNNEL',BUTTER);
  for(let x=140;x<176;x+=12)for(let z=-144;z<-64;z+=16)kLine(x-2.2,z,x+2.2,z,8.4,H,'#fbf8ff',18,.85);mr(X0,Z0,X1,Z1,0,'Loading dock','#3a3a44')}
}
