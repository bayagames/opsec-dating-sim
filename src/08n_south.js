/* ============ THE SOUTH BLOCK, THE PLAZA, THE OUTSIDE OF THE CON ============ */
/* Food court (x -64..-10, z 34..60): six counters on the east wall, tables, a mezzanine at Level 1 along the north,
   the Sky Garden on its roof at Level 2. Cosplay hall (x -10..50, z 34..76): runway, contest stage, changing rooms,
   photo studio, armour repair. Chill-out and nap pods (x 50..80), the quiet room above the chill-out. The plaza runs
   along the whole front: the hotel drop-off, the con entrance, the taxi rank, the giant sign, the car park ramp. */
const FOODS=[['NOODLES','#ffb347'],['PIZZA (NO PINEAPPLE)','#ff5d73'],['TACOS','#8affc1'],['CLUB-MATE','#ffd166'],['DUMPLINGS','#ff8fc8'],['COLD BREW','#c9a46a']];
const FOODPOS=FOODS.map((f,i)=>({x:-13.6,z:i<3?37.5+i*3.2:50.5+(i-3)*3.2}));
function buildSouth(){
 const D=door,W=wallLine,GL=MT.glass,CH=MT.chrome,WC=MT.wallCon,K=dr(),PT=(c,k)=>mt('plasterF',c,.35,0,{r:k||.8});
 const mr=(x0,z0,x1,z1,y,n,c)=>(MAPR.con=MAPR.con||[]).push({x0,z0,x1,z1,y,n,c:c||'#5a3a2a'});
 D('v',-10,47,3,3.2);D('h',56,65,2,2.6);
 /* ================= FOOD COURT ================= */
 {const X0=-64,X1=-10,Z0=34,Z1=60,H=L2-.45;sFloor(X0,Z0,X1,Z1,0,mt('checker','#f6e8d8',.6,0,{r:.25}));
  W('v',X1,Z0,Z1,0,L2,PT('#f0c8a8'),-1);W('h',Z1,X0,X1,0,L2,GL,-1);for(let x=X0+2;x<X1;x+=4.5)box(x-.06,0,Z1+.05,x+.06,L2+1.1,Z1+.5,CH,{col:false});
  W('h',Z0,X0,X1,0,L1,PT('#f0c8a8'),1);kDress('h',Z0,1,X0+.4,X1-.4,0,{m:mt('metro','#f6d8c8',1,0,{r:.2}),y1:2.4,led:0});
  // the mezzanine (Level 1) along the north, open to the hall below; the Sky Garden deck above everything
  sFloor(X0,Z0,X1,42,L1,MT.wood,[],.45,MT.ceil);railing(X0,42,X1,42,L1,{m:CH,glass:GL});sFloor(X0,Z0,X1,Z1,L2,MT.timber,[],.45,MT.ceilDark);
  // six food counters on the east wall
  const TL=['#d8455c','#e8784a','#3f8f78','#e0a02e','#c85a8a','#5a7a9a'];
  FOODS.forEach((f,i)=>{const z=FOODPOS[i].z,c=f[1],m=mt('white',c,.5,0,{r:.35}),x0=X1-2.6,x1=X1-1.6;
   // a tiled counter with an oak top, a striped awning, the name in lights, the menu, a kitchen you can see into
   box(X1-1.6,0,z-1.5,X1-.2,.9,z+1.5,K.st);colBox(X1-1.6,z-1.5,X1-.2,z+1.5,0,2.8);kWall('v',X1-.2,-1,z-1.5,z+1.5,.9,3.1,0,.03,mt('metro',shade(TL[i],1.35),1,0,{r:.2}));for(const q of[z-1.5,z+1.42])box(X1-1.62,0,q,X1-.2,3.4,q+.08,K.slat);
   box(x0,.1,z-1.4,x1,1.04,z+1.4,{side:mt('metro',TL[i],1,0,{r:.18}),top:K.oak});box(x0+.06,0,z-1.36,x1,.1,z+1.36,K.k,{col:false});box(x0-.06,1.04,z-1.45,x1+.02,1.1,z+1.45,K.oak,{col:false,b:1});colBox(x0,z-1.4,x1,z+1.4,0,1.1);
   box(x0+.1,1.1,z-1.25,x0+.5,1.5,z+.35,MT.glass,{col:false});
   for(let k=0;k<7;k++){const q=z-1.12+k*.22,h=hsh(k,i);if(i===1){kDisc(x0+.3,1.13,q,.1,mt('white','#e8b45a',.5,0,{r:.7}),12);kDisc(x0+.3,1.135,q,.08,mt('white','#d8482e',.5,0,{r:.5}),12)}else if(i===3)kLathe(x0+.3,1.1,q,[[0,.035],[.16,.035],[.21,.015],[.25,.015]],MT.gloss('#a8641e'),9);else if(i===5)kLathe(x0+.3,1.1,q,[[0,.03],[.14,.045],[.145,.047],[.16,.03]],MT.gloss(k%2?'#f4ece0':'#3a2418'),9);else kLathe(x0+.3,1.1,q,[[0,.05],[.04,.09],[.045,.085],[.05,.06],[.075,.04],[.09,0]],MT.gloss([['#f0d08a','#fbf0d0'],0,['#e8a03a','#7fb24a'],0,['#fbf3ea','#f4dcc0']][i][k%2]),10)}
   kLathe(x0+.3,1.1,z+.95,[[0,.09],[.02,.1],[.18,.1]],MT.chrome,12);box(x0+.12,1.1,z+.5,x0+.36,1.3,z+.74,K.k,{col:false});box(x0+.11,1.14,z+.53,x0+.12,1.28,z+.71,MT.glow('#dff4ff',.8),{col:false});
   kOnWall('v',X1-.24,-1,z,2.7,1.55,1.25,MT.menuBoard);for(let k=0;k<5;k++)kLathe(X1-.5,.9,z-1.1+k*.5,[[0,.12],[.16+.1*hsh(k,i),.13],[.17+.1*hsh(k,i),.12]],k%2?MT.chrome:MT.gloss(c),12);
   kAwning('v',X1-1.55,-1,z,3.1,3.25,1.55,.5,c,'#fbf3ea');kSuper('v',X1-.2,-1,z,3,3.5,.95,f[0].replace(' (NO PINEAPPLE)',''),PAL.plum);kWall('v',X1-.2,-1,z-1.4,z+1.4,3.36,3.42,0,.05,MT.glow(c,2));
   for(const q of[-.7,.7]){kTube([[x0+.2,2.75,z+q],[x0+.2,2.3,z+q]],.006,K.k,3);kLathe(x0+.2,2.1,z+q,[[0,.11],[.06,.1],[.16,.04],[.2,0]],m,14);kDisc(x0+.2,2.11,z+q,.1,MT.glow('#fff0d0',1.7),12,1)}addLight(X1-3.2,2.6,z,[1,.93,.84],6,.8)});
  // long shared tables, round ones, booths upholstered in coral along the north wall, stools at the window
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=-56+c*9,z=45+r*4.6,q=(r+c)%3;if(q===0){kRound(x,z,.8,.75,K.oak,0);for(const[a,b,f]of[[0,-1.05,'s'],[0,1.05,'n'],[-1.05,0,'e'],[1.05,0,'w']])chair(x+a,z+b,f,MT.plain(['#d8455c','#e0a02e'][Math.abs(a)>0?1:0]))}else{table(x,z,2.4,1,K.oak);for(const a of[-.65,.65]){chair(x+a,z+.95,'n',MT.plain(['#3f8f78','#5a86d0'][q-1]));chair(x+a,z-.95,'s',MT.plain(['#3f8f78','#5a86d0'][q-1]))}}
   const h=hsh(r,c);kLathe(x,q?.76:.75,z,[[0,.05],[.06,.055],[.07,.03],[.09,.03]],MT.gloss('#d8455c'),10);if(h<.7){kDisc(x+.35,.775,z+.2,.12,MT.gloss('#fbf7ff'),14);kLathe(x+.35,.775,z+.2,[[0,.06],[.03,.05],[.045,0]],MT.gloss(['#e8a03a','#7fb24a','#c8604a'][c%3]),9);kGlass(x+.1,.76,z+.26,0)}}
  for(let i=0;i<6;i++){const x=-60+i*7.6;box(x-1.5,0,34.3,x+1.5,.44,34.95,K.k);kSoft(x-1.5,.4,34.3,x+1.5,.56,35,.07,mt('velvet','#d8604e',.6,0,{r:.8}),{b:1});for(let k=0;k<5;k++)kSoft(x-1.5+k*.6,.55,34.24,x-.9+k*.6,1.25,34.46,.08,mt('velvet','#d8604e',.6,0,{r:.8}),{});colBox(x-1.5,34.2,x+1.5,35,0,1.2);table(x,35.7,2.2,.8,K.oak);for(const a of[-.55,.55])chair(x+a,36.6,'n',MT.plain('#3f8f78'))}
  for(let i=0;i<8;i++){const x=-60+i*5.6;box(x-.95,1.02,58.55,x+.95,1.08,59.45,K.oak,{col:false,b:1});kCol(x,59,0,1.02,.05,K.k);colBox(x-.9,58.6,x+.9,59.4,0,1.08);kStool(x-.5,58,.76,MT.fabric(TL[i%6]));kStool(x+.5,58,.76,MT.fabric(TL[(i+2)%6]))}
  for(const x of[-51.5,-42.5,-33.5,-24.5]){kPotTree(x,49.6,0,.85,.5,4.6,1.45,{seat:1})}for(let i=0;i<4;i++){const x=-51.5+i*9,z=54.2;kRound(x,z,.55,1.05,K.oak,0);for(let k=0;k<3;k++){const a=k*2.09+i;kStool(x+Math.cos(a)*.95,z+Math.sin(a)*.95,.74,MT.fabric(TL[(i+k)%6]))}}
  // light: big paper lanterns in a drift over the tables, brass globes under the mezzanine, festoons down the long side
  for(let i=0;i<13;i++){const x=-60+i*3.7,z=45+11*hsh(i,2),R=.5+.55*hsh(i,5),y=6.4+2.6*hsh(i,7),c=['#fff4e2','#ffd9a8','#ffb8a0','#fff4e2','#ffe2b0'][i%5],p=[];for(let k=0;k<=10;k++){const a=k/10*Math.PI;p.push([R*.86*(1-Math.cos(a)),Math.max(.06,R*Math.sin(a))])}kLathe(x,y-R*.86,z,p,MT.glow(c,.95),18);kTube([[x,y+R*.86,z],[x,H,z]],.008,K.k,3);if(i%2===0)addLight(x,y-.9,z,[1,.93,.84],13,.85)}
  for(let i=0;i<7;i++){const x=-60+i*7.6;kLathe(x,2.5,36,[[0,.03],[.04,.1],[.13,.15],[.22,.1],[.26,.03]],MT.glow('#fff0d4',1.6),14);kTube([[x,2.76,36],[x,L1-.45,36]],.01,MT.brass,4);if(i%2===0)addLight(x,2.7,37,[1,.92,.8],8,.7)}
  kFins(X0+.4,42.4,X1-.4,Z1-.4,H,{gap:1.5,h:.34,m:K.oak,wave:.4});for(const x of[-56,-42,-28])for(const z of[42.2])kCol(x,z,0,L1-.45,.2,K.conc,'#ffb347',2.9);
  box(X0+.3,L1-.62,41.98,X1-.3,L1-.02,42.06,{side:K.slat,top:K.k},{col:false});box(X0+.3,L1-.68,42,X1-.3,L1-.63,42.07,MT.glow('#ffb347',1.7),{col:false});
  // the mezzanine terrace: tables along the rail
  for(let i=0;i<6;i++){const x=-58+i*8.6;table(x,38.4,1.6,1.2,K.oak,.76,L1);chair(x-1.1,38.4,'e',MT.plain('#d8455c'),L1);chair(x+1.1,38.4,'w',MT.plain('#e0a02e'),L1);kLathe(x,L1+.76,38.4,[[0,.05],[.1,.03],[.12,.035]],MT.gloss('#fbf7ff'),9);kFoliage(x,38.4,L1+.86,.16,2,x)}for(const x of[-50,-30])kPlant(x,35,1.4,L1,'#efeaf4');for(let x=X0+2;x<X1-2;x+=5.5)kPlanter(x,41.4,x+4.4,41.8,.5,L1,K.slat);
  for(let i=0;i<5;i++)downl(-58+i*11,L2-.45,38,'#fff0dc',7,.5);kSuper('h',34.2,1,-26.5,26,2.75,2,'EAT SOMETHING',PAL.plum);;kBins('v',X0+.3,1,52,0);kBins('v',X0+.3,1,40.5,0);for(const[x,z]of[[-62,44],[-62,57]])kPotTree(x,z,0,.7,.6,4.2,1.25);
  mr(X0,Z0,X1,Z1,0,'Food Court','#5a3a2a');mr(X0,Z0,X1,42,L1,'Food court terrace','#4a3a2a')}
 /* ---- the Sky Garden on the food court roof (Level 2, open air) ---- */
 {const y=L2;railing(-64,60,-10,60,y,{m:CH,glass:GL});railing(-10,34,-10,60,y,{m:CH,glass:GL});
  for(const[x0,z0,x1,z1]of[[-62,36,-56,40],[-46,36,-40,40],[-30,36,-24,40],[-60,52,-54,58],[-36,48,-28,54],[-20,52,-14,58]]){kPlanter(x0,z0,x1,z1,.62,y,K.slat);const cx=(x0+x1)/2,cz=(z0+z1)/2;kTree(cx+.6,cz,y+.6,3.6+hsh(cx,cz),1.25);for(let k=0;k<7;k++){const a=x0+.5+(x1-x0-1)*hsh(k,x0),b=z0+.5+(z1-z0-1)*hsh(k,z0+1);kFoliage(a,b,y+.62,.6+.35*hsh(k,2),[1,2,3,0][k%4],k*9+x0)}for(const[a,b,c,d]of[[x0-.5,z0-.02,x1+.5,z0-.42]])box(a+.5,y+.4,d,c-.5,y+.46,b,K.oak,{col:false,b:1})}
  for(const[x,z]of[[-50,46],[-22,44],[-42,57]]){kPotTree(x,z,y,1.05,.55,4.8,1.7,{seat:1});rnd()}
  for(const[x,z,r]of[[-52,40,0],[-36,44,1],[-18,46,1],[-46,52,0]])kSeatBench(x,z,2.8,r?'z':'x',y,{led:'#ffd98a',back:0});
  // a fire bowl with a ring of lounge chairs; a pergola with festoons; day beds under parasols; stepping stones through long grass
  {const x=-50,z=52.5;kLathe(x,y,z,[[0,.5],[.3,.72],[.42,.78],[.44,.7],[.36,.4]],mt('white','#5a5468',.5,0,{r:.6}),24);kLathe(x,y+.36,z,[[0,.5],[.1,.34],[.28,.2],[.5,.07],[.6,0]],MT.glow('#ffa04a',1.6),9);colBox(x-.7,z-.7,x+.7,z+.7,y,y+.5);addLight(x,y+1,z,[1,.72,.42],8,.8);for(let k=0;k<5;k++){const a=.5+k*1.05;if(k===4)continue;sofa(x+Math.cos(a)*2.2,z+Math.sin(a)*1.9,.95,Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?(Math.cos(a)>0?'w':'e'):(Math.sin(a)>0?'n':'s'),['#e8a08a','#b7d8c4','#f0c870','#c9b6ff'][k],y)}}
  for(const[x,z,c]of[[-33,40.6,'#ff9a8a'],[-16,40,'#ffd98a'],[-26,57.2,'#b7ecd0']]){kParasol(x,z,y,1.6,c,'#fbf3ea');kRound(x+.9,z,.38,.5,K.oak,y);chair(x+1.7,z,'w',MT.plain('#fbf3ea'),y);chair(x-1.1,z+.2,'e',MT.plain('#fbf3ea'),y)}
  for(let x=-62;x<=-12;x+=10)kTube([[x,y,59.45],[x,y+3.4,59.45]],.05,K.k,8);for(let x=-62;x<-13;x+=10)kFestoon([x,y+3.35,59.45],[x+10,y+3.35,59.45],11,.55,'#ffd98a');for(const[a,b,c,d]of[[-62,59.45,-52,42],[-42,59.45,-32,42],[-22,59.45,-12,42]]){kTube([[c,y,d],[c,y+3.6,d]],.05,K.k,8);kFestoon([a,y+3.35,b],[c,y+3.55,d],18,.9,'#ffe0a8')}
  for(let i=0;i<9;i++)kFoliage(-63+i*6.3,35.2,y,.9,1,i*3);kSuper('h',34.02,1,-37,16,y+3.4,1.1,'LOOK UP',PAL.paper);
  for(const[x,z]of[[-56,46],[-36,40],[-20,54]])addLight(x,y+3,z,[1,.86,.64],12,.6);mr(-64,34,-10,60,y,'Sky Garden','#2a4a2a')}
 /* ================= COSPLAY HALL ================= */
 {const X0=-10,X1=50,Z0=34,Z1=76,H=L2-.45,PK='#ff8fc8',TQ='#5ad8e8',PW=mt('white','#d9c8e6',.5,0,{r:.8});sFloor(X0,Z0,X1,Z1,0,mt('white','#a697bd',.4,0,{r:.3}));ceilQ(X0,Z0,X1,Z1,H,MT.ceilDark);
  W('v',X0,Z0+.2,Z1-.2,0,L2,PW,1);W('v',X1,Z0+.2,Z1-.2,0,L2,PW,-1);W('h',Z1,X0,X1,0,L2,PW,-1);W('h',Z0,X0,X1,0,L1,PW,1);W('h',Z0,X0,X1,L1,L2-L1,PW,1);
  // the runway: white gloss with a line of light down each edge, out from a round stage under three great arches
  box(14,0,44,22,.6,64,{side:K.k,top:mt('white','#fbf6ff',.4,0,{r:.12})},{walk:1});for(const x of[13.98,21.96])box(x,.5,44,x+.06,.57,64,MT.glow(PK,2),{col:false});for(const x of[14.3,21.64])box(x,.602,44.2,x+.06,.606,63.8,MT.glow(TQ,1.8),{col:false,sharp:1});box(14,.5,63.98,22,.57,64.03,MT.glow(PK,2),{col:false});stairs(16.5,64,19.5,65.4,0,.6,'z-',MT.woodDark,{sides:1});
  box(9,0,36,27,.9,44,{side:K.slat,top:mt('white','#fbf6ff',.4,0,{r:.12})},{walk:1});box(9,.78,44,27,.85,44.03,MT.glow(TQ,2),{col:false});
  [[8.6,'#8a4ab0',34.5],[7.2,PK,34.9],[5.8,'#ffd166',35.3]].forEach(([r,c,z])=>{const p=[];for(let i=0;i<=30;i++){const a=i/30*Math.PI;p.push([18+Math.cos(a)*r,.6+Math.sin(a)*r*.98,z])}kTube(p,.5,mt('white',c,.5,0,{r:.4}),14)});for(const s of[-1,1]){const p=[];for(let i=0;i<=30;i++){const a=i/30*Math.PI;p.push([18+Math.cos(a)*5.2,.6+Math.sin(a)*5.1,35.7])}if(s>0)kTube(p,.05,MT.glow('#fff0f8',2),6)}
  kLED('h',34.2,1,18,8.4,1.1,3.6,mt('cosplay',0,1,1,{k:1.15}),10,.7);
  for(const x of[12.6,23.4]){kTruss([x,8.6,44],[x,8.6,65],.45);for(let i=0;i<8;i++){const z=46+i*2.4;kHead(x,8.35,z,[18,.6,z],[PK,TQ,'#fff0e0','#ffd98a'][(i+(x>18?2:0))%4])}}for(let i=0;i<8;i++)addLight(18,6.4,46+i*2.4,i%2?[.86,.96,1]:[1,.86,.94],9,.8);for(const x of[7,29])kArray(x,8.4,44.4,7,.8);
  for(const s of[-1,1])for(let r=0;r<3;r++)rowAlongZ(18+s*(5+r*2.2),46,62,0,r%2?'#8a5ac0':'#7a48b0',s<0?1:0);
  box(8,.7,62,12,.76,64,K.oak,{b:1});box(8.1,0,62.1,11.9,.7,62.2,K.slat);for(const x of[8.1,11.8])box(x,0,62.1,x+.1,.7,63.9,K.k,{col:false});colBox(8,62,12,64,0,1);for(let i=0;i<3;i++){kStool(9+i*1,61.2,.5,MT.fabric(PK));kPaper(9+i,.76,62.7,3);kMug(9.3+i,.76,63.1,[CORAL,TQ,'#ffd166'][i])}box(8,.76,63.9,12,1.3,64,mt('white',PK,.5,0,{r:.4}));kSuper('h',64,1,10,3.6,.86,.36,'JUDGES (BE KIND)',PAL.plum);
  // changing rooms along the west wall: velvet curtains on brass rails, a bulb over each
  const CV=['#d8609a','#3a9aa8','#d9a02e','#8a6ac8'];for(let i=0;i<6;i++){const z=48+i*3.6;box(X0+.2,0,z,X0+3.4,2.5,z+.1,mt('white','#f4ecfa',.5,0,{r:.5}));kTube([[X0+3.32,2.36,z],[X0+3.32,2.36,z+3.6]],.025,MT.brass,6);for(let k=0;k<11;k++)kLathe(X0+3.32,.12,z+.3+k*.31,[[0,.16],[2.22,.13]],mt('velvet',CV[i%4],.5,0,{r:.8}),7);colBox(X0+3.1,z,X0+3.5,z+3.6,0,2.3);kLathe(X0+3.5,2.62,z+1.8,[[0,.03],[.05,.08],[.12,.08],[.17,.03]],MT.glow('#ffe8c8',1.8),10);box(X0+.2,2.5,z,X0+3.44,2.56,z+3.6,K.k,{col:false});kSuper('v',X0+3.44,1,z+1.8,.6,2.72,.5,String(i+1),PAL.plum)}
  box(X0+.2,0,69.6,X0+3.4,2.5,69.7,mt('white','#f4ecfa',.5,0,{r:.5}));kSuper('v',X0+.2,1,58.6,18,3.9,1.9,'BECOME SOMEONE',PAL.plum);
  // the photo studio in the south-east corner: a swept paper roll in peach, softboxes, a second set in teal
  {const p1=mt('white','#ffd9c4',.4,0,{r:.8}),A=[];for(let i=0;i<=8;i++){const a=i/8*1.5708;A.push([72.8+2.2*Math.sin(a),2.2-2.2*Math.cos(a)])}for(let i=0;i<8;i++){const[a,h]=A[i],[b,g]=A[i+1];quad([36,h+.012,a],[36,g+.012,b],[48,g+.012,b],[48,h+.012,a],p1,.4,12)}quad([48,2.2,75],[48,5,75],[36,5,75],[36,2.2,75],p1,2.8,12);quad([48,2.2,75],[36,2.2,75],[36,5,75],[48,5,75],p1,12,2.8);floorQ(36,68.6,48,72.8,.012,p1);colBox(36,74.4,48,75.8,0,4);kTube([[35.6,5.05,75],[48.4,5.05,75]],.09,K.st,10);for(const x of[35.6,48.4])kTube([[x,0,75.1],[x,5.05,75.1]],.04,K.k,8)}
  for(const x of[35.3,48.6]){const s=x<40?1:-1;for(let i=0;i<3;i++){const a=i*2.09;kTube([[x,1,68.6],[x+Math.cos(a)*.5,.02,68.6+Math.sin(a)*.5]],.014,K.k,5)}kTube([[x,1,68.6],[x,2.5,68.6]],.018,K.k,6);const c=[x+s*.2,2.6,68.9];box(c[0]-.55,c[1]-.45,c[2],c[0]+.55,c[1]+.45,c[2]+.05,MT.glow('#fff8fb',2),{col:false});box(c[0]-.6,c[1]-.5,c[2]-.12,c[0]+.6,c[1]+.5,c[2],K.k,{col:false,b:1});addLight(x+s*.6,2.6,69.8,[1,.97,1],7,1)}
  kSuper('h',75.8,-1,42,10,5.4,1.6,'HOLD THAT POSE',PAL.plum);for(let i=0;i<4;i++){const h=.4+.35*i;box(37+i*.9,.02,71.4,37.8+i*.9,.02+h*.7,72.1,mt('white','#fff0e6',.4,0,{r:.6}))}
  // armour repair: benches with foam, hot glue, paint, a heat gun; the finished things on stands
  for(const z of[46,54]){table(42,z,4,1.4,K.oak);for(let i=0;i<7;i++)kBox(40.4+i*.5,.76,z-.35+.3*hsh(i,z),.34,.05+.1*hsh(i,2),.3,mt('white',['#ff8fc8',TQ,'#f4f4f0','#ffd166','#8a6ac8'][i%5],.5,0,{r:.8}),{col:false});for(let i=0;i<6;i++)kLathe(40.6+i*.2,.76,z+.42,[[0,.04],[.1,.04],[.11,.03],[.14,.03]],MT.gloss([CORAL,TQ,'#ffd166',MINT,LILAC,'#fbf7ff'][i]),9);kArmLamp(43.6,.76,z+.4,-.3,-.3,PK);for(const x of[41,43])kStool(x,z+1.2,.5,MT.fabric('#8a5ac0'))}
  for(const[x,z,c,k]of[[47,40,'#c8ccd6',0],[47,43,'#e0b04a',1],[47,60,'#d8609a',2]]){const m=mt('white',c,.5,0,{r:.22,m:.75}),m2=mt('white',shade(c,.6),.5,0,{r:.3,m:.6});kLathe(x,0,z,[[0,.36],[.05,.36],[.07,.05],[.95,.04]],K.k,16);kLathe(x,.95,z,[[0,.2],[.1,.25],[.34,.3],[.56,.28],[.66,.14],[.7,.08]],m,18);for(const s of[-1,1]){kLathe(x,1.42,z+s*.3,[[0,.07],[.06,.17],[.16,.17],[.24,.08],[.26,0]],m2,12);kTube([[x,1.44,z+s*.34],[x+.06,1.18,z+s*.42],[x+.16,1,z+s*.34]],[.075,.07,.06],m,8)}kLathe(x,1.68,z,[[0,.09],[.06,.15],[.2,.17],[.32,.12],[.38,0]],m,16);box(x-.19,1.82,z-.1,x-.12,1.88,z+.1,MT.glow([TQ,CORAL,PK][k],2),{col:false});if(k===1)for(const s of[-1,1])kTube([[x,1.92,z+s*.12],[x,2.06,z+s*.26],[x,2.26,z+s*.24]],[.05,.035,.01],m2,7);if(k===0)kExtZ([[x-.02,2.02],[x+.02,2.02],[x+.16,2.2],[x-.14,2.26]],z-.02,z+.02,mt('white',CORAL,.5,0,{r:.7}));colBox(x-.3,z-.3,x+.3,z+.3,0,1.9)}
  kSuper('v',X1-.2,-1,50,11,3.2,1.5,'ARMOUR REPAIR',PAL.plum);kWall('v',X1-.2,-1,45,57,.7,2.9,0,.05,K.oak);kOnWall('v',X1-.26,-1,51,11.6,.8,2,MT.pegs,2,2);
  wallSun('h',Z1-.2,-1,8,3.2,6.6,['#8a4ab0',PK,'#ffd166',TQ]);wallSun('v',X1-.2,-1,60.5,0,8.4,['#5b3a9a','#8a6ac8',PK,'#ffd9c4']);wallSun('v',X0+.2,1,40.5,0,7.6,['#2f8f9a',TQ,'#ffd166','#fff0f6']);
  // the parade: this year's finalists on a stepped plinth, one spotlight each
  {const N=[['#d8455c','#2b1d57'],['#ffd166','#7a3f86'],['#5ad8e8','#fbf7ff'],['#8a6ac8','#ffd166'],['#3f8f78','#ff8fc8']];kLathe(2.5,0,56,[[0,4.4],[.18,4.4],[.2,4.32],[.2,3],[.4,3],[.42,2.92],[.42,0]],mt('white','#fbf6ff',.5,0,{r:.25}),40);kHalo(2.5,.06,56,4.44,{w:.05,h:.05,col:PK,k:2,n:44});colBox(-.8,52.8,5.8,59.2,0,1.2);N.forEach(([c,d],i)=>{const a=i*1.2566,R=i?2.6:0,x=2.5+Math.cos(a)*(i?2.5:0),z=56+Math.sin(a)*(i?2.5:0),y=i?.2:.42,m=MT.fabric(c),m2=MT.fabric(d),sk=mt('white','#efe4ee',.5,0,{r:.4});kLathe(x,y,z,[[0,.3],[.03,.3],[.05,.04],[.7,.035]],K.st,14);kLathe(x,y+.12,z,i%2?[[0,.52],[.25,.42],[.7,.24],[.96,.15]]:[[0,.3],[.3,.27],[.75,.2],[.96,.15]],m,18);kLathe(x,y+1.08,z,[[0,.15],[.16,.17],[.32,.2],[.42,.15],[.47,.06],[.53,.05]],m2,16);kLathe(x,y+1.58,z,[[0,.05],[.06,.09],[.16,.11],[.25,.08],[.29,0]],sk,14);for(const s of[-1,1])kTube([[x,y+1.44,z+s*.19],[x+.04,y+1.16,z+s*.32],[x+.16,y+.98,z+s*.24]],[.06,.05,.04],m2,7);if(i===1||i===3)for(const s of[-1,1])kTube([[x,y+1.8,z+s*.06],[x-.04,y+2,z+s*.16],[x+.02,y+2.18,z+s*.14]],[.035,.025,.006],mt('gold',0,1,0,{r:.3,m:.8}),6);else if(i===0){const p=[];for(let k=0;k<=16;k++){const a=k/16*6.283;p.push([x-.16,y+1.75+Math.sin(a)*.34,z+Math.cos(a)*.34])}kTube(p,.02,mt('gold',0,1,0,{r:.3,m:.8}),5)}else kLathe(x,y+1.8,z,[[0,.2],[.03,.24],[.05,.13],[.2,.12],[.42,.03],[.44,0]],m2,16);addLight(x*.6+1,4.6,z*.6+22.4,[1,.95,.96],7,.35)})}
  // round the walls: mirrors in gold frames, a red carpet edge, cloth drifting under the roof
  kDress('h',Z1,-1,X0+4,35,0,{m:mt('velvet','#8a4a9a',.6,0,{r:.85}),y1:3,d:.06,led:PK});kDress('h',Z0,1,X0+.4,8.6,0,{m:mt('velvet','#8a4a9a',.6,0,{r:.85}),y1:3,d:.06,led:PK});kDress('h',Z0,1,27.4,X1-.4,0,{m:mt('velvet','#8a4a9a',.6,0,{r:.85}),y1:3,d:.06,led:PK});for(let i=0;i<5;i++){const x=-3+i*5;kWall('h',Z1-.27,-1,x-.75,x+.75,.5,2.7,0,.06,mt('gold',0,1,0,{r:.3,m:.8}));kOnWall('h',Z1-.335,-1,x,1.34,.6,2,mt('white','#c8d4e0',.5,0,{r:.05,m:.9}))}
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){const x=-5+i*10,z=41+j*14;if(x>9&&x<27)continue;kRaft(x-3,z-2.2,x+3,z+2.2,8.9+.5*hsh(i,j),['#ffb8d8','#b7e4ec','#c9b6ff'][(i+j)%3],(i+j)%2?'#fff4fa':0)}
  for(const[x,z]of[[0,46],[36,46],[0,62],[36,62]]){kHalo(x,8.1,z,1.8,{w:.12,h:.2,col:'#fff4fa',k:2,in:1,top:H,n:28});addLight(x,7.2,z,[1,.96,.98],16,.95)}for(const x of[-2,8,28,40])for(const z of[40,52,66])addLight(x,6.4,z,[1,.95,.96],13,.75);mr(X0,Z0,X1,Z1,0,'Cosplay Hall','#1a4a5a')}
 /* ================= CHILL-OUT, NAP PODS, QUIET ROOM ================= */
 {const NV=PT('#4a4486'),LV=mt('velvet','#6a5ab8',.6,0,{r:.85});sFloor(50,34,80,56,0,mt('carpetWool','#5a4f96',.5,0,{r:.97}));ceilQ(50,34,80,56,L1-.45,mt('white','#1a1638',.5,0,{r:.9}));W('v',80,34,72,0,L1,NV,-1);W('h',56,50,80,0,L1-.45,NV,-1);
  // the chill-out: islands of rug like puddles, a sky full of small warm stars, beanbags, lava lamps the size of a person
  const bc=['#ff8fc8','#8affc1','#c9b6ff','#ffd166','#7cc4ff'];for(const[x,z,a,b,c,c2]of[[57,40.5,4.6,3.6,'#7a3f86','#d88ac8'],[68.5,41,5.4,4,'#2f6f86','#7cd0d8'],[59.5,50,5.6,3.8,'#3f8f78','#a8e8c8'],[72.5,50.5,5,3.6,'#a8603a','#ffc890']])kPad(x,z,a,b,.012,c,c2);
  for(let i=0;i<12;i++){const x=54+(i%4)*6,z=40+Math.floor(i/4)*5;kBean(x+(i*7%5-2)*.22,z+(i*3%5-2)*.2,bc[i%5],0,1.05,i*1.7);if(i%3===1)kBean(x+1.7,z+.9,bc[(i+2)%5],0,.92,i*2.3);if(i%4===2){kRound(x+1.35,z-.85,.4,.34,K.oak,0);kMug(x+1.3,.34,z-.8,bc[i%5]);kPaper(x+1.5,.34,z-.95,2)}}
  for(let i=0;i<150;i++){const x=50.6+hsh(i,1)*28.8,z=34.6+hsh(i,2)*20.8,r=.014+.03*hsh(i,3)**2;box(x-r,L1-.47,z-r,x+r,L1-.455,z+r,MT.glow(['#fff0d4','#ffe0f0','#d8e4ff'][i%3],2.4),{col:false,sharp:1,nt:1})}
  for(let i=0;i<9;i++){const x=53+i*3.1,z=38+15*hsh(i,6),h=3+1.2*hsh(i,7),R=.24+.2*hsh(i,8);kLathe(x,h,z,[[0,.02],[R*.3,R*.75],[R,R],[R*1.7,R*.75],[R*2,.02]],MT.glow(['#ffe4c8','#ffc8e0','#d8ccff'][i%3],1.2),16);kTube([[x,h+R*2,z],[x,L1-.45,z]],.006,K.k,3);if(i%3===0)addLight(x,h-.3,z,[1,.88,.86],8,.7)}
  for(const[x,z,c]of[[51,35,'#ff8fc8'],[79,35,'#8affc1'],[51,55,'#c9b6ff'],[79,55,'#ffd166']]){kLathe(x,0,z,[[0,.26],[.04,.27],[.34,.16],[.36,.2]],MT.chrome,18);kLathe(x,.36,z,[[0,.2],[.35,.27],[.9,.2],[1.25,.12]],mt('lava',shade(c,1.1),1,1,{k:1.5}),18);kLathe(x,1.61,z,[[0,.13],[.03,.14],[.2,.07],[.22,0]],MT.chrome,16);colBox(x-.25,z-.25,x+.25,z+.25,0,1.4);addLight(x+(x<65?1.6:-1.6),1.4,z+(z<45?1.4:-1.4),hx(c).map(v=>.45+v*.55),7,.75)}
  kDress('v',80,-1,34.4,55.6,0,{m:LV,y1:2.6,d:.08,led:LILAC});kDress('h',56,-1,50.4,79.6,0,{m:LV,y1:2.6,d:.08,led:LILAC});kDress('v',50,1,34.4,55.6,0,{m:LV,y1:2.6,d:.08,led:LILAC});kDress('h',34,1,50.4,79.6,0,{m:LV,y1:2.6,d:.08,led:LILAC});kSuper('v',79.72,-1,45,14,2.75,2,'breathe',LILAC);
  // the aquarium: weed, gravel, small bright fish that have never heard of the internet
  {box(52,0,44,53.4,.42,48,K.slat);box(51.95,.42,43.95,53.45,.48,48.05,K.k,{col:false,b:1});box(52,.48,44,53.4,1.6,48,GL);box(52.02,.48,44.02,53.38,.56,47.98,MT.gravel,{col:false});box(51.95,1.6,43.95,53.45,1.72,48.05,K.k,{col:false,b:1});box(52.1,1.57,44.1,53.3,1.6,47.9,MT.glow('#d4f6ff',1.8),{col:false});for(let i=0;i<9;i++)kFoliage(52.3+.8*hsh(i,1),44.3+i*.42,.54,.34+.3*hsh(i,2),3,i*5);for(let i=0;i<16;i++){const x=52.25+.9*hsh(i,3),y=.8+.65*hsh(i,4),z=44.3+3.4*hsh(i,5),s=i%2?1:-1,m=MT.gloss(['#ff8a3a','#ffd166','#7cc4ff','#ff8fc8'][i%4]);kLathe(x,y,z,[[-.03,0],[0,.03],[.03,0]],m,6);box(x-.012,y-.022,z-.06,x+.012,y+.022,z+.06,m,{col:false,sharp:1,nt:1});box(x-.004,y-.03,z+s*.06-.02,x+.004,y+.03,z+s*.06+.02,m,{col:false,sharp:1,nt:1})}addLight(54,1.1,46,[.74,.92,1],5,.8)}
  mr(50,34,80,56,0,'Chill-out','#3a2a5a');
  // nap pods: a row of rounded shells with the light low inside, blankets, a shelf for your glasses
  sFloor(50,56,80,72,0,mt('carpetWool','#3f3a78',.5,0,{r:.97}));ceilQ(50,56,80,72,3.4,mt('white','#1a1638',.5,0,{r:.9}));W('v',50,56,72,0,3.4,NV,1);W('h',72,50,80,0,3.4,NV,-1);const SH=mt('white','#f2ecfa',.5,0,{r:.28});
  const pod=(x0,z0,x1,z1,f,c)=>{const v=f==='w',w=v?z1-z0:x1-x0,cx=(x0+x1)/2,cz=(z0+z1)/2;colBox(x0,z0,x1,z1,0,1.5);const pr=[],n=14;for(let i=0;i<=n;i++){const a=Math.PI*i/n;pr.push([Math.cos(a)*w/2,.35+Math.pow(Math.sin(a),.7)*1.2])}const Q=(i,d)=>v?[x0+d,pr[i][1],cz-pr[i][0]]:[cx+pr[i][0],pr[i][1],z0+d],L=v?x1-x0:z1-z0;for(let i=0;i<n;i++){{const nn=j=>{const b=Math.PI*j/n,c=Math.cos(b)*.9,d=Math.sin(b);return v?[0,d,-c]:[c,d,0]},A=nn(i),B=nn(i+1);v?pq(Q(i+1,0),Q(i+1,L),Q(i,L),Q(i,0),SH,[B,B,A,A]):pq(Q(i,0),Q(i,L),Q(i+1,L),Q(i+1,0),SH,[A,A,B,B])}const k=.9,I=(j,d)=>{const q=Q(j,d);return v?[q[0],.38+(q[1]-.35)*k,cz+(q[2]-cz)*k]:[cx+(q[0]-cx)*k,.38+(q[1]-.35)*k,q[2]]};quad(I(i,0),Q(i,0),Q(i+1,0),I(i+1,0),SH,.1,.3);quad(I(i,.02),I(i+1,.02),I(i+1,L-.3),I(i,L-.3),MT.fabric(c),L,.3);quad(I(i,.05),I(i+1,.05),I(i+1,.09),I(i,.09),MT.glow('#ffe0c0',1.6),.1,.1)}
   if(v){box(x0+.02,.1,z0+.05,x1,.4,z1-.05,K.k);kSoft(x0+.15,.4,z0+.16,x1-.1,.58,z1-.16,.08,MT.linen,{});kSoft(x1-.7,.56,cz-.35,x1-.25,.72,cz+.35,.07,MT.linen,{});quad([x1-.31,.38,z1-.1],[x1-.31,1.45,z1-.1],[x1-.31,1.45,z0+.1],[x1-.31,.38,z0+.1],MT.fabric(c),1,2)}else{box(x0+.05,.1,z0+.02,x1-.05,.4,z1,K.k);kSoft(x0+.16,.4,z0+.15,x1-.16,.58,z1-.1,.08,MT.linen,{});kSoft(cx-.4,.56,z1-.75,cx+.4,.72,z1-.3,.07,MT.linen,{});kSoft(x0+.2,.56,z0+.5,x1-.2,.66,z0+2.6,.05,mt('carpetWool',shade(c,1.15),.6,0,{r:.97}),{});quad([x0+.1,.38,z1-.31],[x1-.1,.38,z1-.31],[x1-.1,1.45,z1-.31],[x0+.1,1.45,z1-.31],MT.fabric(c),2,1)}};
  for(let i=0;i<6;i++){const x=52.5+i*4.6;pod(x-1.4,66,x+1.4,71.8,'n',['#c86a8a','#5a86b8','#8a6ac8','#4a9a86','#c8905a','#6a6ab8'][i]);kSuper('h',71.8,-1,x,.9,1.85,.7,String(i+1),LILAC)}for(let i=0;i<3;i++){const z=58+i*3;box(78.2,0,z-1.2,79.8,.42,z+1.2,K.slat);kSoft(78.2,.42,z-1.2,79.8,.6,z+1.2,.08,MT.linen,{});kSoft(79.2,.58,z-1,79.72,.74,z-.3,.07,MT.linen,{});colBox(78.2,z-1.2,79.8,z+1.2,0,.6)}
  for(let i=0;i<90;i++){const x=50.6+hsh(i,11)*28.8,z=56.6+hsh(i,12)*14.8,r=.01+.022*hsh(i,13)**2;box(x-r,3.38,z-r,x+r,3.395,z+r,MT.glow('#dfe4ff',2.2),{col:false,sharp:1,nt:1})}kPad(63,60.8,8,2.6,.012,'#4f48a0','#8a80d8');kLockers('v',50.2,1,59,66,0);kSuper('h',56.2,1,71.5,7,1.2,1.2,'shhh',LILAC);kDress('v',50,1,56.4,58.6,0,{m:LV,y1:2.4,d:.06});for(const x of[56,66,76])kLathe(x,.02,64.6,[[0,.09],[.02,.1],[.06,.08],[.08,0]],MT.glow('#ffd9b0',1.6),12);
  addLight(64,2.6,60,[1,.9,.92],10,.8);addLight(74,2.4,63,[1,.86,.74],9,.7);addLight(55,2.4,63,[1,.86,.74],9,.7);mr(50,56,80,72,0,'Nap pods','#2a2a4a');
  // the quiet room: oak, wool, a wall of books, low lamps, one long window seat; nobody is allowed to say the word 'synergy'
  const QW=PT('#efe4d2');sFloor(50,34,80,56,L1,MT.wood);ceilQ(50,34,80,56,L2-.45,MT.ceil);W('v',50,34,56,L1,L2-L1,QW,1);W('h',56,50,80,L1,L2-L1,QW,-1);W('v',80,34,56,L1,L2-L1,QW,-1);
  for(const[x,z,a,b,c,c2]of[[58,46,4.6,3.6,'#5a7a6a','#c8d8b8'],[72,44.4,4.4,3.6,'#8a5a4a','#e8c8a8'],[64,51,3.4,2.4,'#4a5a86','#b8c8e8']])kPad(x,z,a,b,L1+.012,c,c2);
  sofa(58,48,3,'n','#5f8f78',L1);sofa(72,42,3,'s','#c8785a',L1);sofa(64,52,3,'n','#5a6fa8',L1);sofa(55,44.4,.95,'e','#d9a05a',L1);sofa(61,44.4,.95,'w','#d9a05a',L1);sofa(69.4,45.8,.95,'e','#e8d8c0',L1);sofa(74.8,45.8,.95,'w','#e8d8c0',L1);for(const[x,z]of[[58,45],[72,45],[64,49.8]]){kRound(x,z,.6,.4,K.oak,L1);kPaper(x-.2,L1+.4,z+.1,4);kMug(x+.25,L1+.4,z-.1,'#e8e0d4');kFoliage(x,z-.25,L1+.4,.26,2,x)}
  for(const[x,z]of[[55.4,48.4],[74.8,42.2],[66.6,52.4],[52,36],[78.4,44]]){kLamp(x,z,L1,1.55);addLight(x,L1+1.5,z,[1,.84,.64],5,.6)}for(const[x,z]of[[51.5,54.5],[78.5,54.5],[78.5,36]])kPlant(x,z,1.6,L1,'#efeaf4');
  for(let i=0;i<4;i++){const c=53.4+i*3.7;kWall('h',34.2,1,c-1.8,c+1.8,L1,L1+3,0,.04,K.oak);for(const q of[c-1.8,c+1.75])kWall('h',34.2,1,q,q+.05,L1,L1+3,.04,.34,K.oak);for(let l=0;l<7;l++)kWall('h',34.2,1,c-1.8,c+1.8,L1+l*.49,L1+l*.49+.04,.04,.34,K.oak);kWallCol('h',34.2,1,c-1.8,c+1.8,L1,L1+3,.34);for(let l=0;l<6;l++){let a=c-1.72;while(a<c+1.66){const h=hsh(a*3,l),t=.03+.035*hsh(a,l+2);if(h<.08){a+=.16;continue}kWall('h',34.2,1,a,Math.min(a+t-.003,c+1.74),L1+l*.49+.04,L1+l*.49+.27+.14*h,.06,.26+.05*h,mt('white',['#8a3a3a','#2f5a4a','#24345e','#c8a05a','#e8dcc8','#6a4a7a','#3a6a7a'][Math.floor(hsh(a*7,l)*7)],.5,0,{r:.7}));a+=t}}}
  todWindow(65,L1+1,55.79,6,2.4,'n');box(61.6,L1,55.1,68.4,L1+.44,55.8,K.oak);kSoft(61.6,L1+.42,55.12,68.4,L1+.56,55.78,.06,MT.fabric('#5f8f78'),{});colBox(61.6,55.1,68.4,55.8,L1,L1+.5);for(const x of[62.2,63,67.7])kSoft(x-.25,L1+.55,55.5,x+.25,L1+.98,55.72,.08,MT.fabric(['#e8c8a8','#d98a6a','#e8c8a8'][Math.round(x)%3]),{});
  kDress('v',80,-1,34.4,55.6,L1,{m:K.oak,y1:1.2,led:0});kDress('v',50,1,34.4,55.6,L1,{m:K.oak,y1:1.2,led:0});kDress('h',56,-1,50.4,61.4,L1,{m:K.oak,y1:1.2,led:0});kDress('h',56,-1,68.6,79.6,L1,{m:K.oak,y1:1.2,led:0});kFins(50.4,34.4,79.6,55.6,L2-.45,{gap:1.3,h:.3,m:K.oak});
  for(const[at,sg,zz]of[[50,1,[39,45,51]],[80,-1,[39,45,51]]])zz.forEach((z,i)=>{kWall('v',at+sg*.2,sg,z-1.05,z+1.05,L1+1.5,L1+3.1,0,.05,K.oak);kOnWall('v',at+sg*.255,sg,z,1.9,L1+1.6,1.4,[MT.art0,MT.art1,MT.art2,MT.art3][(i+(sg>0?0:2))%4])});
  for(const z of[40,50])addLight(65,L1+3,z,[1,.94,.84],11,.75);mr(50,34,80,56,L1,'Quiet room','#3a3a4a')}
 // the chill-out's west wall is the cosplay hall's east wall (x 50); the nap pods' west wall stands at x 50 too
 buildPlaza();
}
/* ================= THE PLAZA AND THE OUTSIDE ================= */
function buildPlaza(){
 const G0=G.lmK,K=dr(),GL=MT.glass;G.lmK=.45;
 const pz=(x0,z0,x1,z1,m)=>{floorQ(x0,z0,x1,z1,0,m||MT.pavers);surf(x0,z0,x1,z1,0)};
 // pavement in front of everything, the boulevard, the far pavement; the plaza east, by the villages
 pz(-296,60,-220,100);surf(-220,60,-178,76,0);pz(-220,76,-178,100);pz(-178,60,-96,100);pz(-96,68,-80,100);pz(-80,60,-72,100);pz(-72,92,-64,100);pz(-64,60,-10,100);pz(-10,76,80,100);pz(80,72,296,100);pz(50,72,80,76);for(const r of rectsMinus(80,34,215,72,[WING]))pz(...r);pz(215,56,296,72);pz(196,-64,215,34);
 pz(-296,100,296,114,MT.road);pz(-296,114,296,124);
 // past the barriers the boulevard runs on between city blocks to a junction (seen, not walked; lit coarsely)
 G.lmK=.08;
 for(const[x0,x1]of[[-470,-296],[296,470]]){floorQ(x0,100,x1,114,0,MT.road);floorQ(x0,114,x1,124,0,MT.pavers);floorQ(x0,56,x1,100,0,MT.pavers)}
 for(let x=-466;x<466;x+=6)floorQ(x,106.85,x+3,107.15,.02,MT.plain('#e9e3da'));for(const z of[100.5,113.4])floorQ(-470,z,470,z+.12,.018,MT.plain('#e0a83a'));
 for(const z of[100,114])box(-470,0,z-.15,470,.15,z+.15,MT.plain('#9a9aa8'),{col:false});
 G.lmK=.45;
 // lawns, trees and benches along the front, light poles
 for(const[x0,x1]of[[-290,-226],[-170,-104],[-58,-16],[-4,46],[84,150],[160,226],[236,290]]){kLawn(x0,84,x1,92);for(const s of[84.5,90.7])for(let x=x0+.6;x<x1-9;x+=11)kBed(x,s,x+6.4,s+.8,.03,x%22<11?['#ff8fa8','#fff0f4','#ffd166']:['#c9b6ff','#fff4e0','#ff8f6a']);
  for(let x=x0+5;x<x1-3;x+=10){tree(x,88);if(((x-x0)/10|0)%2===0)kSeatBench(x+5,92.9,2.6,'x',0,{led:0,back:0})}}
 for(let x=-457;x<466;x+=18){if(x>-224&&x<-176)continue;kStreetLamp(x,98.6,0);box(x-.3,5,98.3,x+.3,5.3,98.9,MT.glow('#ffd98a',1.3),{col:false,b:1});addLight(x,4.8,98.6,[1,.85,.6],12,.75)}
 // the road closures at either end of the plaza: barriers across pavement and road, cones, a police van, the sign
 for(const X of[-296,296]){const s=Math.sign(X);for(let z=60.4;z<124;z+=2.2){box(X-.12,0,z,X+.12,.95,z+1.8,MT.plain('#f4f4f0'),{col:false});box(X-.13,.55,z,X+.13,.85,z+1.8,MT.hazard,{col:false})}
  colBox(X-.2,56,X+.2,124,0,4);for(const z of[103,106,109,112])box(X+s*1.6-.18,0,z-.18,X+s*1.6+.18,.7,z+.18,MT.plain('#ff8a3a'),{col:false});
  car(X+s*7,104.5,'x','#e9eef5',{plate:'POLICE'});box(X+s*7-1.1,1.55,103.9,X+s*7+1.1,1.75,105.1,MT.glow('#5ab4ff',1.4),{col:false});
  for(const z of[89.5,94.5])box(X+s*.3-.05,0,z-.05,X+s*.3+.05,2.2,z+.05,MT.plain('#3a3a44'),{col:false});box(X+s*.26-.04,1.35,89.5,X+s*.26+.04,2.15,94.5,MT.plain('#3a3a44'),{col:false});
  kSign(X+s*.21,1.4,92,4.6,.7,s>0?'w':'e','ROAD CLOSED · EVENT TRAFFIC','#1b1026','#ffd166')}
 // the side street past the hotel's west wall (deliveries), gated at the plaza
 floorQ(-296,-175,-264,60,0,MT.road);for(let z=-170;z<56;z+=6)floorQ(-280.15,z,-279.85,z+3,.02,MT.plain('#e9e3da'));
 for(let x=-295;x<-264;x+=2.3){box(x,0,59.7,x+.08,2.2,59.9,MT.plain('#2a2a30'),{col:false})}box(-296,2.1,59.7,-264,2.2,59.9,MT.plain('#2a2a30'),{col:false});box(-296,.9,59.72,-264,1,59.88,MT.plain('#2a2a30'),{col:false});colBox(-296,59.6,-264,60,0,4);
 kSign(-280,2.35,59.95,6,.55,'s','HALCYON · DELIVERIES · NO ENTRY','#ffd166','#2a2a30');for(const z of[-120,-60,0,48]){kStreetLamp(-297,z,0);addLight(-297,4.8,z,[1,.85,.6],12,.6)}
 // city blocks closing the view: west of the side street, east of the con, along the far side, and across both ends
 G.lmK=.06;
 const BLK=[[-470,-175,-298,-90,38],[-470,-84,-298,-20,64],[-470,-14,-298,54,26],[217,-175,300,-110,46],[217,-104,300,-40,30],[217,-34,300,54,22],[306,-175,470,-40,72],[306,-34,470,54,34],
  [-520,40,-480,140,60],[480,40,520,140,52]];
 BLK.forEach(([x0,z0,x1,z1,h],i)=>{cityBlock(x0,z0,x1,z1,h,i);if(x1-x0>50)for(let x=x0+2;x<x1-9;x+=11)shopfront('h',z1+.03,1,x+4.7,9.2,(x/11|0)+i*3)});
 G.lmK=.45;
 // the ground the district stands on, round the site (inside it every yard and street has its own floor)
 {const g0=G.lmK;G.lmK=.02;for(const r of rectsMinus(-700,-600,700,700,[[-296,-175,296,124]]))floorQ(r[0],r[1],r[2],r[3],-.02,MT.plain('#1c1a22'));G.lmK=g0}
 // the service yard behind the hotel and the con's west side (deliveries, bins, the hotel's loading bay)
 floorQ(-264,-175,-110,-64.4,0,MT.road);for(const[x,z]of[[-250,-70],[-244,-70],[-200,-70],[-150,-70]])box(x-1.2,0,z-.8,x+1.2,1.4,z+.8,MT.plain(['#2a4a2a','#3a3a44'][((x/50)|0)&1]),{col:false});
 buildGarden();
 for(let x=-60;x<-14;x+=4)box(x-.12,0,60.5,x+.12,.9,60.74,MT.plain('#3a3a44'));
 // the car park ramp, between the foyer and the food court, going down under the foyer
 {const x0=-72,x1=-64,zt=92,zb=60;ramp(x0,zb,x1,zt,BY,0,'z');quad([x0,BY,zb],[x0,0,zt],[x1,0,zt],[x1,BY,zb],MT.road,.5,8);
  for(const x of[x0-.3,x1])box(x,0,zb,x+.3,1,zt,MT.concrete);for(const x of[x0,x1-.3]){quad(x===x0?[x0+.01,BY,zt]:[x1-.31,BY,zb],x===x0?[x0+.01,BY,zb]:[x1-.31,BY,zt],x===x0?[x0+.01,0,zb]:[x1-.31,0,zt],x===x0?[x0+.01,0,zt]:[x1-.31,0,zb],MT.concrete,8,1)}
  colBox(x0-.3,zb,x0,zt,BY,1);colBox(x1,zb,x1+.3,zt,BY,1);for(const x of[x0-.3,x1+.1])box(x,0,zt-.3,x+.2,3.2,zt-.1,MT.plain('#2a2a34'));box(x0-.4,3.2,zt-2,x1+.4,3.6,zt+.2,MT.plain('#2a2a34'),{col:false,b:1});kSign(-68,3.65,zt+.21,7.6,.6,'s','CAR PARK · HALCYON GUESTS','#ffd166','#2a2a34');
  for(let z=64;z<92;z+=6)box(x0+.2,BY+(z-zb)/(zt-zb)*5+.02,z,x1-.2,BY+(z-zb)/(zt-zb)*5+.03,z+.1,MT.plain('#e9e3da'),{col:false});
  (MAPR.con=MAPR.con||[]).push({x0,z0:zb,x1,z1:zt,y:0,n:'Ramp',c:'#3a3a3a'})}
 // the forecourt: two rows of tall light blades and a pair of lines in the paving that walk you to the con's doors
 {const w='#fff0e0';for(const z of[72.5,80,87.5])for(const x of[-101.5,-75.6]){kLathe(x,0,z,[[0,.3],[.05,.3],[.06,.12]],K.k,18);box(x-.09,.05,z-.09,x+.09,6.4,z+.09,K.k,{col:false});for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])box(x+a*.091-Math.abs(b)*.045,.7,z+b*.091-Math.abs(a)*.045,x+a*.096+Math.abs(b)*.045,6.3,z+b*.096+Math.abs(a)*.045,MT.glow(w,1.8),{col:false});colBox(x-.16,z-.16,x+.16,z+.16,0,6.4);addLight(x+(x<-88?1.2:-1.2),4.6,z,[1,.92,.82],15,1.15)}
  for(const x of[-96.5,-79.5])box(x-.05,0,68.6,x+.05,.012,97,MT.glow(CORAL,1.7),{col:false,b:1})}
 // the giant neon sign, the taxi rank, the bus stop, the coffee cart
 {const cx=-37,cz=80,NW=19.4;box(cx-10.4,0,cz-1,cx+10.4,.9,cz+1,MT.lime);box(cx-10.5,.9,cz-1.1,cx+10.5,1,cz+1.1,K.k,{col:false,b:1});box(cx-10.4,.1,cz+1,cx+10.4,.16,cz+1.03,MT.glow(CORAL,1.8),{col:false});box(cx-10.4,.1,cz-1.03,cx+10.4,.16,cz-1,MT.glow(CORAL,1.8),{col:false});
  const T=superM('CTRL+ALT+CON',CORAL,NW,3.5),TB=superM('CTRL+ALT+CON','#7a1f3a',NW,3.5),TG=mt(superM('CTRL+ALT+CON','#ffe4e4',NW,3.5).t,0,1,1,{k:1.25,cut:1});for(const s of[-1,1]){for(let k=0;k<5;k++)kOnWall('h',cz+s*(.05+k*.06),s,cx,NW,1.35,3.5,k===4?TG:k===3?T:TB)}for(let i=0;i<7;i++)kTube([[cx-9+i*3,1,cz],[cx-9+i*3,1.7,cz]],.07,K.k,8);colBox(cx-10.4,cz-.6,cx+10.4,cz+.6,0,5);
  kSuper('h',cz+1,1,cx,16,.24,.56,'twenty years of not fixing it',PAL.plum);kSuper('h',cz-1,-1,cx,16,.24,.56,'twenty years of not fixing it',PAL.plum);addLight(cx,2.6,cz+3,[1,.62,.64],14,1);addLight(cx,2.6,cz-3,[1,.62,.64],12,.9);kBed(cx-10.4,cz+1.3,cx+10.4,cz+2.2,0,['#ff8fa8','#ffd166','#fff0f4']);kBed(cx-10.4,cz-2.2,cx+10.4,cz-1.3,0,['#ff8fa8','#ffd166','#fff0f4'])}
 // the taxi rank: on the boulevard between the hotel and the con's doors, where the guests actually come out
 for(let i=0;i<3;i++){car(-146+i*6,101.6,'x','#ffd166',{taxi:1})}kTube([[-136,0,99],[-136,3.7,99]],.06,K.k,10);for(const s of[-1,1])kOnWall('h',99+s*.09,s,-136,2,3,.62,signM('TAXI',PAL.plum,BUTTER,2,.62));box(-137,3,98.93,-135,3.62,99.07,K.k,{col:false});
 // the bus stop: a glass shelter with an oak bench and a lit advert for exactly the wrong company
 {const x=24,z=96.8;box(x-4,0,z-1.5,x+4,.06,z+1.5,K.conc,{col:false});box(x-3.9,.3,z-1.46,x+3.9,2.7,z-1.42,GL,{col:false});colBox(x-4,z-1.55,x+4,z-1.35,0,2.8);for(const a of[-3.95,-1.3,1.3,3.95])box(x+a-.04,0,z-1.48,x+a+.04,2.72,z-1.4,K.k,{col:false});kSoft(x-4.15,2.72,z-1.7,x+4.15,2.9,z+1.5,.08,K.k,{b:1});box(x-3.9,2.69,z+1.2,x+3.9,2.72,z+1.26,MT.glow('#fff4e4',1.8),{col:false});kTotem(x-3.6,z+.2,'e',0,mt('lumenT',0,1,1,{k:1.1}),SKY,mt('lumenT',0,1,1,{k:1.1}));kSeatBench(x+.6,z-.95,4.4,'x',0,{led:0});kOnWall('h',z-1.39,1,x+2.6,1.1,1.1,1.4,MT.mapBoard);kTube([[x+4.6,0,z+1.2],[x+4.6,3.2,z+1.2]],.05,K.k,8);for(const s of[-1,1])kOnWall('h',z+1.2+s*.06,s,x+4.6,.8,2.5,.6,signM('42',PAL.plum,BUTTER,.8,.6));box(x+4.18,2.48,z+1.15,x+5.02,3.12,z+1.25,K.k,{col:false});addLight(x,2.4,z,[1,.94,.86],7,.6)}
 // the coffee cart: walnut and copper on two bicycle wheels, under a striped umbrella
 {const x=-20,z=72;box(x-1.5,.34,z-.7,x+1.5,1,z+.7,{side:MT.woodDark,top:K.oak});box(x-1.56,1,z-.76,x+1.56,1.05,z+.76,K.oak,{col:false,b:1});colBox(x-1.5,z-.75,x+1.5,z+.75,0,1);for(const s of[-1,1]){const p=[];for(let i=0;i<=22;i++){const a=i/22*6.283;p.push([x+.7+Math.cos(a)*.42,.42+Math.sin(a)*.42,z+s*.8])}kTube(p,.028,K.k,6);for(let i=0;i<10;i++){const a=i*.628;kTube([[x+.7,.42,z+s*.8],[x+.7+Math.cos(a)*.41,.42+Math.sin(a)*.41,z+s*.8]],.007,MT.chrome,3)}}
  kSoft(x-1.1,1.05,z-.5,x+.1,1.62,z+.1,.08,mt('white','#c8784a',.5,0,{r:.2,m:.85}),{});for(let i=0;i<3;i++)kTube([[x-.9+i*.4,1.32,z+.1],[x-.9+i*.4,1.3,z+.3]],.03,K.k,7);for(let i=0;i<5;i++)kLathe(x+.4+i*.2,1.05,z-.4,[[0,.04],[.14+.02*(i%2),.055],[.15,.05]],MT.gloss('#fbf7ff'),9);for(let i=0;i<4;i++)kLathe(x+.42+i*.26,1.05,z-.05,[[0,.07],[.2,.075],[.21,.05],[.25,.04],[.26,0]],i%2?MT.glass:MT.gloss('#3a2418'),12);kDisc(x+.8,1.06,z+.4,.26,K.oak,18);for(let i=0;i<5;i++)kLathe(x+.8+.13*Math.cos(i*1.26),1.07,z+.4+.13*Math.sin(i*1.26),[[0,.03],[.02,.055],[.05,.045],[.07,0]],MT.gloss('#c98a4a'),8);
  kParasol(x,z,0,2,'#d8604e','#fbf3ea');addLight(x,2.3,z,[1,.9,.76],6,.9);kSuper('h',z+.7,1,x,2.7,.44,.46,'BEAN THERE',BUTTER);for(const[a,b]of[[-3,1.2],[2.8,1.6]]){kRound(x+a,z+b,.36,1.05,K.oak,0);kMug(x+a,1.05,z+b,'#fbf7ff')}}
 // the far side of the boulevard: shopfronts and towers
 G.lmK=.1;
 for(let x=-470;x<450;x+=24){const h=14+((x*7)%5+5)%5*9,w=22,si=(Math.round(x/24)+40)%8;cityBuilding(x,124,x+w,140,0,h,si+x);for(const q of[5.6,16.4])shopfront('h',123.97,-1,x+q,10.2,si*2+(q>9?1:0))}
 colBox(-296,124,296,125,0,5);colBox(215,-175,215.5,56,0,5);
 G.lmK=.45;
 // the outside of the con: cladding over walls seen from the street, Hall A's box rising over the Ring roof
 G.lmK=.25;
 skin('h',76.02,-10,50,0,L2,MT.clad,1,[]);kSign(20,4,76.05,30,4.5,'s','COSPLAY HALL · CONTEST DAY 3','#2bf0ff','#1c2133');
 skin('h',72.02,50,80,0,3.4,MT.clad,1,[]);skin('v',80.02,34,72,0,L2,MT.clad,1,[]);skin('h',56.02,50,80,3.4,L1,MT.clad,1,[]);skin('h',34.02,168,196,0,L2,MT.clad,1,[]);skin('v',196.02,-64,34,0,L2,MT.cfac,1,[]);
 skin('h',-64.02,176,196,0,L2,MT.clad,-1,[]);skin('v',176.02,-150,-64,0,10,MT.clad,1,[]);skin('h',-158.02,-110,176,0,4,MT.clad,-1,[]);skin('v',-110.02,-158,-64,0,5,MT.clad,-1,[]);
 for(const[o,at,a0,a1,d]of[['h',-64,-60,50,1],['h',-136,-60,50,-1],['v',-60,-136,-64,-1],['v',50,-136,-64,1]])skin(o,at+(d>0?.02:-.02)*(o==='h'?1:1),a0,a1,16.5,HAR,MT.cfac,d,[]);
 skin('v',-60.02,-136,-64,5,16.5,MT.clad,-1,[]);skin('v',50.02,-136,-64,4,16.5,MT.clad,1,[]);skin('h',-136.02,-60,50,4,16.5,MT.clad,-1,[]);
 floorQ(-60,-136,50,-64,HAR+.02,MT.gravel);kSign(-5,19,-63.96,60,6,'s','CTRL+ALT+CON · HALL A','#ff5d73','#120a14');
 skin('v',134.02,-54,20,11,16.5,MT.clad,1,[]);skin('h',-54.02,110,134,11,16.5,MT.clad,-1,[]);skin('v',110.02,-111,-64,4.4,16.5,MT.clad,1,[]);skin('h',-111.02,62,110,11,16.5,MT.clad,-1,[]);skin('v',61.98,-111,-64,11,16.5,MT.clad,-1,[]);
 // roofs over everything below the con roof line
 for(const r of[[-64,-64,56,-50],[-64,-24,-50,20],[40,-50,56,20],[-64,20,56,34],[-64,-50,-50,-24],[62,-111,110,-54],[56,-64,62,-54]])floorQ(r[0],r[1],r[2],r[3],16.52,MT.gravel);
 for(const r of[[110,-64,168,-54],[134,-54,196,34],[56,20,134,34],[168,-64,196,-54],[-10,34,50,76],[50,34,80,56]])floorQ(r[0],r[1],r[2],r[3],11.02,MT.gravel);
 for(const[r,y]of[[[50,56,80,72],3.42],[[-110,-158,176,-150],4.02],[[-110,-150,-64,-64],4.02],[[50,-150,62,-64],4.02],[[62,-150,134,-111],4.42],[[110,-111,134,-64],4.42],[[-40,-150,30,-136],5.02],[[-64,-150,-60,-64],4.02]])floorQ(r[0],r[1],r[2],r[3],y,MT.gravel);floorQ(134,-150,176,-64,10.02,MT.gravel);
 G.lmK=G0;
 skyline(0,-20,330,520,64,-2,[-530,-200,530,165]);
}

/* ---------------- the Halcyon Garden: between the hotel's glass east front and the con's Foyer ---------------- */
/* x -174..-110, z -12..60: a paved garden open to the plaza, with lawns, a long reflecting pool, trees, benches and
   lamps; the hotel lobby's garden door on its west side; the Link crossing the lane at its north end */
function buildGarden(){
 const G0=G.lmK,K=dr();G.lmK=.45;const P=MT.pavers;
 const LAWNS=[[-170,-1,-154,25],[-170,35,-154,55],[-130,-1,-114,55]],POOL=[-148,6,-136,48];
 for(const r of rectsMinus(-174,-4,-110,60,LAWNS.concat([POOL])))floorQ(r[0],r[1],r[2],r[3],0,P);floorQ(-128,-12,-110,-4,0,P);surf(-174,-4,-110,60,0);surf(-128,-12,-110,-4,0);
 for(const[x0,z0,x1,z1]of LAWNS)kLawn(x0,z0,x1,z1);
 // clipped hedges and flower beds round the lawns
 for(const[a,b,c,d]of[[-169.6,-.6,-154.4,.2],[-169.6,54,-154.4,54.8],[-114.9,-.6,-114.2,20],[-114.9,28,-114.2,54.6]])kHedge(a,b,c,d,.85);for(const[a,b,c,d,q]of[[-155.6,3,-154.3,22,0],[-155.6,38,-154.3,52,1],[-129.8,3,-128.5,24,1],[-129.8,30,-128.5,52,0]])kBed(a,b,c,d,.03,q?['#ff8fa8','#fff0f4','#ffd166']:['#c9b6ff','#fff4e0','#ff8f6a']);
 // the reflecting pool: a stone rim, dark water, lily pads, a row of little jets lit from below, bronze herons at one end
 {const[x0,z0,x1,z1]=POOL;floorQ(x0,z0,x1,z1,-.4,MT.mdark);for(const[a,b,c,d]of[[x0-.4,z0-.4,x1+.4,z0],[x0-.4,z1,x1+.4,z1+.4],[x0-.4,z0,x0,z1],[x1,z0,x1+.4,z1]])box(a,0,b,c,.45,d,MT.lime);
  quad([x0,.25,z1],[x1,.25,z1],[x1,.25,z0],[x0,.25,z0],mt('water','#3a5670',.4,1,{k:.5}),3,10);colBox(x0,z0,x1,z1,0,.6);
  for(let i=0;i<34;i++){const a=hsh(i,1)<.5?x0+.5+2*hsh(i,2):x1-.5-2*hsh(i,2),b=z0+1+(z1-z0-2)*hsh(i,3),r=.16+.16*hsh(i,4);kDisc(a,.262+.002*(i%3),b,r,mt('white',['#4f8a4a','#6aa85a','#3f7a4a'][i%3],.5,0,{r:.4}),12);if(i%5===0)kLathe(a,.27,b,[[0,.03],[.04,.09],[.1,.07],[.12,0]],MT.gloss(['#ffb8d0','#fff4f8'][i%2]),7)}
  for(let z=z0+3;z<z1-1;z+=4){kLathe(-142,.25,z,[[0,.14],[.05,.13],[.06,0]],MT.chrome,12);kDisc(-142,.32,z,.09,MT.glow('#bfe8ff',1.8),12);const w=mt('white','#e8f8ff',.5,1,{k:.75,glass:1});kLathe(-142,.32,z,[[0,.02],[.6,.026],[.95,.05],[1.02,.02]],w,7);kLathe(-142,.27,z,[[0,.42],[.02,.3],[.04,.14]],w,14)}
  const BZ=mt('white','#8a6a42',.5,0,{r:.35,m:.8});for(const[x,z,s,a]of[[-146,8.6,1,1],[-145,10,.82,-1],[-138.4,45.4,.95,-1]]){for(const q of[-.06,.06])kTube([[x+q,.2,z],[x+q*.8,.95*s,z]],.014,BZ,5);kLathe(x,.95*s,z,[[0,.03],[.06*s,.13*s],[.2*s,.17*s],[.34*s,.12*s],[.42*s,.05*s]],BZ,12,[a*.12*s,0]);kTube([[x+a*.1*s,1.34*s,z],[x+a*.2*s,1.52*s,z],[x+a*.12*s,1.72*s,z],[x+a*.2*s,1.86*s,z],[x+a*.46*s,1.8*s,z]],[.045*s,.032*s,.028*s,.036*s,.006],BZ,8)}
  addLight(-142,.6,14,[.5,.8,1],8,.6);addLight(-142,.6,40,[.5,.8,1],8,.6)}
 // trees on the lawns, benches facing the pool, low lamps along the paths, uplights under the trees
 for(const[x,z]of[[-162,6],[-162,18],[-162,44],[-122,6],[-122,22],[-122,38],[-122,50]]){tree(x,z);box(x-.15,.02,z+.8,x+.15,.1,z+1.1,MT.glow('#ffd98a',1.2),{col:false});addLight(x,.6,z+1,[1,.85,.6],5,.5)}
 for(const[x,z]of[[-151.4,14],[-151.4,30],[-132.6,20],[-132.6,38]])kSeatBench(x,z,2.8,'z',0,{led:'#ffd98a',back:x<-142?-1:1});
 for(const[a,b]of[[[-150,3.5,0],[-134,3.5,0]],[[-150,3.5,54],[-134,3.5,54]]])kFestoon(a,b,22,.8,'#ffe0a8');
 for(const[x,z]of[[-150,0],[-134,0],[-150,54],[-134,54],[-172,37],[-112,-2],[-112,24]])lamp(x,z,0,'#ffd98a');
 // the stone that names the place, at the garden's mouth on the plaza; bike racks in the lane; planters by the con's glass
 kSoft(-146.4,0,57.3,-137.6,1.3,58.5,.12,MT.lime,{});colBox(-146,57.4,-138,58.4,0,1.2);{const g=signTex('THE HALCYON GARDEN','#ffe0a0','rgba(0,0,0,0)',1024,120);const m=mt(g,'#6a4a2a',1,0,{cut:1,r:.4});kOnWall('h',58.51,1,-142,7.4,.28,.86,m);kOnWall('h',57.29,-1,-142,7.4,.28,.86,m)}kBed(-146.4,58.7,-137.6,59.5,0,['#fff0f4','#ffd166','#ff8fa8']);
 for(let i=0;i<6;i++){const x=-126+i*2.2;box(x-.03,0,-10.6,x+.03,.8,-9.4,MT.chrome,{col:false});box(x-.03,.74,-10.6,x+.03,.8,-9.4,MT.chrome,{col:false})}colBox(-126.3,-10.7,-114.7,-9.3,0,.8);
 for(const z of[2,18,34])kPlanter(-113.4,z-1.4,-110.8,z+1.4,.6,0,MT.clad);
 (MAPR.con=MAPR.con||[]).push({x0:-174,z0:-12,x1:-110,z1:60,y:0,n:'Halcyon Garden',c:'#2a4a2a'});
 G.lmK=G0;
}
