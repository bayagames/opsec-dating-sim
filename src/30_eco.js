/* ============ MONEY, THINGS AND TIME ============
   S.city is your life in the city. Everything that a computer in the city already knows (your bank balance, who has paid
   the shop, what is on the bounty board) stays in that computer's database and is read from there, so changing the
   database changes your life. What only you know (what's in your bag, where you live) is in S.city, called K here. */
const cityOn=()=>!!(S&&S.city);
const ECO=(()=>{
const EPOCH=Date.UTC(2026,5,22);/* Monday the 22nd of June, 00:00, is minute 0 */
const S1=SITES,R=Math.random,r2=x=>Math.round(x*100)/100,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const rq=(a,b)=>a+Math.floor(R()*(b-a+1)),one=a=>a[Math.floor(R()*a.length)];
const gbp=(n,c)=>{const v=Math.abs(n),t=c===0||v>=1000&&v%1===0||v%1===0&&c!==2?v.toLocaleString('en-GB'):v.toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});return(n<0?'-':'')+'£'+t};
const qrk=n=>(Math.round(n*1000)/1000)+' QRK';
let K=null;const ON={},HOURLY=[],DAILY=[];
const now=()=>EPOCH+CT.t*60000,secs=()=>Math.floor(now()/1000);
/* ---------- reading and changing somebody's database ---------- */
const node=(id,p)=>{try{const h=NET.H(id);if(!h||h.down)return null;const n=h.raw(p);return n&&n.c&&n.c.db?n:null}catch(e){return null}};
const q=(at,sql,...v)=>{const n=node(at[0],at[1]);if(!n)return null;try{const r=SQL.run(n.c.db,sql,v);if(!/^\s*select/i.test(sql)){NET.H(at[0]).touchd(at[1]);n.t=now();return r}return r.rows.map(a=>Object.fromEntries(r.cols.map((c,i)=>[c,a[i]])))}catch(e){return null}};
const up=(id,s)=>{try{const h=NET.H(id);return!!h&&!h.down&&h.svc(s||'web').st==='active'}catch(e){return false}};
/* ---------- the bank ---------- */
const CORE=['core','/srv/web/core.db'];
const when=()=>{const d=new Date(now());return String(d.getUTCDate()).padStart(2,'0')+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()]+' '+d.toISOString().slice(11,16)};
const acct=n=>(q(CORE,'SELECT * FROM accounts WHERE num = ?',String(n))||[])[0]||null;
const bal=n=>{const a=acct(n||K.acc);return a?r2(a.balance):null};
/* money from one account to another. Returns '' when it went through, otherwise why not */
function move(a,b,n,ref){n=r2(n);if(!up('core'))return'The bank is not answering.';const A=acct(a),B=acct(b);if(!A)return'That account is closed.';if(!B)return'There is no account with that number.';if(n<=0)return'Not that amount.';if(A.balance+1e-6<n)return'There is not enough in the account.';if(K&&K.frozen&&(a===K.acc)&&K.frozen>CT.t)return'Your account is frozen. The branch on Exchange Road can tell you why.';
 q(CORE,'UPDATE accounts SET balance = ROUND(balance - ?, 2) WHERE num = ?',n,A.num);q(CORE,'UPDATE accounts SET balance = ROUND(balance + ?, 2) WHERE num = ?',n,B.num);q(CORE,'INSERT INTO tx(at, frm, dest, amount, ref) VALUES (?, ?, ?, ?, ?)',when(),A.num,B.num,n,ref||'');return''}
const pay=(n,to,ref)=>{const e=move(K.acc,to,n,ref);if(!e){stat('spent',n);tick2()}return e};
const earn=(n,from,ref,say)=>{const e=move(from||'99999999',K.acc,n,ref);if(!e){stat('made',n);if(say!==0)note(say||`${gbp(n)} in the bank`,'var(--mint)')}else if(e[4]==='b')K.owed=(K.owed||[]).concat([[from,n,ref]]);tick2();return e};
const cash=(n,say)=>{S.money=r2((S.money||0)+n);stat(n>0?'made':'spent',Math.abs(n));if(say)note(say,n>0?'var(--mint)':'var(--coral)');tick2();return S.money};
const has=n=>(S.money||0)+1e-6>=n;
/* pay at a counter: cash first if you asked for it, card otherwise */
const till=(n,to,ref,how)=>{if(how==='cash'){if(!has(n))return'You do not have that much cash.';cash(-n);q(CORE,'UPDATE accounts SET balance = ROUND(balance + ?, 2) WHERE num = ?',n,to);q(CORE,'UPDATE accounts SET balance = ROUND(balance - ?, 2) WHERE num = ?',n,'99999999');q(CORE,'INSERT INTO tx(at, frm, dest, amount, ref) VALUES (?, ?, ?, ?, ?)',when(),'99999999',to,n,ref||'');return''}return pay(n,to,ref)};
const stat=(k,n)=>{if(K)K.st[k]=r2((K.st[k]||0)+(n===undefined?1:n))};
const note=(t,c)=>{if(typeof toast==='function')toast(t,c||'var(--butter)')};
const tick2=()=>{if(typeof PLAY!=='undefined'&&PLAY.hud)PLAY.hud()};
/* every night at two the bank adds everything up. Whoever changed a balance without writing it down is found here */
function reconcile(){if(!node(...CORE))return;const op=q(CORE,'SELECT num, balance FROM opening'),ac=q(CORE,'SELECT num, name, balance FROM accounts'),tx=q(CORE,'SELECT id, frm, dest, amount, ref FROM tx WHERE id > ?',K.rec||0);if(!op||!ac||!tx)return;
 const m={},O={};for(const o of op)O[o.num]=o.balance;for(const t of tx){m[t.frm]=(m[t.frm]||0)-t.amount;m[t.dest]=(m[t.dest]||0)+t.amount}let max=K.rec||0;for(const t of tx)max=Math.max(max,t.id);
 for(const a of ac){const want=r2((O[a.num]||0)+(m[a.num]||0)),d=r2(a.balance-want);if(Math.abs(d)<.02)continue;if(a.num==='99999999')continue;q(CORE,'UPDATE accounts SET balance = ? WHERE num = ?',want,a.num);if(typeof COP!=='undefined')COP.crime('ledger',{host:'core',val:Math.abs(d),to:a.num,ref:a.name,title:`${gbp(Math.abs(d))} that nobody sent, account ${a.num}`});if(a.num===K.acc){K.frozen=CT.t+2880;mail({from:'Harbour Mutual <security@harbourmutual.qtr>',subj:'We have put your balance back',body:`Good morning.\n\nEvery night we compare each account with yesterday plus everything that moved. Yours was out by ${gbp(d)}.\n\nWe have corrected it to ${gbp(want)} and frozen the account for two days while somebody looks into it. If you know anything about this, now would be a good time.\n\nV. Amsel\nHead of security`})}}
 const S2=q(CORE,'SELECT num, balance FROM accounts');q(CORE,'DELETE FROM opening');for(const a of S2)q(CORE,'INSERT INTO opening(num, balance) VALUES (?, ?)',a.num,a.balance);K.rec=max;
 /* somebody whose money left them for you, properly written down, still notices in the morning */
 for(const t of tx)if(t.dest===K.acc&&!/^1000|^9999|^2041|^0000/.test(t.frm)&&!K.okfrom?.[t.frm]){const p=FOLK.all.find(p=>p.acc===t.frm);if(p)at(CT.t+rq(420,1500),'missed',{who:p.id,n:t.amount,id:t.id})}
 for(const t of tx)if(t.dest===K.acc&&/^1000|^2041/.test(t.frm)&&!t.ref.startsWith('OK')&&!(K.okref||{})[t.ref])at(CT.t+rq(1200,3600),'audit',{n:t.amount,from:t.frm,id:t.id})}
ON.missed=e=>{const p=FOLK.by[e.who]||FOLK.all.find(p=>p.id===e.who);if(typeof COP!=='undefined')COP.crime('theft',{val:e.n,to:K.acc,victim:p.n,title:`${gbp(e.n)} missing from ${p.n}'s account`,trail:1})};
ON.audit=e=>{const a=acct(e.from);if(typeof COP!=='undefined')COP.crime('theft',{val:e.n,to:K.acc,victim:a?a.name:'a company',title:`${gbp(e.n)} left ${a?a.name:'a company'} and nobody there sent it`,trail:1})};
/* ---------- quarks ---------- */
const EX=['quark','/srv/quark/ex.db'];
const price=()=>{const r=q(EX,'SELECT p FROM prices ORDER BY t DESC LIMIT 1');return r&&r[0]?r[0].p:0};
const coin=a=>r2(((K.coin||{})[a||K.wal]||0)*1000)/1000;
const WL='anchor amber apron badge baker bell birch blanket boat bottle brass bread brick bridge bucket butter button cabin candle canoe carpet castle cedar chalk cherry cinder clock cloud clover cobble copper coral cotton crane cricket crown daisy dapple donkey drum duck ember engine fable feather fern ferry fiddle finch flint forest fossil fox garden ginger glove goose granite gravel guitar hammer harbour hazel heron honey hopper island ivory jacket jungle kettle kite ladder lantern lemon lilac linen lobster maple marble meadow mirror mitten monkey moon moth mustard needle nettle oak onion orbit otter paddle paper parcel parrot pebble pencil pepper piano pickle pillow planet plum pocket pony poppy puddle quartz quilt rabbit radish raven ribbon river robin rocket rope saddle salmon sandal scarf seven shadow shell silver slate socks spider spoon squash stable sugar swift table tango teapot thimble thunder tiger timber toast tomato trumpet tulip turnip tweed umbrella velvet violin wagon walnut water willow window winter wool wren yellow zebra'.split(' ');
const seed12=()=>Array.from({length:12},()=>one(WL)).join(' ');
/* the words are the money. Anyone who types them in owns what is in there */
const wallet=w=>S1.waddr(w);
const send=(a,b,n,fee)=>{n=Math.round(n*1000)/1000;if(!(n>0))return'Not that amount.';if(!/^qk1[0-9a-f]{30}$/.test(b))return'That is not a Quark address.';if(coin(a)+1e-9<n)return'There is not that much in the wallet.';K.coin[a]=Math.max(0,coin(a)-n);K.coin[b]=coin(b)+n;K.ch=(K.ch||[]).concat([[secs(),a,b,n]]).slice(-160);for(const id in S1.WALL)if(S1.waddr(S1.WALL[id][0])===a&&b===K.wal&&!K.robbed?.[id]){(K.robbed=K.robbed||{})[id]=1;at(CT.t+rq(700,2600),'coinless',{who:id,n})}return''};
ON.coinless=e=>{const p=FOLK.by[e.who];if(e.who==='gil'||e.who==='sav'||e.who==='lenny')return heat(e.who,2,`Somebody emptied ${p.first}'s Quarks. ${p.first} is not going to the police about it. That is not good news.`);if(typeof COP!=='undefined')COP.crime('theft',{val:e.n*price(),victim:p.n,title:`${qrk(e.n)} gone from ${p.n}'s wallet`})};
/* people who don't call the police when you take from them */
const heat=(who,n,t)=>{K.heat=K.heat||{};K.heat[who]=(K.heat[who]||0)+n;if(t)text('Nyx',t)};
/* ---------- messages and mail ---------- */
const mail=m=>{const x={to:K.mail,spf:'pass',...m};WEB.deliver(K.mail,x);if(typeof PLAY!=='undefined'&&PLAY.ping)PLAY.ping('mail',m.from.replace(/ <.*/,''),m.subj);return x};
/* a text on your phone. o.go: what the button does. o.k: say it once only */
const text=(who,t,o)=>{o=o||{};if(o.k){K.said=K.said||{};if(K.said[o.k])return;K.said[o.k]=1}const m={who,t,at:CT.t,r:0,...(o.a?{a:o.a}:{})};K.msgs.push(m);if(K.msgs.length>160)K.msgs.shift();if(typeof PLAY!=='undefined'&&PLAY.ping)PLAY.ping('text',who,t);return m};
/* ---------- time ---------- */
const at=(t,k,o)=>{K.q.push({at:t,k,...o});K.q.sort((a,b)=>a.at-b.at)};
const due=k=>K.q.some(e=>e.k===k),drop=(k,f)=>{K.q=K.q.filter(e=>!(e.k===k&&(!f||f(e))))};
let lastH=null,ordT=0;
function clock(){if(!K)return;K.t=CT.t;let g=0;while(K.q.length&&K.q[0].at<=CT.t&&g++<60){const e=K.q.shift();try{ON[e.k]&&ON[e.k](e)}catch(x){console.error('event '+e.k,x)}}
 const h=Math.floor(CT.t/60);if(lastH===null)lastH=K.lh===undefined?h:K.lh;let n=0;while(lastH<h&&n++<80){lastH++;K.lh=lastH;hour(lastH)}
 if(CT.t-ordT>4||CT.t<ordT){ordT=CT.t;try{orders();cashouts();vpnkeys()}catch(x){console.error('orders',x)}}}
function hour(h){const hh=h%24,d=Math.floor(h/24);
 {const p=price();if(p){const drift=(41-p)*.0016,n=Math.max(6,p*(1+(R()-.5)*.05+(R()<.03?(R()-.45)*.22:0))+drift);q(EX,'INSERT INTO prices(t, p) VALUES (?, ?)',h,r2(n));q(EX,'DELETE FROM prices WHERE t < ?',h-200)}}
 for(const f of HOURLY)try{f(hh,d,h)}catch(e){console.error('hour',e)}
 if(hh===2)reconcile();if(hh===6)for(const f of DAILY)try{f(d,h)}catch(e){console.error('day',e)}
 if(hh===6)income(d);if(hh===18&&d%7===4)rents()}
/* ---------- where you live ---------- */
const HOME={home0:{n:'Flat 1A',ad:'Flat 1A, above Proof, Linden Street',rent:95,pc:0},bedsit:{n:'Flat 61',ad:'Flat 61, Alder Point',buy:62000,rent:95,pc:1},lockup:{n:'Lock-up 9',ad:'Lock-up 9, Foundry Road',buy:9000,rent:35,pc:3},loft:{n:'Unit 4',ad:'Unit 4, Sailmaker\'s Yard',buy:240000,rent:310,pc:4},villa:{n:'Ridge House',ad:'Ridge House, Hill Road',buy:1200000,rent:1900,pc:4},pent:{n:'The 26th floor',ad:'Exchange Heights, 26th floor',buy:2400000,rent:3600,pc:4},safe:{n:'Container 40-117',ad:'Container 40-117, The Docks',pc:2}};
const homes=()=>Object.keys(K.homes);
const oct=id=>50+Object.keys(HOME).indexOf(id);
function homeNet(id){const p=TOWN.P[id],o=K.homes[id]||{};if(!NET.lans['hq-'+id]){S1.net('hq-'+id,{name:id==='safe'?'Unregistered':K.name+', '+HOME[id].n,kind:id==='safe'?'ghost':'home',cidr:'192.168.'+oct(id),ap:{ssid:id==='home0'?'HomeHub-1A':'Bastion-'+HOME[id].n.replace(/\W/g,''),pw:o.wifi||(o.wifi=one(WL)+rq(10,99)+one(WL)),pos:{reg:'city',x:p.dx,z:p.dz,y:3}},admin:id==='home0'?'admin:admin':'admin:'+(o.adm||(o.adm=CR.H('md5',id+K.name+R()).slice(0,8)))});const w=NET.who[NET.lans['hq-'+id].pub];if(w){w.you=1;if(id==='safe'){w.keeps=false;w.you=0}}}}
function rents(){let due=0;for(const id in K.homes){const h=K.homes[id];if(h.own||!h.rent)continue;const e=pay(h.rent,'10000002','Rent, '+HOME[id].n);if(e){h.late=(h.late||0)+1;due+=h.rent;K.debt=(K.debt||0)+h.rent}else h.late=0}
 if(due){const n=Math.max(...Object.values(K.homes).map(h=>h.late||0));text('Keystone Lettings',n>1?`That is ${n} weeks. We need ${gbp(K.debt)} by Sunday night or the locks change.`:`Your rent did not go through. You owe ${gbp(K.debt)}. Pay it on the way past, the office is on the High Street.`);if(n>2)at(CT.t+2160,'evict',{})}}
ON.evict=()=>{for(const id in K.homes)if((K.homes[id].late||0)>2&&!K.homes[id].own){K.homes[id].out=1;text('Keystone Lettings',`We have changed the lock at ${HOME[id].n}. Your things are inside and nobody will touch them. Pay the ${gbp(K.debt||0)} and you get the new key.`)}};
const payDebt=how=>{const n=K.debt||0;if(!n)return'';const e=till(n,'10000002','Arrears',how);if(e)return e;K.debt=0;for(const id in K.homes){K.homes[id].late=0;delete K.homes[id].out}drop('evict');return''};
function getHome(id,own){K.homes[id]={...(K.homes[id]||{}),since:CT.t,...(own?{own:1,rent:0}:{rent:HOME[id].rent})};homeNet(id);stat('homes');text(own?'Keystone Lettings':'Keystone Lettings',own?`Congratulations. ${HOME[id].ad} is yours. The key is with you now, there is nothing to sign that you have not signed.`:`${HOME[id].ad}. First week is paid, after that it comes out every Friday at six.`)}
/* ---------- businesses ---------- */
const BIZ={caps:{n:'Caps Lock',day:240,buy:38000,pl:'caps'},garage:{n:'Hob\'s Garage',day:520,buy:85000,pl:'garage'},rows:{n:'The Foundry Road houses',day:1600,buy:310000,pl:null},lobster:{n:'The Lucky Lobster',day:9000,buy:1500000,pl:'lobster'}};
function income(d){for(const id in K.biz){const b=BIZ[id],s=K.biz[id];let n=b.day*(.75+R()*.5)*(d%7>4?1.25:1);if(s.trouble){n*=.35;if(R()<.4)s.trouble=0}else if(R()<.06){s.trouble=1;text(b.n,{caps:'Someone has put something on machine 3 and now they all say hello in Latin. Takings are down until it is cleaned up.',garage:'The big lift is stuck. With a car on it. It is a nice car.',rows:'Three boilers this morning. All three.',lobster:'A gentleman won eleven times in a row and then left through a window. You may want to look at the slot machines.'}[id])}n=Math.round(n);const e=earn(n,'99999999','OK '+b.n+' takings',0);if(!e)s.total=(s.total||0)+n}if(Object.keys(K.biz).length)note('Yesterday\'s takings are in the bank','var(--mint)')}
/* ---------- things ---------- */
const ALL={...S1.GOODS,...S1.DARK};
const VSPEC={bike:'bicycle',scoot:'escoot',moped:'moped',pip:'pip',van:'packhorse',marlin:'meridian',gt:'gt'};
const inv=(k,n)=>{if(n!==undefined){K.inv[k]=Math.max(0,(K.inv[k]||0)+n);if(!K.inv[k])delete K.inv[k]}return K.inv[k]||0};
/* something you ordered or bought is in your hands: what it does */
function gain(sku,o){o=o||{};const[k,rent]=sku.split(':'),g=ALL[k];if(!g)return'';const f=g.f||{};
 if(f.hw)return addDev(k,g,o);if(f.gpu)inv(k,1);else if(f.wifi||f.bt){inv(k,1);K.radio=K.radio||{};if(f.wifi)K.radio.wifi=Math.max(K.radio.wifi||1,f.wifi);if(f.bt)K.radio.bt=Math.max(K.radio.bt||1,f.bt);radios()}
 else if(f.veh)return addVeh(f.veh,o.where);else if(f.home){getHome(f.home,!rent);return''}else if(f.biz){K.biz[f.biz]={since:CT.t};text(BIZ[f.biz].n,'It is yours now. The takings go into your account every morning at six.');return''}
 else if(f.blank)inv('blank5'===k?'blank':k,f.blank);else if(f.usb)inv('usb',f.usb);else if(f.tool)inv(f.tool,1);else if(f.phone)inv('pebble',1);else if(f.list){inv('list',1)}else inv(k,1);return''}
const niceN=k=>({blank:'Blank badges',usb:'USB sticks',picks:'Pick set',hood:'Plain clothes',vest:'Work vest and clipboard',jammer:'Jammer',relay:'Key relay',tamarin:'Tamarin badge tool',list:'List of names',cards:'Copied badges'})[k]||(ALL[k]&&ALL[k].n)||k;
/* ---------- your computers ---------- */
const HWN={slate7:{n:'Slate 7, second-hand',hw:{cpu:4,ghz:2.1,ram:4096,disk:128000,gpu:.15}},pebble0:{n:'Your phone',hw:{cpu:4,ghz:1.8,ram:3072,disk:64000,gpu:.05}}};
const devOf=id=>K.dev.find(d=>d.id===id),hwOf=d=>{const b=(HWN[d.k]||ALL[d.k].f).hw;const g=(d.gpu||[]).reduce((a,k)=>a+ALL[k].f.gpu,0);return{...b,gpu:r2((b.gpu||0)+g),wifi:d.at==='bag'||d.k==='forge16'||d.k==='slate14'?Math.max(1,(K.radio||{}).wifi||1):1,bt:Math.max(1,(K.radio||{}).bt||1),mon:((K.radio||{}).wifi||1)>1||b.mon?1:0}};
function radios(){for(const d of K.dev){const h=NET.live.get(d.id);if(h)Object.assign(h.hw,hwOf(d))}}
const slots=d=>({anvil:2,rack1:1,forge16:1})[d.k]||0;
const fit=(d,k)=>{if((d.gpu||[]).length>=slots(d))return'There is no room in it.';if(!inv(k))return'You do not have one.';inv(k,-1);d.gpu=(d.gpu||[]).concat([k]);radios();return''};
function addDev(k,g,o){const id='pc'+(K.nd=(K.nd||1)+1),port=k.startsWith('slate')||k.startsWith('forge');const home=o.home||K.home;const d={id,k,n:(g.n.split(' ')[0]+'-'+one(WL)).toLowerCase(),at:port?'bag':home};K.dev.push(d);plug(d);text('Volt','Your '+g.n+' is ready to set up. '+(port?'It is in your bag.':'It is at '+HOME[home].n+', plugged in.')+' First thing it asks for is a name and a password.',{});d.raw=1;return''}
/* where you are, in city coordinates, whatever room you're standing in */
const here=()=>typeof PLAY!=='undefined'&&PLAY.at?PLAY.at():{reg:'city',x:WD.x,z:WD.z,y:WD.y};
const posOf=d=>d.at==='bag'?here():{reg:'city',x:TOWN.P[d.at].dx,z:TOWN.P[d.at].dz,y:3};
function mkHost(d){const isPh=d.k==='pebble0',u=K.user;return()=>{const h=HOST.linux({id:d.id,name:d.n,own:'you',kind:isPh?'phone':d.at==='bag'?'laptop':d.k==='rack1'?'server':'desktop',ver:isPh?'Moth OS 5':'Lamplight 26.04 LTS',ssh:d.at==='bag'?false:undefined,users:d.raw?[]:[[u,d.pw||K.pw,{groups:['sudo'],gecos:K.name}]],hw:hwOf(d),setup(h){if(d.raw)return;const O={u:1000,g:1000};for(const x of['Desktop','Documents','Downloads','Pictures','.config','.config/mail'])h.put('/home/'+u+'/'+x,null,O);h.put('/home/'+u+'/.config/mail/account',JSON.stringify({addr:K.mail,name:K.name}),{...O,m:0o600});if(d.id==='me')h.put('/home/'+u+'/Documents/start-here.txt',`Things that are true about this laptop:\n\n- it is second-hand and the fan has opinions\n- the Guides (moth, bottom left) explain everything from the start\n- the terminal is not going to hurt you\n- anything you do from the home Wi-Fi has your address on it\n- whoever had it before you left a photograph in Pictures\n`,O),h.put('/home/'+u+'/Pictures/gerald-birthday.jpg',SH.jpg({Make:'Pebble','Camera Model Name':'Pebble 3','Create Date':'2024:11:02 11:02:16','GPS Position':'51.49785, -0.12410',Artist:'D. Penn','Image Description':'Gerald is 9. The secret word is what he has from the bakery, all small letters'},{steg:SH.steg('rye with seeds','for-gerald.txt',S1.OLDPIC)}),O)}});
 h.model=(HWN[d.k]||{}).n||(ALL[d.k]&&ALL[d.k].n)||'';if(d.at==='bag'){h.batt=d.batt===undefined?84:d.batt;h.cell=K.sim.ip}Object.defineProperty(h,'pos',{get:()=>posOf(d),set(){},configurable:true});if(d.luks)h.luks=d.luks;return h}}
/* put a computer where it lives: on the cable at a property, or in your bag with whatever signal there is */
function plug(d){const def={id:d.id,host:d.n,gen:mkHost(d)};if(d.at!=='bag'){homeNet(d.at);const L=NET.lans['hq-'+d.at];let o=20;while(L.hosts[o]&&L.hosts[o]!==d.id)o++;def.lan=L.id;def.oct=o}else def.ip=undefined;NET.live.delete(d.id);
 if(d.at==='bag'){NET.defs.set(d.id,{...def,lan:null});const h=def.gen();h.def=NET.defs.get(d.id);h.names=[];h.lan=null;h.pub=null;h.ip='10.64.'+parseInt(HOST.hx(h.id,2),16)+'.7';NET.live.set(d.id,h);h.load(NET.saved[d.id]);h.boot();h.dirty=h.chg.size?1:0}else NET.add(def);return NET.H(d.id)}
function moveDev(d,to){if(NET.live.has(d.id)){NET.save();const h=NET.live.get(d.id);if(h.lan&&h.ap)NET.leave(h);else if(h.lan&&NET.lans[h.lan])for(const o in NET.lans[h.lan].hosts)if(NET.lans[h.lan].hosts[o]===d.id)delete NET.lans[h.lan].hosts[o]}d.at=to;plug(d)}
/* Wi-Fi you have joined before: joined again when you walk into range, lost when you walk out of it */
const known=()=>K.nets=K.nets||{};
function wifiTick(){const P=here();for(const d of K.dev){if(d.at!=='bag')continue;const h=NET.live.get(d.id);if(!h)continue;if(h.ap){const s=NET.sig(NET.dist(P,h.ap.pos),h.ap.pw0);if(s<-88||h.ap.off){NET.leave(h);h.nowifi=0}else continue}if(h.nowifi)continue;if(h.vpn&&!h.lan){}const L=NET.wifi(P);for(const{a,s}of L){if(s<-80)continue;const pw=known()[a.ssid];if(pw===undefined)continue;const v=h.vpn;try{NET.joinAp(h,a,pw);h.vpn=v&&v.ep?v:null;break}catch(e){delete known()[a.ssid]}}}}
{const j=NET.joinAp;NET.joinAp=(h,a,pw)=>{const r=j(h,a,pw);if(K&&h.own==='you'){known()[a.ssid]=pw||'';h.nowifi=0}return r}}
/* ---------- vehicles ---------- */
const LOT=[[333.5,-134.6,Math.PI/2],[340.5,-134.6,Math.PI/2],[347.5,-134.6,Math.PI/2],[354.5,-134.6,Math.PI/2]];
function addVeh(k,where){const s=VSPEC[k]||k,r=()=>R();const w=where||LOT[K.veh.length%LOT.length];const v={id:'v'+(K.nv=(K.nv||0)+1),k:s,x:w[0],z:w[1],yaw:w[2],paint:one(CARS.PAINTS.concat()),plate:CARS.plate(r),hp:100,fuel:.8,reg:1};K.veh.push(v);if(typeof PLAY!=='undefined'&&PLAY.spawnCar)PLAY.spawnCar(v);text('Wheelhouse',CARS.SPEC[s].bike||CARS.SPEC[s].kick?`Your ${CARS.SPEC[s].n.toLowerCase()} is outside, by the railings. ${CARS.SPEC[s].kick?'It is charged. It will fold if you are patient with it.':'The basket comes with it. The bell works, and people hate it.'}`:`Your ${CARS.SPEC[s].n} is outside, ${v.plate}. Keys are in it. Please do not tell us what you want it for.`);return''}
/* ---------- the shops: who has paid, and where it goes ---------- */
const SHOP={volt:{db:['volt','/srv/volt/shop.db'],acc:'10000001',n:'Volt',d:'volt.qtr',pl:'volt',t:70},keystone:{db:['keystone','/srv/keystone/shop.db'],acc:'10000002',n:'Keystone Lettings',d:'keystone.qtr',pl:'keystone',t:2},wheel:{db:['wheel','/srv/wheel/shop.db'],acc:'10000003',n:'Wheelhouse',d:'wheelhouse.qtr',pl:'wheel',t:4},hush:{db:['hush','/srv/hush/vpn.db'],acc:'10000011',n:'Hush VPN',d:'hush.qtr',t:2},hollow:{db:['hollow','/srv/hollow/vpn.db'],acc:'10000012',n:'Hollow',d:'hollow.qtr',t:2},tern:{db:['tern','/srv/tern/tern.db'],acc:'10000010',n:'Tern Hosting',d:'tern.qtr',t:2},lobplay:{db:['lobplay','/srv/lobplay/lob.db'],acc:'10000005',n:'The Lucky Lobster',d:'play.luckylobster.qtr',t:1},thimble:{db:['thimble','/srv/thimble/shop.db'],n:'thimble',d:S1.ON?S1.ON.thimble:'thimble7wzkq9pd.onion',t:120,q:1}};
/* the bank tells the shop it has been paid, and signs it with the key they share */
async function confirm(id,ref,amt){const s=SHOP[id];const body='ref='+encodeURIComponent(ref)+'&amount='+encodeURIComponent(amt)+'&sig='+CR.hex(CR.hmac('sha256',S1.PAYKEY,ref+':'+amt));const o={method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded','User-Agent':'HarbourMutual-Notify/2.1'},body,url:(s.q?'http://':'https://')+s.d+'/api/paid'};if(s.q)o.via=[{tor:1}];const r=await NET.http(NET.H('bank'),o);return r.status}
function orders(){for(const id in SHOP){const s=SHOP[id];if(id==='lobplay')continue;const L=q(s.db,'SELECT * FROM orders WHERE paid = 1 AND sent = 0');if(!L)continue;for(const o of L){if(secs()-o.at<s.t*60)continue;q(s.db,'UPDATE orders SET sent = 1 WHERE ref = ?',o.ref);let it=[];try{it=JSON.parse(o.items)}catch(e){}ship(id,o,it);
   /* did the money ever arrive? The shop finds out when it does its books */
   if(!(K.paid||{})[o.ref])at(CT.t+rq(500,1800),'unpaid',{shop:id,ref:o.ref,n:o.total,ship:o.ship})}}}
ON.unpaid=e=>{const s=SHOP[e.shop];if(s.q)return heat('thimble',1,'thimble knows somebody has been shopping without paying. They have not called anyone. They just know.');if(typeof COP!=='undefined')COP.crime('fraud',{host:s.db[0],val:e.n,victim:s.n,title:`${s.n} sent out order ${e.ref} and was never paid`,ship:e.ship})};
function ship(id,o,it){const s=SHOP[id];
 if(id==='hush'||id==='hollow'){const code=id.toUpperCase().slice(0,2)+'-'+CR.H('md5',o.ref+R()).slice(0,12);q(s.db,'INSERT INTO tickets(code, pub) VALUES (?, NULL)',code);mail({from:`${s.n} <hello@${s.d}>`,subj:'Your ticket',body:`Thank you.\n\nYour ticket code is ${code}. It works once.\n\nMake a key on your own computer (wg genkey), send us the public half with the ticket at https://${s.d}/, and we will give you a config file for wg-quick. Never send anybody the private half. That includes us.\n${id==='hush'?'\nYour privacy matters to us.':'\nWe do not know your name and would like to keep it that way.'}`});return}
 if(id==='tern'){for(const k of it)newVps(k,o);return}
 if(id==='keystone'||id==='wheel'){for(const k of it)gain(k);if(typeof COP!=='undefined'&&0)COP.x();return}
 const list=it.map(k=>niceN(k.split(':')[0])).join(', ');const P={id:'p'+(K.np=(K.np||0)+1),items:it,from:s.n,t:CT.t,ref:o.ref};
 if(o.ship==='drop'){P.at='locker';P.no=rq(11,94);P.code=String(rq(1000,9999));K.parcels.push(P);text('unknown',`locker ${P.no}. ${P.code}. station. two days.`)}
 else if(o.ship==='locker'){P.at='locker';P.no=rq(11,94);P.code=String(rq(1000,9999));K.parcels.push(P);mail({from:`Northgate Logistics <parcels@northgate.qtr>`,subj:'Your parcel is in a locker',body:`From: ${s.n}\nWhere: Central Station, locker ${P.no}\nCode: ${P.code}\n\nIt will wait three days.`})}
 else if(o.ship==='shop'){P.at='shop';P.pl=s.pl;K.parcels.push(P);text(s.n,`Order ${o.ref} is behind the counter: ${list}.`)}
 else{P.at='home';P.home=K.home;K.parcels.push(P);text('Northgate Logistics',`Delivered to ${HOME[K.home].n}: ${list}. We left it by the door.`)}}
const collect=P=>{K.parcels.splice(K.parcels.indexOf(P),1);const n=P.items.map(k=>niceN(k.split(':')[0]));for(const k of P.items)gain(k);stat('parcels');return n};
/* ---------- a server of your own ---------- */
const VPS={vps_egg:{n:'Egg',rent:6,hw:{cpu:1,ghz:2.4,ram:1024,disk:20000}},vps_chick:{n:'Chick',rent:18,hw:{cpu:4,ghz:2.8,ram:8192,disk:80000}},vps_tern:{n:'Tern',rent:55,hw:{cpu:12,ghz:3.2,ram:32768,disk:400000}}};
function newVps(k,o){const n=(String(o.name||'box').toLowerCase().replace(/[^a-z0-9-]/g,'')||'box').slice(0,18);const pw=one(WL)+'-'+one(WL)+'-'+rq(100,999);const v={id:'vps'+(K.nx=(K.nx||0)+1),k,n,pw,due:CT.t+10080};K.vps.push(v);mkVps(v);const h=NET.H(v.id);mail({from:'Tern Hosting <servers@tern.qtr>',subj:`${n} is running`,body:`Your ${VPS[k].n} is up.\n\nAddress: ${h.pub}\nName: ${n}.ternbox.qtr\nUser: root\nPassword: ${pw}\n\n    ssh root@${h.pub}\n\nChange that password now. People start guessing at new servers within the hour, and we are not joking: read /var/log/auth.log tomorrow.\n\n${gbp(VPS[k].rent)} a week, from your bank account, until you tell us to stop.`})}
function mkVps(v){NET.add({id:v.id,host:v.n,names:[v.n+'.ternbox.qtr'],org:'Tern Hosting',pos:{reg:'city',x:361,z:-300,y:3},gen:()=>{const h=HOST.linux({id:v.id,name:v.n,own:'you',kind:'server',ver:'Ubuntu 24.04.1 LTS',rootpw:v.pw,sshd:'Port 22\nPermitRootLogin yes\nPasswordAuthentication yes\nPubkeyAuthentication yes\n',hw:VPS[v.k].hw,users:[]});h.vps=v.id;return h}});const h=NET.H(v.id);NET.who[h.pub]={k:'vps',n:'Tern Hosting, rented by '+K.name,keeps:true,you:1}}
/* strangers try every new server's front door. If the password never changed, one of them gets in */
HOURLY.push((hh,d)=>{for(const v of K.vps){let h;try{h=NET.H(v.id)}catch(e){continue}if(!h||h.down||!h.ports[22])continue;const pwOn=/^\s*PasswordAuthentication\s+yes/im.test(String((h.raw('/etc/ssh/sshd_config')||{}).c||''));for(let i=0;i<3;i++){const ip=NET.pubip('bot'+rq(0,60));if(h.fw&&h.fw.on&&!NET.allowed(h,22,ip))continue;for(const u of['root','admin','test'].slice(0,rq(1,3)))h.log('auth.log',pwOn?`sshd[${rq(20000,29999)}]: Failed password for ${u==='root'?'':'invalid user '}${u} from ${ip} port ${rq(40000,60000)} ssh2`:`sshd[${rq(20000,29999)}]: Connection closed by authenticating user ${u} ${ip} port ${rq(40000,60000)} [preauth]`);if(pwOn&&h.login('root',v.pw)&&R()<.12&&!v.owned){v.owned=1;h.log('auth.log',`sshd[${rq(20000,29999)}]: Accepted password for root from ${ip} port ${rq(40000,60000)} ssh2`);h.put('/etc/cron.d/.sys','*/5 * * * * root /tmp/.x/kdevd >/dev/null 2>&1\n');h.touchd('/etc/cron.d/.sys');h.put('/tmp/.x/kdevd','#!/bin/bash\n# somebody else\'s miner. you left the door open\nwhile true; do :; done\n',{m:0o755});h.touchd('/tmp/.x/kdevd');mail({from:'Tern Hosting <abuse@tern.qtr>',subj:`${v.n} is using all of its processor`,body:`It has been doing so since ${CT.hm()} and it is sending traffic to places we do not like. If that is not you, somebody else has the password. The one we sent you, by the way, still works.\n\nLook in /var/log/auth.log for "Accepted", then in /etc/cron.d, then in /tmp.`})}}}});
DAILY.push(d=>{for(const v of K.vps.slice())if(CT.t>=v.due){const e=pay(VPS[v.k].rent,'10000010','Server '+v.n);if(e){v.miss=(v.miss||0)+1;if(v.miss>2){K.vps.splice(K.vps.indexOf(v),1);NET.drop(v.id);NET.defs.delete(v.id);mail({from:'Tern Hosting <servers@tern.qtr>',subj:`${v.n} is gone`,body:'We asked three times. The disk has been wiped.'})}else v.due+=1440}else{v.miss=0;v.due+=10080}}});
/* a VPN's exits are only as quiet as its records */
function vpnkeys(){}
/* ---------- money coming out of games and apps ---------- */
const CO=[{db:['pouch','/srv/pouch/pouch.db'],who:'handle',acc:'10000004',n:'Pouch'},{db:['lobplay','/srv/lobplay/lob.db'],who:'player',acc:'10000005',n:'Lucky Lobster'}];
function cashouts(){for(const c of CO){const L=q(c.db,'SELECT * FROM cashouts WHERE done = 0');if(!L)continue;for(const o of L){const a=String(o.account).replace(/\D/g,'');q(c.db,'UPDATE cashouts SET done = 1 WHERE id = ?',o.id);const e=move(c.acc,a,o.amount,(c.n==='Pouch'?'OK Pouch ':'OK Lobster ')+o[c.who]);if(e)continue;if(a===K.acc){stat('made',o.amount);note(`${gbp(o.amount)} from ${c.n}`,'var(--mint)');tick2()}
  if(c.n==='Pouch'&&a===K.acc){const p=FOLK.all.find(p=>p.h===o.handle);if(p)at(CT.t+rq(300,1400),'missed',{who:p.id,n:o.amount})}
  if(c.n!=='Pouch'&&a===K.acc){K.lob=(K.lob||0)+o.amount;if(K.lob>2500&&!K.f.lobster){K.f.lobster=1;at(CT.t+rq(200,700),'lobangry',{})}}}}}
ON.lobangry=()=>{heat('lenny',1);text('The Lucky Lobster','You are a very lucky person. Mr Fisk would like to shake your hand. Mr Fisk would like to shake it for quite a long time.')};
/* ---------- the start ---------- */
const NAME=n=>String(n||'').replace(/[<>&"{}\\]/g,'').trim().slice(0,24);
function fresh(o){const name=NAME(o.name)||'Sam',user=(o.user||name).toLowerCase().replace(/[^a-z0-9_-]/g,'').replace(/^[^a-z]+/,'').slice(0,14)||'sam',pw=o.pw||'moth';return{v:1,name,user,pw,host:(o.host||'moth').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,16)||'moth',mail:user+'@postbox.qtr',bpw:o.bpw||pw,acc:'204'+rq(10000,99999),t:9*60+4,hp:100,cal:80,home:'home0',homes:{home0:{rent:95}},biz:{},dev:[{id:'me',k:'slate7',n:'',at:'bag'},{id:'ph',k:'pebble0',n:'phone',at:'bag'}],veh:[],vps:[],crumbs:[],parcels:[],inv:{},coin:{},wal:null,msgs:[],q:[],st:{},f:{},done:{},read:{},rep:0,said:{},heat:{},sim:{ip:NET.pubip('sim'+name+R())},nets:{},rec:0,wx:R()*1e6|0,log:[]}}
/* build the internet, then you on top of it. saved is what computers changed last time */
function build(){K=S.city;K.seen=K.seen||{};CT.t=K.t;HOST.setNow(now);SQL.setNow(now);NET.speed=typeof PLAY!=='undefined'&&PLAY.fast?0:1;SITES.build(K.net||undefined);
 for(const id in S1.WALL){const a=S1.waddr(S1.WALL[id][0]);if(K.coin[a]===undefined)K.coin[a]=S1.WALL[id][1]}
 if(!acct(K.acc)){q(CORE,'INSERT INTO accounts(num, name, mail, pass, balance) VALUES (?, ?, ?, ?, ?)',K.acc,K.name,K.mail,CR.H('sha256',K.acc+K.bpw),0);q(CORE,'INSERT INTO opening(num, balance) VALUES (?, ?)',K.acc,0);K.rec=q(CORE,'SELECT MAX(id) AS n FROM tx')[0].n||0;move('99999999',K.acc,186.4,'OK Opening balance')}
 WEB.MB[K.mail]=K.box||{box:[]};WEB.MB[K.mail].pw=K.pw;K.box=WEB.MB[K.mail];for(const d of['postbox.qtr'])if(!NET.dns(d,'MX').length)NET.dset(d,'MX','mail.'+d);
 NET.who[K.sim.ip]={k:'cell',n:K.sim.burn?'a burner phone':'Quarter Mobile, contract of '+K.name,keeps:!K.sim.burn,you:K.sim.burn?0:1,burn:K.sim.burn};
 if(!K.dev[0].n)K.dev[0].n=K.host;for(const id in K.homes)homeNet(id);if(K.homes.home0&&!K.nets['HomeHub-1A'])K.nets['HomeHub-1A']=K.homes.home0.wifi;
 for(const d of K.dev)plug(d);for(const v of K.vps)mkVps(v);for(const c of K.crumbs)mkCrumb(c);lastH=K.lh===undefined?null:K.lh;ordT=0;wifiTick();return K}
/* a biscuit-sized computer left behind in somebody's network, with its own phone line home */
function mkCrumb(c){NET.add({id:c.id,host:c.id,names:[c.id+'.dyn.qtr'],org:'(unregistered)',pos:{reg:'city',x:c.x,z:c.z,y:2},gen:()=>HOST.linux({id:c.id,name:c.id,own:'you',kind:'crumb',ver:'CrumbOS 12',users:[[K.user,K.pw,{groups:['sudo'],gecos:K.name}]],hw:{cpu:1,ghz:1,ram:512,disk:16000,wifi:1,bt:1,mon:1},setup(h){h.nics=[c.lan];h.put('/etc/motd',`crumb zero. on ${c.lan} since ${c.on}.\n`)}})});const h=NET.H(c.id);NET.who[h.pub]={k:'crumb',n:'a pay-as-you-go data SIM',keeps:false}}
const plant=(lan,x,z)=>{if(!inv('crumb'))return null;inv('crumb',-1);const c={id:'crumb'+(K.nc=(K.nc||0)+1),lan,x,z,on:CT.wd()+' '+CT.hm(),t:CT.t};K.crumbs.push(c);mkCrumb(c);stat('crumbs');return c};
/* what goes in the save */
function pack(){if(!K)return;K.t=CT.t;K.lh=lastH===null?undefined:lastH;K.box=WEB.MB[K.mail]||K.box;for(const d of K.dev){const h=NET.live.get(d.id);if(h&&h.batt!==undefined)d.batt=h.batt}K.net=NET.save();return K}
return{fresh,build,pack,clock,ON,HOURLY,DAILY,at,due,drop,q,up,acct,bal,move,pay,earn,cash,has,till,price,coin,send,wallet,seed12,WL,mail,text,note,stat,heat,gbp,qrk,when,secs,now,inv,gain,niceN,ALL,HOME,BIZ,SHOP,VPS,confirm,orders,ship,collect,devOf,hwOf,slots,fit,plug,moveDev,radios,wifiTick,known,homeNet,getHome,payDebt,rents,reconcile,plant,addVeh,here,CORE,EX,rq,one,r2,NAME,
 get K(){return K},set K(v){K=v}}})();
