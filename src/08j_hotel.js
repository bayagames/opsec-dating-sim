/* ============ THE HALCYON HOTEL (its own building, west of the con) ============ */
/* Drawn on its own plan: buildSite places it HX (64 m) west, so plan x -200..-64 stands at world x -264..-128.
   Every coordinate in this file is a plan coordinate; content placed in the world (09a_place) uses world ones.
   Ground: the atrium lobby (plan x -160..-110, z -4..60: reception on the west wall, the grand staircase, the café in
   the south-east corner by the garden glass, a piano, three chandeliers under a skylight 16.5 m up), the Promenade
   along the north (x -200..-64, z -24..-4) with the lift lobby and, at its east end, the doors to the Link (the glazed
   bridge building across the lane to the con), the Bar (x -110..-64) and its terrace in the lane, the Grill and its
   private dining room, the hotel kitchen, and the back rooms behind reception (back office, luggage, back stairs,
   boutique). Level 1: galleries round the atrium, the mezzanine corridor and the Skybridge door, the Grand Ballroom,
   the Lumen Lounge, two meeting rooms, the library. Level 2: galleries, the pool hall, the gym, the spa. */
function buildHotel(){
 const D=door,W=wallLine,LIM=MT.lime,WP=MT.wpan,MAR=MT.marble,CPT=MT.carpetHotel,COF=MT.coffer,BR_=MT.brass,MD=MT.mdark;
 const mr=o=>{(MAPR.con=MAPR.con||[]).push({x0:o.x0,z0:o.z0,x1:o.x1,z1:o.z1,y:o.y||0,n:o.n||'',c:o.c||'#5a4a3a'})};
 /* ---------- doors (before the walls that hold them) ---------- */
 D('v',-110,30,4,3.2);                         // lobby -> the garden (the forecourt between the hotel and the con)
 D('v',-64,-17,6,3.2);D('v',-64,-17,4,3,L1);    // promenade / mezzanine -> the Link and the Skybridge over it
 D('h',-24,-87,6,3.4);D('v',-64,-37,4,3);       // bar from the promenade; bar -> its terrace
 D('h',-24,-123,5,3.2);D('v',-136,-50,2,2.6);D('v',-160,-44,1.6,2.4);D('h',-24,-185,1.6,2.4); // grill, private dining, kitchen pass, kitchen staff door
 D('v',-160,8,1.6,2.4);D('v',-180,4,1.2,2.3);D('v',-160,30,1.6,2.4);D('v',-160,50,4,3.2); // luggage, back office, back stairs, boutique
  // level 1
 D('h',-24,-192,1.5,2.5);D('v',-160,22,2.4,2.7,L1);gap('h',16,-186,2.6,2.6,L1);D('h',-4,-184,1.4,2.4,L1);// washrooms; the lanes, karaoke
 D('h',-24,-95,4,3.4,L1);D('h',-24,-72,2,2.6,L1);D('h',-24,-123,2,2.6,L1);D('h',-24,-185,2.4,2.8,L1);
 D('v',-136,-50,1.6,2.4,L1);
 // level 2
 D('h',-24,-87,3,3,L2);D('h',-24,-123,2,2.6,L2);D('h',-24,-185,2,2.6,L2);D('v',-110,-44,1.6,2.4,L2);
 /* ================= GROUND FLOOR ================= */
 const b4=(a,j)=>a+(j-1.5)*.7;
 // ---- the atrium lobby ----
 // honey stone set with dark green diamonds, and a pale walk from the revolving door to the stairs
 const HON=mt('marble','#c4a273',.25,0,{r:.13}),GRN=mt('marbleDark','#5f8f7c',.25,0,{r:.12});sFloor(-160,-4,-110,60,0,HON);
 {const U=[0,1,0],q=.42;for(let x=-156;x<=-114;x+=4)for(let z=0;z<=56;z+=4){if(x>-139&&x<-131||Math.hypot(x+135,z-38)<6.4)continue;pq([x-q,.003,z],[x,.003,z+q],[x+q,.003,z],[x,.003,z-q],GRN,[U,U,U,U])}
  for(const[a,b]of[[43.6,58.2],[20,32.4]]){floorQ(-138.1,a,-131.9,b,.002,GRN);floorQ(-137.6,a,-132.4,b,.003,BR_);floorQ(-137.55,a,-132.45,b,.0035,mt('marble','#d8c9b2',.25,0,{r:.13}))}}
 // the floor: a dark marble border, brass lines, and a compass rose under the middle chandelier
 for(const[a,b,c,d]of[[-159.2,-3.2,-110.8,-2.2],[-159.2,58.2,-110.8,59.2],[-159.2,-2.2,-158.2,58.2],[-111.8,-2.2,-110.8,58.2]])floorQ(a,b,c,d,.004,MD);
 for(const[a,b,c,d]of[[-158.2,-2.2,-111.8,-2.15],[-158.2,58.15,-111.8,58.2],[-158.2,-2.15,-158.15,58.15],[-111.85,-2.15,-111.8,58.15]])floorQ(a,b,c,d,.005,BR_);
 {const cx=-135,cz=38,U=[0,1,0],dk=mt('marbleDark','#6a8a7a',.25,0,{r:.14});kDisc(cx,.004,cz,5.2,MD,48);kDisc(cx,.006,cz,5.05,BR_,48);kDisc(cx,.008,cz,4.98,MAR,48);kDisc(cx,.01,cz,4.1,dk,48);kDisc(cx,.012,cz,4.02,MAR,48);
  for(let i=0;i<16;i++){const a=i/16*6.28318,r=i%2?2.5:i%4?3.4:4.0,w=i%2?.34:.52,P=(q,t)=>[cx+Math.cos(t)*q,.014+(i%2?0:.002),cz+Math.sin(t)*q];for(const k of[-1,1])pt(P(0,a),P(r,a),P(w,a+k*.3927*(i%2?.5:1)),k>0?(i%2?BR_:MD):(i%2?MD:LIM),[U,U,U])}kDisc(cx,.018,cz,.3,BR_,20);
  // a round table on the rose, and on it the kind of flowers that have their own budget
  kLathe(cx,.01,cz,[[0,.62],[.05,.62],[.09,.4],[.2,.22],[.62,.2],[.7,.5],[.72,.5]],BR_,28);kLathe(cx,.73,cz,[[0,1.35],[.02,1.4],[.06,1.4],[.075,1.36],[.076,0]],GRN,44);colBox(cx-1.1,cz-1.1,cx+1.1,cz+1.1,0,1);
  kLathe(cx,.806,cz,[[0,.2],[.04,.24],[.3,.36],[.5,.33],[.66,.2],[.74,.26],[.76,.24]],MT.gloss('#1f4a44'),26);for(let i=0;i<58;i++){const a=i*2.39996,t=i/58,l=.75+.75*hsh(i,5),e=.35+t*1.05,p=[cx+Math.cos(a)*Math.cos(e)*l,1.55+Math.sin(e)*l*1.15,cz+Math.sin(a)*Math.cos(e)*l],k=i%5;kTube([[cx+Math.cos(a)*.08,1.5,cz+Math.sin(a)*.08],[(cx*2+p[0])/3,1.5+(p[1]-1.5)*.45,(cz*2+p[2])/3],p],.009,MT.plain('#4a6a3a'),4);
   if(k<3){const m=MT.plain(['#f6e4dc','#e88a8a','#f2b86a'][k]);for(let j=0;j<6;j++){const b=j*1.047+i;kSoft(p[0]+Math.cos(b)*.085-.07,p[1]-.04,p[2]+Math.sin(b)*.085-.07,p[0]+Math.cos(b)*.085+.07,p[1]+.09,p[2]+Math.sin(b)*.085+.07,.055,m,{b:1})}}else if(k===3)for(let j=0;j<4;j++)kFrond(p,b4(a,j),.42,.09,.35,.2,MT.leafB,3);else for(let j=0;j<7;j++){const f=j/6;kLathe(p[0]+.05*Math.cos(j*2.4),p[1]-.1+f*.42,p[2]+.05*Math.sin(j*2.4),[[0,.01],[.02,.034],[.05,.02],[.06,0]],MT.plain('#7a5aa8'),6)}}
  for(let i=0;i<4;i++){const a=.6+i*1.6;box(cx+Math.cos(a)*.9-.14,.806,cz+Math.sin(a)*.9-.1,cx+Math.cos(a)*.9+.14,.822+.02*(i%2),cz+Math.sin(a)*.9+.1,MT.plain(['#8a3a3a','#e0d6c0','#24443e','#c9a46a'][i]),{col:false})}addLight(cx,3.6,cz+1.6,[1,.9,.74],6,.7)}
 // trees in stone urns along the walk
 for(const[x,z]of[[-141.6,53.5],[-141.6,46.5],[-130.2,41.4],[-141.6,33.4],[-128.4,33.4]])kPotTree(x,z,0,.72,.78,4.6,1.5,{m:MD});
 W('v',-160,-4,60,0,L1,LIM,1);W('v',-160,-4,60,L1,L2-L1,LIM,1);W('v',-160,-4,60,L2,16.5-L2,LIM,1);
 // the east facade: three storeys of glass onto the garden, stone piers outside, the garden door by the lounge
 W('v',-110,-4,60,0,16.5,MT.glass,-1);for(const z of[1.5,13,24,37,48,58.5])column(-109.6,z,0,16.5,.7,LIM,null);
 // south facade: a three-storey glass wall with stone piers, the revolving door and two side doors
 D('h',60,-135,4.4,3.2);D('h',60,-147,2.4,2.8);D('h',60,-123,2.4,2.8);
 W('h',60,-160,-110,0,16.5,MT.glass,-1);
 for(const x of[-152,-141,-129,-118])column(x,59.7,0,16.5,.7,LIM,null);
 // the revolving door: drum, four leaves, a brass canopy
 {const cx=-135,cz=60;for(let i=0;i<8;i++){const a=i/8*Math.PI;box(cx+Math.cos(a)*2.1-.04,0,cz+Math.sin(a)*.6-.04,cx+Math.cos(a)*2.1+.04,3.1,cz+Math.sin(a)*.6+.04,MT.brass,{col:false})}
  box(cx-2.25,3.1,cz-1.2,cx+2.25,3.35,cz+1.2,BR_,{col:false,b:1});for(const a of[.3,1.1,1.9,2.7])kBeam([cx,1.55,cz],[cx+Math.cos(a)*1.9,1.55,cz+Math.sin(a)*1.1],3.1,.04,MT.glass)}
 // gallery slabs at L1 and L2 (a U round the void), coffered soffits with downlights
 const VOID=[-152,4,-118,60];
 sFloor(-160,-4,-110,60,L1,CPT,[VOID],.45,COF);sFloor(-160,-4,-110,60,L2,CPT,[VOID],.45,COF);
 for(const y of[L1,L2]){railing(-152,60,-152,4,y,{m:BR_,glass:MT.glass});railing(-118,4,-118,60,y,{m:BR_,glass:MT.glass});
  if(y===L1){railing(-152,4,-142.2,4,y,{m:BR_,glass:MT.glass});railing(-127.8,4,-118,4,y,{m:BR_,glass:MT.glass})}else railing(-152,4,-118,4,y,{m:BR_,glass:MT.glass});
  for(const z of[10,22,34,46,56])for(const x of[-156,-114])downl(x,y-.45,z,'#ffe2b0',7,.5);for(const x of[-148,-135,-122])downl(x,y-.45,0,'#ffe2b0',7,.5)}
 // skylight and the ceiling round it
 ceilQ(VOID[0],VOID[1],VOID[2],VOID[3],16.5,MT.glass);for(let x=-152;x<=-118;x+=4.25)box(x-.06,16.2,4,x+.06,16.5,60,MT.plain('#2a2026'),{col:false,b:1});
 for(let z=4;z<=60;z+=7)box(-152,16.2,z-.06,-118,16.5,z+.06,MT.plain('#2a2026'),{col:false,b:1});
 sCeil(-160,-4,-110,60,16.5,COF,[VOID]);
 // three chandeliers down the middle of the atrium
 for(const z of[16,32,48])chandelier(-135,16.4,z,1.6,'#ffe2b0');
 // reception: a long stone counter on the west wall, a brass back wall with the name, the key rack
 {const x0=-157.2,x1=x0+1.4;box(x0,0,13,x1-.06,1.06,32,WP);for(let i=0;i<=10;i++){const z=13.1+i*1.88;box(x1-.06,.1,z-.09,x1+.02,1.0,z+.09,LIM,{col:false})}for(let i=0;i<10;i++){const z=13.19+i*1.88;box(x1-.06,.16,z+.08,x1-.03,.94,z+1.62,MD,{col:false});box(x1-.03,.2,z+.84,x1-.02,.9,z+.86,BR_,{col:false})}
  box(x0,0,12.9,x1+.06,.1,32.1,MD,{col:false});box(x1+.02,.1,12.95,x1+.05,.13,32.05,BR_,{col:false});kSoft(x0-.1,1.06,12.85,x1+.14,1.14,32.15,.02,MD,{b:1});box(x1+.12,.96,13,x1+.13,1.0,32,MT.glow('#ffd9a0',1.3),{col:false});colBox(x0,13,x1,32,0,1.14);
  // behind it: a walnut screen in a brass frame, the house name, the key rack with its tagged keys, two tall lamps
  kWall('v',-160,1,15.5,29.5,.9,4.95,.0,.12,mt('panel',0,.4,0,{r:.5}));for(const z of[15.5,29.42])kWall('v',-160,1,z,z+.08,.9,4.95,.1,.16,BR_);kWall('v',-160,1,15.5,29.5,4.95,5.03,.0,.18,BR_);kWall('v',-160,1,15.5,29.5,.84,.9,.0,.18,BR_);
  kSign(-159.86,3.5,22.5,7,1.0,'e','THE HALCYON','#ffe0a0','#2a1a12');kWall('v',-160,1,18.6,26.4,3.3,3.34,.12,.2,BR_);
  for(let k=0;k<4;k++){kWall('v',-160,1,17.4,27.6,1.26+k*.44,1.29+k*.44,.12,.32,furn().w);if(k<3)for(let i=0;i<12;i++){const z=17.85+i*.85;if(i<12)kWall('v',-160,1,z-.425,z-.405,1.29+k*.44,1.7+k*.44,.12,.32,furn().w);if(hsh(i,k)>.25){kLathe(-159.8,1.36+k*.44,z,[[0,0],[.02,.03],[.1,.026],[.12,.008],[.2,.006]],BR_,7)}if(hsh(k,i)>.6)box(-159.82,1.3+k*.44,z+.12,-159.7,1.42+k*.44,z+.24,MT.plain('#f4efe2'),{col:false})}}
  for(const z of[14.3,30.7])kLamp(-159.3,z,0,2.0,'#ffe2b0',null,7,.6);
  for(const z of[16,22.5,29]){kMonitor(x0+.5,1.14,z,'w',MT.dash,.42);kKeyboard(x0+.32,1.14,z,'z')}for(const z of[19.2,26])kLamp(x0+.95,z,1.14,.5,'#ffe2b0',null);kLathe(x0+1.1,1.14,21,[[0,.05],[.012,.05],[.02,.045],[.05,.02],[.06,.006],[.07,0]],BR_,12);kVase(x0+.95,1.14,13.7,1.3,MT.gloss('#1c2a2a'));kVase(x0+.95,1.14,31.3,1.3,MT.gloss('#1c2a2a'));
  kRope([[x0+3.2,17],[x0+3.2,19.4],[x0+3.2,21.8]]);kRope([[x0+3.2,24],[x0+3.2,26.4],[x0+3.2,28.8]]);addLight(-155,3.2,22.5,[1,.86,.68],10,.9);
  for(const z of[11.6,33.4])kPlant(x0-1,z,1.5,0,'#1c2a2a')}
 // concierge and bell desk
 box(-151.5,0,38.2,-148.5,1.02,39.8,WP);kSoft(-151.6,1.02,38.1,-148.4,1.09,39.9,.02,MD,{b:1});box(-151.55,0,38.15,-148.45,.1,39.85,MD,{col:false});kLamp(-151.1,39,1.09,.48);kPaper(-149.6,1.09,39,3);kSign(-150,1.1,40.01,2.6,.4,'s','CONCIERGE','#ffe0a0','#2a1a12');kBell(-147,42.2,0);
 // the grand staircase up to the mezzanine
 stairs(-142,4,-128,20,0,L1,'z-',MAR,{nose:BR_});railing(-142,20,-142,4,0,{y2:L1,m:BR_,glass:MT.glass});railing(-128,20,-128,4,0,{y2:L1,m:BR_,glass:MT.glass});
 // solid stone sides under the stair (a step run seen edge-on is a row of fins)
 tri([-142.02,0,20],[-142.02,L1,4],[-142.02,0,4],LIM,4,1.4);tri([-127.98,0,4],[-127.98,L1,4],[-127.98,0,20],LIM,4,1.4);
 for(const x of[-142.02,-127.98]){const s=x<-135?-1:1;kBeam([x+s*.04,1.1,20],[x+s*.04,L1+1.1,4],.08,.08,MT.brass,[0,1,0])}
 for(const x of[-142,-128]){kSoft(x-.55,0,20,x+.55,.16,21.1,.02,MD);kSoft(x-.44,.16,20.1,x+.44,1.16,21,.02,LIM);kSoft(x-.52,1.16,20.02,x+.52,1.26,21.08,.02,LIM,{b:1});colBox(x-.55,20,x+.55,21.1,0,1.3);kLathe(x,1.26,20.55,[[0,.16],[.03,.17],[.06,.07],[.16,.04],[.5,.035],[.9,.05],[.95,.1],[1,.12]],BR_,14);kLathe(x,2.2,20.55,[[0,.06],[.03,.17],[.12,.25],[.24,.27],[.38,.23],[.48,.12],[.52,0]],MT.glow('#ffe2b0',1.3),16);addLight(x,2.9,20.55,[1,.86,.68],7,.55)}
 kRug(-140,21.4,-130,31.4,0,MT.rugH,'#3a1e28',3,3);
 // lounge: sofas round two coffee tables on rugs, armchairs, a grand piano, palms
 for(const[cx,cz]of[[-147,30],[-123,30]]){kRug(cx-4,cz-4,cx+4,cz+4,0,MT.rugH,'#22343a',2,2);sofa(cx,cz-2.4,3.2,'n','#2f5a56');sofa(cx,cz+2.4,3.2,'s','#2f5a56');
  kSoft(cx-.95,.3,cz-.5,cx+.95,.38,cz+.5,.02,MD,{b:1});for(const a of[-.8,.8])for(const b of[-.36,.36])kLeg([cx+a,.3,cz+b],[cx+a,0,cz+b],.02,.016,BR_);box(cx-.8,.12,cz-.36,cx+.8,.135,cz+.36,MT.glass,{col:false});colBox(cx-.95,cz-.5,cx+.95,cz+.5,0,.4);
  kVase(cx,.38,cz,.9,MT.gloss(cx<-135?'#b88a4a':'#e9e3da'));kMug(cx-.6,.38,cz+.2,'#f4efe6');for(let k=0;k<3;k++)box(cx+.4+k*.01,.38+k*.02,cz-.3,cx+.72-k*.01,.398+k*.02,cz-.06,MT.plain(['#8a3a3a','#2c4a78','#e0d6c0'][k]),{col:false});
  for(const s of[-1,1]){const x=cx+s*2.15;kRound(x,cz-2.4,.26,.52,MD,0,{base:BR_});kLamp(x,cz-2.4,.52,.55,'#ffe2b0',MT.gloss('#24443e'),4.5,.35)}}
 for(const[x,z,f]of[[-151.4,29.2,'e'],[-151.4,31,'e'],[-118.6,29.2,'w'],[-118.6,31,'w']])sofa(x,z,.92,f==='e'?'w':'e','#b8864a');
 // the grand piano, on a rug of its own
 kRug(-152.4,45.2,-147.6,50.4,0,MT.rugH,'#3a1e28',1,1);kPiano(-150,48,.012);
 for(const[x,z]of[[-157,2],[-113,2],[-157,57],[-113,57],[-144,57],[-126,57]])kPlant(x,z,1.6,0,'#2a2026');
 // the café: a curved-front counter, pastries under glass, a coffee machine, little marble tables
 {const cz=44.6,ot=mt('oak',0,.6,0,{r:.4});box(-128,0,cz,-117,1.02,cz+.7,{side:mt('slats',0,.5,0,{r:.5}),top:MD});kSoft(-128.1,1.02,cz-.06,-116.2,1.08,cz+.82,.02,MT.marble,{b:1});box(-117,0,cz+.76,-116.3,1.02,cz+7,{side:mt('slats',0,.5,0,{r:.5}),top:MD});kSoft(-117.1,1.02,cz+.82,-116.2,1.08,cz+7.1,.02,MT.marble,{b:1});box(-128,.02,cz+.7,-117,.1,cz+.74,BR_,{col:false});colBox(-128,cz,-117,cz+.7,0,1.1);
  kPastryCase(-127.7,cz+.08,-124.2,cz+.62,1.08,.5);kEspresso(-121.2,cz+.35,1.08,'n');kLathe(-119.9,1.08,cz+.35,[[0,.1],[.2,.09],[.22,.05],[.24,.05],[.3,.13],[.48,.15],[.49,.02]],furn().k,12);for(let i=0;i<8;i++)kMug(-119.2+(i%4)*.11,1.08+(i>3?.09:0),cz+.3,'#f4efe6');kVase(-123.3,1.08,cz+.35,.8,MT.gloss('#24443e'));
  kSoft(-118.4,1.08,cz+.2,-117.7,1.2,cz+.6,.02,furn().k);kMonitor(-118,1.2,cz+.4,'n',MT.dash,.3);
  box(-127,0,cz-2.4,-117.5,2.4,cz-2.2,WP);kOnWall('h',cz-2.2,1,-125.2,3.2,1.2,1,MT.menuCafe);for(const y of[1.25,1.75]){kWall('h',cz-2.2,1,-123,-117.8,y,y+.03,0,.24,ot);for(let i=0;i<20;i++){const x=-122.85+i*.25,h=hsh(i,y);if(h>.75)kFoliage(x,cz-2.08,y+.02,.3,3,i);else if(h>.35)kMug(x,y+.03,cz-2.08,h>.55?'#f4efe6':'#2f5a56');else kCan(x,y+.03,cz-2.08,h>.2?'#c9a46a':'#24443e')}}kSign(-122.2,2.6,cz-2.19,7,.7,'s','HALCYON CAFÉ','#ffd9a0','#2a1810');
  // a slatted timber canopy over the café (the atrium is 16 m tall), pendants hung from it
  for(let x=-128.6;x<-118.2;x+=.6)box(x,3.5,cz-2.6,x+.18,3.68,58.6,MT.wood,{col:false,b:1});box(-129,3.68,cz-2.6,-118.1,3.74,58.6,MT.woodDark,{col:false});for(const x of[-128.9,-118.3])for(const z of[cz-2.4,58.4])box(x-.08,0,z-.08,x+.08,3.5,z+.08,MT.woodDark);
  for(const x of[-125,-121])kPendant(x,3.5,cz+.35,1.3,.22,'#ffd98a',5,.7,'#c9a46a');for(const[x,z]of[[-124,52],[-120,52]])kPendant(x,3.5,z,1.2,.2,'#ffd98a',5,.55,'#c9a46a');
  for(const[tx,tz]of[[-126,50],[-122,50],[-126,54.5],[-122,54.5],[-118,52]]){kRound(tx,tz,.42,.74,MT.marble,0,{base:BR_});chair(tx-.78,tz,'w',MT.fabric('#2f5a56'));chair(tx+.78,tz,'e',MT.fabric('#2f5a56'));kMug(tx-.18,.74,tz+.1,'#f4efe6');if(hsh(tx,tz)>.5)kPastry(tx+.2,.75,tz-.08,0,0)}}
 // wall sconces on the stone piers
 for(const z of[8,36,44,56])kSconce('v',-159.85,1,z,2.6,null,5,.3);
 addLight(-135,3,10,[1,.84,.62],14,.7);addLight(-135,3,40,[1,.84,.62],14,.7);addLight(-148,3,30,[1,.84,.62],10,.6);addLight(-122,3,30,[1,.84,.62],10,.6);addLight(-122,3,52,[1,.8,.58],9,.8);
 mr({x0:-160,z0:-4,x1:-110,z1:60,n:'Hotel Lobby',c:'#5a4a3a'});
 // ---- the promenade: a marble gallery along the north, the lift lobby, the doors to the bar and the grill ----
 sFloor(-200,-24,-64,-4,0,MAR);quad([-198,.012,-11],[-66,.012,-11],[-66,.012,-17],[-198,.012,-17],mt('carpetHotel',0,.5,0,{r:1}),66,3);for(const z of[-17.06,-11])floorQ(-198,z,-66,z+.06,.012,BR_);
 sCeil(-200,-24,-64,-4,L1-.45,COF);
 W('h',-24,-200,-160,0,L1,WP,1);W('h',-24,-136,-64,0,L1,WP,1);W('v',-200,-24,-4,0,L1,WP,1);
 W('h',-4,-200,-160,0,L1,WP,-1);W('h',-4,-110,-64,0,L1,MT.glass,-1);W('v',-64,-24,-4,0,L1,LIM,-1);
 for(const x of[-104,-92,-80,-70])column(x,-3.7,0,L1-.45,.5,LIM,null);
 kSign(-64.22,3.9,-17,5,.5,'w','THE LINK · CTRL+ALT+CON →','#ffe0a0','#2a1a12');
 for(let x=-196;x<=-68;x+=8){if(x>-161&&x<-109||Math.abs(x+87)<4)continue;kWall('h',-24,1,x-.32,x+.32,0,.24,.1,.5,MD);kWall('h',-24,1,x-.26,x+.26,.24,L1-.8,.1,.44,LIM);kWall('h',-24,1,x-.3,x+.3,L1-.8,L1-.74,.1,.48,BR_);kWall('h',-24,1,x-.34,x+.34,L1-.74,L1-.45,.1,.54,LIM);kSconce('h',-23.56,1,x,2.5,null,5,.3)}
 for(const x of[-176,-168,-104,-96,-78,-70])kPicture('h',-23.86,1,x,2.2,1.5,1.5,MT['art'+(Math.round(Math.abs(x))%4)]);
 for(let x=-194;x<=-66;x+=8)downl(x,L1-.45,-14,'#ffe2b0',7,.55);
 hotelGallery(0,L1-.45);for(const x of[-180,-76])kBench(x,-22.6,2.4,0,'#6a3a4a');
 // the lift lobby: three lifts each side, a call panel, the floor indicator
 sFloor(-160,-36,-136,-24,0,MAR);sCeil(-160,-36,-136,-24,L1-.45,COF);W('v',-160,-36,-24,0,L1,LIM,1);W('v',-136,-36,-24,0,L1,LIM,-1);W('h',-36,-160,-136,0,L1,LIM,1);
 for(let i=0;i<3;i++){const z=-33.5+i*3.6;for(const[x,f,s]of[[-159.8,'e',1],[-136.2,'w',-1]]){kOnWall('v',x,s,z,1.6,0,2.5,mt('lift',0,1,0,{r:.25,m:.7}));kWall('v',x,s,z-.95,z+.95,2.5,2.62,0,.05,BR_);
   box(x+s*.02-.01,2.7,z-.25,x+s*.02+.01,2.9,z+.25,MT.glow('#ffd166',1.6),{col:false})}}
 kSign(-148,3.6,-35.78,6,.6,'s','LIFTS · ROOMS 1–14 · ROOF TERRACE','#ffe0a0','#2a1a12');box(-148.4,1.1,-35.8,-147.6,1.5,-35.7,BR_,{col:false});
 addLight(-148,4,-30,[1,.85,.62],9,.8);mr({x0:-160,z0:-36,x1:-136,z1:-24,n:'Lifts',c:'#4a3a2a'});mr({x0:-200,z0:-24,x1:-64,z1:-4,n:'Promenade',c:'#5a4a3a'});
 hotelBar();
 // ---- the bar terrace: a timber deck in the lane between the hotel and the con, walled at the far end, open to the sky ----
 {const x0=-64,x1=-46,z0=-64,z1=-22;floorQ(x0,z0+.2,x1,z1,.05,MT.timber);surf(x0,z0+.2,x1,z1,.05);box(x0,0,z1-.02,x1,.05,z1,MT.timber,{col:false,nt:1});
  W('h',-64,-64,-46,0,3.2,LIM,1);box(-64,3.2,-64,-46,3.45,-63.6,LIM,{col:false});
  // planters along the garden wall with olive trees, a living wall on the con's side (its wall is the con's)
  for(const x of[-61,-55,-49]){kPlanter(x-2.2,-63.7,x+2.2,-62.3,.75,0,LIM);kPlant(x-1,-63,1.5,.75,'#3a2418');kPlant(x+1,-63,1.5,.75,'#3a2418')}
  for(let z=-60;z<-23;z+=4){box(-46.32,0,z-.04,-46.2,3.6,z+.04,MT.woodDark,{col:false});kLiving('v',-46.32,-1,z+.1,z+3.9,.25,3.5)}box(-46.32,3.6,-61,-46.2,3.7,-23,MT.woodDark,{col:false});
  // tables under festoon lights strung between the two buildings, patio heaters, a lounge corner with a fire table
  for(const[x,z]of[[-60,-55],[-54,-55],[-60,-47],[-54,-47],[-60,-39],[-54,-31]]){table(x,z,1.1,1.1,MT.plain('#2a2026'),.74,.05);chair(x-.8,z,'w',MT.plain('#c9a46a'),.05);chair(x+.8,z,'e',MT.plain('#c9a46a'),.05)}
  for(const z of[-51,-35])kHeater(-50.35,z,.05);for(const[a,b]of[[-60.4,-53.6],[-51.4,-44.6],[-32.6,-26.4]]){kPlanter(-63.7,a,-63.05,b,.6,.05,LIM);for(let i=0;i<9;i++)kFoliage(-63.38,a+(b-a)*(i+.5)/9,.6,.55+.3*hsh(i,a),[2,0,3][i%3],i+Math.round(-a))}for(const[x,z]of[[-47.6,-58.6],[-47.6,-22.9],[-62.6,-34.2],[-57,-23]])kPotTree(x,z,.05,.44,.6,2.4,.85);
  {const cx=-50,cz=-27;kRug(cx-3.2,cz-3.2,cx+3.2,cz+3.6,.05,MT.rugH,'#3a2a24',2,2);sofa(cx,cz+2.4,3,'s','#3a3a44',.05);sofa(cx-2.4,cz,2.6,'w','#3a3a44',.05);
   kFireTable(cx,cz,2,1.2,.05,LIM);addLight(cx,.9,cz,[1,.6,.3],6,.8)}
  for(let k=0;k<5;k++){const z=-58+k*8.4;kFestoon([x0,4.4,z],[x1,4.4,z],16,.7)}
  for(const z of[-56,-42,-28])addLight(-55,3.4,z,[1,.76,.48],11,.7);
  mr({x0,z0,x1,z1,n:'Bar terrace',c:'#4a3a2a'})}
 hotelGrill();hotelKitchen();hotelBack();hotelWashroom();hotelLanes();
 buildHotelUp();buildHotelOut();
}
/* ---------------- hotel levels 1 and 2 ---------------- */
function buildHotelUp(){
 const W=wallLine,LIM=MT.lime,WP=MT.wpan,CPT=MT.carpetHotel,COF=MT.coffer,BR_=MT.brass,MD=MT.mdark,GL=MT.glass;
 const mr=(x0,z0,x1,z1,y,n,c)=>(MAPR.con=MAPR.con||[]).push({x0,z0,x1,z1,y,n,c:c||'#5a3a40'});
 const lifts=y=>{sFloor(-160,-36,-136,-24,y,CPT);sCeil(-160,-36,-136,-24,y+5.05,COF);W('v',-160,-36,-24,y,5.5,LIM,1);W('v',-136,-36,-24,y,5.5,LIM,-1);W('h',-36,-160,-136,y,5.5,LIM,1);
  for(let i=0;i<3;i++){const z=-33.5+i*3.6;for(const[x,s]of[[-159.8,1],[-136.2,-1]]){kOnWall('v',x,s,z,1.6,y,2.5,mt('lift',0,1,0,{r:.25,m:.7}));kWall('v',x,s,z-.95,z+.95,y+2.5,y+2.62,0,.05,BR_);box(x+s*.02-.01,y+2.7,z-.25,x+s*.02+.01,y+2.9,z+.25,MT.glow('#ffd166',1.6),{col:false})}}
  kSign(-148,y+3.4,-35.78,4.4,.5,'s',y<L2?'LEVEL 1 · BALLROOM · MEETING ROOMS':'LEVEL 2 · POOL · SPA · GYM','#ffe0a0','#2a1a12');addLight(-148,y+3.6,-30,[1,.85,.62],8,.7)};
 for(const y of[L1,L2]){
  // the mezzanine corridors: carpet runner, pilasters, a glazed south wall onto the con Foyer, sconces
  const PQ=mt('parquet','#d2b49c',.5,0,{r:.32});if(y===L1)sFloor(-199.8,-24,-64,-4,y,PQ);else{sFloor(-199.8,-24,-64,-4,y,PQ,[[-199.8,-22,-193.8,-8]],.45,COF);sCeil(-199.8,-24,-64,-4,16.1,COF)}
  const h=y===L1?L2-y:16.5-y;
  W('h',-24,-200,-160,y,h,WP,1);W('h',-24,-136,-64,y,h,WP,1);W('v',-200,-24,-4,y,h,WP,1);W('h',-4,-200,-160,y,h,LIM,-1);
  W('h',-4,-110,-64,y,1,LIM,-1);W('h',-4,-110,-64,y+1,h-1,GL,-1);W('v',-64,-24,-4,y,h,WP,-1);
  if(y===L1)kSign(-64.22,y+3.3,-17,4.4,.45,'w','SKYBRIDGE · CON LEVEL 1 →','#ffe0a0','#2a1a12');
  for(const x of[-196,-188,-180,-172,-164,-104,-96,-80,-68]){if(Math.abs(x+87)<3||Math.abs(x+95)<3||Math.abs(x+72)<2||Math.abs(x+185)<2.4)continue;kWall('h',-24,1,x-.32,x+.32,y,y+.24,.1,.5,MD);kWall('h',-24,1,x-.26,x+.26,y+.24,y+h-.5,.1,.44,LIM);kWall('h',-24,1,x-.34,x+.34,y+h-.5,y+h-.1,.1,.52,LIM);kSconce('h',-23.56,1,x,y+2.3,null,5,.3)}
  for(let x=-194;x<=-66;x+=8)downl(x,y+(y===L1?h-.45:h-.4),-14,'#ffe2b0',7,.5);
  quad([-190,y+.012,-11],[-66,y+.012,-11],[-66,y+.012,-17],[-190,y+.012,-17],MT.rugH,62,3);for(const z of[-17.06,-11])floorQ(-190,z,-66,z+.06,y+.013,BR_);hotelGallery(y,y+h-(y===L1?.45:.4));
  for(let i=0;i<3;i++){const x=-180+i*8;kPicture('h',-4.14,-1,x+1.2,1.8,y+1.4,1.2,MT['art'+(Math.round(Math.abs(x))%4)])}
  for(const x of y===L1?[-193,-175]:[-190,-175]){kSign(x,y+2.5,-4.22,1.6,.3,'n','STAFF ONLY','#ffe0a0','#2a1a12');kOnWall('h',-4.2,-1,x,1,y,2.2,MT.door)}if(y===L1)kSuper('h',-4.22,-1,-184,2.4,y+2.6,.46,'KARAOKE','#ff9fd0');
  lifts(y);
  // the atrium galleries at this level: armchairs by the balustrade, plants, doors to staff rooms on the west wall
  for(const z of[16,30,44]){for(const[x,f]of[[-157.5,'e']]){sofa(x,z,.96,'w','#2f5a56',y);kRound(x+.1,z+.95,.26,.54,MD,y,{base:BR_});kLamp(x+.1,z+.95,y+.54,.5,'#ffe2b0',null,4.5,.35)}
   if(y===L1&&z===16)kSuper('v',-159.78,1,22,4.4,y+2.95,.62,'HALCYON LANES','#c8452f');else{kOnWall('v',-159.8,1,z+6,1,y,2.2,MT.door);kSign(-159.78,y+2.4,z+6,1.4,.26,'e','PRIVATE','#ffe0a0','#2a1a12')}}
  for(const z of[20,36,52]){sofa(-112.95,z,.96,'e','#2f5a56',y);kRound(-113,z+.95,.26,.54,MD,y,{base:BR_});kLamp(-113,z+.95,y+.54,.5,'#ffe2b0',null,4.5,.35)};
  for(const z of[8,58])kPlant(-156,z,1.2,y,'#2a2026');kPlant(-114,58,1.2,y,'#2a2026');
  mr(-160,-4,-110,60,y,'',y===L1?'#4a3a40':'#3a3040');mr(-200,-24,-64,-4,y,y===L1?'Mezzanine':'Level 2','#5a3a40');
 }
 // the stair between the mezzanine and level 2 (west end)
 stairs(-199.8,-22,-193.8,-8,L1,L2,'z+',CPT,{nose:BR_});railing(-193.8,-22,-193.8,-8,L1,{y2:L2,m:BR_});railing(-193.8,-22,-193.8,-8,L2,{m:BR_,glass:GL});railing(-199.8,-22,-193.8,-22,L2,{m:BR_,glass:GL});colBox(-199.8,-11.5,-193.8,-8,L1,L1+3);
 kSign(-195,L1+2.6,-23.78,3,.4,'s','↑ POOL · SPA · GYM','#ffe0a0','#2a1a12');
 /* ---- Level 1: the Grand Ballroom ---- */
 {const y=L1,ch=9.4;sFloor(-110,-64,-80,-24,y,mt('parquet',0,.5,0,{r:.3}));ceilQ(-110,-64,-80,-24,ch,COF);
  W('v',-110,-64,-24,y,ch-y,MT.velvet,1);W('v',-80,-64,-24,y,ch-y,MT.velvet,-1);W('h',-64,-110,-80,y,ch-y,MT.velvet,1);
  for(const z of[-58,-48,-38,-30])for(const x of[-109.8,-80.2]){const s=x<-90?1:-1;kWall('v',x-s*.2,s,z-.46,z+.46,y,y+.3,.1,.8,MD);kWall('v',x-s*.2,s,z-.4,z+.4,y+.3,ch-.5,.1,.7,LIM);kWall('v',x-s*.2,s,z-.46,z+.46,ch-.5,ch-.42,.1,.78,BR_);kWall('v',x-s*.2,s,z-.5,z+.5,ch-.42,ch,.1,.84,LIM);kSconce('v',x+s*.5,s,z,y+2.2,null,5,.35)}
  box(-104,y,-63.8,-86,y+.9,-58,{side:WP,top:MT.wood},{walk:1});stairs(-97,-58,-93,-56.8,y,y+.9,'z-',MT.wood,{sides:1});kOnWall('h',-63.8,1,-95,16,y+.9,3,MT.drape,4,3);
  kSign(-95,y+3.2,-63.78,8,.6,'s','LUMEN PARTNER GALA · TONIGHT','#5ab4ff','#0d1830');
  quad([-101,y+.012,-36],[-89,y+.012,-36],[-89,y+.012,-48],[-101,y+.012,-48],mt('checker',0,.5,0,{r:.2}),4,4);for(const[a,b,c,d]of[[-101.1,-48.1,-88.9,-48],[-101.1,-36,-88.9,-35.9],[-101.1,-48,-101,-36],[-89,-48,-88.9,-36]])floorQ(a,b,c,d,y+.013,BR_);
  for(const[x,z]of[[-105,-52],[-85,-52],[-105,-42],[-85,-42],[-105,-32],[-85,-32],[-95,-29]]){kRound(x,z,.86,.76,null,y,{cloth:MT.linen});kSetting(x,z,.88,y+.762,6);for(let i=0;i<6;i++){const a=i/6*6.28318+.5236;kGilt(x+Math.cos(a)*1.32,z+Math.sin(a)*1.32,a,MT.fabric('#1e3a4e'),y)}
   kVase(x,y+.76,z,1.1,BR_);for(let i=0;i<3;i++){const a=i*2.09+.4;kCandle(x+Math.cos(a)*.27,y+.76,z+Math.sin(a)*.27,1)}}
  for(const z of[-54,-42,-30])chandelier(-95,ch,z,1.1,null,.3);mr(-110,-64,-80,-24,y,'Grand Ballroom','#5a2a3a')}
 hotelLumen();hotelMeeting();hotelLibrary();
 /* ---- Level 2: the pool hall ---- */
 {const y=L2,px0=-104,pz0=-58,px1=-74,pz1=-34,pd=1.2;
  sFloor(-110,-64,-64,-24,y,MT.pooltile,[[px0,pz0,px1,pz1]]);W('v',-110,-64,-24,y,5.5,GL,1);W('v',-64,-64,-24,y,5.5,MT.mosaic,-1);W('h',-64,-110,-64,y,5.5,MT.mosaic,1);for(const z of[-57,-49,-33])kLiving('v',-64.12,-1,z-1.6,z+1.6,y+.4,y+3.6);
  // the basin: tiled walls and floor, a glowing line under the water, steps at the shallow end, the water itself
  floorQ(px0,pz0,px1,pz1,y-pd,MT.mosaic);quad([px0,y-pd,pz0],[px1,y-pd,pz0],[px1,y,pz0],[px0,y,pz0],MT.mosaic,15,1);quad([px1,y-pd,pz1],[px0,y-pd,pz1],[px0,y,pz1],[px1,y,pz1],MT.mosaic,15,1);
  quad([px0,y-pd,pz1],[px0,y-pd,pz0],[px0,y,pz0],[px0,y,pz1],MT.mosaic,12,1);quad([px1,y-pd,pz0],[px1,y-pd,pz1],[px1,y,pz1],[px1,y,pz0],MT.mosaic,12,1);
  box(px0+.5,y-.5,pz0,px1-.5,y-.42,pz0+.03,MT.glow('#7cd4ff',2),{col:false});box(px0+.5,y-.5,pz1-.03,px1-.5,y-.42,pz1,MT.glow('#7cd4ff',2),{col:false});
  quad([px0,y-.15,pz1],[px1,y-.15,pz1],[px1,y-.15,pz0],[px0,y-.15,pz0],MT.water,6,5);colBox(px0,pz0,px1,pz1,y-pd,y+1);
  for(let i=0;i<6;i++){const x=px0+2.5+i*5;floorQ(x-.05,pz0+.5,x+.05,pz1-.5,y-pd+.01,MT.plain('#1a4a6a'))}
  for(const x of[px0+1.2,px1-1.2])for(const s of[-.35,.35]){const a=[x+s,y,pz1+.45],b=[x+s,y+.85,pz1+.3],c=[x+s,y+.9,pz1-.1],d=[x+s,y-.9,pz1-.16];for(const[p,q]of[[a,b],[b,c],[c,d]])kBeam(p,q,.045,.045,MT.chrome,[1,0,0]);if(s>0)for(let k=0;k<3;k++)box(x-.35,y-.3-k*.28,pz1-.2,x+.35,y-.25-k*.28,pz1-.1,MT.chrome,{col:false})}
  for(let i=0;i<4;i++)addLight(px0+4+i*7.5,y-.6,(pz0+pz1)/2,[.45,.85,1],9,.8);
  // loungers in pairs with a little table between, lane ropes, a starting block for each lane, pots along the glass
  for(let i=0;i<9;i++){const x=-106+i*4.4,t=['#ff8fc8',0,'#7cc4ff','#ffd166',0,'#8affc1'];kLounger(x,-29.2,y,MT.fabric('#f1ece4'),1,t[i%6]);kLounger(x+1.5,-29.2,y,MT.fabric('#f1ece4'),1,t[(i+2)%6]);box(x+.55,y+.34,-29.6,x+.95,y+.38,-29.2,MT.wood,{col:false});box(x+.72,y,-29.43,x+.78,y+.34,-29.37,MT.chrome,{col:false});if(i%2)kMug(x+.75,y+.38,-29.4,'#ff5d73')}
  for(let i=1;i<6;i++){const x=px0+i*5;for(let k=0;k<12;k++)box(x-.05,y-.19,pz0+.1+k*2,x+.05,y-.09,pz0+1.9+k*2,MT.gloss(k<2||k>9?'#ff5d73':k%2?'#f4f4f0':'#5ab4ff'),{col:false})}
  for(let i=0;i<6;i++){const x=px0+2.5+i*5;box(x-.32,y,pz0-1.05,x+.32,y+.5,pz0-.35,MT.plain('#f4f4f0'));kSign(x,y+.12,pz0-.344,.3,.3,'s',String(i+1),'#1a4a6a','#f4f4f0',false)}
  for(const z of[-60,-52,-40])kPlant(-108.6,z,1.7,y,'#e9e3da');for(const x of[-100,-88,-76])kOnWall('h',-63.8,1,x,3.6,y+2.2,.7,signM(['NO RUNNING','NO DIVING','NO LAPTOPS'][Math.round((x+100)/12)],'#0d2030','#cfeaf6',3.6,.7,false));
  kTowels('h',-63.86,1,-73.5,-69,y);
  // the lifeguard's chair: four splayed legs, rungs up the front, a red seat; a ring on the wall behind it
  {const cx=-70.4,cz=-52,w=MT.plain('#f4f4f0'),r=MT.gloss('#ff5d73');for(const[a,b]of[[-1,-1],[-1,1],[1,-1],[1,1]])kBeam([cx+a*.55,y,cz+b*.45],[cx+a*.3,y+1.7,cz+b*.3],.07,.07,w,[0,0,1]);for(let k=1;k<5;k++)box(cx-.6+k*.05,y+k*.34,cz-.4,cx-.54+k*.05,y+k*.34+.05,cz+.4,w,{col:false});box(cx-.36,y+1.7,cz-.36,cx+.36,y+1.77,cz+.36,r,{col:false});box(cx+.3,y+1.77,cz-.36,cx+.36,y+2.4,cz+.36,r,{col:false});colBox(cx-.6,cz-.5,cx+.6,cz+.5,y,y+2);
   for(let i=0;i<10;i++){const a=i/10*6.283,b=(i+1)/10*6.283;kBeam([-64.32,y+2.2+Math.sin(a)*.34,-44+Math.cos(a)*.34],[-64.32,y+2.2+Math.sin(b)*.34,-44+Math.cos(b)*.34],.1,.12,i%5<2?r:w,[1,0,0])}}
  ceilQ(-110,-64,-64,-24,16.5,GL);for(let x=-108;x<=-66;x+=6)box(x-.08,16.1,-64,x+.08,16.5,-24,MT.plain('#2a2a30'),{col:false,b:1});
  for(const z of[-60,-44,-28])for(const x of[-100,-80])addLight(x,15,z,[.85,.92,1],12,.55);kSign(-87,y+3.2,-23.78,4,.5,'s','POOL · ADULTS ONLY AFTER 9PM','#7cd4ff','#0d2030');mr(-110,-64,-64,-24,y,'Pool','#1a4a5a')}
 hotelGym();hotelSpa();
}
/* ---------------- the outside of the hotel: stone skins, the tower, the porte-cochère, the roof ---------------- */
/* a facade skin just outside a wall line, with rectangular holes (doors, glazing) left open */
function skin(o,at,a0,a1,y0,y1,m,dir,holes){const R=rectsMinus(a0,y0,a1,y1,holes||[]),k=m.s||.125;at+=dir*.04;
 for(const r of R){const[a,b,c,d]=r;if(o==='h'){if(dir>0)quad([a,b,at],[c,b,at],[c,d,at],[a,d,at],m,(c-a)*k,(d-b)*k);else quad([c,b,at],[a,b,at],[a,d,at],[c,d,at],m,(c-a)*k,(d-b)*k)}
  else{if(dir>0)quad([at,b,c],[at,b,a],[at,d,a],[at,d,c],m,(c-a)*k,(d-b)*k);else quad([at,b,a],[at,b,c],[at,d,c],[at,d,a],m,(c-a)*k,(d-b)*k)}}}
function buildHotelOut(){
 const LIM=MT.lime,HF=MT.hfac,BR_=MT.brass,G0=G.lmK;
 G.lmK=.45;
 // stone below and between, a band of lit windows on the upper floors: each face is one plane, the window band a hole in
 // the stone (stacked skins a couple of centimetres apart shimmer against each other from across the plaza)
 const face=(o,at,a0,a1,dir,holes,band)=>{skin(o,at,a0,a1,0,16.5,LIM,dir,holes.concat(band?[[band[0],band[1],band[2],band[3]]]:[]));if(band)skin(o,at,band[0],band[2],band[1],band[3],HF,dir,[])};
 face('h',60.02,-200,-160,1,[],[-200,5.5,-160,16.5]);for(let x=-198;x<-160;x+=4)box(x,5.5,60.08,x+2.4,15.6,60.18,MT.plain('#3a2e26'),{col:false});
 face('v',-200.02,-64,60,-1,[],[-64,5.6,60,16.2]);
 face('h',-64.02,-200,-64,-1,[],[-200,5.6,-64,16.2]);
 // east, onto the lane: the bar's terrace door, the Link built against the promenade's end, windows over the terrace
 face('v',-63.98,-64,-4,1,[[-39,0,-35,3],[-22,0,-12,L2+.1],[-60.5,.85,-53.5,3.6],[-51.5,.85,-44.5,3.6],[-32.7,.85,-26.3,3.6],[-59.5,L1+.6,-50.5,L1+3.1],[-48.5,L1+.6,-39.5,L1+3.1],[-37.5,L1+.6,-28.5,L1+3.1]]);
 for(const[a,b,y]of[[-60.5,-53.5,.85],[-51.5,-44.5,.85],[-32.7,-26.3,.85],[-59.5,-50.5,L1+.6],[-48.5,-39.5,L1+.6],[-37.5,-28.5,L1+.6]]){const h=y<1?2.75:2.5;box(-64,y-.12,a-.14,-63.8,y,b+.14,LIM,{col:false,b:1});box(-64,y+h,a-.14,-63.86,y+h+.22,b+.14,LIM,{col:false,b:1})}
 for(const y of[5.5,11,16.5]){box(-200.4,y-.25,-64.4,-199.98,y,60.4,LIM,{col:false});box(-200.4,y-.25,60.02,-160,y,60.4,LIM,{col:false});box(-200.4,y-.25,-64.4,-64,y,-64.02,LIM,{col:false});
  for(const[z0,z1]of y<L2+1?[[-64.4,-22.1],[-11.9,-3.6]]:[[-64.4,-3.6]])box(-63.98,y-.25,z0,-63.6,y,z1,LIM,{col:false});box(-110,y-.25,-3.98,-63.98,y,-3.6,LIM,{col:false})}
 // the podium roof: gravel, a stone parapet, plant on top, the atrium skylight and the pool glass left open
 for(const r of rectsMinus(-200,-64,-110,60,[[-152,4,-118,60],[-195,-62,-125,-26]]))floorQ(r[0],r[1],r[2],r[3],16.52,MT.gravel);floorQ(-110,-64,-64,-24,16.52,MT.glass);floorQ(-110,-24,-64,-4,16.52,MT.gravel);
 for(const[a,b,c,d]of[[-200.4,-64.4,-64,-64],[-200.4,60,-110,60.4],[-200.4,-64,-200,60],[-64,-64.4,-63.6,-3.6],[-110,-4,-64,-3.6],[-110.4,-4,-110,60.4]])box(a,16.5,b,c,17.6,d,LIM,{col:false});
 for(const[x,z,w,d]of[[-150,-20,5,3],[-140,-12,4,4],[-120,-18,3,3],[-180,-10,6,3],[-176,30,4,4],[-185,48,3,3]])box(x,16.52,z,x+w,18.1,z+d,{side:MT.metal,top:MT.fan},{col:false});
 // the tower: 25 storeys of lit windows, a setback crown with the name, red aviation lights
 G.lmK=.12;
 box(-195,16.5,-62,-125,104,-26,{side:HF,top:MT.plain('#1a1826')},{col:false,nt:1});
 for(let y=19.8;y<104;y+=3.3){box(-195.3,y,-62.3,-124.7,y+.18,-61.7,LIM,{col:false});box(-195.3,y,-26.3,-124.7,y+.18,-25.7,LIM,{col:false});box(-195.3,y,-62.3,-194.7,y+.18,-25.7,LIM,{col:false});box(-125.3,y,-62.3,-124.7,y+.18,-25.7,LIM,{col:false})}
 for(const x of[-195,-125])for(const z of[-62,-26])box(x-.6,16.5,z-.6,x+.6,106,z+.6,LIM,{col:false});
 box(-190,104,-58,-130,112,-30,{side:LIM,top:MT.plain('#1a1826')},{col:false});box(-180,112,-52,-140,116,-36,{side:LIM,top:MT.plain('#1a1826')},{col:false});
 kSign(-160,106,-29.98,30,5,'s','THE HALCYON','#ffe0a0','#120a14');kSign(-129.98,106,-44,22,5,'e','THE HALCYON','#ffe0a0','#120a14');
 for(const[x,z]of[[-180,-52],[-140,-36],[-140,-52],[-180,-36]]){box(x-.2,116,z-.2,x+.2,119,z+.2,MT.plain('#2a2a30'),{col:false});box(x-.35,119,z-.35,x+.35,119.5,z+.35,MT.glow('#ff2a3a',3),{col:false,b:1})}
 G.lmK=.45;
 // porte-cochère over the drop-off: a stone canopy on four brass-clad columns, downlights, the name on the fascia
 box(-154,5.2,60.4,-116,5.9,74,{side:LIM,top:MT.gravel},{col:false,b:1});for(const x of[-152,-118])for(const z of[66,73])column(x,z,0,5.2,.8,LIM,BR_);
 kSign(-135,5.25,74.01,14,.6,'s','THE HALCYON','#ffe0a0','#1a1218');for(let x=-150;x<=-120;x+=6)for(const z of[63,69])downl(x,5.2,z,'#ffe2b0',8,.7);
 floorQ(-156,60,-114,76,.012,MT.terr);
 G.lmK=G0;
}
