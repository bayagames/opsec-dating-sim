/* ============ POSTGAME: the screen ============
   Fullscreen, everywhere (title screen and phone). Opens only once this file has seen an ending.
   Four rooms, along the top: The Week (a map of every big choice, left to right, that you can drag and zoom),
   Endings (the gallery and what you know about each), Scenes (watch again), Records (every run, hints, achievements).
   Once everything's been given back, a fifth: The Week After. */
const PGV={sec:'sagas',saga:'con',end:null,node:null,tx:40,ty:0,k:1,fit:true,from:'title'};
const pgOpen=()=>Object.keys(META.ends||{}).length>0;
const fmtDur=ms=>{const m=Math.round((ms||0)/60000),h=Math.floor(m/60);return h?h+'h '+String(m%60).padStart(2,'0')+'m':m+'m'};
const TIERC={good:'var(--mint)',mixed:'var(--butter)',bad:'var(--coral)',true:'#c9b6ff',secret:'#7cc4ff'};
const TIERN={true:'True ending',good:'Ending',mixed:'Ending',bad:'Bad ending',secret:'Secret ending'};
/* opening and closing: from the title, or from the phone (where it sits over the phone and returns to it) */
function postgame(sec,from){if(!pgOpen()){toast('Finish a run to open the postgame','var(--dim)');return}
 if(sec)PGV.sec=sec;PGV.from=from||(S&&S.inWorld&&$('ov').classList.contains('phoneov')?'phone':PGV.from||'title');
 pgDraw();
 if(typeof hzUnlocked==='function'&&hzUnlocked()&&!(META.hz&&(META.hz.starts||META.hz.hinted))){hzMeta().hinted=1;saveMeta();setTimeout(()=>toast('Somewhere in the Ring, a phone is off the hook.','#9a8fb0'),2600)}}
function pgEsc(){if(PGV.end||PGV.node!==null&&PGV.node!==undefined){PGV.end=null;PGV.node=null;pgDraw();return}pgClose()}
function pgClose(){const el=$('pgx');if(el)el.remove();document.body.classList.remove('pgon');if(PGV.from==='phone'&&S&&S.inWorld){phone()}else if($('title').classList.contains('on'))titleView('main')}
const PGSEC={sagas:['Sagas','star'],map:['The week','postgame'],ends:['Endings','end'],scenes:['Scenes','hearts'],records:['Records','stats'],after:['The week after','time'],ach:['Achievements','achieve']};
function pgShell(inner,rail){let el=$('pgx'),still=!!el;if(!el){el=document.createElement('div');el.id='pgx';$('app').appendChild(el)}document.body.classList.add('pgon');
 const T=PGSEC[rail?PGV.sec:'ach']||PGSEC.map,os=el.querySelector('.pgpad'),same=el.dataset.sec===T[0]&&os?os.scrollTop:0;el.dataset.sec=T[0];el.className=still?'still':'';el.style.setProperty('--ac',T[0]==='Endings'?'var(--coral)':T[0]==='Scenes'?'#ff9fc6':T[0]==='Records'?'#ffb35c':T[0]==='The week after'?'var(--sky)':'var(--butter)');
 el.innerHTML=`<div class="mtop pgtop">${stk(T[1])}<b>${T[0]}</b>${rail?`<nav class="atabs pgrail" aria-label="Postgame">${rail}</nav>`:''}<span class="mclk">${esc(META.name||'File '+PROF)}</span><button class="pback px" id="pgClose" aria-label="Close"></button></div><section class="pgsec">${inner}</section>`;
 if(same){const n=el.querySelector('.pgpad');if(n)n.scrollTop=same}
 $('pgClose').onclick=pgClose;
 el.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>{PGV.sec=b.dataset.sec;PGV.end=null;PGV.node=null;pgDraw()});
 return el}
function pgRail(){return['sagas','map','ends','scenes','records',...(META.loopClosed?['after']:[])].map(k=>`<button class="pgnav ${PGV.sec===k?'on':''}" data-sec="${k}">${PGSEC[k][0]}</button>`).join('')}
function pgDraw(){const f={sagas:pgSagas,map:pgMap,ends:pgEnds,scenes:pgScenes,records:pgRecords,after:pgAfter}[PGV.sec]||pgSagas;f()}
/* ---------- The shelf: every saga there is, and how much of each you've seen. The rooms after it belong to the one you pick ---------- */
function pgSagas(){const c=PLAY.saved(),K=c&&c.city;
 const card=Z=>{const W=SAGA.ways(Z.id),got=Z.order.filter(k=>META.ends[k]),pp=Z.cast.filter(metEver),A=achVis().filter(q=>ACHV.of(q).s===Z.id&&ACHV.of(q).g==='saga'),ag=ACHV.cnt(A),m=(n,of,t,c)=>`<div><b>${n}<small>/${of}</small></b><span>${t}</span>${bar(n/of*100,c)}</div>`;
  return`<article class="sgc"><div class="sgb">${chBanner(Z.art,{lite:1})}</div><div class="sgi"><h2>${esc(Z.n)}</h2><p class="sgw">${esc(Z.at)}, ${esc(Z.dates)}</p><p>${esc(Z.blurb)}</p>
  <div class="sgm">${m(got.length,Z.order.length,'endings','var(--coral)')}${m(pp.length,Z.cast.length,'people met','#ff9fc6')}${m(ag,A.length,'achievements','var(--butter)')}</div>
  <h4>Ways in</h4><ul class="sgways">${W.map(w=>`<li class="${w.got?'got':''}"><b>${w.got||w.id==='home'||w.id==='train'?esc(w.n):'Not found yet'}</b><span>${w.got?esc(w.d):w.id==='home'||w.id==='train'?esc(w.d):'There is another way in.'}</span></li>`).join('')}</ul>
  <div class="row">${Z.rooms.filter(r=>r!=='after'||META.loopClosed).map((r,i)=>`<button class="btn ${i?'':'pri'}" data-sec="${r}">${PGSEC[r][0]}</button>`).join('')}</div></div></article>`};
 pgShell(`<div class="pgpad pgshelf"><div class="sgl">${SAGA.LIST.map(card).join('')}</div><aside class="sgr"><h4>Your run</h4>${K?RUNP.links(K,{long:1}):'<p class="small">Nobody is living in Brannock at the moment. Start a new game, or carry on from an ending.</p>'}</aside></div>`,pgRail())}
/* ---------- The Week: the chapters, left to right ----------
   A column for each day. In it, the chapters that day can be (the version you get depends on the choices before it);
   the big choices sit between the columns; the endings make the last column, each joined to the chapter it comes out
   of. Chapters you've reached show their banner; ones you haven't are greyed; secret ones stay hidden until found.
   The paths you've actually taken are lit, and "Last run" traces your most recent week. */
const PGL={cw:356,w:270,bh:104,h:172,ry:206,ew:236,eh:38,eg:50,r:14};
const PGDEC=[[2,'Who you told'],[3,'Mira\'s ask'],[5,'The frame, and the offer'],[6,'The plan']];
// top to bottom in each column, chosen so the lines between columns cross as little as possible
const PGORD={3:['statement','family','shallow','darkmode'],4:['nextofkin','person','packetloss'],6:['sold','inside','wanted','wake'],7:['seven','undercroft','sixteen']};
function pgLayout(){const seen=META.chaps||{};
 const vis=k=>!CHAP[k].secret||seen[k];
 const nodes={},cols=[];
 for(let d=0;d<=7;d++){const ks=(PGORD[d]||CHORDER.filter(k=>CHAP[k].day===d)).filter(vis);cols[d]=ks;ks.forEach((k,i)=>nodes[k]={k,d,i,x:d*PGL.cw,y:(i-(ks.length-1)/2)*PGL.ry})}
 // endings: in groups, one for each chapter they come out of, each group as close to its chapter as it can sit
 const src=k=>{const r=(Object.keys(META.chend||{}).find(e=>e.endsWith('>'+k))||'').split('>')[0]||endSrc(k);return nodes[r]?r:nodes[endSrc(k)]?endSrc(k):'sixteen'};
 const by={};for(const k of ENDORDER){(by[src(k)]=by[src(k)]||[]).push(k)}
 const groups=Object.keys(by).map(s=>({src:s,ends:by[s],h:PGL.eg+by[s].length*PGL.eh})).sort((a,b)=>nodes[a.src].y-nodes[b.src].y);
 let bot=-1e9;for(const g of groups){g.x=8*PGL.cw+30;g.y=Math.max(bot+28,nodes[g.src].y-g.h/2);bot=g.y+g.h}
 // pull the whole stack back towards the middle
 const mid=(groups[0].y+bot)/2,ctr=groups.reduce((a,g)=>a+nodes[g.src].y,0)/groups.length;for(const g of groups)g.y+=ctr-mid;
 const ys=[...Object.values(nodes).map(n=>[n.y-PGL.h/2,n.y+PGL.h/2]).flat(),...groups.map(g=>[g.y,g.y+g.h]).flat()];
 return{nodes,cols,groups,top:Math.min(...ys)-34,bot:Math.max(...ys)+34,w:8*PGL.cw+30+PGL.ew}}
/* a line like a train map: out of the right of one card, along to its own lane in the gap, up or down, into the next */
function pgPath(x1,y1,x2,y2,lx){const r=Math.min(PGL.r,Math.abs(y2-y1)/2);if(Math.abs(y2-y1)<1)return`M${x1},${y1} H${x2}`;const s=y2>y1?1:-1;
 return`M${x1},${y1} H${lx-r} Q${lx},${y1} ${lx},${y1+s*r} V${y2-s*r} Q${lx},${y2} ${lx+r},${y2} H${x2}`}
function pgMap(){const T=pgLayout(),seen=META.chaps||{},path=META.chpath||{},chend=META.chend||{},last=PGV.last?(META.lastPath||[]):null;
 const onLast=k=>last&&last.includes(k),lastEnd=last&&META.hist&&META.hist[0]?META.hist[0].k:null;
 const card=n=>{const C=CHAP[n.k],s=!!seen[n.k],cls=['ct',s?'seen':'',PGV.node===n.k?'sel':'',last?(onLast(n.k)?'onpath':'off'):''].join(' ');
  const ban=chBanner(n.k,{lite:1}).replace('<svg ','<svg x="0" y="0" width="'+PGL.w+'" height="'+PGL.bh+'" ');
  return`<g class="${cls}" data-c="${n.k}" transform="translate(${n.x},${n.y-PGL.h/2})"><rect class="ctsh" y="6" width="${PGL.w}" height="${PGL.h}" rx="16"/><rect class="ctbg" width="${PGL.w}" height="${PGL.h}" rx="16"/>
  ${s?`<g clip-path="url(#pgClip)" class="ctban">${ban}</g>`:`<text class="ctlock" x="${PGL.w/2}" y="${PGL.bh/2+22}" text-anchor="middle">?</text>`}
  <text class="ctn" x="16" y="${PGL.bh+29}">${esc(C.t)}</text>${C.via?`<text class="ctv" x="16" y="${PGL.bh+51}">${esc(C.via.length>36?C.via.slice(0,35)+'…':C.via)}</text>`:''}${s&&seen[n.k]>1?`<g transform="translate(${PGL.w-20} 20)"><circle r="14" class="ctx"/><text class="ctxt" y="5" text-anchor="middle">${seen[n.k]}</text></g>`:''}</g>`};
 // chapter to chapter: each target in the next column has its own lane, so lines into it share one track
 let E='';
 for(const k in T.nodes){const a=T.nodes[k];for(const nx of CHAP[k].next){const b=T.nodes[nx];if(!b)continue;const n=T.cols[b.d].length,gx=a.x+PGL.w,lx=gx+(b.i+1)*(b.x-gx)/(n+1);
  const lit=!!path[k+'>'+nx],on=last&&lit&&onLast(k)&&onLast(nx)&&last.indexOf(nx)===last.indexOf(k)+1;
  E+=`<path class="ce ${lit?'lit':''} ${on?'onpath':''}" data-a="${k}" data-b="${nx}" d="${pgPath(gx,a.y,b.x-6,b.y,lx)}" marker-end="url(#pgArr${on?'O':lit?'L':''})"/>`}}
 // chapter to its endings: one line to the group
 T.groups.forEach((g,gi)=>{const a=T.nodes[g.src],gx=a.x+PGL.w,lx=gx+(gi+1)*(g.x-gx)/(T.groups.length+1),ty=Math.max(g.y+20,Math.min(g.y+g.h-16,a.y));
  const lit=g.ends.some(e=>chend[g.src+'>'+e]),on=last&&lastEnd&&g.ends.includes(lastEnd)&&onLast(g.src);
  E+=`<path class="ce ${lit?'lit':''} ${on?'onpath':''}" data-a="${g.src}" data-b="eg:${g.src}" d="${pgPath(gx,a.y,g.x-6,ty,lx)}" marker-end="url(#pgArr${on?'O':lit?'L':''})"/>`});
 const grp=g=>`<g class="eg ${last?(g.ends.includes(lastEnd)?'onpath':'off'):''}" data-g="${g.src}" transform="translate(${g.x},${g.y})"><rect class="egbg" width="${PGL.ew}" height="${g.h}" rx="16"/><text class="egk" x="18" y="29">${esc(CHAP[g.src].t)}</text>
  ${g.ends.map((k,i)=>{const got=!!META.ends[k],I=ENDINFO[k],c=TIERC[I[2]];return`<g class="tn te ${got?'got':''} ${PGV.end===k?'sel':''} ${last?(lastEnd===k?'onpath':''):''}" data-e="${k}" transform="translate(9,${PGL.eg+7+i*PGL.eh})"><rect x="0" y="-16" width="${PGL.ew-18}" height="32" rx="10"/><circle cx="17" cy="0" r="6" style="fill:${got?c:'none'};stroke:${got?'#1d1138':c}"/><text x="32" y="5.500">${esc(got?I[0]:'Not found')}</text></g>`}).join('')}</g>`;
 // the days stay along the top while the rest moves under them
 const heads=[0,1,2,3,4,5,6,7].map(d=>`<text class="pgday" data-x="${d*PGL.cw+PGL.w/2}" y="36" text-anchor="middle">${d?DAYN[d]:'Before'}</text>`).join('')+`<text class="pgday" data-x="${8*PGL.cw+30+PGL.ew/2}" y="36" text-anchor="middle">Endings</text>`+PGDEC.map(([d,t])=>`<text class="cdec" data-x="${d*PGL.cw+PGL.w+(PGL.cw-PGL.w)/2}" y="60" text-anchor="middle">${esc(t)}</text>`).join('');
 const gotCh=CHORDER.filter(k=>seen[k]).length,nEnd=Object.keys(META.ends).length,hasLast=META.lastPath&&META.lastPath.length;
 const inner=`<div class="pgmapwrap"><div class="pgmh"><p class="lead">You've seen ${gotCh} ${gotCh===1?'chapter':'chapters'} and ${nEnd} of ${ENDORDER.length} endings. What you choose one day decides which chapter you wake up in the next.</p>
  ${hasLast?`<button class="btn pglast ${PGV.last?'on':''}" id="pgLast">${PGV.last?'Showing your last run':'Show your last run'}</button>`:''}</div>
  <div class="pgcanvas" id="pgCanvas"><svg id="pgSvg" width="100%" height="100%"><defs><clipPath id="pgClip"><path d="M5 17a12 12 0 0 1 12-12H${PGL.w-17}a12 12 0 0 1 12 12V${PGL.bh}H5Z"/></clipPath>
   ${[['','#7a68b8'],['L','#7df0b8'],['O','#ffd166']].map(([k,c])=>`<marker id="pgArr${k}" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L8 5 L0 9z" fill="${c}"/></marker>`).join('')}<linearGradient id="pgHg" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#1d1138"/><stop offset="1" stop-color="#1d1138" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="transparent"/>
   <g id="pgView">${[0,1,2,3,4,5,6,7].map(d=>`<rect class="ccol" x="${d*PGL.cw-16}" y="${T.top}" width="${PGL.w+32}" height="${T.bot-T.top}" rx="26"/>`).join('')}${E}${Object.values(T.nodes).map(card).join('')}${T.groups.map(grp).join('')}</g><g id="pgHeads"><rect width="100%" height="82" fill="url(#pgHg)"/>${heads}</g></svg>
   <div class="mzoom"><button id="pgZi" aria-label="Zoom in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button><button id="pgZo" aria-label="Zoom out"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12h14"/></svg></button><button id="pgZf" aria-label="Fit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button></div>
   <div class="pglegend"><span><i class="lg"></i>Not yet</span><span><i class="lg lit"></i>A way you've gone</span><span><i class="lg path"></i>Your last run</span></div>
   ${pgDetail()}</div></div>`;
 const el=pgShell(inner,pgRail());const cv=$('pgCanvas'),svg=$('pgSvg'),G_=$('pgView');
 if($('pgLast'))$('pgLast').onclick=()=>{PGV.last=!PGV.last;pgMap()};
 const HD=[...$('pgHeads').querySelectorAll('text')];
 const apply=()=>{const k=PGV.k;G_.setAttribute('transform',`translate(${PGV.tx},${PGV.ty}) scale(${k})`);for(const t of HD){t.setAttribute('x',PGV.tx+t.dataset.x*k);if(t.classList.contains('cdec'))t.style.display=k<.5?'none':'';else t.style.fontSize=Math.max(11,Math.min(28,74*k))+'px'}};
 const fit=()=>{const r=cv.getBoundingClientRect(),H=T.bot-T.top;const k=Math.min(1.1,Math.max(.18,Math.min((r.width-40)/T.w,(r.height-100)/H)));PGV.k=k;PGV.tx=(r.width-T.w*k)/2;PGV.ty=70+(r.height-90-H*k)/2-T.top*k;apply()};
 // open on the start of the week at a size you can read; the fit button shows all of it
 const home=()=>{const r=cv.getBoundingClientRect();PGV.k=r.width<700?.62:Math.max(.62,Math.min(.9,(r.height-90)/(4*PGL.ry)));PGV.tx=28;PGV.ty=(r.height+60)/2;apply();show()};
 // whatever you've picked slides out from under its panel
 const show=()=>{const n=PGV.node?T.nodes[PGV.node]:null,g=!n&&PGV.end?T.groups.find(g=>g.ends.includes(PGV.end)):null;if(!n&&!g)return;const r=cv.getBoundingClientRect(),up=r.width<700,W=r.width-(up?0:r.height<420?330:420),x=(n||g).x*PGV.k+PGV.tx,w=(n?PGL.w:PGL.ew)*PGV.k,y=(n?n.y:g.y+PGL.eg+7+g.ends.indexOf(PGV.end)*PGL.eh)*PGV.k+PGV.ty;
  if(x+w>W-24)PGV.tx-=x+w-W+24;else if(x<24)PGV.tx+=24-x;const lo=n?PGL.h*PGV.k/2+76:100,hi=up?r.height*.42-20:r.height-(n?PGL.h*PGV.k/2+20:30);if(y>hi)PGV.ty-=y-Math.max(lo,hi);else if(y<lo)PGV.ty+=lo-y;apply()};
 if(PGV.fit){PGV.fit=false;requestAnimationFrame(home)}else{apply();if(PGV.node||PGV.end)show()}
 const zoomAt=(f,cx,cy)=>{const k=Math.min(2.2,Math.max(.15,PGV.k*f));PGV.tx=cx-(cx-PGV.tx)*k/PGV.k;PGV.ty=cy-(cy-PGV.ty)*k/PGV.k;PGV.k=k;apply()};
 $('pgZi').onclick=()=>{const r=cv.getBoundingClientRect();zoomAt(1.25,r.width/2,r.height/2)};$('pgZo').onclick=()=>{const r=cv.getBoundingClientRect();zoomAt(.8,r.width/2,r.height/2)};$('pgZf').onclick=fit;
 cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect();zoomAt(e.deltaY<0?1.12:.89,e.clientX-r.left,e.clientY-r.top)},{passive:false});
 const P=new Map();let moved=0,pinch=null;
 const drop=e=>{P.delete(e.pointerId);if(P.size<2)pinch=null;svg.classList.remove('grab')};
 svg.addEventListener('dragstart',e=>e.preventDefault());
 svg.addEventListener('lostpointercapture',drop);
 svg.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();try{svg.setPointerCapture(e.pointerId)}catch(_){}svg.classList.add('grab');P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(P.size===2){const[a,b]=[...P.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 svg.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;if(e.pointerType==='mouse'&&!(e.buttons&1)){drop(e);return}const o=P.get(e.pointerId),dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===2&&pinch){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=cv.getBoundingClientRect();zoomAt(d/pinch,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);pinch=d;moved=99;return}
  moved+=Math.abs(dx)+Math.abs(dy);PGV.tx+=dx;PGV.ty+=dy;apply()});
 const up=e=>{if(!P.has(e.pointerId))return;drop(e);if(moved>6||P.size)return;
  const t=document.elementFromPoint(e.clientX,e.clientY),g=t&&t.closest&&t.closest('.tn,.ct');if(!g){if(PGV.end||PGV.node){PGV.end=null;PGV.node=null;pgMap()}return}
  if(g.dataset.e){PGV.end=g.dataset.e;PGV.node=null}else{PGV.node=g.dataset.c;PGV.end=null}pgMap()};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',drop);
 const focus=k=>{G_.classList.toggle('focus',!!k);G_.querySelectorAll('.hl').forEach(x=>x.classList.remove('hl'));if(!k)return;const set=pgThrough(k);
  G_.querySelectorAll('.ct').forEach(x=>{if(set.has(x.dataset.c))x.classList.add('hl')});
  G_.querySelectorAll('.ce').forEach(x=>{const b=x.dataset.b;if(set.has(x.dataset.a)&&(set.has(b)||b.startsWith('eg:')&&set.has(b.slice(3))))x.classList.add('hl')});
  G_.querySelectorAll('.eg').forEach(x=>{if(set.has(x.dataset.g))x.classList.add('hl')})};
 const base=PGV.node||(PGV.end?(Object.keys(META.chend||{}).find(e=>e.endsWith('>'+PGV.end))||'').split('>')[0]||endSrc(PGV.end):null);
 focus(base);
 G_.addEventListener('mouseover',e=>{if(P.size)return;const g=e.target.closest&&e.target.closest('.ct,.eg');focus(g?(g.dataset.c||g.dataset.g):base)});
 G_.addEventListener('mouseleave',()=>focus(base));
 pgDetailWire()}
/* every chapter on some path through k: everything that can lead to it, and everything it can lead to */
function pgThrough(k){const set=new Set([k]);const up=[k],dn=[k];
 while(up.length){const x=up.pop();for(const p in CHAP)if(CHAP[p].next.includes(x)&&!set.has(p)){set.add(p);up.push(p)}}
 const seenDn=new Set([k]);while(dn.length){const x=dn.pop();for(const n of CHAP[x].next)if(!seenDn.has(n)){seenDn.add(n);set.add(n);dn.push(n)}}
 return set}
/* the drawer on the right: a chapter, or an ending */
function pgDetail(){if(PGV.end)return`<aside class="pgdrawer">${pgEndCard(PGV.end)}</aside>`;
 const k=PGV.node;if(!k||!CHAP[k])return'';const C=CHAP[k],n=(META.chaps||{})[k]||0,s=n>0;
 const nexts=C.next.filter(x=>!CHAP[x].secret||(META.chaps||{})[x]);
 const ends=ENDORDER.filter(e=>(META.chend||{})[k+'>'+e]||(!(Object.keys(META.chend||{}).some(x=>x.endsWith('>'+e)))&&endSrc(e)===k));
 return`<aside class="pgdrawer pgchd"><button class="pback px pgdx" id="pgDx" aria-label="Close"></button><div class="pgchb ${s?'':'dim'}">${chBanner(k)}</div><div class="pgdin">
 <p class="pgsub">${C.n?esc(DAYN[C.day])+', chapter '+C.n:esc(DAYN[0])}</p><h3>${s||C.via?esc(C.t):'Not reached yet'}</h3>
 <p class="pglede">${s?esc(C.d):'You haven\'t been here yet.'}</p>
 ${C.via?`<h4>How you get here</h4><p>${esc(C.via)}.</p>`:''}
 ${s?`<p class="small">You've been here in ${n} run${n>1?'s':''}.</p>`:''}
 ${nexts.length?`<h4>What can come next</h4><div class="chips">${nexts.map(x=>`<button class="pgchip ${(META.chaps||{})[x]?'got':''}" data-c="${x}">${esc(CHAP[x].t)}</button>`).join('')}</div>`:''}
 ${ends.length?`<h4>Endings from here</h4><div class="chips">${ends.map(e=>`<button class="pgchip ${META.ends[e]?'got':''}" data-e="${e}">${META.ends[e]?esc(ENDINFO[e][0]):'Not found'}</button>`).join('')}</div>`:''}</div></aside>`}
function pgDetailWire(){const x=$('pgDx');if(x)x.onclick=()=>{PGV.end=null;PGV.node=null;pgDraw()};
 document.querySelectorAll('#pgx .pgdrawer [data-e]').forEach(b=>b.onclick=()=>{PGV.end=b.dataset.e;PGV.node=null;pgDraw()});
 document.querySelectorAll('#pgx .pgdrawer [data-c]').forEach(b=>b.onclick=()=>{PGV.node=b.dataset.c;PGV.end=null;pgDraw()})}
function pgEndCard(k){const E=ENDINFO[k],got=!!META.ends[k],V=(META.endv&&META.endv[k])||[],hinted=HINTS.some(h=>META.hints.includes(h.id)&&!h.riddle&&h.t.toLowerCase().includes(E[0].toLowerCase()));
 return`<button class="pback px pgdx" id="pgDx" aria-label="Close"></button><div class="pgchb ${got?'':'dim'}">${endBanner(k)}</div><div class="pgdin"><p class="pgsub" style="color:${TIERC[E[2]]}">${TIERN[E[2]]}</p><h3>${got?esc(E[0]):'Not found yet'}</h3>${got?`<p class="pglede">${esc(E[1])}</p>`:''}
 <h4>How</h4><p>${got||hinted?esc(ENDHOW[k]||''):'You don\'t know yet. Every ending you find teaches you a little more: look at your hints in Records.'}</p>
 ${V.length?`<h4>${V.length>1?'Your versions':'Your version'}</h4>${V.map(v=>`<div class="pgver"><div class="pgvh"><b>${esc(v.h)}</b><span>${fmtTime(v.at)}</span></div>${v.loved.length?`<div class="pgfaces">${v.loved.map(g=>facePin(g,'h')).join('')}</div>`:''}<p>${whyLines(v).map(esc).join(' ')}</p></div>`).join('')}`:''}</div>`}
/* ---------- Endings: the gallery ---------- */
const PGTAG={true:'True ending',secret:'Secret ending',good:'Good ending',mixed:'Mixed ending',bad:'Bad ending'};
function pgEnds(){const tier=['true','secret','good','mixed','bad'],ks=[...ENDORDER].sort((a,b)=>tier.indexOf(ENDINFO[a][2])-tier.indexOf(ENDINFO[b][2])),n=Object.keys(META.ends).length;
 const inner=`<div class="pgsplit ${PGV.end?'open':''}"><div class="pgpad"><p class="lead">${n===ENDORDER.length?'You\'ve found all '+n:'You\'ve found '+n+' of '+ENDORDER.length}. Who you love shows up in every one of them.</p>
 <div class="pggrid">${ks.map(k=>{const got=META.ends[k],t=ENDINFO[k][2],V=(META.endv&&META.endv[k])||[],g=V.length&&V[0].loved[0];return`<button class="pgcard ${got?'got':''} ${t==='true'||t==='secret'?'big':''} ${PGV.end===k?'sel':''}" data-e="${k}" style="--c:${TIERC[t]}">${got?endBanner(k,{par:'xMaxYMid'}):stk('what')}<i class="pgtag">${PGTAG[t]}</i><span class="pgct"><b>${got?esc(ENDINFO[k][0]):'Not found yet'}</b>${got?`<small>${esc(ENDINFO[k][1])}</small>`:''}</span>${g&&CH[g]?facePin(g,'h'):''}</button>`}).join('')}</div></div>
 ${PGV.end?`<aside class="pgdrawer pgside">${pgEndCard(PGV.end)}</aside>`:''}</div>`;
 pgShell(inner,pgRail());document.querySelectorAll('#pgx .pgcard').forEach(b=>b.onclick=()=>{PGV.end=b.dataset.e;pgEnds()});pgDetailWire()}
/* ---------- Scenes: watch again ---------- */
function pgScenes(){const sc=META.seenSc||{},inRun=S&&S.inWorld&&!S.ending&&!S.replay;const tot=ROM.length*6,seen=ROM.reduce((a,g)=>a+[0,1,2,3,4,5].filter(i=>sc[g+i]).length,0);
 const left=ROM.filter(g=>!sc[g+'0']).length;
 const inner=`<div class="pgpad"><p class="lead">You've seen ${seen} of ${tot}, across every run.${inRun?' You can watch them again from the title screen.':' Watch any of them again. It won\'t change anything.'}</p>
 <div class="pgpeople">${ROM.filter(g=>[0,1,2,3,4,5].some(i=>sc[g+i])).map(g=>{const ids=[0,1,2,3,4,5].map(i=>g+i),n=ids.filter(id=>sc[id]).length;return`<div class="pgperson" style="--hc:${CH[g].col}"><div class="pgph">${head(lookOf(g),n===6?'h':'n')}</div><div class="pgpb"><b>${CH[g].name}</b><div class="pgdots">${ids.map((id,i)=>`<button class="pgsd ${sc[id]?'on':''} ${i===5?'ht':''}" ${sc[id]&&!inRun?`data-r="${id}"`:'disabled'} title="${i===5?'The last scene':i===4?'With a friend':i===0?'Meeting':'Scene '+i}">${i===5?stk('hearts'):i+1}</button>`).join('')}</div>${sc['epi_'+g]?`<button class="btn pgsd2" ${inRun?'disabled':`data-r="epi_${g}"`}>The week after</button>`:''}</div></div>`}).join('')}</div>${left?`<p class="pgleft">${left===ROM.length?'Nobody here yet. Go and meet someone.':`There ${left===1?'is one person':'are '+left+' people'} you haven't met.`}</p>`:''}</div>`;
 pgShell(inner,pgRail());document.querySelectorAll('#pgx [data-r]').forEach(b=>b.onclick=()=>{$('pgx').remove();document.body.classList.remove('pgon');replayScene(b.dataset.r)})}
/* ---------- Records: every run, hints, achievements ---------- */
function pgRecords(){const st=META.stats||{},H=META.hist||[],hints=HINTS.filter(h=>META.hints.includes(h.id));
 const top=Object.entries(META.lovedN||{}).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const fav=Object.entries((META.hist||[]).reduce((o,r)=>(o[r.k]=(o[r.k]||0)+1,o),{})).sort((a,b)=>b[1]-a[1])[0];
 const tiles=[['played',fmtDur(META.play)],['runs finished',META.runs||0],['endings',Object.keys(META.ends).length+'/'+ENDORDER.length],['of achievements',achPct()+'%'],...(st.fastest?[['fastest run',fmtDur(st.fastest)]]:[]),...(META.loop?[['loops',META.loop]]:[]),['times in love',st.loved||0],['mysteries solved',st.solved||0],['clues found',st.clues||0],['earned','£'+(st.earned||0)],['gifts given',st.gifts||0],['times doxxed',st.doxxed||0]];
 const all=Object.keys(ACH),got=all.filter(k=>META.ach[k]);
 const inner=`<div class="pgpad"><div class="pgtiles">${tiles.map(t=>`<div class="pgtile"><b>${esc(String(t[1]))}</b><small>${t[0]}</small></div>`).join('')}</div>${fav&&fav[1]>1?`<p class="lead">The ending you keep coming back to is ${esc(ENDINFO[fav[0]][0])}.</p>`:''}
 ${top.length?`<h4>Most loved</h4><div class="pgtop5">${top.map(([g,n])=>`<div class="pgtopc" style="--hc:${CH[g].col}"><div class="pgph">${head(lookOf(g),'h')}</div><b>${CH[g].name}</b><small>${n} ${n===1?'run':'runs'}</small></div>`).join('')}</div>`:''}
 <div class="pgcols"><div><h4>Your runs</h4>${H.slice(0,20).map(r=>`<div class="pgrun"><i style="background:${TIERC[(ENDINFO[r.k]||[])[2]]||'var(--dim)'}"></i><div><b>${esc((ENDINFO[r.k]||['?'])[0])}</b><small>${esc(r.h)}${r.loop?', in the loop':''}. ${fmtTime(r.at)}${r.t?', '+fmtDur(r.t):''}</small></div><div class="pgfaces">${r.loved.slice(0,5).map(g=>facePin(g,'h')).join('')}${r.loved.length>5?`<em>+${r.loved.length-5}</em>`:''}</div></div>`).join('')||'<p class="small">No finished runs on record yet.</p>'}</div>
 <div><h4>What you've learned</h4><p class="small">${hints.length} of ${HINTS.length} hints</p>${hints.map(h=>`<p class="hint ${h.riddle?'riddle':''}">${esc(h.t)}</p>`).join('')||'<p class="small">Every ending teaches you something.</p>'}</div></div>
 ${ACHV.block({only:PGV.saga})}</div>`;
 pgShell(inner,pgRail());achWire()}
/* achievements, shared by Records and the title screen's own Achievements screen */
let ACHF='all';
function achWire(){document.querySelectorAll('#pgx [data-af]').forEach(b=>b.onclick=()=>{ACHF=b.dataset.af;pgDraw()})}
/* the title screen's Achievements: just the trophies, open from the first run */
function achScreen(){PGV.sec='ach';PGV.from='title';const prev=pgDraw;
 pgShell(`<div class="pgpad pgonly">${ACHV.block()}</div>`,'');
 document.querySelectorAll('#pgx [data-af]').forEach(b=>b.onclick=()=>{ACHF=b.dataset.af;achScreen()});ACHV.wire(achScreen)}
/* ---------- The Week After ---------- */
function pgAfter(){const inRun=S&&S.inWorld&&!S.ending&&!S.epilogue;
 const inner=`<div class="pgafter"><div class="pgheads">${ROM.map(g=>`<span style="--hc:${CH[g].col}">${head(lookOf(g),'h')}</span>`).join('')}</div><div class="pgaftin"><h2>It's Monday, and the con is over</h2><p class="pglede">Nobody's watching anyone. You gave it all back, and everybody stayed. Every door is open. Walk anywhere, talk to anyone, give them things, stay as long as you like. There's no story, no clock and no Exposure.</p>
 ${inRun?'<p class="small">Finish or quit your current run to go back.</p>':`<button class="btn pri pgbig" id="pgGo">Go back to the Quarter</button>`}</div></div>`;
 pgShell(inner,pgRail());const b=$('pgGo');if(b)b.onclick=()=>{$('pgx').remove();document.body.classList.remove('pgon');epilogueMode()}}
/* ---------- playtime: counted while a run is open and the tab is visible ---------- */
setInterval(()=>{if(!PROF||!S||S.replay||document.hidden||$('title').classList.contains('on'))return;META.play=(META.play||0)+5000;S.play=(S.play||0)+5000;if((META.play/5000)%12===0)saveMeta()},5000);
addEventListener('visibilitychange',()=>{if(document.hidden&&PROF)saveMeta()});
