/* ============ ONE LIFE: before the con, the con, and everything after it ============
   A new game is one life. Friday is the story's prologue; on Saturday morning you wake up in the open world, two days
   before CTRL+ALT+CON; from Monday you can go to it, by the 16:12 from Central Station or on foot. The week itself is
   the story (03b_flow.js and the 04 files). When it ends you go home, and the life goes on with whatever you did.

   You can turn up late: after the 16:12 on Monday, or on Tuesday, Wednesday or Thursday, until registration shuts for
   good. What you missed finds you by phone. You can also never go, and the week happens without you.

   In the life's save (S.city): con = 'soon' (not been yet), 'on' (you are there: the story has its own save, and its
   S.link is this life's lid), 'shut' (you missed it and it isn't over), 'missed', 'done', or nothing at all for a life
   that starts after the con. week = the story as it stood on Friday night. See docs/PLANET.md and docs/STORY_BIBLE.md. */
const WEEK=(()=>{
const E=ECO,k=()=>S&&S.city,MON=7,{min,max,round,ceil}=Math;
/* day 1 is Monday 29 June, day 8 the Monday after */
const at=(d,h,m)=>(MON+d-1)*1440+h*60+(m||0);
const con=()=>{const K=k();return K?K.con||'done':null};
/* while it is still to come, or still going on, its people are busy with it */
const ahead=()=>{const K=k();return!!K&&!K.night&&(K.con==='soon'||K.con==='on'||K.con==='shut')};
/* and somebody you've never been in a saga with isn't about at all: whoever is minding their counter is */
const away=id=>ahead()&&id!=='ellie'||!SAGA.knows(id);
const OPEN=[0,at(1,5),at(2,9),at(3,9),at(4,9)],SHUT=[0,at(1,20,30),at(2,14),at(3,14),at(4,14)],T1=at(1,16,12);
/* the day you could walk in on right now: 1 to 4, or 0 */
function now(){if(con()!=='soon')return 0;for(let d=1;d<5;d++)if(CT.t>=OPEN[d]&&CT.t<SHUT[d])return d;return 0}
const next=()=>CT.t<T1?T1:ceil((CT.t+3)/10)*10+2;
const DAYW=['','Monday','Tuesday','Wednesday','Thursday'];

/* ---------- Saturday morning ---------- */
/* the prologue has just ended: the same person, a day later, in the open world */
function begin(){META.pro=1;saveMeta();const s0=JSON.parse(JSON.stringify(Object.assign({},S,{snap:null}))),o=s0.life||{};delete s0.life;delete s0.inWorld;LS.set(slotKey('auto'),'');start(s0.h,o,s0)}
function start(h,o,s0){const n=META.name&&!/^File \d$/.test(META.name)?META.name:h;
 PLAY.start({name:o.name||n,user:h,pw:o.pw||'moth',cash:s0.money,set:K=>{K.con='soon';K.lid='L'+Date.now().toString(36);K.d0=5;K.h=h;K.week=s0;K.t=5*1440+600;
  // you know one person in this city who isn't your manager
  K.love={p:{ellie:{a:10,st:1,seen:{again:1},acts:{},gift:0,last:0,dates:0,fav:0,ti:0,met:5}},alb:[],n:{}};
  for(const id in EV)K.q.push({at:EV[id][0],k:'week',id});K.q.sort((a,b)=>a.at-b.at)},then:()=>setTimeout(()=>play('w_sat'),900)})}
/* starting on the Saturday: Friday as it goes when nothing unusual happens */
function friday(h){const s=S;S=fresh(h);S.wakeAt='flat';for(const b of DAYS[0]){S.done[b]=1;for(const x of scenes(b))for(const m of(SC[x]||'').matchAll(/^\[(unlock|meet|sum) ([^\]]+)\]/gm)){if(m[1]==='unlock')S.unl[m[2]]=1;else if(m[1]==='sum')addSum(m[2].replace(/\{h\}/g,h));else{S.met[m[2]]=1;S.f['met_'+m[2]]=1}}}
 S.met.ellie=S.f.met_ellie=1;S.f.replied_pam=1;S.exp=S.foot;const o=S;S=s;return o}
const scenes=b=>{const B=BEATS[b];return!B?[]:B.steps?B.steps.map(x=>x.sc):[B.sc]};

/* ---------- what happens while you're somewhere else ---------- */
/* id: [when, what]. Nothing here waits for you, except a ringing phone, and that not for long */
const LEDGER=(h,st,b)=>E.q(['ledger','/srv/ledger/news.db'],'INSERT INTO stories(sect, head, stand, body, author, at) VALUES (?, ?, ?, ?, ?, ?)','City',h,st,b,'Saoirse Quinn','today');
const MOTH='tellthemoth.net';
const EV={
 sun1:[at(0,8,10),()=>E.text('Ellie','pam\'s in. six o\'clock on the dot, on a SUNDAY. she asked if your light was on. i said you sleep like a brick in a sock')],
 sun2:[at(0,19,30),()=>E.text('packet_pam','Bring a jumper, love. They keep that hotel like a fridge.')],
 mon1:[at(1,7,35),()=>E.text('Ellie','CON DAY. come down before you go, i drew a lanyard on a paper bag. also pam didn\'t come in?? first time ever. i kept her table')],
 mon2:[at(1,15,10),()=>E.note('The 16:12 to the con leaves in an hour, from Central Station','var(--butter)')],
 mon3:[at(1,18,25),()=>E.text('Brindle & Co','The convention has rung to ask whether our delegate is coming. Are you our delegate? L.')],
 mon4:[at(1,21,52),()=>E.text('packet_pam','I\'ve got us the corner table. There\'s a pot for two. No hurry.')],
 mon5:[at(1,22,31),()=>E.text('packet_pam','I\'ve left something for you behind the bar. Keep your phone on tonight, will you.')],
 call:[at(2,1,5),()=>ring('w_call',at(2,6),()=>{E.text('packet_pam','(Voicemail, six minutes, mostly wind.) "It\'s only me. I\'m the Moth, love, I expect you\'d worked that out. There\'s a black badge behind the hotel bar, in an envelope with your silly name on it. Any four of them make a key. Don\'t give it to anybody. Somebody\'s at the door, I\'d better go."');flag('pam_said_seven','pam_call')})],
 tue1:[at(2,7,20),()=>E.text('Ellie','no pam again. six o\'clock, every day, for three years. two people asked if they could sit there and i said it was reserved, like a restaurant')],
 tue2:[at(2,9,5),()=>{E.text('Ellie','it\'s on the news. it\'s her. they said "a woman, 54, attending a technology event". like that\'s all she was');LEDGER('Woman dies at hotel hosting hacker convention','Police are not treating the death at the Halcyon as suspicious.','A woman of 54 was found in the garden of the Halcyon Hotel at five this morning by a member of staff.\nShe had been attending CTRL+ALT+CON, which has been held at or under the hotel for twenty years. She was at the first one.\nThe convention says it will continue, "because she would have been furious if it didn\'t".')}],
 hart:[at(2,9,32),()=>ring('w_hart',at(2,20),()=>E.text('DS Hart','DS Hart, Quarter Constabulary. I\'ve rung you four times. Pamela Teague\'s last call was to your number. I would like to know what she said. Registration at the convention is open from nine until two, and so am I.'))],
 tape:[at(3,0),()=>ring('w_tape',at(3,8),()=>{E.text(MOTH,'(Voicemail, 00:00.) "If you\'re hearing this, it\'s midnight on Tuesday and I didn\'t come. Which means I can\'t. So I didn\'t fall, love. Any four make a key. The key opens the box. The box is where we started."');flag('path_alone')})],
 wed0:[at(3,7,50),()=>E.text('Ellie','i\'m getting the first train to the hotel. she gave me something for you and i\'m not putting it in the POST. mr demir\'s nephew is on the till. he is fifteen. everything will be free by lunch')],
 part1:[at(3,12),()=>ring('w_part1',at(3,12,30),()=>E.text(MOTH,'PART ONE OF FIVE. "In July two thousand and six, forty of us met in a basement under the Halcyon Hotel. There was a girl there. Nineteen. She played the violin." tellthemoth.net'))],
 env:[at(3,21,10),()=>E.text('Ellie','i\'m back. i put it under your door. it\'s from pam. i haven\'t opened it. i held it up to the light a bit')],
 thu0:[at(4,9),()=>E.note('Registration for the con shuts for good at two today','var(--butter)')],
 part2:[at(4,12),()=>E.text(MOTH,'PART TWO OF FIVE. "Her name was Nell. Her handle was lacewing. I found out something about her, and I gave it to V.H., and at one in the morning he put it on the projector."')],
 shut:[at(4,14),()=>{const K=k();/* somebody who has never been gets one more chance: a phone call, wherever they are */if(!(META.ways||{}).con&&!K.f.grace){K.f.grace=1;ring('w_last',at(4,22),()=>shutIt());return}shutIt()}],
 part3:[at(5,12),()=>E.text(MOTH,'PART THREE OF FIVE. "There were two of us on that roof when she went over. I was one. The other one has never told a soul. I\'m giving them until Sunday."'),1],
 part4:[at(6,12),()=>E.text(MOTH,'PART FOUR OF FIVE. "I recorded every one of you. On Sunday at four, with our names, I\'m going to let them all go. Unless four of the seven decide otherwise."'),1],
 gone:[at(7,15,51),()=>E.note('tellthemoth.net has stopped answering','var(--coral)'),1],
 sun3:[at(7,16,30),()=>{E.text('Ellie','it\'s gone four. i had the radio on and mr demir had the telly on and there was nothing. she said sunday. she always turns up when she says');LEDGER('Countdown ends in silence','Nobody knows who took tellthemoth.net down, nine minutes before the end.','At nine minutes to four on Sunday the website that had promised to name five people stopped answering.\nCTRL+ALT+CON\'s deputy chair, Owen Pryce, called the week "a cruel hoax on a sick woman\'s friends". There was a standing ovation. He is expected to be the next chair.\nPolice say the death of Pamela Teague, 54, was misadventure.\nThe Ledger would still like to hear from anyone who was at the first one.')},1],
 over:[at(8,8),()=>{const K=k();K.con='missed';ach('s_missed');WORK.welcome('missed');E.text('DS Hart','The coroner has it down as misadventure. I\'ve got a drawer for the ones I don\'t believe. Thank you for the six minutes. Hart');ring('w_missed',at(9,0),()=>{})},1]};
E.ON.week=e=>{const v=EV[e.id];if(!v)return;const c=con();if(v[2]?c!=='shut':c!=='soon')return;v[1]()};
const shutIt=q=>{k().con='shut';if(!q)E.note('Registration has shut. The rest of the con will happen without you','var(--dim)')};
const flag=(...L)=>{for(const x of L)S.f[x]=1};

/* ---------- the phone rings ---------- */
/* someone rings until a certain time. If you never pick up, they leave a message */
let rang=0;const lost={};
function ring(sc,until,miss){const K=k();K.ring={sc,until};lost[sc]=miss;rang=-99;if(PLAY.skipping){PLAY.halt();setTimeout(()=>answer(1),950)}}
const MISS={w_call:()=>EV.call,w_hart:()=>EV.hart,w_tape:()=>EV.tape,w_part1:()=>EV.part1};
function answer(woken){const K=k();if(!K||!K.ring||busy)return;if(!woken&&!(WD.active&&!VEH.me&&!WG.on&&!DESK.on&&!COP.w&&!LOVE.with&&$('world').classList.contains('on')&&!$('ov').classList.contains('on')))return;
 const sc=K.ring.sc;if(sc==='w_last')return lastCall();K.ring=null;if(sc==='w_call')K.callHome=PLAY.inHome()&&PLAY.inn==='home0'?1:0;$('fade').classList.remove('on');play(sc)}
function play(sc,then){WD.active=false;WD.vx=WD.vz=0;$('prompt').style.display='none';run([{hide:1},...scr(sc)],()=>{if(sc==='w_part1')flag('part1_heard');PLAY.save();if(then)then();else PLAY.hub()})}
/* the last call: from anywhere on the planet, straight to the con */
function lastCall(){if(typeof RAIL!=='undefined'&&RAIL.ride||typeof FLY!=='undefined'&&FLY.ride||typeof SEA!=='undefined'&&(SEA.ride||HELM.me))return;const K=k();K.ring=null;WD.active=false;WD.vx=WD.vz=0;$('prompt').style.display='none';$('fade').classList.remove('on');
 run([{hide:1},...scr('w_last'),{choice:[{t:'Go, now',hint:'What is left of a week at the con. Your life here waits until you are back',then:()=>[()=>{pend=1}]},{t:'Let it go',hint:'It will happen without you',then:()=>[()=>{pend=2}]}]}],()=>{const p=pend;pend=null;if(p===1)return go(4,'last');shutIt(1);E.text('Ellie','ok. ok! i\'ll tell you all about it');PLAY.save();PLAY.hub()})}
let tT=0;
function tick(dt){const K=k();if(!K||(tT-=dt||.016)>0)return;tT=.5;look();if(K.night)return;if(!K.ring)return;
 if(CT.t>K.ring.until){const sc=K.ring.sc;K.ring=null;const m=lost[sc]||(sc==='w_missed'?null:null);if(m)m();else voicemail(sc);return}
 answer();if(K.ring&&CT.t-rang>9){rang=CT.t;if(K.ring.sc!=='w_missed'){E.note('Your phone is ringing','var(--butter)');if(typeof sfx==='function')sfx('notify')}}}
/* after a reload the message is all that is left of a call */
function voicemail(sc){const m={w_call:'call',w_hart:'hart',w_tape:'tape',w_part1:'part1',w_last:'shut'}[sc];if(!m)return;const t=CT.t;EV[m][1]();const K=k(),r=lost[sc];K.ring=null;if(r)r();CT.t=t}
CTY.TK.push(tick);tick.in=1;// a phone rings indoors too

/* ---------- what to do next, while the con is coming ---------- */
function goal(){const K=k();if(con()!=='soon'||K.night)return null;const a=WORK.arcNow();if(a&&(a.id==='login'||a.id==='mail')&&!K.f.noarc&&CT.t<at(1,8))return null;
 const d=now(),t=CT.t,way=()=>DOOR&&WD.reg==='city'&&Math.hypot(WD.x-DOOR.x,WD.z-DOOR.z)<Math.hypot(WD.x-TOWN.P.station.dx,WD.z-TOWN.P.station.dz)?{x:DOOR.x,z:DOOR.z}:{pl:'station'};
 if(K.f.grace)return{t:'Ellie is ringing from the con',s:'Stand still for a minute and answer it. They have not quite shut.'};
 if(t<OPEN[1])return{t:'The con starts on Monday',s:t<at(0,12)?'The 16:12 from Central Station. The weekend is yours.':'The 16:12 from Central Station. Today is yours.'};
 if(d===1)return t<T1?{t:'Catch the 16:12 to the con',s:'Central Station, Platform 4. Or pack at home and do it properly.',pl:'station'}:{t:'Get to the con',s:'There is a train every ten minutes. Registration shuts at half past eight.',...way()};
 if(d)return{t:'Go to the con',s:`Registration shuts at two${d===4?', for good':''}. A train from Central Station, or walk.`,...way()};
 return{t:'You can still get to the con',s:t<OPEN[2]&&t>=SHUT[1]?'Registration has shut for the night. It opens at nine.':'Registration is open from nine until two.'}}

/* ---------- the ways in ---------- */
const DOOR=(()=>{const b=TOWN.blocks.find(b=>b.k==='con'&&b.c===5);return b?{x:(b.x0+b.x1)/2,z:b.z1-14.2}:null})();
const line=()=>{const d=now(),t=CT.t;if(con()==='done')return'Nothing on until the caravan show. There is still a moth on the glass, at about the height of somebody\'s shoulders.';if(con()==='missed')return'They have taken the banner down. You can see where it was.';if(con()==='shut')return'"Sorry, love. The badge printer has gone home." He does look sorry.';
 return t<OPEN[1]?'Four people are hanging a banner three storeys high and all four of them have opinions about it. The doors open on Monday.':d?'':'Registration has shut for the day. It opens again at nine.'};
function doorTry(how){const d=now();if(!d){STREET.bark(null,line());return}if(d===1&&CT.t<at(1,12)&&how==='walk'){STREET.bark(null,'There is a queue, and it is a queue of people who came last night to be first in it. Registration opens in the afternoon.');return}ask(d,how)}
/* one question before the story starts, because it is a week long */
function ask(d,how){WD.active=false;WD.vx=WD.vz=0;$('prompt').style.display='none';const late=d>1||CT.t>=T1;
 run([{hide:1},{t:how==='walk'?(late?'The convention centre, all glass. Lanyards going in, lanyards coming out for a cigarette.':'The convention centre. You are early, and so is everybody else.'):d===1&&!late?'Platform 4. The 16:12, two coaches, and a great many people in black T-shirts pretending not to look at each other\'s stickers.':`Platform 4. The ${CT.hm(next())} to the Conference Quarter.`},
  {choice:[{t:how==='walk'?'Go in':'Get on',hint:'A week at the con. Your life here waits until you are back',then:()=>[()=>{pend=[d,how]}]},{t:'Not yet',hint:d<4||CT.t<SHUT[4]-60?'':'It is nearly your last chance',then:()=>[]}]}],()=>{const p=pend;pend=null;if(p)go(p[0],p[1]);else PLAY.hub()})}
let pend=null,busy=0;
const near=(p,r)=>p&&WD.reg==='city'&&Math.hypot(WD.x-p.x,WD.z-p.z)<r;
WORLD.CANDS.push(L=>{const c=con();if(!k()||k().night)return;
 if(DOOR&&near(DOOR,5))L.push({x:DOOR.x,z:DOOR.z,y:WD.y,h:1.35,r:3.4,label:now()?'Go into the con':c==='done'||c==='missed'?'The exhibition centre':'The con',act:()=>doorTry('walk'),col:'#ff5d73'});
 if(now()&&!(typeof RAIL!=='undefined'&&RAIL.ride)&&!(typeof SEA!=='undefined'&&(SEA.ride||HELM.me))){const p=TOWN.P.station,s={x:p.dx+3.4,z:p.dz};if(near(s,5))L.push({x:s.x,z:s.z,y:WD.y,h:1.35,r:2.6,label:`The ${CT.hm(next())} to the con`,act:()=>ask(now(),'train'),col:'#ff5d73'})}});
/* on Central Station's own counter, and in your own flat on the Monday morning */
const row=()=>{const d=now();return d?{h:'Platform 4',rows:[{t:`The ${CT.hm(next())} to the con`,d:d===1?'Your ticket is paid for. It is the only thing about this that is':'Your ticket still works. You checked',lab:'Go',big:1,f:()=>{STREET.closeSheet(1);ask(d,'train');return 1}}]}:null};
const homeRow=()=>{if(now()!==1||CT.t>=at(1,15,30))return null;return{h:'Monday',rows:[{t:'Pack for the con',d:'The 16:12 from Central Station, and a week away',lab:'Pack',big:1,f:()=>{STREET.closeSheet(1);morning();return 1}}]}};
function morning(){WD.active=false;$('prompt').style.display='none';run([{hide:1},...scr('w_mon'),{choice:[{t:'Pack',hint:'A week at the con. Your life here waits until you are back',then:()=>[()=>{pend=1}]},{t:'Not yet',hint:'The train goes at 16:12, and there are later ones',then:()=>[]}]}],()=>{const p=pend;pend=null;if(p)go(1,'home');else PLAY.hub()})}
/* waking up at home on the Monday */
const woke=()=>{const K=k();if(!K||now()!==1||CT.t>=at(1,15,30)||K.f.wkmon||!PLAY.inHome()||PLAY.inn!=='home0')return false;K.f.wkmon=1;morning();return true};

/* ---------- into the story ---------- */
const KNOW=['hart_rang','pam_said_seven','pam_call','confessed','lied_pam','refused_pam','told_hart','path_police','path_alone'];
function go(d,how){const K=k();if(busy||!K||con()!=='soon')return;busy=1;
 const c=S,cash=min(S.money,250),st=K.week?JSON.parse(JSON.stringify(K.week)):friday(K.h||K.user),t0=CT.t,hm=CT.hm();
 SAGA.entered('con',how==='last'?'last':d>1?'late':how==='home'?'home':how==='walk'?'walk':t0<T1+1?'train':'late');
 K.con='on';K.con0=t0;K.took=cash;K.ring=null;S.money=round((S.money-cash)*100)/100;PLAY.save(1);
 const f=$('fade');f.classList.add('on');WD.active=false;if(typeof sfx==='function')sfx('whoosh');
 setTimeout(()=>{try{PLAY.leave();S=st;S.link=K.lid;S.money=round(cash);S.skill=max(S.skill,c.skill||0);for(const x of KNOW)if(c.f[x])S.f[x]=1;beatBusy=false;S.inWorld=1;delete S.pos;WD.area=null;set(d,how,hm,K)}finally{busy=0;setTimeout(()=>f.classList.remove('on'),300)}},480)}
/* the days you weren't there for, marked as gone by, with what everybody else learned in them */
function gone(d,slot){for(let i=1;i<=d;i++)DAYS[i].forEach((b,j)=>{if(typeof b==='function'||!b||i===d&&j>=slot)return;S.done[b]=1});S.day=d;S.ch=min(d,4);S.slot=slot;S.oc=0;S.hang={};S.exp=S.foot;S.money+=20;evMissCheck()}
function set(d,how,hm,K){show('world');
 if(d===1&&how==='home'){S.wakeAt='flat';teleportArea('flat');newDay(1);return}
 const open=(area,steps)=>{teleportArea(area);run([{chapter:d},...steps],()=>{snapDay();save();hub()})};
 if(d===1&&how==='train'&&CT.t<T1+1){gone(1,1);S.unl.exp=1;S.wakeAt='room1337';return open('station',[{hide:1}])}
 for(const u of['exp','map','notes','money','phone'])S.unl[u]=1;
 S.f.late_how=how;S.wakeAt='room1337';
 if(d===1){gone(1,3);return open('foyer',scr('l_mon'))}
 S.f.late=d;S.lateAt=hm;S.alibi=K.callHome?'ellie':null;S.unl.clues=S.unl.hang=1;S.f.pam_said_seven=1;
 gone(d,d===2?1:d===3?0:CT.h<12?0:1);if(how==='last')S.lateAt='14:40';
 if(d>2){S.calls[1]=1;S.unl.keys=1;knowKey('pam');for(const x of['ididnt','onefor'])if(!S.clues.includes(x))S.clues.push(x);if(!S.f.path_police)S.f.path_alone=1}
 if(d>3)S.clues.push('part1');
 open('foyer',[...scr('l_in'),()=>{teleportArea('room1337')}])}

/* ---------- home again ---------- */
/* can this ending go home to the life it left from? */
function canHome(e){if(!S||!S.link||S.replay||!SAGA.BY.con.ends[e].go)return false;const s=PLAY.saved();return!!(s&&s.city&&!s.over&&s.city.lid===S.link&&s.city.con==='on')}
/* the ending is written into the life straight away, so that going home can wait until another evening */
function ended(e){if(!canHome(e)){if(S&&S.link&&!S.replay)SAGA.stopRun('con',e);return false}const s=PLAY.saved(),W=TIES.weeks()[0];s.city.ended={m:S.money||0,at:W?W.at:0};PLAY.write(s);return true}
function home(){$('card').classList.remove('on');const s=PLAY.saved(),K=s.city,st={money:(K.ended||{}).m},w=TIES.weeks().find(q=>K.ended&&q.at===K.ended.at)||TIES.weeks()[0],t0=K.con0||K.t,t1=at(8,9,5);
 K.con='done';delete K.ended;delete K.week;delete K.ring;K.q=K.q.filter(e=>e.k!=='week');K.pos=null;s.money=round((s.money+max(0,min(st.money||0,400)))*100)/100;
 PLAY.resume(s,{built:()=>{// a week goes by without you: the rent, the prices, the news
   for(let t=t0;t<t1;t+=90){CT.t=t;E.clock()}CT.t=t1;E.clock();S.f.back_job=1;const C=S.city;C.t=t1;C.hp=100;C.cal=max(C.cal,60);
   if(w)try{TIES.carry(C,w)}catch(e){console.error('carry',e)}WORK.welcome('after')},then:()=>{SAGA.keep();setTimeout(()=>play('w_back',()=>{PLAY.hub();PLAY.ckpt('up');SAGA.keep()}),500)}})}
/* "Carry on" for a life whose week is still being played: back to the con if that save is still there */
function carryOn(s){const K=s.city;if(s.over)return PLAY.resume(s);if(K.con==='on'&&K.ended){titleCamOn(false);return home()}if(K.con==='on'){const a=readSlot('auto');if(a&&a.link===K.lid&&!a.ending)return void(titleCamOn(false),resumeGame(a));K.con='soon';s.money+=K.took||0/* that week is gone: you're back where you left from */}PLAY.resume(s)}
const inWeek=s=>{const a=s&&s.city&&s.city.con==='on'?readSlot('auto'):null;return a&&a.link===s.city.lid&&!a.ending?a:null};

/* ---------- the front of the con centre while it's on: a banner three storeys high, flags, barriers, notices ---------- */
/* the lettering is painted with the rest of the city's signs; the things themselves are made once it's standing */
let UP=null,PIC=null;
COUNTRY.EXTRA.push(['Hanging the banner',()=>{const B=CB;
 const art=(k,w,h,f)=>B.art('con:'+k,w,h,f),text=(x,t,X,Y,s,c,f)=>{x.fillStyle=c;x.font=(f||'800 {}px Anybody').replace('{}',s);x.textAlign='center';x.textBaseline='middle';x.fillText(t,X,Y)};
 const moth=(x,X,Y,s,c)=>{x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=c;for(const k of[1,-1]){x.save();x.scale(k,1);x.beginPath();x.moveTo(2,-8);x.quadraticCurveTo(26,-34,44,-22);x.quadraticCurveTo(46,0,26,8);x.quadraticCurveTo(34,24,20,30);x.quadraticCurveTo(8,24,2,8);x.fill();x.restore()}x.beginPath();x.ellipse(0,2,4,15,0,0,7);x.fill();x.restore()};
 const big=art('big',210,460,(x,W,H)=>{x.fillStyle='#2b1a5e';x.fillRect(0,0,W,H);x.fillStyle='#ff5d73';x.beginPath();x.moveTo(0,H*.62);x.lineTo(W,H*.5);x.lineTo(W,H);x.lineTo(0,H);x.fill();moth(x,W/2,H*.2,1.7,'#ffd166');x.save();x.translate(W/2,H*.56);['CTRL+','ALT+','CON'].forEach((t,i)=>text(x,t,0,(i-1)*62,i===2?74:56,'#fff8ec'));x.restore();text(x,'20 years',W/2,H*.84,34,'#2b1a5e');text(x,'29 June to 5 July',W/2,H*.925,18,'#2b1a5e','700 {}px "Atkinson Hyperlegible Next",sans-serif')});
 const flags=['#ff5d73','#ffd166','#7df0b8','#7cc4ff'].map((c,i)=>art('flag'+i,60,190,(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.rotate(-Math.PI/2);text(x,'CTRL+ALT+CON',0,2,23,'#1d1138');x.restore()}));
 const board=(k,L,c)=>art(k,120,150,(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H);x.strokeStyle='#1d1138';x.lineWidth=5;x.strokeRect(4,4,W-8,H-8);L.forEach((t,i)=>text(x,t,W/2,H*(i+1)/(L.length+1),t.length>11?14:t.length>8?18:23,'#1d1138'))});
 const B1=board('b1',['Badges','this way','(it is a queue)'],'#ffd166'),B2=board('b2',['Do not','plug things','into','the doors'],'#7df0b8');
 PIC={big,flags,B1,B2}}]);
function dress(){if(UP||!PIC||!DOOR||!COUNTRY.root)return;const B=CB,{big,flags,B1,B2}=PIC,o={p:[DOOR.x,.12,DOOR.z-1.8],far:420,hide:1};
 UP={con:COUNTRY.thing(()=>{const D=B.M,F=B.face(-45,-1,45,0,'s'),c=45;
  if(big){F.q(D,'sg:sign',c-27,2.6,c-21.5,14.6,.75,big,'#ffffff',[.75,0,0,0]);F.box(D,'pl',c-27.2,14.55,.6,c-21.3,14.7,.85,'#d9dde2',{r:.3,m:1,b:1});F.box(D,'pl',c-27.1,2.5,.65,c-21.4,2.6,.8,'#d9dde2',{r:.3,m:1,b:1})}
  flags.forEach((a,i)=>{if(!a)return;const u=c+[-16,-10.2,10.2,16][i];F.q(D,'sg:sign',u-.8,3.4,u+.8,8.2,1.3,a,'#ffffff',[.75,0,0,0]);F.box(D,'pl',u-.9,8.2,0,u-.84,8.28,1.36,'#d9dde2',{r:.3,m:1});F.box(D,'pl',u-.9,8.2,1.24,u+.9,8.26,1.34,'#d9dde2',{r:.3,m:1,b:1})});
  // a maze of tape for a queue, because there will be one
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){const x=2.6+i*1.75,z=1.7+r*1.35;D.cyl('pl',x,0,z,.17,.03,.17,10,'#23262c');D.cyl('pl',x,.03,z,.03,.98,.03,6,'#c9ced6');if(i<4&&!(r===1&&i===0))D.rod('pl',[x,.92,z],[x+1.75,.92,z],.022,'#ff5d73',{r:.8})}
  [[B1,-3.4,5.6,.2],[B2,10.9,5.4,-.25]].forEach(([a,x,z,t])=>{if(!a)return;for(const s of[1,-1]){const y0=.02,y1=1.12,d0=.3*s,w=.42,X=(u)=>x+u*Math.cos(t)*s,Z=(u,d)=>z+d-u*Math.sin(t)*s;D.q('sg:sign',[X(-w),y0,Z(-w,d0)],[X(w),y0,Z(w,d0)],[X(w),y1,Z(w,.03*s)],[X(-w),y1,Z(-w,.03*s)],a,'#ffffff',[.8,0,0,0],[0,.2,s])}})},{...o}),
 ribbon:COUNTRY.thing(()=>{const D=B.M;/* a black band across its bottom corner */D.q('pl',[-24.1,2.6,.8],[-23.3,2.6,.8],[-21.5,4.4,.8],[-21.5,5.2,.8],[0,0,1,1],'#0d0c10',[.7,0,0,0],[0,0,1])},{...o})}}
const look=()=>{dress();if(!UP)return;const K=k(),a=ahead()||!!(K&&K.night);UP.con.hide=!a;UP.ribbon.hide=!(a&&CT.t>at(2,8,30))};
/* ---------- a few words that depend on it ---------- */
const PAPER={soon:['City','CTRL+ALT+CON turns twenty, and the Quarter hides its Wi-Fi','Four thousand hackers arrive on Monday. The hotel has asked them not to plug anything into the televisions.','They will be here for a week. They tip well, sleep badly and read the certificate before the menu.\nIt started in the Halcyon\'s basement, with forty people and one projector. This is its twentieth year, and its organisers say it will be the best one yet, which they say every year.\nThe council advises residents to change the password on the box in the hall.','Saoirse Quinn','22 June'],
 done:['City','After the con, the Quarter gets back to normal','The banner has come down, the badges have gone, and some of the people have stayed.','You can tell who they are. They sit facing the door. They read the certificate before the menu.\nLinden Street has four new regulars, the arcade has a queue for one particular machine, and someone has put a small brass moth on the station clock.\nThe council says it will be removed. The council has said that three times.','Saoirse Quinn','6 July']};
const paper=()=>PAPER[ahead()?'soon':'done'];
const pick=(a,b)=>ahead()?a:b;
/* shut because everyone who runs it is at the con */
const shut=id=>ahead()&&id==='under';
return{ended,at,con,ahead,away,now,goal,begin,start,friday,ring,play,go,ask,row,homeRow,woke,canHome,home,carryOn,inWeek,paper,pick,shut,line,EV,get ringing(){const K=k();return!!(K&&K.ring)}}})();
