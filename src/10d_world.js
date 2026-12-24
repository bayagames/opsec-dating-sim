/* ============ THE WORLD MAP ============
   The city, drawn: Linden Street (home and Proof), Central Station, Brindle & Co, and the Conference Quarter (the con
   and the Halcyon), with the river, the parks, the railway and the roads between them. Three versions:
     phone    look around: pick a place to see what's there and open its map. No travelling from here: you get there
              yourself (walk to the station, take the train, a taxi from the con).
     station  the departures board at Platform 4: pick a destination and board. The train is a playable ride.
     taxi     the rank outside the con: the driver only does the station this week ("event traffic").
   You never fast-travel between places on this map; only inside the place you're in (the building map). */
const WLOC={
 home:{n:'Linden Street',sub:'Your flat, over Proof bakery',reg:['home'],area:'bakery',
  d:'Two rooms over a bakery. Ellie downstairs, Mr Demir\'s barber next door, the viaduct at the end of the road.',how:'Walk from Central Station (ten minutes), or two stops on the Quarterline.'},
 station:{n:'Central Station',sub:'A train every twenty minutes',reg:['station'],area:'station',
  d:'A Victorian train shed: iron ribs, glass, pigeons, a departures board that clatters. Platform 4 for the Conference Quarter.',how:'Walk from Linden Street or from Brindle & Co. A taxi from the Conference Quarter.'},
 office:{n:'Brindle & Co',sub:'Work',reg:['office'],area:'office',
  d:'Insurance, third floor, the IT helpdesk you run. Linda made you promise not to come in this week.',how:'A short walk from Central Station, or one stop on the Quarterline.'},
 con:{n:'Conference Quarter',sub:'The con and the Halcyon',reg:['con','f13','under'],area:'plaza',
  d:'The convention centre, the Halcyon Hotel and its tower, the plaza and the boulevard. Four thousand hackers for seven days.',how:'The Quarterline from Central Station, twenty minutes. A taxi back to the station from the rank on the plaza.'}};
/* where everything sits. Two drawings of the same city: one for a wide screen, one for an upright phone. Points are joined with smooth curves */
const WLAY={
 wide:{w:1000,h:620,k:1.16,p:{home:[196,462],station:[462,356],office:[566,176],con:[806,330]},
  river:[[-700,640],[-300,560],[-20,560],[170,572],[330,520],[480,500],[610,540],[760,500],[900,450],[1060,460],[1400,360],[1800,380]],
  rail:{home:[[462,356],[380,408],[290,424],[196,462]],office:[[462,356],[520,320],[540,250],[566,176]],con:[[462,356],[570,372],[690,344],[806,330]]},
  roads:[[[-600,250],[-100,300],[130,300],[330,270],[566,176],[760,140],[1000,150],[1600,60]],[[196,462],[210,300],[180,120],[230,-100],[200,-500]],[[196,462],[330,400],[462,356]],[[462,356],[430,200],[440,40],[400,-400]],[[806,330],[840,200],[820,60],[860,-400]],[[806,330],[930,300],[1100,330],[1700,260]],[[462,356],[470,480],[430,700],[450,1000]],[[806,330],[800,480],[840,700],[830,1000]],[[196,462],[180,600],[200,800],[180,1000]]],
  taxi:[[806,330],[700,420],[570,430],[462,356]],parks:[[318,196,92,58],[676,250,58,38],[940,560,90,50],[60,400,54,60],[330,640,110,50]]},
 tall:{w:560,h:700,k:.94,p:{home:[128,628],station:[300,478],office:[156,268],con:[410,236]},
  river:[[-700,520],[-250,500],[-30,520],[110,500],[220,560],[330,600],[450,560],[590,580],[900,520],[1300,560]],
  rail:{home:[[300,478],[240,540],[190,570],[128,628]],office:[[300,478],[280,400],[210,340],[156,268]],con:[[300,478],[350,400],[370,320],[410,236]]},
  roads:[[[-600,330],[-60,360],[156,268],[290,190],[410,236],[600,200],[1100,240]],[[156,268],[130,120],[170,-60],[150,-600]],[[410,236],[420,90],[390,-60],[410,-600]],[[300,478],[460,450],[600,420],[1100,440]],[[300,478],[310,600],[290,760],[320,1300]],[[128,628],[120,420],[156,268]],[[128,628],[60,700],[70,900],[60,1300]]],
  taxi:[[410,236],[470,330],[420,430],[300,478]],parks:[[290,330,56,42],[500,330,60,46],[40,440,50,40],[440,680,90,44],[270,90,50,60]]}};
/* a smooth line through points: the SVG path, and the points along it (so buildings can keep clear) */
function wCurve(P){let d=`M${P[0]}`;const pts=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c,p=[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],q=[c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6];d+=`C${p.map(v=>v.toFixed(1))} ${q.map(v=>v.toFixed(1))} ${c}`;
  const n=Math.max(4,Math.hypot(c[0]-b[0],c[1]-b[1])/14|0);for(let k=0;k<n;k++){const t=k/n,u=1-t;pts.push([0,1].map(j=>u*u*u*b[j]+3*u*u*t*p[j]+3*u*t*t*q[j]+t*t*t*c[j]))}}return{d,pts}}
/* the four places, as stickers standing on the map (feet at 0,0) */
const WART=(()=>{const K='#1d1138',P='#fbf7ff',C='#ff5d73',B='#ffd166',M='#7df0b8',L='#b9a5ff',S='#7cc4ff',O='#ff9f5c',R=(x,y,w,h,f,e)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${e||''}/>`,
 win=(x,y,nx,ny,dx,dy,w,h,f)=>Array.from({length:nx*ny},(_,i)=>R(x+(i%nx)*dx,y+(i/nx|0)*dy,w,h,Array.isArray(f)?f[(i*7+(i/nx|0)*3)%f.length]:f,' rx="1.500"')).join('');
 return{
 home:`${R(-8,-62,50,62,L)}<path d="M-12-62 17-82 46-62Z" fill="#8f7fc0"/>${R(-52,-86,48,86,O)}<path d="M-57-86-28-110 1-86Z" fill="${C}"/>${R(-14,-108,8,16,'#d6cbee')}${win(-44,-76,2,1,19,0,12,16,B)}${win(2,-52,2,1,20,0,12,15,[B,'#43307f'])}${R(-46,-30,36,30,'#43307f')}${R(-26,-24,12,24,P)}<path d="M-52-42h48l5 14h-58Z" fill="${P}"/><path d="M-45-42l-3 14h9l2-14ZM-29-42l-1 14h9l0-14ZM-13-42l1 14h9l-3-14Z" fill="${C}" stroke="none"/><path d="M-52-42h48l5 14h-58Z" fill="none"/>${R(8,-28,14,28,'#43307f')}${R(28,-30,6,18,P)}<path d="M28-24l6-4M28-17l6-4" stroke="${C}"/>`,
 station:`<path d="M-66 0v-40a50 50 0 0 1 100 0V0Z" fill="${S}"/><path d="M-66-40h100M-16-90V-40M-41-83v43M9-83v43" fill="none"/><path d="M-66 0v-40a50 50 0 0 1 100 0V0H20v-36a36 36 0 0 0-72 0V0Z" fill="${P}"/>${R(-38,-30,44,26,C,' rx="8"')}${R(-32,-24,32,10,S,' rx="3"')}<circle cx="-28" cy="-9" r="2.200" fill="${B}" stroke="none"/><circle cx="-4" cy="-9" r="2.200" fill="${B}" stroke="none"/>${R(34,-104,28,104,'#d0a271')}<path d="M30-104 48-126 66-104Z" fill="${K}"/><circle cx="48" cy="-86" r="10" fill="${P}"/><path d="M48-92v6l4 3" fill="none" stroke-width="2.200"/>${win(43,-62,1,3,0,20,10,12,B)}`,
 office:`${R(-34,-116,56,116,L)}${R(22,-78,24,78,'#8f7fc0')}${R(-26,-126,18,10,'#d6cbee')}${win(-27,-107,3,5,16,18,10,11,[P,B,P,'#43307f',P])}${win(28,-70,1,4,0,17,12,10,[B,'#43307f'])}${R(-14,-18,16,18,K)}<path d="M2-126v-16" fill="none"/><circle cx="2" cy="-144" r="3" fill="${C}"/>`,
 con:`${R(34,-142,36,142,B)}${R(38,-152,28,10,O)}${win(40,-134,3,6,9,15,6,9,[P,C,P,'#43307f'])}<path d="M-84 0v-50L-52-72h70l28 22V0Z" fill="${C}"/><path d="M-84-50h130" fill="none"/>${R(-72,-40,100,28,S)}<path d="M-52-40v28M-32-40v28M-12-40v28M8-40v28" fill="none"/>${R(-36,-20,28,20,K)}${R(-58,-98,56,22,K,' rx="4"')}<path d="M-44-76v8M-16-76v8" fill="none"/><path transform="translate(-30 -87) scale(.62)" d="M0 2C-3-12-20-15-22-4-23 4-12 8-2 7-10 10-16 17-11 21-5 25-1 16 0 10 1 16 5 25 11 21 16 17 10 10 2 7 12 8 23 4 22-4 20-15 3-12 0 2Z" fill="${M}" stroke="none"/>`}})();
const wart=(k,s)=>`<g class="wart" transform="scale(${s})"><g class="wsh">${WART[k]}</g><g class="wsb">${WART[k]}</g><g class="wsf">${WART[k]}</g></g>`;
/* the ground under them, drawn once per layout: water, parks, roads and a few hundred rooftops */
const WGROUND={};
function wGround(lay){if(WGROUND[lay])return WGROUND[lay];const Y=WLAY[lay],rv=wCurve(Y.river),rd=Y.roads.map(wCurve),rl=Object.values(Y.rail).map(wCurve),tx=wCurve(Y.taxi);let q=7;const R=()=>(q=(q*16807)%2147483647)/2147483647;
 const near=(L,x,y,d)=>L.some(c=>c.pts.some(p=>Math.abs(p[0]-x)<d&&Math.abs(p[1]-y)<d)),col=['#4b3a88','#53418f','#5b4899','#46357f','#6450a4'],B=[];
 for(let y=-230;y<Y.h+260;y+=30)for(let x=-420;x<Y.w+440;x+=34){const w=17+R()*13,h=14+R()*10,cx=x+R()*8,cy=y+R()*8,up=4+R()*9;
  if(near([rv],cx,cy,36)||near(rd,cx,cy,15)||near(rl,cx,cy,16)||near([tx],cx,cy,14)||Y.parks.some(p=>((cx-p[0])/(p[2]+16))**2+((cy-p[1])/(p[3]+16))**2<1)||R()<.08)continue;
  if(Object.values(Y.p).some(p=>Math.abs(cx-p[0])<86*Y.k&&cy>p[1]-150*Y.k&&cy<p[1]+62))continue;
  const X=(cx-w/2).toFixed(1),c=col[R()*5|0],lit=R()<.2;B.push([cy,`<rect x="${X}" y="${(cy-h/2-up).toFixed(1)}" width="${w.toFixed(1)}" height="${(h+up).toFixed(1)}" rx="3" fill="#2c1f59"/><rect x="${X}" y="${(cy-h/2-up).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${c}"/>${lit?`<rect x="${(cx-w/4).toFixed(1)}" y="${(cy+h/2-up+1.5).toFixed(1)}" width="3" height="3" fill="#ffd166"/><rect x="${(cx+w/8).toFixed(1)}" y="${(cy+h/2-up+1.5).toFixed(1)}" width="3" height="3" fill="#ffd166"/>`:''}`])}
 const T=[];for(const p of Y.parks)for(let i=0;i<p[2]*p[3]/210;i++){const a=R()*6.283,m=Math.sqrt(R())*.84,x=p[0]+Math.cos(a)*p[2]*m,y=p[1]+Math.sin(a)*p[3]*m,s=6+R()*5;T.push([y,`<ellipse cx="${x.toFixed(1)}" cy="${(y+2).toFixed(1)}" rx="${s.toFixed(1)}" ry="${(s*.5).toFixed(1)}" fill="#1f6e5c"/><circle cx="${x.toFixed(1)}" cy="${(y-s*.6).toFixed(1)}" r="${s.toFixed(1)}" fill="${R()<.5?'#5fd3a0':'#4cbd90'}"/>`])}
 const srt=L=>L.sort((a,b)=>a[0]-b[0]).map(v=>v[1]).join('');
 return WGROUND[lay]=`<rect x="-1500" y="-1500" width="4000" height="4000" fill="#36276b"/>${Y.parks.map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[3]}" fill="#2d8f73"/>`).join('')}
 <g fill="none" stroke-linecap="round"><path d="${rv.d}" stroke="#2b1d57" stroke-width="62"/><path d="${rv.d}" stroke="#4a8fe0" stroke-width="50"/><path d="${rv.d}" stroke="#7cc4ff" stroke-width="2.500" stroke-dasharray="26 40" opacity=".7"/>${rd.map(c=>`<path d="${c.d}" stroke="#251a4e" stroke-width="16"/>`).join('')}${rd.map(c=>`<path d="${c.d}" stroke="#8f7fc0" stroke-width="11"/>`).join('')}${rd.map(c=>`<path d="${c.d}" stroke="#d6cbee" stroke-width="1.400" stroke-dasharray="7 8" opacity=".6"/>`).join('')}</g>${srt(B)}${srt(T)}`}
const WV={mode:'phone',sel:null,from:'phone'};
function wHere(){if(WD.reg==='train')return'train';for(const k in WLOC)if(WLOC[k].reg.includes(WD.reg))return k;return null}
/* the drawing */
const wTall=()=>innerWidth<innerHeight&&innerWidth<900;
function worldSVG(){const here=wHere(),sel=WV.sel,mode=WV.mode,trip=S&&S.trip,lay=wTall()?'tall':'wide',Y=WLAY[lay];
 const active=k=>mode==='station'?k==='station'||WDEP().some(d=>d.k===k&&d.ok):mode==='taxi'?k==='station'||k==='con':true;
 const railOn=k=>mode==='station'?(sel===k||!sel):mode==='phone'&&(sel===k||sel==='station')||trip&&trip.dest===k;
 const tp=trip&&Y.rail[trip.dest];
 return`<svg class="wsvg" viewBox="0 0 ${Y.w} ${Y.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Map of the city">${wGround(lay)}
 <path d="${wCurve(Y.taxi).d}" class="wtaxi ${mode==='taxi'?'on':''}"/>
 <g fill="none" stroke-linecap="round">${Object.entries(Y.rail).map(([k,P])=>{const d=wCurve(P).d,on=railOn(k);return`<path d="${d}" stroke="#1d1138" stroke-width="15"/><path d="${d}" stroke="${on?'#ff5d73':'#a04a72'}" stroke-width="9"/><path d="${d}" stroke="#fbf7ff" stroke-width="3" stroke-dasharray="1.500 9" opacity="${on?1:.5}"/>`}).join('')}</g>
 ${tp?`<g><rect x="-13" y="-8" width="26" height="16" rx="6" fill="#ffd166" stroke="#1d1138" stroke-width="3"/><animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path="${wCurve(tp).d}"/></g>`:''}
 ${Object.entries(Y.p).sort((a,b)=>a[1][1]-b[1][1]).map(([k,p])=>{const L=WLOC[k],on=active(k),isHere=here===k,w=L.n.length*9.4+30;return`<g class="wnode ${on?'':'off'} ${sel===k?'sel':''} ${isHere?'here':''}" data-w="${k}" transform="translate(${p[0]} ${p[1]})" tabindex="0" role="button" aria-label="${esc(L.n)}">
  <ellipse cy="2" rx="${84*Y.k}" ry="${20*Y.k}" class="wgr"/>${wart(k,Y.k)}
  <g class="wtag" transform="translate(0 26)"><rect x="${-w/2}" y="-14" width="${w}" height="29" rx="8"/><text y="6.500" text-anchor="middle">${esc(L.n)}</text></g>
  ${isHere?`<g class="wme" transform="translate(${-92*Y.k} -4)"><path d="M0 0C-4-10-15-15-15-28a15 15 0 0 1 30 0C15-15 4-10 0 0Z"/><circle cy="-28" r="5.500"/></g>`:''}</g>`}).join('')}</svg>`}
/* where the train goes from here, and whether it will take you */
function WDEP(){const story=typeof stepIs==='function'&&stepIs('train'),off=f=>typeof f==='function'?f():f;
 // a story ride names its train (the step's dest); every other train waits for another day
 const sd=story?(beatStep(curBeat()).dest||'con'):null,mine='Your train\'s the '+(sd&&WLOC[sd]?WLOC[sd].n:'')+'.';
 const T=SLOTT[clamp(S.slot||0,0,5)].split(':').map(Number),tm=add=>{let m=T[0]*60+T[1]+add;m=(m+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
 const officeOK=f('office_open')||(typeof leadOpen==='function'&&leadOpen('office'));
 return[{k:'con',t:tm(6),pf:4,ok:story?sd==='con':S.day>=1,why:story&&sd!=='con'?mine:S.day<1?'Not this week. Not yet.':'',st:'On time'},
  {k:'home',t:tm(13),pf:2,ok:story?sd==='home':true,why:story&&sd!=='home'?mine:'',st:'On time'},
  {k:'office',t:tm(19),pf:6,ok:story?sd==='office':officeOK,why:story&&sd!=='office'?mine:officeOK?'':'Linda made you promise not to come in this week.',st:officeOK||sd==='office'?'On time':'Not today'}]}
/* ---- opening ---- */
function worldOpen(mode,from){if(!S)return;WV.mode=mode||'phone';WV.from=from||(mode==='phone'?'phone':'world');
 WV.sel=WV.mode==='station'?null:WV.mode==='taxi'?'station':(WV.sel||wHere()||'con');
 WD.active=false;if(typeof sfx==='function')sfx('phoneOpen');worldDraw()}
addEventListener('resize',()=>{const o=$('ov');if(o&&o.classList.contains('wmapov')&&o.dataset.lay!==(wTall()?'tall':'wide'))worldDraw()});
function worldClose(){const o=$('ov');o.classList.remove('wmapov');if(WV.mode==='phone'){closePhone();return}delete o.dataset.app;delete o.dataset.from;closeOv();o.classList.remove('phoneov','mapov','appov');hub()}
function worldDraw(){const m=WV.mode,still=$('ov').querySelector('.wmap');
 const o=ov(`<div class="wmap wm-${m} ${still?'still':''}"><div class="wstage">${worldSVG()}</div>
 <div class="wtop">${m==='phone'?'<button class="pback" id="wback" aria-label="Back"></button>':''}${stk(m==='phone'?'map':m==='taxi'?'cash':'time')}<b>${m==='station'?'Departures':m==='taxi'?'Where to?':'The city'}</b><span class="mclk">${esc(clockLabel())}</span><button class="pback px" id="wclose" aria-label="Close"></button></div>
 <aside class="wside" id="wside">${worldSide()}</aside></div>`);
 o.dataset.lay=wTall()?'tall':'wide';
 o.classList.add('phoneov','wmapov');o.classList.toggle('mapov',true);o.dataset.app='world';o.dataset.from=WV.from==='phone'?'phone':'';updBlur();
 o.onclick=e=>{if(e.target===o)worldClose()};
 $('wclose').onclick=worldClose;if($('wback'))$('wback').onclick=()=>{if(WV.from==='phone'&&MAPV&&MAPV.fromWorld===false){phoneBack()}else phoneBack()};
 o.querySelectorAll('.wnode').forEach(n=>{n.onclick=()=>{WV.sel=n.dataset.w;if(typeof sfx==='function')sfx('hover');worldDraw()};n.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();n.onclick()}}});
 worldWire()}
const flap=t=>`<span class="flap">${[...String(t)].map(c=>`<i>${esc(c)}</i>`).join('')}</span>`;
function worldSide(){const m=WV.mode,here=wHere();
 if(m==='station'){const D=WDEP(),d=D.find(x=>x.k===WV.sel);return`<div class="wboard"><div class="wbh"><span>Time</span><span>Going to</span><span>Platform</span></div>
  ${D.map(d=>`<button class="wrow ${WV.sel===d.k?'sel':''} ${d.ok?'':'no'}" data-k="${d.k}">${flap(d.t)}<span class="wd">${esc(WLOC[d.k].n)}<small>${d.ok?d.st:esc(d.why)}</small></span>${flap(d.pf)}</button>`).join('')}</div>
  <div class="wcard">${d?`<h3>${esc(WLOC[d.k].n)}</h3><p>${esc(WLOC[d.k].d)}</p>${d.ok?`<button class="btn pri wgo" id="wgo">Board the ${d.t} <span class="kn">Enter</span></button>`:`<p class="wwhy">${esc(d.why)}</p>`}`:'<h3>Pick a train</h3><p>There\'s one every twenty minutes. Please mind the gap.</p>'}</div>`}
 if(m==='taxi'){return`<div class="wmeter"><span>Fare</span>${flap('£0.00')}<small>It's free with a con badge.</small></div>
  <div class="wcard"><h3>Central Station</h3><p>The driver looks at you in the mirror. "Station? Lovely. Belt on."</p><button class="btn pri wgo" id="wgo">Go <span class="kn">Enter</span></button>
  <p class="small">The rank only runs to the station this week. Event traffic. It takes about fifteen minutes.</p></div>`}
 const k=WV.sel,L=WLOC[k];if(!L)return'';const isHere=here===k,A=Object.values(AREAS).filter(a=>L.reg.includes(a.reg)&&!a.hide),seen=A.filter(a=>S.visited&&S.visited[a.k]).length;
 return`<div class="wcard"><h3>${esc(L.n)}</h3>${isHere?'<p class="wyou">You\'re here</p>':''}<p>${esc(L.d)}</p>
  <div class="kv"><span>Places you've been</span><b>${seen}</b></div><p class="whow">${esc(L.how)}</p>
  ${G.ok?`<button class="btn ${isHere?'pri':''} wgo" id="wview">${isHere?'Open the map here':'Look at its map'}</button>`:''}</div>
  <div class="mleg"><span><i class="wl rail"></i>Train</span><span><i class="wl taxi"></i>Taxi</span></div>`}
function worldWire(){const o=$('ov');
 o.querySelectorAll('.wrow').forEach(b=>b.onclick=()=>{if(b.disabled)return;WV.sel=b.dataset.k;if(typeof sfx==='function')sfx('hover');worldDraw()});
 if($('wgo'))$('wgo').onclick=()=>{if(WV.mode==='station'){const d=WDEP().find(x=>x.k===WV.sel);if(!d||!d.ok)return;const story=stepIs('train');if(typeof sfx==='function')sfx('select');tripStart(d.k,story?{story:stepGo}:{})}
  else if(WV.mode==='taxi'){taxiGo()}};
 if($('wview'))$('wview').onclick=()=>{const L=WLOC[WV.sel];mapOpen(true,L.reg[0]);MAPV.fromWorld=true}}
function taxiGo(){closeOv();const o=$('ov');o.classList.remove('phoneov','mapov','wmapov');delete o.dataset.app;delete o.dataset.from;fadeTp(()=>{teleportArea('station');run([{bg:'station'},{hide:1},N(pick(['Fifteen minutes of the driver explaining why he doesn\'t trust contactless. Then Central Station: commuters, pigeons, and the departures board clattering.','The taxi smells of pine air freshener and ambition. The driver drops you at Central Station and wishes you luck "with the hacking".']))],hub)})}
/* the station and the taxi rank call these */
function stationBoard(){worldOpen('station','world')}
function taxiRank(){worldOpen('taxi','world')}
