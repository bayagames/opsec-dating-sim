/* ============ KEEP ============
   Where you and your things are, in a form that survives being saved. At home that's metres from the middle of the old
   town. Anywhere else those numbers mean nothing next week, so it's a place on the planet: kilometres east and south, and
   a height above the sea. A flight or a train is neither; if you stop there you've slept the rest of the way.
     K.pos  ['@w', X, Z, yaw, height]   standing somewhere in the world
            ['@fly', airport, minute]   in the air: landed, taxied and got off by then
            ['@rail', city, minute]     on a train, the same
            ['@sea', harbour, minute]   on a ship: slept, docked and walked off by then
            ['@boat', id, X, Z, yaw]    at the wheel of your own
     v.w    [X, Z]                      a vehicle of yours that isn't at home */
const KEEP=(()=>{
const W=WORLD,G2=GLOBE,r6=n=>Math.round(n*1e6)/1e6,hyp=Math.hypot,K=()=>S&&S.city;
const OUT=24000,IN=22500;
/* ---------- you ---------- */
function pos(){/* in a postcard you haven't gone anywhere */{const h=typeof WANDER!=='undefined'&&WANDER.home();if(h)return h;const q=typeof ROOMS!=='undefined'&&ROOMS.pos();if(q)return q}const f=typeof FLY!=='undefined'&&FLY.ride,t=typeof RAIL!=='undefined'&&RAIL.ride;
 if(f)return['@fly',f.to.i,Math.round(Math.max(CT.t,f.Ta+f.v2.li+9))];
 if(t){const l=Math.abs(t.s1-t.s),v=t.q.v||30;return['@rail',t.to.i,Math.round(CT.t+l*1000/v/60+3)]}
 if(typeof HELM!=='undefined'&&HELM.me)return HELM.pos();
 if(typeof SEA!=='undefined'&&SEA.ride)return['@sea',SEA.ride.to.i,Math.round(Math.max(CT.t,SEA.ride.Ta)+2)];
 if(WD.reg!=='world'||W.mode!=='world')return null;const m=W.toMap(WD.x,WD.z);return['@w',r6(m[0]),r6(m[1]),Math.round(WD.yaw*100)/100,Math.round((WD.y-W.oy)*100)/100]}
async function put(p){const zz=n=>setTimeout(()=>ECO.note(n,'var(--mint)'),900);
 if(p[0]==='@w')return W.go(p[1],p[2],{raw:1,y:p[4]+.05,yaw:p[3],max:22000});
 if(p[0]==='@fly'){const a=ATLAS.AIR[p[1]];CT.t=Math.max(CT.t,p[2]);const o=W.T.airport(a),q=W.T.half(o,1,o.s>1?o.q.Wt*.3:2,o.s>1?-3:-2.4),M=W.T.airXZ(o,q[0],q[1]);await W.go(M[0],M[1],{raw:1,y:o.fy+.1,max:22000});const k=FLY.K();if(k){k.been=k.been||{};k.been[a.i]=Math.round(CT.t);k.tix=(k.tix||[]).filter(t=>!t.used)}zz(`You slept through the landing. ${a.c.n}, ${a.C.n}`);return}
 if(p[0]==='@boat')return HELM.put(p);
 if(p[0]==='@sea'){const h=ATLAS.HARB[p[1]];CT.t=Math.max(CT.t,p[2]);const o=W.T.harbour(h),g=o.hall,m=W.T.hbXZ(o,g.u,g.v+g.D+3);await W.go(m[0],m[1],{raw:1,y:2.8,max:22000});const k=SEA.K();if(k)k.tix=k.tix.filter(t=>t.x>CT.t);zz(`You slept until ${h.c.n}. The ship has gone, and your bag has not`);return}
 if(p[0]==='@rail'){const c=ATLAS.CITY[p[1]];CT.t=Math.max(CT.t,p[2]);await TKT.arrive(c);const k=TKT.K();if(k){k.been=k.been||{};k.been[c.i]=Math.round(CT.t);k.tix=(k.tix||[]).filter(t=>t.b!==c.i)}zz(`You slept until ${c.n}. Somebody has put a coat over you`)}}
/* before another save is opened in the same sitting: get off whatever you were on, and out of whatever you were in */
function quit(){if(typeof ROOMS!=='undefined')ROOMS.quit();if(typeof WANDER!=='undefined')WANDER.quit();if(typeof WAYSIDE!=='undefined')WAYSIDE.quit();if(typeof FLY!=='undefined')FLY.quit();if(typeof RAIL!=='undefined'){if(RAIL.ride)RAIL.off();RAIL.in=null}if(typeof SEA!=='undefined')SEA.quit();W.ride=false;if(VEH.me&&typeof WG!=='undefined'&&WG.on)try{wgEnd(()=>{})}catch(e){}VEH.me=null;for(let i=VEH.L.length-1;i>=0;i--)if(VEH.L[i].fr==='w')VEH.L.splice(i,1);if(WD.reg!=='city'||Math.abs(WD.y)>400){WD.reg='city';WD.x=-150;WD.z=150;WD.y=0;WD.eye=1.62}}
/* ---------- the things you left ---------- */
const where=w=>{const c=ATLAS.country(w[0],w[1]),q=ATLAS.cities(w[0],w[1],60).map(q=>[q,G2.dist(w[0],w[1],q.x,q.z)]).sort((a,b)=>a[1]-b[1])[0];return(q?(q[1]<q[0].r?'In ':'Outside ')+q[0].n+(c?', ':''):'')+(c?c.n:q?'':'At sea, somehow')};
const freight=v=>{const d=G2.dist(v.w[0],v.w[1],ATLAS.home.x,ATLAS.home.z),b=CARS.SPEC[v.k];return Math.round((45+d*.16)*(b.bike||b.kick?.4:b.moped?.6:1)/5)*5};
/* outside your own front door by tomorrow */
function ship(id){const v=K().veh.find(q=>q.id===id);if(!v||!v.w)return'It is not abroad';const f=freight(v),e=STREET.till(f,'99999999','Longbottom Freight');if(e)return e;const o=PLAY.mine[id];if(o){VEH.remove(o);delete PLAY.mine[id]}const d=TOWN.door(K().home,6);v.x=d.x;v.z=d.z;v.yaw=d.yaw;delete v.w;if(!VEH.away())PLAY.spawnCar(v);ECO.note('Longbottom will leave it outside yours. They say it like a favour','var(--mint)');PLAY.save();return''}
/* what's yours and close enough to matter, standing where you left it */
let sT=0;
function sync(dt){if((sT-=dt)>0||!K()||!CTY.ok||!S.inWorld)return;sT=1.1;const ab=VEH.away(),M=PLAY.mine;
 for(const v of K().veh){const o=M[v.id];if(o===VEH.me&&o)continue;
  if(!ab){if(v.w){const x=G2.dX(v.w[0]-ATLAS.home.x)*1000,z=(v.w[1]-ATLAS.home.z)*1000;if(hyp(x,z)>=OUT-300)continue;v.x=Math.round(x*10)/10;v.z=Math.round(z*10)/10;delete v.w}if(!M[v.id])PLAY.spawnCar(v);continue}
  if(o&&o.fr!=='w'){VEH.remove(o);delete M[v.id]}
  if(!v.w){if(hyp(v.x,v.z)<IN+300)continue;v.w=[r6(G2.wrap(ATLAS.home.x+v.x/1000)),r6(ATLAS.home.z+v.z/1000)]}
  const h=W.toHere(v.w[0],v.w[1]),d=hyp(h[0]-WD.x,h[1]-WD.z);if(M[v.id]){if(d>5000){PLAY.noteCars();VEH.remove(M[v.id]);delete M[v.id]}continue}
  if(d>2400)continue;const g=VEH.gnd(h[0],h[1]);if(g===null)continue;const c=VEH.make(v.k,h[0],h[1],v.yaw,{paint:v.paint,plate:v.plate,hp:v.hp,fuel:v.fuel,own:'you',keep:1,hot:v.hot,fr:'w'});c.y=g;VEH.L.push(c);M[v.id]=c}}
/* from one set of numbers to the other: write everything down in the old ones, then only the car you're in crosses */
(W.preMode=W.preMode||[]).push(()=>{if(K()&&CTY.ok)PLAY.noteCars()});
(W.onMode=W.onMode||[]).push(m=>{const w=m==='world';if(VEH.me)VEH.me.fr=w?'w':0;if(!K())return;for(const id in PLAY.mine){const o=PLAY.mine[id];if(o===VEH.me)continue;if(o.fr==='w'||w&&o.mode!=='park'){VEH.remove(o);delete PLAY.mine[id]}}if(!w)for(let i=VEH.L.length-1;i>=0;i--)if(VEH.L[i].fr==='w'&&VEH.L[i]!==VEH.me)VEH.L.splice(i,1);sT=0});
W.onOrigin.push((x,z,y)=>{VEH.slide(x,z,y);DRV.slide(x,z,y)});
W.HK.push((dt,D)=>{sync(dt);VEH.abroad(dt,D);DRV.abroad(dt)});
CPH.ACT=CPH.ACT||{};CPH.ACT.ship=id=>{const e=ship(id);if(e){ECO.note(e,'var(--coral)')}else CPH.draw()};
return{quit,pos,put,where,freight,ship,sync}})();
