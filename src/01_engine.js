/* ============ CHARACTERS ============ */
const CH={
 ellie:{name:'Ellie',col:'#ffb38a',skin:'#f3d2bc',hair:'#7a4a2c',style:'wavy',eye:'#5d7a3a',outfit:'apron',oc:'#e9a9a0',acc:['bandana','flour']},
 nyx:{name:'Nyx',col:'#ff3fa4',skin:'#f1d3c4',hair:'#1d1726',streak:'#ff3fa4',style:'bob',eye:'#e0315b',outfit:'jacket',oc:'#2a2530',acc:['choker']},
 ada:{name:'Ada',col:'#8affc1',skin:'#7a4a32',hair:'#24160f',style:'puffs',eye:'#6b4426',outfit:'hoodie',oc:'#ff8a3d',acc:['glasses']},
 priya:{name:'Priya',col:'#7cc4ff',skin:'#b07a5a',hair:'#140f12',style:'ponytail',eye:'#3d2a1c',outfit:'blazer',oc:'#3f526a',acc:['phones']},
 juno:{name:'Juno',col:'#ff8fc8',skin:'#fbe0d6',hair:'#ff8fc8',style:'twin',eye:'#9b59ff',outfit:'jacket',oc:'#efeaff',acc:['catears']},
 kit:{name:'Kit',col:'#2bf0ff',skin:'#f6d9c6',hair:'#3b2a4f',style:'pixie',eye:'#6a4fb3',outfit:'tee',oc:'#2d2d3a',acc:['freckles','earring']},
 kitc:{name:'Kit',col:'#2bf0ff',skin:'#f6d9c6',hair:'#2bd9e8',style:'hipony',eye:'#6a4fb3',outfit:'armor',oc:'#1c2133',acc:['visor','freckles']},
 rin:{name:'Rin',col:'#c9b6ff',skin:'#f7e0d4',hair:'#d8c6ff',style:'fluffy',eye:'#4fb3c4',outfit:'hoodie',oc:'#ffd1e6',acc:['bandaid','catclip','choker2']},
 bea:{name:'Bea',col:'#ff9a5c',skin:'#f5d6c4',hair:'#c2532b',style:'bun',eye:'#4d7a5c',outfit:'vest',oc:'#f2f2f2',acc:['freckles','earring']},
 mira:{name:'Mira',col:'#cfd8ff',skin:'#ecdfd9',hair:'#e3e7f0',brow:'#9aa3b5',style:'long',eye:'#8c96a8',outfit:'turtle',oc:'#17151c',acc:['clip']},
 ellie2:{name:'Ellie',col:'#ffb38a',skin:'#f3d2bc',hair:'#7a4a2c',style:'wavy',eye:'#5d7a3a',outfit:'cardigan',oc:'#f1e3c8',inn:'#c8504a',acc:['beret'],lower:{t:'skirt',c:'#3d4a6a',l:'#3d4a6a',s:'#6a3a2a',boot:1}},
 rin2:{name:'Rin',col:'#c9b6ff',skin:'#f7e0d4',hair:'#d8c6ff',style:'fluffy',eye:'#4fb3c4',outfit:'hoodie',oc:'#ffd1e6',acc:['bandaid','catclip','choker2']},
 saoirse:{name:'Saoirse',col:'#e8a35c',skin:'#f4d8c6',hair:'#a0482a',style:'curly',eye:'#4a7a5a',outfit:'trench',oc:'#b59a6a',acc:['freckles','pencil'],lower:{t:'pants',c:'#2a2a34',s:'#5a3a2a',boot:1}},
 sunny:{name:'Sunny',col:'#ffe066',skin:'#6a4430',hair:'#f2e6b8',brow:'#2a1a10',style:'buzz',eye:'#3a2a1a',outfit:'hivis',oc:'#2a2a34',acc:['radio','earring'],lower:{t:'pants',c:'#2f3440',s:'#1a1a1a',boot:1}},
 tilly:{name:'Tilly',col:'#9fe3c0',skin:'#f6dccb',hair:'#9fe3c0',brow:'#6a8a7a',style:'braids',eye:'#7a5a3a',outfit:'overalls',oc:'#f0e6d8',acc:['goggles','bandaid'],lower:{t:'pants',c:'#6a8ab0',s:'#f4f4f4'}},
 petra:{name:'Petra',col:'#ff7a3c',skin:'#efd2bd',hair:'#1a1418',style:'hipony',eye:'#5a6a8a',outfit:'tank',oc:'#3a4a5a',acc:['grease','earring'],lower:{t:'pants',c:'#3a4a5a',s:'#1a1a1a',boot:1}},
 astrid:{name:'Astrid',col:'#a8d8ff',skin:'#f8e4d8',hair:'#f1e6c8',brow:'#c8b48a',style:'braid',eye:'#6aa0c8',outfit:'cardigan',oc:'#2a3a6a',inn:'#e9e3da',acc:['roundglasses','stars'],lower:{t:'long',c:'#6a5342',l:'#2a2c4a',s:'#4a3020',boot:1,y1:700,fl:7,btns:'#f0cf82'}},
 yuki:{name:'Yuki',col:'#3aa0ff',skin:'#f3d9c4',hair:'#14141c',streak:'#3aa0ff',style:'shag',eye:'#3a2a2a',outfit:'varsity',oc:'#c0283a',acc:['headphones'],lower:{t:'shorts',c:'#23232f',s:'#f4f4f4',sock:'#1a1a24',sockY:640,band:'#3aa0ff',sq:{acc:'#c0283a',hi:1},y1:530,loose:.1}},
 vesper:{name:'Vesper',col:'#d64a5a',skin:'#efd0c0',hair:'#7a1a22',style:'waves',eye:'#6a4a2a',outfit:'gown',oc:'#141018',acc:['pearls','mole','lips'],lower:{t:'long',c:'#141018',s:'#7a1024',shoe:'heel'}},
 delphine:{name:'Delphine',col:'#9ab4d8',skin:'#f2dccd',hair:'#e8d29a',brow:'#b89a6a',style:'chignon',eye:'#7a8a9a',outfit:'blazer',oc:'#1f2a44',acc:['studs','lips2'],lower:{t:'skirt',pencil:1,c:'#1f2a44',l:'#e2c6b4',s:'#12121a',shoe:'heel',y1:590}},
 noor:{name:'Noor',col:'#5ac8a0',skin:'#c9946e',hair:'#1d4a3a',style:'hijab',eye:'#4a3020',outfit:'blazer',oc:'#6a4a3a',acc:['glasses'],lower:{t:'long',c:'#33303c',s:'#2a1a14',y1:806,fl:4,shoe:'flat'}},
 fern:{name:'Fern',col:'#8ac86a',skin:'#efcfb4',hair:'#6a4a2a',style:'loose',eye:'#5a7a3a',outfit:'garden',oc:'#e9e0c8',acc:['sunhat','dirt'],lower:{t:'pants',c:'#6a5240',s:'#4e6a3e',boot:1,sq:{lace:0}}},
 wren:{name:'Wren',col:'#ff6a5a',skin:'#e8bf9a',hair:'#d8b878',brow:'#9a7a4a',style:'wavyshort',eye:'#3a6a8a',outfit:'hoodie',oc:'#d0302a',acc:['whistle','freckles'],lower:{t:'shorts',c:'#1a2a4a',s:'#f4f4f4',sock:'#fbf7f0',sockY:722,band:'#d0302a',stripe:'#fbf7f0',y1:504,sq:{acc:'#d0302a'}}},
 pia:{name:'Pia',col:'#c89ae8',skin:'#d9a888',hair:'#2a1a14',style:'curly',eye:'#5a3a24',outfit:'coat',oc:'#4a5a4a',acc:['beanie','scarf'],lower:{t:'pants',c:'#2a2a34',s:'#3a2a1a',boot:1}},
 pam:{name:'Pam',col:'#b8d8a8',skin:'#e9c3a6',hair:'#5a5a5a',brow:'#3a3a3a',style:'bob',streak:'#5a5a5a',eye:'#4a5a3a',outfit:'cardigan',oc:'#5a6a4a',inn:'#e9e3da',acc:['glasses','earring'],lower:{t:'pants',c:'#2a2a34',s:'#2a1a10'}},
 krall:{name:'Silas Krall',col:'#8a8f9a',skin:'#e6c4a8',hair:'#6a6a70',style:'buzz',eye:'#5a6a7a',outfit:'suit',oc:'#1a1c22',acc:['scar','stubble'],lower:{t:'pants',c:'#1a1c22',s:'#0d0d10'}},
 pike:{name:'Graham Pike',col:'#b8a88a',skin:'#efc8a8',hair:'#8a8070',style:'slick',eye:'#4a5a4a',outfit:'suit',oc:'#4a4a3a',acc:['glasses','tie'],lower:{t:'pants',c:'#4a4a3a',s:'#2a1a10'}},
 owen:{name:'Owen Pryce',col:'#c8b08a',skin:'#efcfb4',hair:'#7a5a3a',style:'short',eye:'#4a5a3a',outfit:'cardigan',oc:'#6a5a4a',inn:'#e9e3da',acc:['beard','glasses'],lower:{t:'pants',c:'#3a3a44',s:'#2a1a10'}},
 ashgrove:{name:'Mr Ashgrove',col:'#c8ccd8',skin:'#ecd0bc',hair:'#d8dce4',style:'slick',eye:'#8a9aa8',outfit:'suit',oc:'#2a2a2e',acc:['tie'],lower:{t:'pants',c:'#2a2a2e',s:'#0d0d10'}},
 jonah:{name:'Jonah',col:'#a89a8a',skin:'#c99878',hair:'#2a1a14',style:'curly',eye:'#4a3020',outfit:'hoodie',oc:'#4a4a3a',acc:['beard'],lower:{t:'pants',c:'#2a2a34',s:'#3a2a1a'}},
 dave:{name:'Dave',col:'#9be36b',skin:'#f0c8a8',hair:'#8a5a2b',style:'short',eye:'#555',outfit:'hoodie',oc:'#3a7d44',acc:['shades']},
 davex:{name:'Dave',col:'#9be36b',skin:'#f0c8a8',hair:'#8a5a2b',style:'short',eye:'#5a6a3a',outfit:'hoodie',oc:'#3a7d44',acc:[]},
 victor:{name:'Victor Hale',col:'#b0b6c3',skin:'#e8c7ad',hair:'#9aa0aa',style:'slick',eye:'#3a4a5a',outfit:'suit',oc:'#2c3140',acc:['stubble','tie']},
 linda:{name:'Linda',col:'#d9d4cc',skin:'#e8c7ad',hair:'#5a3a2a',style:'bob',streak:'#5a3a2a',eye:'#3a4a5a',outfit:'blazer',oc:'#4a5a7a',acc:['glasses']},
 gary:{name:'Gary',col:'#9be36b',skin:'#f0c8a8',hair:'#c2532b',style:'short',eye:'#4a6a3a',outfit:'tee',oc:'#6a7a5a',acc:['freckles']},
 hart:{name:'DS Hart',col:'#a8b4c8',skin:'#8a5b42',hair:'#4a4644',style:'buzz',eye:'#3a2418',outfit:'suit',oc:'#565a66',acc:['stubble','tie'],lower:{t:'pants',c:'#3a3c46',s:'#1a1410'}},
 nell:{name:'Nell',col:'#f0a07a',skin:'#e8bf9a',hair:'#c9a05e',brow:'#8a6434',style:'wavyshort',eye:'#3a6a8a',outfit:'hoodie',oc:'#4a6a8a',acc:['freckles'],lower:{t:'pants',c:'#3a4a6a',s:'#e8e4dc'}},
 marge:{name:'Marge',col:'#ffd166',skin:'#c98f6e',hair:'#d4d4d4',style:'bun',eye:'#4a3a2a',outfit:'hoodie',oc:'#6b4f8a',acc:['glasses','earring']}
};
const ROM=['ellie','nyx','ada','priya','juno','kit','rin','bea','mira','saoirse','sunny','tilly','petra','astrid','yuki','vesper','delphine','noor','fern','wren','pia','linda'];
const DK='#1a1220';
const PC={};
/* ---------- drawn art from the character creator (art/chars/<look>.js, made by tools/artprep.js) ----------
   A look without its own art borrows its base character's until it gets some (Ellie's cardigan, Kit's armour).
   Expressions that haven't been made yet fall back: angry → neutral, teary → worried. */
const ARTBASE={ellie2:'ellie',kitc:'kit',davex:'dave',rin2:'rin'},ARTEX={a:'n',d:'b'};
/* looks the game draws itself (01a_*.js) even though there's an art file for them; build.py leaves their files out of the page */
const DRAWN=['ellie','ellie2'];
function artOf(id){if(DRAWN.includes(id))return null;const A=window.ART||{};return A[id]||A[ARTBASE[id]]||null}
/* ============ STATE ============ */
let S;
/* device-wide settings (volume, graphics, look speed), separate from save files */
const SETTINGS=(()=>{const d={vol:{master:.85,music:.6,amb:.75,sfx:.8},gfx:null,sens:1,fast:false};try{const o=JSON.parse(localStorage.getItem('opsec_settings')||'{}');return Object.assign(d,o,{vol:Object.assign(d.vol,o.vol||{})})}catch(e){return d}})();
const saveSettings=()=>{try{localStorage.setItem('opsec_settings',JSON.stringify(SETTINGS))}catch(e){}};
let CURBG=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const save=()=>{if(S&&S.city)return PLAY.save();if(PROF&&!(S&&S.hz))LS.set(slotKey('auto'),JSON.stringify(S))};
const endsSeen=()=>{try{return JSON.parse(LS.get('opsec2_endings')||'[]')}catch(e){return[]}};
const $=id=>document.getElementById(id);
const sub=t=>String(t).replace(/\{=([^}]*)\}/g,(m,e)=>{const r=ev(e);return r===undefined||r===false?'':r}).replace(/\{h\}/g,S?S.h:'you').replace(/\{H\}/g,S?S.h.toUpperCase():'YOU');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function toast(t,c){const tb=$('toasts');while(tb.children.length>=4)tb.firstChild.remove();const d=document.createElement('div');d.className='toast';if(c&&c!=='var(--ink)')d.style.setProperty('--c',c);d.textContent=t;tb.appendChild(d);setTimeout(()=>d.remove(),3100)}
/* the HUD. Day and time stay up; your numbers only come out for a few seconds when they change
   (Exposure stays out once it's past 60). The phone's home screen always has all of them. */
const HUDM={s:null,v:{},t:{}};
function hudStats(){if(S.city)return PLAY.stats();const rk=k=>{const v=S[k],r=rankOf(v,k),a=RANKXP[k][r],b=RANKXP[k][r+1];return[r,b?Math.round((v-a)/(b-a)*100):100]},ms=[];
 if(S.unl.skill){const[r,p]=rk('skill');ms.push({k:'skill',n:'Skill',v:S.skill,t:RANKS.skill[r],p,c:'var(--mint)'})}
 if(S.unl.clout){const[r,p]=rk('clout');ms.push({k:'clout',n:'Clout',v:S.clout,t:RANKS.clout[r],p,c:'var(--butter)'})}
 if(S.unl.exp)ms.push({k:'exp',n:'Exposure',v:S.exp,t:S.exp+'/100',p:S.exp,c:'var(--coral)',hot:S.exp>=60});
 if(S.unl.money||S.unl.cred)ms.push({k:'cash',n:'Cash',v:S.money||0,t:'£'+(S.money||0)});
 if(S.unl.keys&&typeof myKeys==='function')ms.push({k:'keys',n:'Moth keys',v:myKeys(),t:myKeys()+' of 7'});
 return ms}
function hud(){
 if(!S)return;
 $('when').innerHTML=S.city?PLAY.when():S.epilogue?`The week after<span class="t">${SLOTN[S.slot]}</span>`:S.ending?'Epilogue':S.day===0?'Prologue<span class="t">Two weeks earlier</span>':`${DAYN[S.day]}<span class="t">${SLOTN[S.slot]}, day ${S.day}</span>`;
 const el=$('meters'),now=performance.now(),ms=hudStats();
 if(HUDM.s!==S){HUDM.s=S;HUDM.v={};HUDM.t={};el.innerHTML=''}
 for(const m of ms){let e=el.querySelector(`[data-m="${m.k}"]`);
  if(!e){e=document.createElement('div');e.className='m';e.dataset.m=m.k;e.innerHTML=stk(m.k)+'<div><small></small><span></span>'+(m.p!==undefined?'<b><i></i></b>':'')+'</div>';el.appendChild(e)}
  if(HUDM.v[m.k]!==undefined&&HUDM.v[m.k]!==m.v)HUDM.t[m.k]=now+4600;HUDM.v[m.k]=m.v;
  e.querySelector('small').textContent=m.n;e.querySelector('span').textContent=m.t;const i=e.querySelector('i');if(i){i.style.width=m.p+'%';i.style.background=m.c}
  e.classList.toggle('hot',!!m.hot);e.classList.toggle('on',!!m.hot||(HUDM.t[m.k]||0)>now)}
 clearTimeout(HUDM.w);const nx=Math.min(...Object.values(HUDM.t).filter(t=>t>now));if(isFinite(nx))HUDM.w=setTimeout(hud,nx-now+30);
 const pb=$('phoneBtn');pb.style.display='block';const un=S.msgs.some(m=>!m.r);if(pb.dataset.u!==String(un)){pb.dataset.u=un;pb.innerHTML=stk('phone')+'<span class="kn">P</span>'+(un?'<span class="dot"></span>':'')}
}
function show(id){document.body.classList.toggle('inworld',id==='world');if(id!=='title'&&typeof titleCamOn==='function'){titleCamOn(false);if(typeof titleCast==='function')titleCast(false)}if(id==='title'&&typeof vcShow==='function')vcShow(false);setTimeout(updBlur,0);document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));$('hud').style.display=id==='title'?'none':'flex';$('gl').style.display=(id!=='title'&&S&&S.inWorld&&G.ok)?'block':'none';if(id!=='world'){WD.active=false;if((id==='title'||id==='hub')&&document.pointerLockElement){WD.selfUnlock=true;try{document.exitPointerLock()}catch(e){}}}}

/* ============ VN ENGINE ============ */
let Q=[],onDone=null,typing=null,full='',waiting=false;
const BG={carriage:'Quarterline, Coach B',con:'CTRL+ALT+CON',lock:'Lockpick Village',ctf:'CTF Room',soc:'Blue Team Village',stream:'CyberJuno, live',hotel:'Room 1337',roof:'Rooftop',dawn:'Rooftop, 5:52 AM',stage:'Main Stage',keynote:'Closing keynote',vendor:'Vendor Hall',party:'The 0xFF afterparty',void:'█████',flat:'Your flat',bakery:'Proof, the bakery',office:'Brindle & Co, IT helpdesk',train:'Platform 4',cos:'Cosplay Hall',chill:'Chill-out Lounge',bar:'The hotel bar',lobby:'Hotel lobby',undercroft:'The Undercroft, 2006'};
function setBG(k){const w=typeof worldBG==='function'&&worldBG(k);const cls='bg '+(w?'bg-dim':'bg-'+(BG[k]?k:'con'));if($('bg').className!==cls){$('bg').className=cls;$('bg').classList.add('bgin')}CURBG=k;if(typeof cutClass==='function')cutClass();const sg=BG[k]||(typeof AREAS!=='undefined'&&AREAS[k]?AREAS[k].n:'');$('sign').textContent=sg;$('sign').style.display=sg?'block':'none';if(w&&G.ok)G.forceFrame=true}
/* does switching to this background move us somewhere else? (then fade through black) */
function bgChanges(k){if(k===CURBG||!$('vn').classList.contains('on'))return false;
 if(S&&S.inWorld&&G.ok&&typeof bgArea!=='undefined'&&bgArea(k)){const cur=areaAt(WD.reg,WD.x,WD.z,WD.y);return !(cur&&(AREAS[cur].bg===k||bgArea(k)===cur))}
 return !!$('txt').textContent}
function fadeScene(fn){if(window.__test){fn();return}const f=$('fade');if(typeof sfx==='function')sfx('whoosh');f.classList.add('on');setTimeout(()=>{fn();setTimeout(()=>f.classList.remove('on'),90)},300)}
function updBlur(){const vn=$('vn').classList.contains('on'),o=$('ov').classList.contains('on');document.body.classList.toggle('talking',!!(S&&S.inWorld&&G.ok&&(vn||o)));document.body.classList.toggle('busyov',o&&!$('ov').classList.contains('phoneov'))}
function run(steps,done){closeOv();clearPor();$('txt').textContent='';$('who').textContent='';/* out in the city the place you are standing in stays behind the talk */if(S&&S.city&&S.inWorld&&G.ok){$('bg').className='bg bg-dim';$('sign').style.display='none';G.forceFrame=true}show('vn');hud();if(typeof musicCue==='function')musicCue('auto');Q=steps.slice();onDone=done;next()}
function next(){
 $('chs').innerHTML='';$('vn').style.removeProperty('--lift');
 if(S.exp>=100&&!S.ending&&!S.failing&&S.day>0){S.failing=1;Q=[];onDone=null;clearPor();failDay();return}
 if(!Q.length){if(typeof cutSet==='function'&&WD.cut)cutSet(null);if(typeof musicCue==='function'&&!S.ending)musicCue('auto');if(typeof tapeHiss==='function')tapeHiss(false);const d=onDone;onDone=null;if(d)d();return}
 const st=Q.shift();
 if(typeof st==='function'){const r=st();if(Array.isArray(r))Q.unshift(...r);return next()}
 if(st.bg&&!st._f&&bgChanges(st.bg)){const s2=Object.assign({},st,{_f:1});fadeScene(()=>{Q.unshift(s2);next()});return}
 if(st.bg){setBG(st.bg);if(st.t===undefined&&st.n===undefined)return next()}
 if(st.fx){fx(st.fx);if(st.t===undefined&&st.n===undefined)return next()}
 if(st.hide){clearPor();return next()}
 if(st.msg){addMsg(st.msg[0],st.msg[1]);return next()}
 if(st.tp){if(G.ok&&S.inWorld)teleportArea(st.tp);return next()}
 if(st.cut!==undefined){if(typeof cutSet==='function')cutSet(st.cut);return next()}
 if(st.unlock)return unlock(st.unlock,next);
 if(st.chapter!==undefined)return chapterCard(st.chapter,next);
 if(st.choice)return choose(st.choice);
 if(st.game){if(S.replay)return next();return GAMES[st.game](st,()=>next())}
 if(st.end)return finishEnding(st.end);
 say(st);
}
function say(st){
 const who=st.w,box=$('txt');
 if(typeof cutSpeaker==='function'&&WD.cut){if(who&&CH[who])(WD.cut.x=WD.cut.x||{})[who]=st.x||'n';cutSpeaker(who&&CH[who]?who:null)}
 box.className='';
 const pw=$('who').textContent;
 if(who&&CH[who]){if(!st.keep&&!(typeof cutOn==='function'&&cutOn()))setPor(lookOf(who),st.x);$('who').textContent=st.as||CH[who].name;$('who').style.background=CH[who].col}
 else if(who==='whisper'){clearPor();$('who').textContent='Whisper';$('who').style.background='var(--coral)';box.className='whisper'}
 else if(who==='wh1sper'){clearPor();$('who').textContent='Wh1sper';$('who').style.background='#c0102a';box.className='whisper wh1'}
 else if(who==='moth'){setPor('pam','n');$('por').classList.add('rec');$('who').textContent='Pam, recorded';$('who').style.background='#b8d8a8';box.className='moth'}
 else if(who==='think'){$('who').textContent='';box.className='think'}
 else if(who==='me'){$('who').textContent=S.h;$('who').style.background='var(--butter)'}
 else if(who==='sms'){$('who').textContent=sub(st.from);$('who').style.background='var(--mint)';box.className='sms'}
 else if(who){const pc=st.np&&typeof cityOn==='function'&&cityOn()&&STREET.folkPic(who);if(pc)folkPor(who,pc);else if(st.np)clearPor();$('who').textContent=who;$('who').style.background='var(--lilac)'}
 else{$('who').textContent='';box.className='narr'}
 // the box takes a little of the speaker's colour
 $('vn').style.setProperty('--sp',who&&CH[who]?CH[who].col:who==='whisper'||who==='wh1sper'?'#c0102a':who==='moth'?'#6f9a62':'#43307f');
 if(who!=='moth')$('por').classList.remove('rec');
 if(typeof tapeHiss==='function')tapeHiss(who==='moth');
 $('por').classList.toggle('dim',!(who&&(CH[who]||$('por').dataset.id===who))&&who!=='think'&&who!=='me'&&who!=='moth');
 if($('who').textContent!==pw){const w=$('who');w.classList.remove('pop');void w.offsetWidth;w.classList.add('pop')}
 const bx=$('box');if(!bx.classList.contains('up')){bx.classList.add('up')}
 full=sub(st.t!==undefined?st.t:st.n);box.textContent='';waiting=true;$('nexti').style.visibility='hidden';
 S.log.push([$('who').textContent,full]);if(S.log.length>120)S.log.shift();
 if(S.fast||SETTINGS.textSpeed===0||window.__test){box.textContent=full;return doneTyping()}
 // the whole line is laid out from the start (the part still to come is invisible), so words never jump to the next
 // line half-typed; it hesitates where a person would, and mouths move while it's being said
 const shown=document.createElement('span'),rest=document.createElement('span');rest.style.visibility='hidden';box.append(shown,rest);
 const spk=!!(who&&CH[who]),spd=(SETTINGS.textSpeed||1)*(who==='wh1sper'?.6:1.9);let i=0,hold=0,tk=0;clearInterval(typing);
 typing=setInterval(()=>{tk++;if(hold>0){hold--;if(spk&&hold>4)$('por').classList.remove('talk');return}
  const p=Math.floor(i);i+=spd;const j=Math.min(full.length,Math.floor(i));for(let k=p;k<j;k++){const c=full[k],nx=full[k+1];if(nx!==undefined&&/[\s"\u201d]/.test(nx)){if(/[.!?]/.test(c)){hold=11;i=k+1;break}if(/[,;:]/.test(c)){hold=5;i=k+1;break}}}
  const e=Math.min(full.length,Math.floor(i));shown.textContent=full.slice(0,e);rest.textContent=full.slice(e);
  if(spk&&tk%6===0)$('por').classList.toggle('talk',!hold&&!$('por').classList.contains('talk'));
  if((spk||who==='moth')&&tk%5===0&&!hold&&typeof talkBlip==='function')talkBlip(spk?who:'pam');
  if(e>=full.length)doneTyping()},16);
}
/* eyes blink: every few seconds, sometimes twice */
/* everyone whose picture is up blinks now and then: in conversations, behind counters, on the phone */
const LIVEP='#por,.cface.por,.hbig';
(function blinkLoop(){setTimeout(()=>{if(!document.hidden)for(const P of document.querySelectorAll(LIVEP)){if(!P.firstElementChild||P.id!=='por'&&Math.random()<.4)continue;const b=d=>{P.classList.add('blink');setTimeout(()=>P.classList.remove('blink'),d)};b(120);if(Math.random()<.18)setTimeout(()=>b(100),260)}blinkLoop()},1900+Math.random()*3600)})();
/* a mouth that moves for as long as it takes to say this */
function mouthFor(P,t){if(!P)return;let n=Math.min(26,Math.round(String(t||'').length/4.5));clearInterval(P.$m);P.$m=setInterval(()=>{if(!P.isConnected||--n<0){clearInterval(P.$m);P.classList.remove('talk');return}P.classList.toggle('talk',Math.random()<.62&&!P.classList.contains('talk'))},105)}
function doneTyping(){clearInterval(typing);typing=null;$('por').classList.remove('talk');$('txt').textContent=full;$('nexti').style.visibility='visible'}
$('phoneBtn').onclick=e=>{e.stopPropagation();if(S)phone()};
/* choices sit just above the text box however tall it is; on an upright phone whoever's talking moves up out of their way */
function chFit(){const vn=$('vn'),b=$('box').getBoundingClientRect(),c=$('chs').getBoundingClientRect(),up=innerHeight>innerWidth&&innerWidth<900;vn.style.setProperty('--boxtop',Math.round(innerHeight-b.top+22)+'px');
 vn.style.setProperty('--lift',up&&c.height?Math.round(clamp(c.height-innerHeight*.15,0,innerHeight*.2))+'px':'0px')}
addEventListener('resize',()=>{if($('chs')&&$('chs').children.length)chFit()});
function tapBox(){
 if($('chs').children.length||$('ov').classList.contains('on')||$('card').classList.contains('on'))return;
 if(typing){doneTyping();return}
 if(waiting){waiting=false;if(typeof sfx==='function')sfx('advance');next()}
}
/* portraits: a new speaker slides in, an expression change just swaps */
function setPor(id,x){const P=$('por'),html=por(id,x);$('vn').classList.add('haspor');if(P.dataset.id===id&&P.firstElementChild){const was=P.dataset.x||'n',now=x||'n';P.firstElementChild.outerHTML=html;P.dataset.x=now;if(now!==was&&P.firstElementChild&&!window.__test)P.firstElementChild.classList.add('re','re-'+now);return}
 P.dataset.id=id;P.dataset.x=x||'n';P.innerHTML=html;const el=P.firstElementChild;if(el){el.classList.add('enter')}}
/* somebody from the city, who has a figure rather than a set of faces */
function folkPor(id,svg){const P=$('por');$('vn').classList.add('haspor');if(P.dataset.id===id)return;P.dataset.id=id;P.dataset.x='n';P.innerHTML=svg;const e=P.firstElementChild;e.classList.add('folk');if(!window.__test)e.classList.add('enter')}
function clearPor(){const P=$('por');P.dataset.id='';$('vn').classList.remove('haspor');const el=P.firstElementChild;if(!el){return}P.innerHTML=''}
$('box').addEventListener('click',tapBox);
$('box').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tapBox()}});
function choose(opts){
 waiting=false;
 const list=opts.filter(o=>!o.if||o.if());
 $('nexti').style.visibility='hidden';
 $('chs').innerHTML=list.map((o,i)=>`<button class="ch" style="--i:${i}" data-i="${i}"><span class="kn">${i+1}</span>${esc(sub(o.t))}${o.hint?`<small>${esc(o.hint)}</small>`:''}</button>`).join('');
 chFit();
 $('chs').querySelectorAll('.ch').forEach(b=>b.onclick=e=>{
  e.stopPropagation();const o=list[+b.dataset.i];
  $('chs').innerHTML='';
  S.log.push(['›',sub(o.t)]);
  if(o.fx)fx(o.fx);
  if(o.then)Q.unshift(...(typeof o.then==='function'?o.then():o.then));
  next();
 });
}
const N=t=>({n:t}),L=(w,x,t)=>({w,x,t}),W=t=>({w:'whisper',t}),ME=t=>({w:'me',t}),T=(w,t)=>({w,t}),SMS=(from,t)=>({w:'sms',from,t}),C=(...o)=>({choice:o}),FX=e=>({fx:e});
const CHAT=t=>({w:'Chat',t});

/* ============ OVERLAYS / SYSTEMS ============ */
/* NB: the overlay is shared by minigames, tutorials and the phone. Any click handler the phone puts on the
   backdrop must not survive into a minigame, or clicking beside the card closes the game mid-story. */
function ov(html){const o=$('ov');o.onclick=null;o.innerHTML=html;o.classList.add('on');o.scrollTop=0;updBlur();return o}
function closeOv(){const o=$('ov');o.onclick=null;o.classList.remove('on','endov','ctrov');document.body.classList.remove('ctron');o.innerHTML='';updBlur()}
const TUT={
 aff:['Affection','Your choices change how people feel about you. Hearts float up when they do. Spending time together moves you closer: Met, Acquaintance, Friend, Close, Dating, and finally In love. Each person has a story of their own, and it ends with a scene that is only for the two of you.'],
 skill:['Skill','Real knowledge, earned by learning, answering honestly and doing the work. It builds in ranks, from Script Kiddie to Elite. Some people, and some doors, only open to a high enough rank.'],
 clout:['Clout','Hype: big claims said confidently, being seen, being talked about. It builds in ranks, from Nobody to Legend. Some people love it. Others can smell it from across the room. A little of it opens doors that skill can\'t.'],
 exp:['Exposure','How findable you are today. Oversharing, bad clicks and getting caught somewhere you shouldn\'t be all add to it. It drops back each morning to your Footprint, the leaks you can never take back. If it hits 100, you\'re doxxed and the day starts again.'],
 phone:['Phone','Your phone holds everything: Messages, a Log of past dialogue and Settings. More apps unlock as you go. A red dot means something new. Tap Phone at the top, or press P.'],
 notes:['More apps','Your phone now has a Calendar (what today holds), Hearts (everyone you\'ve met and how close you are), Stats, Story (your week so far), Achievements and the Map. Press P, or M for the map.'],
 move:['Walking around','Walk with WASD or the arrow keys, or drag the stick on the left. Look with the mouse, or drag anywhere else on a touch screen. When something can be used, a prompt appears: press E or tap it. Hold Shift (or push the stick all the way) to run. Esc or P opens your phone and frees the mouse.'],
 map:['The map','Press M for the map. Drag to look around, scroll or pinch to zoom, tap a room you\'ve visited to fast travel. A green light in the world, and a green star on the map, mark where the story wants you.'],
 time:['Time','Each day has six parts: Morning, Midday, Afternoon, Evening, Night and Late night. Time only moves when you do something that takes it. Some parts of the day belong to the story: the green light shows where. The rest are yours: spend each one with someone, on a lead, at a talk, or however you like. Walking, talking, shopping and your phone are free. You can\'t do everything. Choose.'],
 hang:['Spending time','Walk up to someone and choose Spend time to use the current part of the day with them. Their next scene needs them to like you enough, and sometimes it needs the right day, or enough Skill or Clout. Talking shop is free, once a day each.'],
 money:['Money','Brindle pays a per diem every morning. You can earn more from bug bounties on your laptop, minigames, the CTF, and shifts (the info desk, the hotel bar, Proof). Shops are spread around: the Con Store, the Byte Café, the hotel boutique, the bar, the station kiosk. Gifts are ordinary things, and everyone feels differently about each one. You find out by giving, by getting closer, or by asking the wrong people.'],
 keys:['The seven keys','Pam split one key into seven moth badges. Any four of them open the Mothbox: stop it, change it, or open it early. Three are worth nothing. Your phone has a new app, Moth: who holds each key, as far as you know, and which of Pam\'s old phones you\'ve answered. Whoever holds four on Sunday decides. Make sure it isn\'t him.'],
 room:['Room 1337','Your hotel room. The laptop runs bug bounties for money, and the bed ends the day. Your phone can call it a night from anywhere.'],
 clues:['The case board','Pam didn\'t fall, and that isn\'t the only lie in this building. Clues go onto the case board in your phone. Leads there cost time, and some are risky. When you have the evidence, pick the answer and the three clues that prove it. Get it wrong and people notice you asking.']
};
function unlock(k,cb){
 if(S.unl[k]){cb();return}
 S.unl[k]=1;hud();
 const t=TUT[k];
 if(typeof sfx==='function')sfx('unlock');
 ov(`<div class="card tut">${stk({aff:'hearts',exp:'exp',money:'cash'}[k]||k)}<h3>${t[0]}</h3><p>${t[1]}</p><div class="row"><button class="btn pri" id="tutok">Got it</button></div></div>`);
 $('tutok').onclick=()=>{closeOv();cb()};
}
function chapterCard(n,cb){
 const c=$('card');const k=typeof n==='number'&&typeof chapterStart==='function'?chapterStart(n):null;c.classList.toggle('chap',!!k);
 if(k){const C=CHAP[k],dc=DAYCARD[n]||[];
  // a chapter: its banner across the screen, slowly drifting, and the name over the bottom of it
  c.innerHTML=`<div class="chcard"><div class="chb">${chBanner(k,{card:1})}</div><div class="chtx"><div class="chk"><b>${esc(CHN[C.n]||'')}</b>${esc(DAYN[n||0])}</div><h2 style="--lw:${Math.max(...C.t.split(' ').map(w=>w.length))}">${esc(C.t)}</h2><p class="chd">${esc(C.d)}</p>${dc[2]?`<p class="chs">${esc(dc[2])}</p>`:''}</div><div class="tap">${WD&&WD.touch?'Tap':'Press any key'} to continue</div></div>`}
 else{const t=typeof n==='object'?n:DAYCARD[n];c.innerHTML=`<div class="dcard"><p class="chk"><b>${esc(t[0])}</b></p><h2>${esc(t[1])}</h2><p class="chd">${esc(t[2]||'')}</p></div><div class="tap">${WD&&WD.touch?'Tap':'Press any key'} to continue</div>`}
 c.classList.add('on');c.dataset.at=performance.now();clearPor();if(typeof sfx==='function')sfx('chapter');
 c.onclick=()=>{c.onclick=null;const f=$('fade');f.style.transition='none';f.classList.add('on');void f.offsetWidth;c.classList.remove('on');cb();
  if(typeof G!=='undefined'&&G.ok)G.forceFrame=true;
  requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{f.style.transition='';f.classList.remove('on')},60)))};
}
/* a text that wants an answer: TEXTQ[key] = {t, replies:[{t, fx, a (their reply)}]}. Answer it in Messages. */
function textQ(from,key){const q=TEXTQ[key];if(!q||S.f['tq_'+key])return;S.f['tq_'+key]=1;S.msgs.push({f:from,t:sub(q.t),c:S.day,s:S.slot,r:0,q:key});if(S.unl.phone){toast((CH[from]?CH[from].name:from)+' texted. They want a reply','var(--mint)');if(typeof sfx==='function')sfx('notify')}hud()}
function addMsg(from,t){S.msgs.push({f:from,t:sub(t),c:S.day,s:S.slot,r:0});if(S.unl.phone){toast((CH[from]?CH[from].name:from)+' texted you','var(--mint)');if(typeof sfx==='function')sfx('notify')}hud()}
