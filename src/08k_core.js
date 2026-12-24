/* ============ THE CON CORE: the Foyer, the Link to the hotel, Hall C, the Ring, the courtyard ============ */
/* Foyer (x -110..-64, z -24..60): a three-storey glass atrium. Its west wall looks across the lane and the hotel's
   garden at the Halcyon; the Link (x -128..-110, z -22..-12), a glazed two-storey bridge building, is the one way
   through to the hotel: ground floor from the Promenade, the Skybridge above from the hotel mezzanine to the Foyer's
   north gallery. Registration on the west, the cloakroom and the lifts on the north wall, the info desk, the Lumen
   mega-booth, escalators up the east side to the Level 1 and Level 2 galleries. Hall C (x -110..-64, z -64..-24,
   double height, the Badge Lab over it) opens off the Foyer and Ring West. The Ring is a 14 m concourse round the
   open courtyard (x -50..40, z -50..20): double height at ground level with a 4 m balcony on its outer walls at
   Level 1, and a floor of its own at Level 2 with glass on the courtyard side. Hall A opens off Ring North. */
function buildCore(){
 const D=door,W=wallLine,GL=MT.glass,K=dr(),TZ=K.tc,WC=MT.wallCon,CC=MT.carpetCon,CG=MT.carpetGallery,CH=MT.chrome;
 const mr=(x0,z0,x1,z1,y,n,c)=>(MAPR.con=MAPR.con||[]).push({x0,z0,x1,z1,y,n,c:c||'#5a2a4a'});
 /* ---------- doors ---------- */
 gap('h',60,-88,12,4);D('h',68,-88,6,3);                                   // vestibule: inner gap, outer doors
 D('v',-64,40,4,3.2);D('v',-64,54,4,3.2);                                  // foyer -> food court
 for(const c of[-10,20])D('h',-50,c,3,3);for(const c of[-30,10])D('h',20,c,3,3);D('v',-50,0,3,3);for(const c of[-20,5])D('v',40,c,3,3); // ring <-> courtyard glass doors
 D('v',-50,-37,3,3);                                                      // ring west <-> courtyard
 D('v',-110,-17,6,3.2);D('v',-110,-17,4,3,L1);                             // the Link and the Skybridge into the Foyer
 D('h',-24,-96,4,3.4);D('h',-24,-78,4,3.4);D('v',-64,-44,4,3.4);D('v',-64,-30,4,3.4);D('v',-64,-37,3,3,L2); // Hall C (Foyer, Ring West), the Badge Lab
 D('h',-64,-55,4,3.6);D('h',-64,45,4,3.6);D('h',-64,-62,1.6,2.4);D('h',-64,53,2,2.4); // hall A side aisles; staff corridors
 for(const c of[-30,-5,20]){D('h',-64,c,3,3,L1);D('h',-64,c,3,3,L2)}        // hall A at levels 1 and 2
 D('v',56,-38,8,4.5);D('v',56,-8,8,4.5);                                   // expo hall
 D('h',34,-37,6,4);D('h',34,5,6,4.5);D('h',34,35,4,3.4);D('h',34,53,3,3);    // food court, cosplay x2, chill-out
 gap('h',34,-37,20,4.4,L1);D('h',34,53,2,2.6,L1);D('h',34,-37,6,3,L2);       // food court mezzanine, quiet room, sky garden
 /* ================= FOYER ================= */
 sFloor(-110,-24,-64,60,0,TZ);sFloor(-96,60,-80,68,0,TZ);quad([-94,.012,67.5],[-82,.012,67.5],[-82,.012,61],[-94,.012,61],MT.carpetGrey,4,2);
 // the wayfinding: five coloured lines leave the front doors together and part at the place each one is for
 {const A=-82.95,g=.36,w=.28,E=[[CORAL,[[A,59.6],[A,-7],[-57,-7],[-57,-57],[-55.4,-57],[-55.4,-63.4]]],[BUTTER,[[A+g,59.6],[A+g,-5.8],[-56,-5.8],[-56,25],[47,25],[47,-8],[55.4,-8]]],[MINT,[[A+2*g,59.6],[A+2*g,-4.6],[-55,-4.6],[-55,24],[5,24],[5,33.4]]],[SKY,[[A-g,59.6],[A-g,-9],[-78,-9],[-78,-23.6]]],[LILAC,[[A-2*g,59.6],[A-2*g,-12],[-100,-12],[-100,-17],[-109.6,-17]]]];
  E.forEach(([c,p],i)=>kRoute(p,w,.006+i*.003,c));for(const[x,z,c]of[[-55.4,-62.6,CORAL],[54.6,-8,BUTTER],[5,32.6,MINT],[-78,-22.6,SKY],[-108.4,-17,LILAC]])kStop(x,z,.022,.5,c);kRoute([[47,-8],[47,-38],[55.4,-38]],w,.009,BUTTER);kStop(54.6,-38,.022,.5,BUTTER);
  E.forEach(([c],i)=>kStop(A+[0,1,2,-1,-2][i]*g,59.2,.022,.17,c))}
 // the south curtain wall: 16.5 m of glass with steel fins, and the glass vestibule
 W('h',60,-110,-64,0,16.5,GL,-1);for(let x=-108;x<=-66;x+=4.6){if(x>-97&&x<-79)continue;box(x-.06,0,60.05,x+.06,16.5,60.6,CH,{col:false})}
 W('v',-96,60,68,0,4,GL,1);W('v',-80,60,68,0,4,GL,-1);W('h',68,-96,-80,0,4,GL,-1);ceilQ(-96,60,-80,68,4,MT.ceilDark);box(-96.3,4,59.8,-79.7,4.4,68.3,MT.plain('#1b1026'),{col:false});
 kSign(-88,4.42,68.31,14,.9,'s','CTRL+ALT+CON','#1d1138',CORAL);for(let i=0;i<4;i++)kLine(-95+i*4.6,61.5,-95+i*4.6,66.8,3.86,4,'#fff4e0',9,.3);
 kSign(-88,4.5,59.78,8,.6,'n','See you tomorrow',CORAL,'#1d1138');
 // the west wall: glass onto the lane and the hotel garden, solid round the Link doors and behind registration, steel fins outside
 W('v',-110,-24,-4,0,L1,WC,1);W('v',-110,-4,42,0,L1,GL,1);W('v',-110,42,60,0,L1,WC,1);W('v',-110,-24,60,L1,16.5-L1,GL,1);
 for(let z=-1.5;z<=56;z+=4.6)box(-110.6,0,z-.06,-110.05,16.5,z+.06,CH,{col:false});
 kSign(-109.78,3.6,-17,6,.55,'e','THE HALCYON HOTEL','#ffe0a0','#1b1026');kSign(-109.78,L1+3.3,-17,5,.5,'e','THE HALCYON MEZZANINE','#ffe0a0','#1b1026');kDress('v',-110,1,-23.6,-4,0,{m:K.oak,y1:3.1,led:LILAC,foot:LILAC});kDress('v',-110,1,-23.6,-14,L1,{m:MT.fabric('#6b5aa8'),y1:2.9});
 // the north wall: Hall C's doors, the lifts, the cloakroom; Level 1 runs along it as the north gallery from the Skybridge
 W('h',-24,-110,-64,0,L1,WC,-1);W('h',-24,-110,-64,L1,L2-L1,WC,-1);W('h',-24,-110,-64,L2,16.5-L2,GL,-1);
 for(const x of[-96,-78]){kWall('h',-23.8,1,x-2.5,x+2.5,3.62,3.68,0,.12,MT.glow(SKY,1.7))}kSuper('h',-23.8,1,-78,4.6,3.85,1,'HALL C',SKY);kSuper('h',-23.8,1,-96,4.6,3.85,1,'HALL C',SKY);
 kDress('h',-24,1,-109.8,-64,0,{m:MT.fabric('#5a7fc0'),y1:3.2,d:.06});kDress('h',-24,1,-109.8,-72,L1,{m:K.slat,y1:3});
 // the cloakroom: an oak hatch full of other people's coats, a pale counter with a lit foot
 {const y1=3;box(-92.2,0,-23.78,-81.8,y1,-23.55,MT.plain('#2b1d57'),{col:false});colBox(-92.2,-23.8,-81.8,-22.6,0,y1);for(const x of[-92.2,-82])box(x,0,-23.8,x+.2,y1,-22.5,K.oak,{col:false});box(-92.2,y1,-23.8,-81.8,y1+.14,-22.4,K.oak,{col:false,b:1});kTube([[-92,1.95,-23.15],[-82,1.95,-23.15]],.02,K.st,6);
  for(let i=0;i<34;i++){const x=-91.7+i*.285,h=.72+.36*hsh(i,2),c=['#2a2a34','#3a4a5a','#7a2a3a','#1d1138','#c9a46a','#4a6a5a','#8a8f9c'][Math.floor(hsh(i,5)*7)];kSoft(x-.1,1.9-h,-23.4,x+.1,1.86,-22.95,.05,MT.fabric(c),{b:1});if(hsh(i,9)<.4)kDisc(x,1.7,-22.94,.001,MT.gloss('#fff'),3)}
  for(let i=0;i<9;i++)kSuitcase(-91.4+i*1.1+.3*hsh(i,1),0,-23.05,['#ff5d73','#2a4a7a','#1d1b24','#c9a46a','#5a7f6a'][i%5],.5+.2*hsh(i,4),.42);
  box(-92,.08,-21.7,-82,1.02,-21.05,K.wh);box(-92.06,1.02,-21.8,-81.94,1.08,-20.95,K.oak,{col:false,b:1});box(-91.9,.02,-21.62,-82.1,.08,-21.1,MT.glow(SKY,1.4),{col:false});kSuper('h',-21.05,1,-87,5.4,.3,.52,'COATS & BAGS £2',PAL.plum);kDrum(-87,3.35,-21.6,.5,.4,SKY,4.9);
  kBell(-83.2,-20.2,0);for(const x of[-90,-84])downl(x,4.9,-22,'#fff4e8',8,.6)}
 // east side: wall to the food court below Level 2, glass to the sky garden above
 W('v',-64,34,60,0,L1,WC,-1);W('v',-64,34,60,L1,L2-L1,WC,-1);W('v',-64,34,60,L2,16.5-L2,GL,-1);
 // the glass roof on a steel grid
 ceilQ(-110,-24,-64,60,16.5,GL);for(let x=-110;x<=-64;x+=5.75)box(x-.08,15.9,-24,x+.08,16.5,60,MT.plain('#2a2a34'),{col:false,b:1});for(let z=-20;z<=60;z+=8)box(-110,15.9,z-.08,-64,16.5,z+.08,MT.plain('#2a2a34'),{col:false,b:1});
 // galleries: Level 1 and 2 along the east side, an escalator landing at each, railings on every open edge
 sFloor(-72,-24,-64,60,L1,CG,[],.45,MT.ceilDark);sFloor(-82,22,-72,30,L1,CG,[],.45,MT.ceilDark);sFloor(-110,-24,-72,-14,L1,CG,[],.45,MT.ceilDark);
 sFloor(-72,-24,-64,60,L2,CG,[],.45,MT.ceilDark);sFloor(-82,4,-72,12,L2,CG,[],.45,MT.ceilDark);sCeil(-72,-24,-64,60,16.1,MT.ceilDark);
 for(const y of[L1,L2]){const lz=y===L1?[22,30]:[4,12];railing(-72,y===L1?-14:-24,-72,lz[0],y,{m:CH,glass:GL});railing(-72,lz[1],-72,60,y,{m:CH,glass:GL});railing(-82,lz[0],-82,lz[1],y,{m:CH,glass:GL});
  if(y===L1){railing(-82,30,-80,30,y,{m:CH,glass:GL});railing(-110,-14,-72,-14,y,{m:CH,glass:GL});for(let x=-106;x<-72;x+=8)downl(x,y-.45,-19,'#f4f0ff',7,.45)}else{railing(-82,4,-72,4,y,{m:CH,glass:GL});railing(-82,12,-80,12,y,{m:CH,glass:GL})}
  railing(-72,60,-64,60,y,{m:CH});for(let z=-20;z<60;z+=8)downl(-68,y-.45,z,'#f4f0ff',7,.45)}
 railing(-82,22,-80,22,L1,{m:CH,glass:GL});
 kDress('v',-64,-1,34,59.8,0,{m:K.oak,y1:3.2,led:BUTTER});for(const y of[L1,L2])kDress('v',-64,-1,34,59.8,y,{m:MT.fabric(y===L1?'#e8a85a':'#6b5aa8'),y1:2.9,d:.06});kSuper('v',-64.2,-1,47,9,L1+3.2,1.5,'LEVEL 1',PAL.paper);kSuper('v',-64.2,-1,40,4,3.7,1.1,'FOOD',BUTTER);kSuper('v',-64.2,-1,54,4,3.7,1.1,'FOOD',BUTTER);
 for(let z=-14;z<60;z+=12){kCol(-71.7,z===22?20.4:z,0,L1-.45,.26,0,BUTTER);kCol(-71.7,z===22?20.4:z,L1,L2-.45,.2)}for(let x=-104;x<-74;x+=10)kCol(x,-14.3,0,L1-.45,.26,0,SKY);
 // escalators: ground -> L1 (rising north to the L1 landing), L1 -> L2 (rising north again)
 escalator(-80,30,-72,40,0,L1,'z-');escalator(-80,12,-72,22,L1,L2,'z-',{solid:false});stairShell(-80,12,-72,22,L1,L2,'z-',MT.clad,.4);
 tri([-80.02,0,40],[-80.02,L1,30],[-80.02,0,30],MT.clad,5,2);tri([-71.98,0,30],[-71.98,L1,30],[-71.98,0,40],MT.clad,5,2);
 for(const[a,b,ya,yb]of[[40,30,0,L1],[22,12,L1,L2]])kBeam([-76,ya+.9,a],[-76,yb+.9,b],.3,.12,MT.clad,[1,0,0]);
 for(const[z,y,t]of[[40.1,L1+3.1,'1  WORKSHOPS, VILLAGES'],[22.1,L2+2.9,'2  BALCONY, CON OPS']]){kSign(-76,y,z,6.4,.62,'s',t,PAL.plum,MINT);kSign(-76,y,z-.1,6.4,.62,'n',t,PAL.plum,MINT);for(const s of[-1,1])box(-76+s*3-.01,y+.62,z-.06,-76+s*3+.01,y+1.6,z-.04,K.k,{col:false,sharp:1,nt:1})}
 // the Link: two storeys of glass across the lane. Ground floor: the Promenade's doors to the Foyer's. Level 1: the
 // Skybridge, the hotel mezzanine to the Foyer's north gallery. Solid on the bar terrace side below, glass above.
 {const x0=-128,x1=-110,z0=-22,z1=-12;sFloor(x0,z0,x1,z1,0,TZ);sFloor(x0,z0,x1,z1,L1,MT.carpetGrey,[],.45,MT.ceilDark);ceilQ(x0,z0,x1,z1,L2-.45,MT.ceilDark);
  W('h',z0,x0,x1,0,L1,WC,1);W('h',z0,x0,x1,L1,L2-L1,GL,1);W('h',z1,x0,x1,0,L1,GL,-1);W('h',z1,x0,x1,L1,L2-L1,GL,-1);
  box(x0+.08,L2-.45,z0-.1,x1,L2+.4,z1+.1,{side:MT.clad,top:MT.gravel},{col:false});box(x0+.08,L1-.45,z1-.06,x1,L1+.05,z1+.1,MT.clad,{col:false});box(x0+.08,L1-.45,z0-.1,x1,L1+.05,z0+.06,MT.clad,{col:false});
  floorQ(x0+1,z0+1.4,x1-1,z1-1.4,.012,MT.carpetHotel);kFins(x0+.5,z0+.3,x1-.5,z1-.3,L1-.45,{gap:1.1,h:.34,along:'z'});kFins(x0+.5,z0+.3,x1-.5,z1-.3,L2-.45,{gap:1.1,h:.5,along:'z',wave:.55});
  for(const y of[0,L1]){for(let x=x0+3;x<x1;x+=4)downl(x,y===0?L1-.45:L2-.45,(z0+z1)/2,'#fff4e8',6,.45);kPlant(x0+1.4,z0+1,1.3,y,'#2a2026');kPlant(x1-1.4,z0+1,1.3,y,'#2a2026')}
  kDress('h',z0,1,x0+.2,x1-.2,0,{m:K.oak,y1:3.1,led:'#ffe0b0'});kLightbox('h',z0+.25,1,(x0+x1)/2,2.6,.95,1.95,MT.mapBoard,5);kSeatBench(-119,-13.7,4,'x');kBins('h',z0+.25,1,x1-4.4,0);
  kSuper('h',z0+.2,1,x0+4.2,6,3.5,.85,'← THE HALCYON','#e8c890');kSuper('h',z0+.2,1,x1-4.2,6,3.5,.85,'THE CON →',CORAL);
  mr(x0,z0,x1,z1,0,'The Link','#3a2a4a');mr(x0,z0,x1,z1,L1,'Skybridge','#3a2a4a')}
 // registration on the west wall: a long counter, badge printers, lanyard boxes, the sign, queue belts
 {const x0=-107.6,z0=44,z1=58;kExt([[x0,z0+.35],[x0+.35,z0],[x0+.85,z0],[x0+1.2,z0+.35],[x0+1.2,z1-.35],[x0+.85,z1],[x0+.35,z1],[x0,z1-.35]],.1,1.02,MT.gloss(CORAL),MT.gloss(CORAL),{sm:1});colBox(x0,z0,x0+1.2,z1,0,1.05);box(x0+.12,.03,z0+.2,x0+1.08,.1,z1-.2,MT.glow('#ffd9c0',1.4),{col:false});box(x0-.06,1.02,z0-.05,x0+1.3,1.08,z1+.05,K.oak,{col:false,b:1});
  for(let i=0;i<13;i++)box(x0+1.2,.16,z0+.5+i*1.02,x0+1.225,.96,z0+.94+i*1.02,MT.gloss(i%2?'#ff7a8c':'#e84a62'),{col:false});kSuper('v',x0+1.226,1,(z0+z1)/2,8,.3,.5,'PICK UP YOUR BADGE',PAL.paper);
  for(let i=0;i<6;i++){const z=45.5+i*2.2;kMonitor(x0+.42,1.08,z,'w',MT.dash,.46);kSoft(x0+.2,1.08,z+.5,x0+.56,1.32,z+.88,.03,MT.gloss('#2a2a30'),{});box(x0+.55,1.12,z+.56,x0+.7,1.125,z+.82,MT.gloss('#fff'),{col:false});kKeyboard(x0+.18,1.08,z,'z');for(let k=0;k<4;k++)box(x0+.72+k*.012,1.08+k*.022,z-.86,x0+1.08+k*.012,1.1+k*.022,z-.44,MT.gloss([BUTTER,MINT,CORAL,SKY][(i+k)%4]),{col:false})}
  for(let i=0;i<9;i++){const z=44.6+i*1.6;for(let k=0;k<5;k++)kTube([[-109.72,2.1,z+k*.07],[-109.7,1.5,z+k*.07+.02],[-109.72,1.08,z+k*.07]],.012,MT.fabric([CORAL,BUTTER,MINT,LILAC,SKY][(i+k)%5]),3)}
  kWall('v',-109.8,1,43.8,58.8,.1,3.5,0,.04,K.slat);kWall('v',-109.8,1,44.2,58.4,2.14,2.18,.04,.12,K.k);kWall('v',-109.8,1,43.8,58.8,3.5,3.56,0,.14,K.k);kWall('v',-109.8,1,44,58.6,3.48,3.5,.05,.12,MT.glow('#ffe0c0',1.7));
  kSign(-109.68,3.7,51,12,1.3,'e','REGISTRATION',PAL.plum,BUTTER);
  for(let i=0;i<4;i++){const z=46.4+i*3;kRope([[-103,z],[-101,z],[-99,z]],0,'#ff5d73')}}
 // registration has its own suspended ceiling (the atrium is 16 m tall): tiles on a frame hung from the roof, one tile askew,
 // and behind it a small box with a green light: the fake Wi-Fi
 {const y=4.4;for(let x=-110;x<-100.4;x+=1.2)for(let z=43;z<58.6;z+=1.2){if(Math.abs(x+105.2)<.2&&Math.abs(z-49.4)<.2)continue;box(x+.03,y,z+.03,x+1.17,y+.06,z+1.17,MT.ceil,{col:false,b:1})}
  box(-105.17,y-.14,49.43,-104.03,y-.08,50.57,MT.ceil,{col:false,b:1});box(-104.8,y-.02,49.8,-104.4,y+.06,50.2,MT.glow('#8affc1',2.4),{col:false,b:1});
  box(-110,y+.06,42.9,-100.2,y+.3,43.1,MT.clad,{col:false,b:1});box(-110,y+.06,58.6,-100.2,y+.3,58.8,MT.clad,{col:false,b:1});box(-100.4,y+.06,43,-100.2,y+.3,58.8,MT.clad,{col:false,b:1});
  for(const[x,z]of[[-108,44],[-101,44],[-108,58],[-101,58]])box(x-.015,y+.3,z-.015,x+.015,16.4,z+.015,MT.plain('#888'),{col:false});
  for(const z of[46,51,56])downl(-103,y,z,'#fff4e8',9,.7)}
 // the info desk: a round counter under a hanging ring sign
 {const cx=-88,cz=50;kLathe(cx,0,cz,[[.1,1.62],[1.02,1.72]],MT.gloss(SKY),34);kLathe(cx,0,cz,[[.02,1.58],[.1,1.58]],MT.glow('#eaf6ff',1.5),30);for(const q of[0,.5])kHalo(cx,1.02,cz,1.28+q*.5,{w:.26,h:.06,n:30,m:K.oak,col:'#c99a68',k:.3});kLathe(cx,0,cz,[[1.02,1.3],[0,1.3]],MT.plain('#2b1d57'),24);
  kSuper('h',cz-1.7,-1,cx,1.1,.34,.42,'ASK US',PAL.paper);kSuper('h',cz+1.7,1,cx,1.1,.34,.42,'ASK US',PAL.paper);
  colBox(cx-1.75,cz-1.75,cx+1.75,cz-1.35,0,1.1);colBox(cx-1.75,cz+1.35,cx+1.75,cz+1.75,0,1.1);colBox(cx-1.75,cz-1.35,cx-1.35,cz+1.35,0,1.1);colBox(cx+1.35,cz-1.35,cx+1.75,cz+1.35,0,1.1);
  kStool(cx-.4,cz+.2,.68,MT.fabric('#1d1138'));kStool(cx+.5,cz-.3,.68,MT.fabric('#1d1138'));for(const[a,m]of[[.7,MT.mapBoard],[3.8,MT.dash]]){const x=cx+Math.cos(a)*1.45,z=cz+Math.sin(a)*1.45;kMonitor(x,1.08,z,a<2?'n':'s',m,.44)}for(let i=0;i<3;i++)kPaper(cx+Math.cos(2.2+i*.35)*1.5,1.08,cz+Math.sin(2.2+i*.35)*1.5,i+1);
  kDrum(cx,4.4,cz,1.5,.72,SKY,0,'INFO');addLight(cx,3.6,cz,[.75,.88,1],10,.8);
  // the thing everybody photographs: four hoops of light, dropped into the atrium like a coin settling
  kHalo(cx,7.7,cz-1.5,5.2,{w:.16,h:.3,tilt:.26,dir:.5,col:'#ffe9d6',k:1.9,in:1});kHalo(cx,8.7,cz-1.5,4,{w:.14,h:.26,tilt:-.3,dir:1.5,col:CORAL,k:1.9,in:1});kHalo(cx,9.6,cz-1.5,2.9,{w:.13,h:.24,tilt:.34,dir:2.7,col:BUTTER,k:1.9,in:1});kHalo(cx,10.4,cz-1.5,1.8,{w:.12,h:.22,tilt:-.22,dir:.2,col:MINT,k:1.9,in:1});
  for(let i=0;i<6;i++){const a=i*1.047;kTube([[cx+Math.cos(a)*(i%2?3.6:1.6),i%2?8.8:10.4,cz-1.5+Math.sin(a)*(i%2?3.6:1.6)],[cx+Math.cos(a)*.6,16.1,cz-1.5+Math.sin(a)*.6]],.007,K.k,3)}addLight(cx,7.2,cz-1.5,[1,.88,.8],16,1)}
 // the Lumen mega-booth: a raised deck, a tower of screens, four SafeSphere demo pods, a counter, a lighting truss
 {const x0=-104,x1=-84,z0=12,z1=32,cx=(x0+x1)/2,cz=(z0+z1)/2,wh=mt('white','#f2f6fc',.5,0,{r:.18}),nv=MT.gloss('#0f2148'),bl=c=>MT.glow('#5ab4ff',c);box(x0,0,z0,x1,.25,z1,{side:nv,top:wh},{walk:1,col:false});for(const[a,b,c,d]of[[x0,z0-.012,x1,z0],[x0,z1,x1,z1+.012],[x0-.012,z0,x0,z1],[x1,z0,x1+.012,z1]])box(a,.2,b,c,.235,d,bl(2),{col:false});
  // a floor drawn in rings round the tower, and the tower: a drum of screens under a stack of hoops
  for(const[r,c]of[[7.4,'#dbe8fa'],[7.1,'#f2f6fc'],[5,'#bcd6f6'],[4.7,'#f2f6fc']])kDisc(cx,.252+(7.4-r)*.0012,cz,r,mt('white',c,.5,0,{r:.18}),44);
  box(cx-1.5,.25,cz-1.5,cx+1.5,8.6,cz+1.5,nv);for(const[d,dx,dz]of[['s',0,1.51],['n',0,-1.51],['e',1.51,0],['w',-1.51,0]]){panel(cx+dx,1.1,cz+dz,2.8,4.1,d,mt('lumenT',0,1,1,{k:1.15}));kSign(cx+dx,5.5,cz+dz,2.8,.9,d,'LUMEN','#ffffff','#1d6fe0')}
  for(const[y,r]of[[6.8,2.7],[7.5,3.3],[8.2,2.7]])kHalo(cx,y,cz,r,{w:.14,h:.26,col:'#8fd0ff',k:1.9,in:1,m:wh});kDisc(cx,8.6,cz,2.2,nv,30);kDisc(cx,8.6,cz,2.2,nv,30,1);kLathe(cx,8.6,cz,[[0,2.2],[.1,2.2]],bl(1.9),30);
  // four demo pods: white shells you lean into while somebody reads you your own postcode
  for(const[x,z]of[[x0+3,z0+3],[x1-3,z0+3],[x0+3,z1-3],[x1-3,z1-3]]){kExt([[x-.8,z-.5],[x-.5,z-.8],[x+.5,z-.8],[x+.8,z-.5],[x+.8,z+.5],[x+.5,z+.8],[x-.5,z+.8],[x-.8,z+.5]],.31,2.2,wh,wh,{sm:1});colBox(x-.8,z-.8,x+.8,z+.8,.25,2.2);kDisc(x,.262,z,1.5,mt('white','#a9d0fa',.5,0,{r:.2}),30);kDisc(x,.266,z,1.42,wh,30);kLathe(x,.25,z,[[0,.7],[.07,.7]],bl(1.9),20);kHalo(x,2.34,z,.72,{w:.07,h:.08,col:'#8fd0ff',k:2,in:1,n:26,m:wh});box(x-.62,1,z+.8,x+.62,1.74,z+.835,K.k,{col:false});kOnWall('h',z+.836,1,x,1.16,1.03,.68,mt('lumenP',0,1,1,{k:1.2}))}
  kExt([[cx-3,z1-1.3],[cx+3,z1-1.3],[cx+3.4,z1-.95],[cx+3,z1-.6],[cx-3,z1-.6],[cx-3.4,z1-.95]],.31,1.28,wh,wh,{sm:1});colBox(cx-3.3,z1-1.3,cx+3.3,z1-.6,.25,1.3);box(cx-3,.25,z1-1.2,cx+3,.31,z1-.7,bl(1.8),{col:false});kSuper('h',z1-.6,1,cx,5.2,.48,.6,'FREE PRIVACY! ASK US HOW','#1d4fa8');for(let i=0;i<7;i++)box(cx-2.6+i*.8,1.28,z1-1.12,cx-2.35+i*.8,1.29+.04*(i%3),z1-.8,MT.gloss(i%2?'#1d6fe0':'#8fd0ff'),{col:false});
  // the rig over it
  for(const z of[z0+.5,z1-.5])kTruss([x0+.35,7.2,z],[x1-.35,7.2,z],.34);for(const x of[x0+.5,x1-.5])kTruss([x,7.2,z0+.7],[x,7.2,z1-.7],.34);for(const x of[x0+.5,x1-.5])for(const z of[z0+.5,z1-.5]){kTruss([x,.25,z],[x,7.05,z],.34);colBox(x-.18,z-.18,x+.18,z+.18,.25,7);box(x-.3,.25,z-.3,x+.3,.28,z+.3,K.k,{col:false})}
  for(let i=0;i<5;i++){const x=x0+2+i*4;kHead(x,7.03,z0+.5,[cx+(x-cx)*.3,2,cz],i%2?'#8fd0ff':'#ffffff');kHead(x,7.03,z1-.5,[cx+(x-cx)*.3,2,cz],i%2?'#ffffff':'#8fd0ff')}
  addLight(cx,6,z0+2,[.55,.78,1],14,1.1);addLight(cx,6,z1-2,[.55,.78,1],14,1.1);kSign(cx,7.5,z1-.3,8,1,'s','LUMEN SafeSphere','#ffffff','#1d6fe0');kSign(cx,7.5,z0+.3,8,1,'n','LUMEN SafeSphere','#ffffff','#1d6fe0')}
 // a giant hanging sign in the atrium, light poles, planters with trees, benches, a you-are-here map
 {const y=11.6;box(-101,y,-.25,-75,y+2.7,.25,K.k,{col:false,b:1});for(const[z,d]of[[.255,'s'],[-.255,'n']]){kSign(-88,y+.1,z,25.8,2.5,d,'CTRL+ALT+CON',PAL.paper,'#2b1d57')}
  box(-101,y-.1,-.2,-75,y,.2,MT.glow(CORAL,2),{col:false,b:1});for(const x of[-99,-77])kTube([[x,y+2.7,0],[x,16.1,0]],.014,K.k,4)}
 // four long banners down the east galleries, one for each side of the Ring
 [['NORTH','talks and Hall A',CORAL],['EAST','expo and villages',BUTTER],['SOUTH','food, frocks, naps',MINT],['WEST','badges, Hall C',LILAC]].forEach(([t,u,c],i)=>{const z=-10+i*[0,1,1.02,1][i]*10+(i>1?i*4:0);kBanner(-72.5,[-11,-1,46,56][i],7,15.2,2.6,'w',bannerM(t,u,c,PAL.plum,i))});
 // trees in big pale pots, benches, bins, the map, totems
 for(const[x,z,H,s]of[[-106,30,5.6,0],[-106,2,6,0],[-68,-1,4.6,0],[-98.5,39.5,5.8,1],[-76.4,53,6.2,1],[-88,-9,6.6,1]])kPotTree(x,z,0,1.15,.62,H,1.75,{seat:s});
 for(const[x,z,r]of[[-70,8,1],[-70,18,1]])kSeatBench(x,z,3.2,'z');kSeatBench(-90,39,3.2,'x');for(const[x,z]of[[-100,-9],[-76,-9]])kSeatBench(x,z,3.2,'x');
 box(-66.3,0,-1.25,-66.05,2.5,1.25,K.k);colBox(-66.4,-1.25,-65.9,1.25,0,2.5);kOnWall('v',-66.3,-1,0,2.3,.55,1.75,MT.mapBoard);box(-66.32,2.5,-1.27,-66.03,2.54,1.27,MT.glow(CORAL,1.8),{col:false});
 kTotem(-92,57.4,'s',0,MT.screenSide,CORAL,MT.mapBoard);kTotem(-79,57.4,'s',0,MT.mapBoard,MINT,MT.screenSide);kBins('v',-64.2,-1,47,0);
 // tall blades of light where a hotel would have put lamp-posts
 for(const[x,z]of[[-90,42.6],[-108,22],[-90,4.4],[-108,14]]){kLathe(x,0,z,[[0,.26],[.04,.26],[.05,.1]],K.k,16);box(x-.07,.05,z-.07,x+.07,5.6,z+.07,K.k,{col:false});for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])box(x+a*.071-Math.abs(b)*.035,.5,z+b*.071-Math.abs(a)*.035,x+a*.075+Math.abs(b)*.035,5.5,z+b*.075+Math.abs(a)*.035,MT.glow('#fff0e2',1.7),{col:false});colBox(x-.12,z-.12,x+.12,z+.12,0,5.6);addLight(x,5.2,z,[1,.94,.98],13,.75)}
 for(const[x,z]of[[-98,-2],[-78,-2],[-98,30],[-78,46],[-96,-18],[-80,-18]])addLight(x,12,z,[.92,.88,1],22,.7);
 // the lifts on the north wall (two cars; they serve G, L1, L2 and the car park)
 for(const y of[0,L1])for(const x of[-106,-102]){kOnWall('h',-23.8,1,x,1.6,y,2.5,mt('lift',0,1,0,{r:.25,m:.7}));box(x-.9,y+2.5,-23.8,x+.9,y+2.62,-23.75,CH,{col:false})}kSign(-104,3.35,-23.72,4,.45,'s','LIFTS',PAL.plum,MINT);kSign(-104,L1+3.15,-23.72,4,.45,'s','LIFTS',PAL.plum,MINT);
 mr(-110,-24,-64,60,0,'Foyer','#4a3a5a');mr(-96,60,-80,68,0,'Entrance','#3a2a4a');mr(-72,-24,-64,60,L1,'','#3a2a4a');mr(-82,22,-72,30,L1,'','#3a2a4a');mr(-110,-24,-72,-14,L1,'','#3a2a4a');mr(-72,-24,-64,60,L2,'','#3a2a4a');mr(-82,4,-72,12,L2,'','#3a2a4a');
 buildHallC();
 buildRing();buildCourtyard();
}
/* ================= HALL C + the Badge Lab (x -110..-64, z -64..-24) ================= */
/* where the old hotel wing stood: a double-height talk hall (Track 3) with its stage on the north wall, doors from the
   Foyer and from Ring West; the Badge Lab over it on Level 2, glazed onto the Foyer atrium, its door off Ring West */
function buildHallC(){
 const W=wallLine,WC=MT.wallCon,X0=-110,X1=-64,Z0=-64,Z1=-24,CH=MT.chrome,K=dr();
 const mr=(x0,z0,x1,z1,y,n,c)=>(MAPR.con=MAPR.con||[]).push({x0,z0,x1,z1,y,n,c:c||'#2a3a5a'});
 sFloor(X0,Z0,X1,Z1,0,MT.carpetCon);
 W('v',X0,Z0+.2,Z1-.2,0,16.5,WC,1);W('h',Z0,X0,X1,0,16.5,WC,1);for(const[y,h]of[[0,L1],[L1,L2-L1],[L2,16.5-L2]])W('v',X1,Z0+.2,Z1-.2,y,h,WC,-1);
 // felt in blues down both sides over an oak dado, a slim light line between them
 for(const[at,sg]of[[X0,1],[X1,-1]]){kDress('v',at,sg,-56,-24.4,0,{m:K.oak,y1:1.15,led:SKY});for(const[p,q]of kRuns('v',at,-56,-24.4,1.3,8,.3))if(q-p>1)kFelt('v',at+sg*.2,sg,p,q,1.36,5.4,['#24345e','#2f4a86','#3f66b0','#1d2748','#5a86d0'],1.35);kFelt('v',at+sg*.2,sg,-56,-24.4,5.5,9.4,['#1a2240','#24345e','#1d2748','#2f4a86'],2.7)}
 kDress('h',Z1,-1,X0+.3,X1-.3,0,{m:K.oak,y1:3.6,led:SKY});kSuper('h',Z1-.2,-1,-87,8.6,3.9,1.25,'THANK YOU',SKY);kFelt('h',Z1-.2,-1,X0+.4,X1-.4,5.5,9.4,['#24345e','#3f66b0','#2f4a86','#1d2748'],2.6);
 // the stage: an oak-fronted deck with a line of light under its lip, one LED wall, drapes either side
 box(-100,0,Z0+.2,-74,1,-57,{side:K.slat,top:MT.woodDark},{walk:1});box(-100,.9,-57,-74,.95,-56.985,MT.glow(SKY,2),{col:false});box(-100.04,.95,-57.02,-73.96,1.005,-56.9,K.k,{col:false});for(const x of[-98,-76])stairs(x-1.2,-57,x+1.2,-55.2,0,1,'z-',MT.woodDark,{sides:1});
 kOnWall('h',Z0+.2,1,-87,45.4,1,9.4,MT.drape,10,9.4);kLED('h',Z0+.3,1,-87,20.2,2.5,5.83,MT.screenBig,16,.7);for(const x of[-99.2,-74.8]){box(x-.7,1,-63.4,x+.7,9.2,-63.25,K.k,{col:false});kOnWall('h',-63.25,1,x,1.3,1.1,8,MT.glow(x<-87?'#5a86ff':'#a06cff',.8))}
 kLectern(-91.5,-59,1,'s',SKY);{const x=-84;for(const k of[0,1]){const q=x+k*2.1;kPad(x+1.05,-59.6,2.6,1.5,1.004,'#2b1d57','#5a86d0');sofa(q,-59.8,.9,'s',k?'#5a86d0':CORAL,1);}table(x+1.05,-59.4,.5,.5,K.oak,.45,1);kGlass(x+1.05,1.45,-59.4,0)}
 for(const x of[-101.2,-72.8]){kArray(x,8.2,-58.6,7,1);box(x-.7,0,-60.6,x+.7,1.15,-59.2,K.k);for(let k=0;k<2;k++)kDisc(x,0,0,.001,K.k,3);kWall('h',-59.2,1,x-.62,x+.62,.1,1.05,0,.01,mt('white','#17161d',.5,0,{r:.9}))}
 kTripod(-92,-26.1,0,1.5,'n');
 // seats in two blocks with a centre aisle and side aisles to the Ring doors; an AV desk at the back
 for(let k=0;k<18;k++){const z=-51+k*1.15,c=k%2?'#3a5fae':'#33549c';seatRow(-106,-89,z,0,'s',c);seatRow(-85,-69,z,0,'s',c)}
 box(-91,.08,-27.4,-83,1,-26.4,K.slat);box(-91.1,1,-27.5,-82.9,1.05,-26.3,K.k,{col:false,b:1});for(let k=0;k<3;k++)kMonitor(-89.4+k*1.6,1.05,-26.9,'s',[MT.dash,MT.code,MT.scope][k],.5);for(let i=0;i<2;i++){box(-84.9+i*.95,1.05,-27.2,-84.05+i*.95,1.13,-26.6,K.k,{col:false});for(let j=0;j<9;j++)box(-84.85+i*.95+j*.085,1.13,-27.1+.1*hsh(i,j),-84.82+i*.95+j*.085,1.15,-27+.1*hsh(i,j),MT.glow([MINT,CORAL,BUTTER][j%3],1.3),{col:false})}
 // light: a box truss over the stage with a row of heads, felt rafts and long lines over the seats, dots down the aisles
 kTruss([-103,8.7,-58.9],[-71,8.7,-58.9],.4);for(const x of[-102,-87,-72])kTube([[x,8.9,-58.9],[x,L2-.45,-58.9]],.02,K.st,4);for(let i=0;i<9;i++)kHead(-101+i*3.5,8.5,-58.9,[-87+(i-4)*1.6,1.2,-59.5],i%3===1?'#8fb4ff':'#fff0d8');
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)kRaft(-107+i*11,-51.5+j*8.6,-98.6+i*11,-45.4+j*8.6,9.5,['#24345e','#3f66b0','#2f4a86'][(i+j)%3],j%2?0:SKY);
 for(const x of[-95,-87,-79])addLight(x,8,-56,[1,.94,.86],15,.95);
 for(const z of[-48,-38,-30])for(const x of[-100,-87,-74])kLine(x-2.6,z+1.4,x+2.6,z+1.4,9.1,L2-.45,'#f4f2ff',13,.6);
 for(let z=-50;z<-28;z+=3)for(const x of[-87,-107.4,-67.6])box(x-.1,0,z-.02,x+.1,.012,z+.02,MT.glow(SKY,1.4),{col:false});
 sFloor(X0,Z0,X1,Z1,L2,K.pol,[],.45,MT.acou);mr(X0,Z0,X1,Z1,0,'Hall C');
 /* ---- Level 2: the Badge Lab ---- */
 {const y=L2;sCeil(X0,Z0,X1,Z1,16.1,MT.ceil);
  // eight benches under cable trays, a stool and a lamp at every place, and somebody's half-finished badge at most of them
  for(let r=0;r<4;r++){const z=-58+r*8;for(const[a,b]of[[-106,-90],[-86,-70]]){box(a,y+.84,z-.6,b,y+.9,z+.6,K.oak,{col:false,b:1});colBox(a,z-.6,b,z+.6,y,y+.9);for(const x of[a+.15,(a+b)/2,b-.15])for(const q of[-.5,.5])box(x-.03,y,z+q-.03,x+.03,y+.84,z+q+.03,K.st,{col:false});box(a+.1,y+.12,z-.03,b-.1,y+.16,z+.03,K.st,{col:false});
    box(a+.2,y+.9,z-.05,b-.2,y+1.32,z+.05,MT.fabric(['#3f8f78','#e07a5a'][r%2]),{col:false});kTray('h',a,b,z,y+3.1,.36);kLine(a+.6,z,b-.6,z,y+2.5,y+3.1,'#f4faff',7,.5,2);for(const x of[a+1,b-1])kTube([[x,y+3.15,z],[x,y+5,z]],.012,K.k,3);
    for(let k=0;k<6;k++){const x=a+1.4+k*2.64,s=k%2?1:-1,q=z+s*.34,h=hsh(x,z);box(x-.2,y+.9,q-.14,x+.2,y+.904,q+.14,MT.plain('#2f7f64'),{col:false});if(h<.7){kDisc(x-.02,y+.93,q,.075,MT.gloss([CORAL,BUTTER,MINT,LILAC][k%4]),16);kLathe(x-.02,y+.905,q,[[0,.075],[.025,.075]],MT.gloss('#1d1138'),12);kDisc(x+.02,y+.935,q-.02*s,.012,MT.glow(MINT,2),6)}box(x+.32,y+.9,q-.09,x+.5,y+1.02,q+.09,K.st,{col:false});kDisc(x+.41,y+1.022,q,.03,MT.glow('#ff9a4a',1.4),8);kTube([[x+.41,y+1.02,q],[x+.36,y+1.12,q+.02*s],[x+.26,y+1.2,q+.04*s]],.007,MT.gloss('#ffb03a'),4);kStool(x,z+s*1.05,.62,MT.fabric(['#2b1d57','#ff8a94','#3f8f78'][Math.floor(h*3)]),y);if(k%3===1)kTube([[x-.45,y+.9,q],[x-.5,y+1.25,q],[x-.25,y+1.45,q-.02*s]],.009,K.k,4),kLathe(x-.25,y+1.4,q-.02*s,[[0,.075],[.05,.05],[.07,.015]],MT.gloss(CORAL),12),kDisc(x-.25,y+1.402,q-.02*s,.068,MT.glow('#fff0d8',1.6),12,1)}}}
  kDress('h',Z0,1,-109.6,-64.4,y,{m:MT.pegs,y0:.95,y1:2.9,led:MINT});kDress('v',X0,1,Z0+.4,Z1-.4,y,{m:K.oak,y1:2.9,led:MINT});kLED('h',Z0+.26,1,-74,9,y+1.1,4.5,MT.scoreBig,12,.5);kSuper('h',Z0+.2,1,-93,17,y+3.2,1.6,'BADGE LAB',MINT);
  for(let i=0;i<5;i++)kRackUnit(-108.4+i*.7,-62.2,'s',y);for(let i=0;i<4;i++)kWhiteboard('v',X0+.25,1,-54+i*8,3.2,y+.95,1.7,i);kLockers('v',X0+.25,1,-30,-25.4,y);kBins('v',X0+.25,1,-60.6,y);
  for(const[x,z]of[[-68,-60],[-68,-28],[-108,-34]])kPlant(x,z,1.4,y,'#efeaf4');kFins(X0+1,Z0+.6,X1-1,Z1-.6,16.1,{gap:1.5,h:.42,m:mt('white','#d9d2e4',.5,0,{r:.7}),wave:.4});
  for(const z of[-56,-44,-32])for(const x of[-98,-78])addLight(x,15,z,[.95,.97,1],11,.7);
  mr(X0,Z0,X1,Z1,y,'Badge Lab','#1a3a2a')}
 // outside: cladding over the west wall onto the lane (the bar terrace sits against it), the roof
 skin('v',X0-.02,Z0,Z1,0,16.5,MT.clad,-1,[]);box(X0-.5,16.5,Z0,X0,17.4,Z1,MT.clad,{col:false});floorQ(X0,Z0,X1,Z1,16.52,MT.gravel);
}
/* ================= THE RING ================= */
function buildRing(){
 const W=wallLine,GL=MT.glass,WC=MT.wallCon,CC=MT.carpetCon,CG=MT.carpetGallery,CH=MT.chrome,K=dr(),T=K.tc;
 const mr=(x0,z0,x1,z1,y,n,c)=>(MAPR.con=MAPR.con||[]).push({x0,z0,x1,z1,y,n,c:c||'#5a2a4a'});
 // ground floors: the con's terrazzo round the glass, its carpet under the balcony where people stop and stand
 sFloor(-60,-60,52,-50,0,T);sFloor(-64,-24,-60,30,0,T);sFloor(-60,-50,-50,20,0,T);sFloor(40,-50,52,20,0,T);sFloor(-60,20,52,30,0,T);
 sFloor(-64,-64,56,-60,0,CC);sFloor(-64,-60,-60,-24,0,CC);sFloor(52,-60,56,34,0,CC);sFloor(-64,30,52,34,0,CC);
 for(const[a,b,c,d]of[[-60,-60.06,52,-60],[-60.06,-60,-60,-24],[52,-60,52.06,30],[-60,30,52,30.06]])floorQ(a,b,c,d,.004,K.st);
 // outer walls, one level at a time (doors at the same spot on different levels need separate runs)
 const lv=[[0,L1],[L1,L2-L1],[L2,16.5-L2]];
 for(const[y,h]of lv){W('h',-64,-64,56,y,h,WC,1);W('h',34,-64,56,y,h,WC,-1)}
 W('v',56,-54,20,0,L1,WC,-1);for(const y of[L1,L2]){W('v',56,-54,20,y,1,WC,-1);W('v',56,-54,20,y+1,(y===L1?L2:16.5)-y-1,GL,-1)}
 // Level 2 has no south-east concourse beyond it: the ring's end wall there, glazed above like the rest
 W('v',56,20,34,L2,1,WC,-1);W('v',56,20,34,L2+1,16.5-L2-1,GL,-1);
 // inner glass to the courtyard, both storeys
 for(const[y,h]of[[0,L2],[L2,16.5-L2]]){gwall('h',-50,-50,40,y,h,-1);gwall('h',20,-50,40,y,h,1);gwall('v',-50,-50,20,y,h,-1);gwall('v',40,-50,20,y,h,1)}
 // Level 1 balcony along the outer walls, and the L2 floor over the whole ring (its underside is the ring's ceiling)
 const BAL=[[-64,-64,56,-60],[52,-60,56,34],[-64,30,52,34],[-64,-60,-60,30]];
 for(const r of BAL)sFloor(r[0],r[1],r[2],r[3],L1,CG,[],.45,MT.ceilDark);
 sFloor(-64,-64,56,-50,L2,CG,[],.45,MT.acou);sFloor(-64,-50,-50,20,L2,CG,[],.45,MT.acou);sFloor(40,-50,56,20,L2,CG,[[46,-10,50,0]],.45,MT.acou);sFloor(-64,20,56,34,L2,CG,[],.45,MT.acou);
 sCeil(-64,-64,56,-50,16.1,MT.acou);sCeil(-64,-50,-50,20,16.1,MT.acou);sCeil(40,-50,56,20,16.1,MT.acou);sCeil(-64,20,56,34,16.1,MT.acou);
 // balcony railings
 railing(-60,-60,10,-60,L1,{m:CH,glass:GL});railing(14,-60,52,-60,L1,{m:CH,glass:GL});railing(52,-60,52,0,L1,{m:CH,glass:GL});railing(50,0,52,0,L1,{m:CH,glass:GL});railing(52,3,52,30,L1,{m:CH,glass:GL});railing(-60,30,52,30,L1,{m:CH,glass:GL});railing(-60,-60,-60,30,L1,{m:CH,glass:GL});
 // stairs: ground -> balcony in Ring North (landing at the west end), balcony -> Level 2 in Ring East
 stairs(14,-59.5,26,-55.5,0,L1,'x-',CC,{nose:MT.plain('#ffd166'),sides:1});sFloor(10,-60,14,-55.5,L1,CG,[],.45,MT.ceilDark);railing(26,-55.5,14,-55.5,0,{y2:L1,m:CH,glass:GL});railing(10,-55.5,14,-55.5,L1,{m:CH,glass:GL});railing(10,-60,10,-55.5,L1,{m:CH,glass:GL});railing(26,-59.5,14,-59.5,0,{y2:L1,m:CH});
 box(14,0,-59.62,26,L1-.45,-59.52,MT.clad,{col:false});colBox(14,-59.5,15.5,-55.5,0,3);
 stairs(46,-10,50,0,L1,L2,'z-',CG,{nose:MT.plain('#ffd166'),solid:false});stairShell(46,-10,50,0,L1,L2,'z-',MT.clad,.35);sFloor(46,0,52,3,L1,CG,[],.45,MT.ceilDark);railing(46,0,46,-10,L1,{y2:L2,m:CH,glass:GL});railing(50,0,50,-10,L1,{y2:L2,m:CH});railing(46,3,52,3,L1,{m:CH,glass:GL});railing(46,0,46,3,L1,{m:CH,glass:GL});
 railing(46,-10,46,0,L2,{m:CH,glass:GL});railing(50,-10,50,0,L2,{m:CH,glass:GL});railing(46,0,50,0,L2,{m:CH,glass:GL});
 // lights: big drum pendants in the double-height ring, downlights under the balcony and on Level 2
 {const H=(x,z,rng,int,c,i)=>{const R=1.35+.5*hsh(x,z),y=8.3+1.1*hsh(z,x);kHalo(x,y,z,R,{w:.1,h:.16,col:'#fff0e4',k:1.8,in:1,top:L2-.45,n:24});if(i%2)kHalo(x+.3,y+.75,z+.2,R*.62,{w:.08,h:.13,col:c,k:1.8,in:1,top:L2-.45,n:18});addLight(x,L2-2.6,z,[1,.94,.93],rng,int)};let i=0;
  for(let x=-56;x<=50;x+=12)H(x,-55.5,17,1,CORAL,i++);for(const z of[-44,-28,8])H(44,z,14,.85,BUTTER,i++);for(let x=-56;x<=34;x+=12)H(x,26,14,.85,MINT,i++);for(let z=-44;z<=14;z+=10)H(-57,z,12,.8,LILAC,i++)}
 // felt rafts between the hoops; round columns carry the balcony, each side of the Ring in its own colour
 for(let x=-50;x<50;x+=12)kRaft(x-1.9,-58.2,x+1.9,-52.2,9.85,['#d8566a','#f0c9b0','#7a4a86'][Math.abs(x/12|0)%3]);for(let x=-50;x<36;x+=12)kRaft(x-1.9,22.6,x+1.9,28.6,9.85,['#4f9f84','#cfe3c4','#2f6a78'][Math.abs(x/12|0)%3]);for(let z=-39;z<12;z+=10)kRaft(-59,z-1.6,-53,z+1.6,9.85,['#7a68b8','#c9bfe6','#4a3f86'][Math.abs(z/10|0)%3]);for(const z of[-36,16])kRaft(42,z-1.6,48,z+1.6,9.85,'#e8b04a');
 for(const x of[-52,-40,-28,-16,-4,8,32,44])kCol(x,-59.62,0,L2-.45,.3,0,CORAL);for(const x of[-49,-25,-13,17,29,41])kCol(x,29.62,0,L2-.45,.3,0,MINT);for(const z of[-48,-30,-18,14,26])kCol(51.62,z,0,L2-.45,.3,0,BUTTER);for(const z of[-52,-36,-24,-12,0,12,24])kCol(-59.62,z,0,L2-.45,.3,0,LILAC);
 for(let x=-60;x<=52;x+=8)downl(x,L1-.45,-62,'#ffe0d0',7,.45);for(let x=-60;x<=50;x+=8)downl(x,L1-.45,32,'#ffe0d0',7,.45);for(let z=-56;z<=28;z+=8)downl(54,L1-.45,z,'#ffe0d0',7,.45);for(let z=-52;z<=28;z+=8)downl(-62,L1-.45,z,'#ffe0d0',7,.45);
 for(let x=-56;x<=50;x+=10)kLine(x-1.9,-57,x+1.9,-57,15.1,16.1,'#f6f2ff',12,.65);for(let x=-56;x<=50;x+=10)kLine(x-1.9,27,x+1.9,27,15.1,16.1,'#f6f2ff',12,.65);for(let z=-44;z<=14;z+=10)kLine(48,z-1.9,48,z+1.9,15.1,16.1,'#f6f2ff',12,.65);for(let z=-48;z<=14;z+=10)kLine(-57,z-1.9,-57,z+1.9,15.1,16.1,'#f6f2ff',12,.65);
 // hung under the gallery, above head height: they used to run up through the Level 1 walkway, where you walked through them
 [[-40,-55.2,CORAL,'TALKS'],[-14,-55.2,MINT,'20 YEARS'],[20,-53,SKY,'BE KIND'],[34,-55.2,BUTTER,'HACK'],[44,-36,'#ff8fc8','BUILD'],[44,14,LILAC,'BREAK'],[30,25,'#2bd9ea','DRESS UP'],[0,25,'#ff9a5c','EAT'],[-30,25,'#9be36b','NAP']].forEach(([x,z,c,t],i)=>kBanner(x,z,3.3,7.2,1.3,i>3&&i<6?'s':'w',bannerM(t,'ctrl+alt+con',c,PAL.plum,i)));
 // cladding between the doors, one timber or felt to a side, with the side's colour run along the top of it
 kDress('h',-64,1,-64,56,0,{m:K.oak,y1:2.8,led:CORAL,foot:CORAL});kDress('v',56,-1,-54,33.8,0,{m:K.slat,y1:2.8,led:BUTTER,foot:BUTTER});kDress('h',34,-1,-63.8,55.8,0,{m:MT.fabric('#5fae92'),y1:2.8,d:.06,led:MINT,foot:MINT});kDress('v',-64,1,-63.8,-24,0,{m:MT.fabric('#8a78cc'),y1:2.8,d:.06,led:LILAC,foot:LILAC});
 kDress('h',-64,1,-64,56,L1,{m:MT.fabric('#c8566a'),y1:2.6,d:.06});kDress('h',34,-1,-63.8,55.8,L1,{m:MT.fabric('#4f9f84'),y1:2.6,d:.06});kDress('v',-64,1,-63.8,-24,L1,{m:MT.fabric('#7a68b8'),y1:2.6,d:.06});
 kDress('h',-64,1,-64,56,L2,{m:K.oak,y1:2.9,led:CORAL});kDress('h',34,-1,-63.8,55.8,L2,{m:K.oak,y1:2.9,led:MINT});kDress('v',-64,1,-63.8,34,L2,{m:K.slat,y1:2.9,led:LILAC});
 // what's through each door, in letters you can read from the far side of the courtyard
 {const P=PAL,N=(x,w,y,h,t,c)=>kSuper('h',-63.8,1,x,w,y,h,t,c),Q=(x,w,y,h,t,c)=>kSuper('h',33.8,-1,x,w,y,h,t,c),E=(z,w,y,h,t,c)=>kSuper('v',55.8,-1,z,w,y,h,t,c),A=(z,w,y,h,t,c)=>kSuper('v',-63.8,1,z,w,y,h,t,c);
  N(-55,7,3.85,1.05,'HALL A',CORAL);N(45,7,3.85,1.05,'HALL A',CORAL);N(-17.5,20,L1+2.9,2,'HALL A',CORAL);N(7.5,16,L1+2.9,2,'LEVEL 1',P.paper);N(-46,18,L1+2.9,2,'NORTH',CORAL);N(-17.5,16,L2+3.1,1.5,'HALL A',CORAL);N(38,22,L2+3.1,1.5,'CON OPS →',P.paper);N(-46,16,L2+3.1,1.5,'NORTH',CORAL);N(30,9,3.2,1.3,'VILLAGES →',MINT);
  N(-62,1.5,2.86,.34,'STAFF',P.paper);N(53,2,2.86,.4,'STAFF',P.paper);
  E(-24,14,3.1,1.7,'EXPO',BUTTER);E(-46.5,6,3.1,1.3,'EXPO',BUTTER);E(2,8,3.1,1.7,'EXPO',BUTTER);E(26,12,3.1,1.5,'EAST',BUTTER);
  Q(-37,6,4.35,.6,'FOOD COURT','#ffb27a');Q(5,5.6,4.4,.55,'COSPLAY','#2bd9ea');Q(35,4.4,3.75,.9,'COSPLAY','#2bd9ea');Q(53,3.6,3.75,.9,'CHILL',LILAC);Q(-52,14,3.1,1.7,'SOUTH',MINT);Q(20,12,3.1,1.7,'SOUTH',MINT);Q(-10,20,L1+2.9,2,'SOUTH',MINT);Q(30,18,L1+2.9,1.8,'LEVEL 1',P.paper);Q(53,3.4,L1+2.85,.7,'SHH, QUIET ROOM',LILAC);Q(-37,9,L2+3.15,1.2,'SKY GARDEN','#9be36b');Q(0,18,L2+3.1,1.5,'SOUTH',MINT);
  A(-44,4.4,3.75,.95,'HALL C',SKY);A(-30,4.4,3.75,.95,'HALL C',SKY);A(-50,16,L1+2.9,2,'WEST',LILAC);A(-37,3.6,L2+3.15,.9,'BADGE LAB',MINT);A(-10,18,L2+3.1,1.5,'WEST',LILAC)}
 kSign(55.72,L1+3.5,1.5,5,.6,'w','VILLAGES, LEVEL 1',PAL.plum,MINT);kSign(-37,L1+4.45,33.78,6,.5,'n','FOOD COURT TERRACE',PAL.plum,'#ffb27a');
 for(const[o,f,s,c,i]of[['h',-63.75,1,-20,4],['h',-63.75,1,25.4,2],['v',55.75,-1,-24,3],['h',33.74,-1,-20,1],['h',33.74,-1,25,5],['v',55.75,-1,12,4],['h',-63.75,1,-18.6,3],['h',-63.75,1,-41,5],['h',33.74,-1,-46,2]])kLightbox(o,f,s,c,1,.95,1.42,MT.poster(i));
 kLED('h',-63.75,1,-35,10,1,2.5,MT.lumenbanner,8,.4);kLED('h',33.74,-1,-10,8,1.1,2,MT.keyscreen,8,.4);
 for(const x of[-44,-28,-2,34])kSeatBench(x,-61.1,2.8,'x',0,{led:CORAL});for(const x of[-46,-20,26])kSeatBench(x,31.4,2.8,'x',0,{led:MINT});for(const z of[-40,-16])kSeatBench(53.4,z,2.8,'z',0,{led:BUTTER});
 for(const[x,z]of[[-62,-52],[54,-52],[54,32],[-62,32],[54,18]])kPlant(x,z,1.5,0,'#efeaf4');for(const[x,z]of[[-52,-22],[-52,17.6],[42,-48],[-48,22]])kPotTree(x,z,0,.62,.6,3.7,1.05);
 for(const[x,f]of[[-49,1],[0,1],[37,1]])kBins('h',-63.75,1,x,0);kBins('h',33.74,-1,-28,0);kBins('v',55.75,-1,-29,0);kTotem(-52,-53,'s',0,MT.screenSide,CORAL,MT.mapBoard);kTotem(44,-52.6,'s',0,MT.mapBoard,BUTTER,MT.screenSide);kTotem(43,23,'n',0,MT.mapBoard,MINT,MT.screenSide);
 // charging posts: a round table at standing height with a hoop of light over it
 for(const[x,z]of[[-10,-61],[20,31],[53,-25]]){kLathe(x,0,z,[[0,.3],[.04,.3],[.06,.07],[1.02,.07],[1.04,.2]],K.k,16);kLathe(x,1.04,z,[[0,.42],[.04,.42]],K.oak,22);kDisc(x,1.08,z,.42,K.oak,22);kLathe(x,1.08,z,[[0,.09],[.3,.09]],K.k,12);kDisc(x,1.38,z,.09,MT.glow(MINT,1.9),12);for(let i=0;i<4;i++){const a=i*1.571+.4;kTube([[x+Math.cos(a)*.09,1.2,z+Math.sin(a)*.09],[x+Math.cos(a)*.24,1.12,z+Math.sin(a)*.24],[x+Math.cos(a)*.3,1.09,z+Math.sin(a)*.3]],.006,MT.gloss('#fff'),3);box(x+Math.cos(a)*.31-.04,1.08,z+Math.sin(a)*.31-.07,x+Math.cos(a)*.31+.04,1.092,z+Math.sin(a)*.31+.07,MT.gloss([CORAL,'#1d1b24',SKY,'#1d1b24'][i]),{col:false})}colBox(x-.4,z-.4,x+.4,z+.4,0,1.1)}
 // Level 2: a slow wave of fins over the walk, benches along the glass over the courtyard
 kFins(-62,-63.4,54,-50.6,16.1,{gap:1.6,h:.5,m:mt('white','#e2dcea',.5,0,{r:.7}),wave:.33});kFins(-62,20.6,54,33.4,16.1,{gap:1.6,h:.5,m:mt('white','#e2dcea',.5,0,{r:.7}),wave:.33});kFins(-63.4,-49,-50.6,19,16.1,{gap:1.6,h:.5,along:'x',m:mt('white','#e2dcea',.5,0,{r:.7}),wave:.33});kFins(40.6,-49,55.4,19,16.1,{gap:1.6,h:.5,along:'x',m:mt('white','#e2dcea',.5,0,{r:.7}),wave:.33});
 for(const z of[-40,-14,6])kSeatBench(-53.3,z,2.8,'z',L2,{led:LILAC});for(const[x,z]of[[-52,-26],[-52,-2],[42,-44],[42,10],[-30,-52],[6,-52],[-30,22],[16,22]])kPlant(x,z,1.45,L2,'#efeaf4');
 mr(-64,-64,56,-50,0,'North Ring');mr(-64,-50,-50,20,0,'West Ring');mr(40,-50,56,20,0,'East Ring');mr(-64,20,56,34,0,'South Ring');
 for(const r of BAL)mr(r[0],r[1],r[2],r[3],L1,'','#3a2a4a');mr(10,-60,14,-55.5,L1,'','#3a2a4a');mr(46,0,52,3,L1,'','#3a2a4a');
 mr(-64,-64,56,-50,L2,'Level 2 · Ring','#3a2a4a');mr(-64,-50,-50,20,L2,'','#3a2a4a');mr(40,-50,56,20,L2,'','#3a2a4a');mr(-64,20,56,34,L2,'','#3a2a4a');
}
/* ================= THE COURTYARD (open sky) ================= */
function buildCourtyard(){
 const cy=(x0,z0,x1,z1,m)=>{floorQ(x0,z0,x1,z1,0,m);surf(x0,z0,x1,z1,0)};
 const AX0=-14,AZ0=-24,AX1=4,AZ1=-6,K=dr(),SL=mt('slate',0,.5,0,{r:.7}),ST=MT.lime; // the sunken amphitheatre
 for(const r of rectsMinus(-50,-50,40,20,[[AX0,AZ0,AX1,AZ1]]))cy(r[0],r[1],r[2],r[3],MT.grass);
 {const ring=[AX0-2,AZ0-2,AX1+2,AZ1+2],P=[[-50,-16,AX0-2,-14],[AX1+2,-16,20,-14],[22,-16,40,-14],[-6,-50,-4,AZ0-2],[-6,AZ1+2,-4,20],[20,-50,22,20]];
  for(const r of P)floorQ(r[0],r[1],r[2],r[3],.015,SL);for(const r of rectsMinus(ring[0],ring[1],ring[2],ring[3],[[AX0,AZ0,AX1,AZ1]]))floorQ(r[0],r[1],r[2],r[3],.015,SL)}
  // a terrace of the same slate all round the glass, edged in steel; low planting against the building
  for(const r of[[-50,-50,-6,-47.6],[-4,-50,20,-47.6],[22,-50,40,-47.6],[-50,17.6,-6,20],[-4,17.6,20,20],[22,17.6,40,20],[-50,-47.6,-47.6,-16],[-50,-14,-47.6,17.6],[37.6,-47.6,40,-16],[37.6,-14,40,17.6]])floorQ(r[0],r[1],r[2],r[3],.012,SL);for(const r of[[-47.6,-47.64,37.6,-47.6],[-47.6,17.6,37.6,17.64],[-47.64,-47.6,-47.6,17.6],[37.6,-47.6,37.64,17.6]])floorQ(r[0],r[1],r[2],r[3],.018,K.st);
 (MAPR.con=MAPR.con||[]).push({x0:-50,z0:-50,x1:40,z1:20,y:0,n:'Courtyard',c:'#2a4a2a'});
 // the amphitheatre: three steps down to a paved ring round the fountain
 {const m=ST,ms=ST;for(let k=0;k<3;k++){const i=k*1.5,y=-(k+1)*.4,a=AX0+i,b=AZ0+i,c=AX1-i,d=AZ1-i;
   for(const r of[[a,b,c,b+1.5],[a,d-1.5,c,d],[a,b+1.5,a+1.5,d-1.5],[c-1.5,b+1.5,c,d-1.5]]){floorQ(r[0],r[1],r[2],r[3],y,ms);surf(r[0],r[1],r[2],r[3],y)}
   quad([a,y,b],[c,y,b],[c,y+.4,b],[a,y+.4,b],m,1,1);quad([c,y,d],[a,y,d],[a,y+.4,d],[c,y+.4,d],m,1,1);quad([a,y,d],[a,y,b],[a,y+.4,b],[a,y+.4,d],m,1,1);quad([c,y,b],[c,y,d],[c,y+.4,d],[c,y+.4,b],m,1,1);
   // an oak seat along the edge of each step, and a warm line under its nose
   const u=y+.4;for(const[p,q,r,s]of[[a+1.6,b-.52,c-1.6,b-.04],[a+1.6,d+.04,c-1.6,d+.52]])box(p,u,q,r,u+.045,s,K.oak,{col:false});for(const[p,q,r,s]of[[a-.52,b+1.6,a-.04,d-1.6],[c+.04,b+1.6,c+.52,d-1.6]])box(p,u,q,r,u+.045,s,K.oak,{col:false});
   const g=MT.glow('#ffd9a8',1.5);box(a,u-.05,b,c,u-.03,b+.012,g,{col:false,b:1});box(a,u-.05,d-.012,c,u-.03,d,g,{col:false,b:1});box(a,u-.05,b,a+.012,u-.03,d,g,{col:false,b:1});box(c-.012,u-.05,b,c,u-.03,d,g,{col:false,b:1})}
  const fx=(AX0+AX1)/2,fz=(AZ0+AZ1)/2;floorQ(AX0+4.5,AZ0+4.5,AX1-4.5,AZ1-4.5,-1.2,SL);surf(AX0+4.5,AZ0+4.5,AX1-4.5,AZ1-4.5,-1.2);
  // the fountain: a wide turned basin, a stem, two bowls
  kLathe(fx,-1.2,fz,[[0,2.3],[.08,2.4],[.14,2.28],[.5,2.42],[.58,2.52],[.66,2.5],[.66,2.2],[.3,2.14]],ST,40);kDisc(fx,-.62,fz,2.18,Object.assign({},MT.pond),36);kLathe(fx,-1,fz,[[0,.7],[.3,.5],[.5,.3],[1.2,.2],[1.5,.24],[1.62,.6],[1.74,1.15],[1.8,1.2],[1.8,1.08],[1.7,.6]],ST,26);kDisc(fx,.76,fz,1.1,MT.pond,26);kLathe(fx,.7,fz,[[0,.24],[.2,.13],[.7,.1],[.86,.2],[.96,.52],[1,.55],[1,.48],[.93,.2]],ST,20);kDisc(fx,1.67,fz,.5,MT.pond,18);kLathe(fx,1.62,fz,[[0,.09],[.2,.06],[.3,.1],[.4,.05],[.46,0]],ST,12);colBox(fx-2.3,fz-2.3,fx+2.3,fz+2.3,-1.2,-.5);
  vfx('steam',{b0:[fx,1.7,fz],n:26,size:.5,col:[.85,.95,1],op:.3,sp:2.6});for(let i=0;i<6;i++){const a=i*1.047;kDisc(fx+Math.cos(a)*1.75,-.6,fz+Math.sin(a)*1.75,.09,MT.glow('#a8e0ff',2.2),10)}addLight(fx,.6,fz,[.6,.85,1],10,1)}
 // the big tree and its bench
 {const tx=24,tz=-34;kTree(tx,tz,0,10.2,5,{tr:.52,nb:9,n:16,cs:.42,nc:1});colBox(tx-.75,tz-.75,tx+.75,tz+.75,0,6);for(let i=0;i<5;i++){const a=i*1.257+.5;kTube([[tx+Math.cos(a)*1.5,-.06,tz+Math.sin(a)*1.5],[tx+Math.cos(a)*.95,.14,tz+Math.sin(a)*.95],[tx+Math.cos(a)*.4,.75,tz+Math.sin(a)*.4]],[.07,.17,.24],mt('bark',0,1,0,{r:.95}),7)}
  kDisc(tx,.02,tz,3.3,SL,40);kDisc(tx,.03,tz,1.75,MT.plain('#2e2018'),28);for(let i=0;i<4;i++)kHalo(tx,.38,tz,2.05+i*.15,{w:.135,h:.07,n:36,m:K.oak,col:'#c99a68',k:.3});kLathe(tx,0,tz,[[0,2.42],[.37,2.42]],ST,34);kLathe(tx,0,tz,[[.37,2.12],[0,2.12]],ST,30);kLathe(tx,.33,tz,[[0,2.44],[.02,2.44]],MT.glow('#ffd9a8',1.6),36);
  for(const q of[[-2.65,-1.1,2.65,1.1],[-1.1,-2.65,1.1,2.65],[-2,-2,2,2]])colBox(tx+q[0],tz+q[1],tx+q[2],tz+q[3],0,.45);for(let i=0;i<4;i++){const a=i*1.571+.6;kLathe(tx+Math.cos(a)*1.55,.03,tz+Math.sin(a)*1.55,[[0,.08],[.12,.08]],K.k,10);kDisc(tx+Math.cos(a)*1.55,.152,tz+Math.sin(a)*1.55,.07,MT.glow('#ffd98a',2.2),10)}
  for(let i=0;i<9;i++){const a=i*.698+.2,r=2+hsh(i,3)*1.6,y=4.4+hsh(i,7)*1.2;kTube([[tx+Math.cos(a)*r,y+1.4,tz+Math.sin(a)*r],[tx+Math.cos(a)*r,y,tz+Math.sin(a)*r]],.006,K.k,3);kGlobeLamp(tx+Math.cos(a)*r,y-.16,tz+Math.sin(a)*r,.13+.05*hsh(i,1),'#ffdca0')}addLight(tx,3.6,tz+3,[1,.85,.6],10,.8)}
 // trees, lamps with string lights between them, picnic tables, planters
 for(const[x,z]of[[-40,-40],[-40,10],[30,10],[8,-42],[-30,-6],[10,6]])tree(x,z);
 const LP=[[-44,-44],[-44,14],[34,14],[34,-44],[-24,-30],[14,-2],[-26,6],[4,-34]];for(const[x,z]of LP)lamp(x,z,0,'#ffd98a');
 for(const[a,b]of[[0,4],[1,6],[2,5],[3,7],[4,7],[5,6]]){const p=LP[a],q=LP[b];kFestoon([p[0],3.45,p[1]],[q[0],3.45,q[1]],Math.round(Math.hypot(p[0]-q[0],p[1]-q[1])/1.15),.7,'#ffd98a');addLight((p[0]+q[0])/2,2.9,(p[1]+q[1])/2,[1,.8,.52],11,.55)}
 for(const[x,z,c]of[[-34,-24,CORAL],[-34,-2,BUTTER],[12,-20,0],[30,-10,MINT],[-18,12,0]]){for(let i=0;i<5;i++)box(x-1.2,.72,z-.4+i*.162,x+1.2,.765,z-.4+i*.162+.148,K.oak,{col:false,b:1});colBox(x-1.2,z-.4,x+1.2,z+.4,0,.76);for(const s of[-1,1]){for(const q of[-.075,.085])box(x-1.2,.42,z+s*.75+q-.072,x+1.2,.46,z+s*.75+q+.07,K.oak,{col:false,b:1});colBox(x-1.2,z+s*.75-.15,x+1.2,z+s*.75+.15,0,.46)}
  for(const dx of[-.88,.88]){for(const s of[-1,1])kBeam([x+dx,0,z+s*.72],[x+dx,.72,z+s*.2],.07,.05,K.k);box(x+dx-.03,.38,z-.8,x+dx+.03,.42,z+.8,K.k,{col:false,b:1});box(x+dx-.03,.68,z-.36,x+dx+.03,.72,z+.36,K.k,{col:false,b:1})}if(c)kParasol(x,z,0,1.7,c,'#fbf7ff');else kLathe(x,.765,z,[[0,.05],[.12,.07],[.12,.06]],MT.gloss('#fbf7ff'),10)}
 for(const[x0,z0,x1,z1]of[[-48,-26,-46,-18],[38,-31,39.4,-20],[-20,18,-10,19.4],[-46.6,-49.6,-30,-48.4],[-22,-49.6,-14,-48.4],[2,-49.6,16,-48.4],[26,-49.6,37,-48.4],[-49.6,4,-48.4,16],[24,18.4,37,19.6],[-46,18.4,-34,19.6]])kPlanter(x0,z0,x1,z1,.5,0,K.k);
 for(const[x,z]of[[-9,-49.4],[-26,19],[36,-2]])kBins('h',z+(z<0?-.4:.4),z<0?1:-1,x,0);
 // what the Ring spills out through its glass after dark
 for(const[x,z]of[[-46,-38],[-46,-8],[-46,8],[36,-38],[36,-14],[36,12],[-32,-46],[-12,-46],[14,-46],[-34,16],[-10,16],[12,16]])addLight(x,2.4,z,[.96,.92,1],14,.42);
 // a food truck parked on the paving by Ring East (closed for the night, but lit)
 {const x=31,z=4,c=MT.gloss(CORAL),cr=MT.gloss('#fff4e2');kExt([[x-1.3,z-3.2],[x-1.1,z-3.4],[x+1.1,z-3.4],[x+1.3,z-3.2],[x+1.3,z+2.2],[x+1.15,z+3.4],[x-1.15,z+3.4],[x-1.3,z+2.2]],.42,1.25,c,c,{sm:1});kExt([[x-1.3,z-3.2],[x-1.1,z-3.4],[x+1.1,z-3.4],[x+1.3,z-3.2],[x+1.28,z+1.9],[x+1.05,z+2.5],[x-1.05,z+2.5],[x-1.28,z+1.9]],1.25,3,cr,cr,{sm:1});kSoft(x-1.34,2.98,z-3.45,x+1.34,3.16,z+2.5,.08,c,{b:1});colBox(x-1.3,z-3.4,x+1.3,z+3.4,.4,3.2);
  kExt([[x-1.05,z+2.4],[x+1.05,z+2.4],[x+1.02,z+2.9],[x-1.02,z+2.9]],1.25,2.3,MT.gloss('#16202c'),c);box(x-1.32,.98,z-3.2,x+1.32,1.04,z+2.2,cr,{col:false});
  // the hatch: a lit galley behind a counter, under a striped awning
  box(x-1.32,1.32,z-2.7,x-1.28,2.52,z+1.5,K.k,{col:false});box(x-1.335,1.36,z-2.64,x-1.315,2.48,z+1.44,MT.glow('#ffd9a0',.75),{col:false});for(let i=0;i<9;i++)kLathe(x-1.36,2,z-2.4+i*.45,[[0,.05],[.14,.055],[.2,.025]],MT.gloss(['#e8543a','#8fc24a','#ffd166','#fff'][i%4]),8);box(x-1.4,1.98,z-2.6,x-1.31,2,z+1.4,K.st,{col:false,b:1});box(x-1.75,1.24,z-2.7,x-1.3,1.29,z+1.5,K.oak,{col:false,b:1});for(let i=0;i<14;i++){const q=z-2.8+i*.315,m=i%2?c:cr;quad([x-1.3,2.62,q],[x-1.3,2.62,q+.315],[x-2.5,2.22,q+.315],[x-2.5,2.22,q],m,1,1);quad([x-2.5,2.21,q],[x-2.5,2.21,q+.315],[x-1.3,2.61,q+.315],[x-1.3,2.61,q],m,1,1);quad([x-2.5,2.04,q],[x-2.5,2.04,q+.315],[x-2.5,2.22,q+.315],[x-2.5,2.22,q],m,1,1);quad([x-2.5,2.04,q+.315],[x-2.5,2.04,q],[x-2.5,2.22,q],[x-2.5,2.22,q+.315],m,1,1)}
  for(const dz of[-2.2,2.2])for(const s of[-1,1]){kTube([[x+s*1.12,.42,z+dz],[x+s*1.36,.42,z+dz]],.42,MT.plain('#1a191f'),16);kTube([[x+s*1.3,.42,z+dz],[x+s*1.375,.42,z+dz]],.24,K.st,14);kDiscX(x+s*1.378,.42,z+dz,.23,K.st,s)}
  kSign(x-1.36,2.66,z-.6,4.2,.34,'w','TACO 2 THE FUTURE',PAL.plum,BUTTER);kSign(x,1.36,z-3.42,2,.6,'n','TACO 2',PAL.plum,BUTTER);for(const s of[-1,1])kLathe(x+s*.78,.7,z+3.4,[[0,.001]],K.k,3),box(x+s*.8-.16,.66,z+3.38,x+s*.8+.16,.84,z+3.42,MT.glow('#fff2d8',1.1),{col:false});addLight(x-2,2.2,z,[1,.88,.66],7,.8);
  box(x-3.4,0,z-2.9,x-2.95,1,z-2.45,K.k);kOnWall('v',x-3.4,-1,z-2.675,.4,.2,.7,mt('menuFood',0,1,0,{r:.8}))}
}
