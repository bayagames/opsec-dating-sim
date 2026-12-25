/* ============ ZERO LOGS ============
   What Hush keeps. The machine behind the VPN's website has everybody's ninety days on it, sorted by what they could be
   sold for. It is a computer like any other: files, a database, a key somebody left readable, and a second copy.
   The story that happens around it is in 36_zero.js. */
(()=>{const S1=SITES,{mkdb}=S1;
/* what each of them looked at when they thought nobody could see, and the word Hush filed it under */
const ROWS={
tom:[['typed a letter to somebody called Marta for an hour, and did not send it','04:50','grief'],['how long do small terriers live','05:20','pets'],['jobs for bakers, somewhere with a morning in it','14:10','work']],
ines:[['can my landlord put the rent up by a fifth','23:14','housing'],['how to tell your mum you are not going back to the course','00:40','family'],['learning to fall, climbing, video, slow','20:05','leisure']],
dev:[['web developer, one day, urgent, please','21:30','business'],['football grounds with a lift','22:02','health'],['how to talk to a boy of sixteen who only says fine','23:51','family']],
pru:[['what do ponies die of','06:12','pets'],['what is the old rectory worth if I had to sell it quickly','01:20','debt']],
sol:[['bedtime stories about rugby','19:22','family'],['sergeant\'s exam, second try, how many people get a third','22:48','work'],['are geese allowed to do that','13:05','other']],
ollie:[['is my sourdough starter dead','06:01','other'],['is my sourdough starter dead, photo','06:09','other'],['how do you know if you are any good at your job','02:33','work']],
bea2:[['how long does a houseboat take to sink','03:15','housing'],['can the council sack you for reading out the actual report','18:40','work']],
raf:[['one tortoise, is it lonely','21:11','pets'],['cities with trams, traffic engineer, vacancies','23:30','work']],
win:[['the obituaries, all of them, and then a message to the editor about a comma','07:00','age'],['how to stop a young man giving up a degree without him noticing','16:20','other']],
cal:[['what happens if you fail third year twice','04:02','work'],['how to tell if people like you or like you fixing their laptop','04:19','lonely']],
nadia:[['what to expect, hamster, two years and nine months','13:40','pets'],['day jobs','13:55','work']],
gil:[['boats, second-hand, fourteen metres, this week','08:30','debt'],['good sailing, no extradition','23:02','legal']],
hal:[['how to report your boss without your name on it','12:31','whistleblower'],['is it still a mistake if you told them three times','23:44','whistleblower']],
jo:[['bank tellers, how long have we got','18:01','work'],['can you love a dog too much','19:40','pets']],
lenny:[['how to say sorry to an ex-wife','05:10','family'],['how to say sorry to an ex-wife, different one','05:32','family']],
mei:[['gym lease, two months behind, what happens on the third','22:15','debt'],['what to do when everybody thinks you are the strong one','23:58','lonely']],
augie:[['gamblers\' meeting, Thursday, is there a side door','02:10','gambling'],['four hundred and eleven days, is there a card for that','03:00','gambling'],['other people who do the crossword at night','03:20','lonely']],
bri:[['was my best idea the kettle','23:20','work'],['noise that makes babies sleep, ten hours','03:47','family']],
hob:[['can you fail an eye test','20:12','health'],['hands shaking, mechanic, how long can you hide it','20:31','health']],
barn:[['learn to read, grown-ups, nobody has to know','22:05','private'],['what does form G4 say','22:20','private']],
quin:[['how do you run a pub if you have stopped drinking','03:30','health'],['quiz questions nobody can get, but nice ones','15:10','business']],
sav:[['is it a crime if you only signed it','01:05','legal'],['somebody to wash a car by hand and not tell anybody what it is','10:20','leisure']],
dot:[['how to keep a voice on an answering machine when the telephone company switches it off','20:15','grief'],['how to say no to a young man from the bank','10:40','age'],['do budgies understand','20:50','lonely']]};
/* the ones who are in the book with nothing on their page */
const NONE={mags:'Will not click on anything. Do not send her the leaflet again.',petal:'Asked us eleven questions, then did not buy.'};
const WHO=Object.keys(ROWS);
const BUY=[['The Lucky Lobster','10000005',2400,'people who have stopped gambling, with telephone numbers'],['Keystone Lettings','10000002',900,'tenants who have looked up their rights'],['Brindle & Co Insurance','10000006',1850,'policy holders who have looked up a symptom. staff who have looked up the word "report"'],['Harbour Mutua1 Customer Care','cash',600,'over seventy, lives alone, reads numbers out when asked']];
/* a page about you. Every line is something that really happened in this game */
function you(K){const L=[],st=K.st||{},q=(s,...v)=>{try{const r=SQL.run(NET.H('core').raw('/srv/web/core.db').c.db,s,v);return r.rows||[]}catch(e){return[]}};
 const hush=(NET.vpnlog||[]).filter(x=>x.name==='Hush VPN').length,holl=(NET.vpnlog||[]).filter(x=>x.name==='Hollow').length;
 L.push(`lives over a bakery${K.home!=='home0'?', or did, before the money':''}. has the window open at five for the smell`);
 const t=q('SELECT dest, amount, ref FROM tx WHERE frm = ? AND dest != ? ORDER BY id DESC LIMIT 1',K.acc,'99999999')[0];if(t)L.push(`last paid for something by card: £${(+t[1]).toFixed(2)}, "${t[2]||'no reference'}"`);
 if(hush)L.push(`switched us on ${hush===1?'once':hush+' times'}, to be invisible`);else if(holl)L.push('uses the other people. it is the only thing about them we have had to guess');else L.push('uses nothing at all. walks about with the door open');
 if(st.gigs)L.push(`writes code for strangers. ${st.gigs===1?'one job':st.gigs+' jobs'}. better at it than they think`);
 if(st.bins)L.push(`has looked in ${st.bins===1?'a bin':st.bins+' bins'}`);
 if(st.contracts)L.push(`${st.contracts===1?'one errand':st.contracts+' errands'} for the other board. was careful. was nearly careful enough`);
 if((K.veh||[]).length)L.push(`drives a ${(CARS.SPEC[K.veh[0].k]||{n:'something'}).n}, ${K.veh[0].plate}. parks it badly`);
 if(st.hosp)L.push('has been in St Brannock\'s, and told nobody');
 if(K.f&&K.f.harrow)L.push('gave The Ledger a boat');
 return L}
S1.ZERO={ROWS,WHO,BUY,you};
const day=(d,h)=>`2026-0${d>30?6:d>0?6:5}-${String(d>0?d:31+d).padStart(2,'0')} ${h}`;
function book(){const cu=[],se=[];let id=0,n=0;const C=typeof S!=='undefined'&&S&&S.city;
 for(const p of FOLK.all){if(p.id==='vic2')continue;id++;const r=ROWS[p.id];if(r&&r.length||NONE[p.id])cu.push([id,p.n,p.mail,'07700 900'+String(100+p.i*7).slice(-3),p.job,r?+(r.length*3.5+(p.id==='dot'?40:p.id==='augie'?55:0)).toFixed(2):0,NONE[p.id]||'']);
  (r||[]).forEach(([w,h,tag],i)=>{const lan=NET.lans['h-'+p.id]||{};se.push([++n,id,day((p.i*5+i*7)%24-3,h),lan.pub||NET.pubip('home'+p.id),NET.pubip('hushx'+(1+(p.i+i)%3)),w,tag])})}
 se.sort((a,b)=>a[2]<b[2]?-1:1).forEach((r,i)=>r[0]=1041+i);
 if(C){id++;const L=you(C);cu.push([id,C.name,C.mail,'','No fixed occupation',0,'Watch this one. V.']);L.forEach(w=>se.push([1041+se.length,id,'2026-06-26 09:00','','',w,'talent']))}
 return mkdb({customers:['id INTEGER PRIMARY KEY, name TEXT, mail TEXT, phone TEXT, job TEXT, worth REAL, note TEXT',cu],seen:['id INTEGER PRIMARY KEY, customer INT, at TEXT, home_ip TEXT, exit_ip TEXT, what TEXT, tag TEXT',se],buyers:['id INTEGER PRIMARY KEY, name TEXT, account TEXT, monthly REAL, gets TEXT',BUY.map((b,i)=>[i+1,...b])]})}
const KEY=()=>SH.newkey('hush-cold');
const PWC='kept-for-quality';S1.ZERO.PW=PWC;
S1.cold=()=>{NET.lan({id:'hushcage',cidr:'10.77.0',gw:null,name:'Hush Global Ltd, cage 9',kind:'office'});
 NET.add({id:'cold',lan:'hushcage',oct:9,host:'cold-1',org:'Hush Global Ltd',pos:{reg:'city',x:361,z:-312,y:2},gen:()=>HOST.linux({id:'cold',name:'cold-1',ver:'Debian 12',rootpw:null,users:[['cold',PWC,{gecos:'Service quality'}]],hw:{cpu:16,ghz:2.6,ram:65536,disk:8e6},setup(h){const O={u:1000,g:1000};h.mkdir&&0;for(const d of['/srv/cold','/srv/cold/out','/srv/keep','/home/cold/.ssh'])h.put(d,null,O);
  const b=book();h.put('/srv/cold/hush.db',{db:b},{...O,m:0o600});const b2=JSON.parse(JSON.stringify(b));b2.t.seen.r.unshift([1039,0,'2026-06-12 02:40','','','people my age who play chess. in person. not a club','private'],[1040,0,'2026-06-14 03:05','','','how to ask somebody at work what their first name is, after eleven years','private']);h.put('/srv/keep/hush.db',{db:b2},{...O,m:0o600});
  h.put('/home/cold/.ssh/authorized_keys',NET.pubOf(KEY())+' victor@longcopse\n',{...O,m:0o600});
  h.put('/srv/cold/README',`This is not a log. We do not keep logs. It says so on the website and it is important that it stays true.
This is "service quality".

  hush.db    customers, seen, buyers
  out/       what went to whom
  /srv/keep  the same again. At three every morning the two are compared,
             and if one has got smaller, the bigger one wins.
             (Learned that the hard way. Do not tidy up in here.)
             This also goes for me. I take my own two lines out of the
             first one every morning, and every night they come back.

Ninety days, then it falls off the end.

V.
`,O);
  h.put('/srv/cold/out/2026-06-lobster.txt','To: The Lucky Lobster\nRe: people who have stopped gambling, with telephone numbers\n\n  A. Bell, museum guard. 411 days. Works nights, alone, 200 m from your door.\n     Suggest: free chips, by text, about 2 a.m.\n\nThank you for your business.\n',O);
  h.put('/srv/cold/out/2026-06-brindle.txt','To: G. Thorne, personally\nRe: staff who have looked up the word "report"\n\n  H. Osei, payroll. Twice.\n  "how to report your boss without your name on it"\n\nI expect you know what it is about.\n',O);
  h.put('/srv/cold/out/2026-06-care.txt','To: Customer Care\nRe: over seventy, lives alone, reads numbers out when asked\n\n  D. Penn, Westbank. Widowed. Has a budgie. Very polite.\n  Ring after ten. She will be glad somebody did.\n',O);
  h.put('/home/cold/.bash_history','sqlite3 /srv/cold/hush.db ".tables"\nsqlite3 /srv/cold/hush.db "SELECT name, worth FROM customers ORDER BY worth DESC"\nnano /srv/cold/out/2026-06-care.txt\nexit\n',{...O,m:0o600});
  h.put('/etc/motd','cold-1. If you are not V., you are lost.\n')}})});
 NET.dset('cold-1','A','10.77.0.9')};
/* the shop window. Support staff have a login on it, and support staff read their mail */
S1.ZERO.front=h=>{h.nics=['hushcage'];h.put('/etc/hosts','127.0.0.1 localhost\n127.0.1.1 hush\n10.77.0.9 cold-1\n');h.put('/opt/cold/key',KEY(),{m:0o644});h.put('/opt/cold/push.sh','#!/bin/bash\n# last night\'s connections, over to the other machine.\n# started by hand every morning. V. does not trust timers.\nscp -q -i /opt/cold/key /var/log/wg/*.csv cold@cold-1:/srv/cold/in/\n',{m:0o755});
 const O={u:1001,g:1001};h.put('/home/support/README.txt','WELCOME TO THE SUPPORT TEAM!\n\n1. We cannot see what customers do, because we do not keep it.\n2. If they ask what the asterisk is for, it is a star.\n3. If they ask who is in charge, it is a team.\n4. /opt/cold is nothing to do with you.\n',O);
 h.put('/home/support/tickets.txt','#881  "Am I invisible now? My wife can still see me."\n      Closed: explained.\n#884  "Is this the bank? A young man told me to ring you and read you the number."  D. Penn\n      Closed: wrong department. Forwarded to V. as asked.\n#885  "Forwarded WHY"  C. Strand, support\n      Closed by V.\n',O)};
})();
