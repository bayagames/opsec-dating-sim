/* ============ THE CONSTABULARY ============
   Two halves. In the street: somebody sees you, a car comes, you get away or you don't. At a desk: a case, opened hours
   later, by people who can only use what is still there when they look. They read the victim's logs, ask whoever sold
   the address, watch the council's cameras, follow the money and knock on doors. Every one of those is a real record on
   a real (simulated) computer, so every one of them can be gone before they get to it. */
const COP=(()=>{
const E=ECO,q=E.q,rq=E.rq,one=E.one,R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),k=()=>E.K;
const CAD=['cad','/srv/web/cad.db'],ARG=['argus','/srv/web/argus.db'],PUB=['police','/srv/police/pub.db'];
const law=()=>{const K=k();return K.law||(K.law={c:{},fl:{},rec:[],st:[],n:403,snap:{},w:0,good:0,conv:0,book:{}})};
const root={uid:0,gid:0,gids:[],name:'root',home:'/root'};
const stamp=t=>{const d=new Date(Date.UTC(2026,5,22)+(t===undefined?CT.t:t)*60000);return String(d.getUTCDate()).padStart(2,'0')+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()]+' '+d.toISOString().slice(11,16)};
const isK=n=>n&&n.toLowerCase()===k().name.toLowerCase();
/* ---------- what you have been connected to: remembered here only so a log line can be matched to a moment ---------- */
let flN=0;
function absorb(){const L=law(),F=NET.flows;for(let i=0;i<F.length;i++){const f=F[i];if(f.seen)continue;f.seen=1;const t=CT.t,id=f.h+'|'+f.eg,o=L.fl[id];const h=NET.live.get(f.src);if(o){o.b=t;continue}L.fl[id]={h:f.h,ip:f.eg,k:f.k,src:f.src,a:t,b:t,...(h&&h.lan?{lan:h.lan}:{}),...(h&&h.vpn?{ep:h.vpn.ep}:{}),nm:h?h.name:'',x:Math.round(E.here().x),z:Math.round(E.here().z)};flN++}
 const ks=Object.keys(L.fl);if(ks.length>240){ks.sort((a,b)=>L.fl[a].b-L.fl[b].b);for(const x of ks.slice(0,ks.length-200))delete L.fl[x]}}
/* everything a computer wrote down: its log files, and any table called log or audit */
function logs(h){let o='';const go=(n,p)=>{if(!n)return;if(n.k==='d'){for(const c in n.ch)go(n.ch[c],p+'/'+c)}else if(n.k==='f'){if(n.c&&n.c.db){for(const t in n.c.db.t)if(/^(log|audit|recs)$/.test(t))o+='\n'+n.c.db.t[t].r.map(r=>r.join(' ')).join('\n')}else if(/^\/var\/log/.test(p)&&typeof n.c==='string')o+='\n'+n.c}};try{go(h.raw('/var/log'),'/var/log');go(h.raw('/srv'),'/srv')}catch(e){}return o}
const ownerName=w=>w?w.n:'nobody';
/* what one victim's logs say about you, following the trail back through any machine you came through */
function trace(hid,t0,t1,depth,seen){const out=[],L=law();if(seen[hid]||depth>3)return out;seen[hid]=1;let h;try{h=NET.H(hid)}catch(e){return out}if(!h)return out;const T=logs(h);if(T.trim().length<40)out.push({kind:'log',pts:4,what:`${h.name}: the logs are empty. Computers do not forget by themselves.`,key:'wiped'+hid});
 for(const id in L.fl){const f=L.fl[id];if(f.b<t0||f.a>t1)continue;
  if(f.h===hid){if(!T.includes(f.ip))continue;const w=NET.whois(f.ip),own=NET.lans[f.lan];const line=T.split('\n').filter(l=>l.includes(f.ip)).pop().slice(0,120);
   if(f.k==='tor'||!w)out.push({kind:'log',pts:1,what:`${h.name}: ${f.ip}. A relay in the onion network. There is nobody to ask.`,key:'tor'+hid});
   else if(f.k==='vpn'||w.k==='vpn'){out.push(w.keeps?{kind:'records',pts:42,what:`${h.name}: ${f.ip} belongs to ${w.n}. They looked it up for us: ${k().name}, joined with key and card.`,key:'vpn'+f.ip,late:1}:{kind:'records',pts:0,what:`${h.name}: ${f.ip} belongs to ${w.n}. They sent a very polite letter saying they do not keep records, and a drawing of an empty drawer.`,key:'vpn'+f.ip,late:1})}
   else if(w.burn||w.k==='crumb')out.push({kind:'records',pts:4,what:`${h.name}: ${f.ip} is a prepaid SIM. Bought with cash, in a hat.`,key:'sim'+f.ip});
   else if(w.you)out.push({kind:'records',pts:46,what:`${h.name}: "${line.trim()}" and ${f.ip} is ${w.n}.`,key:'ip'+f.ip});
   else if(own){/* somebody else's Wi-Fi */out.push({kind:'records',pts:6,what:`${h.name}: ${f.ip} is ${w.n}. It came through their Wi-Fi.`,key:'wifi'+f.lan});let g;try{g=NET.H(own.gw)}catch(e){}const dl=g&&g.raw('/var/log/dhcp.log');if(dl&&f.nm&&String(dl.c).includes(' '+f.nm)){const nm=f.nm.toLowerCase(),tell=nm.includes(k().user)||k().name.toLowerCase().split(' ').some(x=>x.length>2&&nm.includes(x))||k().perchnm&&nm.includes(k().perchnm);out.push({kind:'router',pts:tell?34:16,what:`The router there remembers a computer called "${f.nm}".`+(tell?' That is not a subtle name.':''),key:'dhcp'+f.nm})}
     const r=L.rec.find(r=>Math.abs(r.t-f.a)<40&&Math.hypot(r.x-f.x,r.z-f.z)<75&&stillThere(r));if(r)out.push({kind:'camera',pts:r.hood?7:26,what:`Camera ${r.cam} at ${stamp(r.t)}, near ${w.n}: ${r.hood?'somebody in a grey hood':'a clear picture of '+k().name}.`,key:'rec'+r.id})}
   else out.push({kind:'records',pts:10,what:`${h.name}: ${f.ip} is ${w.n}.`,key:'ip'+f.ip})}
  else{/* somewhere you'd been first, and this computer heard from it */let g;try{g=NET.H(f.h)}catch(e){continue}if(!g||g.own==='you'&&g.id!==f.h)continue;const a=[g.ip,...NET.nets(g).flatMap(L=>[L.pub,...Object.keys(L.hosts).filter(o=>L.hosts[o]===g.id).map(o=>L.cidr+'.'+o),L.cidr+'.'+(100+parseInt(HOST.hx(g.id,2),16)%100)])].filter(Boolean);if(a.some(x=>x!==h.ip&&T.includes(x)))for(const y of trace(f.h,t0-60,t1,depth+1,seen))out.push({...y,late:1})}}
 return out}
/* ---------- cameras ---------- */
const stillThere=r=>{const x=q(ARG,'SELECT id FROM recs WHERE id = ?',r.id);return!!(x&&x[0])};
const camSee=(x,z)=>{for(const id in SITES.CAMS){const c=SITES.CAMS[id];if(!c.street)continue;const d=Math.hypot(c.x-x,c.z-z);if(d>38)continue;if(LIFE.sight&&!LIFE.sight(c.x,c.y,c.z,x,1.4,z))continue;if(SITES.camOn(id))return id}return null};
const hood=()=>!!k().hoodOn;
/* a camera writes down what it saw. what: a few words */
function record(cam,what){const L=law(),me=E.here(),w=hood()?'Person, grey hood, face not visible':`Person, face visible`+(k().vestOn?', work vest':'');const r=q(ARG,'INSERT INTO recs(cam, at, what, who) VALUES (?, ?, ?, ?)',cam,stamp(),what||'Walking',w);if(!r)return null;const o={id:r.lastId,cam,t:CT.t,x:Math.round(me.x),z:Math.round(me.z),hood:hood()?1:0,what:what||''};L.rec.push(o);if(L.rec.length>90)L.rec.shift();return o}
let recT=0;
/* ---------- opening a case ---------- */
const BIG={theft:1,ledger:1,computer:1,fraud:1,burglary:1};
const WORD={ledger:'fraud',theft:'theft',fraud:'fraud',computer:'computer',burglary:'burglary',assault:'assault',hitrun:'traffic',cartheft:'vehicle',damage:'damage',tamper:'computer'};
function crime(kind,o){o=o||{};const K=k();if(!K)return;if(typeof LOVE!=='undefined'&&o.where)LOVE.saw(kind,(o.val||0)>400);const L=law(),me=E.here();const c={id:0,kind,t:CT.t,host:o.host||null,to:o.to||null,val:Math.round(o.val||0),ship:o.ship||null,plate:o.plate||null,x:o.where?o.where.x:null,z:o.where?o.where.z:null,pl:o.where&&o.where.n||'',ev:[],victim:o.victim||'',how:0};
 if(o.where){const n=o.eyes!==undefined?o.eyes:LIFE.on?LIFE.eyes(me.x,me.z,34).length:0;if(n)c.ev.push({kind:'witness',pts:Math.min(hood()?12:34,(hood()?4:11)*n),what:`${n===1?'One person':n+' people'} saw it. ${hood()?'They all remember a hood.':'They gave a good description.'}`,key:'wit'});const cam=o.cam===undefined?camSee(me.x,me.z):o.cam;if(cam){const r=record(cam,o.title||kind);if(r)c.rid=r.id}}
 /* the same thing again, the same day: one folder, thicker */
 const old=Object.values(L.c).find(x=>x.kind===kind&&(x.host===c.host&&c.host||kind==='cartheft'&&x.plate===c.plate)&&CT.t-x.t<900&&x.st==='open');if(old){old.val+=c.val;old.t1=CT.t;old.ev.push(...c.ev);if(c.rid)old.rid=c.rid;return old}
 c.id=L.n++;c.st='open';c.title=(o.title||kind).slice(0,120);L.c[c.id]=c;const off=c.val>2000||kind==='burglary'||kind==='ledger'||kind==='tamper'?'DI Doyle':'DC Pike';
 q(CAD,'INSERT INTO cases(id, title, kind, state, officer, suspect, sure, opened, place, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',c.id,c.title,WORD[kind]||kind,'open',off,'unknown',0,stamp(),c.pl||(c.host?hostName(c.host):''),'');c.off=off;
 if(c.val>400||BIG[kind]){E.at(CT.t+rq(100,420)*slow(),'probe',{c:c.id});E.at(CT.t+rq(700,1300)*slow(),'probe',{c:c.id,late:1})}else E.at(CT.t+rq(500,1100)*slow(),'probe',{c:c.id});return c}
const hostName=h=>{try{const d=NET.defs.get(h);return(d.names&&d.names[0])||d.host||h}catch(e){return h}};
/* where the money went after it left */
function money(c){const K=k();if(!c.to)return[];if(c.to===K.acc)return[{kind:'bank',pts:70,what:`Harbour Mutual: the money went into account ${K.acc}, ${K.name}.`,key:'bank'}];
 let from=[String(c.to)],hop=0,T=q(E.CORE,'SELECT frm, dest, amount, ref FROM tx');if(!T)return[];while(hop++<4){const nx=[...new Set(T.filter(t=>from.includes(t.frm)&&t.amount>=Math.max(5,c.val*.15)).map(t=>t.dest))];if(nx.includes(K.acc))return[{kind:'bank',pts:Math.max(20,54-hop*9),what:`Harbour Mutual: ${hop===1?'one step':hop+' steps'} later, the money arrives in account ${K.acc}, ${K.name}.`,key:'bank'}];if(nx.includes('10000007'))return[{kind:'bank',pts:3,what:'The money became Quarks and stopped being anybody\'s.',key:'bank'}];if(!nx.length)break;from=nx}return[]}
/* ---------- somebody at a desk, looking ---------- */
function gather(c,late){const K=k(),L=law(),F=[...c.ev];const t0=c.t-200,t1=(c.t1||c.t)+20;
 if(c.host)F.push(...trace(c.host,t0,t1,0,{}));F.push(...money(c));
 if(c.ship){if(c.ship==='home')F.push({kind:'delivery',pts:52,what:`Northgate delivered it to ${E.HOME[K.home].n}.`,key:'ship'});else if(c.ship==='shop')F.push({kind:'witness',pts:30,what:'It was collected in the shop by somebody the staff would know again.',key:'ship'});else if(c.ship==='locker'){const r=L.rec.find(r=>r.cam==='c11'&&r.t>c.t-200&&stillThere(r));F.push({kind:'delivery',pts:r?r.hood?6:28:5,what:r?`It went to a station locker. Camera c11 has ${r.hood?'a hood':'a face'} on the steps.`:'It went to a station locker. There is nothing on the cameras.',key:'ship'})}}
 if(c.rid){const r=L.rec.find(r=>r.id===c.rid);if(r&&stillThere(r))F.push({kind:'camera',pts:r.hood?8:40,what:`Council camera ${r.cam}, ${stamp(r.t)}: ${r.hood?'a grey hood and a pair of hands':'a face, and it is a good likeness of '+K.name}.`,key:'rec'+r.id});else if(late)F.push({kind:'camera',pts:0,what:'The council\'s recorder has nothing for that time. It ought to.',key:'norec'})}
 if(c.plate){const v=K.veh.find(v=>v.plate===c.plate);if(v&&v.reg&&(c.ev.length||c.rid))F.push({kind:'plate',pts:44,what:`The car was ${c.plate}, registered to ${K.name}.`,key:'plate'})}
 return F.filter(f=>late||!f.late)}
E.ON.probe=e=>{const L=law(),c=L.c[e.c];if(!c||c.st!=='open')return;const row=q(CAD,'SELECT * FROM cases WHERE id = ?',c.id);if(!row){return E.at(CT.t+180,'probe',e)}/* their computer is off: try later */
 if(!row.length)return;/* somebody made the case disappear. The vault may remember */
 if(row[0].state!=='open')return;c.got=c.got||{};for(const f of gather(c,e.late)){if(c.got[f.key]!==undefined&&c.got[f.key]>=f.pts)continue;c.got[f.key]=f.pts;q(CAD,'DELETE FROM evidence WHERE kase = ? AND src = ?',c.id,f.key);q(CAD,'INSERT INTO evidence(kase, kind, what, at, pts, src) VALUES (?, ?, ?, ?, ?, ?)',c.id,f.kind,f.what,stamp(),f.pts,f.key)}
 review(c,e.late)};
/* how sure they are is whatever the evidence in the folder adds up to. Take a page out and they are less sure */
const sure=id=>{const r=q(CAD,'SELECT SUM(pts) AS n FROM evidence WHERE kase = ?',id);return r&&r[0]&&r[0].n?Math.min(100,Math.round(r[0].n)):0};
function review(c,late){const K=k(),row=(q(CAD,'SELECT * FROM cases WHERE id = ?',c.id)||[])[0];if(!row||row.state!=='open')return;const n=Math.max(0,sure(c.id)-Math.min(12,law().good)-(typeof RISE!=='undefined'&&RISE.un(5)?9:0));let sus=row.suspect;
 if(sus==='unknown'&&n>=30){sus=K.name}q(CAD,'UPDATE cases SET sure = ?, suspect = ? WHERE id = ?',n,sus,c.id);
 if(sus!=='unknown'&&!isK(sus)&&n>=60){/* you put somebody else's name on it */q(CAD,"UPDATE cases SET state = 'closed', notes = ? WHERE id = ?",`${sus} arrested. Says it was not them. They all say that.`,c.id);c.st='closed';q(['ledger','/srv/ledger/news.db'],'INSERT INTO stories(sect, head, stand, body, author, at) VALUES (?, ?, ?, ?, ?, ?)','City',`${sus} questioned over ${WORD[c.kind]||'crime'}`,'"I was at home with the cat."',`The Constabulary has arrested ${sus} in connection with: ${c.title}.\nNeighbours described them as quiet. The cat could not be reached.`,'Staff',E.secs());K.st.framed=(K.st.framed||0)+1;return}
 if(n>=66){if(!L0(c)){const kind=c.val>1500||BIG[c.kind]&&c.val>300?'search':'arrest';q(CAD,'INSERT INTO warrants(kase, who, kind, at, state) VALUES (?, ?, ?, ?, ?)',c.id,sus,kind,stamp(),'open');q(PUB,'INSERT INTO wanted(name, why) VALUES (?, ?)',K.name,c.title);c.war=1;E.at(CT.t+rq(90,300),'raid',{c:c.id,kind})}}
 else if(n>=34&&late&&!c.asked){c.asked=1;E.text('DI Doyle',`This is Margaret Doyle at the Constabulary. I am looking at something from ${stamp(c.t).slice(0,6)} and your name is in it. I would like a word. High Street, any time before six tomorrow. Bring whatever you usually bring to these things.`);E.at((Math.floor(CT.t/1440)+1)*1440+1080,'noshow',{c:c.id});K.talkto=c.id}
 else if(late&&n<34)E.at(CT.t+rq(2400,4200),'cold',{c:c.id})}
const L0=c=>c.war;
E.ON.noshow=e=>{const c=law().c[e.c];if(!c||c.st!=='open'||c.spoke)return;q(CAD,'INSERT INTO evidence(kase, kind, what, at, pts, src) VALUES (?, ?, ?, ?, ?, ?)',c.id,'interview',`Asked to come in. Did not come in.`,stamp(),15,'noshow');k().talkto=0;review(c,1)};
E.ON.cold=e=>{const c=law().c[e.c];if(!c||c.st!=='open')return;c.st='cold';q(CAD,"UPDATE cases SET state = 'cold', notes = 'Nothing left to pull on.' WHERE id = ?",c.id)};
/* ---------- a warrant is a row in a table, until it is four people on the stairs ---------- */
const locked=d=>{let h;try{h=NET.H(d.id)}catch(e){}return!!(h&&h.luks)};
E.ON.raid=e=>{const K=k(),L=law(),c=L.c[e.c];if(!c||c.st!=='open')return;/* the second knock */if(e.again){if(L.arrest&&typeof PLAY!=='undefined'&&PLAY.inHome&&PLAY.inHome())bust('home',c);return}const w=q(CAD,"SELECT * FROM warrants WHERE kase = ? AND state = 'open'",c.id);if(!w)return E.at(CT.t+120,'raid',e);if(!w.length){c.war=0;return E.at(CT.t+rq(900,1800),'probe',{c:c.id,late:1})}if(!isK(w[0].who))return;
 const h=Object.keys(K.homes),took=[];q(CAD,"UPDATE warrants SET state = 'served' WHERE kase = ?",c.id);
 if(e.kind==='search')for(const d of K.dev){if(d.at==='bag'||d.at==='safe')continue;if(locked(d)){q(CAD,'INSERT INTO evidence(kase, kind, what, at, pts, src) VALUES (?, ?, ?, ?, ?, ?)',c.id,'device',`${d.n}: the disk is encrypted. It looks like static. It would be nice to have the password.`,stamp(),0,'dev'+d.id)}else{took.push(d.n);disk(d,c)}}
 const nm=h.includes('home0')?'Ellie':'Nyx';const homeNow=typeof PLAY!=='undefined'&&PLAY.inHome&&PLAY.inHome();if(homeNow){bust('home',c);return}
 L.arrest=1;E.text(nm,nm==='Ellie'?`there are FOUR police on our stairs and they asked for you. i said you were out. i gave them each a bun. ${took.length?'they copied everything on '+took.join(' and ')+'. ':''}they are coming back`:`Constabulary at your place. ${took.length?'They had your computers open on the kitchen table. ':''}Do not go home until you have thought about it.`);if(typeof PLAY!=='undefined')PLAY.hud&&PLAY.hud()};
/* what is on an unlocked disk helps with everything else you did */
function disk(d,c){const L=law();let h;try{h=NET.H(d.id)}catch(e){return}let hist='';const go=(n,p)=>{if(!n)return;if(n.k==='d')for(const x in n.ch)go(n.ch[x],p+'/'+x);else if(/history$/.test(p)&&typeof n.c==='string')hist+=n.c};try{go(h.raw('/home'),'/home');go(h.raw('/root'),'/root')}catch(e){}
 for(const id in L.c){const x=L.c[id];if(x.st!=='open'||!x.host)continue;const nm=[...(NET.defs.get(x.host)&&NET.defs.get(x.host).names||[]),NET.live.get(x.host)&&NET.live.get(x.host).ip].filter(Boolean);if(nm.some(n=>hist.includes(n)))q(CAD,'INSERT INTO evidence(kase, kind, what, at, pts, src) VALUES (?, ?, ?, ?, ?, ?)',x.id,'device',`${d.n}: the shell history has ${nm.find(n=>hist.includes(n))} in it, with everything typed at it.`,stamp(),45,'hist'+d.id)}
 const w=Object.values(L.c).filter(x=>x.st==='open');for(const x of w)if(x!==c)review(x,1)}
/* ---------- the copies ---------- */
const DAY=['sun','mon','tue','wed','thu','fri','sat'];
function copies(d){const h=(()=>{try{return NET.H('vault')}catch(e){return null}})();if(!h||h.down)return;let src;try{const c=NET.H('cad');if(c.down)return;src=c.raw(CAD[1])}catch(e){}if(!src||!src.c||!src.c.db)return;const p='/srv/copies/cad-'+DAY[(d+1)%7]+'.db';h.put(p,{db:JSON.parse(JSON.stringify(src.c.db))},{u:1000,g:1000,m:0o640});h.raw(p).t=E.now();h.touchd(p);h.log('syslog',`backup[${rq(900,4000)}]: cad.db copied to ${p}`)}
/* at nine somebody opens the case system with a coffee and something is missing */
function compare(d){const p='/srv/copies/cad-'+DAY[(d)%7]+'.db';let h;try{h=NET.H('vault')}catch(e){return}if(!h||h.down)return;const n=h.raw(p);if(!n||!n.c||!n.c.db)return;const get=(t)=>{try{const r=SQL.run(n.c.db,'SELECT * FROM '+t,[]);return r.rows.map(a=>Object.fromEntries(r.cols.map((c,i)=>[c,a[i]])))}catch(e){return[]}};const cur=t=>q(CAD,'SELECT * FROM '+t);const L=law();let miss=0;
 if(!cur('cases')){/* the whole file is gone */let c;try{c=NET.H('cad')}catch(e){return}if(!c.down){c.put(CAD[1],{db:JSON.parse(JSON.stringify(n.c.db))},{u:33,g:1000,m:0o660});c.touchd(CAD[1]);miss=9}}else for(const t of['cases','evidence','warrants']){const have=new Map(cur(t).map(r=>[r.id,r]));for(const r of get(t)){const o=have.get(r.id);const mine=t==='cases'?L.c[r.id]:t==='evidence'?L.c[r.kase]:L.c[r.kase];if(!o){if(t==='evidence'&&/^(ip|vpn|tor|wifi|dhcp|rec|bank|ship|wit|dev|hist|plate|sim|norec|wiped|noshow)/.test(r.src||'')&&(cur('evidence')||[]).some(e=>e.src===r.src&&e.kase===r.kase))continue;const c=Object.keys(r);q(CAD,`INSERT INTO ${t}(${c.join(', ')}) VALUES (${c.map(()=>'?').join(', ')})`,...c.map(x=>r[x]));miss++}else if(t==='cases'&&mine&&o.state==='closed'&&r.state==='open'&&mine.st==='open'){q(CAD,'UPDATE cases SET state = ?, suspect = ?, notes = ? WHERE id = ?','open',r.suspect,'Somebody closed this and it was not me. OP',r.id);miss++}}}
 if(miss){crime('tamper',{host:'cad',val:3000,title:'Somebody has been in our own case system'});for(const id in L.c)if(L.c[id].st==='open')E.at(CT.t+rq(60,200),'probe',{c:+id,late:1})}
 else for(const id in L.c)if(L.c[id].st==='open'&&!q(CAD,'SELECT id FROM cases WHERE id = ?',+id)?.length)L.c[id].st='gone'}
E.HOURLY.push((hh,d)=>{if(hh===3)copies(d);if(hh===9)compare(d);absorb()});
/* ---------- things that somebody will notice ---------- */
/* each: how to read it, how long until somebody looks, and what they do about it */
const WATCH=[
{id:'jx',at:['junctions','/srv/web/jx.db'],s:'SELECT id, mode FROM junctions',in:[45,110],host:'junctions',val:400,t:'Somebody drove the traffic lights by hand',fix:"UPDATE junctions SET mode = 'auto'"},
{id:'lamps',at:['lamps','/srv/web/lamps.db'],s:'SELECT zone, state FROM lamps',in:[150,320],host:'lamps',val:500,t:'The street lamps were switched off from the old panel',fix:"UPDATE lamps SET state = 'on'"},
{id:'scr',at:['console','/srv/console/screens.db'],s:'SELECT id, text FROM screens',in:[70,220],host:'console',val:300,t:'The advertising screens said something nobody had paid for',back:1},
{id:'board',at:['board','/srv/web/board.db'],s:'SELECT id, due, dest, note FROM trains',in:[60,150],host:'board',val:60,t:'Central Station announced a train that does not exist',back:1},
{id:'grade',at:['unip','/srv/unip/uni.db'],s:'SELECT num, mark FROM grades',in:[1400,3600],host:'unip',val:350,t:'A mark at the university went up by itself'},
{id:'cams',at:['argus','/srv/web/argus.db'],s:'SELECT id, live FROM cams',in:[160,340],host:'argus',val:450,t:'A council camera was switched off from inside',fix:'UPDATE cams SET live = 1'},
{id:'parcel',at:['northweb','/srv/northweb/north.db'],s:'SELECT num, dest FROM parcels',in:[600,1300],host:'northweb',val:700,t:'A parcel changed its mind about where it was going'},
{id:'zones',at:['alarm','/srv/web/alarm.db'],s:'SELECT id, armed FROM zones',in:[500,900],host:'alarm',val:200,t:'The museum alarm was switched off and nobody owned up',fix:'UPDATE zones SET armed = 1',quiet:1},
{id:'claims',at:['staff','/srv/staff/staff.db'],s:'SELECT user, pass FROM staff',in:[800,1700],host:'staff',val:150,t:'Somebody at Brindle & Co had their password changed for them'}];
const read=w=>{const r=q(w.at,w.s);return r?JSON.stringify(r.map(o=>Object.values(o))):null};
const SNAP={};
/* read everything once a few seconds. What the game itself changes goes through mine() so nobody calls the police about it */
function watch(){const L=law();for(const w of WATCH){const s=read(w);if(s===null)continue;if(SNAP[w.id]===undefined)SNAP[w.id]=L.snap[w.id]||(L.snap[w.id]=s);if(s!==SNAP[w.id]){SNAP[w.id]=s;if(!E.K.q.some(e=>e.k==='notice'&&e.w===w.id))E.at(CT.t+rq(...w.in)*(typeof RISE!=='undefined'&&RISE.has('cousin')&&RISE.OUT.has(w.at[0])?3:1),'notice',{w:w.id,t:CT.t})}}
 /* a computer that has gone quiet */
 for(const[id,h]of NET.live){if(h.own==='you'||id==='judge'||!NET.defs.get(id))continue;if(h.down&&!(E.K.z&&(E.K.z.end&&/^(hush|cold)$/.test(id)||E.K.z.disk&&id==='cold'))&&!E.K.q.some(e=>e.k==='wake'&&e.h===id))E.at(CT.t+rq(80,240),'wake',{h:id})}
 /* strangers on a network that keeps a list */
 for(const d of E.K.dev){const h=NET.live.get(d.id);if(!h||!h.ap||!h.lan)continue;const a=NET.lans[h.lan];if(a&&a.arpwatch&&!L.book['arp'+h.lan+Math.floor(CT.t/1440)]){L.book['arp'+h.lan+Math.floor(CT.t/1440)]=1;crime('computer',{host:a.gw,val:350,title:`A computer nobody recognises joined ${a.name}`})}}}
const remember=()=>{const L=law();for(const w of WATCH){const s=read(w);if(s!==null)SNAP[w.id]=L.snap[w.id]=s}};
E.ON.notice=e=>{const w=WATCH.find(w=>w.id===e.w),L=law();if(!w)return;const s=read(w);if(s===null||s===L.snap[w.id])return;const base=L.snap[w.id];if(w.fix)q(w.at,w.fix);if(w.back){try{const t=/FROM (\w+)/.exec(w.s)[1],c=/SELECT (.*?) FROM/.exec(w.s)[1].split(', ');for(const r of JSON.parse(base))q(w.at,`UPDATE ${t} SET ${c.slice(1).map(x=>x+' = ?').join(', ')} WHERE ${c[0]} = ?`,...r.slice(1),r[0])}catch(x){}}
 SNAP[w.id]=L.snap[w.id]=read(w);const c=crime('computer',{host:w.host,val:w.val,title:w.t});if(c)c.t=e.t||c.t};
E.ON.wake=e=>{let h;try{h=NET.H(e.h)}catch(x){return}if(!h||!h.down)return;try{h.boot()}catch(x){}h.log('syslog','systemd[1]: Started. Somebody pressed the button.');if(e.h!=='cold')crime('computer',{host:e.h,val:500,title:`${hostName(e.h)} was switched off by somebody who does not work there`})};
/* ---------- in the street ---------- */
const MAXW=5;let seenT=0,lostT=0,grab=0,units=[],feet=[],dispT=0,lookAt=null,area=null,say0=0;
const W=()=>law().w;
/* n: how much trouble. They have to have seen it, or been told */
function heat(n,why,x,z){const K=k(),L=law();if(!K||L.jail)return;const w=L.w;if(!w&&n<=1&&typeof RISE!=='undefined'&&RISE.has('face')&&R()<.34){E.note('An officer looks at you, decides you are somebody\'s cousin, and looks away','var(--mint)');return}L.w=cl(Math.max(L.w+(n>=1?1:0),n),0,MAXW);const me=E.here();lookAt={x:x===undefined?me.x:x,z:z===undefined?me.z:z,t:0};lostT=0;area=null;if(L.w>w){if(typeof sfx==='function')sfx(w?'bad':'alert');E.stat('chases',w?0:1);dispT=Math.min(dispT,w?1.5:3.5);if(why)E.note(why,'var(--coral)')}if(why)L.st.push({k:why,t:Math.round(CT.t),n});if(L.st.length>14)L.st.shift();if(typeof PLAY!=='undefined'&&PLAY.hud)PLAY.hud()}
function calm(say){const L=law();L.loose=0;if(!L.w)return;L.w=0;L.st=[];area=null;lookAt=null;for(const u of units)if(u.c){u.home=1}for(const p of feet){p.cop=0;p.keep=0;p.v=1.3;p.st='idle';p.t=2}feet=[];grab=0;if(say!==0)E.note('You lost them','var(--mint)');if(typeof PLAY!=='undefined'&&PLAY.hud)PLAY.hud()}
const you=()=>VEH.me?{x:VEH.me.x,z:VEH.me.z,vx:VEH.me.vx,vz:VEH.me.vz,car:VEH.me}:{x:WD.x,z:WD.z,vx:WD.vx||0,vz:WD.vz||0,car:null};
const outside=()=>WD.reg==='city';
const sees=(x,z,r,h)=>{const y=you(),d=Math.hypot(y.x-x,y.z-z);return d<r&&LIFE.sight(x,h||1.6,z,y.x,1.4,y.z)};
/* a police car with somewhere to be */
function unit(near){const y=you(),J=TOWN.J;let b=null,bd=1e9;for(let i=0;i<J.length;i++){const d=Math.hypot(J[i].x-y.x,J[i].z-y.z);if(d<(near||95)||d>240)continue;const v=LIFE.inView(J[i].x,J[i].z,60)?60:0;const s=Math.abs(d-130)+v+R()*50;if(s<bd){bd=s;b=J[i]}}if(!b)return null;
 const c=VEH.make('cop',b.x,b.z,R()*6.28,{own:'police',driver:1,keep:1,locked:1});c.y=CTY.ground(b.x,b.z)||0;c.sir=1;const u={c,p:[],pt:0,stuck:0,rev:0,sd:R()<.5?-1:1};VEH.L.push(c);c.ai=(o,dt)=>pursue(u,o,dt);const a=Math.atan2(-(y.x-b.x),-(y.z-b.z));c.yaw=Math.round(a/(Math.PI/2))*Math.PI/2;units.push(u);return u}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
function pursue(u,o,dt){const y=you(),L=law();let tx,tz,direct=false;const T=L.w?(lookAt||y):null;const dy=Math.hypot(y.x-o.x,y.z-o.z);
 if(u.home||!T){o.sir=0;const d=Math.hypot(G.cam.position.x-o.x,G.cam.position.z-o.z);u.gone=(u.gone||0)+dt;if(d>150||u.gone>14&&!LIFE.inView(o.x,o.z,30)){o.keep=0;VEH.remove(o);units.splice(units.indexOf(u),1);return null}}
 const G1=u.home?{x:o.x+(o.x-y.x),z:o.z+(o.z-y.z)}:T;
 u.see=!u.home&&outside()&&sees(o.x,o.z,62);if(u.see&&dy<75){direct=true;tx=y.x+y.vx*Math.min(1.1,dy/30);tz=y.z+y.vz*Math.min(1.1,dy/30)}
 else{if((u.pt-=dt)<0||!u.p.length){u.pt=1.6;const a=TOWN.jnear(o.x+Math.sin(-o.yaw)*8,o.z-Math.cos(o.yaw)*8),b=TOWN.jnear(G1.x,G1.z);u.p=TOWN.way(o.x,o.z,G1.x,G1.z)||TOWN.route(a,b).map(i=>[TOWN.J[i].x,TOWN.J[i].z]);if(u.p.length>1){const[p,q1]=u.p,ax=q1[0]-p[0],az=q1[1]-p[1],t=((o.x-p[0])*ax+(o.z-p[1])*az)/(ax*ax+az*az);if(t>.02&&Math.abs((o.x-p[0])*az-(o.z-p[1])*ax)/Math.hypot(ax,az)<9)u.p.shift()}u.p.push([G1.x,G1.z])}
  while(u.p.length>1&&Math.hypot(u.p[0][0]-o.x,u.p[0][1]-o.z)<11)u.p.shift();const p=u.p[0]||[o.x,o.z];/* keep left of the middle of the road */const dx=p[0]-o.x,dz=p[1]-o.z,d=Math.hypot(dx,dz)||1,of=u.p.length>1&&d>14?2.6:0;tx=p[0]+dz/d*of;tz=p[1]-dx/d*of}
 const want=Math.atan2(-(tx-o.x),-(tz-o.z)),da=wrap(want-o.yaw),d=Math.hypot(tx-o.x,tz-o.z);
 /* what's in the way */let av=0;const fx=-Math.sin(o.yaw),fz=-Math.cos(o.yaw);for(const v of VEH.L){if(v===o||v===VEH.me)continue;const ex=v.x-o.x,ez=v.z-o.z,f=ex*fx+ez*fz,l=ex*Math.cos(o.yaw)-ez*Math.sin(o.yaw);if(f>1&&f<9+Math.abs(o.v)*.8&&Math.abs(l)<2.3)av+=(l>0?1:-1)*(1-f/(10+Math.abs(o.v)))*.9}
 if(u.rev>0){u.rev-=dt;return{th:0,br:1,st:-cl(da*1.4,-1,1)*u.sd,hb:0}}
 if(Math.abs(o.v)<1.1){u.stuck+=dt;if(u.stuck>1.7&&!(dy<9&&!y.car)){u.stuck=0;u.rev=1+R()*.7;u.sd=R()<.8?1:-1;u.n=(u.n||0)+1;if(u.n>5&&!LIFE.inView(o.x,o.z,40)){u.home=1;u.gone=20}}}else{u.stuck=0;if(Math.abs(o.v)>9)u.n=0}
 const corner=Math.abs(da),vmax=direct?(y.car?34+W()*2.5:dy<16?3.4:15):corner>.5?9:u.p.length>1&&d<26?11:22+W()*2;
 /* pull up near somebody on foot, so the doors can open */
 if(direct&&!y.car&&dy<11)return{th:0,br:o.v>.6?1:0,st:0,hb:o.v<3?1:0};
 return{th:o.v<vmax?(corner>1?.45:1):0,br:o.v>vmax+3?.9:0,st:cl(da*1.9+av,-1,1),hb:corner>1.5&&o.v>9?1:0}}
/* an officer on foot */
function officer(x,z){const p=LIFE.person({x,z,cop:1,keep:1,v:5.9+R()*.5+W()*.18,s:COPS[Math.floor(R()*COPS.length)],st:'chase'});p.tx=x;p.tz=z;feet.push(p);return p}
const COPS=[72,73,74];
/* what it looks like to be caught: somebody within arm's reach, and you not moving */
function street(dt){const L=law();if(!outside()){/* indoors, unseen: the clock runs down faster */if(L.w){lostT+=dt*(L.w>3?.8:1.25);if(lostT>need())calm()}return}
 const y=you(),sp=Math.hypot(y.vx,y.vz);
 // the ones already out there
 for(let i=feet.length-1;i>=0;i--){const p=feet[i];if(!LIFE.PP.includes(p)){feet.splice(i,1);continue}if(p.st==='chase'){const d=Math.hypot(y.x-p.x,y.z-p.z);p.tx=y.x;p.tz=y.z;p.hold=d<.85;p.see=sees(p.x,p.z,40);if(!p.see){const T=lookAt||y;p.tx=T.x;p.tz=T.z;if(Math.hypot(T.x-p.x,T.z-p.z)<2){p.tx=p.x+Math.sin(CT.t+p.id)*8;p.tz=p.z+Math.cos(CT.t+p.id)*8}}if(d>85){feet.splice(i,1);p.cop=0;p.keep=0;p.st='idle';p.t=1}}}
 if(!L.w){grab=0;patrol(dt);return}
 let see=false;for(const u of units)if(u.see)see=true;for(const p of feet)if(p.see)see=true;
 if(see){seenT=0;lookAt={x:y.x,z:y.z,t:0};lostT=0;area=null}else{seenT+=dt;lostT+=dt*(hood()&&!y.car?1.35:1);if(!area&&lookAt)area={x:lookAt.x,z:lookAt.z,r:40+L.w*24};if(area&&Math.hypot(y.x-area.x,y.z-area.z)>area.r)lostT+=dt*1.2;if(lostT>need()){calm();return}}
 // send more
 if((dispT-=dt)<0){dispT=L.w>=4?3.4:5;const cars=[0,1,2,3,4,6][L.w];if(units.filter(u=>!u.home).length<cars)unit()}
 // doors open
 if(!y.car)for(const u of units){const o=u.c;if(u.home||u.out>1||Math.abs(o.v)>2.5)continue;if(Math.hypot(o.x-y.x,o.z-y.z)<17&&feet.length<2+L.w*2){u.out=(u.out||0)+1;const s=DRV.doorAt(o,.6,u.out===2?1:0);officer(s[0],s[1])}}
 if(y.car){for(let i=feet.length-1;i>=0;i--){const p=feet[i];if(Math.hypot(p.x-y.x,p.z-y.z)>26){const u=units.find(u=>Math.hypot(u.c.x-p.x,u.c.z-p.z)<14);if(u){u.out=0;LIFE.PP.splice(LIFE.PP.indexOf(p),1);feet.splice(i,1)}}}}
 // caught?
 let held=false;if(!y.car){for(const p of feet)if(p.st==='chase'&&Math.hypot(p.x-y.x,p.z-y.z)<1.35&&Math.abs((WD.y||0)-p.y)<1.5)held=true}else if(sp<1.6){for(const u of units)if(Math.hypot(u.c.x-y.x,u.c.z-y.z)<8)held=true;for(const p of feet)if(Math.hypot(p.x-y.x,p.z-y.z)<3.4)held=true}
 grab=held?grab+dt*(sp>4.5&&!y.car?.45:1):Math.max(0,grab-dt*1.6);if(grab>(y.car?2.4:1.5+(k().fit||0)*.06)){grab=0;bust('street')}}
const need=()=>(13+W()*8)*(typeof RISE!=='undefined'&&RISE.has('cool')?.7:1),ease=()=>{const L=law();if(L.w>1){L.w--;if(typeof PLAY!=='undefined'&&PLAY.hud)PLAY.hud()}},slow=()=>(typeof RISE!=='undefined'&&RISE.has('alibi')?1.5:1)*SAGA.mod('heat');
/* somebody can see you right now, indoors */
const spot=()=>{lostT=0;seenT=0;const me=E.here();lookAt={x:me.x,z:me.z,t:0};area=null};
/* an ordinary car on an ordinary street, that would still know your face */
let ptT=0;function patrol(dt){const L=law();if((ptT-=dt)>0)return;ptT=1.3;const want=L.arrest||L.jw;const y=you();for(const o of VEH.L){if(!o.S.cop||o===VEH.me||o.mode!=='rail')continue;if(want&&!hood()&&sees(o.x,o.z,24)){heat(2,'They know your face');return}if(VEH.me&&VEH.me.hot&&sees(o.x,o.z,26)&&R()<.35){heat(2,`${VEH.me.plate} is on their list`);return}}}
/* a stolen car goes on the list when its owner looks out of the window */
E.ON.plate=e=>{q(CAD,'INSERT INTO vehicles(plate, model, state, at) VALUES (?, ?, ?, ?)',e.plate,e.m,'stolen',stamp());if(VEH.me&&VEH.me.plate===e.plate)VEH.me.hot=1;for(const o of[...VEH.L])if(o.plate===e.plate)o.hot=1;for(const v of k().veh)if(v.plate===e.plate)v.hot=1};
const onList=p=>{const r=q(CAD,"SELECT state FROM vehicles WHERE plate = ? AND state = 'stolen'",p);return!!(r&&r.length)};
/* ---------- what the city tells them ---------- */
let wired=0;
function wire(){if(wired)return;wired=1;const on=cityOn;
 VEH.listen('person',(c,p,sp)=>{if(!on()||c!==VEH.me)return;const cop=p.cop;const n=LIFE.eyes(p.x,p.z,40).length;k().st.knocked=(k().st.knocked||0)+1;if(cop)heat(W()+1,'You ran into an officer');else if(n>1||R()<.5)heat(sp>9?2:1,'You hit somebody');crime(sp>9?'hitrun':'assault',{val:250,where:{x:p.x,z:p.z,n:PLACE(p.x,p.z)},plate:c.plate,eyes:n,title:`Pedestrian knocked down, ${PLACE(p.x,p.z)}`})});
 VEH.listen('crash',(c,v,x,z,o)=>{if(!on())return;if(c===VEH.me&&o&&o.S.cop&&o.driver&&v>3.4)heat(W()+1>3?3:W()+1,'You hit a police car');else if(c===VEH.me&&o&&o.driver&&v>9&&!W()&&LIFE.eyes(x,z,30).length>1&&R()<.5)heat(1,'Somebody rang about your driving')});
 VEH.listen('in',(c,was,how)=>{if(!on())return;const K=k();if(K.veh.some(v=>v.plate===c.plate)||c.own==='you')return;if(how==='ok')return;const y=E.here(),n=LIFE.eyes(y.x,y.z,26).length;const cop=c.S.cop;c.hotAt=CT.t;if(c.jacked){heat(cop?3:2,cop?'You took a police car':'You took somebody\'s car. With them in it');crime('cartheft',{val:1500,plate:c.plate,where:{x:c.x,z:c.z,n:PLACE(c.x,c.z)},eyes:n+1,title:`${c.S.n} taken from its driver, ${PLACE(c.x,c.z)}`});E.at(CT.t+4,'plate',{plate:c.plate,m:c.S.n})}
  else{if(cop)heat(3,'You took a police car');else if(how==='smash'||n>0&&how!=='relay'&&R()<.25+n*.12)heat(1,'Somebody saw you take it');if(how!=='relay'||n>2)crime('cartheft',{val:900,plate:c.plate,where:{x:c.x,z:c.z,n:PLACE(c.x,c.z)},eyes:how==='relay'?0:n,title:`${c.S.n} gone from ${PLACE(c.x,c.z)}`});E.at(CT.t+rq(how==='relay'?90:25,how==='relay'?400:140),'plate',{plate:c.plate,m:c.S.n})}K.st.stolen=(K.st.stolen||0)+1})}
const PLACE=(x,z)=>{const s=TOWN.near(x,z);return s&&s.st?s.st.n:'the street'};
/* ---------- caught ---------- */
const FINE={ledger:2500,theft:1200,fraud:900,computer:700,burglary:1100,assault:220,hitrun:340,cartheft:480,damage:150,tamper:2200};
function charges(){const L=law(),o=[];for(const id in L.c){const c=L.c[id];if(c.st!=='open')continue;const r=(q(CAD,'SELECT * FROM cases WHERE id = ?',c.id)||[])[0];if(r&&r.state==='open'&&sure(c.id)>=50)o.push({c,t:c.title,n:(FINE[c.kind]||300)+Math.min(9000,Math.round(c.val*.8))})}return o}
const HOT=['picks','jammer','relay','cards','d_plates'];
/* how: street (a hand on your arm), held (they didn't let go), home (they came to you), desk (you walked in and said so).
   Walking in is a bill. Being caught is the end of this life: LAW.over */
function bust(how,c0){const K=k(),L=law();if(L.jail)return;const sayL=typeof LAW!=='undefined';if(how==='street'&&!L.loose&&!VEH.me&&sayL){L.loose=1;L.jail=1;const w0=L.w;LAW.wriggle(ok=>{L.jail=0;if(ok)heat(Math.min(5,w0+1),'You pulled free');else bust('held')});return}
 if(how==='home'&&sayL&&!L.knock){L.jail=1;L.knock=1;LAW.knock(c0,r=>{L.jail=0;L.knock=0;if(r==='run'){L.arrest=1;heat(3,'They are on the stairs and you are not')}else if(r==='quiet'){L.arrest=1;E.at(CT.t+rq(70,150),'raid',{c:c0?c0.id:0,kind:'arrest',again:1})}else bust('taken',c0)});return}
 L.jail=1;const w=L.w;const ch=charges();if(c0&&!ch.some(x=>x.c===c0))ch.push({c:c0,t:c0.title,n:FINE[c0.kind]||400});const st=L.st.slice(-5);const base=st.length?120+w*130:0;const total=Math.round((ch.reduce((a,b)=>a+b.n,0)+base)*(1+.15*Math.min(4,L.conv)));const tools=HOT.filter(x=>K.inv[x]);
 if(how!=='desk'&&sayL){const ev=[];for(const x of ch)for(const r of q(CAD,'SELECT kind, what, pts FROM evidence WHERE kase = ? ORDER BY pts DESC',x.c.id)||[])if(r.pts>0)ev.push(r);ev.sort((a,b)=>b.pts-a.pts);LAW.over({how,w,ch:ch.map(x=>x.t),st:st.map(x=>x.k),ev:ev.slice(0,3).map(r=>({k:r.kind,t:r.what}))});return}
 const nights=Math.min(5,Math.ceil(ch.length/2));calm(0);units.forEach(u=>{u.home=1;u.gone=20});
 if(typeof PLAY!=='undefined'&&PLAY.busted)PLAY.busted({how,ch,st,total,nights,tools,done:o=>release(o,{ch,total,nights,tools})});else release({},{ch,total,nights,tools})}
/* o: {lawyer, talk} */
function release(o,B){const K=k(),L=law();o=o||{};let n=B.total;if(o.lawyer)n=Math.round(n*.7);if(o.talk)n=Math.round(n*.55);if(o.lawyer)E.move(K.acc,'10000013',Math.min(150,E.bal()||0),'OK Solicitor');const have=Math.max(0,Math.floor(Math.min(n,(E.bal()||0))));if(have)E.move(K.acc,'10000013',have,'OK Court fine');let left=n-have;const cashT=Math.min(left,Math.floor((S.money||0)*.8));if(cashT>0){S.money=E.r2(S.money-cashT);left-=cashT}
 const more=Math.min(4,Math.ceil(left/450)),days=B.nights+more;for(const x of B.tools)delete K.inv[x];for(const{c}of B.ch){c.st='closed';q(CAD,"UPDATE cases SET state = 'closed', suspect = ?, sure = 100, notes = ? WHERE id = ?",K.name,o.talk?'Admitted it. Very polite.':'Convicted.',c.id);q(CAD,"UPDATE warrants SET state = 'served' WHERE kase = ?",c.id);L.conv++}
 if(o.talk)for(const id in L.c)if(L.c[id].st==='open'&&R()<.4)q(CAD,'INSERT INTO evidence(kase, kind, what, at, pts, src) VALUES (?, ?, ?, ?, ?, ?)',+id,'interview','Said something about this one too, while they were at it.',stamp(),18,'talk');
 q(PUB,'DELETE FROM wanted WHERE name = ?',K.name);L.arrest=0;L.jw=0;L.st=[];L.w=0;L.jail=0;K.hp=Math.max(K.hp,80);K.st.arrests=(K.st.arrests||0)+1;const mins=days*1440+rq(180,360);return{fine:n,paid:have+Math.max(0,cashT),days,mins}}
/* you go in and talk to them, or you give yourself up */
const talkCase=()=>{const K=k(),c=K.talkto&&law().c[K.talkto];return c&&c.st==='open'?c:null};
function spoke(how){const K=k(),c=talkCase();if(!c)return null;c.spoke=1;K.talkto=0;E.drop('noshow',e=>e.c===c.id);const n=sure(c.id);let d=0,s='';if(how==='lawyer'){d=-10;s='Interviewed with a solicitor, who did all of the talking.'}else if(how==='alibi'){const r=law().rec.some(r=>Math.abs(r.t-c.t)<120&&Math.hypot(r.x-(c.x??1e4),r.z-(c.z??1e4))>150&&!r.hood&&stillThere(r));d=r?-24:R()<.5?-6:12;s=r?'Says they were somewhere else. A council camera agrees.':d<0?'Says they were at home. Plausible.':'Says they were at home. Nobody else says so.'}else{d=22;s='Lied about something small. People only do that when there is something big.'}
 q(CAD,'INSERT INTO evidence(kase, kind, what, at, pts, src) VALUES (?, ?, ?, ?, ?, ?)',c.id,'interview',s,stamp(),d,'spoke');review(c,1);return{d,s,n}}
const good=n=>{law().good=Math.min(40,law().good+n)};
/* ---------- each frame ---------- */
let wT=0;
function tick(dt){if(!k())return;wire();street(dt);if((wT-=dt)<0){wT=3.1;absorb();watch();if(outside()&&CT.t-recT>9){const y=you(),c=camSee(y.x,y.z);if(c){recT=CT.t;record(c,VEH.me?`Driving ${VEH.me.plate}`:'Walking')}else recT=CT.t-6}}}
function reset(){for(const u of units)if(u.c){u.c.keep=0;VEH.remove(u.c)}units=[];feet=[];grab=0;lostT=0;area=null;lookAt=null;for(const w in SNAP)delete SNAP[w];recT=0;const L=law();L.jail=0;L.knock=0;L.loose=0;if(!Object.keys(L.snap).length)remember();if(L.w){L.w=0}}
const snap=id=>{const w=WATCH.find(w=>w.id===id);if(w){const s=read(w);if(s!==null)SNAP[id]=law().snap[id]=s}};
return{ease,WATCH,snap,crime,heat,calm,spot,tick,watch,bust,release,charges,sure,trace,absorb,record,camSee,hood,sees,remember,talkCase,spoke,good,reset,stamp,copies,compare,review,gather,onList,law,unit,officer,PLACE,HOT,CAD,ARG,
 get w(){return k()?law().w:0},get units(){return units},get feet(){return feet},get grab(){return grab},get area(){return area},get lost(){return lostT/need()},get seen(){return seenT}}})();
