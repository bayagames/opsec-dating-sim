/* ============ OFF THE RECORD: YOUR LIFE IN THE CITY ============
   The part that makes the city a game: starting and saving a life in it, the clock, what's written on the screen, what
   you can do with whatever is in front of you, the map, and getting from one day to the next. Money and things are in
   30_eco.js, work in 30b_work.js, the Constabulary in 31_cops.js, rooms in 33e_inside.js, what happens when you use
   something in 35c_street.js, the phone in 35b_phone.js. */
const PLAY=(()=>{
const E=ECO,gbp=E.gbp,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.random,P=TOWN.P;
const k=()=>S&&S.city;
let inn=null,busy=0,loaded=0,dirty=0,svT=0,wfT=0,uiT=0,mmT=0,hurtT=0,lastSt='',lastWhen='',stop=0,zz=0;const mine={};
/* ---------- the loading screen ---------- */
const TIPS=['Rent goes out on Fridays at six in the evening. The bank does not care how your week went.','Every machine writes things down. Before you do something, ask where.','Working from your own Wi-Fi is like signing your name very neatly.','Cameras, card payments, number plates, phones. The police rarely need all four.','A shop sells you a hood. What it really sells you is a bad photograph of yourself.','The password on the bottom of the box is still the password on the bottom of the box.','If somebody gave you permission in writing, it is a job. If not, it is a different kind of job.','Back up what you would cry about. Twice, and one of them somewhere else.','A long silly sentence beats a short clever password every time.','Bins are free to read. So are lanyards, if people keep wearing them on the bus.','The police copy their case files at three in the morning. Copies are the reason most plans fail.','You can always ask somebody for a job. gigwell.qtr has never sent anybody to prison.'];
let tipI=0;
function ld(on,what,f){const e=$('loading');if(!e)return;const was=e.classList.contains('on');e.classList.toggle('on',!!on);if(!on)return;if(!was){const el=$('loadTip');if(el){el.style.opacity=1;el.textContent=TIPS[(tipI+=1+Math.floor(R()*4))%TIPS.length]}}$('loadT').textContent='The Quarter';$('loadK').textContent=what||'Getting there';const p=Math.round(cl(f||0,0,1)*100);$('loadBar').style.width=p+'%';$('loadPct').textContent=p+'%'}
/* ---------- starting ---------- */
const slot=()=>slotKey('city');
const saved=()=>{try{const t=LS.get(slot());return t?JSON.parse(t):null}catch(e){return null}},write=s=>{try{if(PROF)LS.set(slot(),JSON.stringify(s))}catch(e){console.error('save',e)}};
/* a life on its own starts the Monday after the con. One that begins with the story starts before it (49b_week.js) */
function start(o){const h=E.NAME(o.name)||'Sam';titleCamOn(false);S=fresh(h);Object.assign(S,{day:1,slot:0,resume:null,unl:{map:1,phone:1,money:1},money:o.cash===undefined?62:o.cash,exp:0,city:E.fresh(o)});const K=S.city;K.pos=null;K.t=14*1440+544;K.d0=14;if(o.set)o.set(K);LS.set(ckK(),'[]');SAGA.forget();enter(1,{past:o.past,then:o.then})}
/* somewhere to go for an evening and come back from: nothing about it is saved (39_join.js) */
function away(put,then){titleCamOn(false);return enter(0,{put,then,night:1})}
function leave(){if(WG.on)wgEnd(()=>{});if(STREET.open)try{STREET.closeSheet(1)}catch(e){}DESK.forget();closeOv();$('ov').classList.remove('phoneov','mapov');phApp=null;if(inn){try{INN.leave()}catch(e){}inn=null}COP.reset();LOVE.reset();if(LIFE.on)LIFE.PP.length=0;document.body.classList.remove('driving','talking');for(const id of['wanted','grab','pings','mate','qk','acard','rup','newplace']){const e=$(id);if(e)e.remove()}wOn=0;$('mini').style.display='';lastSt=lastWhen='';busy=0}
function resume(s,o){if(s.over&&s.over.saga){$('title').classList.remove('on');titleCamOn(false);S=s;RUNP.over(s.over);return}if(s.over){$('title').classList.remove('on');titleCamOn(false);S=s;LAW.screen(s.over);return}titleCamOn(false);S=s;S.unl={map:1,phone:1,money:1};enter(0,o)}
/* ---------- places to go back to: when you woke up, when you last came home, the day you arrived ---------- */
const ckK=()=>slot()+'_ck';
const cks=()=>{try{return JSON.parse(LS.get(ckK())||'[]')}catch(e){return[]}};
function ckpt(w){const K=k();if(!K||K.night||busy||S.over||COP.w>0||WG.on)return;save(1);let L=cks().filter(c=>c.t<CT.t);const nm={up:`${CT.wd()} at ${CT.hm()}, waking up`,in:`${CT.wd()} at ${CT.hm()}, coming home`,start:'The day you arrived'}[w];
 L.push({w,t:Math.round(CT.t),n:nm,p:place(),d:JSON.stringify(S)});/* three mornings, the last time you came home, and the first day until there are mornings */
 const up=L.filter(c=>c.w==='up').slice(-3),ho=L.filter(c=>c.w==='in').slice(-1),st=up.length>2?[]:L.filter(c=>c.w==='start').slice(-1);L=[...st,...up,...ho].sort((a,b)=>a.t-b.t);
 for(;;){try{localStorage.setItem(ckK(),JSON.stringify(L));break}catch(e){if(L.length<2)break;L.shift()}}}
/* forget the mornings up to here: what's behind the end of a saga is behind it (49c_saga.js) */
const cut=t=>LS.set(ckK(),JSON.stringify(cks().filter(c=>c.t>t)));
/* undo everything since then */
function back(t){const L=cks(),c=L.find(x=>x.t===t);if(!c)return;LS.set(ckK(),JSON.stringify(L.filter(x=>x.t<=t)));const e=$('over');let s=null;try{s=JSON.parse(c.d)}catch(x){}if(!s)return;delete s.over;LS.set(slot(),JSON.stringify(s));jump(s,e)}
function jump(s,e){LIFE.on&&(LIFE.PP.length=0);if(inn){try{INN.leave()}catch(x){}inn=null}resume(s);const w=setInterval(()=>{if(!busy){clearInterval(w);if(e)e.remove()}},80)}
function again(){LS.set(slot(),'');LS.set(ckK(),'[]');try{localStorage.removeItem(slot())}catch(e){}location.reload()}
async function enter(first,o){o=o||{};if(busy)return;busy=1;S.inWorld=0;WD.active=false;if(typeof KEEP!=='undefined')KEEP.quit();show('world');ld(1,'Opening the shutters',.01);
 try{await new Promise(f=>initWorld(f));if(!G.ok){busy=0;ld(0);S=null;show('title');toast('The city needs 3D graphics, and this browser will not give us any','var(--coral)');titleStage('menu');titleView('main');return}
  const w0=performance.now();while(G.lmBusy&&performance.now()-w0<20000)await new Promise(f=>setTimeout(f,60));
  await CTY.build((t,f)=>ld(1,t,f));ld(1,'Plugging everything in',.97);await new Promise(f=>setTimeout(f,20));
  await WORLD.settle(q=>ld(1,'Laying out the rest of the world',.8+.17*q));E.build();if(CRD.paint&&!CRD.town){CRD.town=1;CRD.paint()}LIFE.start();VEH.start();if(!loaded)hooks();loaded=1;DESK.forget();garage();COP.reset();if(typeof LOVE!=='undefined')LOVE.reset();inn=null;lastSt=lastWhen='';gps={t:0,p:[]};
  const K=k();if(first){K.pos=null;WORK.welcome();if(typeof TIES!=='undefined'&&o.past)try{TIES.carry(K,o.past)}catch(e){console.error('carry',e)}}if(o.built)o.built();const p=K.pos;
  if(o.put)o.put();else if(p&&String(p[0])[0]==='@'){ld(1,'Finding where you were',.98);await KEEP.put(p)}else if(p&&p[0]&&INN.has(p[0])&&(K.homes[p[0]]||CT.open(P[p[0]]))){inn=p[0];INN.enter(p[0],p)}else if(p&&p[0]&&P[p[0]]){const d=TOWN.door(p[0],2.2);CTY.put(d.x,d.z,d.yaw+Math.PI)}else if(p)CTY.put(p[1],p[2],p[3],p[4]);else home(first);
  S.inWorld=1;WD.area=null;CT.rate=1;if(WD.reg==='city'){aim();LIFE.arriveAt();VEH.arriveAt()}else if(WD.reg==='world')aim()}
 catch(e){console.error('city',e);busy=0;ld(0);toast('The city would not load: '+(e.message||e),'var(--coral)');S=null;show('title');titleStage('menu');titleView('main');return}
 busy=0;ld(0);show('world');save(1);hub();if(o.then)o.then();if(first){ckpt('start');if(SAGA.last())SAGA.keep()}if(first)setTimeout(()=>say('new',WD.touch?'This is your street. The phone, top right, has everything else in it.':'Your laptop is in your bag: press R to open it anywhere. P is your phone, M is the map.'),1500)}
/* outside your own front door, or in it */
function home(first){const K=k(),id=K.home;if(typeof INN!=='undefined'&&INN.has(id)){inn=id;INN.enter(id)}else{const d=TOWN.door(id,2.4);CTY.put(d.x,d.z,d.yaw+Math.PI)}}
const aim=()=>{G.cam.position.set(WD.x,WD.eye||1.7,WD.z);G.cam.rotation.set(WD.pit,WD.yaw,0,'YXZ');G.cam.updateMatrixWorld(true)};
/* the cars that are yours, where you left them */
function garage(){for(const id in mine){VEH.remove(mine[id]);delete mine[id]}for(const v of k().veh)spawnCar(v)}
function spawnCar(v){if(!CTY.ok||!CARS.SPEC[v.k]||v.w||VEH.away())return;/* abroad: KEEP puts it there */const o=VEH.make(v.k,v.x,v.z,v.yaw,{paint:v.paint,plate:v.plate,hp:v.hp,fuel:v.fuel,own:'you',keep:1,hot:v.hot});o.y=CTY.ground(v.x,v.z)||0;VEH.park(o);mine[v.id]=o;return o}
function noteCars(){for(const v of k().veh){const o=mine[v.id];if(!o)continue;if(o.fr==='w'){if(!VEH.away())continue;v.w=WORLD.toMap(o.x,o.z).map(n=>Math.round(n*1e6)/1e6)}else{delete v.w;v.x=Math.round(o.x*10)/10;v.z=Math.round(o.z*10)/10}v.yaw=Math.round(o.yaw*100)/100;v.hp=Math.round(o.hp);v.fuel=Math.round(o.fuel*100)/100;v.paint=o.paint;v.plate=o.plate;v.hot=o.hot?1:0}}
/* ---------- saving: soon after anything happens, never in the middle of it ---------- */
function save(now){if(!k()||busy||k().night)return;if(!now){dirty=1;return}dirty=0;svT=0;const K=k();noteCars();const ab=typeof KEEP!=='undefined'?KEEP.pos():null;if(ab)K.pos=ab;else if(WD.reg==='city')K.pos=[null,r1(WD.x),r1(WD.z),r1(WD.yaw),r1(WD.y)];else if(inn)K.pos=[inn,r1(WD.x),r1(WD.z),r1(WD.yaw),r1(WD.y)];S.savedAt=Date.now();S.where=place();E.pack();try{const t=JSON.stringify(S);if(PROF)LS.set(slot(),t);K.sz=t.length}catch(e){console.error('save',e)}}
const r1=x=>Math.round(x*100)/100;
addEventListener('visibilitychange',()=>{if(document.hidden&&k()&&S.inWorld)save(1)});
addEventListener('pagehide',()=>{if(k()&&S.inWorld)save(1)});
/* ---------- where you are, in words ---------- */
const place=()=>{if(inn)return P[inn]?P[inn].n:INN.D[inn]?INN.D[inn].n:'';if(typeof SEA!=='undefined'&&SEA.in)return'The '+SEA.in.nm;if(WD.reg==='world'){const W=WORLD.near();return W.city?W.C&&W.city.n!==W.C.n?W.city.n+', '+W.C.n:W.city.n:W.C?W.C.n:'At sea'}if(typeof WORLD!=='undefined'&&WORLD.E&&TOWN.out(WD.x,WD.z)){const a=LAND.at(WD.x,WD.z);if(a&&a.n)return a.n}return TOWN.near(WD.x,WD.z).st.n};
const at=()=>{if(inn==='@room'&&ROOMS.at())return ROOMS.at();if(inn&&P[inn]){const d=TOWN.door(inn,0);return{reg:'city',x:d.x,z:d.z,y:3,in:inn}}return{reg:'city',x:WD.x,z:WD.z,y:WD.y}};
const inHome=()=>!!inn&&!!k().homes[inn];
/* the name of the part of town, when it changes */
let fl=null;function flash(a){const e=$('areaName');let n;if(inn)n=P[inn]?P[inn].n:INN.D[inn]&&INN.D[inn].leave?INN.D[inn].n:(a&&AREAS[a]?AREAS[a].n:'');else if(typeof SEA!=='undefined'&&SEA.in)n='The '+SEA.in.nm;else if(WD.reg==='world')n=AREAS.world.n;else{const b=TOWN.at(WD.x,WD.z);n=b?b.n:null}if(!n||n===fl)return;fl=n;WD.area=a;e.textContent=n;e.classList.remove('fade');void e.offsetWidth;e.classList.add('fade')}
/* ---------- every frame ---------- */
const slotOf=h=>h<5.5?5:h<10.5?0:h<16?1:h<19?2:h<21.5?3:h<23.5?4:5;
function tick(dt,live){if(!k()||busy||!S.inWorld)return;const K=k(),desk=DESK.on,drv=WG.on&&!WG.paused,go=live||drv||desk||STREET.open;
 S.slot=slotOf(CT.h);S.exp=0;document.body.classList.toggle('driving',!!VEH.me&&WG.on);
 if(go){CT.t+=dt*CT.rate*(desk?.25:1);E.clock();if(typeof LOVE!=='undefined')LOVE.tick(dt);if(!K.night){WORK.tick(dt);ZERO.tick(dt)}if(!desk||WD.reg==='city')COP.tick(dt);body(dt);
  if((wfT-=dt)<0){wfT=2;E.wifiTick();hear();if(!desk&&WD.reg==='city')street2()}
  svT+=dt;if(svT>45||dirty&&svT>9)save(1)}
 if((uiT-=dt)<0){uiT=.2;hudC();updObjective();if(COP.w||wOn)wanted()}
 const dg=drv&&!!VEH.me;if(dg!==tick.dg){tick.dg=dg;document.body.classList.toggle('driving',dg)}if(dg&&(mmT-=dt)<0){mmT=.09;$('mini').style.display='block';drawMapCanvas($('mini'),'city',{mini:1})}
 if(inn&&INN.tick)INN.tick(dt,live);
 // with a laptop open the street isn't drawn, but it doesn't stop: somebody can still walk up to you
 if(WD.reg==='city'&&(desk||window.__nr)&&CTY.ok){const D=CGL.tod(CT.t);for(const f of CTY.TK)f(dt,D)}
 // and indoors, where there's no street at all, the few things that don't need one: the phone ringing, what you've learned, what you've earned
 else if(WD.reg!=='city')for(const f of CTY.TK)if(f.in)f(dt)}
/* what a day does to you, and what a car does to you */
function body(dt){const K=k();if(K.hp<100&&performance.now()-hurtT>6000)K.hp=Math.min(100,K.hp+dt*(K.cal>50?1.1:.5)*(!inn&&typeof RISE!=='undefined'&&RISE.has('mend')?3:1));K.cal=Math.max(0,K.cal-dt/60*(typeof RISE!=='undefined'&&RISE.has('engine')?2:4));const v=$('hurt');if(v)v.style.opacity=K.hp<60?String(cl((60-K.hp)/70,0,.8)):performance.now()-hurtT<700?'.55':'0'}
function hurt(n,why){const K=k();if(!K||n<=0)return;if(typeof RISE!=='undefined'&&RISE.has('roll'))n*=.67;K.hp=Math.max(0,K.hp-n);hurtT=performance.now();sfx('thud');if(typeof buzz==='function')try{buzz(Math.min(1,n/40))}catch(e){}if(K.hp<=0&&!busy)LAW.hospital(why)}
/* Wi-Fi names you have walked past: the start of a map of them */
function hear(){const K=k();if(!K.heard)K.heard={};let n=0;for(const{a,s}of NET.wifi(at())){if(s<-84)continue;const h=K.heard[a.ssid];if(!h){K.heard[a.ssid]={x:Math.round(a.pos.x),z:Math.round(a.pos.z),s:Math.round(s),o:a.pw0===undefined&&!a.pw?1:a.open?1:0};n++}else if(s>h.s){h.s=Math.round(s)}}if(n){E.stat('heard',n)}}
/* ---------- on the screen ---------- */
/* what a clock on the wall would say, here. Abroad that's wherever the sun is: t the minute, off how far ahead of home */
const clock=()=>{const t=VEH.away()&&WORLD.t?WORLD.t():CT.t,off=((t-CT.t+720)%1440+1440)%1440-720;return{t,off,far:Math.abs(off)>=20}};
const when=()=>{const c=clock();return`${CT.wd(c.t)} ${CT.hm(c.t)}<span class="t">${esc(place())}${c.far?`, ${CT.hm()} at home`:''}</span>`};
function hudC(){const w=when();if(w!==lastWhen){lastWhen=w;$('when').innerHTML=w}const st=stats(),key=st.map(m=>m.v).join();if(key!==lastSt){lastSt=key;hud()}const un=k().msgs.some(m=>!m.r)||mailN()>0,pb=$('phoneBtn');if(pb.dataset.u!==String(un))hud()}
const mailN=()=>{const b=WEB.MB[k().mail];return b?b.box.filter(m=>!m.read&&!m.sent).length:0};
function stats(){const K=k();if(!K||E.K!==K)return[];/* its accounts aren't open yet */const b=E.bal(),L=[{k:'cash',n:'In your pocket',v:S.money||0,t:gbp(S.money||0)}];if(b!==null)L.push({k:'bank',n:'In the bank',v:b,t:gbp(b)});if(K.wal)L.push({k:'quark',n:'Quarks',v:E.coin(),t:E.qrk(E.coin())});if(K.hp<100)L.push({k:'warn',n:'You',v:Math.round(K.hp/10),t:Math.round(K.hp)+'%',p:K.hp,c:'var(--coral)',hot:K.hp<35});return L}
/* how much the Constabulary would like a word. Five lamps, lit from the left */
let wOn=0;
function wanted(){let e=$('wanted');if(!e){e=document.createElement('div');e.id='wanted';e.innerHTML='<div class="lmps">'+'<i></i>'.repeat(5)+'</div><span></span>';$('world').appendChild(e)}const w=Math.ceil(COP.w);wOn=w>0;e.classList.toggle('on',w>0);if(!w){grabbed(0);return}const hid=!!COP.area;e.classList.toggle('hid',hid);e.querySelectorAll('i').forEach((i,n)=>i.classList.toggle('on',n<w));e.style.setProperty('--l',cl(COP.lost,0,1));e.querySelector('span').textContent=hid?'They have lost sight of you':'They can see you';grabbed(COP.grab)}
function grabbed(g){let e=$('grab');if(!e){if(!g)return;e=document.createElement('div');e.id='grab';e.innerHTML='<i></i><b>Get away from them</b>';$('app').appendChild(e)}e.classList.toggle('on',g>.05);e.style.setProperty('--g',cl(g/1.5,0,1))}
/* a small thing to know, once */
const say=(id,t)=>{const K=k();if(!K)return;K.said=K.said||{};if(K.said['t_'+id])return;K.said['t_'+id]=1;let e=$('gtip');if(!e){e=document.createElement('div');e.id='gtip';$('world').appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e.$t);e.$t=setTimeout(()=>e.classList.remove('on'),Math.max(7000,t.length*62))};
/* something arrived: a line under the map, and a sound */
let pingT=0;
function ping(kind,who,t){if(!S.inWorld&&!busy)return;dirty=1;if(busy)return;let e=$('pings');if(!e){e=document.createElement('div');e.id='pings';$('app').appendChild(e)}while(e.children.length>2)e.firstChild.remove();const d=document.createElement('button');d.className='ping';d.innerHTML=`${stk(kind==='mail'?'letter':'messages')}<span><b>${esc(who)}</b>${esc(String(t).slice(0,120))}</span>`;d.onclick=()=>{d.remove();if(DESK.on)return;kind==='mail'?LAP.open('mail'):(CPH.thread=who,phone('messages'))};e.appendChild(d);setTimeout(()=>d.classList.add('go'),6500);setTimeout(()=>d.remove(),7100);if(performance.now()-pingT>900){pingT=performance.now();sfx('notify')}}
/* ---------- what to do next ---------- */
const spot=id=>{const p=P[id];return p?{reg:'city',x:p.dx+p.nx*.8,z:p.dz+p.nz*.8,y:.12}:null};
function goal(){const g=goal0();return g&&g.t?{...g,t:SAGA.tx(g.t),s:SAGA.tx(g.s)}:g}
function goal0(){const K=k();if(!K)return null;if(COP.w)return{t:COP.area?'Stay out of the ring until they give up':'Get out of their sight',s:COP.area?'Doorways, alleys, a change of car':'Corners are better than speed'};
 const T=K.trk;if(T){if(T.done&&T.done())K.trk=null;else return{t:T.t,s:T.s||'',...to(T)}}
 const w=typeof WEEK!=='undefined'&&WEEK.goal();if(w)return{t:w.t,s:w.s,...(w.pl||w.x!==undefined?to(w):{})};
 const a=WORK.arcNow();if(a&&a.id!=='done'&&!K.f.noarc)return{t:a.t,s:a.id==='login'&&WD.touch?'It is on your phone, under Laptop.':a.s,...(a.pl?to({pl:a.pl}):{})};
 return typeof RISE!=='undefined'?RISE.goal():null}
/* where that is from here: the door first, if you're indoors somewhere else */
function to(T){const g=T.pl?spot(T.pl):T.x!==undefined?{reg:'city',x:T.x,z:T.z,y:.12}:null;if(!g)return{};if(inn){if(T.pl===inn)return{};const e=typeof INN!=='undefined'&&INN.exit(inn);return e?{...e,far:0}:{}}return g}
/* ---------- the way there ---------- */
let gps={t:0,p:[]};
/* a place is a place on the planet. Where that is from here changes when you go abroad, so a course remembers the first and works out the second */
const HOMEOFF=()=>{const o=WORLD.toHere(ATLAS.home.x,ATLAS.home.z);return Math.hypot(o[0]-WD.x,o[1]-WD.z)<6e4?o:null};
function dest(){const w=S.wp,ab=VEH.away();if(w&&w.reg==='city'){if(w.w||ab){if(!w.w)w.w=[ATLAS.home.x+w.x/1000,ATLAS.home.z+w.z/1000];const h=WORLD.toHere(w.w[0],w.w[1]);w.x=h[0];w.z=h[1]}return w}const o=goal();if(!o||o.reg!=='city'||inn)return null;if(!ab)return o;const h=HOMEOFF();return h?{...o,x:o.x+h[0],z:o.z+h[1]}:null}
function route(){const d=dest();if(!d){gps.p=[];return gps.p}const now=performance.now(),me=at();if(now-gps.t<900&&gps.d===d.x+','+d.z)return gps.p;gps.t=now;gps.d=d.x+','+d.z;if(S.wp&&!inn&&Math.hypot(S.wp.x-me.x,S.wp.z-me.z)<(S.wp.r||9)){S.wp=null;E.note('You are there','var(--mint)');gps.p=[];return[]}if(Math.hypot(d.x-me.x,d.z-me.z)<45){gps.p=[[me.x,me.z],[d.x,d.z]];return gps.p}
 /* nobody has drawn the lanes of the whole world for a phone. Out there it just points */gps.p=[[me.x,me.z],...(VEH.away()?[]:TOWN.way(me.x,me.z,d.x,d.z)||[]),[d.x,d.z]];return gps.p}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),far=m=>m<950?Math.round(m/10)*10+' m':(m/1000).toFixed(1)+' km';
/* ---------- the map: one drawing, used small and large ---------- */
let ML=null;const MS=2.5;/* both of these canvases live in ordinary memory: a small patch copied eleven times a second is nothing for the processor, and a queue for the graphics card */
const MAPC={park:'#3f7a5b',uni:'#4b7a63',field:'#5a7a4a',villa:'#49745a',square:'#6a5a92',river:'#2f5f9e',edge:'#2a1f4e'};
function layer(){if(ML)return ML;const X0=-472,Z0=-352,W=944,H=736,c=document.createElement('canvas');c.width=W*MS;c.height=H*MS;const x=c.getContext('2d',{willReadFrequently:true});x.scale(MS,MS);x.translate(-X0,-Z0);x.fillStyle='#241748';x.fillRect(X0,Z0,W,H);
 for(const b of TOWN.blocks){x.fillStyle=MAPC[b.k]||'#4a3a80';x.fillRect(b.x0-TOWN.PV,b.z0-TOWN.PV,b.x1-b.x0+TOWN.PV*2,b.z1-b.z0+TOWN.PV*2)}
 const rv=TOWN.RIV,g=x.createLinearGradient(0,rv.z0,0,rv.z1);g.addColorStop(0,'#2d5fa8');g.addColorStop(1,'#234a86');x.fillStyle=g;x.fillRect(X0,rv.z0,W,rv.z1-rv.z0);
 x.lineCap='butt';for(const s of TOWN.H){x.fillStyle=s.w>=13?'#c9bcf0':'#a294d6';x.fillRect(s.a-s.w/2,s.z-s.w/2,s.b-s.a+s.w,s.w)}for(const s of TOWN.V){x.fillStyle=s.w>=13?'#c9bcf0':'#a294d6';for(const[a,b]of s.br?[[s.a-1,s.b+1]]:[[s.a-1,Math.min(s.b,rv.z0-9)],[Math.max(s.a,rv.z1+9),s.b+1]])if(b>a)x.fillRect(s.x-s.w/2,a,s.w,b-a)}
 for(const t of CB.TOP){const h=t[4];if(h<2.6||t[2]-t[0]>300)continue;x.fillStyle=h>40?'#1d1138':h>16?'#2b1d57':'#34256a';x.fillRect(t[0],t[1],t[2]-t[0],t[3]-t[1])}
 x.strokeStyle='#ffd166aa';x.lineWidth=1.6;x.setLineDash([5,3]);x.beginPath();x.moveTo(X0,TOWN.RAIL.z||150);x.lineTo(X0+W,TOWN.RAIL.z||150);x.stroke();x.setLineDash([]);
 for(const id in P){const p=P[id];if(p.k==='home'&&!0)continue;x.fillStyle=ICOL[p.k]||'#ffd166';x.globalAlpha=.55;x.fillRect(p.x0,p.z0,p.x1-p.x0,p.z1-p.z0);x.globalAlpha=1}
 return ML={c,X0,Z0,W,H}}
const ICOL={site:'#8fe3ff',shop:'#ffd166',home:'#7df0b8',civic:'#7cc4ff',firm:'#ff9fc6'};
/* little pictures for places. 24 units square */
const MI={bread:'M4 14a4 4 0 0 1 3-6h10a4 4 0 0 1 3 6v5H4zM9 8v4M14 8v4',home:'M3 12l9-8 9 8M6 10v10h12V10',cup:'M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h3v5h-3',tag:'M3 12V4h8l10 10-8 7zM8 8v.1',chip:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',screen:'M3 5h18v12H3zM9 21h6M12 17v4',key:'M8 16a4 4 0 1 1 3-6l9 0v4h-3v-2h-3M8 12v.1',glass:'M6 4h12l-2 16H8zM7 10h10',badge:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',column:'M3 9l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18',weight:'M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12',dice:'M4 4h16v16H4zM8.500 8.500v.1M15.500 15.500v.1M12 12v.1M15.500 8.500v.1M8.500 15.500v.1',mast:'M12 10v11M8 21h8M8 14a6 6 0 1 1 8 0M5 17A10 10 0 1 1 19 17',tower:'M7 21V4h10v17M10 8h.1M14 8h.1M10 12h.1M14 12h.1M4 21h16',bank:'M5 7h14v13H5zM12 10v7M10 12h4M10 15h4M8 7V4h8v3',cap:'M2 9l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5M22 9v6',bed:'M3 6v13M3 15h18v4M21 15v-3a3 3 0 0 0-3-3H9v6M6 11v.1',rack:'M5 3h14v18H5zM8 7h8M8 12h8M8 17h8',cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',car:'M3 16v-4l3-6h12l3 6v4zM6 16v3M18 16v3M3 12h18',train:'M6 3h12v14H6zM6 11h12M9 14v.1M15 14v.1M8 21l2-4M16 21l-2-4',moth:'M12 6v13M12 9C9 3 4 3 2 5c1 6 4 7 7 8-3 1-3 4-2 6 3 0 5-3 5-6 0 3 2 6 5 6 1-2 1-5-2-6 3-1 6-2 7-8-2-2-7-2-10 4',ship:'M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6',spanner:'M4 20l9-9M12 8a5 5 0 0 1 7-4l-3 3 1 2 2 1 3-3a5 5 0 0 1-7 5',box:'M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9',bolt:'M13 2L5 14h6l-1 8 9-13h-6z',pin:'M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 9v.1',parcel:'M4 7h16v13H4zM4 11h16M12 7v13',bus:'M5 4h14v13H5zM5 11h14M8 17v3M16 17v3',atm:'M4 5h16v11H4zM8 9h8M8 12h5M8 20h8',wifi:'M3 9q9-8 18 0M6 13q6-5 12 0M9 17q3-2 6 0'};
const SIC={homes:'home',view:'star',mast:'mast',wood:'tree',stones:'stones',golf:'flag',drivein:'screen',quarry:'pick',vans:'van',light:'light',hall:'column',glass:'leaf',church:'church',mill:'cog',village:'home',orchard:'apple',dam:'bolt',boathouse:'boat',vine:'glass',windmill:'cog',farm:'pig',plots:'leaf',services:'pump',stadium:'ball',store:'box',skate:'wheel',air:'plane',festival:'note',solar:'sun',bunker:'key',kart:'wheel',marsh:'bird',fair:'wheel',diner:'cup',lido:'wave',parade:'home',pier:'wheel',beach:'wave',marina:'boat',port:'ship',cove:'boat'};
Object.assign(MI,{star:'M12 3l2.600 6 6.400.5-5 4.200 1.600 6.300-5.600-3.500L6.400 20 8 13.700 3 9.500 9.400 9z',tree:'M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4',stones:'M4 20V9h4v11M10 20V5h4v15M16 20v-9h4v9',flag:'M7 21V4l10 4-10 4',pick:'M4 9c4-5 12-5 16 0M12 6v15',van:'M3 16V7h12l6 5v4zM7 16v3M17 16v3M7 11h5',light:'M9 21l1-13h4l1 13M8 8h8M10 8V4h4v4M3 5l4 1M21 5l-4 1',leaf:'M5 19C4 9 10 4 20 4c0 10-5 16-15 15M5 19l8-8',church:'M12 2v6M10 4h4M6 21v-8l6-5 6 5v8zM10 21v-4h4v4',cog:'M12 8a4 4 0 1 0 .01 0M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2',apple:'M12 8c-5-3-8 1-7 6 1 4 4 7 7 5 3 2 6-1 7-5 1-5-2-9-7-6M12 8c0-3 1-4 3-5',boat:'M3 15h18l-3 5H6zM11 13V3l7 10z',pig:'M4 13a7 5 0 0 1 14 0 7 5 0 0 1-14 0M18 12h3v3h-3M7 17v3M15 17v3M15 9l2-3',pump:'M5 21V4h9v17M5 9h9M14 12h3v5a2 2 0 0 0 3 0V9l-3-3',ball:'M12 3a9 9 0 1 0 .01 0M12 8l4 3-2 5h-4l-2-5z',plane:'M3 14l18-8-6 14-3-6zM12 14l9-8',note:'M9 18V5l10-2v13M9 18a3 2.500 0 1 1-.01-.5M19 16a3 2.500 0 1 1-.01-.5',sun:'M12 8a4 4 0 1 0 .01 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',wheel:'M12 3a9 9 0 1 0 .01 0M12 3v18M3 12h18M6 6l12 12M18 6L6 18',bird:'M3 9c4-3 7-1 9 3 2-4 5-6 9-3M12 12v3',wave:'M2 9q4-5 8 0t8 0 4-1M2 15q4-5 8 0t8 0 4-1',query:'M8 9a4 4 0 1 1 5 4c-1 .5-1 1-1 2.500M12 19v.1'});
const MIP={};const mip=n=>MIP[n]||(MIP[n]=new Path2D(MI[n]||MI.pin));
const mis=(n,c)=>`<svg class="mi" viewBox="0 0 24 24" fill="none" style="--c:${c||'var(--lilac)'}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${MI[n]||MI.pin}"/></svg>`;
/* a place on the map: a small dark disc with its picture in its own colour */
function dot(x,px,py,r,ic,col,on){x.save();x.translate(px,py);x.beginPath();x.arc(0,0,r,0,7);x.fillStyle=on?col:'#1d1138';x.fill();x.lineWidth=r*.16;x.strokeStyle=on?'#1d1138':col;x.stroke();const s=r*1.18/12;x.scale(s,s);x.translate(-12,-12);x.strokeStyle=on?'#1d1138':col;x.lineWidth=2.5;x.lineCap=x.lineJoin='round';x.stroke(mip(ic));x.restore()}
/* things on the map that are only there for you */
function marks(big){const K=k(),L=[];if(VEH.away()){const h=HOMEOFF();if(h)L.push({x:h[0],z:h[1],ic:'home',c:'#7df0b8',own:true,r:1.15,ro:{n:ATLAS.home.n,s:'Home, or near it',X:ATLAS.home.x,Z:ATLAS.home.z}})}else{for(const id in P){const p=P[id];if(p.k==='home'&&!K.homes[id]&&!big)continue;if(id==='safe'&&!K.homes.safe&&!(K.jar&&K.jar.compass))continue;L.push({x:p.x,z:p.z,ic:p.icon||'home',c:K.homes[id]?'#7df0b8':ICOL[p.k],id,own:!!K.homes[id],r:K.homes[id]?1.15:1})}
 for(const id in LAND.SITE){const p=LAND.SITE[id],s=K.seen&&K.seen[id];if(!s&&!big)continue;L.push({x:p.x,z:p.z,ic:s?SIC[p.k]||'pin':'query',c:s?ICOL.site:'#a99bd8',site:id,r:s?1:.8})}}
 for(const v of K.veh){const o=mine[v.id];if(o&&o!==VEH.me&&(o.fr==='w')===VEH.away())L.push({x:o.x,z:o.z,ic:'car',c:'#fbf7ff',car:v})}if(!VEH.away())for(const c of K.parcels){const p=c.at==='locker'?P.station:c.at==='shop'?P[c.pl]:P[c.home];if(p)L.push({x:p.dx,z:p.dz,ic:'parcel',c:'#ff9f5c',par:c})}if(!VEH.away())for(const c of K.crumbs)L.push({x:c.x,z:c.z,ic:'chip',c:'#7df0b8',crumb:c});for(const f of WORLD.MARKS||[])f(L,big);return L}
function mini(c,o){if(inn&&WD.reg!=='city')return INN.mini(c);const x=c.x2||(c.x2=c.getContext('2d',{willReadFrequently:true})),W=c.width,H=c.height,L=layer(),me=at(),drv=!!VEH.me,u=W/132,sp=drv?Math.abs(VEH.me.v):0;const T=drv?1.06-Math.min(.42,sp*.016):1.25;mini.z=(mini.z||T)+(T-(mini.z||T))*.12;const sc=mini.z*u,yaw=WD.yaw;
 x.save();x.clearRect(0,0,W,H);x.fillStyle='#241748';x.fillRect(0,0,W,H);x.translate(W/2,H*(drv?.62:.55));x.rotate(yaw);x.scale(sc,sc);x.translate(-me.x,-me.z);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';{const q=Math.hypot(W,H)*.62/sc;if(WD.reg==='world'||Math.abs(me.x)>470-q||me.z<-350+q||me.z>382-q)CHART.draw(x,me.x,me.z,q,q,sc)}if(WD.reg!=='world'){const q=Math.hypot(W,H)*.62/sc,a=Math.max(L.X0,me.x-q),b=Math.max(L.Z0,me.z-q),a1=Math.min(L.X0+L.W,me.x+q),b1=Math.min(L.Z0+L.H,me.z+q);if(a1>a&&b1>b)x.drawImage(L.c,(a-L.X0)*MS,(b-L.Z0)*MS,(a1-a)*MS,(b1-b)*MS,a,b,a1-a,b1-b)}
 const g=inn?[]:route();if(g.length>1){x.lineCap=x.lineJoin='round';x.strokeStyle='#1d1138';x.lineWidth=7/mini.z;path(x,g);x.strokeStyle='#7df0b8';x.lineWidth=4.2/mini.z;path(x,g)}
 if(COP.area&&COP.w){x.fillStyle='#7cc4ff38';x.strokeStyle='#7cc4ff';x.lineWidth=1.6/mini.z;x.beginPath();x.arc(COP.area.x,COP.area.z,COP.area.r,0,7);x.fill();x.stroke()}
 x.restore();
 const cy=H*(drv?.62:.55),cs=Math.cos(yaw),sn=Math.sin(yaw),X=(px,pz)=>{const dx=(px-me.x)*sc,dz=(pz-me.z)*sc;return[W/2+dx*cs-dz*sn,cy+dx*sn+dz*cs]},rim=W/2-9*u,edge=q=>{const dx=q[0]-W/2,dy=q[1]-H/2,m=Math.hypot(dx,dy);return m>rim?[W/2+dx/m*rim,H/2+dy/m*rim,1]:[q[0],q[1],0]};
 for(const m of marks()){const q=X(m.x,m.z),far=Math.hypot(q[0]-W/2,q[1]-H/2);if(far>W/2+4&&!m.par&&!m.edge)continue;const e=m.par||m.car||m.edge?edge(q):q;dot(x,e[0],e[1],6.6*u*(m.r||1),m.ic,m.c)}
 if(typeof LOVE!=='undefined'&&LOVE.pin&&!VEH.away())for(const m of LOVE.marks()){const q=X(m.x,m.z);if(Math.hypot(q[0]-W/2,q[1]-H/2)<W/2)LOVE.pin(x,m.who,q[0],q[1],8*u)}
 if(COP.w){const b=performance.now()%600<300;for(const v of COP.units){const q=edge(X(v.c.x,v.c.z));if(v.home)continue;x.fillStyle=b?'#ff5d73':'#7cc4ff';x.beginPath();x.arc(q[0],q[1],4.4*u,0,7);x.fill();x.strokeStyle='#1d1138';x.lineWidth=1.4*u;x.stroke()}for(const p of COP.feet){const q=X(p.x,p.z);x.fillStyle=b?'#7cc4ff':'#ff5d73';x.beginPath();x.arc(q[0],q[1],2.8*u,0,7);x.fill()}}
 const d=dest();if(d){const q=edge(X(d.x,d.z));star(x,q[0],q[1],6.4*u)}
 // you
 x.save();x.translate(W/2,cy);if(inn)x.rotate(0);x.scale(u*1.1,u*1.1);x.beginPath();x.moveTo(0,-8);x.lineTo(5.6,6.4);x.lineTo(0,3.2);x.lineTo(-5.6,6.4);x.closePath();x.fillStyle='#ff5d73';x.strokeStyle='#fbf7ff';x.lineWidth=2.6;x.lineJoin='round';x.stroke();x.fill();x.restore();
 const nx=W/2+Math.sin(yaw)*(W/2-10*u),ny=H/2-Math.cos(yaw)*(W/2-10*u);x.font=`800 ${11*u}px Anybody, sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=3.4*u;x.strokeStyle='#1d1138';x.lineJoin='round';x.strokeText('N',nx,ny);x.fillStyle='#fbf7ff';x.fillText('N',nx,ny);x.textBaseline='alphabetic'}
const path=(x,g)=>{x.beginPath();g.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()};
/* ---------- in front of you ---------- */
const PGR=new Map();
function props(){if(PGR.size)return;if(ACTS.plant)ACTS.plant();for(const p of CB.PROPS){const q=Math.floor(p.x/8)+','+Math.floor(p.z/8);let a=PGR.get(q);if(!a)PGR.set(q,a=[]);a.push(p)}}
const nearP=(x,z,r)=>{const o=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const a=PGR.get((Math.floor(x/8)+i)+','+(Math.floor(z/8)+j));if(a)for(const p of a)if(Math.hypot(p.x-x,p.z-z)<r)o.push(p)}return o};
let ST2=[];/* refreshed every couple of seconds: the slow half of what's near */
function street2(){props();ST2=nearP(WD.x,WD.z,14)}
/* a car: whatever part of it you're looking at */
function carIn(L){if(typeof RAIL!=='undefined'&&RAIL.in||typeof FLY!=='undefined'&&FLY.in||typeof SEA!=='undefined'&&SEA.in)return;const lx=WD.x-Math.sin(WD.yaw)*1.2,lz=WD.z-Math.cos(WD.yaw)*1.2,o=VEH.near(lx,lz,.55);if(o&&o!==VEH.me&&Math.abs(WD.y-o.y)<1.2){const l=STREET.carLabel(o);if(l)L.push({x:lx,z:lz,y:WD.y,h:cl(WD.eye+Math.tan(WD.pit)*1.2-WD.y,.4,1.7),r:2.4,label:l,act:()=>STREET.car(o),col:'#fbf7ff'})}}
function cands(){if(WD.reg==='world'||typeof RAIL!=='undefined'&&RAIL.ride){const L=[];for(const f of WORLD.CANDS||[])f(L);if(WD.reg==='world')carIn(L);return L}if(WD.reg!=='city')return typeof INN!=='undefined'?INN.cands(inn):[];const L=[];for(const f of WORLD.CANDS||[])f(L);const x=WD.x,z=WD.z,fx=-Math.sin(WD.yaw),fz=-Math.cos(WD.yaw);
 for(const id in P){const p=P[id],d=Math.hypot(p.dx-x,p.dz-z);if(d>4.6)continue;const l=STREET.doorLabel(p);if(l)L.push({x:p.dx,z:p.dz,y:WD.y,h:1.35,r:2.5,label:l,act:()=>STREET.door(p),col:ICOL[p.k]})}
 carIn(L);
 for(const p of LIFE.PP){if(p.st==='down'||p.st==='flee')continue;const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d>2.6||d<.2)continue;const l=STREET.personLabel(p);if(l)L.push({x:p.x,z:p.z,y:p.st==='sit'?WD.y-.4:p.y,label:l,act:()=>STREET.person(p),r:2,col:'#ff9fc6',kind:'talk'})}
 for(const p of ST2){const d=Math.hypot(p.x-x,p.z-z);if(d>3.2)continue;const l=STREET.propLabel(p);if(l)L.push({x:p.x,z:p.z,y:p.y||WD.y,h:PH1[p.k]||1.05,r:2.1,label:l,act:()=>STREET.prop(p),col:'#7cc4ff'})}
 if(typeof LOVE!=='undefined')LOVE.cands(L);
 STREET.more(L);return L}
const PH1={bench:.5,bin:.8,table:.75,dumpster:1.1,atm:1.3,intercom:1.4,bus:1.4,stall:1.2,ev:1.1,post:1.1,act:1.25};
/* ---------- time passing without you watching ---------- */
async function skip(min,o){o=o||{};stop=0;zz=1;const K=k(),end=CT.t+min;const sp=NET.speed;NET.speed=0;let n=0;try{while(CT.t<end&&!stop){CT.t=Math.min(end,CT.t+5);E.clock();if(++n%6===0){COP.watch();await WORK.gigTick();WORK.fairTick();WORK.jarTick();WORK.inkTick()}if(n%40===0)await new Promise(f=>setTimeout(f,0))}}finally{NET.speed=sp;zz=0}K.hp=Math.min(100,K.hp+(o.rest?min/3:0));for(const d of K.dev){const h=NET.live.get(d.id);if(h&&h.batt!==undefined&&o.rest)h.batt=100}WORK.arcTick();dirty=1;return!stop}
/* fade, let the time go, come back */
function pass(min,o,then){o=o||{};const f=$('fade');WD.active=false;sfx('whoosh');f.classList.add('on');setTimeout(async()=>{const ok=await skip(min,o);if(WD.reg==='city'){LIFE.arriveAt();VEH.arriveAt()}save(1);G.meterCut=true;G.forceFrame=true;setTimeout(()=>f.classList.remove('on'),260);if(then)then(ok);else if(ok)hub()},460)}
/* ---------- in and out of buildings ---------- */
function goIn(id,o){if(typeof INN==='undefined'||!(o&&o.side?INN.side(id):INN.has(id)))return STREET.panel(id);WD.active=false;sfx('door');fadeTp(()=>{K0();inn=id;INN.enter(id,o&&o.pos);save();setTimeout(()=>{hub();if(k().homes[id]&&!COP.w&&!(ckpt.t>CT.t-90))ckpt.t=CT.t,ckpt('in')},60)})}
const K0=()=>{S.wp=S.wp&&inn===null&&S.wp.pl&&Math.hypot(S.wp.x-WD.x,S.wp.z-WD.z)<12?null:S.wp};
function goOut(id,o){id=id||inn;if(INN.D[id]&&INN.D[id].out)return INN.D[id].out(o);WD.active=false;sfx('door');fadeTp(()=>{const f=INN.D[id]&&INN.D[id].bye;INN.leave();inn=null;if(f)f();const b=o&&o.back&&(id==='station'&&CB.PLAT?{x:-180,z:134.6,yaw:0,y:CB.PLAT.T}:behind(P[id])),d=b||TOWN.door(id,1.7);CTY.put(d.x,d.z,d.yaw+Math.PI,d.y);WD.yaw=b&&b.y?Math.PI:b?b.yaw:Math.atan2(-P[id].nx,-P[id].nz);aim();LIFE.arriveAt();VEH.arriveAt();street2();save();setTimeout(hub,60)})}
/* the far side of a building: the first bit of ground back there that you could stand on */
function behind(p){const w=(p.x1-p.x0)/2,l=(p.z1-p.z0)/2;for(let r=2;r<22;r+=2)for(const s of[0,.5,-.5,1,-1]){const x=p.x-p.nx*(w+r)+p.nz*s*w,z=p.z-p.nz*(l+r)+p.nx*s*l,g=CTY.ground(x,z);if(g===null||blockedAt('city',x,z,g,.5)||CTY.topAt(x,z)>1.5)continue;return{x,z,yaw:Math.atan2(p.nx,p.nz)}}return null}
/* put you somewhere in the street */
function drop(x,z,yaw){INN.leave();inn=null;CTY.put(x,z,yaw||0);aim();LIFE.arriveAt();VEH.arriveAt();street2()}
/* ---------- things the rest of the game asks for ---------- */
function hub(){const K=k();closeOv();$('ov').classList.remove('phoneov','mapov');S.resume=null;if(busy)return;S.inWorld=1;show('world');WD.active=true;lastSt='';hud();updObjective();save();if(!WD.touch&&!locked())relock()}
function wx(){const K=k();if(!K)return'clear';const b=Math.floor((CT.t+120)/300),away=CLIME.on,h=away?((WORLD.t()%1440+1440)%1440)/60:CT.h,r=f=>{let q=Math.sin((K.wx||1)*.0137+b*78.233+f*12.9+(away&&CLIME.R?CLIME.R.i*3.17+CLIME.R.j*7.31:0))*43758.5453;return q-Math.floor(q)};let kind=K.wxf||(b<3?'fair':r(1)<.36?'fair':r(1)<.55?'clear':r(1)<.72?'cloudy':r(1)<.82?'fresh':r(1)<.9?'drizzle':r(1)<.975?'rain':'storm');if(h>5&&h<7.5&&(kind==='clear'||kind==='fair'))kind='dawn';return away&&!K.wxf?SKIES.wx(CLIME.wx(kind,r,h)):kind}
function hooks(){VEH.listen('you',(c,sp)=>{if(!k())return;hurt(Math.max(6,(sp-3)*4.6),`${c.S.n}, ${Math.round(sp*2.237)} mph`)});
 VEH.listen('crash',(c,v)=>{if(k()&&c===VEH.me&&v>11){k().hp=Math.max(4,k().hp-(v-10)*1.6);hurtT=performance.now()}});
 VEH.listen('out',()=>{if(k())save()});DRV.onmap=()=>{MAP.open()};DRV.onkey=(q)=>{if(q==='r')toast('Pull over and get out first','var(--butter)');else if(q==='p')MAP.open()};
 let sT=0;CTY.TK.push(dt=>{if((sT-=dt)>0||!k()||inn||WG.on)return;sT=.7;const a=LAND.inCity(WD.x,WD.z)?null:LAND.at(WD.x,WD.z);if(a&&a.id&&!k().seen[a.id])found(a.id)})}
/* somewhere new: its name across the sky, and it's on the map for good */
function found(id){const K=k(),p=LAND.SITE[id];K.seen[id]=Math.round(CT.t);const n=Object.keys(K.seen).length,all=Object.keys(LAND.SITE).length;let e=$('newplace');if(e)e.remove();e=document.createElement('div');e.id='newplace';e.innerHTML=`<b>${esc(p.n)}</b><span>${esc(LAND.WORDS[id]||'')}</span><small>${n===all?'That is everywhere. You have been everywhere.':`${n} of ${all} places outside the city`}</small>`;$('app').appendChild(e);sfx('discover');setTimeout(()=>e.classList.add('go'),4600);setTimeout(()=>e.remove(),5600);dirty=1;if(typeof ACTS!=="undefined"&&ACTS.found)ACTS.found(id,n,all);save()}
/* back to the title */
function quit(){if(k()&&k().night)return TIES.back({q:1});save(1);DESK.forget();if(WG.on)wgEnd(()=>{});inn=null;S.inWorld=0;S=null;document.body.classList.remove('driving');for(const id of['wanted','grab','pings']){const e=$(id);if(e)e.remove()}wOn=0;location.reload()}
return{clock,dest,write,away,leave,SIC,start,resume,saved,save,tick,flash,hub,when,stats,hudC,goal,obj:()=>updObjective(),at,place,inHome,spawnCar,ping,say,hurt,skip,pass,goIn,goOut,drop,cands,mini,layer,marks,dot,mis,MI,route,dest,far,dist,wx,quit,home,street2,mailN,noteCars,ICOL,hud:()=>{lastSt=''},busted:b=>LAW.busted(b),ckpt,cks,cut,back,jump,again,halt(){stop=1},get inn(){return inn},set inn(v){inn=v},get busy(){return busy},get skipping(){return!!zz},get mine(){return mine},get stopped(){return stop}}})();
