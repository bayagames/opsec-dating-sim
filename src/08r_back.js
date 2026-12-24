/* ============ BACK OF HOUSE, LIVED IN ============
   What's in the rooms attendees never see: Con Ops, the press room, the speaker lounge, network ops and the plant room.
   The rooms themselves (walls, floors, lights) are built in 08l_halls.js and 08o_under.js; this is everything people
   have dragged into them over a week. Room numbers are world coordinates, except the plant room's (the hotel's plan). */
// steel shelving against a wall: w along it, boxes on every shelf
function kShelves(x,z,w,o,y,cols){const hz=o==='h',W=hz?w:.5,D=hz?.5:w,K=dr();for(const a of[-1,1])for(const b of[-1,1])box(x+a*(W/2-.02)-.02,y,z+b*(D/2-.02)-.02,x+a*(W/2-.02)+.02,y+2.02,z+b*(D/2-.02)+.02,K.k,{col:false});
 for(let k=0;k<4;k++){const h=y+.15+k*.58;box(x-W/2,h,z-D/2,x+W/2,h+.035,z+D/2,K.oak,{col:false,b:1});let u=-w/2+.08,n=0;while(u<w/2-.3){const r=hsh(x*3+k*7+n,z*5+k),bw=.28+r*.34,bh=.2+hsh(r*50,k)*.22;if(u+bw>w/2-.05)break;const cx=hz?x+u+bw/2:x,cz=hz?z:z+u+bw/2;if(hsh(n+k*3,x+z)<.86){if(r<.45)kCarton(cx,h+.035,cz,hz?bw:.38,bh,hz?.38:bw,n+k);else{const c=PTc(cols[Math.floor(hsh(r*90,n)*cols.length)]),e=hz?bw/2:.19,f=hz?.19:bw/2;box(cx-e,h+.035,cz-f,cx+e,h+.035+bh*.9,cz+f,c,{col:false,b:1});box(cx-e-.012,h+.035+bh*.78,cz-f-.012,cx+e+.012,h+.035+bh*.92,cz+f+.012,c,{col:false,b:1})}}u+=bw+.06;n++}}
 colBox(x-W/2,z-D/2,x+W/2,z+D/2,y,y+2)}
const PTc=(c,r)=>mt('white',c,.5,0,{r:r||.45});
// a camera, or a lamp, on three legs
function kTripod(x,z,y,h,f,lamp){const k=MT.gloss('#16161c'),s={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}[f];for(let i=0;i<3;i++){const a=i/3*Math.PI*2+.5;kBeam([x+Math.cos(a)*.4,y,z+Math.sin(a)*.4],[x,y+h-.1,z],.03,.03,k,[Math.sin(a),0,-Math.cos(a)])}
 if(lamp){box(x-(s[1]?.3:.06),y+h-.1,z-(s[1]?.06:.3),x+(s[1]?.3:.06),y+h+.32,z+(s[1]?.06:.3),k,{col:false});panel(x+s[0]*.066,y+h-.07,z+s[1]*.066,.54,.36,f,MT.glow('#fff4e0',1.5));addLight(x+s[0]*.5,y+h,z+s[1]*.5,[1,.95,.88],6,.55)}
 else{box(x-(s[1]?.08:.16),y+h-.1,z-(s[1]?.16:.08),x+(s[1]?.08:.16),y+h+.1,z+(s[1]?.16:.08),k,{col:false});kBox(x+s[0]*.2,y+h-.06,z+s[1]*.2,.12,.12,.12,MT.gloss('#2a2a34'),{col:false});kBox(x-s[0]*.12,y+h+.1,z-s[1]*.12,.03,.03,.03,MT.glow('#ff2a3a',3),{col:false})}
 colBox(x-.3,z-.3,x+.3,z+.3,y,y+h)}
// a kettle, a tower of cups, a tin of biscuits, on a cupboard against a wall
function kTeaPoint(x,z,o,y){const hz=o==='h',W=hz?1.8:.6,D=hz?.6:1.8,P=u=>hz?[x+u,z]:[x,z+u],K=dr();box(x-W/2+.03,y,z-D/2+.03,x+W/2-.03,y+.08,z+D/2-.03,K.k,{col:false});box(x-W/2,y+.08,z-D/2,x+W/2,y+.84,z+D/2,PTc('#2f7f86',.4));box(x-W/2-.02,y+.84,z-D/2-.02,x+W/2+.02,y+.88,z+D/2+.02,K.oak,{col:false,b:1});for(const s of[-1,1])for(let i=1;i<3;i++){const p=P(-.9+i*.6);if(hz)box(p[0]-.006,y+.1,z+s*.3-(s<0?.004:0),p[0]+.006,y+.82,z+s*.3+(s>0?.004:0),K.k,{col:false,sharp:1});else box(x+s*.3-(s<0?.004:0),y+.1,p[1]-.006,x+s*.3+(s>0?.004:0),y+.82,p[1]+.006,K.k,{col:false,sharp:1})}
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
  sofa(101,-79,2.6,'n','#7a3a4a',y);sofa(98,-75.4,1,'w','#3a6a6a',y);sofa(104,-75.4,1,'e','#3a6a6a',y);table(101,-75.6,1.2,.7,MT.wood,.42,y);kPaper(101.2,y+.42,-75.5,2);kMug(100.7,y+.42,-75.7,'#ff8fc8');
  kDesk(92.7,-98,2.4,.6,'w',MT.woodDark,y);kOnWall('v',92.2,1,-98,2,y+.95,1.3,mt('white','#b9c6d4',.5,0,{r:.05,m:.9}));for(let i=0;i<14;i++){const e=i<5?[-1.05,.95+i*.32]:i<9?[-1.05+(i-4)*.42,2.3]:[1.05,.95+(13-i)*.32];kBox(92.27,y+e[1],-98+e[0],.08,.08,.08,MT.glow('#ffe2b0',2.4),{col:false})}addLight(93.2,y+1.7,-98,[1,.86,.66],6,.7);kStool(93.6,-98,.48,MT.fabric('#7a3a4a'),y);
  for(const z of[-91,-88])kBox(92.8,y,z,.05,1.65,.05,MT.chrome,{col:false});box(92.78,y+1.62,-91,92.82,y+1.66,-88,MT.chrome,{col:false});for(let i=0;i<9;i++)box(92.6,y+.7,-90.8+i*.3,93,y+1.58,-90.72+i*.3,MT.fabric(['#2a2a3a','#7a3a2a','#d8f04a','#3a5a6a','#1a1a22','#8a6a4a','#5a2a4a','#e9e3da','#2a4a3a'][i]),{col:false});colBox(92.6,-91,93,-88,y,y+1.66);
  kOnWall('v',92.2,1,-80,5,y+1.2,1.6,signM('NEXT ON: YOU. AFTER THAT: ALSO YOU. SORRY.','#ffd98a','#1a1226',5,1.6));kOnWall('h',-110.8,1,101,7,y+1.3,1.3,PN('YOU ARE GOING TO BE FINE. YOUR SLIDES ARE ON THE STICK.','#fff4e0','#5a2a3a',7,1.3));
  for(const[x,z]of[[93,-110],[108.9,-65.2],[93.1,-65.2],[96.6,-104]])kPlant(x,z,1.35,y,'#e9e3da')}
 /* ---------- NETWORK OPS (x -64..-30, z -24..10) ---------- */
 {const y=BY;
  // the cases the network arrived in, drums of cable, spares, a fridge with one opinion on it
  for(let i=0;i<3;i++)for(let k=0;k<2-(i>1);k++)kFlight(-32.2,-21.6+i*1.7,1.5,2.2,.62,y+k*.76,k?'#2a3a6a':'#24232b');
  for(const[x,z,c]of[[-62.4,-14,'#ff8a3a'],[-62.4,-12.6,'#5ab4ff'],[-61.2,-13.4,'#7df0b8']]){kLathe(x,y,z,[[0,.5],[.05,.5],[.051,.26],[.45,.26],[.451,.5],[.5,.5],[.501,0]],MT.gloss('#efe8dc'),20);kLathe(x,y+.06,z,[[0,.4],[.37,.4]],MT.gloss(c),20)}
  kSoft(-31.2,y,-3.4,-30.4,y+1.5,-2.5,.09,MT.gloss('#7ce0d0'),{});colBox(-31.2,-3.4,-30.4,-2.5,y,y+1.5);kTube([[-31.24,y+.9,-3.25],[-31.24,y+1.3,-3.25]],.02,MT.chrome,6);kOnWall('v',-31.21,-1,-2.95,.6,y+1.05,.3,PN('NOT A SERVER','#1b1026','#ffd166',.6,.3));kTeaPoint(-30.7,-5.6,'v',y);
  for(let i=0;i<2;i++)kShelves(-63.35,-1.4+i*2.6,2.2,'v',y,['#e8604a','#3f8fb8','#ffc23a','#8adcc8'])}
 /* ---------- THE PLANT ROOM AND LAUNDRY (hotel plan: x -200..-160, z -54..20) ---------- */
 placed(HX,()=>{const y=BY,CE=-.4,red=MT.gloss('#d8455c'),steel=MT.metal;
  // two hot-water tanks in copper jackets, their pipes up into the ceiling, gauges, wheels to turn
  const cop=mt('white','#d08a52',.5,0,{r:.26,m:.7}),SIL=mt('white','#aeb2bc',.5,0,{r:.32,m:.75}),PT=PTc,wheel=(x,h,z,r)=>{kRing(x,h,z,r,.014,red,14,5);for(const a of[0,1.05,2.1])kTube([[x-Math.cos(a)*r,h,z-Math.sin(a)*r],[x+Math.cos(a)*r,h,z+Math.sin(a)*r]],.008,red,4)};
  for(const z of[-44,-34]){kLathe(-184,y,z,[[0,1.4],[.14,1.45],[.16,1.36],[2.9,1.36],[3.2,1.05],[3.4,.4],[3.41,0]],cop,30);colBox(-185.4,z-1.4,-182.6,z+1.4,y,y+3.5);for(let k=0;k<3;k++)kLathe(-184,y+.6+k*.95,z,[[0,1.37],[.0,1.39],[.09,1.39],[.09,1.37]],SIL,30);kTube([[-184,y+3.3,z],[-184,CE,z]],.13,red,10);kTube([[-182.7,y+.6,z],[-180.9,y+.6,z],[-180.6,y+.75,z],[-180.6,y+1,z],[-180.6,CE,z]],.085,cop,9);kTube([[-180.6,y+1.3,z],[-180.25,y+1.3,z]],.03,SIL,6);wheel(-180.6,y+1.42,z,.16);kDiscZ(-184,y+1.7,z+1.42,.2,.05,MT.gloss('#f4f0e4'),18);kBox(-183.96,y+1.74,z+1.475,.012,.13,.008,red,{col:false})}
  // two pumps between them, on plinths
  for(const z of[-39.8,-38.2]){box(-184.8,y,z-.5,-183.2,y+.2,z+.5,MT.concrete,{col:false});kTubeX(-184.7,-183.9,y+.55,z,.26,PT('#2f6fb8'));kLathe(-183.6,y+.2,z,[[0,.2],[.5,.3],[.62,.12],[1,.09]],PT('#2f6fb8'),16);kTube([[-183.6,y+1.1,z],[-183.6,CE-.5,z]],.08,MT.gloss('#2f7fd0'),9);colBox(-184.8,z-.5,-183.2,z+.5,y,y+1.2)}
  // each boiler's own flow pipe, with a wheel you mustn't touch
  for(let i=0;i<5;i++){const z=-48+i*6;kTube([[-193.4,y+.55,z+.9],[-191,y+.55,z+.9],[-190.6,y+.75,z+.6],[-190.6,y+1.1,z],[-190.6,CE,z]],.1,cop,9);wheel(-190.6,y+1.55,z,.2);colBox(-191,z-.2,-190.2,z+.2,y,y+3)}
  // the control board: the whole system drawn on enamel, with a lamp for every opinion it has
  box(-178,y,-53.75,-172.4,y+2.15,-53,PT('#e4e0d4',.35));box(-177.9,y+.9,-53,-172.5,y+2.08,-52.985,PT('#24345e',.3),{col:false});for(const[x0,h0,x1,h1,c]of[[-177.6,1.15,-173,1.18,'#ff5d73'],[-177.6,1.35,-173,1.38,'#7cc4ff'],[-176.4,1.15,-176.37,1.75,'#ff5d73'],[-174.6,1.35,-174.57,1.75,'#7cc4ff']])box(x0,y+h0,-52.985,x1,y+h1,-52.975,PT(c),{col:false,sharp:1});for(let i=0;i<14;i++)kBox(-177.4+(i%7)*.72,y+1.62+(i/7|0)*.22,-52.97,.09,.09,.03,MT.glow(['#8affc1','#8affc1','#ffd166','#8affc1','#ff5d73'][(i*7)%5],2),{col:false});for(let i=0;i<5;i++){kDiscZ(-177.2+i*1.05,y+.62,-52.98,.18,.04,MT.gloss('#fbf7ee'),18);kBox(-177.17+i*1.05,y+.67,-52.935,.012,.12,.008,red,{col:false})}
  kSuper('h',-53.8,1,-170,8,y+2.45,.42,'IF IT HISSES, RING DEREK. IF IT STOPS, RUN.',PAL.plum);
  // the laundry end: folding tables under towers of towels, ironing, lines of sheets to walk between
  const LN=['#fbf7ee','#9fd8ec','#ffd9e0','#fbf7ee','#ffe6b0','#cdbcff'];for(const x of[-182,-176]){table(x,1,4,1.3,PT('#f4f6f8',.35),.86,y);for(let i=0;i<5;i++)for(let k=0;k<3+(i*3+(x&1))%4;k++)kSoft(x-1.82+i*.76,y+.86+k*.085,.6,x-1.2+i*.76,y+.945+k*.085,1.35,.035,MT.fabric(LN[(i*2+(k%2?0:i))%6]),{})}
  for(let r=0;r<3;r++){const z=7.5+r*3.4;kTube([[-190,y+2.35,z],[-168,y+2.35,z]],.014,steel,4);for(const x of[-190,-179,-168])kTube([[x,y+2.35,z],[x,CE,z]],.01,steel,3);for(let i=0;i<7;i++){if((i+r)%4===3)continue;const x=-189+i*3,m=MT.fabric(LN[(i*2+r)%6]),n=9,q=k=>{const t=k/n;return[x+2.3*t,Math.sin(t*9+i*2+r)*.07,.35+.05*Math.sin(t*6+i)]};
    for(let k=0;k<n;k++){const a=q(k),b=q(k+1),N=(u)=>{const d=Math.cos(u/n*9+i*2+r)*.27;return nrm([-d,0,1])},A=N(k),B=N(k+1),I=v=>[-v[0],0,-v[2]];pq([a[0],y+a[2],z+a[1]],[b[0],y+b[2],z+b[1]],[b[0],y+2.34,z+b[1]*.25],[a[0],y+2.34,z+a[1]*.25],m,[A,B,B,A]);pq([b[0],y+b[2],z+b[1]],[a[0],y+a[2],z+a[1]],[a[0],y+2.34,z+a[1]*.25],[b[0],y+2.34,z+b[1]*.25],m,[I(B),I(A),I(A),I(B)])}
    for(const u of[.15,1.15,2.15])box(x+u-.012,y+2.28,z-.02,x+u+.012,y+2.38,z+.02,MT.gloss('#ffc23a'),{col:false,sharp:1});colBox(x,z-.05,x+2.3,z+.05,y,y+2.3)}}
  kBox(-169,y+.82,1.2,.4,.05,1.5,MT.fabric('#9fd8ec'),{col:false});for(const s of[-1,1])kBeam([-169,y,1.2+s*.55],[-169,y+.82,1.2-s*.35],.04,.04,steel,[1,0,0]);kShelves(-161,-24,3,'v',y,LN);kShelves(-161,-27.4,3,'v',y,['#f4f4f0','#ff8fc8','#e9e3da','#ffd166']);
  for(const[x,z]of[[-188.5,-6],[-171,-12]]){kBeam([x-.16,y,z],[x,y+.62,z],.3,.02,MT.gloss('#ffd166'),[0,0,1]);kBeam([x+.16,y,z],[x,y+.62,z],.3,.02,MT.gloss('#ffd166'),[0,0,1])}
  addLight(-175,y+2.8,-50.6,[.8,1,.92],8,.6)})}
