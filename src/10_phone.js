/* ============ PHONE ============ */
const APPN={postgame:'Postgame',moth:'Moth',messages:'Messages',calendar:'Calendar',map:'Map',hearts:'Hearts',cases:'Case board',jobs:'Favours',stats:'Stats',story:'Story',achieve:'Achievements',bag:'Bag',saves:'Saves',log:'Log',settings:'Settings',quit:'Quit'};
const APPU={moth:'keys',messages:'phone',calendar:'phone',map:'map',hearts:'aff',cases:'clues',jobs:'map',stats:'skill',story:'phone',achieve:'phone',bag:'phone'};
/* the phone: a home screen of apps; every app opens full screen. Back (or Esc) goes back to the home screen. */
let phApp=null,phThread=null,phReg=null;
/* someone's face in a round sticker of their own colour */
const facePin=(id,x)=>`<span class="face" style="--c:${CH[id]?CH[id].col:'var(--lilac)'}">${CH[id]?head(lookOf(id),x||'n'):''}</span>`;
/* a quiet empty state: a sticker, a line, a hint */
const EMPTY=(ic,t,h)=>`<div class="empty">${stk(ic)}<b>${t}</b>${h?`<span>${h}</span>`:''}</div>`;
const PH={case:null,pick:[],ans:null,heart:null,day:null,stab:'week',atab:'all',ctab:'board',sday:null};
function phone(app){
 if(!S||DESK.on)return;if(S.city){if(PLAY.busy)return;if(WG.on)return MAP.open()}
 if(S.hz){toast(pick(['No service.','No service. Someone is breathing in the earpiece.','The screen shows your own face, lit from below.','03:12 · 03:12 · 03:12']),'#ff4d4d');return}
 const o=$('ov');if((o.classList.contains('on')&&!o.classList.contains('phoneov'))||$('card').classList.contains('on'))return;
 const opening=!o.classList.contains('phoneov');if(opening)PH.day=null;
 // the mouse stays captured: the phone uses the drawn cursor (see pointerlockchange in 09_world.js)
 WD.active=false;phThread=null;
 if(app){openApp(app,false);return}
 phApp=null;drawPhone();
 if(opening){const ph=o.querySelector('.phone');if(ph)ph.classList.add('opening');if(typeof sfx==='function')sfx('phoneOpen')}
}
function closePhone(){if(cityOn()&&$('ov').dataset.app==='map')return MAP.close();if($('ov').classList.contains('phoneov')&&typeof sfx==='function')sfx('phoneClose');const o=$('ov');delete o.dataset.app;delete o.dataset.from;closeOv();o.classList.remove('phoneov','mapov','appov','wmapov');phApp=null;if(G.ok&&S&&S.inWorld)relock();if($('vn').classList.contains('on'))return;if(G.ok&&S.inWorld)hub();else if($('hub').classList.contains('on'))hub()}
/* Esc / back: from an app you opened on the phone, back to the phone; otherwise close */
function phoneBack(){const o=$('ov');if(cityOn()){if(o.dataset.app==='messages'&&CPH.thread&&innerWidth<=760){CPH.thread=null;return redraw()}if(o.dataset.app==='guides'&&PH.gd){PH.gd=null;return redraw()}if(o.dataset.app&&o.dataset.from==='phone'){o.classList.remove('mapov');phApp=null;drawPhone()}else closePhone();return}
 // a building's map backs out to the city; the city backs out to wherever you came from
 if(o.dataset.app==='map'){worldOpen('phone',MAPV.from==='phone'?'phone':'direct');return}
 if(o.dataset.app==='world'){if(WV.mode!=='phone'){worldClose();return}if(WV.from==='phone'){o.classList.remove('wmapov','mapov');phApp=null;phThread=null;drawPhone()}else closePhone();return}
 if(o.dataset.app&&o.dataset.from==='phone'){phApp=null;phThread=null;drawPhone()}else closePhone()}
const appsOn=()=>cityOn()?CPH.list():Object.keys(APPN).filter(a=>a==='postgame'?pgOpen():!APPU[a]||S.unl[APPU[a]]);
function appBadges(){if(cityOn())return CPH.badges();return{messages:S.msgs.filter(m=>!m.r).length,hearts:S.day>0?ROM.filter(sceneReady).length:0,jobs:S.day>0&&S.day<8?jobsToday().filter(j=>!j.done&&!j.seen).length:0,cases:S.day>0?Object.keys(MYST).filter(m=>S.unl.clues&&canSolve(m)).length:0}}
const nbOf=n=>n?`<i class="nb">${n}</i>`:'';
/* the city has its own apps on the same phone */
const appN=a=>cityOn()?CPH.N[a]:APPN[a],appI=a=>stk(cityOn()&&CPH.IC[a]||a);
function drawPhone(){const cty=cityOn();
 const nb=appBadges(),o0=objective();
 // beside the phone: the day, where you're meant to be, and your numbers
 const side=cty?CPH.side():`<div class="pnow"><p class="pnt">${S.day?SLOTT[S.slot]:'07:12'}</p><h2>${esc(S.epilogue?'The week after':S.day?DAYN[S.day]:'Two weeks before')}</h2><p class="pns">${S.epilogue||!S.day?esc(SLOTN[S.slot]||''):`${SLOTN[S.slot]}, day ${S.day} of 7`}</p>
  ${o0&&o0.t?`<p class="pngoal">${esc(o0.t)}</p>`:''}
  <div class="pnst">${hudStats().map(m=>`<div class="pnm">${stk(m.k)}<div><small>${m.n}</small><b>${esc(m.t)}</b>${m.p!==undefined?bar(m.p,m.c):''}</div></div>`).join('')}</div></div>`;
 const body=`<div class="home"><div class="clock">${cty?CT.hm():S.day?SLOTT[S.slot]:'07:12'}</div><div class="date">${esc(cty?CT.wd()+', '+PLAY.place():S.epilogue?'The week after':S.day?DAYN[S.day]+', day '+S.day:'Two weeks before')}</div><div class="grid">${appsOn().map(a=>`<button class="app" data-a="${a}">${appI(a)}${nbOf(nb[a])}<span class="nm">${appN(a)}</span></button>`).join('')}</div></div>`;
 ov(`<div class="pwrap">${side}<div class="phone"><div class="pbar"><span>${cty?esc(CPH.net()):S.day>0&&WD.reg!=='home'&&WD.reg!=='office'?'CTRL+ALT+NET':'HOME-WIFI'}</span><span class="bat"><b style="width:${cty?Math.round(CPH.batt()):Math.max(8,96-S.slot*15)}%"></b></span></div><div class="pbody">${body}</div><button class="phome" id="phome" aria-label="Close phone"></button></div></div>`);
 const o=$('ov');delete o.dataset.app;delete o.dataset.from;o.classList.remove('mapov','appov');o.classList.add('phoneov');updBlur();
 o.onclick=e=>{if(e.target===o||e.target.classList.contains('pwrap'))closePhone()};
 $('phome').onclick=closePhone;
 o.querySelectorAll('.app').forEach(b=>b.onclick=()=>openApp(b.dataset.a,true));
}
function openApp(k,fromPhone){if(cityOn()&&CPH.special(k))return;phApp=k;if(k==='map'){mapOpen(fromPhone);return}if(k==='postgame'){closeOv();$('ov').classList.remove('phoneov','mapov','appov');postgame('map','phone');return}drawApp(fromPhone===undefined?($('ov').dataset.from==='phone'):fromPhone)}
function drawApp(fromPhone){const k=phApp;
 const cty=cityOn(),html=(cty?CPH.A:APPS)[k](),nb=appBadges();
 // every other app is one tap away, down the side
 const dock=`<nav class="dock" aria-label="Apps">${appsOn().filter(a=>a!=='quit').map(a=>`<button class="dk ${a===k?'on':''}" data-dock="${a}" title="${appN(a)}" aria-label="${appN(a)}">${appI(a)}${nbOf(nb[a])}</button>`).join('')}</nav>`;
 const still=$('ov').dataset.app===k&&$('ov').querySelector('.bigapp:not(.bigmap)');
 const ds=$('ov').querySelector('.dock'),dsx=ds?[ds.scrollLeft,ds.scrollTop]:null;
 ov(`<div class="bigapp app-${k} ${still?'still':''}" style="--ac:${(cty?CPH.C:APPC)[k]}">${dock}<div class="bmain"><div class="mtop">${fromPhone?'<button class="pback" id="apb" aria-label="Back to the phone"></button>':'<span id="apb" hidden></span>'}${appI(k)}<b>${appN(k)}</b><span class="mclk">${esc(clockLabel())}</span><button class="pback px" id="apx" aria-label="Close"></button></div>${html}</div></div>`);
 const o=$('ov');o.dataset.app=k;o.dataset.from=fromPhone?'phone':'direct';o.classList.add('phoneov','mapov','appov');updBlur();
 $('apb').onclick=phoneBack;$('apx').onclick=closePhone;
 const dn=o.querySelector('.dock');if(dsx){dn.scrollLeft=dsx[0];dn.scrollTop=dsx[1]}else{const c=dn.querySelector('.on');if(c&&c.scrollIntoView)c.scrollIntoView({block:'nearest',inline:'center'})}
 dn.querySelectorAll('.dk').forEach(b=>b.onclick=()=>{if(b.dataset.dock===phApp)return;phThread=null;openApp(b.dataset.dock,o.dataset.from==='phone')});
 if(cty){if(CPH.AF[k])CPH.AF[k]();CPH.wire()}else if(APPS_AFTER[k])APPS_AFTER[k]();
}
const redraw=()=>drawApp($('ov').dataset.from==='phone');
const bar=(v,c)=>`<div class="bar"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></div>`;
const tabsH=(cur,list,attr)=>`<div class="atabs">${list.map(t=>`<button class="${cur===t[0]?'on':''}" data-${attr}="${t[0]}">${esc(t[1])}</button>`).join('')}</div>`;
const whereNow=g=>{const c=WCH.find(c=>c.id===g);if(!c||!c.on)return null;const a=areaAt(c.reg,c.x,c.z,c.y);return a&&AREAS[a]?AREAS[a].n:null};
/* which sticker an achievement is */
const ACHI={worked:'cash',rich:'cash',money500:'cash',shopper:'bag',perfect_gift:'bag',gifts5:'flowers',train:'map',office:'log',night_owl:'time',confess:'moth',keeper:'keys',seven:'keys',calls:'phone',undercroft:'moth',kernel:'game',ml_between:'game',ml_top:'game',vigil:'moth',openmic:'clout',stopped:'warn',doxxed:'exp',doxxed3:'exp',lowkey:'exp',ghostfoot:'exp',survivor:'exp',ctf_win:'end',dave:'what',broker:'clues',first_event:'calendar',events6:'calendar',talks5:'calendar',met5:'notes',met12:'notes',met_all:'notes',first_hang:'hang',tastes:'hang',maxlove:'hearts',cleared:'cases',decoy:'keys',nightcall:'phone',replay:'story',epilogue:'time',newgame:'move',hints5:'what',hints_all:'what',injected:'hang'};
const achIcon=k=>ACHI[k]||(k.startsWith('end_')?'end':k.startsWith('love')||k.startsWith('g_')?'hearts':k.startsWith('p_')||k.startsWith('w_')?'map':k.startsWith('s_')||k==='con_doors'?'end':k.startsWith('solve_')||k.includes('clue')||k.includes('solve')||k==='first_lead'?'clues':k.startsWith('skill_')?'skill':k.startsWith('clout_')?'clout':k.startsWith('hz_')?'warn':'star');
const APPS={
 /* ---- Favours: three small jobs a day, and how your stickers are coming along ---- */
 jobs(){const L=jobsToday(),got=Object.keys(META.moths||{}).length;L.forEach(j=>j.seen=1);const where=j=>JB[j.k].at&&JB[j.k].at(j);
  return`<div class="abody jobs">${L.length?`<p class="lead">Three a day, pinned up by whoever's stuck. They pay when they're done.</p><div class="jbl">${L.map((j,i)=>`<article class="jb ${j.done?'done':''}">${stk(JB[j.k].ic)}<div><h3>${esc(JB[j.k].t(j))}</h3><p>${esc(JB[j.k].d(j))}</p><small>${esc(JB[j.k].w)}</small></div><div class="jbp"><b>£${j.pay}</b>${j.done?'<span>Paid</span>':`${j.n>1?`<span>${j.c} of ${j.n}</span>`:''}${where(j)?`<button class="btn" data-jpin="${i}">Show me</button>`:''}`}</div></article>`).join('')}</div>`:EMPTY('jobs','Nothing on the board','New favours go up every morning of the con.')}
  <div class="jbm">${stk('moth')}<div><h3>${got} of ${STK40.length} moth stickers</h3><p>Somebody hides them where nobody looks. Every ten you find adds a bar of charge to signal sight.</p>${bar(got/STK40.length*100,'var(--butter)')}</div></div></div>`},
 /* ---- Messages: conversations, and texts you can answer ---- */
 messages(){
  const by={};S.msgs.forEach(m=>{(by[m.f]=by[m.f]||[]).push(m)});
  const ks=Object.keys(by).sort((a,b)=>S.msgs.lastIndexOf(by[b][by[b].length-1])-S.msgs.lastIndexOf(by[a][by[a].length-1]));
  if(!ks.length)return'<div class="abody">'+EMPTY('messages','No messages yet','When someone texts you, it lands here. Some of them will want a reply.')+'</div>';
  if(!phThread&&innerWidth>760)phThread=ks[0];
  const nm=k=>CH[k]?CH[k].name:k,av=k=>CH[k]?facePin(k):`<span class="face">${stk('messages')}</span>`;
  const list=ks.map(k=>{const L=by[k],last=L[L.length-1],un=L.filter(m=>!m.r).length,wait=L.some(m=>m.q&&m.ans===undefined);return`<button class="mthr ${phThread===k?'on':''}" data-f="${esc(k)}">${av(k)}<span class="mt"><b>${esc(nm(k))}</b><small>${last.me?'You: ':''}${esc(last.t)}</small></span>${un?`<i class="nb">${un}</i>`:wait?'<i class="nb q">?</i>':''}</button>`}).join('');
  let th='<div class="mempty">Pick a conversation.</div>';
  if(phThread&&by[phThread]){by[phThread].forEach(m=>m.r=1);hud();
   th=`<div class="mhead">${av(phThread)}<b>${esc(nm(phThread))}</b>${CH[phThread]&&ROM.includes(phThread)?`<small>${met(phThread)?stageOf(phThread)+', '+aff(phThread)+'/100':''}</small>`:''}</div><div class="mlog">`+
    by[phThread].map(m=>`<div class="bub ${m.me?'me':''}">${esc(m.t)}<small>${m.c?DAYN[m.c]+' '+SLOTN[m.s||0].toLowerCase():'Before the con'}</small></div>${m.q&&m.ans===undefined&&TEXTQ[m.q]?`<div class="mreply">${TEXTQ[m.q].replies.map((r,i)=>`<button class="ch" data-q="${S.msgs.indexOf(m)}" data-i="${i}">${esc(sub(r.t))}</button>`).join('')}</div>`:''}`).join('')+'</div>'}
  return`<div class="msgs ${phThread?'open':''}"><div class="mlist">${list}</div><div class="mview2">${innerWidth<=760&&phThread?'<button class="btn" id="mback">All conversations</button>':''}${th}</div></div>`},
 /* ---- Calendar: the week, today in detail, what you can do now ---- */
 calendar(){
  const d=PH.day!=null&&PH.day<=7?PH.day:S.day;
  const week=`<div class="cweek">${[0,1,2,3,4,5,6,7].map(i=>`<button class="cday ${i===d?'on':''} ${i<S.day?'past':''} ${i===S.day?'now':''}" data-d="${i}"><b>${i?DAYN[i].slice(0,3):'Before'}</b><small>${i===7?'Keynote':i?'Day '+i:'Two weeks out'}</small></button>`).join('')}</div>`;
  const rows=SLOTN.map((n,i)=>{let b=(DAYS[d]||[])[i];if(typeof b==='function')b=(d===S.day&&i===S.slot)?b():null;const B=b&&BEATS[b];
   const past=d<S.day||d===S.day&&i<S.slot,cur=d===S.day&&i===S.slot,log=(S.slog&&S.slog[d+':'+i])||[];
   let what='';if(B)what=past||S.done[b]?B.t:(d>S.day?'Something on':B.t);
   const free=(DAYS[d]||[])[i]!==undefined;
   const evs=Object.values(EVENTS).filter(e=>e.d===d&&e.s===i&&(!e.when||e.when()));
   return`<div class="cslot ${cur?'on':''} ${past?'past':''}"><div class="ct"><b>${n}</b><small>${SLOTT[i]}</small></div><div class="cc">${what?`<div class="cbeat ${S.done[b]?'done':''}">${esc(what)}</div>`:''}${log.filter(x=>!B||x!==B.t).map(x=>`<div class="clog">${esc(x)}</div>`).join('')}${evs.map(e=>`<div class="cev ${S.evs&&S.evs[e.id]?'done':''}">${esc(e.n)}<small>${esc(AREAS[e.w]?AREAS[e.w].n:'')}</small></div>`).join('')}${!past&&free&&!B?'<div class="cfree">Free</div>':''}${!past&&B&&!S.done[b]&&!B.adv&&d===S.day?'<div class="cfree">Then free</div>':''}${!free?'<div class="cfree">Nothing on</div>':''}</div></div>`}).join('');
  let now='';
  if(d===S.day){const b=curBeat();
   if(b)now=`<div class="cnow"><h3>${esc(beatStep(b).t||b.t)}</h3><p class="small">The green light shows where. Free time comes after.</p><button class="btn pri" id="cpin">Point me there</button></div>`;
   else if(isFree()){const ready=ROM.filter(sceneReady),leads=Object.keys(LEADS).filter(leadOpen);
    now=`<div class="cnow"><h3>The ${SLOTN[S.slot].toLowerCase()} is yours</h3><p class="small">One thing per part of the day. Walking, talking shop, gifts, shopping and your phone are free.</p>
    ${ready.length?`<h4>Ready for you</h4><div class="cppl">${ready.map(g=>`<button class="chip" data-who="${g}">${facePin(g)}<span>${CH[g].name}<small>${esc(whereNow(g)||'')}</small></span></button>`).join('')}</div>`:''}
    ${eventsNow().length?`<h4>On now</h4><div class="cppl">${eventsNow().map(e=>`<button class="chip" data-ev="${e.id}"><span>${esc(e.n)}<small>${esc(AREAS[e.w]?AREAS[e.w].n:'')}</small></span></button>`).join('')}</div>`:''}
    ${leads.length?`<h4>Open leads</h4><div class="cppl">${leads.map(k=>`<button class="chip" data-lead="${k}"><span>${esc(LEADS[k].n)}<small>${esc(AREAS[LEADS[k].w]?AREAS[LEADS[k].w].n:'')}</small></span></button>`).join('')}</div>`:''}
    <div class="row"><button class="btn" id="cwait">${S.slot===5?'Call it a night':'Let the '+SLOTN[S.slot].toLowerCase()+' go by'}</button></div></div>`}}
  return`<div class="abody">${week}<div class="cgrid"><div class="cday2"><h3>${d?DAYN[d]:'Two weeks before the con'}</h3>${rows}</div>${now?`<div class="cside">${now}</div>`:''}</div></div>`},
 /* ---- Hearts: everyone, and a full file on whoever you pick ---- */
 hearts(){
  const sel=PH.heart&&ROM.includes(PH.heart)?PH.heart:null;
  const card=g=>{const m=met(g),i=scn(g),lv=loved(g);return`<button class="hcard ${m?'':'unk'} ${sel===g?'on':''} ${lv?'love':''}" data-g="${g}" style="--hc:${CH[g].col}"><span class="hp">${head(lookOf(g),lv?'h':'n')}</span><b>${m?CH[g].name:'Not met'}</b>${m?`<small>${stageOf(g)}</small>`:''}${m?bar(aff(g),CH[g].col):''}${m&&sceneReady(g)?'<i class="nb">!</i>':''}</button>`};
  const grid=`<div class="hgrid">${ROM.map(card).join('')}</div>`;
  if(!sel)return`<div class="abody"><p class="lead">You've met ${ROM.filter(met).length} of ${ROM.length}.${ROM.filter(loved).length?` ${ROM.filter(loved).length} ${ROM.filter(loved).length===1?'is':'are'} in love with you.`:''}</p>${grid}</div>`;
  const g=sel,R=ROUTES[g],i=scn(g),m=met(g),why=sceneWhy(g),wn=whereNow(g);
  let file;
  if(!m)file=`<div class="hfile hunk" style="--hc:#8f7fc0"><div class="hbig">${por(lookOf(g),'n')}</div><div class="hinfo"><h3>Who's this?</h3><p>${esc(UNMET[g]?'Someone: '+UNMET[g]+'.':'Someone you haven\'t met.')}</p><p class="small">${esc(R.blurb)}</p>${wn?`<p>Seen around: ${esc(wn)}</p>`:''}</div></div>`;
  else{const steps=[];for(let k=1;k<R.n;k++){const done=i>k,next=i===k;steps.push(`<div class="hstep ${done?'done':''} ${next?'next':''}"><b>${k===R.n-1?'Last scene':'Scene '+k}</b><span>${done?esc((R.sum&&R.sum[k])||'Seen'):next?(why?esc(why):'Ready now'+(wn?', '+esc(wn):'')):'Not yet'}</span></div>`)}
   const chip=(t,c,x)=>`<span class="tchip ${c}" title="${x}">${t}</span>`;
   file=`<div class="hfile" style="--hc:${CH[g].col}"><div class="hbig">${por(lookOf(g),loved(g)?'h':'n')}</div><div class="hinfo"><h3>${CH[g].name}</h3><p>${esc(R.blurb)}</p>
   <div class="hmeter"><div class="hmh"><b>${stageOf(g)}</b><span>${aff(g)}/100</span></div><div class="hmb"><i style="width:${clamp(aff(g),0,100)}%"></i>${R.aff.slice(1).map((a,k)=>`<em style="left:${a}%" class="${aff(g)>=a?'got':''}" title="Scene ${k+1}"></em>`).join('')}</div></div>
   <p class="hnow">${wn?'Right now: '+esc(wn)+'.':'Not around right now.'}${S.hang[g+':'+S.day]?' You talked shop today.':''} ${warmToday(g)>=AFFCAP?'They\'ve had all of you they can take today.':'Room to get '+(AFFCAP-warmToday(g))+' closer today.'}${S.seenD&&S.seenD[g]?' Last together on '+DAYN[S.seenD[g]]+'.':''}</p>
   ${dating(g)&&!loved(g)?`<p class="hwarn">You're dating. Go a whole day without seeing them and they'll notice.</p>`:''}
   ${wn?`<button class="btn pri" id="hpin">Pin their location</button>`:''}
   <h4>How they like to spend time</h4><div class="chips">${Object.keys(TONES).map(t=>{const k=S.taste&&S.taste[g]&&S.taste[g][t];return chip(esc({quiet:'Quiet',fun:'Fun',bold:'Reckless',work:'The case'}[t]),k===1?'yes':k===-1?'no':k===0?'meh':'unk',esc(TONES[t]))}).join('')}</div>${S.thint&&S.thint[g]&&TASTE[g]?`<p class="small">“${esc(TASTE[g][4])}”</p>`:'<p class="small">Talk shop with them to learn more, or just try things.</p>'}
   <h4>Gifts</h4><div class="chips">${GIFTS.filter(i=>prefKnown(g,i)).sort((a,b)=>prefOf(g,b)-prefOf(g,a)).map(i=>{const v=prefOf(g,i);return chip(stk(i)+esc(ITEMS[i].n),v===2?'yes':v===1?'meh':v<0?'no':'unk',PREFW[v])}).join('')||'<span class="small">Nothing known yet. Give something, get closer, or ask around.</span>'}</div><p class="small">One gift a day each.${S.gifted[g]?' You\'ve given '+S.gifted[g]+'.':''}</p>
   <h4>Your story together</h4><div class="hsteps">${steps.join('')}</div></div></div>`}
  return`<div class="abody hsplit"><div class="hleft">${grid}</div><div class="hright"><button class="btn" id="hclose">Everyone</button>${file}</div></div>`},
 /* ---- Case board: a corkboard of mysteries, clues on strings, leads as sticky notes ---- */
 cases(){
  const ms=Object.keys(MYST).filter(m=>mystClues(m).length||Object.keys(LEADS).some(k=>LEADS[k].m===m&&leadOpen(k))||S.solved[m]);
  {let ch=0;META.mseen=META.mseen||{};for(const m of ms)if(!META.mseen[m]&&!S.replay){META.mseen[m]=1;ch=1}if(ch)saveMeta()}
  const tabs=tabsH(PH.ctab,[['board','Board'],['locker','Evidence locker'],['leads','All leads']],'ct');
  if(PH.ctab==='locker'){const by={};S.clues.forEach(c=>{(by[CLUE[c].m[0]]=by[CLUE[c].m[0]]||[]).push(c)});
   return tabs+`<div class="abody"><p class="lead">${S.clues.length} of ${Object.keys(CLUE).length} clues in the bag</p>${Object.keys(MYST).filter(m=>by[m]).map(m=>`<h4>${esc(MYST[m].n)}</h4><div class="cork small-cork">${by[m].map(c=>`<div class="pin"><b>${esc(CLUE[c].s)}</b><span>${esc(CLUE[c].t)}</span></div>`).join('')}</div>`).join('')||EMPTY('clues','No evidence yet','Look at things. Ask people. Read what they leave lying around.')}</div>`}
  if(PH.ctab==='leads'){const L=Object.keys(LEADS).filter(leadOpen);const done=Object.keys(S.leads);
   return tabs+`<div class="abody"><div class="cork">${L.map(k=>leadNote(k)).join('')||EMPTY('clues','No open leads','Clues turn into leads. Leads cost time, and some of them are risky.')}</div>${done.length?`<h4>Already followed up</h4><p class="small">${done.map(k=>esc(LEADS[k].n)).join(', ')}</p>`:''}</div>`}
  const sel=PH.case&&MYST[PH.case]?PH.case:ms[0];
  const side=`<div class="clist">${ms.map(m=>`<button class="cmys ${m===sel?'on':''} ${S.solved[m]?'ok':''}" data-m="${m}"><b>${esc(MYST[m].n)}</b><small>${S.solved[m]?'Solved':canSolve(m)?'Ready to solve':mystClues(m).length+' clue'+(mystClues(m).length===1?'':'s')}</small></button>`).join('')||''}</div>`;
  if(!sel)return tabs+`<div class="abody">${EMPTY('cases','Nothing on the board yet','The first thing you find out will go up here.')}</div>`;
  const M=MYST[sel],cl=mystClues(sel),n=cl.length,solvedM=S.solved[sel];
  const pos=cl.map((c,k)=>{const a=-Math.PI/2+(k+.5)/Math.max(1,n)*Math.PI*2,rx=36,ry=33;return[50+Math.cos(a)*rx,50+Math.sin(a)*ry]});
  const strings=cl.map((c,k)=>(PH.pick.includes(c)||solvedM&&M.ev.includes(c))?`<line x1="50" y1="50" x2="${pos[k][0]}" y2="${pos[k][1]}"/>`:'').join('');
  const board=`<div class="corkboard"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${strings}</svg><div class="qcard ${solvedM?'ok':''}"><small>${solvedM?'Solved':'The question'}</small><b>${esc(M.q)}</b>${solvedM?`<span>${esc(M.opts[M.a])}</span>`:''}</div>
   ${cl.map((c,k)=>`<button class="pin cl ${PH.pick.includes(c)?'on':''}" data-c="${c}" style="left:${pos[k][0]}%;top:${pos[k][1]}%;--r:${((k*37)%9)-4}deg"><b>${esc(CLUE[c].s)}</b><span>${esc(CLUE[c].t)}</span></button>`).join('')}</div>`;
  const leads=Object.keys(LEADS).filter(k=>LEADS[k].m===sel&&leadOpen(k));
  const solve=solvedM?'':n>=3?`<div class="csolve"><h4>Your answer</h4><div class="ans">${M.opts.map((o,i)=>`<button class="ch ${PH.ans===i?'on':''}" data-a="${i}">${esc(o)}</button>`).join('')}</div><p class="small">Pick an answer, and tap the three clues on the board that prove it. ${PH.pick.length} of 3 picked.</p><button class="btn pri" id="csolve" ${PH.ans!==null&&PH.ans!==undefined&&PH.ans!==false&&PH.pick.length===3?'':'disabled'}>Solve</button></div>`:'<p class="small">You need at least three clues before you can say anything.</p>';
  return tabs+`<div class="abody csplit">${side}<div class="cmain"><h3>${esc(M.n)}</h3>${board}${solve}${leads.length?`<h4>Leads</h4><div class="cork">${leads.map(leadNote).join('')}</div>`:''}</div></div>`},
 /* ---- Stats: ranks, exposure over the week, what's in your footprint, counters ---- */
 stats(){
  const ladder=k=>{const v=S[k],r=rankOf(v,k),X=RANKXP[k];return`<div class="sbox"><div class="sbh">${stk(k)}<div><small>${k==='skill'?'Skill':'Clout'}</small><h3>${RANKS[k][r]}</h3></div></div><div class="ladder">${RANKS[k].map((n,i)=>`<div class="rung ${i<=r?'got':''} ${i===r?'cur':''}"><span>${n}</span><small>${X[i]}</small></div>`).join('')}</div>${bar(X[r+1]?(v-X[r])/(X[r+1]-X[r])*100:100,k==='skill'?'var(--mint)':'var(--butter)')}<p class="small">${v} points. ${X[r+1]?(X[r+1]-v)+' more to '+RANKS[k][r+1]+'.':'That\'s the top.'}</p><p>${esc(rankPerk(k,r))}</p></div>`};
  const pk=S.expPeak||{};
  const chart=`<div class="sbox"><div class="sbh">${stk('exp')}<div><small>Exposure</small><h3>${S.exp} of 100</h3></div></div>${bar(S.exp,'var(--coral)')}<p class="small">It drops back to your Footprint, ${S.foot}, each morning. ${S.fails?'Doxxed '+S.fails+' time'+(S.fails>1?'s':'')+'.':'Never doxxed this run.'}</p>
   <div class="echart">${[1,2,3,4,5,6,7].map(d=>`<div class="ecol ${d===S.day?'now':''}"><em>${pk[d]!==undefined?pk[d]:''}</em><i style="height:${pk[d]||0}%"></i><small>${DAYN[d].slice(0,3)}</small></div>`).join('')}</div><p class="small">Highest Exposure each day.</p>
   <h4>Your footprint</h4>${(S.footLog||[]).filter(x=>x.v).map(x=>`<div class="fl ${x.v<0?'good':''}"><b>${x.v>0?'+':''}${x.v}</b><span>${esc(x.w||'')}</span><small>${x.d?DAYN[x.d]+' '+SLOTN[x.s].toLowerCase():'Before the con'}</small></div>`).join('')||'<p class="small">Nothing yet. Every post, photo and slip that makes you easier to find adds to it.</p>'}</div>`;
  const cnt=[['People met',ROM.filter(met).length+'/'+ROM.length],['In love',ROM.filter(loved).length],['Scenes seen',ROM.reduce((a,g)=>a+Math.max(0,scn(g)-1),0)],['Mysteries solved',baseMyst().filter(m=>S.solved[m]).length+'/'+baseMyst().length],['Keys',myKeys()+'/7'],['Clues',S.clues.length+'/'+Object.keys(CLUE).length],['Leads worked',Object.keys(S.leads).length],['Talks',S.talks||0],['Things done with your time',S.acts||0],['Money','£'+(S.money||0)]];
  return`<div class="abody"><div class="sgrid">${S.unl.skill?ladder('skill'):''}${S.unl.clout?ladder('clout'):''}${S.unl.exp?chart:''}<div class="sbox"><h3>This run</h3>${cnt.map(c=>`<div class="kv"><span>${c[0]}</span><b>${c[1]}</b></div>`).join('')}</div></div></div>`},
 /* ---- Story: your week so far ---- */
 story(){const by={};for(const e of S.sum)(by[e.d]=by[e.d]||[]).push(e);const ks=Object.keys(by).map(Number).sort((a,b)=>a-b);
  const d=PH.sday!==null&&by[PH.sday]?PH.sday:ks[ks.length-1];
  return ks.length?`<div class="atabs">${ks.map(k=>`<button class="${k===d?'on':''}" data-sd="${k}">${S.chaps&&S.chaps[k]&&CHAP[S.chaps[k]]?esc(CHAP[S.chaps[k]].t):k===0?'Prologue':'Day '+k}</button>`).join('')}</div><div class="abody sview"><div class="shero">${S.chaps&&S.chaps[d]&&CHAP[S.chaps[d]]?chBanner(S.chaps[d],{lite:1}):''}<div><p>${d===0?'Two weeks before':DAYN[d]}</p><h2>${S.chaps&&S.chaps[d]&&CHAP[S.chaps[d]]?esc(CHAP[S.chaps[d]].t):d===0?'Prologue':'Day '+d}</h2></div></div>${by[d].map(e=>`<div class="sent"><small>${d?SLOTN[e.s]:'Before'}</small><p>${esc(e.t)}</p></div>`).join('')}</div>`:'<div class="abody">'+EMPTY('story','Nothing written yet','Your week gets written up here as it happens, one part of the day at a time.')+'</div>'},
 /* ---- Achievements: across every run ---- */
 achieve(){const cat=k=>k.startsWith('end_')?'end':k.startsWith('love_')?'love':k.startsWith('solve_')||k.includes('clue')||k.includes('solve')||k==='first_lead'?'myst':k.startsWith('skill_')||k.startsWith('clout_')?'rank':'other';
  const all=achVis().filter(k=>ACHV.of(k).s==='con');if(PH.atab==='end'&&!pgOpen())PH.atab='all';const ks=all.filter(k=>PH.atab==='all'||cat(k)===PH.atab),got=all.filter(k=>META.ach[k]).length;
  return tabsH(PH.atab,[['all','All'],...(pgOpen()?[['end','Endings']]:[]),['love','Love'],['myst','Mysteries'],['rank','Ranks'],['other','Everything else']],'at')+`<div class="abody"><p class="lead">${got} of ${all.length}, across every run</p>${bar(got/all.length*100,'var(--butter)')}<div class="agrid">${ks.map(k=>{const on=!!META.ach[k],[an,ad,hid]=achShow(k);return`<div class="atile ${on?'on':''}">${stk(hid?'what':achIcon(k))}<b>${esc(an)}</b><small>${esc(ad)}</small></div>`}).join('')}</div></div>`},
 /* ---- Moth: the seven keys, Pam's old phones, and the countdown ---- */
 moth(){const keys=KEYS.map(k=>{const at=S.sh[k],mine=at==='me',known=keyKnown(k);
   const st=mine?'With you':!known?'You don\'t know who has this one':at==='gone'?'Gone':at==='owen'&&(k==='owen'||S.f.tilly_stolen&&k==='tilly'||S.f.tilly_conops&&k==='tilly'||S.f.marge_owen&&k==='marge')?'Owen has it':at===k?'Still with them':'Somewhere else now';
   return`<div class="mkey ${mine?'on':''} ${!known&&!mine?'unk':''}"><svg viewBox="0 0 32 40"><rect x="2" y="2" width="28" height="36" rx="4"/><path d="M16 14c-2-5-9-5-9-1 0 3 5 4 9 5 4-1 9-2 9-5 0-4-7-4-9 1z"/><circle cx="16" cy="28" r="2.4"/></svg><b>${esc(KEYN[k])} key</b><small>${esc(st)}</small>${known?`<em>${esc(KEYWHO[k])}</em>`:''}</div>`}).join('');
  const parts=S.day<3?0:S.day===3?(S.slot>=1?1:0):Math.min(4,S.day-3+(S.slot>=1?1:0));
  // hours to Sunday 16:00, from the part of the day (roughly: 9, 12, 15, 18, 22, 01)
  const HR=[9,12,15,18,22,25],left=Math.max(0,(7-S.day)*24+16-HR[clamp(S.slot,0,5)]),cd=S.day>7||S.epilogue?'Sent':left<=0?'Now':left>=48?Math.floor(left/24)+'d '+String(left%24).padStart(2,'0')+'h':left+'h';
  const PART=[['One','The game','part1','Wednesday, noon'],['Two','Why she went up','part2','Thursday, noon'],['Three','The roof','part3','Friday, noon'],['Four','The story','part4','Saturday, noon'],['Five','The names, and everything else',null,'Sunday, 16:00']];
  const partsH=PART.map(([n,t,c,w],i)=>{const sent=i<parts||(i===4&&(S.day>7||S.epilogue));const q=sent&&c&&CLUE[c]?CLUE[c].t:'';
   return`<div class="mpart ${sent?'on':''}"><span class="n">${n}</span><div><b>${sent?esc(t):'Not yet'}</b><small>${sent?(q?esc(q):'Sent'):esc(w)}</small></div></div>`}).join('');
  // the phones: what you've heard, and for the rest a line that points without telling
  const RID={2:'White, by a front desk, for guests who need something.',3:'Where a girl played the violin for money.',4:'On a desk you know, at a job you\'ve left for the week.',5:'Next to a till, under a napkin in a frame.',6:'Between two places, moving.',7:'Where it started.'};
  const calls=[1,2,3,4,5,6,7].map(n=>S.calls[n]?`<div class="mcall on"><span>${n}</span><div><b>${esc(CALLS[n][0].toUpperCase()+CALLS[n].slice(1))}</b><small>Heard</small></div></div>`:`<div class="mcall"><span>${n}</span><div><b>An old phone</b><small>${S.calls[1]?esc(RID[n]||''):'&nbsp;'}</small></div></div>`).join('');
  return`<div class="abody mothapp"><div class="mhead"><div><h3>${myKeys()} of 7 keys</h3><p class="small">Four opens the box: stop it, change it, or let it go. Three are worth nothing. Whoever holds four on Sunday decides.</p></div><div class="mcount"><b>${cd}</b><small>until Sunday, 16:00</small></div></div>
  <div class="mkeys">${keys}</div>
  <h4>What Pam has sent: ${parts} of 5</h4><div class="mparts">${partsH}</div>
  ${S.calls[1]?`<h4>Pam's old phones: ${callsHeard()} of 7</h4>${callsHeard()<7?'<p class="small">"I like old phones. Pick up the old ones."</p>':''}<div class="mcalls">${calls}</div>`:''}
  ${S.f.found_under?'<p class="small" style="margin-top:12px">The box is in the Undercroft, under the hotel: the old door in the plant room'+(S.f.fern_key?', or the cellar steps in the garden':'')+'.</p>':S.f.map?'<p class="small" style="margin-top:12px">Pam\'s map: a room under the Halcyon that isn\'t on any plan. "Where we started."</p>':''}</div>`},

 bag(){const e=Object.entries(S.inv).filter(([k])=>ITEMS[k]);
  const who=k=>ROM.filter(g=>met(g)&&prefKnown(g,k)&&prefOf(g,k)>0).sort((a,b)=>prefOf(b,k)-prefOf(a,k));
  return`<div class="abody"><div class="bcash">${stk('cash')}<b>£${S.money||0}</b><p class="small">The Con Store, Byte Café, the Halcyon Boutique, the bar in the evenings, Paper & Co at the station and Proof in the mornings all sell things. The info desk, Bea's bar and Proof all pay for a shift.</p></div><div class="bgrid">${e.length?e.map(([k,v])=>{const it=ITEMS[k],w=it.gear?[]:who(k);return`<div class="bitem">${stk(k)}${v>1?`<i class="nb">${v}</i>`:''}<b>${esc(it.n)}</b><small>${esc(it.d)}</small>${it.gear?'':`<div class="bwho">${w.length?w.map(g=>facePin(g,'h')).join('')+`<small>${w.map(g=>CH[g].name).join(', ')}</small>`:'<small>You haven\'t learned who loves it yet.</small>'}</div>`}</div>`}).join(''):EMPTY('bag','Nothing in your bag','Shops, shifts and people hand you things. Some of them make very good gifts.')}</div></div>`},
 saves(){return '<div class="abody"><div id="spanel"></div></div>'},
 log(){return`<div class="abody">`+(S.log.slice(-150).reverse().map(l=>`<div class="logl">${l[0]?`<b>${esc(l[0])}</b> `:''}${esc(l[1])}</div>`).join('')||EMPTY('log','Nothing in the log yet','Every line anyone says to you this run is kept here, newest first.'))+'</div>'},
 settings(){const vol=[['master','Master'],['music','Music'],['amb','Ambience'],['sfx','Effects']];
  return `<div class="abody"><div class="setg"><div class="set"><h3>Sound</h3>${vol.map(([k,n])=>`<label class="sl"><span>${n}</span><input type="range" min="0" max="100" step="1" value="${Math.round(SETTINGS.vol[k]*100)}" data-v="${k}" style="--p:${Math.round(SETTINGS.vol[k]*100)}%"><b>${Math.round(SETTINGS.vol[k]*100)}</b></label>`).join('')}
  <label class="ck"><input type="checkbox" id="stvo" ${SETTINGS.voices===false?'':'checked'}><span>Voices: a soft murmur while people talk, a different one for each of them</span></label>
  <label class="ck"><input type="checkbox" id="stspace" ${SETTINGS.space!==false?'checked':''}><span>Things nearby sound where they are (best with headphones)</span></label>
  </div><div class="set"><h3>Text</h3><p class="small">How fast lines are typed out.</p><div class="seg" id="ts">${[['.55','Slow'],['1','Normal'],['2.2','Fast'],['0','Instant']].map(([v,n])=>`<button data-t="${v}" class="${(S.fast?0:SETTINGS.textSpeed===undefined?1:SETTINGS.textSpeed)==v?'on':''}">${n}</button>`).join('')}</div>
  <h3>Graphics</h3><div class="seg" id="gq">${['low','medium','high'].map(q=>`<button data-q="${q}" class="${(G.q||'high')===q?'on':''}">${q[0].toUpperCase()+q.slice(1)}</button>`).join('')}</div>
  <p class="small">${G.q==='low'?'Simpler lighting, no glow. Best for older phones.':G.q==='medium'?'Full lighting and glow, lower resolution.':'Everything on, with antialiasing. The resolution drops automatically if frames get slow.'}</p>
  <label class="sl"><span>Field of view</span><input type="range" min="-12" max="24" step="2" value="${SETTINGS.fov||0}" id="stfov" style="--p:${((SETTINGS.fov||0)+12)/36*100}%"><b>${86+(SETTINGS.fov||0)}°</b></label>
  <label class="ck"><input type="checkbox" id="stdof" ${SETTINGS.dof!==false?'checked':''}><span>Soft focus behind whoever you\'re talking to</span></label>
  <h3>On the screen while you walk</h3><div class="seg" id="sthud">${[['quiet','Only what matters'],['full','Everything'],['off','Nothing']].map(([v,n])=>`<button data-h="${v}" class="${(SETTINGS.hud||'quiet')===v?'on':''}">${n}</button>`).join('')}</div><p class="small">${{quiet:'Things come out when they have something to say, and go away again. Tap the clock, or press Z, to see all of it.',full:'The goal, the map and your numbers stay where they are.',off:'Just the world. Somebody chasing you still counts as news.'}[SETTINGS.hud||'quiet']}</p>
  </div><div class="set"><h3>Controls</h3><label class="sl"><span>Look speed</span><input type="range" min="30" max="250" step="5" value="${Math.round(SETTINGS.sens*100)}" id="sens" style="--p:${Math.round((SETTINGS.sens*100-30)/220*100)}%"><b>${SETTINGS.sens.toFixed(2)}x</b></label>
  <label class="ck"><input type="checkbox" id="stbob" ${SETTINGS.bob===false?'':'checked'}><span>Head movement when you walk</span></label>
  <label class="ck"><input type="checkbox" id="stinv" ${SETTINGS.invy?'checked':''}><span>Invert looking up and down</span></label>
  <label class="ck"><input type="checkbox" id="strun" ${SETTINGS.togrun?'checked':''}><span>Press Shift once to run, instead of holding it</span></label>
  <label class="ck"><input type="checkbox" id="strum" ${SETTINGS.rumble!==false?'checked':''}><span>Controller rumble</span></label>
  <div class="row"><button class="btn" id="stfs">Full screen in the world: ${SETTINGS.nofs?'off':'on'}</button></div><p class="small">On: Esc opens and closes the phone and the mouse stays with the game (hold Esc to leave full screen). Off: after Esc, click or press any key to look around again.</p>
  <div class="row"><button class="btn" id="stlk">Capture the mouse: ${SETTINGS.nolock?'off (drag to look)':'on'}</button></div><p class="small">With capture off, the browser never shows its "press Esc to show your cursor" notice; you look around by dragging.</p>
  </div><div class="set"><h3>The keys</h3><div class="kv"><span>Walk</span><b>WASD or arrows</b></div><div class="kv"><span>Run</span><b>Shift</b></div><div class="kv"><span>Jump, and climb onto things</span><b>Space</b></div><div class="kv"><span>Crouch; while running, slide</span><b>C or Ctrl</b></div><div class="kv"><span>Look</span><b>Mouse</b></div><div class="kv"><span>Look closer</span><b>Right button</b></div><div class="kv"><span>Photo mode</span><b>O</b></div><div class="kv"><span>Use what you're pointing at</span><b>E</b></div><div class="kv"><span>Map</span><b>M</b></div><div class="kv"><span>Phone, and back out of an app</span><b>Esc or P</b></div><p class="small">On a controller: sticks to walk and look, A use, B crouch, X jump, Y phone, right trigger run, left trigger look closer, up for photo mode.</p><p class="small">On a touch screen: drag the left stick to walk, drag anywhere else to look, and tap the prompt to use things.</p>
  <p class="small">The game saves itself while you explore. Save slots and exporting are in the Saves app.</p><div class="row"><button class="btn" id="stdbg">Debug menu (F9)</button></div></div></div></div>`},
 quit(){return `<div class="abody"><div class="quitc"><h2>Leaving already?</h2><p>Your game autosaves right now, where you're standing. You can pick it up again with Load game.</p><div class="row"><button class="btn pri" id="stq">Quit to title</button><button class="btn" id="stqn">Not yet</button></div></div></div>`}
};
function leadNote(k){const L=LEADS[k],ok=!L.need||L.need();return`<div class="sticky r${L.risk}"><b>${esc(L.n)}</b><span>${esc(L.d)}</span><small>${esc(AREAS[L.w]?AREAS[L.w].n:L.w)}. ${['Safe','Some risk','Risky','Very risky'][L.risk]}.${ok?'':' You need '+esc(L.needT)+'.'}</small>${AREAS[L.w]?`<button class="btn" data-pinlead="${k}">Pin it</button>`:''}</div>`}
function pinArea(k){const A=AREAS[k];if(!A)return;S.wp={reg:A.reg,x:A.sp[0],z:A.sp[1],y:A.sp[3]||0};toast('Pinned: '+A.n,'var(--butter)')}
const APPS_AFTER={
 messages(){const o=$('ov');o.querySelectorAll('.mthr').forEach(b=>b.onclick=()=>{phThread=b.dataset.f;redraw()});
  if($('mback'))$('mback').onclick=()=>{phThread=null;redraw()};
  o.querySelectorAll('.mreply .ch').forEach(b=>b.onclick=()=>{const m=S.msgs[+b.dataset.q],r=TEXTQ[m.q].replies[+b.dataset.i];m.ans=+b.dataset.i;if(ROM.includes(m.f))seen(m.f);
   S.msgs.push({f:m.f,me:1,t:sub(r.t),c:S.day,s:S.slot,r:1});if(r.fx)fx(r.fx);if(r.a)S.msgs.push({f:m.f,t:sub(r.a),c:S.day,s:S.slot,r:1});save();redraw();
   const lg=o.querySelector('.mlog');if(lg)lg.scrollTop=1e6});
  const lg=o.querySelector('.mlog');if(lg)lg.scrollTop=1e6},
 calendar(){const o=$('ov');o.querySelectorAll('.cday').forEach(b=>b.onclick=()=>{PH.day=+b.dataset.d;redraw()});
  const w=$('cwait');if(w)w.onclick=()=>{closePhone();if(S.slot===5)return run([N('You call it a night.')],()=>endDay());run([N('You let the '+SLOTN[S.slot].toLowerCase()+' go by.')],()=>spend('wait'))};
  if($('cpin'))$('cpin').onclick=()=>{const t=beatTarget(curBeat());if(t){S.wp=null;toast('Follow the green light','var(--mint)')}closePhone()};
  o.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{const c=WCH.find(c=>c.id===b.dataset.who&&c.on);if(c){S.wp={reg:c.reg,x:c.x,z:c.z,y:c.y};toast('Pinned: '+CH[c.id].name,'var(--butter)')}closePhone()});
  o.querySelectorAll('[data-lead]').forEach(b=>b.onclick=()=>{pinArea(LEADS[b.dataset.lead].w);closePhone()});
  o.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{pinArea(EVENTS[b.dataset.ev].w);closePhone()})},
 hearts(){const o=$('ov');o.querySelectorAll('.hcard').forEach(b=>b.onclick=()=>{PH.heart=b.dataset.g;redraw()});if($('hclose'))$('hclose').onclick=()=>{PH.heart=null;redraw()};
  o.querySelectorAll('[data-jpin]').forEach(b=>b.onclick=()=>{const j=jobsToday()[+b.dataset.jpin],p=JB[j.k].at(j);if(p){S.wp=Object.assign({t:JB[j.k].t(j)},p);toast('Pinned: '+JB[j.k].t(j),'var(--butter)');closePhone()}});
 if($('hpin'))$('hpin').onclick=()=>{const c=WCH.find(c=>c.id===PH.heart&&c.on);if(c){S.wp={reg:c.reg,x:c.x,z:c.z,y:c.y};toast('Pinned: '+CH[c.id].name,'var(--butter)')}closePhone()}},
 cases(){const o=$('ov');
  o.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{PH.ctab=b.dataset.ct;redraw()});
  o.querySelectorAll('.cmys').forEach(b=>b.onclick=()=>{PH.case=b.dataset.m;PH.pick=[];PH.ans=null;redraw()});
  o.querySelectorAll('.pin.cl').forEach(b=>b.onclick=()=>{const c=b.dataset.c;if(PH.pick.includes(c))PH.pick=PH.pick.filter(x=>x!==c);else if(PH.pick.length<3)PH.pick.push(c);redraw()});
  o.querySelectorAll('.ans .ch').forEach(b=>b.onclick=()=>{PH.ans=+b.dataset.a;redraw()});
  o.querySelectorAll('[data-pinlead]').forEach(b=>b.onclick=()=>{pinArea(LEADS[b.dataset.pinlead].w);closePhone()});
  const sv=$('csolve');if(sv)sv.onclick=()=>{const m=PH.case||o.querySelector('.cmys.on').dataset.m;const ok=solveMyst(m,PH.ans,PH.pick.slice());PH.pick=[];PH.ans=null;
   const from=$('ov').dataset.from;
   ov(gEnd(ok?'cases':'what',ok?'Solved':'That doesn\'t hold up',ok?esc(MYST[m].n)+': '+esc(MYST[m].opts[MYST[m].a]):'The clues don\'t prove it, or the answer\'s wrong. You asked around while you were checking, and people noticed.',0,0,'cok'));$('ov').classList.remove('phoneov','mapov','appov');
   $('cok').onclick=()=>{closeOv();if(ok&&SC['solved_'+m]!==undefined){closePhone();run(scr('solved_'+m),hub)}else{phApp='cases';drawApp(from==='phone')}}}},
 story(){$('ov').querySelectorAll('[data-sd]').forEach(b=>b.onclick=()=>{PH.sday=+b.dataset.sd;redraw()})},
 achieve(){$('ov').querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{PH.atab=b.dataset.at;redraw()})},
 saves(){savesPanel($('spanel'),'phone',redraw)},
 settings(){$('ts').querySelectorAll('button').forEach(b=>b.onclick=()=>{S.fast=false;SETTINGS.textSpeed=+b.dataset.t;saveSettings();redraw()});$('stbob').onchange=e=>{SETTINGS.bob=e.target.checked;saveSettings()};$('stvo').onchange=e=>{SETTINGS.voices=e.target.checked;saveSettings();if(SETTINGS.voices&&typeof talkBlip==='function')for(let i=0;i<5;i++)setTimeout(()=>talkBlip('ellie'),i*95)};$('stfs').onclick=()=>{SETTINGS.nofs=!SETTINGS.nofs;saveSettings();if(SETTINGS.nofs){try{navigator.keyboard&&navigator.keyboard.unlock&&navigator.keyboard.unlock()}catch(e){}if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}else immersive();redraw()};$('stlk').onclick=()=>{SETTINGS.nolock=!SETTINGS.nolock;saveSettings();WD.noLock=!!SETTINGS.nolock;if(WD.noLock&&document.pointerLockElement){WD.selfUnlock=true;try{document.exitPointerLock()}catch(e){}}redraw()};$('stdbg').onclick=()=>{closeOv();dbgOpen()};
  $('ov').querySelectorAll('input[data-v]').forEach(r=>{r.oninput=()=>{const k=r.dataset.v;SETTINGS.vol[k]=r.value/100;r.style.setProperty('--p',r.value+'%');r.nextElementSibling.textContent=r.value;if(typeof applyVolumes==='function')applyVolumes()};r.onchange=()=>{saveSettings();if(r.dataset.v==='sfx'||r.dataset.v==='master')sfx('notify')}});
  $('ov').querySelectorAll('#sthud button').forEach(b=>b.onclick=()=>{SETTINGS.hud=b.dataset.h;saveSettings();redraw()});for(const[i,k,d]of[['stspace','space',1],['stdof','dof',1],['stinv','invy',0],['strun','togrun',0],['strum','rumble',1]])$(i).onchange=e=>{SETTINGS[k]=e.target.checked;saveSettings();if(k==='rumble')padRumble(.6,160)};
  const fv=$('stfov');fv.oninput=()=>{SETTINGS.fov=+fv.value;fv.style.setProperty('--p',((+fv.value+12)/36*100)+'%');fv.nextElementSibling.textContent=86+(+fv.value)+'°';G.forceFrame=true};fv.onchange=saveSettings;
  const sn=$('sens');sn.oninput=()=>{SETTINGS.sens=sn.value/100;sn.style.setProperty('--p',((sn.value-30)/220*100)+'%');sn.nextElementSibling.textContent=SETTINGS.sens.toFixed(2)+'x'};sn.onchange=saveSettings;
  $('gq').querySelectorAll('button').forEach(b=>b.onclick=()=>{SETTINGS.gfx=b.dataset.q;saveSettings();if(G.ok)setQuality(b.dataset.q);else G.q=b.dataset.q;redraw()})},
 quit(){$('stq').onclick=()=>{S.pos=[WD.reg,WD.x,WD.z,WD.yaw,WD.y];save();closeOv();$('ov').classList.remove('phoneov','mapov','appov');WD.active=false;titleScreen()};$('stqn').onclick=phoneBack}
};
