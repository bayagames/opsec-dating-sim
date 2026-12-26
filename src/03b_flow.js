/* ============ FLOW: the week, its story beats, free time, hangouts, leads, the case board, the final act ============ */
/* ---- routes: six scenes each. Scene 0 is meeting them (free); 1-5 take part of a day; 5 is the last, just the two of you.
   req[i] = {d: earliest day, a: affection, sk/cl: skill/clout rank, c: extra condition, y: why it's locked} ---- */
const ROUTES={};
function route(g,o){const req=o.req.map(r=>Object.assign({d:1,a:0},r));ROUTES[g]=Object.assign({n:req.length,aff:req.map(r=>r.a),sum:[]},o,{req})}
const sceneReq=g=>{const R=ROUTES[g];return R?R.req[scn(g)]:null};
function sceneWhy(g){const R=ROUTES[g],i=scn(g);if(!R||i>=R.n)return null;const r=R.req[i];
 if(SC[g+i]===undefined)return'their story moves on in the main plot';
 if(typeof ROUTEBLOCK!=='undefined'&&ROUTEBLOCK[g]){const b=ROUTEBLOCK[g]();if(b)return b}
 {const sa=typeof sceneArea==='function'&&sceneArea(g+i);if(sa&&AREAS[sa]&&typeof areaLock==='function'&&areaLock(sa))return'not yet'}
 if(day()<(S.loop?Math.max(1,r.d-2):r.d)&&!(S.loop&&META.routes[g]))return'their story continues on Day '+r.d;
 if(aff(g)<r.a)return'needs ♥ '+r.a+' (you have '+aff(g)+')';
 if(r.sk&&rank('skill')<r.sk)return'needs Skill rank '+r.sk+' ('+RANKS.skill[r.sk]+')';
 if(r.cl&&rank('clout')<r.cl)return'needs Clout rank '+r.cl+' ('+RANKS.clout[r.cl]+')';
 if(r.c&&!r.c())return r.y||'not yet';
 return null}
const sceneReady=g=>met(g)&&ROUTES[g]&&scn(g)<ROUTES[g].n&&scn(g)>=1&&!sceneWhy(g);
function adv(g,i){if(!S)return;if((S.sc[g]||0)<=i&&(i===2||i===4)&&typeof prefReveal==='function')setTimeout(()=>prefReveal(g,1),1200);if((S.sc[g]||0)<=i&&typeof tqQueue==='function')tqQueue(g,i);S.sc[g]=Math.max(S.sc[g]||0,i+1);if(ROUTES[g]&&S.sc[g]>=ROUTES[g].n)loveDone(g)}
function loveDone(g){META.routes[g]=1;saveMeta();ach('love_'+g);const n=romCount();if(n>=2)ach('love2');if(n>=3)ach('love3')}
/* ---- the calendar ---- */
const BEATS={};
function beat(id,o){BEATS[id]=Object.assign({id,sc:id},o)}
/* DAYS[d][slot] = beat id (or a function choosing one), null = free */
const DAYS={};
const curBeat=()=>{if(!S||S.ending||S.city)return null;const D=DAYS[S.day];if(!D)return null;let b=D[S.slot];if(typeof b==='function')b=b();return b&&!S.done[b]?BEATS[b]:null};
const isFree=()=>!!S&&!S.city&&S.day>=1&&!curBeat()&&!S.ending&&DAYS[S.day]&&DAYS[S.day][S.slot]!==undefined;
function blockedMsg(){const b=curBeat();return b?'Not now: '+b.t:''}
let beatBusy=false;
/* a beat can be several steps in different places (Day 1's evening: badge, ceremony, check-in, room) */
const beatStep=b=>b&&b.steps?Object.assign({},b,b.steps[(S.bstep&&S.bstep[b.id])||0]):b;
function startBeat(b0){if(beatBusy)return;beatBusy=true;const b=beatStep(b0);S.inBeat=b0.id;
 run(scr(b.sc),()=>{beatBusy=false;S.inBeat=null;if(S.failing)return;
  if(b0.steps){S.bstep=S.bstep||{};const k=(S.bstep[b0.id]||0)+1;if(k<b0.steps.length){S.bstep[b0.id]=k;save();hub();return}}
  S.done[b0.id]=1;addSlotLog(b0.t);if(b0.after)b0.after();if(S.ending)return;
  // most story beats happen at the start of their part of the day and leave the rest of it free; travel and the big ones use it up
  if(S.noAdvance||!b0.adv){delete S.noAdvance;save();hub();return}if(b0.adv==='day'){endDay();return}nextSlot()})}
function addSlotLog(t){if(!S||!t)return;S.slog=S.slog||{};const k=S.day+':'+S.slot;(S.slog[k]=S.slog[k]||[]).push(t)}
/* time moves only here */
function spend(kind,what){if(S.epilogue){S.slot=(S.slot+1)%6;save();hub();return}S.acts=(S.acts||0)+1;addSlotLog(what||({hang:'Time with someone',lead:'Worked a lead',talk:'A talk',ctf:'CTF practice',bounty:'Bug bounty',rest:'Rested',wait:'Let it go by'}[kind]||kind));
 // the loop: time stretches, each part of the day holds more
 if(S.loop&&(S.oc||0)<LOOPOC&&S.day>=1){S.oc=(S.oc||0)+1;toast('Time stretches: '+(LOOPOC+1-S.oc)+' more this '+SLOTN[S.slot].toLowerCase(),'var(--mint)');save();hub();return}
 nextSlot()}
function nextSlot(){S.oc=0;S.slot++;if(S.slot>5){endDay();return}evMissCheck();if(typeof hauntText==='function')hauntText();tqFlush();save();setTimeout(evSoonToast,600);toast(SLOTN[S.slot],'var(--dim)');if(typeof sfx==='function')sfx('advance');hub()}
function endDay(){
 const d=S.day;S.slot=5;
 const sleep=SC['sleep'+d]!==undefined?scr('sleep'+d):scr('sleep');
 run(sleep,()=>{if(d===0&&S.life&&G.ok)return WEEK.begin();/* the weekend before the con is yours: 49b_week.js */newDay(d+1)})}
function newDay(d){
 if(S.day>=1&&S.exp<=10)ach('lowkey');
 neglectCheck(d);if(typeof dayTurn==='function')dayTurn(d);
 S.day=d;S.ch=Math.min(d,4);S.slot=0;S.oc=0;S.exp=S.foot;S.hang={};delete S.failing;
 if(d>=1&&d<=7){S.money=(S.money||0)+20;if(S.unl.money)setTimeout(()=>toast('+£20, Brindle per diem','var(--butter)'),2400)}
 evMissCheck();if(typeof hauntText==='function')hauntText();const wake=S.wakeAt||'room1337';tqFlush();snapDay();save();setTimeout(evSoonToast,1800);
 const go=()=>{run([{chapter:d},{hide:1}],hub)};
 if(G.ok&&S.inWorld)fadeTp(()=>{teleportArea(wake);S.pos=null;go()});else go();
}
/* the world calls this when you walk into the place a beat is waiting */
function beatCheck(){const b=beatStep(curBeat());if(!b||beatBusy||!WD.active)return;if((b.manual||b.who||b.int)&&!b.auto)return;if(b.auto){startBeat(curBeat());return}
 if(!b.w)return;const a=areaAt(WD.reg,WD.x,WD.z,WD.y);
 if(b.pos){const p=b.pos;if(WD.reg===p[0]&&Math.hypot(WD.x-p[1],WD.z-p[2])<(p[4]||3)&&Math.abs(WD.y-(p[3]||0))<2.5)startBeat(curBeat());return}
 if(a===b.w||(b.ws&&b.ws.includes(a)))startBeat(curBeat())}
/* a step that starts when you talk to someone (who) or use something (int) */
const stepIs=k=>{const b=beatStep(curBeat());return!!b&&!beatBusy&&(b.who===k||b.int===k)};
const stepGo=()=>startBeat(curBeat());
function beatTarget(b0){const b=beatStep(b0);if(b.manual)return b.tg||null;if(b.int&&INTPOS[b.int]){const p=INTPOS[b.int];return{reg:p[0],x:p[1],z:p[2],y:p[3]}}if(b.who){const c=WCH.find(c=>c.id===b.who&&c.on);return c?{reg:c.reg,x:c.x,z:c.z,y:c.y||0}:null}if(b.auto)return null;if(b.pos)return{reg:b.pos[0],x:b.pos[1],z:b.pos[2],y:b.pos[3]||0};const A=AREAS[b.w];if(!A)return null;return{reg:A.reg,x:A.sp[0],z:A.sp[1],y:A.sp[3]||0}}
/* ---- free time: what you can do with a part of the day ---- */
function freeCheck(what){if(!S||S.day<1)return false;if(curBeat()){run([N(blockedMsg()+'. It\'s waiting where the green light is.')],hub);return false}if(!isFree()){run([N('Not right now.')],hub);return false}return true}
/* a scene that belongs somewhere else: they ask to meet you there instead of whisking you off */
function elsewhere(g,id){if(!(S&&S.inWorld&&typeof G!=='undefined'&&G.ok))return false;const sa=typeof sceneArea==='function'&&sceneArea(id);if(!sa||!AREAS[sa]||nearArea(sa,6))return false;
 const A=AREAS[sa];S.wp={reg:A.reg,x:A.sp[0],z:A.sp[1],y:A.sp[3]||0,t:CH[g].name+': '+A.n};
 run([L(typeof worldLook==='function'?worldLook(g):g,'n',pick(['Not here. Meet me at the '+A.n+'?','Can we do this somewhere else? The '+A.n+'. I\'ll see you there.','Too many people. '+A.n+', in a bit?'])),N('Pinned on your map: '+A.n+'.')],hub);return true}
function hangMenu(g,bgk){
 const R=ROUTES[g],pg=typeof worldLook==='function'?worldLook(g):g;
 // the menu itself happens right where you're standing
 if(typeof areaAt==='function'&&S.inWorld&&typeof G!=='undefined'&&G.ok){const here=areaAt(WD.reg,WD.x,WD.z,WD.y);if(here)bgk=here}
 if(!met(g)){if(elsewhere(g,g+'0'))return;meet(g);adv(g,0);return run([{bg:bgk},...scr(g+'0')],hub)}
 const opts=[],why=sceneWhy(g),i=scn(g),free=isFree();
 if(i<R.n)opts.push({t:i===R.n-1?'Spend time together: the last one':'Spend time together',hint:why?('Locked: '+why):curBeat()?blockedMsg():!free?'Not now':'Uses the '+SLOTN[S.slot].toLowerCase()+(i===R.n-1?'. This is the end of their story':''),if:()=>true,then:()=>{
   if(why)return[N(CH[g].name+'\'s story '+(why.startsWith('their')?'continues later: ':'needs more: ')+why+'.')];
   if(!freeCheck())return[];
   if(elsewhere(g,g+i))return[];
   seen(g);
   return[N('How do you want to spend it?'),...approachMenu(g,()=>[...scr(g+i),()=>{fx({[g]:8});adv(g,i);seen(g);if(S.day===1&&S.slot===5){S.alibi=g;ach('alibi')}addSum(R.sum?R.sum[i]||'':'');if(S.slot===5)ach('night_owl');ach('first_hang');spend('hang');return[]}])]}});
 const tk=g+':'+S.day;
 opts.push({t:'Talk shop',hint:S.hang[tk]?'Already did that today':'Free, once a day',if:()=>!S.hang[tk],then:()=>{S.hang[tk]=1;seen(g);S.thint=S.thint||{};const first=!S.thint[g];S.thint[g]=1;return[{unlock:'hang'},{game:'quiz',who:g,n:3},...(first&&TASTE[g]?[T('think',TASTE[g][4])]:[])]}});
 {const o=typeof TIES!=='undefined'&&TIES.menu(g);if(o)opts.push(o)}
 opts.push(...giftOpts(g));
 opts.push({t:'Just chat',then:()=>{seen(g);const ck=g+':c:'+S.day,first=!S.hang[ck];S.hang[ck]=1;return[L(pg,'h',pick(R.idle)),...(first?[FX({[g]:2})]:[])]}});
 opts.push({t:'Leave',then:[]});
 const st=stageOf(g);
 run([{bg:bgk},L(pg,'n',pick(R.hello||R.idle)),N(`${CH[g].name}. ${loved(g)?'In love':st}, ${aff(g)} out of 100.${why&&i<R.n?' Next: '+why+'.':''}`),C(...opts)],hub);
}
/* talks, workshops and practice: Skill (and a little Clout) for a part of the day */
const TALKS=[
 ['"Your Smart Fridge Is Part of a Botnet"','Anything with Wi-Fi and a default password is somebody else\'s computer. You change your router password in your head and promise yourself you\'ll do it for real tonight.',{skill:10}],
 ['"Metadata Is Data"','Who you called, when, for how long, from where. You don\'t need the contents. The speaker rebuilds a stranger\'s whole week from one phone bill, and the room goes quiet the way rooms do when they recognise themselves.',{skill:10}],
 ['"Data Brokers: Who Has Your Address?"','People-search sites sell your address to anyone with a card. You learn how to make them take it down, and do three from your seat with your laptop on your knees.',{skill:8,foot:-3}],
 ['"Threat Modelling for Normal People"','What are you protecting, from whom, and how much effort is it worth? The speaker says "your threat model is probably your family" and half the room laughs and the other half writes it down.',{skill:10}],
 ['"I Social-Engineered My Way Into My Own Wedding"','Confidence, a hi-vis vest and a clipboard open most doors. The defence is a culture where it\'s fine to ask "who are you?" and nobody\'s offended.',{skill:8,clout:4}],
 ['"Twenty Years of Badges"','Every con badge since 2006, from a laminated card to a circuit board. The 2006 one is a photocopy with a hole punched in it. The speaker thanks Tilly Marsh by name and the room stands up.',{skill:6,clout:4}],
 ['"Doxxing Is Not a Prank"','A quiet woman from a harassment helpline reads out, without names, what happened to six people after a "joke". Nobody checks their phone for the whole forty minutes.',{skill:8,foot:-2}],
 ['"Responsible Disclosure Without Getting Sued"','Tell the vendor. Tell the regulator. Keep receipts. Then tell the world. In that order, with dates. The speaker has been sued four times and won three.',{skill:12}],
 ['"Dead Man\'s Switches: A Practical Guide"','How to make something happen if you stop checking in. Cron jobs, escrow, lawyers, trusted friends. The speaker says the hard part isn\'t the code, it\'s choosing the friends. You think about seven badges.',{skill:12}]
];
function attendTalk(){if(!freeCheck())return;const i=(S.talks||0)%TALKS.length,t=TALKS[i];S.talks=(S.talks||0)+1;if(S.talks>=5)ach('talks5');
 run([{bg:'stage'},{hide:1},N('You find a seat. The talk: '+t[0]+'.'),N(t[1]),FX(t[2]),()=>{spend('talk');return[]}],hub)}
function ctfPractice(){if(!freeCheck())return;
 run([{bg:'ctf'},{hide:1},N('The CTF Arena. Scoreboard on the wall, four hundred laptops, the smell of solder and instant noodles. You pick a challenge off the board.'),{game:pick(['pipe','spot']),n:3,keys:shuffle(Object.keys(SPOT).filter(k=>!SPOT[k].story)).slice(0,2),title:'CTF practice'},
  ()=>{const r=[];if(day()>=2&&!S.f.ctf_pam&&Math.random()<.5){S.f.ctf_pam=1;r.push(N('One of the oldest challenges on the board is credited to packet_pam, 2011. Under it, in the comments, someone has typed a single candle, and then four hundred other people have too.'))}r.push(FX({skill:6}),()=>{spend('ctf');return[]});return r}],hub)}
function bugBounty(){if(!freeCheck())return;
 run([{bg:'hotel'},{hide:1},N('You open the con\'s bug bounty board. Real bugs in con systems, paid in real money.'),{game:'pipe',n:3,title:'Bug bounty'},()=>{earn(12+rank('skill')*4,'bounty');spend('bounty');return[]}],hub)}
function restSlot(){if(!freeCheck())return;run([{hide:1},N(pick(['You sit somewhere quiet and let the con go by for a while. Your shoulders come down from around your ears.','You lie down for twenty minutes and wake up an hour later, which is how naps work at cons.'])),FX({exp:-10}),()=>{spend('rest');return[]}],hub)}
/* ---- leads ---- */
const leadOpen=k=>{const L=LEADS[k];return L&&!S.leads[k]&&L.when()};
function leadStart(k){const L=LEADS[k];if(!freeCheck())return;if(L.need&&!L.need())return run([N('You\'d need '+L.needT+' to make sense of this.')],hub);
 S.leads[k]=1;run([...scr('lead_'+k),()=>{ach('first_lead');spend('lead');return[]}],hub)}
/* a risky moment: the roll is shown, so it's fair. Risk 1-3; the hoodie and a high Skill help; a coffee skips it */
function riskRoll(r,caught){
 {let p=[0,.2,.38,.55][r]||0;if(S.inv.hoodie)p-=.12;p-=rank('skill')*.04;p=clamp(p,.04,.9);
  if(S.inv.espresso){S.inv.espresso--;if(!S.inv.espresso)delete S.inv.espresso;return[N('The triple espresso kicks in. You\'re in and out before anyone has blinked.')]}
  const bad=Math.random()<p;if(!bad)return[N('Nobody sees you. '+pick(['Your heart is going like a drum, but nobody sees you.','A door closes somewhere else. You breathe out.','You\'re just another lanyard in a corridor.']))];
  // caught: either a line of what went wrong, or the id of a scene that plays it out
  return(caught&&/\s/.test(caught)?[N(caught)]:scr(caught||'caught')).concat([FX({exp:20+r*12})])}}
/* ---- the case board ---- */
function solveMyst(m,answer,picks){const M=MYST[m];
 const ok=answer===M.a&&picks.length===3&&picks.every(c=>M.ev.includes(c));
 if(ok){S.solved[m]=1;META.solved[m]=1;saveMeta();fx({skill:M.xp});ach('first_solve');ach('solve_'+m);if(baseMyst().every(k=>S.solved[k]))ach('all_solved');addSum('Solved: '+M.n+'. '+M.opts[M.a]+'.')}
 else{S.wrong=(S.wrong||0)+1;fx({exp:8})}
 return ok}
/* the clues you hold that could speak to a mystery (some are red herrings) */
const mystClues=m=>S.clues.filter(c=>CLUE[c].m.includes(m));
const canSolve=m=>!S.solved[m]&&mystClues(m).filter(c=>MYST[m].ev.includes(c)).length>=3;
/* ---- the final act: who does what at the keynote ---- */
const TASKS=[
 {k:'cellar',n:'Hold the Undercroft',d:'Owen knows where the box is now. Someone has to be between him and it.',best:'nyx',good:['petra','fern','sunny']},
 {k:'proof',n:'Prove it was murder',d:'Put the evidence in front of DS Hart, in order, before four o\'clock.',best:'priya',good:['sunny','rin','ada']},
 {k:'wren',n:'Stay with Wren',d:'She has a key, a grudge and nothing to lose. Don\'t let her be on her own.',best:'fern',good:['tilly','saoirse','pia']},
 {k:'stage',n:'Keep the founders on stage',d:'Marge, Linda and Tilly in front of four thousand people, without one of them running.',best:'noor',good:['linda','delphine','bea']},
 {k:'victor',n:'Watch Victor',d:'He has a suite, a security team and every reason to be anywhere but the front row.',best:'vesper',good:['delphine','bea','rin']},
 {k:'screens',n:'Take the screens',d:'Every screen in Hall A, at the right second, saying the right thing.',best:'yuki',good:['tilly','ada','juno']},
 {k:'out',n:'Get it out everywhere',d:'If the room hears it, the world should too, before anyone\'s lawyers are awake.',best:'juno',good:['saoirse','astrid','kit']},
 {k:'human',n:'Say who they were',d:'Pam and Nell were people. Somebody has to say so, out loud, and mean it.',best:'ellie',good:['pia','mira','kit']}
];
const allyReady=g=>g==='dave'?!!S.f.dave_told:(g!=='wren'&&met(g)&&scn(g)>=2&&!(GONE[g]&&GONE[g]())&&!(ROUTEBLOCK[g]&&ROUTEBLOCK[g]()));
/* the right person, someone you love, someone who's ready (their last scene), each holds a little harder */
/* what people did for you during the week that makes a job easier, whoever ends up doing it */
const TASKPLUS={
 cellar:[()=>S.f.radio_track,'Sunny and Petra are listening on channel four. You\'ll know a minute before he moves.'],
 wren:[()=>S.f.fern_wren,'Fern has stood at the bottom of the housekeeping stairs every night for two years.'],
 stage:[()=>S.f.delphine_turn||S.f.pia_stage,()=>S.f.delphine_turn?'Delphine is resigning on Sunday, in writing, with copies. She knows how to run a room.':'Pia will be on the stage too, with her arm up.'],
 victor:[()=>S.f.vesper_free,'Vesper dropped his earpiece in an ice bucket. She knows where his people stand.'],
 screens:[()=>S.f.yuki_stream||S.f.kit_lit,()=>S.f.yuki_stream?'Ninety thousand people watched Yuki show how a log gets edited.':'Kit\'s wings listen to every badge in the room.'],
 out:[()=>S.f.juno_wren_ok,'Juno has Nell\'s episode, from Wren, ready to go out to ninety thousand.'],
 human:[()=>S.f.kit_wings||S.f.tilly_wren,()=>S.f.kit_wings?'Kit is going to wear Nell\'s wings on Sunday. For her.':'Wren told Tilly what Nell wrote in her diary. Someone who knew her can say it out loud.'],
 proof:[()=>S.f.dave_told||clue('export'),()=>S.f.dave_told?'Dave told you what he did with the logs. He\'ll say it again to Hart.':'You have the original export, timestamped.']
};
const taskPlus=k=>{const p=TASKPLUS[k];return p&&p[0]()?(typeof p[1]==='function'?p[1]():p[1]):''};
const taskScore=(t,a)=>{let s=!a?(rank('skill')>=3?1:0):a===t.best?3:t.good.includes(a)?2:1;if(a&&a!=='dave'&&loved(a))s++;if(a&&S.f[a+'_ready'])s++;if(a&&taskPlus(t.k))s++;return Math.min(3,s)};
/* ---- the con programme: optional events at a time and place. Joining one takes that part of the day. ---- */
const EVENTS={};
function event(id,o){EVENTS[id]=Object.assign({id,sc:'ev_'+id},o)}
const eventsNow=()=>Object.values(EVENTS).filter(e=>e.d===S.day&&e.s===S.slot&&!(S.evs&&S.evs[e.id])&&(!e.when||e.when()));
function joinEvent(id){const e=EVENTS[id];if(!freeCheck())return;S.evs=S.evs||{};S.evs[id]=1;
 run([...scr(e.sc),()=>{ach('first_event');if(Object.keys(S.evs).length>=6)ach('events6');spend('event',e.n);return[]}],hub)}
