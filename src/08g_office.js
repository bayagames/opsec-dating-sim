/* ============ BRINDLE & CO: the third floor of 41 Cannon Street ============ */
/* An old insurer in a new building: bottle green, brass and oak against white, with the plants doing most of the work.
   A deep floor (x 496..540, z -4..24, floor y 0, the street 10.8 m below), glazed floor to ceiling on three sides:
     core (west)        lift lobby with two lifts, the WCs, the printer
     north-west         kitchen: green cupboards, a tiled wall, a long oak table under three lamps
     by the lifts       the front desk before a slatted screen with the firm's name on it
     middle             five desk pods between the columns, each on its own carpet under its own felt raft
     north-east         Linda's office, books on one wall      east     sofas in the sun       south-east  the meeting room
     south              your IT helpdesk corner, with the red stapler
     south-west         two phone booths and the bean bags nobody senior has sat in
   Morning sun comes in low from the east-south-east through the east and south glazing (baked). Outside: Cannon
   Street with its shops opposite, Mill Road and its church to the east, Victoria Park to the south, the city all round. */
const OX0=496,OX1=540,OZ0=-4,OZ1=24,OCH=3.4,OGY=-10.8;
function officeTextures(){
 tex('cork',512,320,(c,w,h)=>{c.fillStyle='#c79a68';c.fillRect(0,0,w,h);noise(c,w,h,9000,'#7a5230',.35);
  const notes=[['Fire drill, Thursday 10:00',PAL.paper],['Cake in the kitchen',PAL.butter],['MFA is not optional. Linda',PAL.paper],['Lost: blue mug',PAL.mint],['5-a-side?',PAL.sky],["Don't plug in USB sticks you find",PAL.coral],['Whoever fixed the blind: thank you',PAL.lilac],['Cat free to good home',PAL.paper]];
  notes.forEach((n,i)=>{const x=68+(i%4)*125,y=88+Math.floor(i/4)*150;c.save();c.translate(x,y);c.rotate((hsh(i,3)-.5)*.16);c.fillStyle='#00000030';c.fillRect(-49,-47,104,104);c.fillStyle=n[1];c.fillRect(-52,-52,104,104);c.fillStyle='#1d1138';c.font='700 17px "Atkinson Hyperlegible Next","Atkinson Hyperlegible",sans-serif';let ln='',yy=-20;for(const wd of n[0].split(' ')){if(c.measureText(ln+wd).width>92){c.fillText(ln,-44,yy);ln='';yy+=20}ln+=wd+' '}c.fillText(ln,-44,yy);c.fillStyle='#c0304a';c.beginPath();c.arc(0,-42,6,0,7);c.fill();c.restore()})});
 tex('wbrd',512,256,(c,w,h)=>{c.fillStyle='#fafaf6';c.fillRect(0,0,w,h);const F=s=>c.font=`700 ${s}px "Atkinson Hyperlegible Next",sans-serif`;F(30);c.fillStyle='#2a4a9a';c.fillText('Q3: synergy roadmap',26,46);c.strokeStyle='#2a4a9a';c.lineWidth=4;c.beginPath();c.moveTo(26,58);c.lineTo(320,56);c.stroke();
  c.strokeStyle='#c0304a';F(26);for(const[x,y,t]of[[44,118,'leads'],[194,118,'value'],[344,118,'???']]){rr(c,x-14,y-32,118,46,10);c.stroke();c.fillStyle='#c0304a';c.fillText(t,x,y)}c.beginPath();c.moveTo(152,110);c.lineTo(176,110);c.moveTo(302,110);c.lineTo(326,110);c.stroke();
  c.strokeStyle='#1a7a4a';c.beginPath();c.ellipse(400,200,38,23,0,0,7);c.stroke();c.beginPath();c.arc(436,174,14,0,7);c.stroke();c.beginPath();c.moveTo(449,174);c.lineTo(466,178);c.lineTo(449,182);c.stroke();c.fillStyle='#1a7a4a';F(20);c.fillText('the duck',300,238);c.fillStyle='#2a2a30';F(22);c.fillText('Action: ask Linda',28,186);c.fillText('re: the printer',28,216)});
 // the firm's mural: one very large umbrella, and the weather it was hired for
 tex('mural',1024,384,(c,w,h)=>{c.fillStyle='#f3ead8';c.fillRect(0,0,w,h);const G_='#1f5a4a';c.fillStyle='#cfe0d4';c.beginPath();c.arc(812,250,210,0,7);c.fill();c.strokeStyle='#7fb0a8';c.lineWidth=7;c.lineCap='round';for(let i=0;i<46;i++){const x=(i*173)%1060,y=(i*97)%380;c.beginPath();c.moveTo(x,y);c.lineTo(x-14,y+34);c.stroke()}
  const U=(x,y,r,cs)=>{c.save();c.translate(x,y);for(let k=0;k<cs.length;k++){const a=-1+2*k/cs.length,b=-1+2*(k+1)/cs.length;c.fillStyle=cs[k];c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(a*r*.9,-r*.86,a*r,0);c.quadraticCurveTo((a+b)/2*r,-r*.2,b*r,0);c.quadraticCurveTo(b*r*.9,-r*.86,0,-r);c.fill()}c.strokeStyle='#1d1138';c.lineWidth=r*.05;c.beginPath();c.moveTo(0,-r*1.08);c.lineTo(0,r*.78);c.arc(-r*.12,r*.78,r*.12,0,Math.PI*.95);c.stroke();c.restore()};
  U(300,226,196,[G_,'#e8745c','#ffc23a',G_,'#e8745c','#ffc23a']);U(640,268,92,['#e8745c','#fbf3e6','#e8745c','#fbf3e6']);U(866,226,130,['#ffc23a',G_,'#7fb0a8',G_,'#ffc23a']);c.fillStyle='#b8643e';for(let i=0;i<9;i++){const x=20+i*120,hh=26+((i*37)%44);c.fillStyle=['#d98b62','#1f5a4a','#c9a46a'][i%3];c.fillRect(x,h-hh,92,hh);c.fillStyle='#f3ead8';for(let q=0;q<4;q++)c.fillRect(x+10+q*20,h-hh+9,9,11)}});
 tex('screenXL',512,288,(c,w,h)=>{c.fillStyle='#103a30';c.fillRect(0,0,w,h);c.fillStyle='#fbf3e6';dFont(c,'Synergy, Q3',300,44,900);c.textBaseline='middle';c.fillText('Synergy, Q3',28,44);const b=[80,124,60,160,110,180];b.forEach((v,i)=>{c.fillStyle=i===5?'#ffc23a':'#7fd0b4';rr(c,36+i*72,264-v,50,v,6);c.fill()});c.strokeStyle='#e8745c';c.lineWidth=6;c.beginPath();b.forEach((v,i)=>c[i?'lineTo':'moveTo'](61+i*72,250-v*1.05));c.stroke();c.fillStyle='#fbf3e6aa';c.font='700 18px sans-serif';c.fillText('4 of 61',430,44)});
 tex('helpq',256,160,(c,w,h)=>{c.fillStyle='#07110d';c.fillRect(0,0,w,h);c.fillStyle='#8affc1';c.font='bold 16px monospace';c.fillText('TICKETS: 47',12,24);c.font='11px monospace';
  const t=['#4512 printer jammed','#4513 printer jammed (again)','#4514 cant find printer','#4515 printer is "looking at me"','#4516 gift cards?? from CEO','#4517 printer'];for(let i=0;i<t.length;i++){c.fillStyle=i===4?'#ff5d73':'#8affc1';c.fillText(t[i],12,48+i*18)}});
}
function buildOffice(){
 officeTextures();
 region('office',{fog:[.74,.8,.88],fr:[90,420],day:1});const RG=G.regions.office;RG.amb=[.68,.66,.66];RG.sky=1;RG.skyK=.9;RG.lmCap=18;RG.lmPages={high:4,medium:3,low:2};
 const SUN=[.78,.46,.42];RG.skyBox=[456,-12,-52,582,24,72];RG.streetY=-11;G.sun.office={d:SUN,c:[1,.9,.76],k:3.6,c0:[518,0,10],half:46,res:4096};
 const K=dr(),PT=(c,r)=>mt('white',c,.5,0,{r:r||.45}),FB=MT.fabric,BR_=MT.brass,GR='#1f5a4a',CO='#e8745c',BU='#f2b23a',OAT='#e8dcc6',
  M={paint:mt('white','#f4efe4',.5,0,{r:.9}),core:mt('white','#f4efe4',.5,0,{r:.9}),green:PT(GR,.5),oak:K.oak,floor:mt('carpetWool','#efe2cc',.6,0,{r:1}),walk:mt('parquet','#f4e2c8',.5,0,{r:.4}),terr:mt('terrazzo','#fbf0e2',.4,0,{r:.2}),
   ceil:mt('white','#fbf7ee',.5,0,{r:.95}),mull:PT('#26352f',.4),fac:mt('limestone','#e8dcc6',.5,0,{r:.8}),steel:mt('metal','#d8dce4',.5,0,{r:.3,m:.7}),black:PT('#18181e',.4),stoneW:mt('concrete','#e4dac8',.5,0,{r:.8}),lead:MT.plain('#5a5e66'),wal:mt('walnut',0,.6,0,{r:.4})};
 const wins=[];
 const WL=(o,f,a0,a1,h,m,inw)=>wallLine(o,f,a0,a1,0,h,m,inw);
 const rm=(x0,z0,x1,z1,fl,n,mc)=>{floorQ(x0,z0,x1,z1,0,fl);surf(x0,z0,x1,z1,0);if(n)(MAPR.office=MAPR.office||[]).push({x0,z0,x1,z1,y:0,n,c:mc||'#4a4a5a'})};
 /* ---------- the floor, the ceiling ---------- */
 rm(504.2,OZ0+.06,OX1-.06,OZ1-.06,M.floor,'Open plan','#3a3a4a');
 rm(OX0+.2,OZ0+.06,504.2,7,M.terr,'Kitchen','#4a4a3a');
 rm(OX0+.2,7.2,504.2,16.8,M.terr,'Lifts','#3a3a44');
 ceilQ(OX0+.2,OZ0+.06,OX1-.06,OZ1-.06,OCH,M.ceil);
 // an oak path from the lifts to the sofas, round the front desk, with a brass edge
 for(const[a,b,c,d]of[[504.2,10.9,506.6,13.1],[506.6,7.7,508.4,16.3],[508.4,7.7,512,9.1],[508.4,14.9,512,16.3],[512,7.7,530.9,9.1]]){floorQ(a,b,c,d,.005,M.walk)}
 for(const[a,b,c,d]of[[512,7.66,530.9,7.7],[512,9.1,530.9,9.14]])floorQ(a,b,c,d,.007,BR_);
 /* ---------- the curtain wall: glass floor to ceiling, mullions every 1.5 m, a low upstand ---------- */
 // o: 'h' along x at z=at, 'v' along z at x=at; out: which side is outdoors (+1/-1)
 const cw=(o,at,a0,a1,out)=>{const n=Math.round((a1-a0)/1.5),st=(a1-a0)/n;
  const B=(p0,y0,p1,y1,t0,t1,m)=>o==='h'?box(p0,y0,Math.min(t0,t1),p1,y1,Math.max(t0,t1),m,{col:false}):box(Math.min(t0,t1),y0,p0,Math.max(t0,t1),y1,p1,m,{col:false});
  B(a0,.12,a1,OCH,at-.01,at+.01,MT.glass);B(a0,0,a1,.12,at-.07,at+.07,M.mull);B(a0,2.62,a1,2.67,at-.06,at+.06,M.mull);
  for(let i=0;i<=n;i++){const p=a0+i*st;B(p-.03,.12,p+.03,OCH,at-.08,at+.08,M.mull)}
  for(let i=0;i<n;i++){const c=a0+(i+.5)*st;wins.push({o,at,c,w:st-.07,h:OCH-.12,y:.12,out,fl:0})}
  // a rolled blind at the head of every bay, a few of them half down because somebody complained about the glare
  for(let i=0;i<n;i++){const p=a0+i*st+.05,q=p+st-.1,h=hsh(i,at),d=h<.16?.95:h<.3?.55:.12;B(p,OCH-.1,q,OCH-.01,at-out*.17,at-out*.09,K.k);B(p+.02,OCH-d,q-.02,OCH-.08,at-out*.13,at-out*.125,FB('#efe4cf'));B(p+.02,OCH-d-.03,q-.02,OCH-d,at-out*.14,at-out*.115,BR_)}
  if(o==='h')colBox(a0,at-.1,a1,at+.1,0,OCH);else colBox(at-.1,a0,at+.1,a1,0,OCH);
  // outside: the facade bands at the slab edges, flush with the floors above and below
  const fo=at+out*.15;if(o==='h'){B(a0,-.7,a1,.12,at+out*.07,fo,M.fac);B(a0,OCH,a1,OCH+.75,at+out*.01,fo,M.fac)}else{B(a0,-.7,a1,.12,at+out*.07,fo,M.fac);B(a0,OCH,a1,OCH+.75,at+out*.01,fo,M.fac)}};
 cw('h',OZ0,OX0+.2,OX1-.08,-1);cw('v',OX1,OZ0+.08,OZ1-.08,1);cw('h',OZ1,504.2,OX1-.08,1);
 // the west party wall and the core walls
 WL('v',OX0,OZ0,OZ1,OCH,M.core,1);
 door('v',504,12,1.8,2.4,0);
 WL('h',7,OX0+.2,504.2,OCH,M.core,1);WL('h',16.8,OX0+.2,504.2,OCH,M.core,1);WL('v',504,7.2,16.8,OCH,MT.glass,1);
 door('v',504,21,.9,2.1,0);door('v',504,22.9,.9,2.1,0);WL('v',504,17,OZ1-.08,OCH,M.core,1);WL('h',OZ1-.2,OX0+.2,504,OCH,M.core,1);
 for(const[z,t]of[[21,'WC'],[22.9,'Accessible WC']]){box(504.08,0,z-.45,504.12,2.1,z+.45,M.oak);kTube([[504.16,.95,z+.32],[504.16,1.2,z+.32]],.014,BR_,6);kSuper('v',504.2,1,z,t==='WC'?.6:1.3,2.26,.24,t,GR)}
 /* ---------- lamps that light the ceiling as much as the floor ---------- */
 for(const[x,z]of[[508,2],[517.5,-1.8],[526,5.4],[517.5,6],[526,-1.8],[508,18.6],[517.5,15],[526,16.6],[535.5,9.6],[535.5,19.6],[535.5,.8],[500,1.4],[500,12]])addLight(x,2.1,z,[1,.95,.87],8.5,.42);
 /* ---------- the lift lobby: green marble round the lifts, oak slats on the rest ---------- */
 {const f=OX0+.2,GM=mt('marble','#3f8a72',.4,0,{r:.16});kWall('v',f,1,7.2,16.8,0,OCH,0,.03,GM);for(const z of[10,14]){kTq(f+.036,0,z,1.24,2.3,'e',MT.elev);for(const s of[-1,1])kWall('v',f,1,z+s*.68-.06,z+s*.68+.06,0,2.42,0,.09,BR_);kWall('v',f,1,z-.74,z+.74,2.3,2.42,0,.09,BR_);kWall('v',f,1,z-.3,z+.3,2.52,2.8,0,.05,K.k);kSuper('v',f+.05,1,z,.5,2.55,.22,'3','#ffc46a')}
  kWall('v',f,1,11.88,12.12,1.02,1.38,.03,.05,BR_);for(const y of[1.12,1.24])box(f+.05,y,11.97,f+.062,y+.06,12.03,MT.glow('#ffd166',1.4),{col:false});
  for(const[at,s]of[[7,1],[16.8,-1]])kDress('h',at,s,f+.05,503.95,0,{m:K.slat,y1:2.9,tm:BR_,cap:0});kSuper('h',7.27,1,500.1,4.4,1.9,.62,'Third floor','#f6ead2');kSuper('h',7.27,1,500.1,4.4,1.45,.3,'Brindle & Co, insurers since 1887','#ffc46a');kPicture('h',16.72,-1,500.1,1.7,1.25,1.15,MT.art2,BR_,1);
  const cx=500.1,cz=12;for(let r=0;r<2;r++){const a=[[cx-2.6+r*.18,cz-3.4+r*.18],[cx+2.6-r*.18,cz+3.4-r*.18]],m=r?BR_:M.green,t=r?.03:.12;floorQ(a[0][0],a[0][1],a[1][0],a[0][1]+t,.005,m);floorQ(a[0][0],a[1][1]-t,a[1][0],a[1][1],.005,m);floorQ(a[0][0],a[0][1]+t,a[0][0]+t,a[1][1]-t,.005,m);floorQ(a[1][0]-t,a[0][1]+t,a[1][0],a[1][1]-t,.005,m)}
  kHalo(cx,2.72,cz,.95,{top:OCH,in:1});addLight(cx,2.5,cz,[1,.93,.82],7,.8,1);kSeatBench(501.3,16.2,2.2,'x',0,{w:.5,m:M.green});kPlant(503.3,7.85,1.7,0,OAT);kPlant(497,7.85,1.4,0,CO);kPlant(503.3,16.1,1.5,0,OAT)}
 /* ---------- the kitchen ---------- */
 {const f=OX0+.2,CB=PT(GR,.35),TI=mt('metro','#8fc4b0',.25,0,{r:.14}),WM=mt('marble','#fffaf2',.4,0,{r:.18});// the run along the west wall, z -3.4..4
  box(f,.08,-3.4,f+.58,.86,4,CB);box(f,0,-3.36,f+.52,.08,3.96,K.k,{col:false});kSoft(f,.86,-3.42,f+.64,.91,4.02,.012,WM,{b:1});colBox(f,-3.4,f+.64,4,0,.9);
  {const n=12,dw=7.4/n;for(let i=0;i<n;i++){const z=-3.4+i*dw;box(f+.58,.1,z+.012,f+.598,.84,z+dw-.012,CB,{col:false});box(f+.61,.7,z+dw/2-.07,f+.622,.715,z+dw/2+.07,BR_,{col:false})}}
  kWall('v',f,1,-3.94,4.0,.91,2.72,0,.02,TI);for(const y of[1.52,2.02]){kWall('v',f,1,-3.4,1.2,y,y+.04,.02,.28,M.oak);kWall('v',f,1,-3.36,1.16,y-.012,y,.05,.08,MT.glow('#ffe0a8',1.6))}
  for(let i=0;i<9;i++)kMug(f+.16,1.56,-3.2+i*.24,[CO,'#fbf3e6',BU,'#7fb0a8'][i%4]);for(let i=0;i<5;i++)kLathe(f+.16,1.56,-.7+i*.36,[[0,.07],[.16,.075],[.17,.06],[.19,.062],[.2,0]],mt('white',['#f2e4c8','#c9a46a','#8a5a3a'][i%3],.5,0,{r:.25}),12);for(let i=0;i<8;i++)kLathe(f+.16,2.06,-3.2+i*.3,[[0,.02],[.01,.09],[.05,.12]],PT(['#fbf3e6','#7fb0a8',CO][i%3],.3),12);kFoliage(f+.18,.5,2.06,.42,3,4);kFoliage(f+.18,1,1.56,.34,0,8);
  // cupboards over the machines, a brass tap over a white sink, a kettle that sounds like a jet
  kWall('v',f,1,1.4,4,1.52,2.42,0,.36,CB);for(let i=0;i<4;i++){const z=1.4+i*.65;kWall('v',f,1,z+.012,z+.638,1.54,2.4,.36,.375,CB);kWall('v',f,1,z+.5,z+.56,1.6,1.614,.38,.394,BR_)}kWall('v',f,1,1.45,3.95,1.505,1.52,.1,.14,MT.glow('#ffe0a8',1.6));
  box(f+.1,.905,-.25,f+.52,.918,.55,M.steel,{col:false});box(f+.14,.91,-.2,f+.48,.922,.5,PT('#e8e8e4',.2),{col:false});kTube([[f+.08,.91,.15],[f+.08,1.24,.15],[f+.14,1.31,.15],[f+.24,1.3,.15],[f+.28,1.2,.15]],.016,BR_,7);
  kLathe(f+.28,.91,1.54,[[0,.09],[.02,.1],[.15,.085],[.2,.05],[.215,.02],[.24,.018]],PT(CO,.2),16);kTube([[f+.28,1.09,1.63],[f+.28,1.14,1.72],[f+.28,1.02,1.72]],.012,K.k,5);kEspresso(f+.32,2.42,.91,'e');kSoft(f+.08,.91,3.08,f+.48,1.2,3.72,.04,PT('#fbf3e6',.3),{});box(f+.48,.96,3.13,f+.485,1.15,3.52,PT('#20242a',.1),{col:false});
  // the fridge, and the note on it
  kSoft(f,.06,4.06,f+.68,1.92,4.86,.09,PT(CO,.22),{});colBox(f,4.06,f+.7,4.86,0,1.9);kWall('v',f+.68,1,4.08,4.84,1.26,1.272,0,.004,K.k);for(const[y0,y1]of[[1.36,1.72],[.8,1.18]])kTube([[f+.69,y0,4.14],[f+.73,y0+.02,4.14],[f+.73,y1-.02,4.14],[f+.69,y1,4.14]],.012,MT.chrome,6);
  kOnWall('v',f+.69,1,4.5,.42,1.38,.32,superM('Who took|my yoghurt','#1d1138',.42,.32));kWall('v',f+.68,1,4.27,4.73,1.36,1.72,.002,.006,PT('#ffd166',.9));for(const[z,c]of[[.9,CO],[1.08,GR]])kMug(f+.34,.91,z,c);kBins('v',f,1,5.8,0);
  vfx('steam',{b0:[f+.27,1.2,1.7],n:14,size:.4,col:[1,1,1],op:.22,sp:1.1});vfx('steam',{b0:[f+.4,1.33,2.42],n:10,size:.35,col:[1,1,1],op:.18,sp:1.3});
  addLight(f+1.3,2.3,-1.6,[1,.88,.66],5,.5);addLight(f+1.3,2.3,2.4,[1,.88,.66],5,.5)}
 // the long table, its stools and three lamps
 {kSoft(500.0,1.0,-1.6,501.0,1.06,2.8,.02,M.oak,{b:1});for(const z of[-1.2,2.4]){kTube([[500.14,0,z],[500.5,1,z]],.03,BR_,7);kTube([[500.86,0,z],[500.5,1,z]],.03,BR_,7)}colBox(500,-1.6,501,2.8,0,1.04);
  for(const z of[-.9,.6,2.1])for(const x of[499.5,501.5])kBarStool(x,z,.74,FB(z===.6?CO:GR),0,0);kMug(500.3,1.06,.5,'#7cc4ff');kPaper(500.66,1.06,1.6,3);kVase(500.5,1.06,-.2,.3,PT('#fbf3e6',.3),1);kLathe(500.5,1.06,1.05,[[0,.1],[.02,.16],[.09,.2]],PT(BU,.3),16);for(let i=0;i<5;i++)kLathe(500.5+Math.cos(i*1.3)*.08,1.1,1.05+Math.sin(i*1.3)*.08,[[0,.01],[.03,.045],[.075,.03],[.085,0]],PT(['#d8323c','#8fc45a','#e8923a'][i%3],.3),8);
  for(const z of[-.8,.6,2])kPendant(500.5,OCH,z,1.2,.21,'#ffe2b0',5.5,.75,GR)}
 {const x=503.4,z=6.7;kSoft(x-.17,0,z-.17,x+.17,1.02,z+.17,.03,PT('#f4efe4',.25),{});kLathe(x,1.02,z,[[0,.06],[.04,.07],[.08,.14],[.4,.14],[.44,.1],[.45,0]],mt('white','#9ad0f4',.5,0,{glass:1}),16);for(const k of[-.05,.05])box(x+k-.02,.78,z-.2,x+k+.02,.84,z-.17,PT(k<0?'#2a6ad8':'#d8323c',.3),{col:false});colBox(x-.17,z-.17,x+.17,z+.17,0,1.4)}
 kWall('h',7,-1,498.6,501.9,1.0,2.4,0,.03,M.oak);kOnWall('h',6.97,-1,500.25,2.1,1.06,1.28,mt('cork',0,1,0,{r:.9}));kOnWall('h',6.97,-1,501.6,.5,1.1,.72,MT.art0);
 /* ---------- armchairs by the north window ---------- */
 kRug(505.6,-3.7,510.2,-.6,0,mt('rug',0,1,0,{r:1}),GR);sofa(506.4,-2.2,.9,'w',CO);sofa(509.4,-2.2,.9,'e',GR);table(507.9,-2.2,.8,.8,M.oak,.42);kMug(507.7,.42,-2.3,'#ffd166');kPaper(508.05,.42,-2.1,3);kPlant(505.1,-3.35,1.7,0,OAT);kPlant(511,-3.35,1.5,0,CO);kPlant(504.9,.2,1.2,0,GR);
 /* ---------- the front desk, and the firm's name on a slatted screen behind it ---------- */
 {const x0=509.4,x1=509.62,z0=9.5,z1=14.5;box(x0+.02,0,z0,x1-.02,2.7,z1,K.k);kWall('v',x0+.02,-1,z0,z1,.1,2.7,0,.05,K.slat);kWall('v',x1-.02,1,z0,z1,.1,2.7,0,.03,FB(GR));for(const z of[z0,z1-.06])box(x0-.05,0,z,x1+.03,2.76,z+.06,BR_,{col:false});box(x0-.05,2.7,z0,x1+.03,2.76,z1,BR_,{col:false});colBox(x0-.05,z0,x1+.03,z1,0,2.7);
  kOnWall('v',x0-.06,-1,12,3.3,1.72,.66,mt(superM('Brindle & Co','#ffd9a0',3.3,.66).t,0,1,1,{k:1.5,cut:1}));kSuper('v',x0-.035,-1,12,2,1.42,.22,"We're covered.",'#f6ead2');kPlanter(508.75,z0+.05,509.3,z0+1.1,.55,0,PT(OAT,.6));kPlanter(508.75,z1-1.1,509.3,z1-.05,.55,0,PT(OAT,.6));
  // the back of it is a pinboard for the whole floor
  kOnWall('v',x1+.015,1,11,2.1,1.05,1.3,mt('cork',0,1,0,{r:.9}));kWhiteboard('v',x1+.01,1,13.2,2,1.0,1.2,1);
  const F=(r,k)=>{const p=[];for(let i=0;i<=10;i++){const a=-1+2*i/10;p.push([507.0-.45*Math.cos(a*1.3)*r+k,12+a*1.45*r])}return p};const o1=F(1,0),o2=F(1,.62).reverse();kExt(o1.concat(o2),.06,1.02,PT(GR,.4),M.wal);kExt(F(1.03,-.03).concat(F(1.03,.66).reverse()),1.02,1.07,mt('marble','#fffaf2',.4,0,{r:.18}),mt('marble','#fffaf2',.4,0,{r:.18}));colBox(506.5,10.6,507.7,13.4,0,1.05);for(let i=0;i<o1.length-1;i++){const a=o1[i],b=o1[i+1];kBeam([a[0]-.008,.14,a[1]],[b[0]-.008,.14,b[1]],.016,.03,MT.glow('#ffd9a0',1.6))}
  kMonitor(507.3,1.07,13.0,'e',MT.dash);kVase(507.0,1.07,11.2,.34,PT(CO,.3),1);kChair(508.15,12,'w',0,CO);for(const z of[10.8,12,13.2])kGlobe(507,OCH,z,.75,.16,'#ffe6c0',4.5,.6)}
 /* ---------- by the core: printer, paper, bins, a green wall with a line of brass ---------- */
 {const f=504.2;kWall('v',f,1,17,20.4,0,1.2,0,.03,M.green);kWall('v',f,1,17,20.4,1.2,1.23,0,.045,BR_);kWall('v',f,1,21.55,22.3,0,1.2,0,.03,M.green);kSoft(f+.06,.05,18.3,f+.76,1.02,19.06,.04,PT('#efeae0',.35),{});kSoft(f+.08,1.02,18.34,f+.72,1.16,19.0,.03,PT('#3a3c46',.35),{});box(f+.3,1.16,18.44,f+.62,1.22,18.9,PT('#efeae0',.35),{col:false});for(const y of[.3,.52,.74])kWall('v',f+.76,1,18.36,19,y,y+.012,0,.004,K.k);colBox(f,18.3,f+.78,19.06,0,1.2);
  box(f+.76,.86,18.44,f+.766,.97,18.76,MT.glow('#ff5d73',1.8),{col:false});kOnWall('v',f+.768,1,18.6,.3,.875,.08,superM('PC LOAD LETTER','#2a0a10',.3,.08));for(let i=0;i<4;i++)kCarton(f+.36,i*.24,19.5,.42,.235,.4,i);kBins('v',f,1,17.6,0);kSuper('v',f,1,18.7,2.6,1.72,.34,'Please be kind to it','#1f5a4a')}
 /* ---------- structural columns: green, with planting round their feet ---------- */
 for(const[x,z]of[[513,6],[522,6],[513,15],[522,15]]){kLathe(x,0,z,[[0,.27],[OCH,.27]],M.green,22);kLathe(x,0,z,[[0,.5],[.05,.52],[.42,.55],[.44,.5],[.38,.49]],PT(OAT,.6),22);kDisc(x,.37,z,.5,PT('#2e2018',.95),20);for(let i=0;i<7;i++){const a=i*.9;kFoliage(x+Math.cos(a)*.38,z+Math.sin(a)*.38,.36,.5,[0,3,1,3][i%4],i+x)}kLathe(x,2.5,z,[[0,.27],[0,.33],[.05,.33],[.05,.27]],BR_,22);colBox(x-.5,z-.5,x+.5,z+.5,0,OCH)}
 /* ---------- desk pods: six desks back to back under a felt raft, each on its own carpet ---------- */
 const things=(x,z,i)=>{const t=i%5;if(t===0){kMug(x,.745,z,[CO,GR,BU,'#7cc4ff'][i%4]);kPaper(x-.2,.745,z,2)}else if(t===1)kFoliage(x,z,.8,.3,3,i);else if(t===2){for(let k=0;k<4;k++)box(x-.12,.745+k*.03,z-.1,x+.12,.772+k*.03,z+.1,PT(['#c0304a','#2a4a8a','#e8dcc6','#1f5a4a'][(k+i)%4],.7),{col:false})}else if(t===3)kLamp(x,z,.745,.36,'#ffe2b0',BR_);else{kPaper(x,.745,z,4);kMug(x+.18,.745,z+.05,'#fbf3e6')}
  if(t===1)kLathe(x,.745,z,[[0,.05],[.09,.065],[.1,.05]],PT(i%2?CO:OAT,.5),12)};
 const pod=(cx,cz,cols,carpet,sd)=>{const x0=cx-2.4;floorQ(cx-3,cz-2.2,cx+3,cz+2.2,.004,mt('carpetTile',carpet,.5,0,{r:1}));for(let k=0;k<3;k++)kSoft(x0+.03+k*1.6,.8,cz-.025,x0+1.57+k*1.6,1.2,cz+.025,.02,FB(cols[2]),{b:1});
  for(let i=0;i<3;i++){const x=x0+.8+i*1.6,h=sd+i*3;for(const s of[-1,1]){kSoft(x-.78,.71,cz+s*.42-.38,x+.78,.745,cz+s*.42+.38,.01,M.oak,{b:1});for(const e of[-.7,.7]){box(x+e-.02,0,cz+s*.42-.32,x+e+.02,.71,cz+s*.42-.28,M.steel,{col:false});box(x+e-.02,0,cz+s*.42+.28,x+e+.02,.71,cz+s*.42+.32,M.steel,{col:false})}
    kMonitor(x-.1,.745,cz+s*.18,s<0?'n':'s',(i+s+sd)%2?MT.dash:MT.code);kKeyboard(x-.1,.745,cz+s*.55,'x');kChair(x-.05+.1*hsh(h,s),cz+s*(1.05+.16*hsh(s,h)),s<0?'s':'n',0,cols[(i+(s>0?1:0))%2]);things(x+.52,cz+s*.46,h+(s>0?1:0));
    if((i+sd)%2&&s>0)box(x-.62,.06,cz+s*.42-.3,x-.24,.6,cz+s*.42+.3,PT('#efeae0',.5),{col:false})}}
  colBox(x0,cz-.82,x0+4.8,cz+.82,0,.76);kRaft(cx-2.5,cz-1.2,cx+2.5,cz+1.2,2.86,cols[2]);for(const s of[-1,1])kLine(cx-2.2,cz+s*.62,cx+2.2,cz+s*.62,2.62,2.86,'#fff4e4',7,.5,2);for(const a of[-2.3,2.3])for(const b of[-1,1])box(cx+a-.006,2.95,cz+b-.006,cx+a+.006,OCH,cz+b+.006,K.fx,{col:false,sharp:1,nt:1});
};
 const podSign=(cx,cz,t,col)=>{for(const s of[-1,1]){const z=cz+s*1.32,w=t.length*.2+.5;kSoft(cx-w/2,2.36,z-.03,cx+w/2,2.74,z+.03,.02,PT(col,.5),{b:1});for(const e of[-.35,.35])box(cx+w*e-.006,2.74,z-.006,cx+w*e+.006,OCH,z+.006,K.fx,{col:false,sharp:1,nt:1});kSuper('h',z+s*.03,s,cx,w-.3,2.42,.26,t,'#fff6e6')}};
 pod(517.5,1.6,['#2f7f7c','#e8dcc6',GR],"#b8d8c8",1);podSign(517.5,1.6,'Accounts',GR);pod(517.5,12.2,[CO,'#e8dcc6','#c8553f'],"#f0c8b4",2);podSign(517.5,12.2,'Claims','#c8553f');pod(517.5,19.8,[BU,GR,'#d99a2a'],"#f4dca0",3);podSign(517.5,19.8,'Marketing','#b87a1c');pod(526,1.6,['#3a5a8a','#e8dcc6','#3a5a8a'],"#b8c8e4",4);podSign(526,1.6,'Underwriting','#3a5a8a');pod(526,12.8,['#8a5a8a','#e8dcc6','#8a5a8a'],"#dcc4dc",5);podSign(526,12.8,'Legal','#7a4a7a');
 /* ---------- fins over the oak path ---------- */
 kFins(512.2,7.7,530.8,9.1,OCH,{along:'z',gap:.62,h:.3,t:.05,m:M.oak,drop:.02});for(const x of[514.5,519,523.5,528])kPendant(x,OCH,8.4,.72,.13,'#ffe2b0',5,.55,'brass');
 /* ---------- phone booths, bean bags, a shelf of games ---------- */
 for(const z of[17.7,19.0]){const x=511,m=FB(z<18?CO:GR),T=PT(z<18?'#e8745c':GR,.45);box(x-.55,0,z-.58,x+.62,.08,z+.58,K.k,{col:false});box(x+.5,.08,z-.58,x+.62,2.3,z+.58,T);for(const s of[-1,1])box(x-.55,.08,z+s*.55-.05,x+.5,2.3,z+s*.55+.05,T,{col:false});kWall('v',x+.62,1,z-.5,z+.5,.2,2.2,0,.035,K.slat);if(z<18)kWall('h',z-.6,-1,x-.5,x+.56,.2,2.2,0,.035,K.slat);else kWall('h',z+.6,1,x-.5,x+.56,.2,2.2,0,.035,K.slat);kSoft(x-.6,2.3,z-.62,x+.64,2.42,z+.62,.04,T,{b:1});box(x+.46,.08,z-.5,x+.5,2.3,z+.5,m,{col:false});box(x-.57,.08,z-.5,x-.55,2.3,z+.5,MT.glass,{col:false});box(x-.6,.1,z-.52,x-.54,2.3,z-.47,BR_,{col:false});box(x-.6,.1,z+.47,x-.54,2.3,z+.52,BR_,{col:false});box(x+.14,.98,z-.5,x+.46,1.02,z+.5,M.oak,{col:false,b:1});kBarStool(x-.14,z,.66,m,.08,0);kTelephone(x+.3,1.02,z-.2,z<18?BU:CO);floorDn(x-.3,z-.3,x+.2,z+.3,2.29,MT.glow('#fff0d8',1.6));addLight(x-.1,2.1,z,[1,.9,.74],2.4,.5,1);colBox(x-.6,z-.6,x+.62,z+.6,0,2.4)}
 kRug(505.5,20.6,510.6,23.6,0,mt('carpetWool','#e8a890',.8,0,{r:1}),GR);kBean(506.6,22.6,CO,0,1,.4);kBean(508.2,23.1,BU,0,1,-.3);kBean(509.6,22.2,GR,0,1,-1);kLathe(508.1,0,21.7,[[0,.2],[.02,.22],[.05,.05],[.36,.05],[.38,.4],[.42,.4],[.43,0]],PT(OAT,.4),20);kMug(508.0,.42,21.7,CO);kPlant(505.2,23.3,1.7,0,OAT);kPlant(511.2,23.3,1.5,0,CO);kPlant(511.5,20.5,1.3,0,GR);
 kHalo(508.1,2.75,22.2,1.0,{top:OCH,in:1});addLight(508.1,2.5,22.2,[1,.92,.8],6,.6,1);
 /* ---------- your helpdesk: the south-east corner of the open plan ---------- */
 {floorQ(523.4,19.5,530.6,23.9,.004,mt('carpetTile','#b4e0c8',.5,0,{r:1}));kDesk(526.6,22.6,3.2,.8,'s',M.oak);kDesk(528.6,21.4,1.6,.8,'e',M.oak);
  kMonitor(526.0,.74,22.82,'n',MT.code);kMonitor(527.1,.74,22.82,'n',mt('helpq',0,1,1,{k:1.2}));kKeyboard(526.6,.74,22.3,'x');
  kSoft(525.3,.74,22.25,525.42,.8,22.45,.012,PT('#d8242e',.2),{});kSoft(525.28,.8,22.27,525.44,.84,22.43,.015,PT('#d8242e',.2),{});
  kMug(527.8,.74,22.4,'#8affc1');kPaper(528.6,.74,20.9,4);kCarton(528.62,.74,21.75,.42,.2,.4,2);kLathe(525.6,.74,22.75,[[0,.05],[.05,.06],[.08,.03],[.3,.045],[.38,.02],[.4,0]],MT.lava,12);kChair(526.6,21.6,'s',0,CO);kLamp(528.2,22.75,.74,.4,'#ffe2b0',BR_);
  // the spares shelf, the rack that runs the floor, a pegboard of cables, a line of green neon
  kShelves(530.2,22.6,1.5,'v',0,[CO,GR,BU]);kRackUnit(523.9,23.1,'n',0);kPlant(523.7,20.2,1.4,0,CO);
  const z=23.62;box(525,1.32,z,528.4,2.62,z+.05,M.wal,{col:false,b:1});for(let i=0;i<9;i++){const x=525.25+i*.36;kTube([[x,2.45,z-.03],[x-.1,2.2,z-.04],[x-.06,1.9,z-.04],[x+.06,1.9,z-.04],[x+.1,2.2,z-.04],[x,2.45,z-.03]],.018,PT(['#1d1b24',CO,'#7cc4ff',BU,'#7df0b8'][i%5],.5),5)}
  box(525.0,2.44,21.87,528.6,3.02,21.89,K.k,{col:false,b:1});kOnWall('h',21.865,-1,526.8,3.4,2.5,.5,mt(superM('IT helpdesk','#7dffc0',3.4,.5).t,0,1,1,{k:1.7,cut:1}));kOnWall('h',21.895,1,526.8,3.4,2.5,.5,mt(superM('IT helpdesk','#7dffc0',3.4,.5).t,0,1,1,{k:1.7,cut:1}));for(const k of[-1.5,1.5])box(526.8+k-.006,3,21.874,526.8+k+.006,OCH,21.886,K.fx,{col:false,sharp:1,nt:1});addLight(526.8,2.4,21.2,[.55,1,.78],4.5,.45);kLine(525.2,22.6,528.2,22.6,2.9,OCH,'#fff4e4',6,.6,2)}
 /* ---------- Linda's office: glass to the floor, books on the south wall ---------- */
 door('v',531,2.6,1,2.25,0);WL('v',531,OZ0+.1,4.8,OCH,MT.glass,1);WL('h',4.8,531,OX1-.1,OCH,M.paint,1);
 for(const x of[531.0,531.2])for(const z of[OZ0+.1,2.06,3.14,4.7])box(x-.02,0,z-.03,x+.02,OCH,z+.03,BR_,{col:false});for(const q of[[-3.9,2.05],[3.15,4.7]])box(531.06,1.0,q[0],531.075,1.5,q[1],mt('white','#ffffff',.5,0,{glass:1}),{col:false});
 kSuper('v',531.0,-1,.2,1.7,1.56,.3,'Linda','#1f5a4a');kSuper('v',531.0,-1,.2,1.7,1.36,.14,'IT and Facilities','#1f5a4a');
 {kRug(533.2,-2.4,538.2,3.2,0,mt('rug',0,1,0,{r:1}),CO);kDesk(535.8,.3,1.9,.85,'w',M.wal);kMonitor(535.55,.74,.0,'e',MT.dash);kKeyboard(535.95,.74,.0,'z');kMug(535.6,.74,.62,'#c0304a');kPaper(536,.74,-.42,3);kTelephone(535.95,.74,.95,'#24493a');kBanker(535.6,.74,-.48);
  kChair(536.75,.3,'w',0,GR);for(const z of[-.4,1])kChair(534.5,z,'e',0,CO);kBookWall('h',4.8,-1,532.4,539.6,0,2.9);
  // a low cupboard under the east window, with everything she's ever been given for long service
  kSoft(539.1,.1,-3.4,539.7,.62,2.6,.02,M.wal,{b:1});colBox(539.1,-3.4,539.8,2.6,0,.62);kVase(539.4,.62,-2.8,.4,PT(OAT,.4),2);kFoliage(539.4,-1.8,.64,.6,2,3);kLathe(539.4,.62,-.6,[[0,.09],[.02,.09],[.05,.02],[.16,.02],[.2,.07],[.32,.09]],BR_,14);kLathe(539.4,.62,0,[[0,.08],[.16,.09],[.18,.02],[.26,.05]],MT.chrome,14);for(let i=0;i<3;i++)box(539.35,.62,.6+i*.44,539.4,.9,.9+i*.44,BR_,{col:false});kPlant(532,-3.3,1.8,0,OAT);kPlant(538.6,-3.4,1.4,0,CO);
  // her coat, on a stand that has seen off three managers
  kLathe(531.9,0,4.1,[[0,.2],[.03,.2],[.05,.03],[1.75,.025],[1.8,.04],[1.83,0]],M.wal,12);kLathe(531.9,.7,4.1,[[0,.2],[.5,.17],[.85,.13],[.95,.05]],FB('#c0304a'),12);kHalo(535.4,2.7,.3,.8,{top:OCH,in:1});addLight(535.4,2.4,.3,[1,.93,.82],6,.7,1)}
 /* ---------- sofas in the sun ---------- */
 kRug(532.6,6.9,538.6,12.9,0,mt('carpetWool','#f0c8a8',.8,0,{r:1}),GR);sofa(535.5,7.0,2.6,'n',GR);sofa(535.5,12.8,2.6,'s',CO);sofa(538.6,9.9,.95,'e',BU);kLathe(535.5,0,9.9,[[0,.42],[.04,.44],[.3,.36],[.32,.7],[.37,.72],[.38,0]],M.wal,30);colBox(534.8,9.2,536.2,10.6,0,.38);kMug(535.3,.38,9.8,'#ffd166');kPaper(535.7,.38,10.1,3);kVase(535.55,.38,9.5,.26,PT('#fbf3e6',.3),1);
 kPlant(539.2,5.8,1.9,0,OAT);kPlant(539.2,14.1,1.7,0,CO);kPlant(531.9,5.5,1.4,0,GR);kPicture('h',5.0,1,533.6,1.3,1.35,1.1,MT.art1,BR_,1);kPicture('h',5.0,1,536.4,1.7,1.35,1.1,MT.art3,BR_,1);kHalo(535.5,2.62,9.9,1.5,{top:OCH,in:1});kHalo(535.5,2.95,9.9,.8,{top:OCH,in:1});addLight(535.5,2.4,9.9,[1,.92,.78],8,.8,1);
 /* ---------- the meeting room ---------- */
 door('v',531,17.2,1,2.25,0);WL('h',15,531,OX1-.1,OCH,M.paint,1);WL('v',531,15.2,OZ1-.1,OCH,MT.glass,1);
 for(const z of[15.24,16.66,17.74,23.7])for(const x of[531.0,531.2])box(x-.02,0,z-.03,x+.02,OCH,z+.03,BR_,{col:false});box(531.06,1.0,17.75,531.075,1.5,23.7,mt('white','#ffffff',.5,0,{glass:1}),{col:false});kSuper('v',531,-1,20.6,2.6,1.62,.4,'The Duck Pond','#1f5a4a');
 kOnWall('h',15,-1,535.5,8.6,.12,3.2,mt('mural',0,1,0,{r:.8}));for(const y of[.08,3.32])kWall('h',15,-1,531.2,539.8,y,y+.04,0,.03,BR_);
 {floorQ(531.3,15.3,539.9,23.9,.004,mt('carpetTile','#cfe4d4',.5,0,{r:1}));const cx=535.6,cz=19.5,p=[];for(let i=0;i<=8;i++){const a=Math.PI*i/8;p.push([cx+Math.cos(a)*.72,cz+1.5+Math.sin(a)*.6])}for(let i=0;i<=8;i++){const a=Math.PI+Math.PI*i/8;p.push([cx+Math.cos(a)*.72,cz-1.5+Math.sin(a)*.6])}kExt(p,.71,.76,M.oak,M.oak);for(const z of[18.2,20.8])kLathe(cx,0,z,[[0,.34],[.03,.34],[.06,.07],[.71,.06]],M.green,18);colBox(534.9,17.5,536.3,21.5,0,.76);
  for(const z of[18.2,19.5,20.8]){kChair(534.2,z,'e',0,GR);kChair(537.0,z,'w',0,GR)}kChair(535.6,22.3,'n',0,CO);
  for(const[a,b]of[[531.3,534.3],[536.9,539.8]])kFelt('h',15.2,1,a,b,.12,3.2,[GR,'#7fb0a8',OAT,CO],.75);kWall('h',15.2,1,534.35,536.85,1.0,2.44,0,.05,K.k);kOnWall('h',15.25,1,535.6,2.4,1.05,1.34,mt('screenXL',0,1,1,{k:1.1}));kSeatBench(539.3,19.5,4,'z',0,{w:.5,m:M.green});
  // the whiteboard on wheels, with the duck
  box(533.2,.72,23.3,535,1.9,23.34,K.st,{col:false});kOnWall('h',23.3,-1,534.1,1.72,.76,1.1,mt('wbrd',0,1,0,{r:.3}));for(const x of[533.3,534.9])box(x-.02,.05,23.28,x+.02,.72,23.36,K.st,{col:false});colBox(533.2,23.1,535,23.5,0,1.9);
  kPlant(539.2,23.2,1.7,0,OAT);kPaper(535.3,.76,18.4,1);kPaper(535.9,.76,20.6,1);kMug(535.35,.76,19.6,CO);kLathe(535.7,.76,19.4,[[0,.05],[.18,.06],[.22,.03],[.23,0]],MT.glass,12);kLine(535.6,17.9,535.6,21.1,2.5,OCH,'#fff4e4',6.5,.6,2)}
 vfx('dust',{b0:[506,.3,-3.6],b1:[539.6,2.9,23.6],n:170,size:1,col:[1,.92,.8],op:.3,sp:.6});

 /* ================= OUTSIDE ================= */
 G.lmK=.22;
 // our own tower above and below this floor, and the stone neighbour to the west
 {const t=.15;box(OX0,OGY,OZ0-t,OX1+t,-.7,OZ1+t,M.fac,{col:false});box(OX0,OCH+.75,OZ0-t,OX1+t,30,OZ1+t,M.fac,{col:false,b:1})}
 // streets: Cannon Street (north), Mill Road (east), Park Road (south). Pavements are 12 cm up, kerbs sit on the road side
 G.lmK=.3;
 {const pav=MT.pavers,road=MT.road,Y=OGY,P_=Y+.12,kerb=M.stoneW,line=MT.plain('#f4efe6');
  floorQ(420,-8.4,544.4,OZ0-.15,P_,pav);floorQ(OX1+.15,OZ0-.15,544.4,28.4,P_,pav);floorQ(420,OZ1+.15,OX1+.15,28.4,P_,pav);
  floorQ(420,-19.6,620,-8.4,Y,road);floorQ(544.4,-8.4,556,150,Y,road);floorQ(420,28.4,544.4,40,Y,road);
  floorQ(420,-23.8,620,-19.6,P_,pav);floorQ(556,-8.4,560,150,P_,pav);floorQ(560,-8.4,620,-4,P_,pav);floorQ(420,40,544.4,42,P_,pav);
  box(420,Y,-8.55,544.55,P_,-8.4,kerb,{col:false});box(555.85,Y,-8.55,620,P_,-8.4,kerb,{col:false});box(420,Y,-19.6,620,P_,-19.45,kerb,{col:false});
  box(544.4,Y,-8.4,544.55,P_,28.55,kerb,{col:false});box(420,Y,28.4,544.4,P_,28.55,kerb,{col:false});box(420,Y,39.85,544.55,P_,40,kerb,{col:false});box(544.4,Y,40,544.55,P_,150,kerb,{col:false});box(555.85,Y,-8.4,556,P_,150,kerb,{col:false});
  for(let x=424;x<616;x+=6)if(x<543||x>557)box(x,Y,-14.08,x+3,Y+.004,-13.92,line,{col:false});for(let z=0;z<146;z+=6)box(550.12,Y,z,550.28,Y+.004,z+3,line,{col:false});for(let x=424;x<540;x+=6)box(x,Y,34.12,x+3,Y+.004,34.28,line,{col:false});
  for(let i=0;i<7;i++)box(546+i*1.2,Y,-6,546.6+i*1.2,Y+.004,-2,line,{col:false});
  // traffic
  car(470,-11,'x','#c0304a',{y:Y});car(489,-16.8,'x','#e9e3da',{y:Y,taxi:1});car(531,-11.2,'x','#2a4a8a',{y:Y});car(553.2,8,'z','#ffd166',{y:Y});car(547,46,'z','#3a3a44',{y:Y});car(500,31,'x','#3a6a5a',{y:Y});car(476,37.2,'x','#e9e3da',{y:Y});car(562,-16.6,'x','#3a6a5a',{y:Y});car(553,34,'z','#c0304a',{y:Y});
  // a red double-decker waiting at the stop
  {const bx=506,bz=-10.6,m=PT('#d8242e',.22),gl=PT('#10161e',.08);kSoft(bx-5.5,Y+.35,bz-1.25,bx+5.5,Y+4.3,bz+1.25,.2,m,{});for(const s of[-1,1])for(const[y0,y1]of[[1.1,1.95],[2.6,3.6]])for(let i=0;i<7;i++)box(bx-5.2+i*1.5,Y+y0,bz+s*1.25-.01,bx-3.8+i*1.5,Y+y1,bz+s*1.25+.01,gl,{col:false});box(bx-5.3,Y+2.1,bz+1.24,bx+5.3,Y+2.5,bz+1.262,PT('#fbf3e6',.4),{col:false});
   for(const x of[-3.6,3.4])for(const z of[-1.1,1.1])kLathe(bx+x,Y,bz+z,[[0,.01],[.01,.01]],K.k,6);for(const x of[-3.6,3.4])for(const s of[-1,1])kDiscZ(bx+x,Y+.5,bz+s*1.24,.5,.06,K.k,16);kSuper('h',bz+1.262,1,bx,6,Y+2.16,.28,'73  Victoria Park','#1d1138');
   box(bx-2,P_,-7.2,bx+2,P_+.05,-6.9,K.k,{col:false});for(const x of[bx-1.9,bx+1.8])box(x,P_,-7.2,x+.1,P_+2.6,-7.1,M.green,{col:false});box(bx-2.1,P_+2.6,-7.4,bx+2.1,P_+2.72,-6.5,M.green,{col:false});box(bx-1.8,P_+.3,-7.16,bx+1.7,P_+2.5,-7.15,MT.glass,{col:false})}
  for(const x of[438,470,530])kStreetLamp(x,-7.9,P_);for(const x of[456,512,580])kStreetLamp(x,-20.1,P_);for(const z of[2,30,60,100])kStreetLamp(544.9,z,P_);for(const x of[440,500])kStreetLamp(x,27.9,P_);
  for(const x of[446,462,522,552,598])kTree(x,-21.8,P_,6.4,2.1);for(const x of[440,474,526])kTree(x,-6.6,P_,6,1.9);kTree(543,14,P_,6,1.9);kTree(543,24,P_,6,1.9)}
 // the north side of Cannon Street: shops below, everybody else's offices above
 [[420,452,30],[452,476,46],[476,494,24],[494,522,58],[522,540,30],[540,566,44],[566,596,26],[596,620,38]].forEach(([x0,x1,h],i)=>{cityBuilding(x0+.02,-52,x1-.02,-23.8,OGY,OGY+h,i*3+2);const n=Math.max(2,Math.round((x1-x0)/8)),w=(x1-x0)/n;for(let k=0;k<n;k++)shopfront('h',-23.7,1,x0+w*(k+.5),w-.1,i*3+k,OGY+.12)});
 cityBuilding(452,OZ0-.15,OX0-.02,OZ1+.15,OGY,42,40);cityBuilding(420,OZ0-.15,451.9,OZ1+.15,OGY,OGY+22,41);
 // Mill Road, east: a churchyard and a stone church with a tower, low brick warehouses beyond
 {const P_=OGY+.12;floorQ(560,-4,620,150,P_,MT.grass);cityBuilding(562,26,592,52,OGY,OGY+12,7);cityBuilding(562,54,592,92,OGY,OGY+9,10);cityBuilding(562,94,592,140,OGY,OGY+14,13);
  const st=mt('ashlar','#fff0d8',1/2.4,0,{r:.85}),sl=mt('slate',0,.3,0,{r:.8}),lw=PT('#2a3446',.15);box(564,OGY,-1,588,OGY+9,21,{side:st,top:sl},{col:false});{const y0=OGY+9,y1=OGY+16,n=Math.SQRT1_2;quad([564,y0,21],[588,y0,21],[588,y1,10],[564,y1,10],sl,8,5);quad([588,y0,-1],[564,y0,-1],[564,y1,10],[588,y1,10],sl,8,5);tri([564,y0,-1],[564,y0,21],[564,y1,10],st)}
  box(563.5,OGY,6,571.5,OGY+27,14,{side:st,top:st},{col:false});for(const x of[563.4,570.7])for(const z of[5.9,13.2])box(x,OGY,z,x+.9,OGY+29,z+.9,st,{col:false});kSpire(567.5,10,OGY+27,4,14,sl,9);for(const z of[1.5,4.2,16,18.7])box(563.94,OGY+3,z-.5,564,OGY+7.5,z+.5,lw,{col:false});box(563.44,OGY+2,9,563.5,OGY+9,11,lw,{col:false});for(const y of[12,15.5])box(563.44,OGY+y,9.4,563.5,OGY+y+2.2,10.6,lw,{col:false});for(const z of[7.5,10,12.5])box(563.45,OGY+19,z-.45,563.5,OGY+22,z+.45,lw,{col:false});kDiscX(563.42,OGY+24.4,10,1.2,PT('#fbf3e0',.5),-1,24);box(563.38,OGY+24.4,9.96,563.4,OGY+25.4,10.04,K.k,{col:false});box(563.38,OGY+24.36,10,563.4,OGY+24.44,10.7,K.k,{col:false});
  for(const[x,z]of[[558,-2],[576,-3],[584,23],[600,10],[610,40],[596,64],[600,96]])kTree(x,z,P_,8,3)}
 // Victoria Park, south: lawns, plane trees, paths, a pond, a bandstand
 {const Y=OGY+.12;floorQ(420,42,544.4,140,Y,MT.grass);floorQ(420,58,544.4,61,Y+.005,MT.gravel);floorQ(498,42,501,58,Y+.005,MT.gravel);floorQ(498,61,501,140,Y+.005,MT.gravel);
  floorQ(510,72,540,92,Y+.01,MT.pond);for(const[x0,z0,x1,z1]of[[509.6,71.6,540.4,72],[509.6,92,540.4,92.4],[509.6,72,510,92],[540,72,540.4,92]])box(x0,Y,z0,x1,Y+.3,z1,M.stoneW,{col:false});
  for(const[x,z]of[[440,48],[460,50],[480,47],[520,49],[536,46],[470,70],[452,84],[486,96],[530,104],[470,112],[508,122],[506,66],[544-3,62],[430,64],[438,100]])kTree(x,z,Y,8.5,3.2);
  {const cx=476,cz=78;kLathe(cx,Y,cz,[[0,4.3],[.6,4.2],[.61,0]],M.stoneW,8);for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;box(cx+Math.cos(a)*3.6-.09,Y+.6,cz+Math.sin(a)*3.6-.09,cx+Math.cos(a)*3.6+.09,Y+3.6,cz+Math.sin(a)*3.6+.09,M.green,{col:false})}kLathe(cx,Y+3.6,cz,[[0,4.5],[.3,4.5],[1,3],[2.1,.7],[2.4,.5],[3.1,0]],M.green,8)}
  for(const x of[452,476,524])kSeatBench(x,57,2,'x',Y);
  vfx('birds',{b0:[470,OGY+18,50],b1:[560,OGY+26,110],n:24,size:1,col:[.16,.15,.18],op:.9,sp:.8});vfx('birds',{b0:[440,OGY+30,-90],b1:[600,OGY+40,-40],n:14,size:1.2,col:[.16,.15,.18],op:.9,sp:.6})}
 // the city beyond
 G.lmK=.05;floorQ(120,-400,920,440,OGY-.3,MT.city(5,'#3a3a42'));
 for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){const a=490+i*66,b=-6+j*60,x1=a+54,z1=b+48,cx=a+27,cz=b+24;if(x1>418&&a<622&&z1>-54&&b<142)continue;const d=Math.hypot(cx-518,cz-10);if(d>400)continue;cityBlock(a,b,x1,z1,18+24*hsh(i,j)+80*Math.exp(-((cx-600)**2+(cz+190)**2)/9000)+60*Math.exp(-((cx-400)**2+(cz+150)**2)/7000),i*19+j*7+90,OGY-.3,d<190?27:54)}
 G.lmK=1;

 /* ================= sunbeams through the sunlit glazing ================= */
 {const d=SUN,L=Math.hypot(...d),u=[d[0]/L,d[1]/L,d[2]/L];
  for(const w of wins){const n=w.o==='h'?[0,0,w.out]:[w.out,0,0],k=n[0]*u[0]+n[2]*u[2];if(k<.25)continue;
   const P=w.o==='h'?[[w.c-w.w/2,w.y,w.at],[w.c+w.w/2,w.y,w.at],[w.c+w.w/2,w.y+w.h,w.at],[w.c-w.w/2,w.y+w.h,w.at]]:[[w.at,w.y,w.c-w.w/2],[w.at,w.y,w.c+w.w/2],[w.at,w.y+w.h,w.c+w.w/2],[w.at,w.y+w.h,w.c-w.w/2]];
   vfx('beam',{pts:P,sun:SUN,floor:.01,len:6,op:.02+.022*k})}}
 /* ================= areas ================= */
 const A=(k,n,r,sp,bg,o)=>area(k,n,'office',r,sp,bg,o);
 A('office','Brindle & Co · 3rd floor',[OX0,OZ0,OX1,OZ1],[498.4,12,-Math.PI/2,0],'office');
 A('lindaoffice','Linda\'s office',[531,OZ0,OX1,4.8],[532.4,2.6,-Math.PI/2,0],'office',{sub:1});
}
