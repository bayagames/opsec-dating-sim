/* ============ POSTGAME ============
   Opens on the title screen once a file has seen an ending. A map of the week (every big choice and where it leads),
   each ending with the versions you've had and why, the hints you've earned (some are riddles), scenes to watch again,
   achievements, and once you've given everything back, the week after. */
/* how each ending is reached: shown once you've found it, or once a hint has told you */
const ENDHOW={
 source:'Hold all seven keys, hear all seven of Pam\'s messages on the old phones, solve Source?, and choose the box at the council. Open the eighth file.',
 sender:'Hold four keys including Wren\'s, solve The Killer and nine of the twelve mysteries, read Pam\'s Saturday letter at the wake, and give every recording back.',
 edit:'Hold four keys on Sunday and send only Pam\'s confession, with the names.',
 frontpage:'Hold four keys, get close to Saoirse (her third scene), and give her the key at the box.',
 testimony:'Owen gets four keys and wipes the box, but Hart takes him: hold the Undercroft badly, prove it was murder well.',
 burn:'Hold four keys and stop everything, Pam\'s confession included.',
 ghost:'Hold four keys, get close to Mira (her third scene), and give her the box.',
 release:'Let it run: either nobody holds four keys on Sunday, or you hold them and choose to let it go.',
 proof:'On Friday, at Proof, when Ellie asks you to stay: stay.',
 buried:'Let Owen gather four keys (Marge\'s, Linda\'s, Tilly\'s, or yours) and get past whoever holds the Undercroft, and don\'t prove he killed Pam.',
 acquired:'Take Victor\'s offer at the Grill on Friday.',
 newmoth:'Hold four keys on Sunday and keep the archive for yourself.',
 suspect:'Run on Friday when the badge log puts you on the stairs, and find nothing by Saturday night that says otherwise.',
 lacewing:'Go up to the roof on Sunday when Wren\'s there, without her trust and without the proof, and don\'t stop her.',
 lastlogin:'Go up to the roof on Sunday on your own, with Owen still free and nobody in love with you, and take the phone from him.'
};
/* hints: the first ones about the secret are riddles; later ones say it plainly */
const HINTS=[
 {id:'r1',riddle:1,t:'She liked old phones. Seven of them, in seven places, and only one of them is in the story.'},
 {id:'t_tell',t:'At midnight on Tuesday, who you tell about the booth changes Wednesday: the police, Marge, Wren, or nobody. Each is a different week.'},
 {id:'t_alibi',t:'Where you are at ten past one on Tuesday morning will matter on Friday. Don\'t spend the first late night alone.'},
 {id:'r2',riddle:1,t:'A white phone in a marble room. A payphone by a bin. A desk that belonged to someone who never answers. A shop that smells of bread. A train that nobody uses the phone on. A room nobody\'s been in since 2010.'},
 {id:'t_keys',t:'Seven keys. Tilly will give you hers if she trusts you before Thursday night, or a thief will take it. Linda gives hers to whoever she trusts more: you or Marge. Wren gives hers to the person who talks her out of revenge.'},
 {id:'t_nyx',t:'Nyx has been hired to collect the badges. Tell her what they are, and the job changes hands.'},
 {id:'t_frame',t:'On Friday Owen frames you. Sunny\'s raw logs, Dave\'s word, Rin\'s copy of the laptop, or an alibi will each clear you. Running is very expensive.'},
 {id:'r3',riddle:1,t:'Fourteen months ago she asked you for a source. You didn\'t make one up. Find hers, and the box will show you where it all began.'},
 {id:'t_marge',t:'Marge is not a villain. Solve The Cover before Saturday\'s wake, and say the right thing to her on the terrace.'},
 {id:'t_witness',t:'Three people saw something on Monday night, and which three changes every week: Bea, Astrid, Yuki, Petra, Fern or Juno. Ask them.'},
 {id:'p1',t:'Pam\'s messages are on: the booth, the hotel lobby\'s white phone, the payphone at Central Station, Linda\'s desk phone at Brindle, Proof\'s shop phone, the guard\'s phone in Coach B, and the payphone in the Undercroft. They ring after Tuesday midnight.'},
 {id:'t_sender',t:'Pam\'s Saturday letter tells you what she wished she\'d done. It needs Wren\'s key, the killer named, and most of the board solved.'},
 {id:'p2',t:'With all seven keys you need Owen\'s (Nyx can lift it on Saturday night) and Victor\'s (Vesper knows the safe; pretend to take his offer).'},
 {id:'t_roof',t:'On Sunday evening, someone goes up to the roof. Who goes with them decides who comes down.'},
 {id:'t_gifts',t:'Everyone tells you what they love by their second and fourth scenes. PEOPLEFINDR tells you sooner, for a price.'}
];
const hintOK=h=>!h.after||h.after();
/* what you remember about each week: recorded at the ending card */
function recordEnding(k){META.endv=META.endv||{};const L=META.endv[k]=META.endv[k]||[];
 const lv=ROM.filter(g=>loved(g));
 const v={at:Date.now(),h:S.h,loved:lv,met:ROM.filter(met),via:S.f.late_how||null,partner:S.partner||null,plan:S.plan||null,day:S.day,sc:Object.fromEntries(ROM.filter(g=>scn(g)>0).map(g=>[g,scn(g)])),solved:Object.keys(S.solved).length,
  f:['path_police','path_marge','path_wren','path_alone','mira_yes','mira_hart','mira_no','tilly_guarded','tilly_conops','nyx_knows','wanted','cleared','sold','inside','marge_turned','marge_owen','owen_taken','owen_fell','confessed','openmic'].filter(x=>S.f[x]),keys:typeof myKeys==='function'?myKeys():0};
 L.unshift(v);if(L.length>8)L.length=8;
 // a week that has ended has ended: its saves can't be loaded to end it differently
 if(S.rid)META.done=[S.rid,...(META.done||[])].slice(0,40);META.lastH=S.h;ach('s_first');
 // the chapters this run went through, and the one the ending came out of
 {const ch=S.chaps||{},path=Object.keys(ch).map(Number).sort((a,b)=>a-b).map(d=>ch[d]);META.lastPath=path;const last=path[path.length-1];if(last){META.chend=META.chend||{};META.chend[last+'>'+k]=1}}
 META.fl=META.fl||{};for(const x in S.f)if(S.f[x])META.fl[x]=1;if(S.plan)META.fl['plan_'+S.plan]=1;
 // every ending teaches you something new
 META.hints=META.hints||[];const fresh=[];for(const h of HINTS){if(fresh.length>=2)break;if(!META.hints.includes(h.id)&&hintOK(h)){META.hints.push(h.id);fresh.push(h)}}
 // the record of every run
 const st=META.stats=META.stats||{};const add=(k,v)=>st[k]=(st[k]||0)+(v||0);
 add('loved',lv.length);add('solved',Object.keys(S.solved).length);add('clues',S.clues.length);add('gifts',Object.values(S.gifted||{}).reduce((a,b)=>a+b,0));add('doxxed',S.fails||0);add('hangs',ROM.reduce((a,g)=>a+Math.max(0,scn(g)-1),0));add('days',S.day);
 META.lovedN=META.lovedN||{};for(const g of lv)META.lovedN[g]=(META.lovedN[g]||0)+1;
 META.hist=META.hist||[];META.hist.unshift({h:S.h,k,at:Date.now(),t:S.play||0,loved:lv,solved:Object.keys(S.solved).length,money:S.money||0});if(META.hist.length>40)META.hist.length=40;
 if(S.play&&(!st.fastest||S.play<st.fastest))st.fastest=S.play;
 if(META.hints.length>=5)ach('hints5');if(HINTS.every(h=>META.hints.includes(h.id)))ach('hints_all');if(Object.keys(META.ends).length>=10)ach('tree10');
 saveMeta();return fresh}
const PLANN={box:'Open the box',seven:'All seven',hold:'Hold the Undercroft and let it run',hart:'Go after Owen'};
const FLN={path_police:'told DS Hart about the booth',path_marge:'told Marge',path_wren:'told Wren',path_alone:'told nobody',mira_yes:'helped Mira find the Undercroft',mira_hart:'gave Mira to the police',mira_no:'walked away from Mira',tilly_guarded:'stopped Owen taking Tilly',tilly_conops:'let Owen take Tilly',nyx_knows:'told Nyx what the badges were',wanted:'ran from the frame',cleared:'cleared your name',sold:'sold your key to Victor',inside:'got inside Suite 1313',marge_turned:'turned Marge',marge_owen:'let Marge give her key to Owen',owen_taken:'saw Owen taken',owen_fell:'watched Owen go over',confessed:'told Pam the truth',openmic:'stood up at the open mic'};
function whyLines(v){const out=[];if(v.plan)out.push('Plan: '+(PLANN[v.plan]||v.plan)+'.');
 if(v.keys!==undefined)out.push(v.keys+' of 7 keys on Sunday.');
 out.push(v.loved.length?'In love: '+v.loved.map(g=>CH[g].name).join(', ')+'.':'Nobody in love with you.');
 if(v.f.length)out.push('You '+v.f.map(x=>FLN[x]).filter(Boolean).join('; ')+'.');out.push(v.solved+' mysteries solved.');return out}
/* replaying a scene: a sandbox week where everyone's met and nothing you do is kept */
function replayScene(id){const keep=S;S=fresh(META.lastH||'you');S.replay=1;S.unl={aff:1};for(const g of ROM){S.met[g]=1;S.f['met_'+g]=1;S.aff[g]=70}
 const m=id.match(/^([a-z]+)(\d)$/);if(m){S.sc[m[1]]=+m[2];S.aff[m[1]]=Math.max(20,ROUTES[m[1]].aff[+m[2]]||20)}
 Object.assign(S.f,META.fl||{});S.day=6;S.slot=2;S.inWorld=0;ach('replay');
 run([{bg:(sceneArea(id)&&AREAS[sceneArea(id)]&&AREAS[sceneArea(id)].bg)||'con'},...scr(id)],()=>{S=keep;show('title');titleScreen();postgame('scenes','title')})}
/* the week after: free roam, nothing to do but be there */
DAYN[8]=DAYN[8]||'Monday';DAYS[8]=[null,null,null,null,null,null];
function epilogueMode(){S=fresh(META.lastH||'you');S.epilogue=1;S.day=8;S.ch=4;S.slot=2;S.money=200;S.unl={aff:1,phone:1,map:1,move:1,clues:1,money:1,skill:1,clout:1};
 for(const g of ROM){S.met[g]=1;S.f['met_'+g]=1;S.aff[g]=100;S.sc[g]=ROUTES[g].n}Object.assign(S.f,{d1_badge:1,d1_open:1,d1_checkin:1,d1_room:1,keycard:1,found_under:1});
 ach('epilogue');beatBusy=false;if(!WD.touch&&window.THREE)tryLock();
 initWorld(()=>{if(G.ok){S.inWorld=1;teleportArea('foyer')}hub();toast('Monday. Nothing to do. Everyone to see.','var(--mint)')})}
