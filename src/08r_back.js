/* ============ BACK OF HOUSE, LIVED IN ============
   What's in the rooms attendees never see: Con Ops, the press room, the speaker lounge, network ops and the plant room.
   The rooms themselves (walls, floors, lights) are built in 08l_halls.js and 08o_under.js; this is everything people
   have dragged into them over a week. Room numbers are world coordinates, except the plant room's (the hotel's plan). */
// steel shelving against a wall: w along it, boxes on every shelf
function kShelves(x,z,w,o,y,cols){const hz=o==='h',W=hz?w:.5,D=hz?.5:w,m=MT.metal;for(const a of[-1,1])for(const b of[-1,1])box(x+a*(W/2-.02)-.02,y,z+b*(D/2-.02)-.02,x+a*(W/2-.02)+.02,y+2,z+b*(D/2-.02)+.02,m,{col:false});
 for(let k=0;k<4;k++){const h=y+.15+k*.58;box(x-W/2,h,z-D/2,x+W/2,h+.03,z+D/2,m,{col:false});let u=-w/2+.08;while(u<w/2-.3){const bw=.28+rnd()*.34,bh=.18+rnd()*.24,c=MT.plain(cols[rnd()*cols.length|0]);if(u+bw>w/2-.05)break;if(rnd()<.86){if(hz)box(x+u,h+.03,z-.19,x+u+bw,h+.03+bh,z+.19,c,{col:false});else box(x-.19,h+.03,z+u,x+.19,h+.03+bh,z+u+bw,c,{col:false})}u+=bw+.06}}
 colBox(x-W/2,z-D/2,x+W/2,z+D/2,y,y+2)}
// a camera, or a lamp, on three legs
function kTripod(x,z,y,h,f,lamp){const k=MT.gloss('#16161c'),s={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}[f];for(let i=0;i<3;i++){const a=i/3*Math.PI*2+.5;kBeam([x+Math.cos(a)*.4,y,z+Math.sin(a)*.4],[x,y+h-.1,z],.03,.03,k,[Math.sin(a),0,-Math.cos(a)])}
 if(lamp){box(x-(s[1]?.3:.06),y+h-.1,z-(s[1]?.06:.3),x+(s[1]?.3:.06),y+h+.32,z+(s[1]?.06:.3),k,{col:false});panel(x+s[0]*.066,y+h-.07,z+s[1]*.066,.54,.36,f,MT.glow('#fff4e0',1.5));addLight(x+s[0]*.5,y+h,z+s[1]*.5,[1,.95,.88],6,.55)}
 else{box(x-(s[1]?.08:.16),y+h-.1,z-(s[1]?.16:.08),x+(s[1]?.08:.16),y+h+.1,z+(s[1]?.16:.08),k,{col:false});kBox(x+s[0]*.2,y+h-.06,z+s[1]*.2,.12,.12,.12,MT.gloss('#2a2a34'),{col:false});kBox(x-s[0]*.12,y+h+.1,z-s[1]*.12,.03,.03,.03,MT.glow('#ff2a3a',3),{col:false})}
 colBox(x-.3,z-.3,x+.3,z+.3,y,y+h)}
// a kettle, a tower of cups, a tin of biscuits, on a cupboard against a wall
function kTeaPoint(x,z,o,y){const hz=o==='h',W=hz?1.8:.6,D=hz?.6:1.8,P=u=>hz?[x+u,z]:[x,z+u];box(x-W/2,y,z-D/2,x+W/2,y+.88,z+D/2,{side:MT.plain('#d9d4cc'),top:MT.woodDark});
 {const p=P(-.6);kLathe(p[0],y+.88,p[1],[[0,.15],[.34,.16],[.4,.1],[.44,.03],[.45,0]],MT.chrome,10)}for(let i=0;i<6;i++){const p=P(-.2+(i%3)*.12);kMug(p[0]+(hz?0:(i>2?.07:-.07)),y+.88,p[1]+(hz?(i>2?.07:-.07):0),['#f4f4f0','#ff8fc8','#7cc4ff','#ffd166','#1b1026','#8affc1'][i])}
 {const p=P(.45);kLathe(p[0],y+.88,p[1],[[0,.13],[.12,.13],[.121,0]],MT.gloss('#c43a4a'),12)}}
// a desk with a person's day on it: screen, keyboard, mug, paper; the sitter faces f
function kStation(x,z,f,y,scr,o){o=o||{};const s={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}[f],r=[-s[1],s[0]],op={n:'s',s:'n',e:'w',w:'e'}[f],P=(a,b)=>[x+s[0]*a+r[0]*b,z+s[1]*a+r[1]*b];kDesk(x,z,o.w||1.7,.75,f,o.m||MT.plain('#e9e3da'),y);
 {const p=P(.12,-.28);kMonitor(p[0],y+.74,p[1],op,scr,.52)}{const p=P(.12,.32);kMonitor(p[0],y+.74,p[1],op,o.scr2||MT.code,.52)}{const p=P(-.18,-.2);kKeyboard(p[0],y+.74,p[1],s[1]?'x':'z')}
 {const p=P(-.12,.6);kMug(p[0],y+.74,p[1],o.mug||'#ffd166')}{const p=P(-.14,.36);kPaper(p[0],y+.74,p[1],2)}{const p=P(-.68,o.off||0);kChair(p[0],p[1],f,y,o.chair||'#3a4a6a')}}

function furnishBack(){
 const PN=(t,fg,bg,w,h)=>signM(t,fg,bg,w,h,false),card=['#c9a46a','#b88f55','#d8b780','#8a94a8','#3a4a6a'];
 /* ---------- CON OPS (x 62..80, z -111..-64) ---------- */
 {const y=L2;
  // the situation table gets its chairs; radios in their charger; a cable run taped to the floor
  for(const x of[69,71,73]){kChair(x,-91.7,'s',y,'#4a4a5a');if(x!==71)kChair(x,-88.3,'n',y,'#4a4a5a')}
  for(let i=0;i<5;i++)kPaper(68.8+i*1.05,y+.76,-89.4,1+i%3);kMug(72.9,y+.76,-90.3,'#ff5d73');kMug(70.2,y+.76,-89.7,'#8affc1');
  for(let z=-104;z<-88;z+=2)floorQ(75.6,z,75.75,z+1.6,y+.012,MT.plain('#ffd166'));
  // the desk line down the east wall: cameras, badges, the schedule
  const scr=[MT.dash,MT.scope,MT.code,MT.dash,MT.slides,MT.scope];for(let i=0;i<6;i++)kStation(78.7,-105+i*3.4,'e',y,scr[i],{mug:['#ff8fc8','#7cc4ff','#ffd166'][i%3],off:i%2?.12:-.1});
  kOnWall('v',79.8,-1,-96.5,9,y+1.75,1.2,PN('BADGES 4,112 · LOST CHILDREN 0 · LOST ADULTS 3','#1b1026','#f0e8da',9,1.2));
  // west wall: the building on paper, a cupboard under it, hi-vis on hooks, shelves of everything
  kOnWall('v',62.2,1,-88.5,5.4,y+1.05,2,MT.mapBoard);box(62.2,y,-91,62.75,y+.85,-86,{side:MT.plain('#5a6478'),top:MT.plain('#d9d4cc')});for(let i=0;i<4;i++){box(62.3,y+.85,-90.6+i*1.1,62.62,y+1.0,-90+i*1.1,MT.gloss('#1a1a22'),{col:false});for(let k=0;k<4;k++)box(62.36,y+1,-90.52+i*1.1+k*.14,62.44,y+1.02,-90.46+i*1.1+k*.14,MT.glow(k===2&&i===1?'#ff5d73':'#8affc1',2.4),{col:false})}
  for(let i=0;i<7;i++){const z=-84.6+i*.62;box(62.2,y+1.72,z,62.32,y+1.76,z+.04,MT.chrome,{col:false});if(i!==4){box(62.24,y+.95,z-.2,62.36,y+1.7,z+.24,MT.fabric(i%3===1?'#ff8a3a':'#d8f04a'),{col:false});box(62.36,y+1.25,z-.2,62.366,y+1.32,z+.24,MT.plain('#f4f4f4'),{col:false})}}
  for(const z of[-78.6,-76,-73.4])kShelves(62.5,z,2.3,'v',y,card);kOnWall('v',62.2,1,-76,3,y+2.2,.5,PN('LOST PROPERTY. ASK FIRST.','#fff4e0','#7a2a3a',3,.5));
  // a second table by the door: the sign-in sheet, a box of phones, one glove, a horse's head
  table(67.4,-76.5,1.1,3.4,MT.plain('#e9e3da'),.76,y);box(67.1,y+.76,-77.9,67.7,y+.98,-77.2,MT.plain('#c9a46a'),{col:false});for(let i=0;i<5;i++)box(67.16+i*.1,y+.94,-77.8,67.22+i*.1,y+1.06,-77.5,MT.gloss(['#22222a','#e9e3da','#3a4a8a','#22222a','#c43a6a'][i]),{col:false});kPaper(67.4,y+.76,-76.4,3);kPaper(67.6,y+.76,-75.9,1);
  kLathe(67.4,y+.76,-75.2,[[0,.13],[.16,.12],[.3,.14],[.42,.1],[.46,0]],MT.fabric('#6a4a34'),8,[.16,0]);kChair(68.6,-76.5,'w',y,'#4a4a5a');
  // somebody has been sleeping here
  sofa(65,-66.2,2.5,'s','#5a6a4a',y);box(63.95,y+.45,-66.7,65.6,y+.56,-66.1,MT.fabric('#c9604a'),{col:false});box(65.6,y+.45,-66.7,66,y+.62,-66.1,MT.fabric('#f0e8da'),{col:false});
  kTeaPoint(79.4,-68.2,'v',y);kPlant(79.2,-65.2,1.2,y,'#c9a46a');kPlant(62.9,-110.2,1.4,y,'#e9e3da');
  kOnWall('v',79.8,-1,-73,3.4,y+1.2,1.3,PN('DAYS SINCE SOMEBODY CLIMBED SOMETHING: 0','#c43a3a','#f6f2ea',3.4,1.3));kOnWall('v',79.8,-1,-68.2,1.7,y+1.5,.6,PN('WASH YOUR OWN MUG','#1b1026','#ffd166',1.7,.6));
  for(let i=0;i<3;i++)box(64.2+i*.02,y+.6,-103.8+i*3,64.9,y+.95,-103+i*3,MT.plain('#a87f48'),{col:false});addLight(77,y+2.4,-96,[.75,.85,1],8,.5)}
 /* ---------- THE PRESS ROOM (x 80..92) ---------- */
 {const y=L2;kTripod(82.6,-86.4,y,1.55,'n');kTripod(86.4,-85.8,y,1.7,'n');kTripod(89.6,-86.6,y,1.5,'n');kTripod(81.6,-104,y,2,'e',1);kTripod(90.4,-104,y,2,'w',1);
  for(const[x,c]of[[85.7,'#ff5d73'],[86,'#7cc4ff'],[86.3,'#ffd166']])kBeam([x,y+1.1,-103.3],[x,y+1.34,-103.18],.03,.03,MT.gloss('#16161c'),[1,0,0]),box(x-.03,y+1.33,-103.21,x+.03,y+1.4,-103.15,MT.gloss(c),{col:false});
  // filing desks: both walls, then the terminal in the corner nobody's touched since the archive went online
  for(let i=0;i<4;i++){kStation(80.7,-82.4+i*3.1,'w',y,[MT.code,MT.slides,MT.code,MT.stream][i],{scr2:MT.slides,mug:'#f4f4f0',off:i%2?.15:0,chair:'#5a3a4a'});if(i<3)kStation(91.3,-82.4+i*3.1,'e',y,[MT.slides,MT.code,MT.scope][i],{scr2:MT.code,mug:'#8affc1',chair:'#5a3a4a'})}
  box(91,y,-73.4,91.8,y+.74,-71.8,MT.woodDark);box(91.05,y+.74,-73,91.65,y+1.24,-72.3,MT.plain('#c8bfa8'),{col:false});panel(91.044,y+.84,-72.65,.5,.34,'w',mt(signTex('MAY 2006_','#8affc1','#06140c',256,128),0,1,1,{k:1}));for(let i=0;i<9;i++)box(91.1,y+.02+i*.07,-71.7,91.6,y+.08+i*.07,-71.2,MT.plain(i%2?'#d8d0bc':'#c4baa2'),{col:false});
  kOnWall('v',80.2,1,-78,4,y+2.2,.55,PN('LONDON   NEW YORK   SINGAPORE   LATE','#f0e8da','#241c30',4,.55));for(let i=0;i<4;i++)kOnWall('v',80.2,1,-79.5+i,.62,y+2.8,.62,PN(['2:20','9:20','22:20','NOW'][i],'#ffd166','#120c1a',.62,.62));
  kOnWall('v',91.8,-1,-78,5,y+1.7,1.5,PN('MOTH: WHAT WE KNOW','#c43a3a','#f6f2ea',5,1.5));for(let i=0;i<7;i++)kOnWall('v',91.79,-1,-80+i*.68,.42,y+1.38+(i%2)*.12,.3,PN(['PAM?','WHO IS N','04:00','ROOF','2006','ASK LINDA','NO'][i],'#1b1026',['#ffd166','#ff8fc8','#8affc1','#7cc4ff'][i%4],.42,.3));
  kTeaPoint(83.6,-64.75,'h',y);kPlant(91.2,-65,1.2,y,'#3a3a44');kBin(89.6,-65,y,'#3a4a6a')}
 /* ---------- THE SPEAKER LOUNGE (x 92..110) ---------- */
 {const y=L2;sofa(98,-93,1,'w','#c9784a',y);sofa(104,-93,1,'e','#c9784a',y);kPaper(100.7,y+.45,-93.1,3);kMug(101.4,y+.45,-92.8,'#7cc4ff');
  // the food: a cloth on the table, plates, fruit, an urn
  box(98.96,y+.3,-104.52,103.04,y+.765,-103.48,MT.linen,{col:false});for(let i=0;i<5;i++)kLathe(103.2-i*.09-4.0,y+.77,-103.7,[[0,.1],[.012,.13],[.013,0]],MT.gloss('#f4f4f0'),10);kLathe(102.65,y+.765,-104.2,[[0,.14],[.4,.15],[.48,.08],[.52,0]],MT.chrome,10);for(let i=0;i<8;i++)kLathe(99.35+(i%3)*.12,y+.77+(i>5?.09:0),-104.3+(i/3|0)*.11,[[0,.02],[.04,.055],[.09,.04],[.1,0]],MT.gloss(['#ff5d3a','#8ac43a','#ffb23a'][i%3]),7);
  // the last-minute desks, each with its lamp and somebody's half-finished slides
  for(let i=0;i<6;i++){const z=-107+i*3;kStation(109.3,z,'e',y,i%2?MT.slides:MT.code,{m:MT.wood,scr2:i%3?MT.code:MT.slides,chair:'#6a4a3a',mug:'#f4f4f0'});kPendant(109.1,y+3.6,z,1.5,.16,'#ffcf90',5,.55,'#2a5a4a')}
  // a second circle by the door, the mirror with bulbs round it, the coat rail
  quad([97,y+.013,-70],[105,y+.013,-70],[105,y+.013,-80],[97,y+.013,-80],MT.rug,3,4);sofa(101,-79,2.6,'n','#7a3a4a',y);sofa(98,-75.4,1,'w','#3a6a6a',y);sofa(104,-75.4,1,'e','#3a6a6a',y);table(101,-75.6,1.2,.7,MT.wood,.42,y);kPaper(101.2,y+.42,-75.5,2);kMug(100.7,y+.42,-75.7,'#ff8fc8');
  kDesk(92.7,-98,2.4,.6,'w',MT.woodDark,y);kOnWall('v',92.2,1,-98,2,y+.95,1.3,mt('white','#b9c6d4',.5,0,{r:.05,m:.9}));for(let i=0;i<14;i++){const e=i<5?[-1.05,.95+i*.32]:i<9?[-1.05+(i-4)*.42,2.3]:[1.05,.95+(13-i)*.32];kBox(92.27,y+e[1],-98+e[0],.08,.08,.08,MT.glow('#ffe2b0',2.4),{col:false})}addLight(93.2,y+1.7,-98,[1,.86,.66],6,.7);kStool(93.6,-98,.48,MT.fabric('#7a3a4a'),y);
  for(const z of[-91,-88])kBox(92.8,y,z,.05,1.65,.05,MT.chrome,{col:false});box(92.78,y+1.62,-91,92.82,y+1.66,-88,MT.chrome,{col:false});for(let i=0;i<9;i++)box(92.6,y+.7,-90.8+i*.3,93,y+1.58,-90.72+i*.3,MT.fabric(['#2a2a3a','#7a3a2a','#d8f04a','#3a5a6a','#1a1a22','#8a6a4a','#5a2a4a','#e9e3da','#2a4a3a'][i]),{col:false});colBox(92.6,-91,93,-88,y,y+1.66);
  kOnWall('v',92.2,1,-80,5,y+1.2,1.6,signM('NEXT ON: YOU. AFTER THAT: ALSO YOU. SORRY.','#ffd98a','#1a1226',5,1.6));kOnWall('h',-110.8,1,101,7,y+1.3,1.3,PN('YOU ARE GOING TO BE FINE. YOUR SLIDES ARE ON THE STICK.','#fff4e0','#5a2a3a',7,1.3));
  for(const[x,z]of[[93,-110],[108.9,-65.2],[93.1,-65.2],[96.6,-104]])kPlant(x,z,1.35,y,'#e9e3da')}
 /* ---------- NETWORK OPS (x -64..-30, z -24..10) ---------- */
 {const y=BY;for(let i=0;i<7;i++){rack(-55+i*3,-14.4,i%2?'e':'w',y);rack(-55+i*3,-12.9,i%2?'e':'w',y)}for(const x of[-55.6,-49.6,-43.6,-37.6]){box(x,y+2.6,-18,x+.35,y+2.72,-1,MT.metal,{col:false,b:1});for(let k=0;k<3;k++)box(x+.06+k*.09,y+2.72,-18,x+.12+k*.09,y+2.77,-1,MT.plain(['#ff8a3a','#5ab4ff','#ffd166'][k]),{col:false,b:1})}
  for(let i=0;i<4;i++){kStation(-52+i*4.6,-3.2,'s',y,[MT.scope,MT.dash,MT.code,MT.dash][i],{m:MT.plain('#22222e'),scr2:[MT.dash,MT.scope,MT.dash,MT.code][i],chair:'#2a4a5a',w:2.2,mug:['#ff5d73','#f4f4f0','#8affc1','#ffd166'][i]})}
  // the crate the network arrived in, drums of cable, spares, a fridge with one opinion on it
  for(let i=0;i<3;i++)for(let k=0;k<2-(i>1);k++){box(-33.4,y+k*.72,-22.6+i*1.7,-31,y+.7+k*.72,-21.1+i*1.7,MT.gloss(k?'#2a3a5a':'#1c1c26'));for(const a of[-33.42,-31.02])box(a,y+k*.72,-22.62+i*1.7,a+.06,y+.7+k*.72,-22.5+i*1.7,MT.chrome,{col:false})}
  for(const[x,z,c]of[[-62.4,-14,'#ff8a3a'],[-62.4,-12.6,'#5ab4ff'],[-61.2,-13.4,'#8a8a94']])kLathe(x,y,z,[[0,.5],[.05,.5],[.051,.26],[.45,.26],[.451,.5],[.5,.5],[.501,0]],MT.plain(c),12);
  box(-31.2,y,-3.4,-30.4,y+1.5,-2.5,MT.gloss('#e9eef5'));kOnWall('v',-31.2,-1,-2.95,.6,y+.95,.36,PN('NOT A SERVER','#1b1026','#ffd166',.6,.36));kTeaPoint(-30.7,-5.6,'v',y);
  kOnWall('v',-30.2,-1,-13,7,y+1.1,1.9,MT.code,3.5,1.9);kOnWall('v',-63.8,1,-18,5,y+1.1,1.7,PN('IT WAS DNS. IT WAS ALWAYS DNS.','#8affc1','#12241e',5,1.7));
  for(let i=0;i<3;i++)kShelves(-63.4,-4.4+i*2.5+(i?1.2:.9)+2,2.2,'v',y,['#2a3a5a','#3a3a44','#c9a46a','#8a94a8']);sofa(-34.5,-8.6,2.4,'e','#3a4a5a',y)}
 /* ---------- THE PLANT ROOM AND LAUNDRY (hotel plan: x -200..-160, z -54..20) ---------- */
 placed(HX,()=>{const y=BY,CE=-.4,red=MT.gloss('#c43a3a'),pipe=MT.gloss('#c9784a'),steel=MT.metal;
  // two hot-water tanks, their pipes up into the ceiling, a rail round them, the gauges
  for(const z of[-44,-34]){kLathe(-184,y,z,[[0,1.35],[.2,1.5],[2.9,1.5],[3.3,1.1],[3.5,.4],[3.51,0]],MT.gloss('#8a94a0'),16);colBox(-185.4,z-1.4,-182.6,z+1.4,y,y+3.5);for(let k=0;k<3;k++)kLathe(-184,y+.5+k*.95,z,[[0,1.5],[.001,1.54],[.09,1.54],[.091,1.5]],steel,16);
   kBeam([-184,y+3.4,z],[-184,CE,z],.3,.3,pipe);kBeam([-182.4,y+.6,z],[-180.6,y+.6,z],.18,.18,pipe,[0,1,0]);kBeam([-180.6,y+.5,z],[-180.6,CE,z],.18,.18,pipe);kBox(-180.6,y+1.3,z,.34,.05,.34,red,{col:false});kDiscZ(-184,y+1.7,z+1.52,.2,.08,MT.gloss('#f4f0e4'),14);kBox(-184,y+1.7,z+1.565,.015,.13,.01,red,{col:false})}
  for(let i=0;i<5;i++){const z=-48+i*6;kBeam([-193,y+1,z],[-190.6,y+1,z],.16,.16,pipe,[0,1,0]);kBeam([-190.6,y+.92,z],[-190.6,CE,z],.16,.16,pipe);kBox(-190.6,y+1.5,z,.3,.05,.3,red,{col:false});floorQ(-192.6,z-1.9,-189.8,z-1.8,y+.012,MT.plain('#ffd166'));colBox(-191,z-.2,-190.2,z+.2,y,y+3)}
  // the control board, lit
  box(-178,y,-53.6,-172,y+2.1,-53,MT.plain('#5a6a62'));for(let i=0;i<18;i++)kBox(-177.5+(i%9)*.62,y+1.5+(i/9|0)*.25,-52.98,.09,.09,.04,MT.glow(['#8affc1','#8affc1','#ffd166','#8affc1','#ff5d73'][(i*7)%5],2),{col:false});for(let i=0;i<5;i++)kDiscZ(-177.2+i*1.05,y+1.05,-52.98,.2,.05,MT.gloss('#f4f0e4'),12);
  kOnWall('h',-53.8,1,-166,3.4,y+1.4,1.3,PN('IF IT HISSES, RING DEREK. IF IT STOPS HISSING, RUN.','#1b1026','#ffd166',3.4,1.3));
  // the laundry end: dryers on the washers, folding tables, ironing, lines of sheets to walk between
  for(let i=0;i<7;i++){const z=-50+i*3;box(-166,y+1.12,z,-163,y+2.2,z+2,MT.plain('#d8dce4'),{col:false});kOnWall('v',-166,-1,z+1,.9,y+1.3,.7,mt('white','#1a2430',.5,0,{r:.1,m:.4}))}
  for(const x of[-182,-176]){table(x,1,4,1.3,MT.plain('#e9e3da'),.86,y);for(let i=0;i<5;i++)for(let k=0;k<2+i%3;k++)box(x-1.8+i*.75,y+.86+k*.09,.65,x-1.2+i*.75,y+.94+k*.09,1.3,MT.fabric(['#f4f4f0','#e9e3da','#c9d8e4'][(i+k)%3]),{col:false})}
  for(let r=0;r<3;r++){const z=7.5+r*3.4;kBeam([-190,y+2.35,z],[-168,y+2.35,z],.02,.02,steel,[0,1,0]);for(let i=0;i<7;i++){if((i+r)%4===3)continue;const x=-189+i*3;box(x,y+.35,z-.015,x+2.3,y+2.34,z+.015,MT.linen,{col:false});colBox(x,z-.05,x+2.3,z+.05,y,y+2.3)}}
  kBox(-169,y+.82,1.2,.4,.05,1.5,MT.fabric('#c9d8e4'),{col:false});for(const s of[-1,1])kBeam([-169,y,1.2+s*.55],[-169,y+.82,1.2-s*.35],.04,.04,steel,[1,0,0]);kShelves(-161,-24,3,'v',y,['#f4f4f0','#c9d8e4','#e9e3da','#7cc4ff']);kShelves(-161,-27.4,3,'v',y,['#f4f4f0','#ff8fc8','#e9e3da','#ffd166']);
  for(const[x,z]of[[-188.5,-6],[-171,-12]]){kBeam([x-.16,y,z],[x,y+.62,z],.3,.02,MT.gloss('#ffd166'),[0,0,1]);kBeam([x+.16,y,z],[x,y+.62,z],.3,.02,MT.gloss('#ffd166'),[0,0,1])}
  addLight(-178,y+3,-51,[.6,1,.8],8,.6);addLight(-179,CE-.7,11,[1,.92,.8],12,.8,1)})}
