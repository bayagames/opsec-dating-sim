/* ============ TITLE ============
   Three beats. Boot: the convention is built and lit (the first time, that's a real wait; after that it's cached).
   Press any key: the logo over a slow camera tour of the empty con at dusk. The menu: the logo glides up into the
   corner and the options come in down the left, big, one after another. Everything on it works with the mouse,
   the arrow keys and Enter, and Esc goes back.
   Views: files (choose a save file) · main · name (your handle) · load (your saves). The camera itself is titleCam
   (09c_cut.js); the 3D loop draws it while the title is up. */
const TS={stage:'boot',view:'main',pressed:false,t0:0,boot:null,focus:{}};
const TPLACE={plaza:'Arrival Plaza',hallA:'Main Stage, Hall A',foyer:'The Foyer',courtyard:'The Courtyard',vendor:'Expo Hall',skygarden:'Sky Garden',conroof:'The Roof'};
const TSLOT=['Morning','Morning','Afternoon','Afternoon','Evening','Night'];
function titleScreen(){
 show('title');closeOv();const t=$('title');
 if(!$('heads').children.length){const fl=['ellie2','nyx','ada','priya','juno','kitc','rin','bea','mira','saoirse','sunny','tilly','petra','astrid','yuki','vesper','delphine','noor','fern','wren','pia'],ex=['h','s','h','n','h','s','b','s','n','s','h','b','h','n','s','s','n','n','h','h','n'];
  $('heads').innerHTML=fl.map((g,i)=>`<span>${head(g,ex[i])}</span>`).join('')}
 // the test harness and machines without WebGL skip straight to the menu, over a drawn background
 if(window.__test){TS.pressed=true;t.classList.add('flat')}
 titleStage(TS.pressed?'menu':'boot');
 titleView(PROF?'main':'files');
 if(!TS.pressed)titleBoot();else titleCamOn(G.ok);
}
/* the logo's lines change alignment and size between stages; measure them before and after and glide each one
   from where it was (FLIP), so nothing jumps before it moves */
/* ---------- the cast on the right ----------
   One at a time and big: head to about the knees, filling the right of the screen. The whole cast in a random order
   (a new one each visit), each stepping in from the right and out to the left. The one on screen
   smiles now and then. Sizes follow the art, so taller characters stand taller. */
const TC={on:false,t:null,i:0,el:null,smile:null};
const TCH=150; // Ellie's head-to-toe height in vh: tall enough that the bottom of the screen cuts her off at the knees
function tcFig(id){const A=typeof artOf==='function'&&artOf(id),d=document.createElement('div');d.className='tc';d.dataset.id=id;const inn=document.createElement('div');inn.className='tcin';inn.style.setProperty('--bd',(-Math.random()*6).toFixed(2)+'s');d.appendChild(inn);
 if(A){const k=TCH/3078,b=A.body,W=b[2]*k,H=(A.foot-A.top)*k;inn.style.width=W+'vh';inn.style.height=H+'vh';
  const img=new Image();artReady(A).then(u=>img.src=u);img.alt='';img.style.cssText=`left:0;top:${(b[1]-A.top)*k}vh;width:${W}vh;height:${b[3]*k}vh`;inn.appendChild(img);
  if(A.face&&A.ex.h){const f=new Image();f.src=A.ex.h;f.alt='';f.className='tcface';f.style.cssText=`opacity:0;left:${(A.face[0]-b[0])*k}vh;top:${(A.face[1]-A.top)*k}vh;width:${A.face[2]*k}vh;height:${A.face[3]*k}vh`;inn.appendChild(f)}
  // taller characters' heads sit higher (Ellie's at the top margin)
  d.style.setProperty('--lift',((A.foot-A.top)/3078-1)*TCH+'vh')}
 else{const k=TCH/800,hs=hScale(id);inn.style.width=SPUW*k+'vh';inn.style.height=800*hs*k+'vh';inn.innerHTML=fullSVG(id,'n',1)+fullSVG(id,'h',1);[...inn.children].forEach((sv,i)=>{sv.removeAttribute('width');sv.removeAttribute('height');sv.style.cssText=`position:absolute;left:0;top:${-(SPF-800*hs)*k}vh;width:${SPUW*k}vh;height:${SPU*k}vh`;sv.classList.add(i?'tcface':'tcbase')});// (big hair and hats need room above the head)
  d.style.setProperty('--lift',Math.min((hs-1)*TCH,{fern:-7,pia:-5,sunny:1,vesper:4}[id]??5.5)+'vh')}
 return d}
function tcPool(){const a=[...ROM];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function titleCast(on){const box=$('tcast');if(!box)return;
 if(!on){TC.on=false;clearInterval(TC.t);clearInterval(TC.smile);return}
 if(TC.on)return;TC.on=true;box.querySelectorAll('.tc').forEach(e=>e.remove());TC.pool=tcPool();TC.i=0;
 const next=delay=>{const el=tcFig(TC.pool[TC.i++%TC.pool.length]);box.appendChild(el);void el.offsetWidth;setTimeout(()=>el.classList.add('s0'),delay);TC.el=el;box.parentNode.style.setProperty('--cc',(CH[el.dataset.id]||{}).col||'#ff5d73')};
 next(450);
 TC.t=setInterval(()=>{if(document.hidden)return;const old=TC.el;old.classList.remove('s0');old.classList.add('gone');setTimeout(()=>{old.remove();if(TC.on)next(60)},760)},10000);
 TC.smile=setInterval(()=>{const f=TC.el&&TC.el.querySelector('.tcface');if(!f||document.hidden)return;const b=TC.el.querySelector('.tcbase');f.style.opacity=1;if(b)b.style.opacity=0;setTimeout(()=>{f.style.opacity=0;if(b)b.style.opacity=1},2600)},6500)}
// a little parallax with the mouse
addEventListener('mousemove',e=>{const t=$('title');if(!t||!t.classList.contains('on')||TS.stage!=='menu')return;const c=$('tcast');if(!c)return;c.style.setProperty('--px',((e.clientX/innerWidth-.5)*-18).toFixed(1)+'px');c.style.setProperty('--py','0px')});
function titleStage(s){const t=$('title'),L=$('tlogo'),prev=t.dataset.stage;
 const kids=[...L.children],flip=prev&&prev!=='boot'&&prev!==s&&t.classList.contains('on');
 const first=flip?kids.map(k=>k.getBoundingClientRect()):null;
 TS.stage=s;t.dataset.stage=s;
 if(flip){L.style.transition='none';L.getAnimations().forEach(a=>a.cancel());kids.forEach(k=>k.getAnimations().forEach(a=>a.cancel()));void L.offsetWidth;
  kids.forEach((k,i)=>{const a=first[i],b=k.getBoundingClientRect();if(!b.width||!a.width)return;const sc=b.width/(k.offsetWidth||1),dx=(a.left-b.left)/sc,dy=(a.top-b.top)/sc,z=a.width/b.width;
   k.style.transformOrigin='0 0';k.animate([{transform:`translate(${dx}px,${dy}px) scale(${z})`},{transform:'none'}],{duration:1100,easing:'cubic-bezier(.7,0,.2,1)'})});
  requestAnimationFrame(()=>{L.style.transition=''})}
 if(s==='menu')setTimeout(()=>titleFocus(),40);titleCast(s==='menu')}
/* boot: wait for the world, then for the convention's light; then "press any key" */
function titleBoot(){if(TS.boot)return;TS.t0=performance.now();
 const tick=()=>{if(!$('title').classList.contains('on')){TS.boot=null;return}
  const t=$('title'),el=$('tbootT'),bar=$('tbootBar');let p=.06,msg='Loading';
  if(G.inited&&G.ready){
   if(!G.ok){t.classList.add('flat');return titleReady()}
   titleCamOn(true);const R=G.regions.con;
   const lit=!G.baked||!R||R.lmTex||R.lmSkip;
   if(lit&&!G.lmBusy){p=1;msg='Ready'}
   else{const f=G.lmBusy?(G.bakeP||0):0;p=.15+.85*f;msg=G.lmBusy==='con'?'Lighting the convention':'Getting ready'}
  }else msg='Building the convention';
  bar.style.width=Math.round(p*100)+'%';el.textContent=msg+(p<1&&p>.15?', '+Math.round(p*100)+'%':'');
  if(p>=1&&performance.now()-TS.t0>900){setTimeout(titleReady,350);TS.boot=null;return}
  TS.boot=requestAnimationFrame(tick)};
 TS.boot=requestAnimationFrame(tick)}
function titleReady(){if(TS.stage!=='boot')return;titleStage('press');$('tfade').classList.remove('on');$('tpress').querySelector('.tpk').textContent=WD.touch?'Tap to start':'Press any key'}
function titlePress(){if(TS.stage!=='press')return;TS.pressed=true;if(typeof sfx==='function')sfx('select');titleStage('menu')}
/* views */
function titleView(v){TS.view=v;const t=$('title');t.dataset.view=v;
 const kick={main:'',files:'Pick up your badge',name:'New game',load:'Load game',city:'Off the Record'}[v];
 if(v==='files')titleFiles();if(v==='main'){titleMain();try{if(sessionStorage.getItem('opsecTop')){sessionStorage.removeItem('opsecTop');RUNP.fromTop()}}catch(e){}}if(v==='load')titleLoad();
 if(v==='name'){setTimeout(()=>{if(!WD.touch)$('hIn').focus()},450)}
 $('tkick').textContent=v==='main'?(META.name||'File '+PROF):kick;
 // stagger: each line comes in a beat after the one above
 t.querySelectorAll('#'+{main:'tmain',files:'tprof',name:'tname',load:'tload',city:'tcity'}[v]+' .ti').forEach((b,i)=>{b.style.setProperty('--i',i);b.style.transition='none';b.style.opacity='0';b.style.transform=b.classList.contains('pfile')?'':'translateX(-46px)';void b.offsetWidth;b.style.transition='';b.style.opacity='';b.style.transform=''});
 titleCorner();if(TS.stage==='menu')titleFocus()}
function titleItems(){const id={main:'tmain',files:'tprof',name:'tname',load:'tload',city:'tcity'}[TS.view];return[...$(id).querySelectorAll('.ti')].filter(b=>!b.disabled&&b.offsetParent!==null)}
function titleFocus(b){const it=titleItems();if(!it.length)return;if(!b)b=it.includes(TS.focus[TS.view])?TS.focus[TS.view]:it[0];
 $('title').querySelectorAll('.ti.on,.pfrow.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');const r=b.closest('.pfrow');if(r)r.classList.add('on');TS.focus[TS.view]=b;
 const d=$('tdesc');d.textContent=b.dataset.d||'';d.classList.toggle('on',!!b.dataset.d)}
function titleMove(k){const it=titleItems();if(!it.length)return;let i=it.indexOf(TS.focus[TS.view]);i=(i+k+it.length)%it.length;titleFocus(it[i]);if(typeof sfx==='function')sfx('hover')}
function titleBack(){if($('tconf').classList.contains('on')){tconfClose();return}
 if(TS.view==='name'||TS.view==='load'||TS.view==='city')titleView('main');else if(TS.view==='main')titleView('files')}
/* whatever you were last doing, and where: the week at the con, or your life outside it */
function titleLast(){const a=readSlot('auto'),c=PLAY.saved(),A=a&&!a.ending&&a.v>=5?a:null,w=c&&WEEK.inWeek(c);
 if(A&&(!c||w===A||A.link&&c.city.lid===A.link&&w||(A.savedAt||0)>(c.savedAt||0)))return{t:A.day?`${DAYN[A.day]} ${SLOTN[A.slot].toLowerCase()}, at the con`:'Friday, three days before the con',go(){titleCamOn(false);resumeGame(A)}};
 if(c&&c.city)return{t:c.city.ended?'The con is over. Go home':c.over?c.over.saga?'That run is over. You can go back to the last saga you finished, or start again.':'It ended badly. You can go back to an earlier morning.':`${CT.wd(c.city.t)} ${CT.hm(c.city.t)}${c.where?', '+c.where:''}`,go(){WEEK.carryOn(c)}};return null}
function titleMain(){
 {const L=titleLast(),b=$('bCont');b.style.display=L?'':'none';if(L){b.dataset.d=L.t;b.onclick=L.go}
  const c=PLAY.saved();$('bCity').dataset.d=c&&c.city&&c.city.con&&!['done','missed'].includes(c.city.con)?'Your life so far, and a way to start it again.':'The open world, starting after the con. No script, its own save.'}
 const e=Object.keys(META.ends).length;
 $('bLoad').disabled=!['auto',1,2,3,4,5].some(k=>readSlot(k));
 $('bPost').style.display=pgOpen()?'':'none';
 $('bLoad').dataset.d=$('bLoad').disabled?'No saves in this file yet.':'Pick up a run where you saved it.';
}
/* the file's numbers, beside its name. Runs and endings stay hidden until the postgame is open */
function titleCorner(){const el=$('tfile');if(TS.view==='files'||!PROF){el.classList.remove('on');return}
 const e=Object.keys(META.ends).length,pg=pgOpen();
 el.innerHTML=(META.play?fmtDur(META.play)+' played, '+achPct()+'% done':'A brand new file')+(pg?`<span>. ${e} of ${ENDORDER.length} endings in ${META.runs||0} runs</span>`:'');el.classList.toggle('on',TS.view==='main')}
function titleFiles(){PROF=0;const el=$('tprof');
 const row=n=>{const p=readProf(n);
  if(!p)return`<div class="pfrow"><button class="ti pfile empty" data-n="${n}" data-d="A new file, with its own saves, achievements and endings."><span class="pft">CTRL+ALT+CON</span><span class="pfn pfplus">+</span><span class="pfb">Start a new file</span></button></div>`;
  const m=p.meta||{},a=achPct(m),pg=Object.keys(m.ends||{}).length>0;
  const meta=[m.play?fmtDur(m.play)+' played':'',pg?Object.keys(m.ends).length+'/'+ENDORDER.length+' endings':'',pg&&m.runs?m.runs+' runs':'',p.last?'last played '+fmtTime(p.last):''].filter(Boolean).join(', ');
  return`<div class="pfrow"><button class="ti pfile" data-n="${n}" data-d="${esc(meta[0]?meta[0].toUpperCase()+meta.slice(1):'')}"><span class="pft">CTRL+ALT+CON</span><span class="pfn" style="--n:${Math.max(5,(p.name||'File '+n).length)}">${esc(p.name||'File '+n)}</span><span class="pfb"><span>${m.play?fmtDur(m.play):'Just started'}</span><b>${a}%</b></span></button><button class="tfdel" data-del="${n}">Delete this file</button></div>`};
 el.innerHTML=[1,2,3].map(row).join('');
 el.querySelectorAll('.pfile').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(!readProf(n)){loadProf(n);saveMeta()}else loadProf(n);if(typeof sfx==='function')sfx('select');titleView('main')});
 el.querySelectorAll('.tfdel').forEach(b=>b.onclick=e=>{e.stopPropagation();tconfDelete(+b.dataset.del)});
 el.querySelectorAll('.pfrow').forEach(r=>r.onmouseenter=()=>titleFocus(r.querySelector('.ti')))}
/* deleting a file asks first, properly: what goes, and that it can't come back */
function tconfDelete(n){const p=readProf(n);if(!p)return;const m=p.meta||{},c=$('tconf'),pg=Object.keys(m.ends||{}).length>0;
 c.innerHTML=`<div class="tconfc" role="dialog" aria-modal="true"><h3>Delete ${esc(p.name||'File '+n)}?</h3><p>Everything in File ${n} goes:</p><ul><li>${achPct(m)}% of achievements${m.play?' and '+fmtDur(m.play)+' of play':''}</li><li>every saved game in this file</li>${pg?`<li>${Object.keys(m.ends).length} endings found, hints and the postgame</li>`:''}</ul><p class="warn">This can't be undone.</p>
  <div class="row"><button class="btn" id="tcNo">Keep it</button><button class="btn danger" id="tcYes" disabled>Delete forever</button></div></div>`;
 c.classList.add('on');$('tcNo').focus();
 // a moment's pause before the red button works, so a double-click can't get through
 setTimeout(()=>{const y=$('tcYes');if(y)y.disabled=false},700);
 $('tcNo').onclick=tconfClose;c.onclick=e=>{if(e.target===c)tconfClose()};
 $('tcYes').onclick=()=>{try{for(const k of Object.keys(localStorage))if(k===profKey(n)||k.startsWith(profKey(n)+'_'))localStorage.removeItem(k)}catch(e){}tconfClose();toast('File '+n+' deleted','var(--coral)');titleFiles();titleView('files')}}
function tconfClose(){const c=$('tconf');c.classList.remove('on');c.innerHTML='';titleFocus()}
function titleLoad(){const P=$('tloadP');const draw=()=>{savesPanel(P,'title',draw)};draw()}
/* buttons */
$('bNew').onclick=()=>{titleView('name')};
/* a life in the city. Everything it asks for is made up: the name on your bank account, the name your laptop knows you by, and a password */
function titleCity(){const s=PLAY.saved(),e=$('tcity'),c=s&&s.city;e.innerHTML=c?`<div class="tcard"><div class="tcp"><b>${esc(c.name)}</b><span>${esc(['Mon','Tues','Wednes','Thurs','Fri','Satur','Sun'][(Math.floor(c.t/1440)%7+7)%7])}day, day ${Math.floor(c.t/1440)+1-(c.d0||0)}. ${WEEK.inWeek(s)?'Away at the con':esc(s.where||'')}</span></div><dl><div><dt>Jobs</dt><dd>${(c.st&&c.st.gigs||0)+(c.st&&c.st.bounties||0)}</dd></div><div><dt>Homes</dt><dd>${Object.keys(c.homes||{}).length}</dd></div><div><dt>Cars</dt><dd>${(c.veh||[]).length}</dd></div></dl></div>${RUNP.links(c)}<nav class="tnav tnav2"><button class="ti" id="cGo"><span>Carry on</span></button><button class="ti" id="cNew"><span>Start over</span></button><button class="ti" id="cBack"><span>Back</span></button></nav>`:'<div id="cform"></div>';
 if(c){$('cGo').onclick=()=>WEEK.carryOn(s);$('cNew').onclick=()=>titleConf2();$('cBack').onclick=()=>titleView('main')}else cityForm()}
/* carrying on from an ending that wasn't part of a run: a run starts from here */
function titleCarry(){const s=PLAY.saved(),c=s&&s.city,e=$('tcity');if(!c||s.over){cityForm();return titleView('city')}
 e.innerHTML=`<p class="tsub">You already have a run on the go: ${esc(c.name)}, day ${Math.floor(c.t/1440)+1-(c.d0||0)}. Carrying on from this ending starts a new one in its place.</p><nav class="tnav tnav2"><button class="ti" id="cYes"><span>Start from this ending</span></button><button class="ti" id="cNo"><span>Keep my run</span></button></nav>`;$('cYes').onclick=()=>{cityForm();titleFocus()};$('cNo').onclick=()=>titleView('main');titleView('city')}
function titleConf2(){const e=$('tcity');e.innerHTML=`<p class="tsub">This throws away the life you have there. There is only one at a time.</p><nav class="tnav tnav2"><button class="ti" id="cYes"><span>Throw it away</span></button><button class="ti" id="cNo"><span>Keep it</span></button></nav>`;$('cYes').onclick=cityForm;$('cNo').onclick=()=>{titleCity();titleFocus()}}
function cityForm(){const e=$('tcity'),n=((typeof META!=='undefined'&&META.name)||'').replace(/^File \d$/,''),sg=()=>ECO.one(ECO.WL)+'-'+ECO.one(ECO.WL)+'-'+ECO.rq(10,99);e.innerHTML=`<form class="tform" autocomplete="off"><div class="tduo"><label>Your name in the city<input class="tin2" name="name" maxlength="24" value="${esc(n)}" placeholder="Sam Okafor"></label><label>Your login name<input class="tin2" name="user" maxlength="14" spellcheck="false" placeholder="sam"></label></div><label>A password for it<span class="tpw"><input class="tin2" name="pw" maxlength="30" spellcheck="false" value="${sg()}"><button type="button" class="btn" id="cSg">Another</button></span></label><p class="tsub">Make this one up, you will type it a lot. It is kept in this browser as plain text, so never use a real one.</p>${typeof TIES!=='undefined'&&TIES.form()||''}</form><nav class="tnav tnav2"><button class="ti" id="cStart"><span>Move in</span></button><button class="ti" id="cBack"><span>Back</span></button></nav>`;
 const f=e.querySelector('form');let t=false;const un=()=>{if(!t)f.user.value=f.name2().split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,14)};f.name2=()=>e.querySelector('[name=name]').value;const ni=e.querySelector('[name=name]');ni.oninput=un;f.user.oninput=()=>t=true;if(n)un();$('cSg').onclick=()=>{f.pw.value=sg()};
 const go=()=>{const pw=f.pw.value.trim();if(pw.length<4){toast('Four letters at least','var(--coral)');f.pw.focus();return}PLAY.start({name:ni.value.trim()||'Sam Okafor',user:f.user.value.trim()||'sam',pw,past:typeof TIES!=='undefined'&&TIES.chosen()||null})};f.onsubmit=ev=>{ev.preventDefault();go()};$('cStart').onclick=go;$('cBack').onclick=()=>titleView('main');setTimeout(()=>titleFocus($('cStart')),30)}
$('bCity').onclick=()=>{titleCity();titleView('city')};
$('bBack').onclick=()=>titleView('main');
$('bLBack').onclick=()=>titleView('main');
$('bFiles').onclick=()=>titleView('files');
$('bLoad').onclick=()=>titleView('load');
$('bAch').onclick=()=>achScreen();
$('bPost').onclick=()=>{PGV.fit=true;postgame('map','title')};
$('bGo').onclick=()=>{
 const h=($('hIn').value||'').trim().replace(/[<>&"{}]/g,'')||'n00b';
 if(typeof hauntName==='function'&&hauntName(h))return;
 META.lastH=h;saveMeta();titleStart(h);
};
let glOk;const titleGL=()=>{if(glOk===undefined)try{const c=document.createElement('canvas').getContext('webgl2');glOk=!!c;const x=c&&c.getExtension('WEBGL_lose_context');if(x)x.loseContext()}catch(e){glOk=false}return glOk};
/* where to begin: the whole life, the same without its Friday, or the week on its own. Then a password for the laptop */
function titleStart(h){if(/[?&]test/.test(location.search)||!titleGL()){if(META.runs)ach('newgame');titleCamOn(false);S=fresh(h);S.resume='pro';return startPrologue()}/* no 3D here: the story is all there is */
 const e=$('tcity'),sg=()=>ECO.one(ECO.WL)+'-'+ECO.one(ECO.WL)+'-'+ECO.rq(10,99),s=PLAY.saved(),c=s&&s.city;
 const K=[['life','Friday','A day at work, a weekend of your own, the con, and everything after it'],...(META.pro?[['sat','Saturday','The same life, without the day at work']]:[]),['week','Only the con','The story on its own, from Friday to the end of the week. Good for another go at it']];
 e.innerHTML=`<form class="tform" autocomplete="off"><fieldset class="tpast tkind"><legend>Where to start, ${esc(h)}</legend><div>${K.map(([k,n,d],i)=>`<label><input type="radio" name="kind" value="${k}" ${i?'':'checked'}><span><b>${n}</b><small>${d}</small></span></label>`).join('')}</div></fieldset>
 <label id="tkPw">A password for your laptop<span class="tpw"><input class="tin2" name="pw" maxlength="30" spellcheck="false" value="${sg()}"><button type="button" class="btn" id="cSg">Another</button></span></label><p class="tsub" id="tkS"></p></form><nav class="tnav tnav2"><button class="ti" id="cStart"><span>Begin</span></button><button class="ti" id="cBack"><span>Back</span></button></nav>`;
 const f=e.querySelector('form'),kind=()=>f.kind.value,say=()=>{const w=kind()==='week';$('tkPw').style.display=w?'none':'';$('tkS').textContent=w?'':c?`This replaces the life you have now: ${c.name}, day ${Math.floor(c.t/1440)+1-(c.d0||0)}.`:'You will type it a lot. It is kept in this browser as plain text, so never use a real one.';$('tkS').classList.toggle('warn',!w&&!!c)};
 f.querySelectorAll('[name=kind]').forEach(r=>r.onchange=say);$('cSg').onclick=()=>{f.pw.value=sg()};say();
 const go=()=>{const k=kind(),pw=f.pw.value.trim();if(k!=='week'&&pw.length<4){toast('Four letters at least','var(--coral)');f.pw.focus();return}
  if(META.runs)ach('newgame');if(k==='sat')return WEEK.start(h,{pw},WEEK.friday(h));
  titleCamOn(false);S=fresh(h);if(k==='life')S.life={pw};S.resume='pro';startPrologue()};
 f.onsubmit=ev=>{ev.preventDefault();go()};$('cStart').onclick=go;$('cBack').onclick=()=>titleView('name');titleView('city');$('tkick').textContent='New game'}
$('hIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('bGo').click()}else if(e.key==='Escape'){e.preventDefault();$('hIn').blur();titleBack()}else if(e.key==='ArrowDown'){e.preventDefault();$('hIn').blur();titleFocus($('bGo'))}});
/* input: any key/click/tap gets past "press any key"; then arrows, Enter and Esc */
const titleOn=()=>$('title').classList.contains('on')&&!$('ov').classList.contains('on')&&!$('pgx');
addEventListener('keydown',e=>{if(!titleOn())return;const k=e.key,tag=(document.activeElement&&document.activeElement.tagName)||'';
 if(TS.stage==='boot')return;
 if(TS.stage==='press'){if(['Shift','Control','Alt','Meta','Tab'].includes(k))return;e.preventDefault();titlePress();return}
 if($('tconf').classList.contains('on')){if(k==='Escape'){e.preventDefault();tconfClose()}return}
 if(tag==='INPUT'||tag==='TEXTAREA')return;
 if(k==='ArrowDown'||k==='s'||k==='S'||k==='ArrowRight'&&(TS.view==='files'||TS.view==='name')){e.preventDefault();titleMove(1)}
 else if(k==='ArrowUp'||k==='w'||k==='W'||k==='ArrowLeft'&&(TS.view==='files'||TS.view==='name')){e.preventDefault();if(TS.view==='name'&&TS.focus.name===$('bGo')){$('hIn').focus();return}titleMove(-1)}
 else if(k==='Enter'){e.preventDefault();const b=TS.focus[TS.view];if(b&&!b.disabled&&b.offsetParent)b.click()}
 else if(k===' '){e.preventDefault()}
 else if(k==='Escape'||k==='Backspace'){e.preventDefault();titleBack()}
 else if((k==='Delete')&&TS.view==='files'){const b=TS.focus.files;if(b&&b.dataset.n&&readProf(+b.dataset.n))tconfDelete(+b.dataset.n)}});
$('title').addEventListener('pointerdown',e=>{if(TS.stage==='press'){e.preventDefault();titlePress()}});
// the browser's own Space-presses-the-focused-button is off on the title (only Enter or a click choose)
addEventListener('keyup',e=>{if(e.key===' '&&titleOn()&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))e.preventDefault()},true);
$('title').addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('.ti');if(b&&!b.disabled&&TS.stage==='menu'&&TS.focus[TS.view]!==b){titleFocus(b);if(typeof sfx==='function')sfx('hover')}});
/* the place on screen, top right, as the camera moves on */
function titlePlace(k,slot){const el=$('tplace');if(!el)return;el.classList.remove('on');setTimeout(()=>{$('tplaceN').textContent=(TPLACE[k]||'')+', '+TSLOT[slot||0].toLowerCase();el.classList.add('on')},500)}
