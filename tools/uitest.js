// Opens every phone app, every postgame page and every small game, with an empty save, a half-finished one and a full
// one, at four screen sizes, and reports errors, dead buttons and anything that runs off the side. About half a minute.
// Usage: node tools/uitest.js [folder for screenshots] [url=http://localhost:8123/index.html]
const {chromium}=require('playwright');const path=require('path');
const OUT=process.argv[2]&&process.argv[2]!=='-'?process.argv[2]:null,url=process.argv[3]||'http://localhost:8123/index.html';
const SIZES={wide:[1440,810],laptop:[1280,640],upright:[390,844],sideways:[844,390]};
(async()=>{const b=await chromium.launch(),bad=[];let n=0;
await Promise.all(Object.entries(SIZES).map(async([sz,[w,h]])=>{const phone=w<900;
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:phone,isMobile:phone}),p=await c.newPage();let where='boot';
 p.on('pageerror',e=>bad.push(`${sz} ${where}: ${e.message} ${(e.stack||'').split('\n')[1]||''}`));
 await p.goto(url+'?test&c='+Date.now(),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__dbg&&__dbg.evalIn,null,{timeout:60000});
 const ev=x=>p.evaluate(x=>__dbg.evalIn(x),x);
 const see=async(name,js)=>{where=name;n++;try{await ev(js+';1')}catch(e){bad.push(`${sz} ${name}: ${e.message.split('\n').slice(0,2).join(' ')}`);return}
  await p.waitForTimeout(60);
  const o=await ev(`(()=>{const W=innerWidth,o=[],vis=e=>{for(let q=e;q&&q!==document.body;q=q.parentElement){const s=getComputedStyle(q);if(s.display==='none'||s.visibility==='hidden'||+s.opacity===0)return 0;if(q!==e&&/(auto|scroll|hidden)/.test(s.overflowX))return 0}return 1};
   if(document.documentElement.scrollWidth>W+1)o.push('page is '+document.documentElement.scrollWidth+' wide');
   document.querySelectorAll('button,.card,canvas,h2,h3').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>2&&r.height>2&&(r.right>W+2||r.left<-2)&&vis(e))o.push((e.id||e.className||e.tagName)+' '+Math.round(r.left)+'..'+Math.round(r.right)+' "'+(e.textContent||'').trim().slice(0,20)+'"')});
   const t=document.body.innerText;for(const w of['undefined','NaN','[object'])if(t.includes(w))o.push('says "'+w+'": '+t.slice(Math.max(0,t.indexOf(w)-40),t.indexOf(w)+30).replace(/\\s+/g,' '));return o.slice(0,4).join(' | ')})()`);
  if(o)bad.push(`${sz} ${name}: ${o}`);if(OUT)await p.screenshot({path:path.join(OUT,`ui_${sz}_${name.replace(/\W+/g,'_')}.png`)})};
 const SAVE={
  empty:`META.ends={};META.chaps={};META.chend={};S=fresh('tester');S.day=1;S.slot=1;`,
  half:`META.ends={sender:1};META.chaps={tellmoth:1};S=fresh('tester');S.day=4;S.slot=2;S.unl=new Proxy({},{get:()=>1});S.money=17;S.clues=Object.keys(CLUE).slice(0,22);ROM.slice(0,9).forEach((g,i)=>{S.met[g]=1;S.f['met_'+g]=1;S.aff[g]=i*11});Object.keys(ITEMS).slice(0,5).forEach(k=>fx({item:k}));`,
  full:`ENDORDER.forEach(k=>META.ends[k]=1);Object.keys(CHAP).forEach(k=>META.chaps[k]=1);Object.keys(ACH).forEach(k=>META.ach[k]=Date.now());META.loopClosed=1;S=fresh('a_very_long_handle_indeed');S.day=7;S.slot=3;S.unl=new Proxy({},{get:()=>1});S.money=240;S.clues=Object.keys(CLUE);ROM.forEach(g=>{S.met[g]=1;S.f['met_'+g]=1;S.aff[g]=95});Object.keys(ITEMS).forEach(k=>fx({item:k}));`};
 for(const sv in SAVE){
  await ev(`closeOv();if($('pgx'))$('pgx').remove();document.body.classList.remove('pgon');${SAVE[sv]}$('title').classList.remove('on');show('vn');1`);
  await see(sv+' phone',`phone()`);
  for(const a of await ev('Object.keys(APPS)'))await see(sv+' app '+a,`closeOv();phone();phApp='${a}';drawApp('phone')`);
  if(sv!=='empty'){for(const s of['map','ends','scenes','records',...(sv==='full'?['after']:[])])await see(sv+' postgame '+s,`closeOv();postgame('${s}','title')`);
   await see(sv+' postgame chapter',`PGV.sec='map';PGV.node='tellmoth';pgDraw()`);await see(sv+' postgame ending',`PGV.node=null;PGV.end='sender';pgDraw()`);await ev(`PGV.end=null;$('pgx')&&$('pgx').remove();document.body.classList.remove('pgon');1`)}
 }
 for(const g of await ev(`Object.keys(GAMES).filter(k=>k!=='plan')`)){await see('game '+g,`closeOv();run([{game:'${g}',n:3,who:'priya',keys:['cctv','leak']}],()=>{})`);await ev(`closeOv();1`)}
 for(const k of await ev('ENDORDER.slice(0,40)'))if(sz==='wide'||sz==='upright')await see('ending card '+k,`closeOv();S=fresh('tester');S.day=7;S.slot=4;S.unl=new Proxy({},{get:()=>1});S.partner='bea';finishEnding('${k}')`);
 await c.close()}));
console.log(n+' screens opened, '+bad.length+' problems');for(const x of [...new Set(bad)].slice(0,60))console.log(' '+x);await b.close();process.exit(bad.length?1:0)})();
