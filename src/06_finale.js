/* ============ HUB, SHOP, ROOM 1337, THE PLAN, ENDINGS, TITLE ============ */
function hub(){if(S&&S.city)return PLAY.hub();
 closeOv();$('ov').classList.remove('phoneov','mapov');S.resume=null;
 if(!G.ok){hub2d();return}
 placeChars();S.inWorld=1;S.pos=[WD.reg,WD.x,WD.z,WD.yaw,WD.y];save();show('world');WD.active=true;hud();updObjective();
 if(!WD.touch&&!locked())relock();
 const b=curBeat();if(b&&b.auto)setTimeout(()=>{if(WD.active&&curBeat()===b)startBeat(b)},350);
}
/* no WebGL: the week as a list of choices */
function hub2d(){
 closeOv();save();show('hub');hud();
 const b=curBeat(),free=isFree();
 const ready=ROM.filter(g=>met(g)&&scn(g)<ROUTES[g].n);
 const leads=Object.keys(LEADS).filter(leadOpen);
 $('hub').innerHTML=`<h2>${esc(clockLabel())}</h2><p class="sub">${esc(objective()?objective().t:'')}</p>
 ${b?`<button class="story" id="cont"><div><b>${esc(b.t)}</b><small>The story continues</small></div></button>`:''}
 ${free?`<div class="map">${ready.map(g=>`<button class="loc" data-g="${g}"><div class="thumb">${head(lookOf(g),'n')}</div><strong>${CH[g].name}</strong><span>${sceneReady(g)?'Ready':esc(sceneWhy(g)||'')}</span></button>`).join('')}
 ${leads.map(k=>`<button class="loc" data-l="${k}"><strong>${esc(LEADS[k].n)}</strong><span>${esc(MYST[LEADS[k].m].n)}</span></button>`).join('')}
 <button class="loc" data-a="talk"><strong>Catch a talk</strong><span>Skill</span></button><button class="loc" data-a="wait"><strong>${S.slot===5?'Sleep':'Let time pass'}</strong><span></span></button></div>`:''}`;
 if($('cont'))$('cont').onclick=()=>startBeat(b);
 $('hub').querySelectorAll('.loc').forEach(x=>x.onclick=()=>{if(x.dataset.g){const g=x.dataset.g;hangMenu(g,ROUTES[g].loc)}else if(x.dataset.l)leadStart(x.dataset.l);else if(x.dataset.a==='talk')attendTalk();else if(S.slot===5)endDay();else spend('wait')});
}
/* ---- the Con Store: see SHOPS ---- */
function shop(){shopOpen('constore')}
function vendor(){shopOpen('constore')}
/* ---- Room 1337 ---- */
function roomMenu(){
 run([{bg:'hotel'},{hide:1},{unlock:'room'},N('Room 1337. The minibar hums. The bed crunches. Your laptop waits.'),C(
  {t:'Hunt a bug bounty',hint:isFree()?'For money. Uses the '+SLOTN[S.slot].toLowerCase():curBeat()?blockedMsg():'Not now',then:()=>{bugBounty();Q=[];onDone=null;return[]}},
  {t:'Triage your inbox',hint:S.room['inbox'+S.day]?'Done today':'Free. A clean run lowers Exposure',if:()=>!S.room['inbox'+S.day],then:()=>{S.room['inbox'+S.day]=1;return[{game:'phish'}]}},
  {t:S.slot===5?'Go to bed':'Lie down for a while',hint:S.slot===5?'Ends the day':isFree()?'Uses the '+SLOTN[S.slot].toLowerCase()+'. Lowers Exposure by 10':'',if:()=>S.day>=1&&(isFree()||S.slot===5&&!curBeat()),then:()=>{if(S.slot===5){Q=[];onDone=null;endDay();return[]}restSlot();Q=[];onDone=null;return[]}},
  {t:'Look out of the window',then:()=>[N(pick(['The city glitters. Somewhere out there, Proof is closed for the night and the proving cabinet is humming to itself in the dark.','A pigeon on the ledge stares at you. You stare back. Neither of you blinks.','From up here, four thousand glowing badges look like fireflies.','Thirteen floors down, the garden. You don\'t look for long.']))]},
  {t:'Leave',then:[]})],hub);
}
/* ---- the plan: who does what at the keynote ---- */
GAMES.plan=(st,done)=>{
 const allies=ROM.concat(['dave']).filter(allyReady);
 const as={};
 const draw=()=>{
  const used=Object.values(as);
  const o0=$('ov').querySelector('.planc'),st0=o0?$('ov').scrollTop:0;
  ov(`<div class="card planc ${o0?'still':''}"><div class="shd"><div><h3>Who goes where</h3><p>One person per job. The right person in the right job holds, and someone you love holds harder. An empty job falls to you${rank('skill')>=3?', and your Skill can just about carry one':''}.</p></div><button class="btn pri" id="pgo">Lock it in</button></div>
  ${allies.length?'':'<p class="hwarn">Nobody is close enough to you yet to trust with this. You\'ll be doing it alone.</p>'}
  <div class="plan">${TASKS.map(t=>{const a=as[t.k],sc=taskScore(t,a),w=a?(sc>=3?'Strong':sc>=2?'Solid':'Shaky'):sc?'You, just about':'Nobody';return`<div class="task ${a?'has':''}" style="--hc:${a?CH[a].col:'#43307f'}"><div class="tface">${a?head(lookOf(a),sc>=3?'h':'n'):''}<span class="s${sc>=3?3:sc>=2?2:1}">${w}</span></div><div class="tinf"><h4>${t.n}</h4><p>${t.d}</p>${taskPlus(t.k)?`<p class="tplus">${taskPlus(t.k)}</p>`:''}<div class="tpick">${allies.map(g=>`<button class="chip ${a===g?'on':''}" data-t="${t.k}" data-g="${g}" ${used.includes(g)&&a!==g?'disabled':''} title="${CH[g].name}" aria-label="${CH[g].name}">${facePin(g)}<span>${CH[g].name}</span></button>`).join('')}</div></div></div>`}).join('')}</div></div>`);
  $('ov').scrollTop=st0;
  $('ov').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{const t=b.dataset.t,g=b.dataset.g;if(as[t]===g)delete as[t];else as[t]=g;draw()});
  $('pgo').onclick=()=>{S.assign={...as};S.pscore=TASKS.reduce((s,t)=>s+taskScore(t,as[t.k]),0);closeOv();done()};
 };draw();
};
const taskOf=k=>S.assign&&S.assign[k];
const taskOK=k=>{const t=TASKS.find(t=>t.k===k);return taskScore(t,taskOf(k))>=2};
/* how well Sunday holds: positions, plus what you actually know */
function finaleScore(){let s=S.pscore||0;
 for(const m of['m1','m5','m6','m7','m8'])if(S.solved[m])s+=2;
 if(S.f.marge_turned)s+=2;if(S.f.linda_stage)s+=2;if(S.f.tilly_stage)s+=1;if(S.f.dave_told)s+=1;
 return s}
const keynoteScore=finaleScore;
/* the ending: early exits and the roof set S.f.end; otherwise what happened at the box, or didn't */
function endingKey(){
 if(S.f.end)return S.f.end;
 if(S.f.sold)return'acquired';
 const c=S.f.box;
 if(c)return{keep:'newmoth',let:'release'}[c]||c;
 if(S.f.box_wiped)return S.f.owen_taken?'testimony':'buried';
 return'release'}
/* the ending's scenes: what happened, then the night with whoever you love, then the card */
function goEnd(){const k=endingKey();S.endK=k;return scr('end_'+k)}
/* who you love most, for the ending card's face */
function choosePartner(){const L=ROM.filter(loved);if(!L.length)return null;return L.sort((a,b)=>aff(b)-aff(a))[0]}
function finishEnding(k){
 S.ending=k;S.inWorld=0;WD.active=false;if(typeof vcShow==='function')vcShow(false);if(typeof updBlur==='function')updBlur();META.ends[k]=1;META.runs=(META.runs||0)+1;saveMeta();const learned=typeof recordEnding==='function'&&!S.replay?recordEnding(k):[];ach('end_'+k);if(!S.fails)ach('survivor');if(S.foot<=5)ach('ghostfoot');
 LS.set(slotKey('auto'),'');
 const E=ENDINFO[k],seen=Object.keys(META.ends).length;
 const who=ROM.filter(loved);const face=S.partner||choosePartner();
 const tierN={true:'The true ending',good:'Ending',mixed:'Ending',bad:'Bad ending',secret:'Secret ending'}[E[2]];
 const stat=(n,of,t)=>`<div><b>${n}${of?`<small>/${of}</small>`:''}</b><span>${t}</span></div>`;
 const X=SAGA.BY.con.ends[k],lk=!S.replay&&WEEK.ended(k),kp=S.replay||X.go?null:SAGA.kept(),h0=S.h;
 ov(`<div class="endc ${face?'':'solo'}">${face?`<div class="endface" style="--hc:${CH[face].col}">${por(lookOf(face),E[2]==='bad'?'d':'h')}</div>`:''}<div class="endin"><p class="endk">${tierN}, number ${ENDORDER.indexOf(k)+1} of ${ENDORDER.length}</p><h2>${esc(E[0])}</h2><p class="endd">${esc(E[1])}</p>
 <div class="endstats">${stat(seen,ENDORDER.length,'endings found')}${stat(who.length,0,'in love')}${stat(baseMyst().filter(m=>S.solved[m]).length,baseMyst().length,'mysteries solved')}${stat(myKeys(),7,'keys')}${stat(S.clues.length,0,'clues')}</div><p class="endr">${RANKS.skill[rank('skill')]} at the keyboard, ${RANKS.clout[rank('clout')]} in the room.</p>
 ${S.replay?'':`<div class="ecarry"><h4>${X.go?'If you carry on from here':'This run ends here'}</h4><ul>${X.say.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`}
 <div class="row">${S.replay?'':X.go?'<button class="btn pri" id="eH">Carry on in the world</button>':kp?`<button class="btn pri" id="eK">${esc(SAGA.keptName(kp))}</button>`:''}${S.replay?'':`<button class="btn ${X.go||kp?'':'pri'}" id="eN">Start again from the beginning</button>`}<button class="btn ${S.replay?'pri':''}" id="eT">Title screen</button></div>
 ${learned.length?`<div class="ehints"><h4>You learned something for next time</h4>${learned.map(h=>`<p class="hint ${h.riddle?'riddle':''}">${esc(h.t)}</p>`).join('')}<p class="small">Your hints are kept in the Postgame, on the title screen.</p></div>`:''}</div></div>`);
 {const o=$('ov');o.classList.add('endov');o.style.setProperty('--ec',typeof TIERC!=='undefined'&&TIERC[E[2]]||'#ff5d73')}
 $('eT').onclick=()=>{$('ov').classList.remove('endov');closeOv();titleScreen()};if($('eH'))$('eH').onclick=()=>{if(lk){$('ov').classList.remove('endov');closeOv();return WEEK.home()}$('eT').onclick();setTimeout(()=>{TS.pressed=true;titleStage('menu');titleCarry()},60)};
 if($('eN'))$('eN').onclick=()=>{$('eT').onclick();RUNP.fromTop(h0)};if($('eK'))$('eK').onclick=()=>{const s=SAGA.again();if(s){$('ov').classList.remove('endov');closeOv();PLAY.resume(s)}};
 if(k==='sender'||k==='source'){META.loopClosed=1;saveMeta()}
}
/* ---- title: choose a file, then play ---- */
function achPct(m){m=m||META;const all=Object.keys(ACH).length;return all?Math.round(Object.keys(m.ach||{}).filter(k=>ACH[k]).length/all*100):0}
function startPrologue(){
 beatBusy=false;
 if(!WD.touch&&window.THREE)tryLock();
 initWorld(()=>{S.day=0;S.slot=0;S.wakeAt='flat';snapDay();if(G.ok){S.inWorld=1;teleportArea('flat')}hub()});
}
