/* ============ THINGS TO DO ============
   Every place outside has something in it you can do, and most of them you do with your own hands: the world lends the
   activity its camera and controls (play), or a table, a counter or a page opens over it. An activity is
   ACTS.def('kind other', {label(p), when(p), do(p)}). Whatever you did is written down in K.act, teaches you something
   (RISE), and if you brought somebody they have opinions about it (LOVE). */
const ACTS=(()=>{
const A={},E=ECO,N=COUNTRY,R=Math.random,PI=Math.PI,one=a=>a[Math.floor(R()*a.length)],rq=(a,b)=>a+Math.floor(R()*(b-a+1)),cl=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const K=()=>{const s=S.city;if(!s)return{n:{},best:{},day:{},fish:{},birds:{},caches:{},moths:{},dug:{},got:{}};const k=s.act=s.act||{};for(const q of['n','best','day','fish','birds','caches','moths','dug','got','sky','cards','rec'])k[q]=k[q]||{};return k};
const def=(kinds,o)=>{for(const k of kinds.split(' '))A[k]=o};
const label=p=>{const a=A[p.a];if(!a||WG.on)return null;if(a.when&&!a.when(p))return a.shut?a.shut(p):null;return a.label?a.label(p):p.n||null};
const go=p=>{const a=A[p.a];if(!a)return;return a.do(p)};
const rise=(k,n)=>{if(typeof RISE!=='undefined')RISE.xp(k,n)},did=(k,q,x)=>typeof LOVE!=='undefined'?LOVE.did(k,q,x):null,mate=()=>typeof LOVE!=='undefined'?LOVE.mate():null,perk=k=>typeof RISE!=='undefined'&&RISE.has(k);
/* ---------- counting ---------- */
/* first time today is worth the most. k what, o {q how well 0..1, xp {skill: n}, best [key, value, lowIsGood]} */
function done(k,o){o=o||{};const a=K();a.n[k]=(a.n[k]||0)+1;const d=CT.day,n=a.day[k]&&a.day[k][0]===d?a.day[k][1]:0;a.day[k]=[d,n+1];E.stat('acts');const f=n===0?1:n<3?.6:.3,q=o.q===undefined?1:o.q;for(const s in o.xp||{})rise(s,Math.max(1,Math.round(o.xp[s]*f*(.35+.65*q))));let rec=0;if(o.best){const[b,v,low]=o.best,w=a.best[b];if(v!==null&&(w===undefined||(low?v<w:v>w))){a.best[b]=v;rec=w===undefined?1:2}}if(!o.mute)did(k,q,o);if(typeof RISE!=='undefined'&&RISE.did)RISE.did(k,q,o);return rec}
/* how it went: a card that comes, says it and goes. o {t title, b big, s line, g [things you got], rec} */
let cT=0;function card(o){let e=$('acard');if(e)e.remove();clearTimeout(cT);e=document.createElement('div');e.id='acard';e.setAttribute('aria-live','polite');e.innerHTML=`<h4>${esc(o.t)}</h4>${o.pic?`<div class="ap"></div>`:''}${o.b?`<b>${esc(o.b)}</b>`:''}${o.s?`<p>${esc(o.s)}</p>`:''}${(o.g||[]).filter(Boolean).length?`<ul>${o.g.filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${o.rec>1?'<i>Your best yet</i>':''}`;if(o.pic)e.querySelector('.ap').appendChild(o.pic);$('app').appendChild(e);sfx(o.bad?'lose':o.rec>1?'win':'good');cT=setTimeout(()=>{e.classList.add('go');setTimeout(()=>e.remove(),500)},o.ms||Math.max(3600,(o.s||'').length*48+2200))}
/* ---------- played in the world ---------- */
/* o: {title, help, see(cam,dt) sets the camera itself and gives back where it is, or nothing for your own eyes; tick, down, up, key,
   move, pad, start, end, stay: keep where you end up}. You are put back where you stood, unless told otherwise */
let cur=null;
function play(o){const at=[WD.x,WD.z,WD.y,WD.yaw,WD.pit];let fv=0;const g={title:o.title,help:o.help||'',keys:{},
  tick(dt){if(o.tick)o.tick.call(g,dt)},
  cam(c,dt){const p=o.see&&o.see.call(g,c,dt);if(!p){c.up.set(0,1,0);c.position.set(WD.x,WD.eye,WD.z);c.rotation.set(WD.pit,WD.yaw,g.rol||0,'YXZ')}if(g.fov){fv=fv||c.fov;fv+=(g.fov*(c.aspect<1?1.25:1)-fv)*(1-Math.exp(-dt*7));c.fov=fv;c.updateProjectionMatrix()}else fv=0;if(o.after)o.after.call(g,c,dt);return p||[WD.x,WD.eye,WD.z]},
  move(dx,dy){if(o.move&&o.move.call(g,dx,dy))return;if(o.fix)return;WD.yaw=wrap(WD.yaw-dx*.0022*(g.slow||1));WD.pit=cl(WD.pit-dy*.0022*(SETTINGS.invy?-1:1)*(g.slow||1),-1.35,1.35)},
  down(){o.down&&o.down.call(g)},up(){o.up&&o.up.call(g)},key(k,d){g.keys[k]=d?1:0;if(o.key)o.key.call(g,k,d);if(d&&(k==='q'&&!o.noq))quit()},
  hud(h){const e=document.createElement('div');e.className='actv '+(o.cls||'');e.innerHTML=`<div class="atop"><b></b><span></span></div><canvas class="agc" width="840" height="300"></canvas><div class="amsg" aria-live="polite"></div><div class="akeys"></div>`;h.appendChild(e);g.el=e;g.cv=e.querySelector('canvas');g.cx=g.cv.getContext('2d');keys(o.keys||[])},
  start(){if(o.start)o.start.call(g)},
  end(){cur=null;if(o.end)o.end.call(g);if(!g.stay){WD.x=at[0];WD.z=at[1];WD.y=at[2];WD.eye=WD.y+1.62;if(!g.look){WD.yaw=at[3];WD.pit=at[4]}}WD.vx=WD.vz=0;WD.active=true},quit:o.quit?function(){o.quit.call(g)}:null,over:o.over,foc:o.foc};
 cur=g;for(const k in o)if(!(k in g))g[k]=o[k];wgStart(g);return true}
const quit=()=>{const g=cur;if(!g)return;const q=g.quit;wgEnd(q?()=>{q.call(g);if(!STREET.open&&!$('ov').classList.contains('on')&&!$('vn').classList.contains('on'))PLAY.hub()}:null)};
/* finish(g, fn): end the activity, then fn; hands the street back unless fn opened something */
const finish=fn=>{if(!cur)return fn&&fn();cur.quit=null;wgEnd(()=>{let r;if(fn)r=fn();if(r!==true)PLAY.hub()})};
const top=(t,s)=>{if(!cur||!cur.el)return;const e=cur.el.querySelector('.atop');if(cur._t!==t){cur._t=t;e.firstChild.textContent=t||''}if(cur._s!==s){cur._s=s;e.lastChild.textContent=s||''}};
const msg=(t,ms,c)=>{const g=cur;if(!g||!g.el)return;const e=g.el.querySelector('.amsg');e.textContent=t;e.className='amsg on '+(c||'');clearTimeout(g.mT);if(ms!==0)g.mT=setTimeout(()=>e.classList.remove('on'),ms||1500)};
const keys=L=>{const g=cur;if(!g||!g.el)return;const h=L.map(([k,t])=>`<span><kbd>${esc(WD.touch&&k==='Mouse'?'Tap':k)}</kbd>${esc(t)}</span>`).join('');if(g._k!==h){g._k=h;g.el.querySelector('.akeys').innerHTML=h}};
/* ---------- things you can see ---------- */
const things={};const thing=(id,build,o)=>things[id]=things[id]||N.thing(build,o);
const hideAll=(...ids)=>{for(const i of ids)if(things[i])things[i].hide=1};
/* a line in the air: fishing line, the path of a ball, a kite string */
function thread(id,n,col,al){const T=G.T;if(things['~'+id])return things['~'+id];const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(n*3),3);p.usage=T.DynamicDrawUsage;g.setAttribute('position',p);const m=new T.LineBasicMaterial({color:new T.Color(col||'#ffffff'),transparent:true,opacity:al===undefined?.6:al,fog:false});const l=new T.Line(g,m);l.frustumCulled=false;l.userData.noAO=1;l.renderOrder=4;l.visible=false;G.scene.add(l);return things['~'+id]={l,set(P){const a=p.array;for(let i=0;i<n;i++){const q=P[Math.min(i,P.length-1)];a[i*3]=q[0];a[i*3+1]=q[1];a[i*3+2]=q[2]}g.setDrawRange(0,Math.min(n,P.length));p.needsUpdate=true;l.visible=true},off(){l.visible=false},col(c){m.color.set(c)}}}
/* a ring of light lying on the ground, or standing up as a gate */
function ring(id,r,col,w){const T=G.T;if(things['o'+id])return things['o'+id];const m=new T.Mesh(new T.RingGeometry(r*(1-(w||.12)),r,48),new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(1.6),transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false,fog:false}));m.userData.noAO=1;m.renderOrder=4;m.visible=false;m.frustumCulled=false;G.scene.add(m);return things['o'+id]={m,at(x,y,z,yaw,s,lie){m.position.set(x,y,z);m.rotation.set(lie?-PI/2:0,lie?0:yaw||0,0);m.scale.setScalar(s||1);m.visible=true},off(){m.visible=false},col(c,k){m.material.color.set(c).multiplyScalar(k||1.6)}}}
const tell=()=>cur;
/* ---------- the water ---------- */
/* is that water, and how high is it? {y, k pond|lake|river|sea|marsh, d how deep} */
function wet(x,z){for(const p of N.PONDS||[])if(Math.hypot((x-p.x)/p.rx,(z-p.z)/p.rz)<.96)return{y:p.y,k:'pond',d:1.2,p};const d=LAND.depth(x,z);if(d<.4)return null;const g=CTY.ground(x,z),y=LAND.level(x,z);if(g!==null&&g>y+.05)return null;return{y,k:y===LAND.LAKE.y&&x<LAND.DAMX+4?'lake':x>520&&y<LAND.SEA+.3?'sea':'river',d}}
const splash=(x,y,z,k)=>{for(let i=0;i<Math.round(5+k*9);i++)DRV.puff(x+(R()-.5)*.4*k,y+.05,z+(R()-.5)*.4*k,{vx:(R()-.5)*1.6*k,vy:1.2+R()*2.2*k,vz:(R()-.5)*1.6*k,r:.06+.08*k,g:.5*k,l:.5,m:.5,c:[.95,1,1.05],a:.55});plop(k)};
/* ---------- small sounds ---------- */
const snd=f=>{const c=wgAC();if(c)f(c,AU.world,c.currentTime)};
const plop=k=>snd((c,d,t)=>{hit(c,d,t,.16+.3*k,.12+.16*k,700,.7);tone(c,d,t,420,.12,{v:.08+.1*k,slide:190,a:.002,r:.1})});
const tickS=(f,v)=>snd((c,d,t)=>hit(c,d,t,v||.12,.012,f||2600,4));
/* ---------- a drawn gauge, bottom middle. fn(x) draws in an 840 by 300 box ---------- */
const F=(w,s)=>`${w} ${s}px Anybody,"Atkinson Hyperlegible Next",sans-serif`;
function gauge(fn){const g=cur;if(!g||!g.cx)return;const x=g.cx;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,840,300);if(fn)fn(x)}
const bar=(x,X,Y,W,H,v,c,o)=>{o=o||{};x.fillStyle='#150c2ae0';rr(x,X-5,Y-5,W+10,H+10,H/2+5);x.fill();if(o.z){x.fillStyle=o.zc||'#7df0b855';rr(x,X+W*o.z[0],Y,W*(o.z[1]-o.z[0]),H,4);x.fill()}x.fillStyle=c;if(v>.004){rr(x,X,Y,Math.max(H,W*cl(v,0,1)),H,H/2);x.fill()}};
/* ---------- a table-top game over the world, on the hands-on frame ---------- */
/* o is mini()'s. cb(ok, n, g) → a line to say, true if it opened something else, or nothing */
function table(t,n,o,cb){WD.active=false;let r=[0,n,null];mini({title:t,n,free:1,again:o.once?1:0,game:'x_'+(o.id||t),res:(a,b,g)=>{r=[a,b,g]}},o,()=>{const x=cb(...r);if(x===true)return;PLAY.hub();if(typeof x==='string'&&x)STREET.bark(null,x)});return true}
/* ---------- a shop counter in the open: rows of things ---------- */
const sheet=(n,d,ic,draw,out)=>STREET.sheet({n,d,ic,out:out||'Leave',draw});
const buy=(n,w)=>STREET.till(n,'99999999',w);
/* hours: open(8,18) */
const open=(a,b)=>a<b?CT.h>=a&&CT.h<b:CT.h>=a||CT.h<b;
const night=()=>CT.h>20.5||CT.h<5.5,rain=()=>(CGL.U.rainC&&CGL.U.rainC.value)||0;
/* put it in the save, with a limit per day */
const once=(k,d)=>{const a=K();const v=a.got[k];return v!==undefined&&(d===undefined?true:CT.day-v<d)},mark=k=>{K().got[k]=CT.day};
/* ---------- somewhere new ---------- */
function found(id,n,all){rise('legs',12);did('found',1,{id});if(typeof RISE!=='undefined'&&RISE.did)RISE.did('found',1,{id,n,all})}
/* what is there to do, and how much of it have you done: "3 of 5 things tried" */
let SP=null;const spots=()=>{if(SP)return SP;SP={};for(const p of CB.PROPS)if(p.k==='act'&&p.a!=='wmoth'){const w=LAND.at(p.x,p.z);const id=w&&w.id||'city';p.at=id;(SP[id]=SP[id]||[]).push(p)}return SP};
const count=id=>{if(typeof CTY==='undefined'||!CTY.ok)return'';const L=spots()[id];if(!L)return'';const ks=[...new Set(L.map(p=>p.a))].filter(k=>A[k]),n=ks.filter(k=>K().n[k]).length;return ks.length?n>=ks.length?`Everything here done at least once`:`${n} of ${ks.length} things tried`:''};
/* the label and the deed, for STREET */
return{A,K,def,label,go,done,card,play,quit,finish,top,msg,keys,thing,hideAll,thread,ring,wet,splash,snd,plop,tickS,gauge,bar,F,table,sheet,buy,open,night,rain,once,mark,found,count,spots,rise,did,mate,perk,one,rq,cl,mix,wrap,get cur(){return cur}}})();
