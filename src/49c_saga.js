/* ============ SAGAS: the frame every story hangs on ============
   A run is one life. It starts on Friday 26 June and time goes forward. Along the way there are sagas: stories with a
   place, a stretch of days, and only so many ways in. A saga ends in one of its own endings, and the ending decides
   whether the run goes on, what the world is like afterwards and who is in it with you. You can chain as many as there
   are. To see another ending you start again: from the beginning, or from the morning after the last saga you finished.

   Everybody you can be close to belongs to a saga. Until you've lived through it and met them there, the city only has
   strangers in it (knows, voice).

   Each saga keeps its own endings, postgame and achievements. SAGA.add describes one; docs/SAGAS.md says how to write
   another. What a run has been through is S.city.run; what a file has seen is META. */
const SAGA=(()=>{
const LIST=[],BY={},k=()=>S&&S.city,DAY=1440;
const add=o=>{LIST.push(o);BY[o.id]=o;return o};

/* ---------- dates ---------- */
/* minute 0 of a life is midnight, Monday 22 June */
const MONTH=['January','February','March','April','May','June','July','August','September','October','November','December'],WDAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const day=t=>new Date(Date.UTC(2026,5,22)+Math.floor(t/DAY)*864e5);
const date=(t,o)=>{const d=day(t),n=d.getUTCDate()+' '+MONTH[d.getUTCMonth()];return o==='short'?d.getUTCDate()+' '+MONTH[d.getUTCMonth()].slice(0,3):o==='plain'?n:WDAY[d.getUTCDay()]+' '+n};

/* ---------- this run ---------- */
/* {id, t0, chain:[{s, e, t, who, met, w}], w:{what the world is like}} */
function run(){const K=k();if(!K)return null;if(!K.run){K.run={id:K.lid||'L'+Date.now().toString(36),t0:(K.d0||0)*DAY,chain:[],w:{}};
  // a life from before sagas were written down: the week it remembers is its first
  if(K.past&&K.past.k&&K.past.k!=='lastlogin')K.run.chain.push({s:'con',e:K.past.k,t:K.con==='done'?WEEK.at(8,9):K.run.t0,who:K.past.p||null,at:K.past.at,met:[]})}return K.run}
const chain=()=>{const r=run();return r?r.chain:[]},last=()=>{const c=chain();return c[c.length-1]||null};
/* what an ending left behind, for anything that wants to ask: SAGA.world('tapes') */
const world=q=>{const r=run();return r?r.w[q]:undefined};
/* prices, pay and the police all move a little with what you did. Every saga you finish counts */
let mk=null,mv=null;
function mod(q){const r=run();if(!r||!r.chain.length)return 1;const id=r.id+r.chain.map(c=>c.e).join();if(mk!==id){mk=id;mv={};for(const c of r.chain){const e=BY[c.s]&&BY[c.s].ends[c.e],m=e&&e.mod;if(m)for(const x in m)mv[x]=(mv[x]||1)*m[x]}}return mv[q]||1}

/* ---------- who you've met ---------- */
/* properly: in a saga you've lived through. LOVE keeps them from then on */
function knows(g){const K=k();if(!K)return true;if(K.night)return true;const p=K.love&&K.love.p&&K.love.p[g];return!!(p&&(p.st>0||p.from>0))}
/* until then, somebody else signs their messages: a shop, a desk, a class. Nobody meets a person through a letter */
const VOICE={ellie:['Proof, downstairs','the baker'],nyx:['The Undercroft','the keyholder'],ada:['Evening classes','the tutor'],petra:['The garage','the mechanic'],saoirse:['The Ledger','the reporter'],sunny:['The Guildhall','the clerk'],kit:['Second Chance','the shopkeeper'],priya:['Tern Hosting','the night engineer'],yuki:['The Lucky Lobster','the dealer'],rin:['The packet switch','the repairer'],bea:['The Guild','the council engineer'],mira:['Central Station','the announcer'],tilly:['The museum','the curator'],linda:['Brindle & Co, IT','the help desk'],juno:['CapsLock','the streamer'],vesper:['The Halcyon','the night manager'],fern:['The Halcyon','the front desk'],pia:['The square','the busker'],wren:['The baths','the lifeguard'],noor:['A solicitor','the solicitor'],delphine:['Brightside','the consultant'],astrid:['The observatory','the astronomer']};
let vk='',vr=null;
function strangers(){const K=k();if(!K||K.night)return null;const L=ROM.filter(g=>!knows(g)),key=L.join();if(key!==vk){vk=key;vr=L.length?new RegExp('\\b('+L.map(g=>CH[g].name).join('|')+')\\b(?! (?:Sands|Marsh|Raman|\\d))','g'):null}return vr}
const BYN={};for(const g of ROM)BYN[CH[g].name]=g;
/* a line of text, with anybody you haven't met turned back into the place they work */
const tx=t=>{if(typeof t!=='string')return t;const r=strangers();if(!r)return t;r.lastIndex=0;return t.replace(r,(m,n,i)=>{const v=(VOICE[BYN[n]]||[,'somebody'])[1];return i===0||/(?:[.!?\n"~>]|":)\s*$/.test(t.slice(0,i))?v[0].toUpperCase()+v.slice(1):v})};
/* an evening with some people you know and some you don't: the ones you don't are only voices, and don't grow closer */
function strip(t){for(const g of ROM){if(knows(g))continue;const v=(VOICE[g]||[,'somebody'])[1],V=v[0].toUpperCase()+v.slice(1);t=t.replace(new RegExp('^(\\s*)'+g+'(?:\\.\\w+)?:','gm'),'$1"'+V+'":').replace(new RegExp('^\\s*\\[love '+g+' [^\\]]*\\][^\\n]*\\n?','gm'),'')}return tx(t)}
/* who a message is from */
const from=w=>{const n=String(w).replace(/[ <,].*$/,''),g=BYN[n];return g&&!knows(g)?w.includes('<')?(VOICE[g]||[n])[0]+w.slice(w.indexOf(' <')):(VOICE[g]||[n])[0]:w};

/* ---------- finishing one ---------- */
/* called when the run goes on from an ending: written into the life before the first morning */
function finish(id,e,o){const K=k(),r=run(),Z=BY[id],X=Z.ends[e]||{};o=o||{};r.chain=r.chain.filter(c=>c.s!==id);r.chain.push({s:id,e,t:Math.round(CT.t),who:o.who||null,at:o.at,met:o.met||[],via:o.via||null});
 Object.assign(r.w,typeof X.w==='function'?X.w(o):X.w||{});mk=null;vk='-';ach('s_chain');if(r.chain.length>1)ach('s_two')}
/* the morning after: the place a chain can be picked up from. One is kept, for the last saga you finished. Mornings
   from before it go: what's behind an ending is behind it */
const mkK=()=>slotKey('city')+'_saga';
const kept=()=>{try{const m=JSON.parse(LS.get(mkK())||'null'),s=PLAY.saved();return m&&s&&s.city&&s.city.run&&s.city.run.id===m.run?m:null}catch(e){return null}};
function keep(){const K=k(),c=last();if(!K||!c)return;PLAY.cut(CT.t-1);const put=()=>LS.set(mkK(),JSON.stringify({run:run().id,s:c.s,e:c.e,t:Math.round(CT.t),who:c.who,at:Date.now(),d:JSON.stringify(S)}));try{localStorage.removeItem(mkK());put()}catch(e){PLAY.cut(1e12);try{put()}catch(x){}}}
const forget=()=>{try{localStorage.removeItem(mkK())}catch(e){}};
/* what to call that place */
const keptName=m=>`The morning after ${BY[m.s]?BY[m.s].n:'the last one'}`;
/* go back there. From the title, the phone or the end of a run */
function again(){const m=kept();if(!m)return false;let s=null;try{s=JSON.parse(m.d)}catch(e){}if(!s)return false;delete s.over;LS.set(slotKey('city')+'_ck','[]');PLAY.write(s);ach('s_back');return s}
/* an ending that nothing comes after */
function stopRun(id,e){const s=PLAY.saved();if(!s||!s.city||s.city.con!=='on')return;s.over={saga:id,end:e};PLAY.write(s)}

/* ---------- ways in ---------- */
/* META.ways[saga][way]=how many times. o.quiet: not one to list before it's been found */
function entered(id,way){const W=META.ways=META.ways||{},o=W[id]=W[id]||{};o[way]=(o[way]||0)+1;saveMeta();const Z=BY[id];if(Object.keys(o).length>1)ach('s_door');if(Z&&Z.ways.every(w=>o[w.id]))ach(id+'_doors')}
const ways=id=>{const o=(META.ways||{})[id]||{};return BY[id].ways.map(w=>({...w,got:o[w.id]||0}))};
/* what's still to come in this run, and what you let go by */
const state=id=>{const Z=BY[id];return Z&&Z.state?Z.state():null};

return{LIST,BY,add,date,run,chain,last,world,mod,knows,tx,strip,from,finish,keep,kept,keptName,forget,again,stopRun,entered,ways,state,VOICE}})();

/* ============ The first: CTRL+ALT+CON ============ */
{const pastLines=(...L)=>L;
SAGA.add({id:'con',n:'CTRL+ALT+CON',at:'The Halcyon, Brannock',area:'home',from:7*1440,to:14*1440,dates:'29 June to 5 July',
 blurb:'Twenty years of hackers in one hotel, and one of them has your number. A week, seven keys, twenty-two people and a box.',
 art:'sixteen',cast:ROM,rooms:['map','ends','scenes','records','after'],order:ENDORDER,info:ENDINFO,
 state(){const c=WEEK.con();return c==='soon'?WEEK.now()?'open':'soon':c==='shut'?'missed':c},
 ways:[
  {id:'home',n:'Pack at home',d:'Wake up in your own flat on the Monday, and do it properly.'},
  {id:'train',n:'The 16:12',d:'From Central Station, Platform 4, on the Monday afternoon.'},
  {id:'walk',n:'On foot',d:'The front doors of the exhibition centre. It has been there the whole time.'},
  {id:'late',n:'Turn up late',d:'Registration opens again on Tuesday, Wednesday and Thursday. You will have missed things.'},
  {id:'last',n:'The last call',d:'Stay away until they are packing up the badge printer.',hid:1}],
 /* go: does the run carry on. say: what is different, for whoever's reading the card. w: the world afterwards. mod: numbers that move */
 ends:{
  source:{go:1,w:{tapes:'returned',moth:'open'},mod:{jar:1.15},say:pastLines('You know who the eighth keeper was, and they know you.','There is a Longear in your bag.','The other board pays 15% more.')},
  sender:{go:1,w:{tapes:'returned'},mod:{shop:.95},say:pastLines('Everybody you met thinks more of you.','Shops are 5% cheaper. Half the Quarter had an envelope from you.','£200 has come in the post.')},
  edit:{go:1,w:{tapes:'burnt',names:'out'},mod:{bounty:1.15},say:pastLines('Fairplay knows who you are, and pays you 15% more.','Four people in the Quarter would rather you had never been born.')},
  frontpage:{go:1,w:{tapes:'printed',names:'out'},say:pastLines('The Ledger pays you £60 a day to keep your ears open.','What got printed got printed. The rest is in a safe.')},
  testimony:{go:1,w:{tapes:'wiped'},mod:{heat:1.15},say:pastLines('The police believe you. They take 15% longer to come looking.','The box is empty. Nobody gets their secret back.')},
  burn:{go:1,w:{tapes:'burnt'},mod:{heat:1.1},say:pastLines('Nobody can prove anything about anybody. That includes you.','You are harder to frighten than you were, and the police take 10% longer to come looking.')},
  ghost:{go:1,w:{tapes:'returned'},say:pastLines('Mira took a room near yours. She has a key.','£120 was left over from the last of the envelopes.')},
  release:{go:1,w:{tapes:'out'},mod:{jar:1.2},say:pastLines('Nobody has a secret any more. Some people will not forgive you.','What secrets are left cost more. The other board pays 20% extra.')},
  proof:{go:1,w:{tapes:'lost'},mod:{shop:.97},say:pastLines('You live over the bakery properly now, and there is bread in the cupboard.','Your street looks after its own. Shops are 3% cheaper.')},
  buried:{go:1,w:{tapes:'wiped'},mod:{heat:.85},say:pastLines('Owen Pryce is the next chair, and the police like him. They come looking 15% sooner.','You know exactly how they did it.')},
  acquired:{go:1,w:{tapes:'sold'},mod:{gig:1.1},say:pastLines('£1,500 is what is left of two million.','Nobody from the con is quite your friend.','Companies like the look of you. Honest work pays 10% more.')},
  newmoth:{go:1,w:{tapes:'yours'},mod:{jar:1.25},say:pastLines('You start on the second page of the other board, and it pays 25% more.','Everybody you know is a little more careful round you.')},
  suspect:{go:1,w:{tapes:'lost'},mod:{heat:.75},say:pastLines('The front desk knows your face. The police come looking 25% sooner.','A stranger has lent you a coat, and a telephone nobody knows about.')},
  lacewing:{go:1,w:{tapes:'lost'},say:pastLines('Wren is home by ten every night, and a lifeguard again.','The tune does not go down at the end any more.')},
  lastlogin:{go:0,say:pastLines('Nobody came up after you, and nobody comes after this. The run ends here.')}}})}

/* ============ Achievements, by where they belong ============
   Four kinds: anywhere (the run itself, work, travel), a place, a person, a saga. A person's sit under the place they
   live. ACHV.of(k) says which: {g:'any'|'place'|'who'|'saga', at, who, s}. */
const ACHV=(()=>{
/* places, in the order they're listed. at() for each says whether you have been, and how thoroughly */
const vis=()=>{try{return RANK.st().vis||{}}catch(e){return{}}};
let CC=null;const cont=n=>{if(!CC){CC={};for(const c of ATLAS.COUNTRY)CC[c.n]=c.G.c}return CC[n]};
const inC=c=>Object.keys(vis()).filter(n=>cont(n)===c).length;
const PLACE=[['home','Brannock','The city, its suburbs, and the hills behind them'],['sea','The sea','Everything between the harbours'],...ATLAS_NAMES()];
function ATLAS_NAMES(){return[['hes','Hesper'],['nor','Norrhavn'],['qad','Qadir'],['umb','Umbara'],['ara','Aravanti'],['she','Shenlu'],['tal','Talasi'],['ost','Ostara'],['aur','Aurel'],['col','Columbe'],['cor','Corazal'],['alb','Albedo']]}
const st=q=>{const K=S&&S.city;return K&&K.st&&K.st[q]||0};
/* id: [name, line, when it's earned (null: something else gives it), hidden, where] */
const N={
 s_first:['The End, for Now','Finish a saga.',null],
 s_chain:['And Then What','Carry on with your life after an ending.',null],
 s_two:['Chain of Events','Finish two sagas in one run.',null,1],
 s_top:['From the Top','Start again after an ending.',null],
 s_back:['Where Were We','Go back to the morning after a saga.',null],
 s_door:['The Other Door','Find a second way into the same saga.',null],
 s_missed:['Meanwhile, Elsewhere','Let a saga happen without you.',null],
 w_train:['Mind the Gap','Take ten trains.',()=>st('trains')>9],
 w_fly:['Frequent','Take ten flights.',()=>st('flights')>9],
 w_five:['Five Stamps','Get stamps from five countries.',()=>Object.keys(vis()).length>4],
 w_forty:['The Long Way','Get stamps from forty countries.',()=>Object.keys(vis()).length>39],
 w_all:['Everywhere but the Moon','Set foot on every continent.',()=>ATLAS_NAMES().every(c=>inC(c[0]))],
 w_ferry:['Foot Passenger','Cross the water on somebody else\'s ship.',()=>st('sailed')>0,0,'sea'],
 w_gaze:['Nothing in Every Direction','Stand at the rail until you have seen all of it.',()=>st('gazed')>0,0,'sea'],
 w_ocean:['The Slow Way Round','Cross an ocean by water.',()=>st('oceans')>0,0,'sea'],
 w_boat:['Hole in the Water','Own a boat.',()=>st('boats')>0,0,'sea'],
 w_helm:['By Hand','Steer a hundred kilometres yourself.',()=>st('seakm')>99,0,'sea'],
 w_land:['Not on the Chart','Step ashore somewhere with no harbour.',()=>st('landfalls')>0,0,'sea'],
 w_event:['Something Out There','See something at sea that you cannot explain to anybody.',()=>st('seaevents')>0,0,'sea'],
 con_doors:['Every Way In','Get into CTRL+ALT+CON every way there is.',null,0,'con']};
/* a pair for each continent: getting there, and getting to know it */
const CT2={hes:['Old Stones','The Forty'],nor:['Bring a Coat','Roof of the World'],qad:['Everybody Marches Through','The Hinge'],umb:['South of the Sand','Crack in the World'],ara:['Second Helpings','Still Going Up'],she:['Noodles at Four','The Biggest Room'],tal:['One of Eleven Thousand','Island Time'],ost:['Upside Down','Shallow Water'],aur:['Out by Itself','Lighthouse Keeper'],col:['Eight Lanes','Enormous Skies'],cor:['By a Thread','Loud Football'],alb:['Everybody Has a Hut','Counting Penguins']};
for(const[c,n]of ATLAS_NAMES()){const need=()=>Math.min(5,Math.max(1,ATLAS.COUNTRY.filter(q=>q.G.c===c).length));N['p_'+c+'1']=[CT2[c][0],c==='hes'?'Get a stamp from another country in Hesper.':`Set foot in ${n}.`,()=>inC(c)>(c==='hes'?1:0),0,c];if(c!=='alb')N['p_'+c+'2']=[CT2[c][1],`Get stamps from five countries in ${n}.`,()=>inC(c)>=need()&&need()>1,0,c]}
/* two for each person, once the week is over: doing the thing they like best, and being together */
const WHO={ellie:['Proving','Upstairs, Downstairs'],nyx:['Lights Off','The Blind Stays Up'],ada:['Full Marks','Four Hundred and Eleven Metres'],priya:['Need to Know','Cleared for Access'],juno:['Off Camera','Going Live'],kit:['One Sock','Not for Resale'],rin:['After Eight','Do Not Be Weird'],bea:['Pencilled In','Inked'],mira:['Eleven Minutes','Let Us Be Interrupted'],saoirse:['Off the Record','Two Sources'],sunny:['Alphabetical','It Starts With Aqueduct'],tilly:['Handle With Care','Permanent Collection'],petra:['Full Service','Runs Perfectly'],astrid:['Clear Until Two','Binary Star'],yuki:['Player Two','Second Place, Left Blank'],vesper:['Gloves, Not Worn','Darling'],delphine:['In a Meeting','The Other Chair'],noor:['Nobody Is Being Billed','Binding Agreement'],fern:['Nothing to Water','Perennial'],wren:['Out of Your Depth','On Duty'],pia:['By Ear','It Goes Up at the End'],linda:['Off Site','Something on the Walls']};
for(const g of ROM)if(WHO[g]){const n=CH[g].name,he=g==='rin';N['g_'+g+'1']=[WHO[g][0],`Do the thing ${n} likes best, with ${he?'him':'her'}.`,()=>{const p=((S.city.love||{}).p||{})[g];return!!(p&&p.know&&p.know[LIVES[g].like[0]]>0)},0,g];N['g_'+g+'2']=[WHO[g][1],`Be together, you and ${n}, after everything.`,()=>{const p=((S.city.love||{}).p||{})[g];return!!(p&&p.st>=5)},0,g]}
for(const q in N)ACH[q]=[N[q][0],N[q][1],N[q][3]||0];
/* the ones that were here already */
const HOME='c_home c_letter c_county c_map c_mapall c_runs c_cup c_season c_fly c_birds c_fish'.split(' '),ANY='newgame money500 c_past c_gig c_bounty c_jar c_ten c_even c_try c_month c_small c_all c_close c_live b_gf b_soul b_eng b_wed b_ann b_ten b_mend b_two b_tale b_tales'.split(' ');
const of=q=>{if(q.startsWith('g_'))return{g:'who',who:q.slice(2,-1),at:'home'};if(q.startsWith('love_'))return{g:'who',who:q.slice(5),at:'home',s:'con'};const n=N[q];if(n&&n[4]==='con')return{g:'saga',s:'con'};if(n&&n[4])return{g:'place',at:n[4]};if(n||ANY.includes(q))return{g:'any'};if(HOME.includes(q))return{g:'place',at:'home'};return{g:'saga',s:'con'}};
/* looked at every few seconds while you're out in the world */
let T=6;const awards=dt=>{if((T-=dt)>0)return;T=5;const K=S&&S.city;if(!K||K.night||!S.inWorld)return;for(const q in N)if(N[q][2]&&!META.ach[q])try{if(N[q][2]())ach(q)}catch(e){}};CTY.TK.push(awards);awards.in=1;
/* ---------- the page ---------- */
const TABS=[['any','Anywhere'],['place','Places'],['who','People'],['saga','Sagas']];
let tab='saga';
const tile=q=>{const on=!!META.ach[q],[an,ad,hid]=achShow(q);return`<div class="atile ${on?'on':''}">${stk(hid?'what':achIcon(q))}<b>${esc(an)}</b><small>${esc(ad)}</small></div>`};
const pick=L=>L.filter(q=>ACHF==='all'||(ACHF==='got'?META.ach[q]:!META.ach[q]));
const cnt=L=>L.filter(q=>META.ach[q]).length;
/* one group: a heading, how many, the tiles */
const grp=(h,d,L,pic)=>{const s=pick(L);if(!L.length||!s.length&&ACHF!=='all')return'';return`<section class="agrp"><header>${pic||''}<div><h4>${esc(h)}</h4>${d?`<p>${esc(d)}</p>`:''}</div><b>${cnt(L)}<small>/${L.length}</small></b></header><div class="agrid">${s.map(tile).join('')}</div></section>`};
function groups(t,all){const L=all.filter(q=>of(q).g===t);
 if(t==='any')return grp('Your life','The run, your work, and how far you go',L);
 if(t==='place')return PLACE.map(([id,n,d])=>grp(n,d||'',L.filter(q=>of(q).at===id))).join('');
 if(t==='who'){const G=ROM.filter(metEver),un=ROM.length-G.length;return`<h3 class="agh">Brannock</h3>`+G.map(g=>grp(CH[g].name,'',L.filter(q=>of(q).who===g),`<span class="face" style="--c:${CH[g].col}">${head(lookOf(g),META.ach['love_'+g]?'h':'n')}</span>`)).join('')+(un&&ACHF!=='got'?`<p class="small agun">${un===1?'One person here is':un+' people here are'} still a stranger to you. You meet people by living through something with them.</p>`:'')}
 return SAGA.LIST.map(Z=>{const M=L.filter(q=>of(q).s===Z.id),E_=M.filter(q=>q.startsWith('end_')),M_=M.filter(q=>q.startsWith('solve_')),R_=M.filter(q=>!E_.includes(q)&&!M_.includes(q));return`<h3 class="agh">${esc(Z.n)}</h3>`+grp('During the week','',R_)+grp('Mysteries','',M_)+grp('Endings','',E_)}).join('')}
/* o.only: just one saga's, for its own postgame */
function block(o){o=o||{};const all=achVis(),mine=o.only?all.filter(q=>of(q).s===o.only):all,seg=`<div class="seg">${[['all','All'],['got','Got'],['no','Still to get']].map(t=>`<button class="${ACHF===t[0]?'on':''}" data-af="${t[0]}">${t[1]}</button>`).join('')}</div>`;
 if(o.only)return`<div class="pgachh"><div><h4>Achievements</h4><p class="small">${cnt(mine)} of ${mine.length} for ${esc(SAGA.BY[o.only].n)}</p></div>${seg}</div>${bar(mine.length?cnt(mine)/mine.length*100:0,'var(--butter)')}<div class="agrid">${pick(mine).map(tile).join('')}</div>`;
 return`<div class="pgachh"><nav class="atabs acat" aria-label="Kinds of achievement">${TABS.map(([id,n])=>{const L=all.filter(q=>of(q).g===id);return`<button class="${tab===id?'on':''}" data-at="${id}">${n} <small>${cnt(L)}/${L.length}</small></button>`}).join('')}</nav>${seg}</div>${bar(achPct(),'var(--butter)')}<div class="agrps">${groups(tab,all)||'<p class="small agun">Nothing here yet.</p>'}</div>`}
const wire=re=>{document.querySelectorAll('#pgx [data-at]').forEach(b=>b.onclick=()=>{tab=b.dataset.at;const p=document.querySelector('#pgx .pgpad');if(p)p.scrollTop=0;re()})};
return{N,PLACE,of,block,wire,groups,cnt,get tab(){return tab},set tab(v){tab=v}}})();
/* a person's achievements keep their name to themselves until you've met them */
{const old=achSpoil,show=achShow;achSpoil=q=>META.ach[q]?false:q.startsWith('g_')?!metEver(q.slice(2,-1)):old(q);achShow=q=>q.startsWith('g_')&&achSpoil(q)?['???','Someone you haven\'t met yet.',1]:show(q)}

/* ============ Your run: the page on your phone, and the card on the title ============ */
const RUNP=(()=>{
const E=ECO;
/* the links so far, and what's ahead. K: a life, which may be one that isn't being played */
function links(K,o){o=o||{};const r=K.run||{chain:K.past?[{s:'con',e:K.past.k,who:K.past.p,t:14*1440+540}]:[],t0:(K.d0||0)*1440},out=[];
 out.push(`<li class="rl start"><i>${stk('home')}</i><div><b>${K.lid||r.t0<14*1440?'A flat over a bakery':'Moved to Brannock'}</b><small>${SAGA.date(K.lid?4*1440:r.t0)}</small></div></li>`);
 for(const c of r.chain){const Z=SAGA.BY[c.s];if(!Z)continue;const I=Z.info[c.e]||['',''],X=Z.ends[c.e]||{};out.push(`<li class="rl done" style="--rc:${TIERC[I[2]]||'var(--butter)'}"><i>${c.who?facePin(c.who,'h'):stk('end')}</i><div><b>${esc(Z.n)}</b><span>${esc(I[0])}${c.who?`, and ${CH[c.who].name}`:''}</span><small>Ended ${SAGA.date(c.t)}</small>${o.long&&X.say?`<ul>${X.say.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}</div></li>`)}
 for(const Z of SAGA.LIST){if(r.chain.some(c=>c.s===Z.id))continue;const s=K.con==='soon'?'soon':K.con==='on'?'on':K.con==='shut'||K.con==='missed'?'missed':null;if(!s)continue;
  out.push(s==='missed'?`<li class="rl gone"><i>${stk('time')}</i><div><b>${esc(Z.n)}</b><span>It happened without you</span><small>${Z.dates}</small></div></li>`:s==='on'?`<li class="rl now"><i>${stk('star')}</i><div><b>${esc(Z.n)}</b><span>You are there now</span><small>${Z.dates}</small></div></li>`:`<li class="rl next"><i>${stk('star')}</i><div><b>${esc(Z.n)}</b><span>${esc(Z.at)}</span><small>${Z.dates}</small>${o.long?`<h4>Ways in</h4><ul class="rways">${SAGA.ways(Z.id).filter(w=>w.got||!w.hid).map(w=>`<li class="${w.got?'got':''}"><b>${esc(w.n)}</b><span>${esc(w.d)}</span></li>`).join('')}</ul>`:''}</div></li>`)}
 if(o.long&&!out.some(t=>/rl (next|now)/.test(t)))out.push(`<li class="rl free"><i>${stk('move')}</i><div><b>Nothing you have to be at</b><span>The rest of the world, in any order you like.</span></div></li>`);
 return`<ol class="rchain ${o.long?'long':''}">${out.join('')}</ol>`}
/* the ways back: the last saga you finished, or the start */
const backRows=()=>{const m=SAGA.kept();return(m?`<article class="jb">${stk('time')}<div><h3>${esc(SAGA.keptName(m))}</h3><p>${SAGA.date(m.t)}. Everything since then is undone.</p></div><div class="jbp"><button class="btn" data-do="runback:">Go back</button></div></article>`:'')+`<article class="jb">${stk('home')}<div><h3>The beginning</h3><p>A new run, from Friday 26 June. The only way to see a saga end differently.</p></div><div class="jbp"><button class="btn" data-do="runnew:">Start again</button></div></article>`};
const C=CPH,ent=Object.entries(C.N),i=ent.findIndex(e=>e[0]==='places')+1;for(const q in C.N)delete C.N[q];for(const[a,b]of[...ent.slice(0,i),['run','Your run'],...ent.slice(i)])C.N[a]=b;C.C.run='var(--butter)';C.IC.run='star';
C.A.run=()=>{const K=S.city,d=CT.life;SAGA.run();return`<div class="abody runp"><p class="lead">${SAGA.date(CT.t)}, day ${d} of this run.</p>${links(K,{long:1})}<h3 class="lah">Go back</h3><div class="jbl">${backRows()}</div></div>`};
/* two taps for anything that can't be taken back */
let sure=null;const twice=(id,t,f)=>{if(sure===id){sure=null;f();return}sure=id;E.note(t,'var(--coral)');setTimeout(()=>{if(sure===id)sure=null},4200)};
C.ACT.runback=()=>twice('b','Tap again. Everything since that morning will be gone.',()=>{const s=SAGA.again();if(!s)return;PLAY.leave();PLAY.jump(s)});
C.ACT.runnew=()=>twice('n','Tap again to leave this run and choose where to start',()=>{try{sessionStorage.setItem('opsecTop','1')}catch(e){}PLAY.save(1);PLAY.quit()});
/* the title's own "where to start", for whoever was playing last */
function fromTop(h){ach('s_top');setTimeout(()=>{try{TS.pressed=true;titleStage('menu')}catch(e){}titleStart(h||META.lastH||(META.name&&!/^File \d$/.test(META.name)?META.name:'n00b'))},80)}
/* the end of a run: an ending nothing comes after */
function over(o){let e=$('over');if(e)e.remove();$('title').classList.remove('on');const Z=SAGA.BY[o.saga],I=Z.info[o.end],X=Z.ends[o.end],m=SAGA.kept();e=document.createElement('div');e.id='over';e.className='rover';e.setAttribute('role','dialog');e.setAttribute('aria-label','The end of this run');e.style.setProperty('--ec',TIERC[I[2]]||'#ff5d73');
 e.innerHTML=`<div class="roin"><p class="endk">${esc(Z.n)}</p><h1>${esc(I[0])}</h1><p class="endd">${esc(I[1])}</p>${X.say.map(t=>`<p class="ros">${esc(t)}</p>`).join('')}<div class="row">${m?`<button class="btn pri" data-x="back">${esc(SAGA.keptName(m))}</button>`:''}<button class="btn ${m?'':'pri'}" data-x="new">Start again from the beginning</button><button class="btn" data-x="quit">Title screen</button></div></div>`;
 $('app').appendChild(e);e.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;e.remove();const x=b.dataset.x;if(x==='back'){const s=SAGA.again();if(s)return PLAY.resume(s)}S=null;show('title');titleScreen();if(x==='new')fromTop()}}
return{links,fromTop,over,backRows}})();
