/* ============ THE STORY'S MACHINERY: the seven keys, Pam's messages, Owen's nights, people stepping in, who's gone ============
   Seven moth badges, each a share of one key; any four open the Mothbox. S.sh[k] is who holds share k: 'me', 'owen',
   'victor', 'gone', or the person it started with. See docs/STORY_BIBLE.md. */
const KEYN={pam:'Pam\'s',tilly:'Tilly\'s',linda:'Linda\'s',marge:'Marge\'s',owen:'Owen\'s',victor:'Victor\'s',wren:'Wren\'s'};
const KEYS=Object.keys(KEYN);
const keysOf=w=>S&&S.sh?KEYS.filter(k=>S.sh[k]===w).length:0;
const myKeys=()=>keysOf('me');
const owenKeys=()=>keysOf('owen');
const hasKey=k=>!!(S&&S.sh&&S.sh[k]==='me');
const keyAt=k=>S&&S.sh?S.sh[k]:null;
function giveKey(k,to){if(!S||!S.sh||!KEYN[k]||S.sh[k]===to)return;const was=S.sh[k];S.sh[k]=to;S.keylog=S.keylog||[];S.keylog.push({k,to,d:S.day,s:S.slot});
 if(to==='me'){if(S.unl.keys)toast(KEYN[k]+' moth badge. That\'s '+myKeys()+' of 7 keys','#b8d8a8');if(typeof sfx==='function')sfx('unlock');if(myKeys()>=4)ach('keeper');if(myKeys()>=7)ach('seven')}
 else if(was==='me'&&S.unl.keys)toast(KEYN[k]+' badge is out of your hands','var(--coral)');
 if(typeof hud==='function')hud()}
/* what you know about where each key is: you learn as you go (S.kk[k] = 1) */
const keyKnown=k=>!!(S&&S.kk&&S.kk[k])||hasKey(k);
function knowKey(...ks){S.kk=S.kk||{};for(const k of ks)S.kk[k]=1}
const KEYWHO={pam:'Pam gave you hers on Monday night.',tilly:'Tilly made all seven, and kept one.',linda:'Linda opened hers at her desk, two weeks before the con.',marge:'Marge wears hers on her lanyard, turned inward.',owen:'Owen has his. He would rather die than use it the way Pam meant.',victor:'Victor keeps his in the safe in Suite 1313.',wren:'Wren got hers in the post. "For Nell."'};
function keysGo(from,to){for(const k of KEYS)if(S.sh[k]===from)giveKey(k,to)}
const margeGives=to=>keysGo('marge',to);
/* ---- Pam's seven messages: old phones that ring once you pick them up, after Tuesday midnight ---- */
const CALLS={1:'the booth',2:'the hotel lobby\'s courtesy phone',3:'the payphone at Central Station',4:'Linda\'s desk phone at Brindle',5:'Proof\'s shop phone',6:'the guard\'s phone in Coach B',7:'the payphone in the Undercroft'};
const callsHeard=()=>S&&S.calls?Object.keys(S.calls).length:0;
const callLive=()=>!!(S&&S.done&&S.done.d2_booth)&&!S.epilogue&&!S.replay;
/* picking up one of the phones: the message if it's waiting, a dial tone otherwise */
function pickUp(n,tone){if(!callLive()||S.calls[n]){if(S&&S.slot>=4&&!S.hz&&Math.random()<.18*(typeof hauntK==='function'?hauntK():1))return[N('Not a dial tone. Static, and under it breathing, in and out, a little too long each time. Then, a long way off, a violin with a string missing.'),()=>{ach('hz_line');return[]}];return[N(tone||'A dial tone, flat and patient. Nobody on the line.')]}
 S.calls[n]=1;if(callsHeard()>=7)ach('calls');
 return[{hide:1},N('The phone is ringing before your hand is on it. You pick up. A click, a hiss of tape, and then her voice.'),...scr('call'+n),()=>{if(callsHeard()<7&&n!==1)return[T('think',(7-callsHeard())+' to go, if she meant there to be seven. She said she liked old phones.')];return[]}]}
/* ---- Owen's nights: whoever you don't look after is who he gets to ---- */
function dayTurn(d){if(!S||!S.sh)return;
 // Thursday night: Nyx's job. Tilly's key goes to the broker, unless Nyx knows what it is, or Tilly gave it to you
 if(d===5&&S.sh.tilly==='tilly'){
  if(S.f.nyx_knows){giveKey('tilly','me');S.f.nyx_gave=1;S.msgs.push({f:'nyx',t:'Did the job. Didn\'t deliver it. It\'s in your hoodie pocket, the left one, you\'ll find it when you put it on. Tell Tilly I\'m sorry about her lock.',c:d,s:0,r:0})}
  else{giveKey('tilly','owen');S.f.tilly_stolen=1;addClue('emptybox');S.msgs.push({f:'tilly',t:'Someone took my moth out of the locked drawer last night. Nothing broken. Nothing else gone. I keep checking the drawer like it\'ll come back.',c:d,s:0,r:0})}}
 // Sunny decides overnight whether to keep a copy of the raw capture
 if(d===5&&S.f.asked_sunny&&aff('sunny')>=10)S.f.sunny_logs=1;
 // Saturday night: Victor can't buy the box, so he helps bury it. V. paid. V. always pays
 if(d===7&&S.sh.victor==='victor'&&!S.f.sold){giveKey('victor','owen');S.f.victor_owen=1}
 // the day after the frame, if you ran: everyone gains more of you
 if(d===6&&S.f.wanted&&!S.f.cleared)S.foot=Math.min(60,S.foot+10)}
/* ---- people stepping in: at the bad moments, people who are close to you act ---- */
const INJ={
 burglary:[
  [()=>scn('priya')>=2,'priya.n: (on the other line, before you\'ve asked) I\'ve got the camera on the bus stop opposite Proof. Two men, a white van, 21:52. I\'ve sent it to the police and to you. Tell Ellie to stay where she is.',{clue:'burglars'}],
  [()=>scn('petra')>=2,'petra.h: (a text, then a voice note) I\'m in the van. I can be on Linden Street in twenty-five minutes. I will not tell you how many red lights that is.',{exp:-6}],
  [()=>scn('nyx')>=3,'nyx.n: (a text) Pros. Good ones. They\'ll be in and out in nine minutes and they won\'t touch the bakery if she stays quiet. Tell her to stay quiet.',{ellie:3}]],
 frame:[
  [()=>scn('saoirse')>=3,'saoirse.n: (an email, before the afternoon\'s out) My piece goes up at six: "Who benefits from blaming the newcomer?" Your name isn\'t in it. Con Ops is.',{exp:-12}],
  [()=>scn('sunny')>=2,'sunny.n: (a text) Raw capture says you were in your room. I kept it. I\'m not supposed to have kept it. Come to the NOC when you can.',{flag:'sunny_logs'}],
  [()=>scn('juno')>=3,'juno.a: (live, to forty thousand people) Before anyone gets a pitchfork: a badge log is a text file. I can make a text file say I\'m the Pope. Sit down.',{exp:-8,clout:4}],
  [()=>scn('noor')>=2,'noor.n: (a voicemail) Say nothing to anyone without me in the room. I mean anyone. I\'m on my way.',{exp:-6}]],
 part4:[
  [()=>scn('kit')>=3,'kit.d: (at your elbow, not in the armour, white) He recorded me. That night. He recorded me. I need to sit down. Stay with me while I sit down.',{kit:4}],
  [()=>scn('delphine')>=3,'delphine.n: (already typing) Victor wants a statement in ten minutes calling it a hoax. I\'m going to be very slow writing it.',{exp:-6}],
  [()=>scn('vesper')>=3,'vesper.n: (low, from behind you) Victor just left the box. Krall went with him. They\'re going to the thirteenth floor, not the stage. Whatever you have, it\'s yours for twenty minutes.',{clue:'vesperword'}]],
 owen:[
  [()=>scn('nyx')>=4,'nyx.h: (from the dark behind the bar, with a crowbar she has clearly been dying to use) Evening, Owen.',{}],
  [()=>scn('petra')>=4,'petra.a: (filling the doorway, a tyre iron on her shoulder) I\'ve parked the van across the cellar steps. Nobody\'s leaving that way. Including you, mate.',{}],
  [()=>scn('fern')>=3,'fern.n: (behind you, quiet as ever) I locked the garden door behind me. The key\'s in my bra. Good luck to him.',{}]]
};
function inject(k){const L=INJ[k];if(!L||!S)return[];const hit=L.filter(x=>x[0]()).slice(0,2);if(!hit.length)return[];
 const out=[];for(const[,line,fxo]of hit){const m=line.match(/^(\w+)\.(\w): (.*)$/);if(m)out.push(L_(m[1],m[2],m[3]));const e=Object.assign({},fxo);if(e.clue){const c=e.clue;out.push(()=>{addClue(c)});delete e.clue}if(e.flag){const fl=e.flag;out.push(()=>{S.f[fl]=1});delete e.flag}if(Object.keys(e).length)out.push(FX(e))}
 ach('injected');return out}
const L_=(w,x,t)=>L(typeof lookOf==='function'?lookOf(w):w,x,t);
/* ---- who isn't around ---- */
const GONE={
 pam:()=>S.day>=2,
 mira:()=>S.f.mira_hart&&S.day===4,
 bea:()=>S.f.bea_suspended&&(S.day===4&&S.slot>=2||S.day===5),
 tilly:()=>S.f.tilly_conops&&S.day===4&&S.slot>=1&&S.slot<=3,
 owen:()=>!!S.f.owen_taken,
 wren:()=>!!S.f.wren_gone,
 linda:()=>S.day>=1&&S.day<4||S.day===4&&S.slot<3,
 victor:()=>S.f.victor_left&&S.day===7
};
/* where Ellie is: at the con on Wednesday, at Proof on Thursday and Friday morning, then wherever you asked her to be */
const ellieHome=()=>!!S&&(S.day<=2||S.day===4||S.day===5&&S.slot<2||S.day>=5&&!S.f.ellie_back);
const ellieBG=()=>[{bg:ellieHome()?'bakery':'cafe'}];
/* routes the plot has closed, for now or for good */
const ROUTEBLOCK={
 mira:()=>S.f.mira_hart&&S.day===4?'the police have her':null,
 tilly:()=>S.f.tilly_conops&&S.day===4&&S.slot<=3?'Con Ops have her "for her own safety"':null,
 bea:()=>S.f.bea_suspended&&(S.day===4&&S.slot>=2||S.day===5)?'she\'s been suspended':null,
 wren:()=>S.f.wren_gone?'she\'s gone':null,
 linda:()=>S.day<4||S.day===4&&!done('d4_linda')?'she\'s not here yet':null
};
/* mysteries: the twelve on the board, and the one only Pam's messages open */
const baseMyst=()=>Object.keys(MYST).filter(m=>!MYST[m].secret);
const allMyst=()=>Object.keys(MYST).filter(m=>!MYST[m].secret||S.solved[m]||(S.clues&&mystClues(m).length));
const haremReady=()=>false;const LOOPOC=0;
/* a time-limited event you weren't at */
function evMissCheck(){if(!S)return;for(const e of Object.values(EVENTS)){if(!e.miss||S.f[e.miss]||(S.evs&&S.evs[e.id]))continue;if((S.day>e.d||S.day===e.d&&S.slot>e.s)&&(!e.when||e.when()))S.f[e.miss]=1}}
function evSoonToast(){if(!S||!S.unl.phone)return;for(const e of eventsNow())if(e.miss)toast('Only now: '+e.n.replace('⏳ ',''),'var(--butter)')}
/* how the week's ending is decided (see 06_finale.js): the alibi you had at 01:12 on Tuesday */
function noteAlibi(){if(!S)return;if(S.day===1&&S.slot===5&&S.inHang){S.alibi=S.inHang;ach('alibi')}}
