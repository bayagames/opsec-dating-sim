/* ============ AFTER THE WEEK AFTER (secret) ============
   Once every ending has been found, the receiver in the Confessional hangs off its shelf in "the week after".
   Picking it up turns the convention into something else: night that doesn't end, seven phones ringing somewhere in
   the dark, and things that remember every week you replayed.
     Listeners  move only while you aren't looking at them, creeping up the path you walked
     Ushers     follow your trail by sound: running, the torch and answering phones bring them; hiding loses them
   Each phone is a recording; the seventh sends you down to the Undercroft, where the box asks what you want.
   Nothing here touches a save or a profile's progress. What it remembers (deaths, how it ended) lives in META.hz. */
const HZ={on:false,trail:[],ents:[],phones:[],hides:[],hide:null,seenHide:false,stam:1,torch:false,cp:null,t:0,flick:1,sub:0,heard:0,uiT:0,dead:false,fin:false};
const hzMeta=()=>(META.hz=META.hz||{deaths:0,starts:0,done:null});
const hzEnds=()=>Object.keys(META.ends||{}).filter(k=>ENDINFO[k]).length;
const hzRuns=()=>Math.max(META.runs||0,hzEnds(),1);
const hzUnlocked=()=>hzEnds()>=ENDORDER.length||!!(META.hz&&META.hz.starts);
const hzOn=()=>!!(S&&S.hz&&HZ.on);

/* ---------- the way in ---------- */
SC.hz_call=`
[hide]
~ The booth. The flowers in front of it have gone brown and soft. The receiver isn't on its shelf: it's hanging by its cord, turning slowly, just off the floor.
~ Somebody is breathing on the line. In, and out, and in, a little too long each time, like someone who's forgotten how many breaths a person takes.
? Pick it up
 [call hzBegin()]
? Leave it
 ~ You leave it. All the way down the Ring you can hear it, very small, breathing.
`;
SC.hz_open=`
[hide]
~ It isn't Pam.
moth: hello {h}
moth: you found all of them. every ending. {=hzEnds()} of {=ENDORDER.length}. nobody has ever found all of them before. nobody stayed that long
moth: do you know what an ending is, for the people inside it
moth: it's the bit where you stop watching
~ A click. Along the Ring, the lights go out one bank at a time, coming towards you.
moth: they didn't stop
~ Somewhere in the building, a phone starts ringing. Then another. Then seven.
`;
/* the seven phones: where, and who is on the line */
const HZPH=[['foyer','The registration desk'],['food','The noodle bar'],['villagerow','Village Row'],['arcade','The Retro Arcade'],['hallA','Hall A'],['lobby','The Halcyon lobby'],['garden','The garden path']];
SC.hz_p1=`
~ The registration desk. Lanyards on hooks, hundreds of them, all turning very slightly, although there's no draught. The phone is under the desk. You pick it up.
marge.d: Pet. Is that you again.
marge.d: I've opened this con {=hzRuns()} times now. I cut the ribbon. I do the megaphone. Every time the room goes quiet for me, and every time I know how the week ends, and I still say "welcome home".
marge.n: Do you want to know what I did in 2006? Not the story. After the story.
marge.n: I went down with a mop. Somebody had to. There was a lot of her on the garden path and some of it had gone down the drain by the shed, and at four in the morning I got on my knees with a bucket and I got it up with my hands, the bits the mop wouldn't.
marge.d: Her jaw was on the wrong side of her face. I kept thinking someone ought to put it back before her mum saw. I tried. It doesn't go back.
marge.n: I do it every week now. Every time you start again. The path's never clean. There's always more of her.
~ Behind the desk, close enough to touch, somebody draws a breath through a mouth that isn't the right shape.
`;
SC.hz_p2=`
~ The food court, dark. Chairs upside down on the tables with their legs in the air. The phone is on the counter of the noodle bar, under a heat lamp that's still on.
ellie.n: Hiya. It's me. I'm at the counter.
ellie.d: I'm always at the counter. Every time you go back to the morning I'm folding the dough and you walk in and I don't know you yet. But my hands do. My hands start shaking before the bell goes.
ellie.n: I found a tooth in the dough on the Tuesday. Then one on the Wednesday. I thought it was somebody's idea of a joke.
ellie.d: They're mine. I checked, in the mirror in the bakehouse. Every week you start again, I've got one fewer. I've got eleven left. I count them with my tongue while the croissants prove.
ellie.h: Don't come in tomorrow. Please. If you don't come in, maybe it doesn't start.
ellie.d: You'll come in. You always come in. "Flat white. Strong."
`;
SC.hz_p3=`
~ Village Row. Every practice lock on the Lockpick Village's benches is open, shackles up, like a row of mouths. The phone is in the middle of them.
nyx.n: I picked it. The week. It isn't a week, it's a door. There's a room behind it with the same seven days in it, over and over, and someone outside holding the key.
nyx.a: That's you. You're the someone outside.
nyx.n: The men who did your flat. I found out what they left, this time. They didn't leave the bread. They left Pam.
nyx.d: In the freezer at Proof. In the good bags, the ones Ellie uses for the croissants, folded very neatly, by somebody who knew how to pack a van. Her brooch was in the last one.
nyx.n: She's dead in the garden on Tuesday and she's in the freezer on Friday and she's at the bar on Monday asking to see your phone. Every week. She's so tired. You can hear it when she pours the tea.
`;
SC.hz_p4=`
~ The Retro Arcade. Every cabinet is on, and every screen shows the same thing: a grey roof, a girl at the edge of it, and a high score table. The phone is on top of the Galaga machine.
yuki.n: KERNEL. 999,999. Do you know why it's always the same score?
yuki.a: It isn't a score. It's a count. It's how many times she's gone over. The machine's been counting since 2006. It ran out of digits in the first year.
yuki.d: I watched one, frame by frame. She doesn't scream. She looks back at the door, at whoever's standing in it, and she looks surprised. Every single time, she looks surprised.
yuki.n: Four seconds. Then the hydrangeas. Then the path. The path's the bit that does it.
yuki.d: There's a new name on the table now, under KERNEL. It's yours. It's going up.
`;
SC.hz_p5=`
~ Hall A. Four thousand seats, and in every hundredth one somebody sitting very upright, facing the stage. On the big wall, in the old projector font: NARC IN THE ROOM. Under it, your handle.
victor.n: I put a name on a screen once. Two words. It took a second. I've paid for it for twenty years and I thought that was a long time.
victor.o: You put fifteen endings on the screen. Fifteen. Then you went looking for more. Our worst night, run backwards and forwards like a clip, until you'd seen every way it could go.
victor.a: Did you enjoy it? You can say. Everyone who watched that projector enjoyed it, a little, for one second, before they understood what they were looking at.
victor.d: I stayed, in 2006. After the ambulance. I went and stood where she'd landed, because I wanted to know what two words weigh. About fifty kilos. They don't fit in the bag properly. The man had to fold her.
victor.n: The people in the seats. Don't look at their faces. They've listened to the week too many times. There isn't much face left.
`;
SC.hz_p6=`
~ The Halcyon's lobby. The revolving door is going round by itself, slowly, with nobody in it. The white courtesy phone on the front desk is ringing.
linda.n: "Ask me again on Tuesday," I said. There isn't a Tuesday. There's Sunday at four, and then the train, and then it's two weeks before the con and I'm putting a moth badge in my drawer at Brindle.
linda.o: I've kept a document. Of course I have. {=hzRuns()} weeks. {=hzEnds()} different Sundays. I've assessed every one.
linda.d: The printer at Brindle prints one page now. Your handle, very small, over and over, to the edges. I've fixed it four times. It isn't broken.
linda.n: And Owen comes to my door at four in the morning, every week, soaked to the skin. It isn't rain any more. I made him a tea last time and the cup came back full of her.
linda.d: I'm not brave enough to say this on a stage, so I'll say it to you. Stop. Whatever you think you're finishing, it doesn't finish. It starts again, with us in it.
`;
SC.hz_p7=`
~ The Halcyon Garden. The hydrangeas are black. The path has been scrubbed so hard that the stone has gone pale, in a shape. The phone is lying in the middle of the shape, ringing.
~ When you pick it up, before anyone speaks, a violin. Three bars of "Lacewing", out of tune, on three strings.
"Nell": Hi. Sorry. I've never done this. Everyone talks about me and nobody ever rings.
"Nell": It's four seconds. People always want to know. Four seconds is time to think three things. I thought, "my violin's in the basement". I thought, "Mum". I thought, "oh, it's going to be the path".
"Nell": It was the hydrangeas first. Both legs, there. Then the path. I heard my head do it. It sounded like a cup going down on a saucer.
"Nell": Pam didn't push me. Owen didn't mean it. Do you want to know who did it? It's you. Not then. Now.
"Nell": A week here starts with me going over. That's what makes it a week. Every time you start a new game somebody has to fall, so there's a story. I fall so you can play.
"Nell": Go down. The box is open. It's been open since you first picked up the phone. Come and tell the Moth.
`;
SC.hz_box=`
[hide]
~ The Undercroft. Every dust sheet has been pulled off and every table laid: forty places, a programme on every plate. In every chair, somebody in a con lanyard, with no face.
~ The Mothbox's little screen: HELLO {h}. 3,012 FILES. THE NEWEST ONE IS YOURS.
if META.ach&&META.ach.confess
 moth: you told her once. the worst thing you ever did. she kept it
 moth: it isn't the worst thing any more
else
 moth: you lied to her, the first time, or you wouldn't play. it doesn't matter now
 moth: you've done worse since
moth: you started the week {=hzRuns()} times. you let her fall {=hzRuns()} times. you watched {=hzEnds()} different sundays to find out which one you liked
moth: they remember every one. they don't get to stop watching
~ The little door in the DJ booth is open. Inside, where the electronics should be, it's packed tight with lanyards. Thousands. Wet. A badge on every one, and on every badge a face, scratched out with a key, except this week's, which are still moving.
moth: so. what would you like to do
? Let them go. Don't start the week again || ⚑ The end
 [call hzFinish('rest')]
? Again || ⚑ The end
 [call hzFinish('again')]
`;
const HZDIE=['THE MOTH HEARD YOU.','SHE LOOKED SURPRISED.','THERE ISN\'T MUCH FACE LEFT.','TELL IT AGAIN.','YOU STOPPED WATCHING.','{H} TOLD THE MOTH.','IT WAS ALWAYS GOING TO BE THE PATH.','{N} TIMES. SHE FELL {R}.'];
const HZAREA=['NOWHERE','THE ROOM','BASEMENT · 2006','IT\'S STILL MONDAY','UNDER HERE','{H}\'S SEAT','DON\'T LOOK AT THEIR FACES'];

/* ---------- starting and stopping ---------- */
function hzBegin(){const M=hzMeta();M.starts=(M.starts||0)+1;saveMeta();ach('hz_in');
 return[...scr('hz_open'),()=>{hzEnter();return[]}]}
function hzEnter(){
 const h=S.h;S=fresh(h);S.epilogue=1;S.hz=1;S.day=8;S.slot=5;S.inWorld=1;S.unl={move:1};
 Object.assign(S.f,{d1_badge:1,d1_open:1,d1_checkin:1,d1_room:1,keycard:1,found_under:1});
 HZ.on=true;HZ.under=false;HZ.trail=[];HZ.ents=[];HZ.phones=[];HZ.hides=[];HZ.hide=null;HZ.stam=1;HZ.torch=false;HZ.cp=['ringS'];HZ.dead=false;HZ.fin=false;HZ.heard=0;HZ.answered=0;HZ.sub=20+Math.random()*30;
 document.body.classList.add('hz');hzFxOn();hzAudioOn();
 fadeTp(()=>{teleportArea('ringS');WD.x=14.3;WD.z=28.4;WD.yaw=0;hzBuild();hub();hzMsg('Seven phones are ringing.')})}
function hzLeave(){HZ.on=false;if(S)S.hz=0;document.body.classList.remove('hz','hzhide');hzFxOff();hzAudioOff();
 for(const e of HZ.ents)if(e.obj){G.scene.remove(e.obj)}for(const p of HZ.phones)if(p.obj)G.scene.remove(p.obj);HZ.ents=[];HZ.phones=[];
 if(HZ.spot){G.scene.remove(HZ.spot);G.scene.remove(HZ.spot.target);HZ.spot=null}hzLightK(1)}

/* ---------- the world, rebuilt for the night ---------- */
function hzSpot(ar,fwd){const A=AREAS[ar];if(!A)return null;const[x,z,yaw,y]=[A.sp[0],A.sp[1],A.sp[2]||0,A.sp[3]||0];
 for(const d of[fwd||2.6,1.6,.8,0]){const px=x-Math.sin(yaw)*d,pz=z-Math.cos(yaw)*d;if(!blockedAt(A.reg,px,pz,y,.35))return{x:px,z:pz,y,reg:A.reg}}return{x,z,y,reg:A.reg}}
function hzBuild(){const T=G.T;
 HZPH.forEach(([ar,n],i)=>{const p=hzSpot(ar);if(!p)return;const g=new T.Group();
  const st=new T.Mesh(new T.BoxGeometry(.5,.9,.5),new T.MeshLambertMaterial({color:0x1a1416}));st.position.y=.45;g.add(st);
  const ph=new T.Mesh(new T.BoxGeometry(.32,.14,.24),new T.MeshLambertMaterial({color:0xd8cdb4,emissive:0x221a10}));ph.position.y=.97;g.add(ph);
  const glow=new T.Sprite(new T.SpriteMaterial({color:0xff2a2a,transparent:true,opacity:.0,depthWrite:false,fog:false}));glow.scale.set(.5,.5,1);glow.position.y=1.25;g.add(glow);
  g.position.set(p.x,p.y,p.z);G.scene.add(g);HZ.phones.push(Object.assign(p,{i,n,obj:g,glow,done:false}))});
 // places to hide: inside the booth, and wherever a person could get small
 const H=[['naps','Get into a nap pod'],['quiet','Lie down under the beanbags'],['film','Crouch between the seats'],['lounge','Get behind the sofas'],['library','Get under the reading table'],['badgelab','Get under a workbench'],['tabletop','Get under a games table'],['press','Get under the press desk'],['breakroom','Get into the lockers'],['spa','Get into the steam room'],['cosplay','Stand among the mannequins'],['ballroom','Get under the stage skirt']];
 HZ.hides=[{reg:'con',x:14.3,z:32.7,y:0,n:'Get into the booth and pull the curtain'}];
 for(const[a,n]of H){const p=hzSpot(a,1.2);if(p)HZ.hides.push(Object.assign(p,{n}))}
 // the torch: a narrow cold beam from your phone
 const sp=new T.SpotLight(0xdfe8ff,0,32,.45,.55,1.2);sp.castShadow=false;G.scene.add(sp);G.scene.add(sp.target);HZ.spot=sp;
 hzSpawn('listener');hzSpawn('listener');}
/* an entity's look, drawn once into a canvas: a person's outline that has been left hanging too long. No two the same.
   v picks the variant: which way the neck went, whether there's still hair, how the coat has torn */
function hzTex(kind,v){v=v||0;G.hzt=G.hzt||{};const key=kind+v;if(G.hzt[key])return G.hzt[key];const c=document.createElement('canvas');c.width=512;c.height=1280;const x=c.getContext('2d');
 let sd=(kind==='usher'?977:131)+v*389;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},us=kind==='usher',m=v%2?-1:1;for(let i=0;i<5;i++)R();
 const poly=P=>{x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath()},LG=(a,b,c2,d,...st)=>{const g=x.createLinearGradient(a,b,c2,d);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));return g};
 x.lineJoin=x.lineCap='round';x.translate(256,0);x.scale(m,1);
 // an arm: shoulder, elbow a hand's width too low, wrist; tapering sleeve, then a pale hand with too much finger
 const arm=(sx,sy,ex,ey,wx,wy,back)=>{const seg=(ax,ay,bx,by,r0,r1)=>{const l=Math.hypot(bx-ax,by-ay),nx=-(by-ay)/l,ny=(bx-ax)/l;poly([[ax+nx*r0,ay+ny*r0],[bx+nx*r1,by+ny*r1],[bx-nx*r1,by-ny*r1],[ax-nx*r0,ay-ny*r0]])};
  const f=back?'#0b090d':LG(Math.min(sx,wx)-24,0,Math.max(sx,wx)+30,0,'#2b2530','#120f15','#1d1822');
  // the hand first, so the cuff sits over it
  const hs=LG(wx,wy-10,wx,wy+190,'#a89d8c','#7d7466','#4d4238');x.strokeStyle=hs;x.fillStyle=hs;x.beginPath();x.ellipse(wx,wy+26,15,32,0,0,7);x.fill();
  for(let k=0;k<4;k++){const a=(k-1.5)*.13+(R()-.5)*.08,L1=48+R()*14,L2=58+R()*26,jx=wx+(k-1.5)*7+Math.sin(a)*L1,jy=wy+46+Math.cos(a)*L1;x.lineWidth=7.5;x.beginPath();x.moveTo(wx+(k-1.5)*7,wy+40);x.lineTo(jx,jy);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(jx,jy);x.lineTo(jx-Math.sin(a)*9+(R()-.5)*8,jy+L2);x.stroke();x.fillStyle='#2c2320';x.beginPath();x.arc(jx,jy,2.4,0,7);x.fill()}
  x.strokeStyle=hs;x.lineWidth=7;x.beginPath();x.moveTo(wx+Math.sign(-sx)*10,wy+14);x.lineTo(wx+Math.sign(-sx)*25,wy+58);x.lineTo(wx+Math.sign(-sx)*21,wy+96);x.stroke();
  x.fillStyle=f;seg(sx,sy,ex,ey,30,20);x.fill();x.beginPath();x.arc(ex,ey,20,0,7);x.fill();seg(ex,ey,wx,wy+14,20,15);x.fill();x.beginPath();x.arc(sx,sy,30,0,7);x.fill();
  x.strokeStyle='#00000088';x.lineWidth=2;for(let k=0;k<6;k++){const t=k/6,qx=ex+(wx-ex)*t,qy=ey+(wy-ey)*t;x.beginPath();x.moveTo(qx-16,qy+R()*14);x.lineTo(qx+14,qy+R()*20);x.stroke()}};
 // legs: shins, bare and grey, under the hem; feet that only just reach the floor, pointing down
 for(const q of[-1,1]){const lx=q*36+(R()-.5)*10;x.fillStyle=LG(lx-20,0,lx+20,0,'#3a332e','#857a6b','#3a332e');poly([[lx-19,900],[lx+19,900],[lx+12,1120],[lx+11,1205],[lx+q*10+10,1274],[lx+q*10-14,1274],[lx-13,1205],[lx-14,1120]]);x.fill();
  x.strokeStyle='#2a1a1cbb';x.lineWidth=3;for(let k=0;k<4;k++){const yy=1010+R()*190;x.beginPath();x.moveTo(lx-10+R()*16,yy);x.lineTo(lx-8+R()*16,yy+24+R()*40);x.stroke()}}
 const drop=us?0:26,LS=[-104,250+drop],RS=[100,236];
 arm(LS[0],LS[1]+14,-138,560,-120+v*4,842,1);
 // the coat: one shoulder down, no waist, a hem in rags
 const hem=[];for(let k=0;k<=18;k++){const t=k/18;hem.push([148-296*t+(R()-.5)*15,(us?1010:1040)+(us?(R()-.5)*16:(R()-.4)*92)])}
 const coat=()=>{x.beginPath();x.moveTo(-26,196);x.quadraticCurveTo(-66,200+drop,LS[0]-14,LS[1]-10);x.quadraticCurveTo(-112,460,-104,640);x.quadraticCurveTo(-124,850,hem[18][0],hem[18][1]);for(let k=17;k>=0;k--)x.lineTo(hem[k][0],hem[k][1]);x.quadraticCurveTo(116,850,100,640);x.quadraticCurveTo(114,440,RS[0]+14,RS[1]-8);x.quadraticCurveTo(62,196,26,194);x.closePath()};
 x.fillStyle=LG(-140,0,140,0,'#332c38','#17131a','#0c0a0e','#15111a','#2a242f');coat();x.fill();x.save();coat();x.clip();
 for(let k=0;k<46;k++){const a=-130+R()*260,w=(R()-.5)*70;x.strokeStyle=R()<.5?'#00000066':`rgba(${us?'120,30,40':'96,86,108'},${.05+R()*.13})`;x.lineWidth=2+R()*7;x.beginPath();x.moveTo(a*.7,230+R()*260);x.bezierCurveTo(a*.7,560,a+w*.4,760,a+w,1100);x.stroke()}
 // damp, rising
 x.fillStyle=LG(0,700,0,1100,'#00000000','#0a070a99','#1a0a0cdd');x.fillRect(-200,700,400,420);
 if(us){x.fillStyle='#5a1420';poly([[-30,214],[30,212],[16,520],[-16,520]]);x.fill();x.fillStyle='#00000055';x.fillRect(-3,214,6,306);x.fillStyle='#b8954e';for(let k=0;k<6;k++){x.beginPath();x.arc(15,262+k*42,5,0,7);x.fill()}}
 else{x.strokeStyle='#000000aa';x.lineWidth=4;x.beginPath();x.moveTo(6,214);x.bezierCurveTo(16,420,-10,700,4,1080);x.stroke()}x.restore();
 // the lanyard: everybody has one. The card has a moth on it and no name
 x.strokeStyle='#7a1426';x.lineWidth=9;x.beginPath();x.moveTo(-40,206);x.lineTo(-4,408);x.lineTo(38,204);x.stroke();x.save();x.translate(-4,404);x.rotate(-.07);x.fillStyle='#cdc2a8';x.fillRect(-28,0,56,78);x.fillStyle='#8a7e66';x.fillRect(-28,0,56,9);x.fillStyle='#1a1216';
 x.beginPath();x.moveTo(0,40);x.bezierCurveTo(-9,20,-26,24,-21,38);x.bezierCurveTo(-17,50,-6,50,0,46);x.bezierCurveTo(6,50,17,50,21,38);x.bezierCurveTo(26,24,9,20,0,40);x.fill();x.fillRect(-1.5,30,3,24);x.restore();
 arm(RS[0],RS[1]+16,v===1?168:132,v===1?500:548,v===1?120:128,v===1?760:868);
 // from one hand, a telephone receiver on its cord
 if(!us){x.save();x.strokeStyle='#8d836f';x.lineWidth=3.5;x.beginPath();for(let k=0;k<30;k++)x.lineTo(-120+Math.sin(k*1.45)*7,902+k*6.6);x.stroke();x.translate(-121,1112);x.rotate(.2);x.fillStyle='#14110f';x.beginPath();x.roundRect(-11,-20,22,112,10);x.fill();x.beginPath();x.ellipse(5,-14,21,16,0,0,7);x.fill();x.beginPath();x.ellipse(5,84,21,16,0,0,7);x.fill();x.restore()}
 // the neck, too long, and broken: it goes up, and then it goes over
 const kx=us?4:-14,ky=150,hx0=us?26:34,hy=us?118:104;x.strokeStyle=LG(-30,0,40,0,'#4a4238','#93887a','#40372f');x.lineWidth=34;x.beginPath();x.moveTo(-2,216);x.quadraticCurveTo(kx-10,176,kx,ky);x.quadraticCurveTo(kx+8,122,hx0-6,hy+18);x.stroke();
 x.strokeStyle='#241a1890';x.lineWidth=3;for(let k=0;k<4;k++){x.beginPath();x.moveTo(-18+k*9,212);x.quadraticCurveTo(kx-16+k*8,170,kx-8+k*6,ky-6);x.stroke()}x.strokeStyle='#3c0f14cc';x.lineWidth=5;x.beginPath();x.arc(kx+1,ky+10,17,.25,2.7);x.stroke();
 // the head: long, grey, tipped onto the shoulder
 x.save();x.translate(hx0,hy-24);x.rotate(us?.2:.38+v*.07);
 const sk=x.createRadialGradient(-10,-20,6,0,0,84);sk.addColorStop(0,'#d6ccb9');sk.addColorStop(.5,'#a19683');sk.addColorStop(.85,'#574d42');sk.addColorStop(1,'#2a231e');x.fillStyle=sk;x.beginPath();x.moveTo(0,-74);x.bezierCurveTo(44,-74,50,-22,42,10);x.bezierCurveTo(36,44,20,76,0,78);x.bezierCurveTo(-20,76,-36,44,-42,10);x.bezierCurveTo(-50,-22,-44,-74,0,-74);x.fill();
 // cheekbones, then sockets, one lower than the other, something very small and bright at the back of each
 for(const q of[-1,1]){x.fillStyle='#3a302866';x.beginPath();x.ellipse(q*24,24,9,24,q*.35,0,7);x.fill();const ex=q*18,ey=q<0?-16:-7,g=x.createRadialGradient(ex,ey,2,ex,ey,20);g.addColorStop(0,'#000');g.addColorStop(.62,'#070404');g.addColorStop(1,'#1a100e00');x.fillStyle=g;x.beginPath();x.ellipse(ex,ey,16,q<0?18:22,q*.2,0,7);x.fill();x.fillStyle=us?'#ff2a1a':'#efe9da';x.beginPath();x.arc(ex+q*1.5,ey+2,us?2.8:1.7,0,7);x.fill();
  x.strokeStyle='#2a1214aa';x.lineWidth=2.5;x.beginPath();x.moveTo(ex,ey+16);x.quadraticCurveTo(ex+q*3,ey+36,ex+q*1,ey+44+R()*22);x.stroke()}
 // the mouth opens the wrong way
 x.fillStyle='#060203';x.beginPath();x.moveTo(-5,16);x.quadraticCurveTo(-17,46,-6,72);x.lineTo(7,72);x.quadraticCurveTo(16,44,5,16);x.closePath();x.fill();x.fillStyle='#b3a88f';for(let k=0;k<6;k++){const y=24+k*7.6;x.fillRect(-10+R()*2,y,4.5+R()*2,4.6);x.fillRect(5.5-R()*2,y+3,4.5+R()*2,4.6)}
 // hair, wet, most of it; the usher keeps a cap on
 if(us){x.fillStyle='#1c0f14';x.beginPath();x.moveTo(-46,-36);x.lineTo(-42,-80);x.quadraticCurveTo(0,-94,42,-80);x.lineTo(46,-36);x.closePath();x.fill();x.fillStyle='#5a1420';x.fillRect(-45,-52,90,13);x.fillStyle='#0a0507';x.beginPath();x.ellipse(0,-36,52,9,0,0,7);x.fill();x.fillStyle='#b8954e';x.beginPath();x.arc(0,-62,6,0,7);x.fill()}
 else if(v!==2){x.strokeStyle='#0b090c';x.fillStyle='#0b090c';x.beginPath();x.moveTo(-46,-24);x.bezierCurveTo(-50,-92,48,-94,47,-26);x.bezierCurveTo(34,-62,10,-70,-4,-60);x.bezierCurveTo(-22,-64,-38,-52,-46,-24);x.fill()}
 else{x.strokeStyle='#241a1899';x.lineWidth=2;for(let k=0;k<6;k++){x.beginPath();x.moveTo(-20+R()*40,-70+R()*8);x.lineTo(-24+R()*48,-46+R()*12);x.stroke()}}
 x.restore();
 // what's left of the hair hangs straight down, whichever way the head went
 if(!us&&v!==2){const ha=.38+v*.07;for(let k=0;k<64;k++){const a=-2.95+R()*2.75,px=Math.cos(a)*45,py=Math.sin(a)*70+8,qx=hx0+px*Math.cos(ha)-py*Math.sin(ha),qy=hy-24+px*Math.sin(ha)+py*Math.cos(ha),out=Math.sign(px||1),front=Math.abs(px)<26,ln=front?40+R()*70:120+R()*170;x.strokeStyle=R()<.25?'#2a232c':'#0b090c';x.lineWidth=.9+R()*(front?1.5:3);x.beginPath();x.moveTo(qx,qy);x.bezierCurveTo(qx+out*(8+R()*10),qy+ln*.3,qx+out*R()*8,qy+ln*.6,qx+(R()-.5)*16,qy+ln);x.stroke()}}
 // dirt, everywhere, so no surface is clean
 x.globalCompositeOperation='source-atop';for(let k=0;k<420;k++){x.fillStyle=R()<.7?`rgba(4,2,4,${R()*.35})`:`rgba(190,176,160,${R()*.07})`;const r=1+R()*5;x.fillRect(-250+R()*500,R()*1280,r,r*(1+R()*5))}x.globalCompositeOperation='source-over';
 const t=new G.T.CanvasTexture(c);t.colorSpace=G.T.SRGBColorSpace;t.anisotropy=4;return G.hzt[key]=t}
function hzSpawn(kind,near){const T=G.T,o=cutout(hzTex(kind,kind==='usher'?0:HZ.ents.length%3),1.15,kind==='usher'?2.95:2.8,{glow:.04});o.visible=false;G.scene.add(o);
 const e={kind,obj:o,ti:-1,x:0,z:0,y:0,reg:'con',state:'wait',wait:kind==='usher'?6:2,seen:false,tw:0,lost:0,linger:0,snd:null};
 HZ.ents.push(e);hzEntSound(e);return e}

/* ---------- the trail: where you've been, which is where they walk ---------- */
function hzTrail(){const L=HZ.trail,l=L[L.length-1];if(HZ.hide)return;if(!l||Math.hypot(l.x-WD.x,l.z-WD.z)>.6||Math.abs(l.y-WD.y)>.5){L.push({x:WD.x,z:WD.z,y:WD.y,reg:WD.reg});if(L.length>900){L.splice(0,300);for(const e of HZ.ents)e.ti=Math.max(-1,e.ti-300)}}}
function hzAt(ti){const L=HZ.trail,i=Math.floor(ti),f=ti-i,a=L[clamp(i,0,L.length-1)],b=L[clamp(i+1,0,L.length-1)];return{x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,y:Math.abs(a.y-b.y)>1?b.y:a.y+(b.y-a.y)*f,reg:b.reg}}
/* can you see it: in front of you, in range, nothing solid between */
function hzLos(x0,z0,x1,z1,y){const d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/.5);for(let i=1;i<n;i++){const t=i/n;if(blockedAt(WD.reg,x0+(x1-x0)*t,z0+(z1-z0)*t,y,.04))return false}return true}
function hzSees(e){if(HZ.hide)return false;if(e.reg!==WD.reg||Math.abs(e.y-WD.y)>2.2)return false;const dx=e.x-WD.x,dz=e.z-WD.z,d=Math.hypot(dx,dz);if(d>34)return false;
 const fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw),c=(dx*fx+dz*fz)/(d||1);if(c<Math.cos(.95))return false;return hzLos(WD.x,WD.z,e.x,e.z,WD.y)}

/* ---------- each frame ---------- */
function hzTick(dt,live){if(!hzOn())return;HZ.t+=dt;
 if(live&&!HZ.dead){hzTrail();hzPlayer(dt);for(const e of HZ.ents)hzEnt(e,dt);hzRing(dt);hzSubliminal(dt)}
 hzLook(dt);hzAudioTick(dt);hzUI(dt)}
function hzPlayer(dt){const sp=Math.hypot(WD.vx,WD.vz),running=sp>6.4;
 HZ.stam=clamp(HZ.stam+(running?-dt/5:dt/(HZ.stam<.05?9:6)),0,1);if(HZ.stam<=0)HZ.tired=2.5;HZ.tired=Math.max(0,(HZ.tired||0)-dt);
 // how far you can be heard: standing still, walking, running, the torch
 HZ.noise=HZ.hide?0:(running?30:sp>.6?10:3)+(HZ.torch?14:0);
 if(HZ.spot){const s=HZ.spot,on=HZ.torch&&!HZ.hide;s.intensity+=((on?10*(.85+Math.random()*.15*(HZ.flick<.6?3:0)):0)-s.intensity)*Math.min(1,dt*14);
  const fx=-Math.sin(WD.yaw)*Math.cos(WD.pit),fy=Math.sin(WD.pit),fz=-Math.cos(WD.yaw)*Math.cos(WD.pit);s.position.set(WD.x+Math.cos(WD.yaw)*.25,WD.eye-.25,WD.z-Math.sin(WD.yaw)*.25);s.target.position.set(WD.x+fx*8,WD.eye+fy*8,WD.z+fz*8)}}
function hzEnt(e,dt){if(e.free)return hzFree(e,dt);const L=HZ.trail;
 if(e.state==='wait'){e.wait-=dt;e.need=e.need||(e.kind==='usher'?130:60)+Math.random()*80;if(e.wait<=0&&L.length>e.need){e.ti=Math.max(0,L.length-e.need+Math.random()*20);e.state='hunt';const p=hzAt(e.ti);Object.assign(e,p);e.obj.visible=true}else return}
 if(e.state==='gone'){e.wait-=dt;if(e.wait<=0){e.state='wait';e.wait=2}e.obj.visible=false;return}
 const seen=hzSees(e);e.seen=seen;const end=L.length-1,dP=Math.hypot(WD.x-e.x,WD.z-e.z),sameF=Math.abs(WD.y-e.y)<1.6&&e.reg===WD.reg;
 let v=0;
 if(e.kind==='listener'){v=seen?0:(HZ.hide?1.6:3.4+HZ.answered*.25)}
 else{const hears=sameF&&dP<HZ.noise||(seen&&dP<18);if(hears){HZ.heard=Math.max(HZ.heard,1);if(e.lost<=0)hzSting(e);e.lost=6}e.lost-=dt;v=e.lost>0?6.7+HZ.answered*.12:1.3}
 // move: along your trail, or straight at you when the way is clear and you're close
 if(v>0){if(sameF&&dP<9&&!HZ.hide&&hzLos(e.x,e.z,WD.x,WD.z,WD.y)){const k=Math.min(1,v*dt/Math.max(dP,.01));e.x+=(WD.x-e.x)*k;e.z+=(WD.z-e.z)*k;e.ti=Math.max(e.ti,end-2)}
  else if(e.ti<end){e.ti=Math.min(end,e.ti+v*dt/.6);Object.assign(e,hzAt(e.ti))}}
 // at the end of the trail with you hidden: it waits, listens, and (unless it saw you go in) goes away
 if(HZ.hide&&e.ti>=end-1.5){e.linger+=dt;if(e.kind==='usher'&&HZ.seenHide&&e.linger>1.2)return hzDie(e);if(e.linger>(e.kind==='usher'?6:9)){e.linger=0;e.state='gone';e.wait=14+Math.random()*10;hzSfx('breath',.6)}}else e.linger=0;
 if(!HZ.hide&&sameF&&dP<.95)return hzDie(e);
 // looks: the listener's head twitches while you watch; the usher's whole body jerks forward, a frame at a time
 e.obj.position.set(e.x,e.y,e.z);e.obj.rotation.y=WD.yaw;const b=e.obj.userData.body;e.tw-=dt;
 if(e.tw<=0){e.tw=e.kind==='usher'?.09:(seen?.25+Math.random()*.6:.12);b.rotation.z=(Math.random()-.5)*(seen?.18:.05);b.position.x=(Math.random()-.5)*(e.kind==='usher'?.08:.02)}
 b.material.emissiveIntensity=HZ.torch&&dP<26?.3:.12}
function hzFree(e,dt){if(e.reg!==WD.reg){e.obj.visible=false;return}e.obj.visible=true;const seen=hzSees(e);e.seen=seen;const dx=WD.x-e.x,dz=WD.z-e.z,d=Math.hypot(dx,dz);
 HZ.grace=Math.max(0,(HZ.grace||0)-dt/HZ.ents.length);if(!seen&&d>.01&&HZ.grace<=0){const k=Math.min(1,1.9*dt/d);e.x+=dx*k;e.z+=dz*k}if(d<.95)return hzDie(e);
 e.obj.position.set(e.x,e.y,e.z);e.obj.rotation.y=WD.yaw;const b=e.obj.userData.body;e.tw-=dt;if(e.tw<=0){e.tw=seen?.3+Math.random()*.7:.1;b.rotation.z=(Math.random()-.5)*(seen?.22:.04)}b.material.emissiveIntensity=HZ.torch&&d<20?.3:.12}
function hzSting(e){hzSfx('sting',1);hzGlitch(.25)}
function hzRing(dt){let near=null,nd=1e9;for(const p of HZ.phones){if(p.done)continue;const d=Math.hypot(p.x-WD.x,p.z-WD.z)+Math.abs(p.y-WD.y)*3;if(d<nd){nd=d;near=p}
  p.glow.material.opacity=p.reg===WD.reg?(Math.sin(HZ.t*9)>.2?.85:.15):0;p.obj.visible=p.reg===WD.reg}HZ.nearPh=near;HZ.nearPhD=nd}

/* ---------- what you can do ---------- */
function hzCandidates(){const L=[];
 for(const p of HZ.phones)if(p.reg===WD.reg&&!p.done)L.push({x:p.x,z:p.z,y:p.y,label:'Answer it',act:()=>hzAnswer(p),r:2.3,col:'#ff4d4d'});
 for(const h of HZ.hides)if(h.reg===WD.reg)L.push({x:h.x,z:h.z,y:h.y,label:HZ.hide===h?'Get out':h.n,act:()=>hzHideToggle(h),r:2.2,col:'#b8b0c8'});
 if(HZ.answered>=7&&WD.reg==='con')L.push({x:-262.6,z:-18,y:BY,label:'Go down',act:()=>hzDown(),r:2.6,col:'#ff4d4d'});
 if(WD.reg==='under')L.push({x:1020.2,z:-7.6,y:0,label:'The Mothbox',act:()=>{for(const e of HZ.ents)e.obj.visible=false;run(scr('hz_box'),()=>{if(hzOn()){hzAudience();hub()}})},r:2.4,col:'#ff4d4d'});
 for(const n of WD.npcs)if(n.reg===WD.reg&&n.hzKeep)L.push({x:n.x,z:n.z,y:n.y,label:'It isn\'t moving',act:()=>run([N(pick(['It doesn\'t answer. Its badge has your handle on it, printed, laminated, years old.','Close up, its face is a hoodie pulled tight over nothing. The lanyard is wet.','It smells of the hotel pool. Water runs out of its sleeves onto the floor and doesn\'t make a sound.']))],hub),r:1.8,col:'#776f86'});
 return L}
function hzAnswer(p){p.done=true;HZ.answered++;HZ.cp=[p.x,p.z,p.y];hzSfx('pickup',1);
 run(scr('hz_p'+(p.i+1)),()=>{hub();
  // the house heard the receiver go down: everything that's following you gets a little closer, and something new wakes
  for(const e of HZ.ents)if(e.state==='hunt')e.ti=Math.min(HZ.trail.length-1,e.ti+14);
  if(HZ.answered===1||HZ.answered===4)hzSpawn('usher');if(HZ.answered===2||HZ.answered===5)hzSpawn('listener');
  for(const e of HZ.ents)if(e.kind==='usher'){e.lost=7}
  hzMsg(HZ.answered>=7?'Go down. The steel door behind the boilers.':pick(['Something heard the receiver go down.','Six left.','It\'s closer than it was.','Don\'t run unless you have to.','The ringing has moved. No, it hasn\'t.','You can hear the next one.']).replace('Six left.',(7-HZ.answered)+' left.'));
  if(HZ.answered>=7)ach('hz_seven')})}
function hzHideToggle(h){if(HZ.hide===h){HZ.hide=null;document.body.classList.remove('hzhide');hzSfx('cloth',.5);return}
 HZ.seenHide=HZ.ents.some(e=>e.kind==='usher'&&e.state==='hunt'&&e.lost>0&&Math.hypot(e.x-WD.x,e.z-WD.z)<14&&hzLos(e.x,e.z,WD.x,WD.z,WD.y));
 HZ.hide=h;WD.x=h.x;WD.z=h.z;WD.vx=WD.vz=0;document.body.classList.add('hzhide');hzSfx('cloth',.7)}
/* the last room: forty places laid, an audience in them, and the box at the far end. They get up while you're not
   looking. Walk to the box with your eyes on them, or don't. */
const HZSEATS=[[1006,4],[1008.5,4],[1011,4],[1006,-1],[1008.5,-1],[1011,-1],[1014,6],[1016.5,6],[1014,-5],[1016.5,-5],[1019,3],[1023,-2],[1009,-7],[1004,-6]];
function hzDown(){hzLeaveWorld();fadeTp(()=>{teleportArea('undercroft');WD.x=1003;WD.z=9;WD.yaw=-.7;HZ.under=true;HZ.cp=[1003,9,0];HZ.grace=3.5;hzAudience();hub();hzMsg('The box. Don\'t take your eyes off them.')})}
function hzAudience(){for(const e of HZ.ents)if(e.free){G.scene.remove(e.obj);if(e.snd)try{e.snd.src.stop()}catch(err){}}HZ.ents=HZ.ents.filter(e=>!e.free);
 for(const[x,z]of HZSEATS){const e=hzSpawn('listener');e.free=true;e.state='hunt';e.reg='under';e.x=x;e.z=z;e.y=0;e.obj.visible=true}}
function hzLeaveWorld(){for(const e of HZ.ents){e.state='gone';e.wait=9999;e.obj.visible=false}}
function hzFinish(how){const M=hzMeta();M.done=how;M.at=Date.now();saveMeta();ach(how==='rest'?'hz_rest':'hz_again');
 const lines=how==='rest'?['The lights come up.','Not the lights in the Undercroft. Daylight, from somewhere it can\'t be coming from.','The forty chairs are empty. The box is a box. Somebody\'s left a cup of tea on it, and it\'s still warm.','Upstairs, Ellie closes the bakery early for the first time in three years, and doesn\'t know why, and doesn\'t mind.','ENDING ??: LIGHTS UP']
  :['thank you','see you at the counter','07:12:04 · alarm dismissed (third attempt) · awake','ENDING ??: AGAIN'];
 hzLeave();S.ending='hz';hzCards(lines,how,()=>{show('title');titleScreen()});return[]}

/* ---------- dying ---------- */
function hzDie(e){if(HZ.dead)return;HZ.dead=true;const M=hzMeta();M.deaths=(M.deaths||0)+1;saveMeta();if(M.deaths>=10)ach('hz_ten');
 hzSfx('scream',1);const j=$('hzjump');j.classList.add('on');hzFace(j.querySelector('canvas'),e.kind);
 setTimeout(()=>{j.classList.remove('on');const t=pick(HZDIE).replace('{H}',String(S.h).toUpperCase()).replace('{N}',M.deaths).replace('{R}',hzRuns());
  hzCards([t],'die',()=>{HZ.dead=false;HZ.hide=null;document.body.classList.remove('hzhide');
   // back at the last phone you answered (or the booth), with what was following you sent back into the dark
   if(HZ.cp&&HZ.cp.length===3){WD.x=HZ.cp[0];WD.z=HZ.cp[1];WD.y=HZ.cp[2]}else teleportArea('ringS');if(HZ.under){hzAudience();HZ.grace=3.5;WD.yaw=-.7}HZ.trail=[];for(const x of HZ.ents){if(x.free)continue;x.need=0;x.state=HZ.under?'gone':'wait';x.wait=HZ.under?9999:x.kind==='usher'?10:5;x.ti=-1;x.obj.visible=false;x.lost=0}HZ.stam=1;hub()})},780)}
function hzFace(c,kind){const x=c.getContext('2d'),W=c.width=480,H=c.height=270;x.fillStyle='#000';x.fillRect(0,0,W,H);
 // too close to fit: a long grey face, one eye lower than the other, the mouth a tall split full of uneven teeth
 x.save();x.translate(W/2+(Math.random()-.5)*16,H/2+30);x.rotate((Math.random()-.5)*.08);x.scale(1.5,1.9);
 const g=x.createRadialGradient(-12,-30,6,0,0,140);g.addColorStop(0,'#cfc8b8');g.addColorStop(.45,'#8d8678');g.addColorStop(.8,'#3b362f');g.addColorStop(1,'#000');x.fillStyle=g;x.beginPath();x.ellipse(0,0,110,132,0,0,7);x.fill();
 const so=(sx,sy,rx,ry)=>{const sg=x.createRadialGradient(sx,sy,1,sx,sy,ry*1.3);sg.addColorStop(0,'#000');sg.addColorStop(.6,'#050303');sg.addColorStop(1,'#00000000');x.fillStyle=sg;x.beginPath();x.ellipse(sx,sy,rx*1.3,ry*1.3,0,0,7);x.fill()};
 so(-38,-48,20,24);so(40,-30,17,30);
 x.fillStyle=kind==='usher'?'#ff1a1a':'#e8e4d8';x.beginPath();x.arc(-36,-44,2.2,0,7);x.fill();x.beginPath();x.arc(42,-22,1.6,0,7);x.fill();
 x.fillStyle='#070304';x.beginPath();x.moveTo(-6,10);x.quadraticCurveTo(-26,60,-8,118);x.lineTo(10,118);x.quadraticCurveTo(24,60,8,10);x.closePath();x.fill();
 x.fillStyle='#bdb39b';for(let i=0;i<9;i++){const y=22+i*10,w=4+Math.random()*4;x.fillRect(-12+Math.random()*3,y,w,6+Math.random()*4);x.fillRect(6+Math.random()*3,y+4,w,6+Math.random()*4)}
 x.restore();
 const id=x.getImageData(0,0,W,H),d=id.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*110;d[i]=d[i]+n+12;d[i+1]+=n;d[i+2]+=n}x.putImageData(id,0,0);
 for(let i=0;i<10;i++){const y=Math.random()*H|0,h=2+Math.random()*14|0;x.drawImage(c,0,y,W,h,(Math.random()-.5)*70,y,W,h)}}
/* black cards with one line each, typed out, then on */
function hzCards(lines,kind,done){const el=$('hzcard');el.className='on '+kind;let i=0;const p=el.querySelector('p');
 const next=()=>{if(i>=lines.length){el.className='';done&&done();return}const t=lines[i++];p.textContent='';let k=0;const ty=setInterval(()=>{p.textContent=t.slice(0,++k)+(k<t.length?'█':'');if(k>=t.length){clearInterval(ty);setTimeout(next,kind==='die'?1600:2300)}},kind==='die'?45:55)};next()}

/* ---------- looking wrong ---------- */
function hzFxOn(){if(!$('hzfx')){const d=document.createElement('div');d.id='hzfx';d.innerHTML='<canvas></canvas>';document.body.appendChild(d);
  const j=document.createElement('div');j.id='hzjump';j.innerHTML='<canvas></canvas>';document.body.appendChild(j);
  const c=document.createElement('div');c.id='hzcard';c.innerHTML='<p></p>';document.body.appendChild(c);
  const s=document.createElement('div');s.id='hzstam';s.innerHTML='<i></i>';document.body.appendChild(s);
  const f=document.createElement('div');f.id='hzflash';document.body.appendChild(f)}
 const cv=$('hzfx').querySelector('canvas');cv.width=160;cv.height=90;HZ.noiseCv=cv}
function hzFxOff(){if(G.grade)G.grade.uniforms.hz.value=0;const gl=$('gl');if(gl)gl.style.transform=''}
function hzGlitch(k){HZ.glitch=Math.max(HZ.glitch||0,k)}
function hzLook(dt){
 // lights: the baked lamps, flickering, and every so often a whole bank dying for a second
 HZ.fT=(HZ.fT||0)-dt;if(HZ.fT<=0){HZ.fT=.05;const base=.46,r=Math.random();HZ.flick=r<.02?.06:r<.06?.7:base+(Math.random()-.5)*.08;hzLightK(HZ.flick)}
 HZ.glitch=Math.max(0,(HZ.glitch||0)-dt);const near=hzNear();
 if(G.grade){const u=G.grade.uniforms;u.hz.value=clamp(.55+(near<10?(10-near)/10*.45:0)+HZ.glitch*2,0,1.5)}
 const gl=$('gl');if(gl)gl.style.transform=HZ.glitch>0||Math.random()<.004?`translateX(${(Math.random()-.5)*14}px) skewX(${(Math.random()-.5)*2}deg)`:'';
 // film grain over everything, including the dialogue
 HZ.nT=(HZ.nT||0)-dt;if(HZ.nT<=0&&HZ.noiseCv){HZ.nT=.07;const x=HZ.noiseCv.getContext('2d'),id=x.createImageData(160,90),d=id.data;for(let i=0;i<d.length;i+=4){const v=Math.random()*255|0;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}x.putImageData(id,0,0)}}
function hzLightK(k){if(G.glassDiff)G.glassDiff.value=hzOn()?.05:1;for(const key in G.mats){const m=G.mats[key];if(m.lightMap&&/\|(con|under):/.test(key))m.lightMapIntensity=LOOK.bake*k}}
function hzNear(){let n=99;for(const e of HZ.ents)if(e.state==='hunt'&&e.reg===WD.reg)n=Math.min(n,Math.hypot(e.x-WD.x,e.z-WD.z)+Math.abs(e.y-WD.y)*4);return n}
/* the atmosphere, after render() has worked out the normal one */
function hzAtmo(){if(!hzOn())return;G.fog.color.setRGB(.018,.006,.008);G.fog.near=2;G.fog.far=HZ.torch?30:22;G.hemi.intensity=.12;G.hemi.color.setRGB(.5,.3,.3);
 if(G.skyU){G.skyU.col.value.setRGB(0,0,0);G.skyU.sun.value.setRGB(0,0,0);G.skyU.fog.value.copy(G.fog.color);G.skyU.day.value=0}if(G.waterH)G.waterH.value=1;G.scene.environmentIntensity=.05}
function hzSky(su){if(!hzOn())return;su.hz.value.setRGB(.03,.004,.006);su.zn.value.setRGB(0,0,0);su.st.value=0;su.sc.value.setRGB(.045,.007,.008);su.cv.value=.42}
/* a frame, now and then, that shouldn't be there */
function hzSubliminal(dt){HZ.sub-=dt;if(HZ.sub>0)return;HZ.sub=35+Math.random()*55;const f=$('hzflash');
 const opts=['IT WAS YOU',String(S.h).toUpperCase(),'NARC IN THE ROOM','SHE LOOKED SURPRISED','01:12','DON\'T TURN AROUND','999999'];f.textContent=pick(opts);f.classList.add('on');hzSfx('tick',.8);setTimeout(()=>f.classList.remove('on'),70)}
function hzUI(dt){HZ.uiT-=dt;if(HZ.uiT>0)return;HZ.uiT=.15;
 const st=$('hzstam');if(st){st.style.opacity=HZ.stam<.98?1:0;st.firstChild.style.width=(HZ.stam*100)+'%';st.classList.toggle('low',HZ.stam<.25)}
 const w=$('when');if(w&&Math.random()<.3)w.innerHTML=pick(['Day ∞','Day 8','Day 0','D̷ay 8','Monday','2006'])+'<span class="t"> · '+pick(['03:12','01:12','late night','late night','l̴ate n̷ight'])+'</span>'}
const hzAreaName=n=>Math.random()<.35?pick(HZAREA).replace('{H}',String(S.h).toUpperCase()):n.split('').map(ch=>Math.random()<.18&&ch!==' '?pick(['█','▓','░',ch.toUpperCase()]):ch).join('');
function hzMsg(t){toast(t,'#ff4d4d')}

/* ---------- sound ---------- */
/* the music and ambience buses fall silent; this graph replaces them: a drone, a heartbeat that quickens with
   whatever is nearest, the phones (two-tone rings, panned, muffled through walls), each thing's own noise */
function hzAudioOn(){if(!AC||!AU)return;const A=AC,o={};HZ.au=o;o.bus=A.createGain();o.bus.gain.value=0;o.bus.connect(AU.master);o.bus.gain.setTargetAtTime(.9,A.currentTime,2);
 const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;lp.connect(o.bus);
 o.dr=[38,38.6,57.3].map(f=>{const s=A.createOscillator();s.type='sawtooth';s.frequency.value=f;const g=A.createGain();g.gain.value=.05;s.connect(g);g.connect(lp);s.start();return s});
 const lfo=A.createOscillator();lfo.frequency.value=.07;const lg=A.createGain();lg.gain.value=160;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();o.lfo=lfo;
 // a high whine, barely there, that rises when something's close
 const wh=A.createOscillator();wh.type='sine';wh.frequency.value=3200;const wg=A.createGain();wg.gain.value=0;wh.connect(wg);wg.connect(o.bus);wh.start();o.wh=wh;o.wg=wg;
 // a noise bed for breath and whispers
 const nb=A.createBuffer(1,A.sampleRate*2,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;o.nb=nb;
 o.ring=A.createGain();o.ring.gain.value=0;const rp=A.createStereoPanner();const rf=A.createBiquadFilter();rf.type='lowpass';rf.frequency.value=3000;o.ring.connect(rf);rf.connect(rp);rp.connect(o.bus);o.rp=rp;o.rf=rf;
 for(const f of[400,450]){const s=A.createOscillator();s.frequency.value=f;s.connect(o.ring);s.start();(o.rs=o.rs||[]).push(s)}
 // everything that happens somewhere else in the building comes through this: a long, dark, empty room
 const vb=verb(A,5,1.6,.9,{pre:.05,dark:1.1,hp:60});vb.o.connect(o.bus);o.far=vb.i;o.nextFar=6;
 // your own breathing, once you've run
 const br=A.createBufferSource(),bf=A.createBiquadFilter(),bg=A.createGain();br.buffer=nb;br.loop=true;bf.type='bandpass';bf.frequency.value=700;bf.Q.value=1.1;bg.gain.value=0;br.connect(bf);bf.connect(bg);bg.connect(o.bus);br.start();o.br=br;o.bf=bf;o.bg=bg;
 o.hbT=0;for(const e of HZ.ents)hzEntSound(e)}
/* the building, by itself, at night. It goes quiet when something is near, which is worse */
function hzFar(){const o=HZ.au,A=AC,t=A.currentTime+.02,p=panTo(A,o.far,Math.random()*1.8-.9),k=Math.random();
 if(k<.18){hit(A,p,t,.5,.3,150,.7,'lowpass');hit(A,p,t+.05,.14,.12,700,1)}// a door, floors away
 else if(k<.36)for(let i=0,n=4+Math.random()*5|0;i<n;i++)hit(A,p,t+i*.62,.3,.12,130,.9,'lowpass');// somebody walking about upstairs
 else if(k<.52){const f=70+Math.random()*50,s=A.createOscillator(),m=A.createOscillator(),mg=A.createGain(),g=A.createGain();s.frequency.setValueAtTime(f,t);s.frequency.linearRampToValueAtTime(f*.8,t+3.4);m.frequency.value=f*1.41;m.frequency.linearRampToValueAtTime(f*1.32,t+3.4);mg.gain.value=f*3.2;m.connect(mg);mg.connect(s.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+1.2);g.gain.linearRampToValueAtTime(0,t+3.5);s.connect(g);g.connect(p);for(const x of[s,m]){x.start(t);x.stop(t+3.6)}}// metal, complaining
 else if(k<.72){// a few notes of it, on three strings, from the wrong direction
  const F=[[[62,1],[64,.5,'s'],[65,.5,'s'],[68.6,2.4]],[[67,2,'s'],[63.6,2]],[[72,1.4,'s'],[68.7,2.6]],[[74,3.5]]][Math.random()*4|0];violin(A,p,t,1.15,F,{v:.09,vib:34,soft:1,seed:1+Math.random()*900|0})}
 else if(k<.84){for(const[a,m]of[[0,76],[.5,72],[1,78.6]])tone(A,p,t+a,mtof(m)*.94,1.6,{v:.03,a:.01,r:1.5})}// the station chimes, nearly
 else if(k<.94){const s=A.createBufferSource();s.buffer=o.nb;const f=filt(A,p,'bandpass',1500,7),g=gain(A,f,0);for(let i=0;i<9;i++){g.gain.linearRampToValueAtTime(.12*Math.random(),t+i*.16+.05);g.gain.linearRampToValueAtTime(.005,t+i*.16+.14);f.frequency.setTargetAtTime(900+Math.random()*2200,t+i*.16,.02)}s.connect(g);s.start(t);s.stop(t+1.6)}// your name, or not
 else for(let i=0;i<5;i++)musicbox(A,p,t+i*(.5+i*.07),[74,76,77,81,79.4][i],.03)}
function hzAudioOff(){const o=HZ.au;if(!o)return;const t=AC.currentTime;o.bus.gain.setTargetAtTime(0,t,.4);setTimeout(()=>{try{[...o.dr,o.lfo,o.wh,o.br,...(o.rs||[])].forEach(s=>s.stop());for(const e of HZ.ents)if(e.snd)e.snd.src.stop();o.bus.disconnect()}catch(err){}},1500);HZ.au=null}
function hzEntSound(e){const o=HZ.au;if(!o||e.snd)return;const A=AC,src=A.createBufferSource();src.buffer=o.nb;src.loop=true;
 const bp=A.createBiquadFilter();bp.type='bandpass';bp.frequency.value=e.kind==='usher'?420:1800;bp.Q.value=e.kind==='usher'?2:6;const g=A.createGain();g.gain.value=0;const p=A.createStereoPanner();
 src.connect(bp);bp.connect(g);g.connect(p);p.connect(o.bus);src.start();e.snd={src,bp,g,p}}
function hzAudioTick(dt){const o=HZ.au;if(!o)return;const t=AC.currentTime,near=hzNear(),k=clamp((22-near)/22,0,1);
 o.wg.gain.setTargetAtTime(k*k*.03,t,.3);o.wh.frequency.setTargetAtTime(3000+k*1400,t,.5);
 o.dr.forEach((s,i)=>s.detune.setTargetAtTime(-k*180+i*k*60,t,1.2));
 if(!HZ.dead&&(o.nextFar-=dt)<=0){o.nextFar=near<14?9:9+Math.random()*15;if(near>=14)hzFar()}
 const puff=clamp(1-(HZ.stam===undefined?1:HZ.stam),0,1),bp=.5+.5*Math.sin(HZ.t*(3.2+puff*3));o.bg.gain.setTargetAtTime(HZ.dead?0:puff*.1*bp*bp,t,.05);o.bf.frequency.setTargetAtTime(520+bp*500,t,.05);
 // heartbeat: 50 bpm alone, 150 with something on top of you
 o.hbT-=dt;if(o.hbT<=0&&!HZ.dead){o.hbT=60/(50+k*100);hzThump(.5+k*.6);setTimeout(()=>hzThump(.3+k*.4),150)}
 for(const e of HZ.ents){if(!e.snd)continue;const vis=e.state==='hunt'&&e.reg===WD.reg,dx=e.x-WD.x,dz=e.z-WD.z,d=Math.hypot(dx,dz)+Math.abs(e.y-WD.y)*3;
  const a=Math.atan2(dx,dz)-Math.atan2(-Math.sin(WD.yaw),-Math.cos(WD.yaw));e.snd.p.pan.setTargetAtTime(clamp(Math.sin(-a),-1,1),t,.1);
  const moving=e.kind==='usher'?e.lost>0:!e.seen;let gv=vis?clamp(1-d/(e.kind==='usher'?40:16),0,1):0;gv*=e.kind==='usher'?(moving?.5:.18):(moving?.35:.05);
  if(e.kind==='listener')e.snd.bp.frequency.setTargetAtTime(1200+Math.random()*1800,t,.05);// whispering: the formant never sits still
  else e.snd.bp.frequency.setTargetAtTime(300+Math.abs(Math.sin(HZ.t*5.3))*500,t,.03);// dragging feet
  e.snd.g.gain.setTargetAtTime(gv,t,.15)}
 // the nearest phone: the British double ring, panned to where it is, duller through walls
 const p=HZ.nearPh;if(p&&!HZ.dead){const cyc=HZ.t%3,on=cyc<.4||(cyc>.6&&cyc<1);const d=HZ.nearPhD,dx=p.x-WD.x,dz=p.z-WD.z,a=Math.atan2(dx,dz)-Math.atan2(-Math.sin(WD.yaw),-Math.cos(WD.yaw));
  o.rp.pan.setTargetAtTime(clamp(Math.sin(-a),-1,1),t,.1);const clear=p.reg===WD.reg&&d<30&&hzLos(WD.x,WD.z,p.x,p.z,WD.y);o.rf.frequency.setTargetAtTime(clear?3200:650,t,.2);
  o.ring.gain.setTargetAtTime(on&&p.reg===WD.reg?clamp(1-d/90,0,1)*.07:0,t,.01)}else o.ring.gain.setTargetAtTime(0,t,.05)}
function hzThump(v){const A=AC,o=HZ.au;if(!o)return;const s=A.createOscillator(),g=A.createGain(),t=A.currentTime;s.frequency.setValueAtTime(70,t);s.frequency.exponentialRampToValueAtTime(38,t+.12);g.gain.setValueAtTime(v*.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);s.connect(g);g.connect(o.bus);s.start(t);s.stop(t+.2)}
function hzSfx(k,v){if(!AC||!HZ.au)return;const A=AC,o=HZ.au,t=A.currentTime,g=A.createGain();g.connect(o.bus);
 const noise=(dur,f,q)=>{const s=A.createBufferSource();s.buffer=o.nb;const b=A.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(g);s.start(t);s.stop(t+dur);return b};
 if(k==='sting'){g.gain.setValueAtTime(v*.42,t);g.gain.exponentialRampToValueAtTime(.001,t+1.8);g.connect(o.far);for(const f of[90,93,181,371,740,784,831,1175]){const s=A.createOscillator(),q=A.createGain();q.gain.value=f>400?.28:1;s.type='sawtooth';s.frequency.setValueAtTime(f*(f>400?.8:1),t);s.frequency.exponentialRampToValueAtTime(f*(f>400?1.12:.92),t+(f>400?.35:1.5));s.connect(q);q.connect(g);s.start(t);s.stop(t+1.8)}noise(1.2,2400,1);tone(A,o.bus,t,82,.9,{v:v*.6,a:.002,r:.8,slide:30})}
 else if(k==='scream'){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.8,t+.03);g.gain.setValueAtTime(v*.8,t+.7);g.gain.linearRampToValueAtTime(.001,t+1.15);g.connect(o.far);
  // a voice pushed past what a voice does: two of them, a hair apart, breaking up, through an open mouth
  const ws=A.createWaveShaper(),cv=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cv[i]=Math.tanh(x*6)}ws.curve=cv;const m1=filt(A,g,'bandpass',1150,1.6),m2=filt(A,g,'bandpass',2700,2);ws.connect(m1);ws.connect(m2);
  const wob=A.createOscillator(),wg=A.createGain();wob.frequency.value=31;wg.gain.value=70;wob.connect(wg);wob.start(t);wob.stop(t+1.2);for(const d of[1,1.057]){const s=A.createOscillator();s.type='sawtooth';s.frequency.setValueAtTime(420*d,t);s.frequency.exponentialRampToValueAtTime(980*d,t+.13);s.frequency.setValueAtTime(980*d,t+.5);s.frequency.exponentialRampToValueAtTime(240*d,t+1.1);wg.connect(s.frequency);s.connect(ws);s.start(t);s.stop(t+1.2)}noise(1.1,1900,.6)}
 else if(k==='breath'){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.25,t+.6);g.gain.linearRampToValueAtTime(0,t+1.8);noise(1.9,900,1.5)}
 else if(k==='cloth'){g.gain.setValueAtTime(v*.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);noise(.4,2600,.8)}
 else if(k==='pickup'){g.gain.setValueAtTime(v*.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);noise(.25,600,3)}
 else if(k==='tick'){g.gain.setValueAtTime(v*.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);noise(.06,5000,2)}}

/* ---------- input: the torch ---------- */
addEventListener('keydown',e=>{if(!hzOn()||!worldLive())return;const k=e.key.toLowerCase();if(k==='t'){HZ.torch=!HZ.torch;hzSfx('tick',.6)}});

/* ============ THINGS NOBODY IS MEANT TO NOTICE ============
   Scattered through the ordinary game, rare, never explained:
   - late at night, now and then, somebody standing far off down a corridor or in the seats, gone when you get near
     or look away (more often once you've been through the night above, or chosen "Again")
   - Room 1313 on the 13th floor, after midnight: knock, and something knocks back
   - a text from nobody at 03:12, gone from your messages a minute later
   - the 2006 photographs, if you keep looking
   - the booth's phone, late, sometimes not quite a dial tone
   - names you can't have
   - the title screen, once the box has been asked for "Again" */
const HAUNT={obj:null,on:false,t:0,cool:40,seen:0};
const hauntK=()=>{const M=META.hz||{};return M.done==='again'?4:M.starts?2:1};
function hauntTick(dt,live){if(!S||S.hz||!S.inWorld||!G.ok)return;HAUNT.cool-=dt;
 if(HAUNT.on){const o=HAUNT.obj,d=Math.hypot(o.position.x-WD.x,o.position.z-WD.z);HAUNT.t+=dt;
  const fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw),c=((o.position.x-WD.x)*fx+(o.position.z-WD.z)*fz)/(d||1);
  if(c>.85)HAUNT.seen+=dt;
  // gone when you get close, when you've looked long enough, or if you look away once you've seen it
  if(d<11||HAUNT.seen>2.4||(HAUNT.seen>.4&&c<.5)||HAUNT.t>14||WD.reg!==HAUNT.reg){o.visible=false;HAUNT.on=false;HAUNT.cool=240/hauntK()+Math.random()*200;if(HAUNT.seen>.4)ach('hz_saw')}
  else{o.rotation.y=WD.yaw}return}
 if(!live||HAUNT.cool>0||(S.slot<4&&!(S.epilogue&&hauntK()>1)))return;HAUNT.cool=20;
 if(Math.random()>.035*hauntK())return;
 // somewhere ahead and far, in plain sight, on your floor
 for(let i=0;i<12;i++){const a=WD.yaw+(Math.random()-.5)*.9,d=15+Math.random()*10,x=WD.x-Math.sin(a)*d,z=WD.z-Math.cos(a)*d;
  if(blockedAt(WD.reg,x,z,WD.y,.4)||!hzLos(WD.x,WD.z,x,z,WD.y))continue;const gy=heightAt(WD.reg,x,z,WD.y);if(gy===null||Math.abs(gy-WD.y)>.3)continue;
  if(!HAUNT.obj){HAUNT.obj=cutout(hzTex('listener',Math.random()*3|0),1.15,2.8,{glow:.08,noShadow:1});G.scene.add(HAUNT.obj)}
  HAUNT.obj.position.set(x,gy,z);HAUNT.obj.visible=true;HAUNT.on=true;HAUNT.t=0;HAUNT.seen=0;HAUNT.reg=WD.reg;return}}
/* a text from nobody, late: there when it arrives, gone when you go back for it */
function hauntText(){if(!S||S.hz||!S.unl||!S.unl.phone||S.slot<4||Math.random()>.012*hauntK())return;
 const t=pick(['i can hear you through the wall','you left the light on in 1313','she was surprised. every time','turn around. no, the other way','03:12 · 03:12 · 03:12','do you still have it on you','who were you with at 01:12']);
 const m={f:'Unknown number',t,c:S.day,s:S.slot,r:0,ghost:1};S.msgs.push(m);toast('New message · Unknown number','#9a8fb0');
 setTimeout(()=>{if(S&&S.msgs){const i=S.msgs.indexOf(m);if(i>=0)S.msgs.splice(i,1)}},60000)}
/* names that are already somebody's */
function hauntName(h){const k=String(h).toLowerCase().replace(/[^a-z]/g,'');const T={nell:'That name is taken. It has been taken since 2006.',eleanor:'That name is taken. She played the violin.',moth:'That name is taken. It\'s always been taken.',pam:'That name is taken. She would like it back.',halflight:'"I\'m out. Don\'t look for me." That name is taken.',kernel:'999,999. That name is taken.'};
 if(!T[k])return false;const n=$('hIn');n.value='';n.placeholder=T[k];n.classList.add('hztaken');setTimeout(()=>n.classList.remove('hztaken'),900);if(typeof sfx==='function')sfx('error');ach('hz_name');return true}
/* the title, after "Again": somebody in every shot, never in the same place twice */
function hauntTitle(s){const M=META.hz||{};if(!G.ok)return;if(HAUNT.tobj)HAUNT.tobj.visible=false;
 if(!(M.done==='again'||(hzUnlocked()&&Math.random()<.04)))return;const mv=s.moves[0];if(!mv||!mv.at)return;
 if(!HAUNT.tobj){HAUNT.tobj=cutout(hzTex('listener',Math.random()*3|0),1.15,2.8,{glow:.1,noShadow:1});G.scene.add(HAUNT.tobj)}
 const at=mv.to?mv.to.at:mv.at,o=HAUNT.tobj;o.position.set(at[0]+(Math.random()-.5)*8,0,at[2]+(Math.random()-.5)*8);o.visible=true;o.rotation.y=Math.atan2(mv.eye[0]-at[0],mv.eye[2]-at[2])}
/* Room 1313, after midnight */
int('f13',268,-11,()=>S&&S.slot>=4&&!S.hz?'Room 1313':null,()=>{const n=(S.room.knock=(S.room.knock||0)+1);ach('hz_knock');
 run([N(n===1?'You knock. Nothing. You turn to go, and behind you, from the other side of the door, three knocks. Exactly as hard as yours.':n===2?'You knock again. This time the knocks come back before you\'ve finished. Then, very close to the wood, somebody says your handle, slowly, as if they\'re reading it off a badge.':'You raise your hand to knock and the door is already being knocked on, from inside, softly, over and over, at the height of a child.')],hub)});
