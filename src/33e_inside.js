/* ============ ROOMS ============
   What's behind the city's doors. Each place is a set of rooms built the first time you walk in (33f to 33j), lit once
   like everywhere else in the game, and kept. This file is what happens inside them: who is about, what you can put
   your hands on, what changes when the place is shut and you are in it anyway, who watches, and what the police do when
   they saw you go in.
   INN.def(id, {w, d, h, build(I), door, keep, folk, things, night, cams, guards, gates, staff, back, areas}) */
const INN=(()=>{
const D={},P=TOWN.P,E=ECO,R=Math.random,k=()=>S.city,one=a=>a[Math.floor(R()*a.length)];
let cur=null,def=null,nt=null,LIVE=[],GS=[],OPEN={},pol=null,shutT=0,backT=0,cam=[],spot=null,dimK=1,held=0;
const side=id=>!!D[id]&&!!G.ok&&!D[id].bad&&(!!D[id].reg||trial(id)),has=id=>!!D[id]&&!D[id].side&&side(id),rg=id=>D[id].reg||'i_'+id;
function set(id,o){D[id]=Object.assign({id,things:[],folk:[],gates:[],staff:[],cams:[],guards:[],night:{}},o)}
/* ---------- built the first time ---------- */
/* a place that will not build is a place with a counter and no rooms, not a game that stops */
function trial(id){try{ready(id);return true}catch(e){return false}}
function ready(id){const d=D[id],r=rg(id);if(!G.regions[r]&&d.build){const t0=performance.now(),R0=BR,ao=G.ao;G.ao=undefined;try{RM.begin(d,r);d.build(RM,d);RM.end(d,r);finishRegion(r);vfxLate(r)}catch(e){console.error('room '+id,e);delete G.regions[r];d.bad=1;throw e}finally{BR=R0;G.ao=ao;G.lmK=1}d.ms=Math.round(performance.now()-t0)}
 if(!d.gs){d.gs=1;d.gates.forEach((g,i)=>{g.id=g.id||'g'+i;GATES.push({reg:r,kind:g.kind||'card',x0:g.x0,z0:g.z0,x1:g.x1,z1:g.z1,y:g.y||0,open:()=>cur!==id||!!OPEN[g.id]||!!(g.free&&g.free()),label:g.l||'Staff only',inn:id,g})})}return r}
/* ---------- in and out ---------- */
function enter(id,pos,o){if(cur)leave();const d=D[id],r=ready(id);cur=id;def=d;OPEN={};held=0;pol=null;backT=0;shutT=0;const b=STREET.bg;nt=b&&b.p&&b.p.id===id?{b,cam:0,t:0}:null;
 const s=pos&&pos.length>3&&!blockedAt(r,pos[1],pos[2],pos[4]||0,.3)?[pos[1],pos[2],pos[3],pos[4]||0]:(nt&&d.nsp)||d.sp||[d.door.x,d.door.z-1.5,0,0];teleport(r,s[0],s[1],s[2]||0,s[3]||0);WD.area=null;
 if(COP.w>0&&COP.lost<.45)pol={t:0,n:0};people();gearS='';if(d.home)gear();if(nt)dark();G.meterCut=true;return r}
function leave(){if(!cur)return;for(const n of WD.npcs)if(n.out)n.out=0;for(const n of LIVE)gone(n);LIVE=[];for(let i=AG.length-1;i>=0;i--)if(AG[i].inn){const a=AG[i];if(a.bub)a.bub.remove();if(a.pool){G.scene.remove(a.pool)}const j=WD.npcs.indexOf(a.npc);if(j>=0)WD.npcs.splice(j,1);gone(a.npc);AG.splice(i,1)}
 for(const c of cam)if(c.m)G.scene.remove(c.m);cam=[];light();for(const g of GR)G.scene.remove(g);GR=[];gearS='';if(SNK.cv)SNK.cv.style.display='none';SNK.cam=0;cur=null;def=null;nt=null;pol=null}
function gone(n){if(n.obj){G.scene.remove(n.obj);n.obj=null}if(n.mark){G.scene.remove(n.mark);n.mark=null}let i=WD.npcs.indexOf(n);if(i>=0)WD.npcs.splice(i,1);i=WCH.indexOf(n);if(i>=0)WCH.splice(i,1)}
const exit=id=>{const d=D[id];return d?{reg:rg(id),x:d.door.x,z:d.door.z,y:d.door.y||0}:null};
/* ---------- who's in ---------- */
const who0=()=>{if(def.who)return def.who();const x=PLACES.X[cur];if(!x)return null;try{return x().who}catch(e){return null}},who=()=>{const w=who0();return typeof LOVE!=='undefined'?LOVE.stand(w):w};
function stand(w,x,z,yaw,y){if(!w)return null;const r=rg(cur),fk=r+x+','+z;let o;if(CH[w]){o={id:w,reg:r,x,z,y:y||0,when:()=>!!cur&&!nt,inn:1,fk,fw:yaw||0};WCH.push(o)}else{const f=FOLK.by[w],cop=w==='sol';o={id:'k'+w,v:cop?5:f?f.s:def.look||0,role:cop?'cop':null,reg:r,x,z,y:y||0,hx:x,hz:z,ar:r,tx:x,tz:z,wait:9,still:true,inn:1,fk,fw:yaw||0};WD.npcs.push(o)}LIVE.push(o);return o}
const BUSY=h=>h<6?.12:h<9?.45:h<11?.6:h<14?1:h<17?.7:h<20?.85:h<23?.7:.3;
function people(){const d=def,r=rg(cur);const used=[];if(!nt){const LV=typeof LOVE!=='undefined',sb=w=>LV?LOVE.stand(w):w,here=LV?LOVE.inside(cur):[],on=new Set();if(d.keep){const w=who();on.add(w);const o=stand(w,d.keep[0],d.keep[1],d.keep[2],d.keep[3]);if(o)o.keep=1}for(const s of d.also||[]){const w0=typeof s[0]==='function'?s[0]():s[0],w=sb(w0);if(!w||on.has(w)&&w0!==w)continue;on.add(w);const o=stand(w,s[1],s[2],s[3],s[4]);if(o&&s[5])o.keep=1}
  // anybody else who works here, or has come home
  for(const w of here){if(on.has(w))continue;const q=(d.folk||[]).find(q=>!used.includes(q))||d.guest||(d.sp?[d.sp[0]+1.3,d.sp[1]-1.6,null,d.sp[3]||0]:null);if(!q)break;used.push(q);on.add(w);stand(w,q[0],q[1],q[2]===undefined||q[2]===null?0:q[2],q[3])}
  const f=d.folk.filter(q=>!used.includes(q)),n=Math.round(f.length*(d.busy?d.busy(CT.h):BUSY(CT.h))),sd=CT.day*7+Math.floor(CT.h);const o=f.map((q,i)=>[hsh(i*3.7,sd),q,i]).sort((a,b)=>a[0]-b[0]).slice(0,n),seen=new Set([who&&d.keep?who():0,...(d.also||[]).map(s=>typeof s[0]==='function'?s[0]():s[0])].map(w=>w&&FOLK.by[w]?FOLK.by[w].s:-1)),look=i=>{let v=(Math.floor(hsh(sd*1.7,3)*36)+i*7)%36;while(seen.has(v))v=(v+1)%36;seen.add(v);return v};
  for(const[h,q,i]of o){const p={id:'v'+i,v:look(i),role:null,reg:r,x:q[0],z:q[1],y:q[3]||0,hx:q[0],hz:q[1],ar:r,tx:q[0],tz:q[1],wait:R()*4,still:q[2]!==undefined&&q[2]!==null,inn:1,cust:1};if(p.still){p.fk=r+p.x+','+p.z;p.fw=q[2]}WD.npcs.push(p);LIVE.push(p)}}
 /* rooms the story uses too: its extras make way for whoever is really here tonight */
 for(const n of WD.npcs)if(!n.inn&&!n.ag&&n.reg===r)n.out=LIVE.some(o=>Math.hypot(o.x-n.x,o.z-n.z)<1&&Math.abs((o.y||0)-(n.y||0))<1.5)?1:0;
 for(const g of d.guards){if(g.night&&!nt||g.day&&nt||g.when&&!g.when(nt))continue;guard(g)}
 for(const c of d.cams)camera(c)}
/* the computers you keep here, on the desk or in the rack, with their lights on */
let gearS='',GR=[];
function gear(){const T=G.T,d=def,L=d&&!nt&&(d.slots||d.racks)?k().dev.filter(v=>v.at===cur):[],s=cur+':'+L.map(v=>v.id).join();if(s===gearS&&(GR.length||!L.length))return;gearS=s;for(const g of GR)G.scene.remove(g);GR=[];if(!L.length)return;const M=gear.m=gear.m||{k:new T.MeshStandardMaterial({color:0x24272e,roughness:.4,metalness:.4}),s:new T.MeshStandardMaterial({color:0xc4c9d2,roughness:.35,metalness:.5}),o:new T.MeshStandardMaterial({color:0xd97b3a,roughness:.4}),g:new T.MeshBasicMaterial({color:new T.Color(.5,2.2,1)}),b:new T.MeshBasicMaterial({color:new T.Color(.5,1.2,2.4)}),v:new T.MeshBasicMaterial({map:soloTex('dash')}),c:new T.MeshBasicMaterial({map:soloTex('code')})};
 const bx=(g,w,h,dd,x,y,z,m,rx)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,dd),m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;g.add(q);return q},pn=(g,w,h,x,y,z,m,rx)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;g.add(q)};let a=0,b=0;
 for(const v of L){const kd=(E.ALL[v.k]||{}).k,g=new T.Group();if(kd==='server'&&d.racks){const p=d.racks[Math.floor(b/9)%d.racks.length],n=b%9;b++;g.position.set(p[0],(p[1]||0)+.22+n*.17,p[2]);g.rotation.y=p[3];bx(g,.5,.13,.6,0,0,0,M.k);for(let i=0;i<6;i++)bx(g,.05,.08,.01,-.17+i*.066,0,.304,M.s);bx(g,.014,.014,.012,.21,.03,.304,M.g);bx(g,.014,.014,.012,.21,-.02,.304,n%2?M.b:M.g)}
  else{const S1=d.slots||d.racks,p=S1[a%S1.length];a++;g.position.set(p[0],p[1],p[2]);g.rotation.y=p[3];if(kd==='desk'){bx(g,.22,.46,.46,-.42,.23,-.06,M.k);bx(g,.02,.3,.01,-.36,.24,.176,M.b);bx(g,.62,.38,.03,.1,.36,-.12,M.k);pn(g,.58,.34,.1,.36,-.103,M.v);bx(g,.05,.18,.05,.1,.1,-.14,M.k);bx(g,.24,.015,.18,.1,.008,-.12,M.k);bx(g,.42,.02,.14,.1,.01,.16,M.s)}else{const m=/forge/.test(v.k)?M.o:M.s;bx(g,.36,.018,.25,0,.01,.06,m);bx(g,.3,.004,.12,0,.021,.04,M.k);bx(g,.36,.24,.012,0,.13,-.1,m,-.24);pn(g,.33,.2,0,.133,-.091,M.c,-.24)}}
  g.traverse(o=>{o.castShadow=false});G.scene.add(g);GR.push(g)}}
/* somebody whose job is to notice. path in metres, role 'cop' for an officer */
const LN={cop:{see:['Can I help you?'],hear:['Hello?','Is that you, Pike?','Who is that?'],lose:['Must be the boiler.','I need to go home.','Nobody. Right.'],spot:['You! Stay there!','Stop! Constabulary!','That is not a badge!']},
 night:{see:['Hello?'],hear:['Is somebody there?','Is it about the crossword?','That was not the pipes.'],lose:['Old buildings.','It is always the pipes.','Four letters. Sea fog.'],spot:['Hey! Hey, you!','I am ringing somebody!','Oh no. An actual one.']}};
function guard(g){const a=agent({reg:rg(cur),x:g.path[0][0],z:g.path[0][1],y:g.y||0,path:g.path,v:g.who?FOLK.by[g.who].s:g.v===undefined?7:g.v,role:g.role||'cop',nm:g.who?FOLK.by[g.who].first:undefined,ar:rg(cur),walk:g.walk||1.1,run:g.run||4.6,range:g.range||12,fov:g.fov||.95,L:LN[g.role&&g.role!=='cop'?'night':'cop'],cares:()=>hot()||!!g.cares,caught:x=>caught(x)});a.inn=1;a.r0=a.range;if(g.who)a.npc.ex=1;if(g.role&&g.role!=='cop')a.torch=1;if(nt||g.torch)a.pool=pool(.5,.42,.26,1.5);return a}
/* a soft patch of light on the floor */
function pool(r,g,b,s){const T=G.T;if(!G.poolT0){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'#fff');q.addColorStop(.55,'#8a8a8a');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,128,128);G.poolT0=new T.CanvasTexture(c)}
 const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:G.poolT0,color:new T.Color(r,g,b),transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));m.rotation.x=-Math.PI/2;m.scale.setScalar(s||1.4);m.userData.noAO=1;m.renderOrder=3;G.scene.add(m);return m}
/* ---------- cameras: a red patch that goes to and fro on the floor. Switched off properly, there is no patch ---------- */
function camera(c){const o={...c,ph:R()*6,k:0,on:true};cam.push(o);return o}
const camLive=c=>{try{return!c.id||SITES.camOn(c.id)}catch(e){return true}};
function cams(dt,live){if(!cam.length)return;const H=hot(),jam=k().jamT>CT.t;for(const c of cam){c.on=camLive(c)&&!jam;const see=c.on&&H;if(!see){if(c.m)c.m.visible=false;c.k=Math.max(0,c.k-dt);continue}if(!c.m)c.m=pool(.75,.07,.1,c.r||1.5);if(live)c.ph+=dt*(c.v||.45);const t=(1-Math.cos(c.ph))/2,x=c.a[0]+(c.b[0]-c.a[0])*t,z=c.a[1]+(c.b[1]-c.a[1])*t;c.m.position.set(x,(c.fy||0)+.03,z);c.m.visible=true;
  if(live&&Math.hypot(WD.x-x,WD.z-z)<(c.r||1.5)*.72&&lineClear(WD.reg,c.x,c.y,c.z,WD.x,WD.y+1.3,WD.z)){c.k+=dt;c.m.material.color.setRGB(1.5,.12,.12);if(c.k>.9){c.k=-6;if(nt){nt.b.incam=1;COP.heat(2,'A camera has just had a very good look at you')}else{backT+=1;for(const a of AG)if(a.inn){a.st='go';a.memo=[WD.x,WD.z];a.way=null;a.t=0;a.aw=Math.max(a.aw,.4)}E.note('The camera saw you. Somebody is coming to look','var(--coral)')}}}else{c.k=c.k<0?Math.min(0,c.k+dt):Math.max(0,c.k-dt*.8);c.m.material.color.setRGB(.75,.07,.1)}}}
/* ---------- the parts of a place that aren't for you ---------- */
const inBack=()=>!!def&&def.staff.some(q=>WD.x>q[0]&&WD.x<q[2]&&WD.z>q[1]&&WD.z<q[3]&&(q[4]===undefined||Math.abs(WD.y-q[4])<2));
const hot=()=>!!cur&&!held&&(!!nt||COP.w>0||inBack());
const badge=()=>(k().badges||{})[def.badge]>0;
/* caught by somebody indoors */
function caught(a){const K=k(),p=P[cur]||{dx:WD.x,dz:WD.z,n:def.n};WD.keys={};if(COP.w>0||a.npc.role==='cop'){if(!COP.w){COP.crime('burglary',{val:600,where:{x:p.dx,z:p.dz,n:p.n},eyes:2,title:nt?`Somebody was found inside ${p.n}`:`Somebody who does not work there was in the back of ${p.n}`});COP.heat(cur==='police'?2:1,'You are somewhere you should not be')}
  a.aw=0;a.st='go';a.memo=[WD.x,WD.z];const v=a.run;a.run=0;a.walk=0;setTimeout(()=>{a.run=v;a.walk=1.3},4200);COP.bust('street');return}
 WD.active=false;for(const b of AG){b.aw=0;b.st='patrol';b.way=null}COP.crime('burglary',{val:nt?nt.b.val+200:300,where:{x:p.dx,z:p.dz,n:p.n},eyes:1,title:`Somebody was in ${p.n} who should not have been`});
 run([N(nt?'A hand lands on your shoulder, and then a torch lands on your face.':'"Sorry, who are you with?" You open your mouth, and it turns out you did not prepare for that.'),{w:a.nm||'The guard',np:1,t:one(nt?['"I am sixty-eight. Do not make me run."','"I have already rung them. I rang them when I heard the door."','"Put it down. Whatever it is, put it down."']:['"I have never seen you before, and I have been here since it was a fish shop."','"Out. Before I have to fill in the form. It is a long form."'])}],()=>{COP.heat(nt?2:1,nt?'The guard has rung it in':'They have rung somebody');slip()})}
/* out of the door, with whatever that makes you */
function slip(o){const id=cur;if(nt)done();PLAY.goOut(id,o)}
function done(){const b=nt.b;nt=null;PLACES.burgleEnd(b.p,b)}
/* ---------- in front of you ---------- */
const say=r=>{if(r===1||r===true)return;if(typeof r==='string'&&r)STREET.bark(null,r);PLAY.hub()};
const act=f=>async()=>{let r;try{r=await f()}catch(e){console.error('room',e)}say(r)};
function cands(){const L=[],d=def;if(!d)return L;const K=k(),Y=WD.y,put=(x,z,label,a,o)=>{if(label&&Math.abs(((o&&o.y)||0)-Y)<2.2)L.push({x,z,y:(o&&o.y)||0,h:(o&&o.h)||1.1,r:(o&&o.r)||2.1,label,act:a,col:(o&&o.col)||'#7df0b8',kind:o&&o.kind})};
 if(held)return L;
 put(d.door.x,d.door.z-.15,nt?'Get out':d.door.l||'Go outside',()=>slip(),{h:1.25,r:2.2,col:'#fbf7ff',y:d.door.y});
 if(d.back)put(d.back[0],d.back[1],d.back[2]||'Slip out of the back',()=>{if(d.back[3]&&!nt)d.back[3]();slip({back:1})},{h:1.25,r:2,col:'#fbf7ff',y:d.back[4]});
 // people
 for(const c of WCH)if(c.inn&&!c.love&&c.reg===WD.reg&&!nt)put(c.x,c.z,'Talk to '+CH[c.id].name,()=>c.talk?c.talk():typeof LOVE==='undefined'?PLACES.counter(cur):LOVE.face(c.id,c.keep||c.id===who()?{shop:()=>PLACES.counter(cur),shopT:P[cur]&&P[cur].k==='civic'||cur==='under'?'Ask about this place':'See what there is'}:{}),{r:2.5,kind:'talk',col:CH[c.id].col,y:c.y,h:1.45});if(typeof LOVE!=='undefined'&&!nt)LOVE.cands(L);
 for(const n of LIVE){if(!n.fw&&n.fw!==0||n.reg!==WD.reg||WCH.includes(n))continue;if(n.cust)put(n.x,n.z,'Listen to them talk',()=>{STREET.bark('Somebody',d.talk?d.talk():one(STREET.NEWS));PLAY.hub()},{r:1.7,kind:'talk',col:'#9a98a6',y:n.y,h:1.45});else{const f=FOLK.by[n.id.slice(1)];put(n.x,n.z,'Talk to '+((d.nm&&d.nm[n.id.slice(1)])||PLACES.name(n.id.slice(1))||'them'),()=>d.counter?d.counter():PLACES.counter(cur),{r:2.5,kind:'talk',col:'#ff9fc6',y:n.y,h:1.45})}}
 // things
 for(const t of d.things){if(nt?!t.n:t.no)continue;if(t.w&&!t.w(nt))continue;const l=typeof t.l==='function'?t.l():t.l;if(!l)continue;put(t.x,t.z,l,t.o?()=>PLACES.only(cur,t.o,t.e):act(()=>t.f(nt)),t)}
 // doors that need a card
 for(const g of d.gates){if(OPEN[g.id]||g.free&&g.free()||g.hid&&g.hid())continue;const X0=Math.min(g.x0,g.x1),X1=Math.max(g.x0,g.x1),Z0=Math.min(g.z0,g.z1),Z1=Math.max(g.z0,g.z1);put(Math.max(X0,Math.min(X1,WD.x)),Math.max(Z0,Math.min(Z1,WD.z)),g.l||'Staff only',()=>gateAsk(g),{h:1.3,r:1.9,col:'#ff5d73',y:g.y})}
 // what's left lying about for you, in the dark
 if(nt){for(const r of PLACES.nightRows(nt.b.p,nt.b)){if(!r||r.off)continue;const q=at(r.key);if(q)put(q[0],q[1],r.go||r.t,act(r.f),{y:q[2]||0,h:q[3]||1.05,r:2,col:'#ffd166'})}}
 for(const c of K.parcels)if(c.at==='home'&&c.home===cur&&!nt)put(d.door.x+.9,d.door.z-.7,'Open the parcel from '+c.from,()=>{const n=E.collect(c);E.note(n.join(', '),'var(--mint)');sfx('paper');PLAY.hub()},{h:.4});
 return L}
const at=key=>{const N=def.night,q=N[key]||key&&N[key.split(':')[0]];if(!q)return def.keep?[def.keep[0],def.keep[1]]:[def.door.x,def.door.z-3];return typeof q[0]==='object'?q[(+key.replace(/\D/g,'')||0)%q.length]:q};
/* a locked door between you and the interesting half of the building */
function gateAsk(g){const K=k(),nm=P[cur].n,open=t=>{OPEN[g.id]=1;sfx('door');if(t)E.note(t,'var(--mint)');backT=0;E.stat('staffdoors')};
 return STREET.quick({t:g.l||'Staff only',s:g.s||'A grey box by the handle, with a small red light.',o:[
  def.badge?['Use the copied badge',()=>{if(!badge())return;open('Beep. Green light')},'You work here now',badge()?'':'You have not got a badge that says so']:null,
  g.code?['Type the code',()=>STREET.keypad({t:'Four numbers',s:g.hint||'The 2 and the 7 are shinier than the rest.',code:g.code(),secs:40,tries:4},ok=>{if(ok)open('It opens')}),'If you know it']:null,
  ['Pick the lock',()=>{STREET.game({game:'pins',n:g.n||2,hard:g.hard,title:g.l||'A staff door'},(ok,m)=>{STREET.sh=null;if(ok<m){E.note('It does not want to','var(--coral)');for(const a of AG)if(a.inn&&!a.off){a.st='go';a.memo=[WD.x,WD.z];a.way=null;a.t=0}return}E.stat('locks');open('It opens');return 1});return true},'It is not quiet work',E.inv('picks')?'':'You need picks'],
  !nt&&K.vestOn!==undefined&&E.inv('vest')?['Carry something and look sorry',()=>{if(!K.vestOn){K.vestOn=1}if(R()<.72){open('Somebody holds it open for you. "Heavy, is it?"')}else{K.vestOn=0;STREET.bark('Somebody','Who are you with?');E.note('You take the vest off and look at a poster','var(--coral)')}},'The vest does most of the talking']:null,
  !nt?['Wait for somebody to come through',()=>{const ok=R()<(COP.w?0:cur==='police'?.35:.5);PLAY.pass(ok?6:14,{},()=>{PLAY.hub();if(ok)open('You catch it with your foot');else STREET.bark('Somebody','Are you all right there? You have been reading that sign for a while.')});return true},'Hands full of nothing, eyes on your phone']:null]})}
/* ---------- the dark ---------- */
const TORCH={on:true};
function dark(){dimK=0;const T=G.T;if(!spot){spot=new T.SpotLight(0xfff0d8,0,26,.42,.6,1.15);spot.castShadow=false;G.scene.add(spot);G.scene.add(spot.target)}spot.visible=true;TORCH.on=true;PLAY.say('torch',WD.touch?'It is dark, and you are not supposed to be here. Keep out of other people\'s light.':'T for the torch, C to crouch. Keep out of other people\'s light.')}
function light(){if(spot){spot.visible=false;spot.intensity=0}if(!dimK){dimK=1;for(const key in G.mats){const m=G.mats[key];if(m.userData.dk){m.userData.dk=0;if(m.lightMap)m.lightMapIntensity=LOOK.bake;else if(m.isMeshBasicMaterial)m.color.setScalar(1)}}if(G.glassDiff)G.glassDiff.value=1}}
addEventListener('keydown',e=>{if(!nt||!worldLive()||e.repeat)return;if(e.key.toLowerCase()==='t'){TORCH.on=!TORCH.on;sfx('tap')}});
/* after the ordinary atmosphere is worked out: lamps off, screens on standby, a little street through the glass */
function atmo(){if(!nt||WD.reg!==rg(cur))return;const R0=G.regions[WD.reg];if(R0&&R0.obj)for(const o of R0.obj.children){const m=o.material;if(!m||!o.userData.mk||m.userData.dk)continue;m.userData.dk=1;if(m.lightMap)m.lightMapIntensity=LOOK.bake*.03;else if(m.isMeshBasicMaterial)m.color.setScalar(o.userData.mk.startsWith('white')?.035:.42)}
 G.hemi.intensity*=.2;G.meterTgt=.13;G.scene.environmentIntensity=.06;if(G.glassDiff)G.glassDiff.value=.05;
 const c=G.cam,f=new G.T.Vector3();c.getWorldDirection(f);spot.position.copy(c.position);spot.position.y-=.18;spot.target.position.copy(c.position).addScaledVector(f,6);spot.intensity+=((TORCH.on?9:0)-spot.intensity)*.35}
/* ---------- every frame ---------- */
function tick(dt,live){if(!def)return;const K=k(),d=def;if(d.tick)d.tick(dt,live);if(d.home&&(gear.t=(gear.t||0)+dt)>.5){gear.t=0;gear()}
 if(spot&&spot.visible)spot.target.updateMatrixWorld();
 const nv=badge()?3.2:K.vestOn?5.5:K.hoodOn?13:11,back=inBack();for(const a of AG){if(!a.inn)continue;a.range=nt||COP.w?a.r0:nv;if(a.pool){a.pool.position.set(a.x+Math.sin(a.yaw)*2.6,a.y+.03,a.z+Math.cos(a.yaw)*2.6);a.pool.visible=!!nt||hot()}}
 cams(dt,live);if(nt)nt.t+=dt;
 // with the torch on they see you from further away
 if(nt&&TORCH.on)WD.noise=Math.max(WD.noise||0,2.5);
 sneakTick(dt);if(!live)return;
 // the police saw which door you went through
 if(COP.w>0){if(!pol)pol={t:0,n:0};if(!d.home||pol.n){pol.t+=dt;const w=Math.ceil(COP.w);if(pol.t>(pol.n?5.5:9-w)&&pol.n<1+Math.floor(w/2)&&(COP.lost<.5||pol.n)){pol.t=0;pol.n++;const a=guard({path:[[d.door.x,d.door.z-1.1]],role:'cop',v:[0,7,13][pol.n%3],range:16,run:4.9+w*.12});a.st='chase';a.memo=[WD.x,WD.z];a.t=0;a.aw=1;a.keep=1;sfx('door');agSay(a,one(['In here!','Stay where you are!','Constabulary!']));if(pol.n===1)E.note(d.back?'They have followed you in. There is a back way':'They have followed you in','var(--coral)')}}
  if(AG.some(a=>a.inn&&a.st==='chase'))COP.spot()}else if(pol){pol=null}
 if(WD.reg!==rg(cur))return;
 // closing time
 if(!nt&&!K.homes[cur]&&P[cur]&&P[cur].open&&!CT.open(P[cur])&&!back){if(!shutT){shutT=1;STREET.bark(PLACES.name(who())||'Somebody',one(['We are shutting. Not in a nasty way. But we are.','That is us done for today. Mind the step.','Lights go off in one minute, and I am not joking about the lights.']))}else if((shutT+=dt)>26){shutT=0;PLAY.goOut(cur)}}else shutT=0}
/* into a room without walking through the door, and kept there: the interview room, a cell, a hospital bed. sp is where
   you are, L who is in there with you ([who, x, z, facing]), low how far below standing your eyes are */
function put(id,sp,L,low){if(!has(id))return false;STREET.bg=null;if(cur)leave();PLAY.inn=id;enter(id);teleport(rg(id),sp[0],sp[1],sp[2]||0,sp[3]||0);WD.pit=sp[4]||0;held=low||.01;for(const q of L||[])stand(...q);WD.area=null;WD.active=false;S.inWorld=1;G.meterCut=true;const a=areaAt(WD.reg,sp[0],sp[1],sp[3]||0);if(a)setBG(a);return true}
/* the same building, but now it is somebody else's part of it (the stair at home comes down into the bakery) */
function swap(id){const at=[id,WD.x,WD.z,WD.yaw,WD.y],pit=WD.pit,p0=pol,b=STREET.bg;STREET.bg=null;PLAY.inn=id;enter(id,at);STREET.bg=b;WD.pit=pit;pol=p0;WD.active=true;PLAY.hud&&PLAY.hud()}
/* somebody left with you, or it is a different hour: who is here again */
function refresh(){if(!cur||nt)return;for(const n of LIVE)gone(n);LIVE=[];people()}
/* the little map, indoors: the floor plan turning round you. Doors that want a card are coral, things you can use are
   mint, and anybody who is looking for you is a cone */
function mini(c){const x=c.x2||(c.x2=c.getContext('2d',{willReadFrequently:true})),W=c.width,H=c.height,u=W/132,r=WD.reg,sc=(def&&def.mz||4.6)*u,yaw=WD.yaw,cy=H*.55,y=WD.y,lv=q=>Math.abs((q||0)-y)<2.2;x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);x.fillStyle='#1b1038';x.fillRect(0,0,W,H);x.translate(W/2,cy);x.rotate(yaw);x.scale(sc,sc);x.translate(-WD.x,-WD.z);
 const near=(a,b,c1,d)=>c1>WD.x-22&&a<WD.x+22&&d>WD.z-22&&b<WD.z+22;for(const q of MAPR[r]||[]){if(!lv(q.y)||!near(q.x0,q.z0,q.x1,q.z1))continue;x.fillStyle=typeof pastel==='function'?mixc(q.c.length===7?q.c:'#4a3a80','#6a5aa8',.45):q.c;x.fillRect(q.x0-.05,q.z0-.05,q.x1-q.x0+.1,q.z1-q.z0+.1)}
 x.strokeStyle='#fbf7ff';x.lineWidth=.28;x.lineCap='round';x.beginPath();for(const w of G.walls[r]||[]){if(w[4]>y+1.2||w[5]<y+1.2||!near(Math.min(w[0],w[2]),Math.min(w[1],w[3]),Math.max(w[0],w[2]),Math.max(w[1],w[3])))continue;x.moveTo(w[0],w[1]);x.lineTo(w[2],w[3])}x.stroke();
 for(const g of GATES)if(g.inn===cur&&!g.open()&&lv(g.y)){x.strokeStyle='#ff5d73';x.lineWidth=.42;x.beginPath();x.moveTo(g.x0,g.z0);x.lineTo(g.x1,g.z1);x.stroke()}
 const D1=(px,pz,q,f)=>{x.fillStyle=f;x.beginPath();x.arc(px,pz,q/4.6,0,7);x.fill()};if(def){for(const t of def.things){if(nt?!t.n:t.no||t.w&&!t.w(nt))continue;if(lv(t.y))D1(t.x,t.z,1.5,'#7df0b8')}D1(def.door.x,def.door.z-.2,2.6,'#fbf7ff')}
 for(const n of LIVE)if(lv(n.y))D1(n.x,n.z,1.7,n.cust?'#b9a5ff88':'#ff9fc6');for(const q of cam)if(q.on&&q.m&&q.m.visible){x.fillStyle='#ff3a5a66';x.beginPath();x.arc(q.m.position.x,q.m.position.z,q.r||1.5,0,7);x.fill()}
 for(const a of AG)if(a.inn&&lv(a.y)){const h=hot();if(h){const t=Math.PI/2-a.yaw;x.fillStyle=a.st==='chase'?'#ff3a4a77':'#ffd16655';x.beginPath();x.moveTo(a.x,a.z);x.arc(a.x,a.z,Math.min(9,a.range*.6),t-a.fov*.8,t+a.fov*.8);x.closePath();x.fill()}D1(a.x,a.z,2.4,a.role==='cop'?'#7cc4ff':'#ffb03a')}
 x.restore();x.save();x.setTransform(1,0,0,1,0,0);x.translate(W/2,cy);x.scale(u*1.1,u*1.1);x.beginPath();x.moveTo(0,-8);x.lineTo(5.6,6.4);x.lineTo(0,3.2);x.lineTo(-5.6,6.4);x.closePath();x.fillStyle='#ff5d73';x.strokeStyle='#fbf7ff';x.lineWidth=2.6;x.lineJoin='round';x.stroke();x.fill();x.restore()}
return{def:set,D,mini,swap,refresh,get low(){return cur?held:0},has,side,enter,leave,exit,cands,tick,atmo,put,slip,ready,hot,inBack,stand,guard,rg,gone,act,opens:id=>{OPEN[id]=1},get night(){return nt},get id(){return cur},get d(){return def},get held(){return held},set held(v){held=v},TORCH}})();
