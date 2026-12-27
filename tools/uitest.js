// Opens every phone app, every postgame page and every small game, with an empty save, a half-finished one and a full
// one, at four screen sizes, and reports errors, dead buttons and anything that runs off the side. About half a minute.
// Usage: node tools/uitest.js [folder for screenshots] [url=http://localhost:8123/index.html] [only screens matching this pattern, e.g. "wide full app"]
const {chromium}=require('playwright');const path=require('path');
const OUT=process.argv[2]&&process.argv[2]!=='-'?process.argv[2]:null,url=process.argv[3]||'http://localhost:8123/index.html';
const ONLY=process.argv[4]?new RegExp(process.argv[4]):null;
const SIZES={wide:[1440,810],laptop:[1280,640],upright:[390,844],sideways:[844,390]};
(async()=>{const b=await chromium.launch(),bad=[];let n=0;
await Promise.all(Object.entries(SIZES).map(async([sz,[w,h]])=>{const phone=w<900;
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:phone,isMobile:phone}),p=await c.newPage();let where='boot';
 p.on('pageerror',e=>bad.push(`${sz} ${where}: ${e.message} ${(e.stack||'').split('\n')[1]||''}`));
 await p.goto(url+'?test&c='+Date.now(),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__dbg&&__dbg.evalIn,null,{timeout:60000});
 const ev=x=>p.evaluate(x=>__dbg.evalIn(x),x);
 const see=async(name,js)=>{if(ONLY&&!ONLY.test(sz+' '+name))return;where=name;n++;try{await ev(js+';1')}catch(e){bad.push(`${sz} ${name}: ${e.message.split('\n').slice(0,2).join(' ')}`);return}
  // for pictures, let everything finish sliding in and clear any notifications first
  if(OUT){await ev(`$('toasts').innerHTML='';1`);await p.waitForTimeout(+process.env.WAIT||650)}else await p.waitForTimeout(60);
  const o=await ev(`(()=>{const W=innerWidth,o=[],vis=e=>{for(let q=e;q&&q!==document.body;q=q.parentElement){const s=getComputedStyle(q);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return 0;if(q!==e&&/(auto|scroll|hidden)/.test(s.overflowX))return 0}return 1};
   if(document.documentElement.scrollWidth>W+1)o.push('page is '+document.documentElement.scrollWidth+' wide');
   document.querySelectorAll('button,.card,canvas,h2,h3').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>2&&r.height>2&&(r.right>W+2||r.left<-2)&&vis(e))o.push((e.id||e.className||e.tagName)+' '+Math.round(r.left)+'..'+Math.round(r.right)+' "'+(e.textContent||'').trim().slice(0,20)+'"')});
   const t=document.body.innerText;for(const w of['undefined','NaN','[object'])if(t.includes(w))o.push('says "'+w+'": '+t.slice(Math.max(0,t.indexOf(w)-40),t.indexOf(w)+30).replace(/\\s+/g,' '));return o.slice(0,4).join(' | ')})()`);
  if(o)bad.push(`${sz} ${name}: ${o}`);if(OUT)await p.screenshot({path:path.join(OUT,`ui_${sz}_${name.replace(/\W+/g,'_')}.png`)})};
 // four finished weeks behind the full save, so the postgame has paths, runs, people and hints to show
 const RUNS=`META.play=41e6;META.runs=4;META.chpath={};[['family','nextofkin','proof','wake','undercroft','sender'],['shallow','packetloss','proof','sold','sixteen','acquired'],['darkmode','person','proof','wanted','sixteen','suspect'],['shallow','nextofkin','proof','inside','undercroft','burn']].forEach((r,i)=>{const e=r.pop(),q=['readreceipt','tellmoth','misadventure',...r];q.forEach((k,d)=>{if(d)META.chpath[q[d-1]+'>'+k]=1});S.chaps=Object.assign({},q);S.play=5e6+i*7e5;S.h=['nullsleeve','tester','maybe_dave','nullsleeve'][i];ROM.forEach((g,j)=>S.sc[g]=(j*5+i*3)%7===0?6:0);recordEnding(e)});ROM.forEach(g=>S.sc[g]=0);S.h='a_very_long_handle_indeed';S.chaps={};`;
 const SAVE={
  empty:`META.ends={};META.chaps={};META.chend={};S=fresh('tester');S.day=1;S.slot=1;`,
  half:`META.ends={sender:1};META.chaps={tellmoth:1};S=fresh('tester');S.day=4;S.slot=2;S.unl=new Proxy({},{get:()=>1});S.money=17;S.clues=Object.keys(CLUE).slice(0,22);ROM.slice(0,9).forEach((g,i)=>{S.met[g]=1;S.f['met_'+g]=1;S.aff[g]=i*11});Object.keys(ITEMS).slice(0,5).forEach(k=>fx({item:k}));`,
  full:`ENDORDER.forEach(k=>META.ends[k]=1);Object.keys(CHAP).forEach(k=>META.chaps[k]=1);Object.keys(ACH).forEach(k=>META.ach[k]=Date.now());META.loopClosed=1;S=fresh('a_very_long_handle_indeed');S.day=7;S.slot=3;S.unl=new Proxy({},{get:()=>1});S.money=240;S.clues=Object.keys(CLUE);ROM.forEach((g,j)=>{S.met[g]=1;S.f['met_'+g]=1;S.aff[g]=95;for(let i=0;i<6;i++)if(j<17&&i<6-j%4)META.seenSc[g+i]=1;if(j<6)META.seenSc['epi_'+g]=1});${RUNS}Object.keys(ITEMS).forEach(k=>fx({item:k}));`};
 // the title: two used files and an empty one, the menu, a new name, the saves, and a missing achievement or two
 await ev(`loadProf(2);META.name='moth';META.play=26e5;META.last=Date.now()-9e7;saveMeta();loadProf(1);META.name='nullsleeve';META.play=41e6;META.last=Date.now()-6e5;META.runs=3;META.ends={sender:1,edit:1,ghost:1};['tastes','met5','first_solve'].forEach(k=>META.ach[k]=1);saveMeta();S=fresh('nullsleeve');S.day=3;S.slot=2;S.inWorld=1;1`);
 await see('title files',`titleScreen();titleView('files')`);await see('title main',`loadProf(1);titleView('main')`);await see('title name',`titleView('name')`);await see('title load',`titleView('load')`);await see('title achievements',`titleView('main');achScreen()`);
 await ev(`if($('pgx'))$('pgx').remove();document.body.classList.remove('pgon');titleView('files');for(const k in META)delete META[k];Object.assign(META,META_DEF());$('title').classList.remove('on');1`);
 // someone talking, a line of narration, and what you can say back; then a chapter's card
 await ev(SAVE.half+'1');
 await see('talk',`S.met.nyx=1;run([{bg:'bar'},{w:'nyx',e:'s',t:"You left your Bluetooth on. I know what your toothbrush is called."},C({t:'Ask what else they know',hint:'Skill 2',then:[]},{t:'Turn it off, slowly, keeping eye contact',hint:'Clout +1',then:[]},{t:'Tell them its full name',then:[]},{t:'Leave',then:[]})],()=>{})`);await see('talk choices',`$('box').click();$('box').click()`);
 await see('talk narration',`run([{bg:'bar'},N('The ice machine stops. For a second the whole bar can hear itself.')],()=>{})`);await see('chapter card',`S.day=2;S.chaps={2:'misadventure'};chapterCard(2,()=>{})`);await ev(`$('card').classList.remove('on');1`);
 for(const sv in SAVE){
  await ev(`closeOv();if($('pgx'))$('pgx').remove();document.body.classList.remove('pgon');${SAVE[sv]}$('title').classList.remove('on');show('vn');1`);
  await see(sv+' phone',`phone()`);
  for(const a of await ev('Object.keys(APPS)'))await see(sv+' app '+a,`closeOv();phone();phApp='${a}';drawApp('phone')`);
  if(sv==='half'){// the maps: the city, the departures board, and the taxi rank
   for(const m of['phone','station','taxi'])await see(sv+' city '+m,`closeOv();worldOpen('${m}')`);
   await see(sv+' city train picked',`WV.mode='station';WV.sel='con';worldDraw()`);
   await ev(`{const o=$('ov');o.classList.remove('phoneov','mapov','wmapov','appov')}1`);for(const k of['constore','boutique'])await see(sv+' shop '+k,`closeOv();SHOPS['${k}'].open=()=>1;shopOpen('${k}')`);
   await see(sv+' plan',`closeOv();ROM.slice(0,14).forEach(g=>{S.f['met_'+g]=1;S.aff[g]=80;S.sc[g]=4});GAMES.plan({},()=>{})`);await see(sv+' plan filled',`['bea','nyx','priya','juno'].forEach((g,i)=>{const c=[...document.querySelectorAll('.tpick .chip')].find(c=>c.dataset.g===g&&!c.disabled&&c.dataset.t===TASKS[i].k);if(c)c.click()})`);}
  if(sv!=='empty'){for(const s of['sagas','map','ends','scenes','records',...(sv==='full'?['after']:[])])await see(sv+' postgame '+s,`closeOv();postgame('${s}','title')`);
   await see(sv+' postgame chapter',`PGV.sec='map';PGV.node='tellmoth';pgDraw()`);await see(sv+' postgame ending',`PGV.node=null;PGV.end='sender';pgDraw()`);await ev(`PGV.end=null;$('pgx')&&$('pgx').remove();document.body.classList.remove('pgon');1`)}
 }
 // sagas: every group of achievements, a run with two badges on the lanyard, and the end of a run
 for(const g of['any','place','who','saga'])await see('achievements '+g,`closeOv();ACHV.tab='${g}';achScreen()`);await ev(`$('pgx')&&$('pgx').remove();document.body.classList.remove('pgon');1`);
 await see('run on the title',`{const K={name:'Sam Okafor',t:24*1440+600,d0:5,lid:'L1',con:'done',st:{},homes:{home0:{}},veh:[],run:{id:'L1',t0:5*1440,chain:[{s:'con',e:'sender',t:14*1440+545,who:'bea',met:[]}],w:{}}};LS.set(slotKey('city'),JSON.stringify({city:K,where:'Linden Street'}));META.ends.sender=1;$('title').classList.add('on');TS.pressed=true;titleStage('menu');titleCity();titleView('city')}`);
 await see('postgame with a run',`postgame('sagas','title')`);await ev(`$('pgx')&&$('pgx').remove();document.body.classList.remove('pgon');1`);
 await see('run over',`RUNP.over({saga:'con',end:'lastlogin'})`);await ev(`$('over')&&$('over').remove();localStorage.removeItem(slotKey('city'));$('title').classList.remove('on');1`);
 for(const g of await ev(`Object.keys(GAMES).filter(k=>k!=='plan')`)){await see('game '+g,`closeOv();run([{game:'${g}',n:3,who:'priya',keys:['cctv','leak']}],()=>{})`);await ev(`closeOv();1`)}
 for(const k of await ev('ENDORDER.slice(0,40)'))if(sz==='wide'||sz==='upright')await see('ending card '+k,`closeOv();S=fresh('tester');S.day=7;S.slot=4;S.unl=new Proxy({},{get:()=>1});S.partner='bea';finishEnding('${k}')`);
 await c.close()}));
console.log(n+' screens opened, '+bad.length+' problems');for(const x of [...new Set(bad)].slice(0,60))console.log(' '+x);await b.close();process.exit(bad.length?1:0)})();
