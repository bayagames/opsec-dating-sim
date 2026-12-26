/* ============ PLACES YOU ALREADY KNOW ============
   Rooms that were in the game before the city was: Proof and the flat over it, Brindle Mutual's sixteenth floor, the
   station and the Undercroft. They keep their own regions; this says what they are when you walk in off the street. */
(()=>{
const E=ECO,k=()=>S.city,PI=Math.PI,sit=h=>()=>{let q;try{q=NET.H(h)}catch(e){}if(!q||q.down)return'It does not come on.';return LAP.sit(h,{skin:'plain',by:()=>PLAY.hub()})?1:'It is not letting anybody sit there.'};
/* the stair joins the shop and the flats. Which of the two you are in decides whose rules there are */
const shop=()=>WD.y<1.6&&WD.x>-305.7&&WD.x<-289&&Math.abs(WD.z)<12.2;
const lives=()=>!!k().homes.home0&&!k().homes.home0.out;
INN.def('proof',{reg:'home',d:12,mz:4.2,door:{x:-302.6,z:11.7},sp:[-302.6,9.8,0,0],back:[-292.5,-11.4,'Out of the back, past the bins'],busy:h=>h<8?.5:h<10?1:h<14?.8:.5,
 keep:[-299,3.7,0],staff:[[-306,-12,-290,1.8]],
 gates:[{id:'flat',x0:-306,z0:5.4,x1:-306,z1:6.6,y:3.9,l:'The door of Flat 1A',s:'It is somebody else\'s front door.',n:3,free:lives}],
 folk:[[-303.6,7.2],[-300.2,8.6],[-295.4,8.7,-PI/2],[-293.2,8.2,PI],[-297.6,6.3]],
 things:[
  {x:-301.3,z:6,l:'Look in the display case',h:1.1,o:['On the counter']},
  {x:-305.4,z:8.6,l:'Read the chalkboard',h:1.6,f:()=>E.one(['Today: cinnamon buns. Tomorrow: also cinnamon buns. Sunday: a surprise (it is cinnamon buns).','"Please do not ask the sourdough for its name. It is called Brian and it is shy."','"Lost: one glove. Found: one glove. They are not the same glove."'])},
  {x:-292.7,z:3.4,l:'A coffee, from Ellie\'s machine',h:1.3,o:['Coffee and a croissant']},
  {x:-291.4,z:9.4,l:'Sit in the window with your laptop',h:.9,o:['Sit in the window']},
  {x:-302.2,z:-5.9,l:'Help with the morning bake',h:1.2,o:['Help with the morning bake'],w:nt=>!nt&&CT.h>=4&&CT.h<9},
  {x:-296.2,z:3.6,l:'Look at the tablet by the till',h:1.2,f:()=>'Orders, on orders.proof.dyn.qtr. It still says "admin" where the name should be.',w:nt=>!nt},
  {x:-306,z:6,l:()=>lives()?'Up to your flat':'The stairs',h:1.2,r:1.5,f:()=>lives()?'It is up the stairs, behind the green door.':'Three flats, three doors. None of them is yours.',w:()=>!lives()}],
 night:{till:[-300.4,4.4,0,1.15],pc:[[-296.2,3.6,0,1.15]],crumb:[-305.3,3.2,0,.4],look:[-298.6,3.2,0,.9]},
 tick(){if(!shop()&&WD.x<-306.2&&WD.reg==='home'&&lives()&&!INN.night)INN.swap('home0')}});
INN.def('home0',{reg:'home',d:12,home:1,mz:4.2,door:{x:-308,z:11.7},sp:[-296.5,7.6,-PI/2,3.9],folk:[],
 gates:[{id:'shop',x0:-306,z0:5.4,x1:-306,z1:6.6,l:'The door into the bakery',s:'Ellie locks it at six and hides the key in the flour, which everybody knows, and nobody wants to put their hand in the flour.',n:2,free:()=>CT.open(TOWN.P.proof)}],
 things:[
  {x:-291.6,z:10.6,y:3.9,l:'Sit down at your desk',h:1.1,o:['Computers here'],r:2},
  {x:-297.8,z:-6.6,y:3.9,l:'Your bed',h:.8,o:['Bed']},
  {x:-295.5,z:2.6,y:3.9,l:'Open the fridge',h:1.1,o:['Kitchen']},
  {x:-291.4,z:1.5,y:3.9,l:'Put the kettle on',h:1.1,f:()=>{const K=k();K.cal=Math.min(100,(K.cal||0)+14);sfx('kettle');return E.one(['You make a tea and forget about it. It is still a tea.','A tea. Two biscuits. The second biscuit was not planned.'])}},
  {x:-299.9,z:2.2,y:3.9,l:'The mirror, and the hook behind the door',h:1.4,o:['Wardrobe']},
  {x:-298.2,z:-2.6,y:3.9,l:'The homelab',h:1.1,o:['Computers here']},
  {x:-296.5,z:11.2,y:3.9,l:'Look down at Linden Street',h:1.5,f:()=>COP.w?'Blue light on the ceiling. It goes past. It goes past again.':E.one(['Somebody is parking a van in four goes.','Two people are having a conversation about a goose.','The street, minding its own business.'])},
  {x:-301.8,z:10.3,y:3.9,l:'Turn on the telly',h:1.1,f:()=>'On the news: "'+E.one(STREET.NEWS).replace(/"/g,"'")+'"'},
  {x:-308,z:10.4,l:'Look at the post',h:1.2,f:()=>k().parcels.some(p=>p.at==='home'&&p.home==='home0')?'There is a parcel on the mat upstairs with your name on it.':E.one(['A pizza leaflet, a kebab leaflet, and a leaflet about leaflets.','A letter for somebody who moved out in 1994.'])}],
 tick(){if(shop()&&CT.open(TOWN.P.proof)&&!INN.night)INN.swap('proof')},
 back:[-292.5,-11.4,'Out of the back, past the bins']});
/* ---------- Brindle Mutual ---------- */
INN.def('brindle',{reg:'office',d:24,mz:3.6,badge:'brindle',door:{x:497.7,z:12,l:'Down in the lift, and out'},sp:[498.6,12,-PI/2,0],busy:h=>h<9?.3:h>17?.2:.9,
 keep:[507,11.3,PI/2],staff:[[511.5,-4,540,24]],
 folk:[[502.6,1.7,PI],[519.5,17.4,PI],[524.6,12.4],[515.4,7.6,0],[522.2,3.4],[513.6,20.4]],
 gates:[],
 guards:[{path:[[513,10.5],[528,10.5],[528,19.5],[514,19.5]],v:7,role:'temp',walk:.9,range:9,when:nt=>!nt||CT.h>20||CT.h<6}],
 things:[
  {x:505.4,z:14.4,l:'Sit down with a magazine about pensions',h:.8,o:['Sit in reception']},
  {x:526.6,z:21,l:'Your old desk',h:1.05,f:()=>E.one(['Somebody called Callum sits here now. He has kept your stapler. He has put his name on it.','There is a ring on the desk where your mug used to live.'])},
  {x:516.8,z:7.2,l:'Sit down at the claims computer',h:1.05,col:'#ffd166',f:sit('claims'),w:nt=>!nt},
  {x:536.2,z:1.2,l:'Sit down at the payroll machine',h:1.05,col:'#ffd166',f:sit('staff'),w:nt=>!nt},
  {x:505.6,z:18.7,l:'Look in the tray of the Accounts printer',h:1.1,f:()=>{STREET.jot('Brindle Wi-Fi password: BRINDLE-1961. The claims computer is 10.110.40.10, "staff" is .11','Left in the printer at Brindle Mutual');return'A memo about not leaving memos in the printer. It has the Wi-Fi password at the bottom.'}},
  {x:497.6,z:1.6,l:'Make a tea',h:1.1,f:()=>{k().cal=Math.min(100,(k().cal||0)+10);return'It is a very particular kind of bad, and you have missed it.'}},
  {x:508,z:-3.25,l:'Look out of the window',h:1.5,f:()=>'Sixteen floors up. From here the whole city looks like something you could unplug.'},
  {x:533,z:3.4,l:()=>E.inv('crumb')?'Leave a crumb behind Linda\'s plant':null,h:.5,f:()=>{const c=E.plant('brindle',TOWN.P.brindle.dx,TOWN.P.brindle.dz);return c?`${c.id}.dyn.qtr. It looks like something that waters a plant.`:'You do not have one.'}}],
 night:{till:[506.8,12.6,0,1.1],pc:[[516.8,7.2,0,1.05],[536.2,1.2,0,1.05]],crumb:[533,3.4,0,.5],look:[519,18,0,.9]}});
/* ---------- the station ---------- */
INN.def('station',{reg:'station',d:48,mz:2.4,door:{x:736,z:46.8},sp:[736,44.4,0,0],busy:h=>h<5?.12:h<10?1:h<16?.6:h<20?1:.4,
 keep:[764.2,26.6,-PI/2],folk:[[724,31],[745.5,36.4],[731,27.4,0],[738.6,27,0],[741.4,28.4,0],[752,41],[718.6,38.2],[727,42.6],[748.2,24.6],[757,33],[727,9],[744,13],[731.5,2.6,PI/2]],
 things:[
  {x:736,z:23.4,l:'Read the departures board',h:2.2,r:3.2,f:()=>{const b=RAIL.board(ATLAS.home,CT.t,3);if(b.length)return b.map(d=>`${CT.hm(d.t)} ${d.to.n}, platform ${d.p}.`).join(' ')+' '+E.one(['On time, which nobody believes.','Everything is on time except the clock.']);return E.one(['The 17:04 to the coast: on time, which nobody believes.','"Platform 2 is closed because of a goose." It has been the same goose since Tuesday.','Everything is on time except the clock.'])}},
  {x:764.8,z:26,l:'Pasty Palace',h:1.2,o:['Kiosk pasty']},
  {x:764.8,z:35.2,l:'Platform Coffee',h:1.2,f:()=>{if(!E.pay(2,'10000014','Platform Coffee'))return'You have not got two pounds.';k().cal=Math.min(100,(k().cal||0)+12);return'£2. It tastes of trains, in a good way.'}},
  {x:701.5,z:35.7,l:'Buy a ticket',h:1.3,f:()=>{TKT.open(ATLAS.home);return 1}},
  {x:708,z:43.6,l:'Play the station piano',h:1.1,f:()=>{sfx('beacon');k().cal=Math.min(100,(k().cal||0)+8);return E.one(['You play the four chords you know. A commuter stops, smiles, and misses a train.','Somebody has written C on the C. It is a D.'])}},
  {x:712,z:44.2,l:'The lockers',h:1.2,o:['Lockers'],e:'Forty lockers, all of them shut. One of them is humming. None of them is yours.',r:2.4},
  {x:727.6,z:36,l:'Sleep on a bench',h:.7,o:['Sleep on a bench']},
  {x:744.6,z:36,l:'Sit under the big clock with your laptop',h:.7,o:['Sit under the big clock']},
  {x:770,z:44,l:'Paper & Co',h:1.2,f:()=>`The front page of the Quarter Post: "${E.one(STREET.NEWS).replace(/"/g,"'")}"`}],
 back:[734,4.4,'Up to the platforms']});
/* ---------- the Undercroft ---------- */
INN.def('under',{reg:'under',d:24,door:{x:1001.6,z:12.6,l:'Up the stairs'},sp:[1001.6,10.4,0,0],busy:()=>.7,
 keep:[1003.6,-1.4,PI/2],folk:[[1009,4.4],[1012.6,-4.4,PI/2],[1014.8,5.4,-PI/2],[1018.4,3.2],[1010.6,-8.4]],
 things:[
  {x:1010.6,z:1.2,l:'Sit at the long table with your laptop',h:.9,o:['Sit at the long table']},
  {x:1020.2,z:-7.6,l:'The Mothbox',h:1.3,f:()=>'Warm, and humming. On the little screen: '+E.one(['TELL THE MOTH','A MOTH IS LISTENING, POLITELY','NOTHING TODAY. TRY A LAMP'])+'.'},
  {x:1011,z:-10.6,l:'Look at the photographs',h:1.5,f:()=>'Fifteen summers of the same party, and everybody in them getting better coats.'},
  {x:1004.5,z:10.9,l:'The payphone',h:1.4,f:()=>'A dialling tone. In this day and age.'},
  {x:1016.4,z:-10.2,l:'Practise on the locks on the pegboard',h:1.3,o:['Practise on the pegboard']},
  {x:1006.2,z:-6.4,l:'What Nyx has got on the wall',h:1.4,o:['From the wall'],r:2.3},
  {x:1024.5,z:0,l:'Stand on the little stage',h:.8,f:()=>'Eight inches high. From up here you could tell everybody something true. You step down again.'}],
 back:[1026.8,8.8,'Out through the coal hole']});
})();
